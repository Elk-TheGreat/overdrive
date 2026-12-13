(()=>{var Ce=s=>(s-2)*2.2;var ee={halfW:.5,halfLen:.7,height:1,slideHeight:.5,jumpHeight:2.4,jumpTime:.62,slideTime:.58,laneSharpness:27,mouseSharpness:32,jumpBuffer:.2,edgeGrace:.34};ee.gravity=8*ee.jumpHeight/ee.jumpTime**2;ee.jumpVel=4*ee.jumpHeight/ee.jumpTime;var hl=340,Di={metre:2,orb:50,prism:600,near:250,smash:200,perfect:1500,portal:1e3,discover:2500,pad:300,event:3e3},yn={orb:1.5,prism:15,near:6,perfect:12,dodge:.6},Hn=[0,12,30,60,105,170,260,380],$s=4,Mi={time:6,maxTime:11,speed:1.42,orbExtend:.05,smashExtend:.14,grace:1.3,orbValue:3},Gi={classic:{id:"classic",name:"CLASSIC",tag:"Endless. Faster every second.",v0:44,vMax:108,vLen:4600,diffOffset:0,diffLen:4600,startEnergy:50,shield:1,regen:16,lethal:!0},time:{id:"time",name:"TIME ATTACK",tag:"75 seconds. Every hit costs five.",v0:56,vMax:108,vLen:4200,diffOffset:500,diffLen:4600,startEnergy:60,shield:0,regen:0,lethal:!1,limit:75,hitPenalty:5},zen:{id:"zen",name:"ZEN",tag:"Nothing can stop you. Just flow.",v0:46,vMax:60,vLen:6e3,diffOffset:0,diffLen:3e4,gapScale:1.45,zen:!0,startEnergy:40,shield:0,regen:0,lethal:!1},daily:{id:"daily",name:"DAILY CHALLENGE",tag:"One course a day, the same for everyone.",v0:50,vMax:108,vLen:4300,diffOffset:350,diffLen:4400,startEnergy:50,shield:1,regen:0,lethal:!0}},ul=["classic","time","zen","daily"],dl=[{id:"surge",name:"SURGE",desc:"Everything runs 10% faster",apply:s=>{s.v0*=1.1,s.vMax*=1.08}},{id:"reactor",name:"REACTOR",desc:"Energy charges twice as fast",apply:s=>{s.energyMul=2}},{id:"swarm",name:"SWARM",desc:"Starts deep in the difficulty curve",apply:s=>{s.diffOffset=1600}},{id:"glass",name:"GLASS",desc:"No shield. Near misses pay double",apply:s=>{s.shield=0,s.nearMul=2}},{id:"static",name:"STATIC",desc:"Moving hazards from the first second",apply:s=>{s.early=!0,s.diffOffset=900}}],Vn={easy:{id:"easy",name:"EASY",tag:"Slower, roomier, three shields that recharge.",speed:.86,gap:1.22,diff:-500,shield:3,regen:9},medium:{id:"medium",name:"MEDIUM",tag:"The course as designed. One shield.",speed:1,gap:1,diff:0,shield:1,regen:16},hard:{id:"hard",name:"HARD",tag:"Faster and denser. No shield.",speed:1.12,gap:.92,diff:1300,shield:0,regen:0}},Gn=["easy","medium","hard"],ge=(s,t,e,i,n,r)=>({name:s,world:t,len:e,at:i,phrases:n,intro:r}),Ie=[ge("FIRST LIGHT","meridian",1300,0,["scatter","hurdles","ducks"],"Go around magenta, jump cyan, slide under violet"),ge("LOW TIDE","coast",1500,150,["scatter","hurdles","ducks","pits","weave"],"New: pits. Jump the cyan-rimmed gaps"),ge("UNDERTOW","reef",1700,300,["scatter","weave","movers","corridor","pits"],"Movers drift, then lock into their lane"),ge("SANDSTORM","dune",1900,500,["scatter","popups","needle","pits","hurdles"],"Pop-ups rise from the road. Read the floor"),ge("WHITEOUT","frost",2100,700,["weave","shifters","slalom","drops","ducks"],"New: drops. Blocks fall from the sky"),ge("SUGAR CRASH","candy",2300,900,["mixed","crushers","scatter","hurdles","popups"],"New: crushers slide in from the sides"),ge("NIGHT SHIFT","haunt",2500,1100,["drops","squeeze","popups","corridor","shifters"],"The road closes in. Keep calm"),ge("MELTDOWN","caldera",2700,1400,["pits","crushers","needle","movers","mixed"],"Everything moves. Trust the telegraphs"),ge("OVERGROWN","canopy",2900,1700,["slalom","drops","weave","corridor","crushers","pits"],"Long weaves through the jungle"),ge("CORE BREACH","hexcore",3100,2e3,["movers","shifters","needle","squeeze","crushers","popups"],"Tight gaps at speed"),ge("REFRACTION","prism",3400,2400,["mixed","slalom","drops","pits","shifters","gauntlet"],"Every hazard, mixed"),ge("THE LINE","blackline",3800,2900,["gauntlet","needle","crushers","drops","pits","squeeze","movers"],"The end of the first circuit"),ge("SKY HIGH","cloud",3e3,1800,["weave","pits","drops","slalom","hurdles","movers"],"Circuit two. Islands, gaps and falling blocks"),ge("LOW GRAVITY","lunar",3200,2e3,["hurdles","pits","shifters","needle","crushers","weave"],"Jump, jump and jump again"),ge("PETAL STORM","sakura",3300,2200,["slalom","ducks","popups","corridor","mixed","drops"],"Under the gates, round the pop-ups"),ge("SCRAP HEAP","rust",3400,2400,["crushers","squeeze","movers","drops","mixed","pits"],"The yard closes in from both sides"),ge("NEON RERUN","meridian",3500,2600,["needle","scatter","movers","shifters","gauntlet"],"Back where it started. Faster"),ge("RIPTIDE","coast",3500,2700,["weave","pits","crushers","slalom","popups","hurdles"],"Long weaves with nowhere to rest"),ge("ABYSS","reef",3600,2800,["movers","squeeze","corridor","drops","needle"],"Deep water, tight walls"),ge("MIRAGE","dune",3600,2900,["popups","shifters","pits","mixed","crushers"],"Nothing stays where it was"),ge("AVALANCHE","frost",3700,3e3,["drops","slalom","ducks","needle","pits","gauntlet"],"The sky keeps falling"),ge("DEAD OF NIGHT","haunt",3800,3100,["squeeze","shifters","popups","corridor","movers","drops"],"Read every telegraph"),ge("ERUPTION","caldera",4e3,3300,["gauntlet","crushers","pits","movers","mixed","drops"],"Everything at once, at full heat"),ge("LIGHTSPEED","blackline",4400,3600,["gauntlet","needle","squeeze","crushers","drops","pits","popups","shifters"],"The last run. Good luck")];function ah(s,t){let e=Ie[s],i=Vn[t];return{id:"level",name:`LEVEL ${s+1}`,level:s,diff:t,length:e.len,phrases:e.phrases,v0:(44+s*1.6)*i.speed,vMax:(68+s*3.4)*i.speed,vLen:2600,diffOffset:Math.max(0,e.at+i.diff),diffLen:4600,gapScale:i.gap,startEnergy:40,shield:i.shield,regen:i.regen,lethal:!0}}var oh=.7,lh=s=>7700+s*131,Fr=[250,600,1200,2400,4500],ch=[{id:"shield",name:"SHIELD CAPACITOR",desc:"Your shield recharges faster",show:s=>`${(16*(1-.08*s)).toFixed(1)} s recharge (Classic)`},{id:"magnet",name:"ORB MAGNET",desc:"Collect energy from further away",show:s=>`+${s*12}% pickup range`},{id:"core",name:"OVERDRIVE CORE",desc:"OVERDRIVE lasts longer",show:s=>`${(6+s*.5).toFixed(1)} s base`},{id:"charge",name:"PRE-CHARGE",desc:"Start every run with more energy",show:s=>`${Math.min(100,50+s*8)}% start (Classic)`},{id:"keeper",name:"COMBO KEEPER",desc:"Your combo waits longer before fading",show:s=>`${(4+s*.35).toFixed(2)} s window`}];function fl(s,t={}){let e=i=>Math.max(0,Math.min(5,t[i]|0));return s.regen&&(s.regen*=1-.08*e("shield")),s.magnet=1+.12*e("magnet"),s.odTime=Mi.time+.5*e("core"),s.odMax=Mi.maxTime+.8*e("core"),s.startEnergy=Math.min(100,s.startEnergy+8*e("charge")),s.comboTime=$s+.35*e("keeper"),s}var hh=s=>Math.floor((s.score/2500+s.dist/45)*(s.mode==="zen"?.5:1)),hs=(s=new Date)=>s.toISOString().slice(0,10),us=(s,t)=>s.v0+(s.vMax-s.v0)*(1-Math.exp(-t/s.vLen)),uh=(s,t)=>1-Math.exp(-(t+s.diffOffset)/s.diffLen),Wn=s=>s*9;function dh(s){let t=2166136261;for(let e=0;e<s.length;e++)t^=s.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}var ce=class{constructor(t){this.a=t>>>0}next(){let t=this.a+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}weighted(t){let e=this.next()*t.reduce((i,n)=>i+n[1],0);for(let[i,n]of t)if((e-=n)<=0)return i;return t[t.length-1][0]}};var fh="overdrive.save.v1",pl=()=>({settings:{quality:"high",dynamic:!0,bloom:.45,blur:0,shake:.5,flash:.6,fov:66,look:3,crt:!0,retro:!0,fps:!1,fullscreen:location.hash==="#app",master:.8,music:.75,sfx:.85,mouse:!1,sens:1,rumble:!0},equipped:{env:"meridian",trail:"ion",fx:"sparks",orb:"orb",od:"hyperlight"},mode:"classic",best:{},daily:{},ach:{},seen:[],envs:[],flux:0,up:{},levels:{},levelDiff:"medium",totals:{runs:0,time:0,dist:0,orbs:0,prisms:0,near:0,perfect:0,smashes:0,overdrives:0,hits:0,score:0,maxCombo:0,maxMult:1,maxSpeed:0,bestSmash:0,bestNearStreak:0}}),Br=class{constructor(){this.ok=!0;let t=pl(),e=null;try{e=JSON.parse(localStorage.getItem(fh))}catch{}if(this.data=t,e&&typeof e=="object")for(let i in t)e[i]===void 0||e[i]===null||(t[i]=Array.isArray(t[i])?Array.isArray(e[i])?e[i]:t[i]:typeof t[i]=="object"?{...t[i],...e[i]}:e[i]);this.migrate(e)}migrate(t){if(t?.settings&&t.settings.look!==3){let e=pl().settings;for(let i of t.settings.look===2?["blur","look","crt","retro"]:["bloom","blur","shake","flash","fov","look","crt","retro"])this.data.settings[i]=e[i];this.write()}}write(){try{localStorage.setItem(fh,JSON.stringify(this.data)),this.ok=!0}catch{this.ok=!1}}reset(){let t=this.data.settings;this.data=pl(),this.data.settings=t,this.write()}};var ml=["KeyA","ArrowLeft"],gl=["KeyD","ArrowRight"],Nd=["Space","KeyW","ArrowUp"],kr=["ShiftLeft","ShiftRight","KeyS","ArrowDown","ControlLeft"];var zr=class{constructor(){this.held=new Set,this.dir=0,this.rep=0,this.sim=null,this.mouseOn=!1,this.sens=1,this.mx=0,this.onKey=()=>{},this.onOverdrive=()=>{},this.onMouseToggle=()=>{},addEventListener("keydown",t=>this.down(t)),addEventListener("keyup",t=>this.up(t.code)),addEventListener("blur",()=>this.clear()),addEventListener("contextmenu",t=>t.preventDefault()),addEventListener("mousemove",t=>{document.pointerLockElement?this.mx=Math.max(-1,Math.min(1,this.mx+t.movementX/innerWidth*3.2*this.sens)):this.mx=Math.max(-1,Math.min(1,(t.clientX/innerWidth*2-1)*1.7*this.sens)),this.sim&&this.mouseOn&&this.sim.setMouse(this.mx)}),addEventListener("mousedown",t=>{!this.sim||!this.mouseOn||(t.button===0?this.sim.jump():t.button===2?this.sim.slide():this.onOverdrive())}),addEventListener("mouseup",t=>{t.button===2&&this.sim&&this.sim.slideEnd()})}attach(t){this.sim=t,this.clear(),t&&this.mouseOn&&(this.mx=t.p.x/4.4)}clear(){this.held.clear(),this.dir=0,this.sim&&this.sim.slideEnd()}down(t){let e=t.code,i=this.sim;(/^(Arrow|Space|Tab|F1$|F3|Slash|Quote)/.test(e)||i&&e!=="F11"&&e!=="F12"&&!t.altKey)&&t.preventDefault(),!t.repeat&&(this.held.add(e),!this.onKey(e,t)&&i&&(ml.includes(e)?this.steer(-1):gl.includes(e)?this.steer(1):Nd.includes(e)?i.jump():kr.includes(e)?i.slide():e==="KeyE"||e==="Enter"?this.onOverdrive():e==="KeyM"&&this.onMouseToggle()))}steer(t){this.dir=t,this.rep=.15,this.sim.move(t)}up(t){if(this.held.delete(t),!this.sim)return;kr.includes(t)&&!kr.some(n=>this.held.has(n))&&this.sim.slideEnd();let e=ml.some(n=>this.held.has(n)),i=gl.some(n=>this.held.has(n));this.dir<0&&!e?(this.dir=i?1:0,this.rep=.15):this.dir>0&&!i&&(this.dir=e?-1:0,this.rep=.15)}poll(t){let e=[...navigator.getGamepads?.()||[]].find(h=>h&&h.connected)||null;if(this.pad=e,!e){this.padWas=null;return}let i=h=>!!e.buttons[h]?.pressed,n=e.axes[0]||0,r=e.axes[1]||0,a={L:i(14)||n<-.5,R:i(15)||n>.5,U:i(12)||r<-.6,D:i(13)||r>.6,A:i(0),B:i(1),O:i(2)||i(3)||i(5)||i(7),S:i(6),ST:i(9)||i(8)},o=this.padWas||a;this.padWas=a;let l=h=>a[h]&&!o[h];l("ST")&&this.onKey("Escape",{});let c=this.sim;if(c){let h=a.L?-1:a.R?1:0;h!==this.padDir&&(this.padDir=h,h?this.steer(h):ml.concat(gl).some(f=>this.held.has(f))||(this.dir=0)),(l("A")||l("U"))&&c.jump();let u=a.B||a.S||a.D,d=o.B||o.S||o.D;u&&!d?c.slide():!u&&d&&!kr.some(f=>this.held.has(f))&&c.slideEnd(),l("O")&&this.onOverdrive()}else{this.padDir=0;let h=a.U?"ArrowUp":a.D?"ArrowDown":a.L?"ArrowLeft":a.R?"ArrowRight":null;h!==this.padNav?(this.padNav=h,this.navT=.38,h&&this.onKey(h,{})):h&&(this.navT-=t)<=0&&(this.navT=.11,this.onKey(h,{})),l("A")&&this.onKey("Enter",{}),l("B")&&this.onKey("Escape",{})}}rumble(t,e){this.rumbleOn&&this.pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:e,strongMagnitude:Math.min(1,t),weakMagnitude:Math.min(1,t*1.4)})?.catch?.(()=>{})}update(t){this.sim&&this.dir&&(this.rep-=t)<=0&&(this.rep=.085,this.sim.move(this.dir))}};var Ke=(s,t,e,i,n)=>({id:s,name:t,desc:e,genre:i,tint:n}),Ee=Object.fromEntries([Ke("meridian","MERIDIAN","A midnight city under a dead star","PHONK","#19e3ff"),Ke("coast","SOL COAST","Palms, surf and a sun that never sets","SYNTHWAVE","#ffa24a"),Ke("reef","CORAL DEEP","The road runs along the sea bed","DRUM & BASS","#2fd6c8"),Ke("dune","RED SANDS","Pyramids and ruins under two suns","DESERT TRAP","#e8b25c"),Ke("frost","FROSTLINE","Snowbound pines beneath the peaks","TRANCE","#a9dcff"),Ke("candy","SUGAR RUSH","Lollipops, gumdrops, no brakes","CHIPTUNE","#8dffb0"),Ke("haunt","GRAVE SHIFT","Something is awake in the manor","ELECTRO SWING","#9be36a"),Ke("caldera","CALDERA","Straight through the volcano","METAL","#ff7a2a"),Ke("canopy","LOST CANOPY","Temples, giants and green light","TRIBAL HOUSE","#b6e04a"),Ke("cloud","CLOUDREACH","Islands adrift above the clouds","EUROBEAT","#7fd8ff"),Ke("lunar","TRANQUILITY","A moon base under a full Earth","SPACE DISCO","#c9d4ff"),Ke("sakura","PETAL PASS","Shrines and blossom at dusk","CITY POP","#ff9ec8"),Ke("rust","RUSTWORKS","Furnaces, cranes and scrap","BREAKBEAT","#ff9a3c"),Ke("hexcore","HEXCORE","Inside the reactor shaft","TECHNO","#7d6bff"),Ke("prism","PRISM VOID","Crystal shards, endless aurora","MELODIC PHONK","#b98cff"),Ke("blackline","BLACKLINE","White light. Nothing else","DARK PHONK","#e6edff")].map(s=>[s.id,s])),Ud=Object.keys(Ee),vl={secs:45,before:60,after:.75},Hr=[];{let s=0,t=0;for(let e=1;e<=300;e++){for(;t<e*vl.secs;)s+=us(Gi.classic,s)*.05,t+=.05;Hr.push(Math.round(s))}}var ds=s=>Hr[Math.min(s,Hr.length)-1],ph=s=>{let t=s>>1,e=t?ds(t):0,i=ds(t+1);return e+(i-e)*(s%2?.68:.34)};function mh(s,t,e){let i=Math.max(45,e*vl.after),n=1;for(;n<Hr.length&&ds(n)+i<=s;)n++;let r=ds(n);return s+t>r-vl.before&&s<r+i?r+i:s}var Vr=class{constructor(t){this.rng=new ce((t^1592611294)>>>0),this.last=[]}draw(t,e=[t]){let i=Ud.map(n=>[n,this.rng.next()+(e.includes(n)?10:0)+(this.last.includes(n)?5:0)]);return this.last=i.filter(([n])=>n!==t).sort((n,r)=>n[1]-r[1]).slice(0,2).map(([n])=>n),this.last}};var Wi=0,Si=1,bn=2,gh={L:Si,J:Si,G:Si,H:bn,K:bn},fs=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s));function qr(s,t){return s.slideIn?t<=s.settle0?s.x:s.x+s.slideIn*fs((t-s.settle0)/(s.settle1-s.settle0)):!s.amp||t<=s.settle0?s.x:s.x+s.amp*Math.sin((t-s.settle0)*s.freq)*fs((t-s.settle0)/(s.settle1-s.settle0))}function Xr(s,t,e){if(s.type==="popup"){let i=1-fs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0,e.y1=s.y1*i-.05,e.k=i}else if(s.shift){let i=fs((t-s.settle0)/(s.settle1-s.settle0));e.y0=s.y0+s.shift*i,e.y1=s.y1+s.shift*i,e.k=1-i}else e.y0=s.y0,e.y1=s.y1,e.k=1;return e}var _l={B:{type:"block",y0:0,y1:3.4,len:1.6},L:{type:"low",y0:0,y1:.95,len:.6},H:{type:"high",y0:.75,y1:3.6,len:.7},M:{type:"mover",y0:0,y1:2.6,len:1.8},P:{type:"popup",y0:0,y1:3.4,len:1.6},J:{type:"low",y0:0,y1:.95,len:.6,shift:2.6},K:{type:"high",y0:.75,y1:3.6,len:.7,shift:-.75},G:{type:"pit",y0:-3,y1:.2,len:6},C:{type:"crusher",y0:0,y1:3,len:1.5},D:{type:"drop",y0:0,y1:3.4,len:1.6,shift:12}},Od="LHJKG",Fd=[["scatter",0,3,1],["hurdles",0,2,1],["ducks",250,2,1],["weave",700,2,2.2],["needle",800,1.5,2],["corridor",1e3,1.4,1.6],["movers",1200,1.5,2.4],["mixed",1300,1.5,3],["slalom",1700,1,2.4],["popups",1900,1,2.2],["squeeze",2200,.8,1.5],["shifters",2400,.8,2],["gauntlet",3e3,.5,4],["pits",900,1.2,1.8],["crushers",1500,1,2],["drops",1700,1,2]],Bd=["movers","popups","shifters","crushers","drops"],kd=["gauntlet","squeeze","slalom","needle","popups"],Gr=class{constructor(t,e){this.mode=t,this.rng=new ce(e),this.obstacles=[],this.orbs=[],this.rows=[],this.path=[],this.phrases=[],this.pads=[],this.ev=0,this.lastEvent="",this.nextId=1,this.prev={s:0,end:20,lane:2,action:Wi},this.lastPhrase="",this.phrase=null,this.opening()}get d(){return uh(this.mode,this.prev.end)}get v(){return us(this.mode,this.prev.end)}ensure(t){for(;this.prev.end<t;)this.nextPhrase()}opening(){this.begin("opening"),this.reward(.9,2),this.row("LLLLL",2,{orbs:!0}),this.row("B.BBB",1,{orbs:!0}),this.row("BBB.B",3,{orbs:!0}),this.end()}begin(t,e=null){this.phrase={id:this.nextId++,name:t,event:e,s:this.prev.end,orbs:0,got:0,pads:0,padGot:0,hit:!1,end:1/0},this.phrases.push(this.phrase)}end(){this.phrase.end=this.prev.end+6,this.phrase=null,this.reward(this.mode.zen?2.2:1.35-.55*this.d,this.clampLane(this.rng.int(0,4),2))}nextPhrase(){if(this.prev.end+this.v>=ph(this.ev)){this.ev++,this.event();return}let t=this.rng,e=this.d,i=this.prev.end+this.mode.diffOffset,n=Fd.filter(([a,o])=>a!==this.lastPhrase&&(this.mode.phrases?this.mode.phrases.includes(a):i>=o||this.mode.early&&Bd.includes(a))&&!(this.mode.zen&&kd.includes(a))).map(([a,,o,l])=>[a,o+(l-o)*e]),r=t.weighted(n);this.lastPhrase=r,this.begin(r),this[r](Math.round(4+4*e*t.range(.7,1.1))),this.end()}clampLane(t,e){let i=this.prev.lane;return Math.max(0,Math.min(4,Math.max(i-e,Math.min(i+e,t))))}step(t=2,e=0){let i=this.prev.lane,n=[];for(let r=0;r<5;r++){let a=Math.abs(r-i);a<=t&&a>=e&&n.push([r,a===0?.6:a===1?2:1.5])}return this.rng.weighted(n)}need(t,e){let i=Math.abs(t-this.prev.lane),n=this.prev.action,r=.2+.125*i;return e!==Wi&&(r=Math.max(r,.42+.05*i)),n===Si&&e!==Wi&&(r=Math.max(r,.74)),n===bn&&e===Si&&(r=Math.max(r,.56)),r}gap(t,e,i=1,n=2){let r=(1.02-.56*this.d)*i*(this.mode.gapScale||1),a=this.prev.end+Math.max(r,this.need(t,e))*this.v;return mh(a,n,this.v)-this.prev.end}newRow(t){return{id:this.nextId++,s:t,end:t,phrase:this.phrase,n:0,passed:!1,near:!1,hit:!1}}row(t,e,i={}){let n=this.rng,r=this.v,a=gh[t[e]]||Wi,o=this.prev.end+this.gap(e,a,i.scale),l=this.newRow(o);for(let c=0;c<5;c++){let h=t[c];if(h===".")continue;let u=c;if(Od.includes(h))for(;u+1<5&&t[u+1]===h;)u++;let d=this.add(_l[h],o,(Ce(c)+Ce(u))/2,(u-c+1)*2.2/2-.12,l);h==="M"?(d.amp=n.range(2.6,4.6)*(n.chance(.5)?1:-1),d.freq=Math.PI*2/(r*n.range(1.1,1.5)),d.settle0=r*.42,d.settle1=r*1):h==="P"?(d.settle0=r*.78,d.settle1=r*1.3):h==="C"?(d.slideIn=(Math.sign(d.x-Ce(e))||1)*9,d.settle0=r*.55,d.settle1=r*1.25):h==="D"?(d.settle0=r*.62,d.settle1=r*1.3):(h==="J"||h==="K")&&(d.settle0=r*.72,d.settle1=r*1.15),c=u}return this.commit(l,e,a,i)}add(t,e,i,n,r){let a={id:this.nextId++,...t,s:e,x:i,hw:n,row:r,danger:-9,dead:!1,passed:!1,warned:!1};return this.obstacles.push(a),r.n++,r.end=Math.max(r.end,e+a.len),a}commit(t,e,i,n={}){this.rows.push(t);let r={s:t.s,end:t.end,lane:e,action:i},a=n.orbs?1:this.mode.zen?.95:.62;return this.rng.chance(a)&&this.trail(this.prev,r),this.prev=r,this.path.push(r),r}trail(t,e,i=1){let n=this.v,r=e.s-t.end,a=Math.max(3.2,n*.072)/i,o=Ce(t.lane),l=Ce(e.lane),c=Math.min(r*.6,n*.42),h=n*ee.jumpTime*.5,u=(f,g)=>{let _=(g-(f.s+f.end)/2)/h;return f.action===Si?Math.max(0,1-_*_)*ee.jumpHeight:0},d=e.s+(e.action===Si?h*.4:-1);for(let f=t.end+2;f<d;f+=a){let g=o+(l-o)*fs((f-t.end-1)/c),_=e.action===bn&&e.s-f<n*.14?.45:.7;this.orb(f,g,_+Math.max(u(t,f),u(e,f)))}}orb(t,e,i,n=!1){(!this.mode.length||t<this.mode.length)&&(this.orbTotal=(this.orbTotal||0)+1),this.orbs.push({id:this.nextId++,s:t,x:e,y:i,prism:n,phrase:n?null:this.phrase,got:!1,px:e,py:i,pull:0}),this.phrase&&!n&&this.phrase.orbs++}reward(t,e){let i=this.rng,n=this.v,r=this.prev,a=Math.max(t,.5)*n,o=r.end+4,l=Math.floor(a/Math.max(3.2,n*.072)),c=Ce(r.lane),h=Ce(e),u=i.chance(.35)&&!r.action?1.1:0;for(let f=0;f<l;f++){let g=f/l,_=(o+g*a-(r.s+r.end)/2)/(n*ee.jumpTime*.5),p=r.action===Si?Math.max(0,1-_*_)*ee.jumpHeight:0;this.orb(o+g*a,c+(h-c)*fs(g*1.3)+Math.sin(g*9)*u*g*(1-g)*4,.7+p)}if(r.s>0&&i.chance(.5)){let f=e<=2?e+i.int(1,2):e-i.int(1,2);this.orb(o+a*.6,Ce(f),i.chance(.5)?2.3:.9,!0)}let d={s:o+a,end:o+a,lane:e,action:Wi};this.prev=d,this.path.push(d)}event(){let t=(this.mode.zen?["rush","boost"]:["rush","surge","boost"]).filter(i=>i!==this.lastEvent),e=this.lastEvent=this.rng.pick(t);this.begin(e,e),this[e](),this.end()}hop(t,e,i=1,n=!1){let r=this.prev.end+Math.max(this.need(t,Wi)*this.v,.5*e*this.v),a={s:r,end:r,lane:t,action:Wi};this.trail(this.prev,a,i),n&&(this.pads.push({id:this.nextId++,s:r,x:Ce(t),got:!1,phrase:this.phrase}),this.phrase.pads++),this.prev=a,this.path.push(a)}rush(){let t=9+Math.round(this.d*4),e=this.prev.lane<2?1:-1;for(let i=0;i<t;i++)(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e,this.orb(this.prev.end+this.v*.2,Ce(this.prev.lane),1.6,!0)),this.hop(this.prev.lane+e,.62,2)}boost(){let t=7+Math.round(this.d*3);for(let e=0;e<t;e++)this.hop(this.step(1,1),.72,1,!0)}surge(){let t=2+Math.round(this.d*2),e=(this.mode.phrases||["needle","mixed","scatter"]).filter(i=>!["corridor","squeeze","gauntlet","slalom"].includes(i));for(let i=0;i<3;i++)this[this.rng.pick(e)](t)}cells(t,e,i="B"){let n=Array(5).fill("."),r=[0,1,2,3,4].filter(a=>a!==e);for(let a=0;a<t&&r.length;a++)n[r.splice(this.rng.int(0,r.length-1),1)[0]]=i;return n}fillWith(t,e){return t.map(i=>i==="."?e:i)}density(){return Math.min(4,1+Math.floor(this.d*3.2+this.rng.next()*1.4))}scatter(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(this.density(),i);i!==this.prev.lane&&this.rng.chance(.7)&&(n[this.prev.lane]="B"),this.row(n,i)}}bars(t,e){for(let i=0;i<t;i++){let n=this.step(1);i%2&&this.d>.12?this.row(this.cells(this.density(),n),n):this.row(this.fillWith(this.cells(Math.floor(this.d*3),n),e),n)}}hurdles(t){this.bars(t,"L")}ducks(t){this.bars(t,"H")}weave(t){let e=this.rng.chance(.5);for(let i=0;i<t;i++,e=!e){let n=this.step(this.d>.5?1:0);this.row(this.fillWith(this.cells(this.d>.4?2:0,n),e?"L":"H"),n)}}needle(t){for(let e=0;e<t;e++){let i=this.step(2,1);this.row(this.cells(4,i),i)}}slalom(t){let e=this.prev.lane<2?1:this.prev.lane>2?-1:this.rng.pick([1,-1]);for(let i=0;i<t+2;i++){(this.prev.lane+e<0||this.prev.lane+e>=5)&&(e=-e);let n=this.prev.lane+e;this.row(this.cells(4,n),n,{scale:i?.66:1,orbs:!0})}}mixed(t){for(let e=0;e<t;e++){let i=this.step(2),n=[];for(let r=0;r<5;r++)n.push(this.rng.weighted(r===i?[[".",1.2],["L",1.5],["H",1.5]]:[["B",2.4+this.d*2],["L",1],["H",1],[".",1.2-this.d]]));n.every(r=>r===".")&&(n[(i+1)%5]="B"),this.row(n,i)}}movers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(1+Math.floor(this.d*1.8),i,"M");if(this.d>.45)for(let r=0;r<5;r++)r!==i&&n[r]==="."&&this.rng.chance(.4)&&(n[r]="B");this.d>.5&&this.rng.chance(.35)&&(n[i]=this.rng.pick(["L","H"])),this.row(n,i,{scale:1.1})}}popups(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(2+Math.floor(this.d*2),i,"P");n[this.prev.lane]="P",this.row(n,i)}}shifters(t){for(let e=0;e<t;e++){let i=this.step(1);this.row(this.fillWith(this.cells(Math.floor(this.d*2.4),i),this.rng.pick(["J","K"])),i,{scale:1.1})}}corridor(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.step(2,1),n=this.v,r=n*this.rng.range(.9,1.3),a=this.prev.end+this.gap(i,Wi,1.1,r),o=this.newRow(a),l={type:"wall",y0:0,y1:2.6,len:r};for(let u=0;u<5;u++)u!==i&&this.add(Math.abs(u-i)===1?l:_l.B,a,Ce(u),.98,o);o.end=a+2,this.commit(o,i,Wi,{orbs:!0});let c=this.rng.pick(["L","H"]),h=this.newRow(a+r*.55);this.add(_l[c],h.s,Ce(i),.98,h),this.commit(h,i,gh[c],{orbs:!0}),this.prev={...this.prev,end:a+r},this.path.push({s:a+r,end:a+r,lane:i,action:Wi})}}squeeze(t){for(let e=0;e<Math.ceil(t/3);e++){let i=this.clampLane(this.rng.int(1,3),2),n=Array(5).fill("."),r=[0,4,1,3,2].filter(a=>a!==i);for(let a=0;a<3;a++)n[r[a]]="B",a===2&&(n[r[3]]="B"),this.row([...n],i,{scale:.62,orbs:!0});this.row(this.rng.pick(["LLLLL","HHHHH"]),i)}}gauntlet(t){for(let e=0;e<t+1;e++)this[this.rng.pick(["needle","mixed","movers","popups","shifters","weave","pits","crushers","drops"])](1)}pits(t){for(let e=0;e<t;e++){let i=this.step(1),n=this.cells(Math.max(0,this.density()-1),i);if(this.d>.25&&this.rng.chance(.3))this.row("GGGGG",i);else{n[i]="G";for(let r of[i-1,i+1])n[r]==="."&&this.rng.chance(.25+this.d*.4)&&(n[r]="G");this.row(n,i)}}}crushers(t){for(let e=0;e<t;e++){let i=this.step(2),n=this.cells(2+Math.floor(this.d*1.6),i,"C");this.row(n,i,{scale:1.12})}}drops(t){for(let e=0;e<t;e++){let i=this.step(2,1),n=this.cells(1+Math.floor(this.d*2.4),i,"D");n[this.prev.lane]="D",this.row(n,i,{scale:1.08})}}prune(t){let e=(i,n)=>{let r=0;for(;r<i.length&&n(i[r]);)r++;r&&i.splice(0,r)};this.obstacles.length&&this.obstacles[0].s<t&&(this.obstacles=this.obstacles.filter(i=>i.s+i.len>t)),this.orbs.length&&(this.orbs[0].s<t||this.orbs[0].got)&&(this.orbs=this.orbs.filter(i=>i.s>t&&!i.got)),e(this.pads,i=>i.s<t),e(this.rows,i=>i.passed),e(this.path,i=>i.end<t),e(this.phrases,i=>i.done)}};var zd=1/120,xl={y0:0,y1:0,k:1},$r=(s,t,e)=>Math.max(t,Math.min(e,s)),yl=s=>$r(Math.round(s/2.2+4/2),0,4),Ys=class{constructor(t,e,i="meridian"){this.mode=t,this.world=i,this.visited=[i],this.deck=new Vr(e),this.lastDir=1,this.gen=new Gr(t,e),this.events=[],this.time=0,this.dist=0,this.boost=.35,this.speed=t.v0*1.35,this.timeLeft=t.limit||0,this.p={x:0,y:0,vx:0,vy:0,lane:2,ground:!0,slide:0,slideHeld:!1,jumpBuf:0,mouse:null,h:ee.height},this.score=0,this.combo=0,this.mult=1,this.comboT=0,this.energy=t.startEnergy,this.ready=!1,this.od=0,this.odUsed=0,this.odSmash=0,this.odBlend=0,this.grace=0,this.shield=t.shield,this.shieldT=0,this.invuln=0,this.slow=0,this.orbStreak=0,this.orbT=0,this.alive=!0,this.over=!1,this.finished=!1,this.sector=1,this.lastHit=0,this.odTime=t.odTime||Mi.time,this.odMax=t.odMax||Mi.maxTime,this.comboTime=t.comboTime||$s,this.magnet=t.magnet||1,t.length?this.portal={s:t.length,worlds:[i,i],finish:!0}:this.nextPortal(),this.stats={orbs:0,prisms:0,near:0,dodges:0,perfect:0,smashes:0,bestSmash:0,overdrives:0,hits:0,maxCombo:0,maxMult:1,worlds:1,maxSpeed:0,jumps:0,slides:0,nearStreak:0,bestNearStreak:0,cleanDist:0},this.gen.ensure(hl)}emit(t,e={}){e.type=t,this.events.push(e)}get invincible(){return this.od>0||this.grace>0}get multTotal(){return this.mult*(this.od>0?2:1)*(this.surge?2:1)}move(t){let e=this.p,i=$r(e.lane+t,0,4);e.mouse=null,this.lastDir=t,i!==e.lane&&(e.lane=i,this.emit("lane",{dir:t}))}setMouse(t){this.p.mouse=$r(t,-1,1)*Ce(4)}jump(){this.p.jumpBuf=ee.jumpBuffer}slide(){let t=this.p;t.slideHeld=!0,t.ground||(t.vy=Math.min(t.vy,-26)),t.slide<=0&&(this.stats.slides++,this.emit("slide")),t.slide=ee.slideTime,t.jumpBuf=0}slideEnd(){this.p.slideHeld=!1}overdrive(){return!this.alive||this.over||this.energy<100||this.od>0?!1:(this.od=this.odTime,this.odUsed=this.odTime,this.odSmash=0,this.energy=0,this.ready=!1,this.grace=0,this.stats.overdrives++,this.comboT=this.comboTime,this.emit("overdrive"),!0)}update(t){if(!this.alive||this.over)return;let e=Math.max(1,Math.ceil(t/zd));for(let i=0;i<e&&this.alive&&!this.over;i++)this.step(t/e);this.gen.ensure(this.dist+hl),this.gen.prune(this.dist-16)}step(t){let e=this.mode,i=this.p,n=this.stats;this.time+=t,this.odBlend+=((this.od>0?1:0)-this.odBlend)*(1-Math.exp(-t*(this.od>0?9:2.6))),this.boost*=Math.exp(-t*1.4),this.slow*=Math.exp(-t*2.4),this.speed=us(e,this.dist)*(1+(Mi.speed-1)*this.odBlend+this.boost)*(1-this.slow);let r=this.speed*t;if(this.dist+=r,n.maxSpeed=Math.max(n.maxSpeed,Wn(this.speed)),n.cleanDist=Math.max(n.cleanDist,this.dist-this.lastHit),this.score+=r*Di.metre*this.multTotal,e.limit&&(this.timeLeft-=t)<=0){this.timeLeft=0,this.over=!0,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("timeup");return}this.od>0&&(this.od-=t)<=0&&(this.od=0,this.grace=Mi.grace,n.bestSmash=Math.max(n.bestSmash,this.odSmash),this.emit("odend",{smashed:this.odSmash})),this.grace=Math.max(0,this.grace-t),this.invuln=Math.max(0,this.invuln-t),e.regen&&this.shield<e.shield&&(this.shieldT+=t)>=e.regen&&(this.shield=e.shield,this.shieldT=0,this.emit("shield")),(this.orbT-=t)<=0&&(this.orbStreak=0),this.combo>0&&this.od<=0&&(this.comboT-=t)<=0&&this.fadeCombo();let a=i.mouse!==null,o=a?i.mouse:Ce(i.lane),l=i.x;if(i.x+=(o-i.x)*(1-Math.exp(-t*(a?ee.mouseSharpness:ee.laneSharpness))),a&&(i.lane=yl(i.x)),this.dist>=this.portal.s)if(!this.portal.finish)this.enterPortal();else{this.over=this.finished=!0,this.portal.s=1e12,this.emit("finish");return}i.slide>0&&(i.slide-=t,i.slideHeld&&(i.slide=Math.max(i.slide,.05))),i.jumpBuf>0&&(i.jumpBuf-=t,i.ground&&(i.vy=ee.jumpVel,i.ground=!1,i.slide=0,i.slideHeld=!1,i.jumpBuf=0,n.jumps++,this.emit("jump"))),i.ground||(i.vy-=ee.gravity*t,i.y+=i.vy*t,i.y<=0&&(i.y=0,i.ground=!0,this.emit("land",{v:-i.vy}),i.vy=0)),i.h=i.slide>0?ee.slideHeight:ee.height,this.collide(l),this.alive&&(i.vx=(i.x-l)/t,this.collect(t),this.passRows())}nextPortal(){this.portal={s:ds(this.sector),worlds:this.deck.draw(this.world,this.visited),near:!1}}get portalSide(){return this.p.x<-.3?0:this.p.x>.3?1:this.lastDir<0?0:1}enterPortal(){let t=this.portalSide,e=!this.visited.includes(this.portal.worlds[t]);this.world=this.portal.worlds[t],this.sector++,e&&(this.visited.push(this.world),this.stats.worlds=this.visited.length),this.emit("portal",{world:this.world,side:t,fresh:e,n:this.sector,pts:this.addScore(e?Di.discover:Di.portal)}),this.addCombo(3,!0),this.nextPortal()}collide(t){let e=this.p,i=this.speed;for(let n of this.gen.obstacles){let r=n.s-this.dist;if(r>i*2)break;if(!n.warned&&n.settle1&&r<n.settle1&&(n.warned=!0,this.emit("warn",{o:n,x:n.x})),n.dead||n.passed)continue;if(r+n.len<=-ee.halfLen){n.passed=!0,this.passObstacle(n);continue}if(r>i*.45)continue;let a=qr(n,Math.max(0,r)),o=n.hw+ee.halfW;if(Xr(n,Math.max(0,r),xl),Math.abs(e.x-a)<o&&e.y<xl.y1-.08&&e.y+e.h>xl.y0+.04){if(r>=ee.halfLen){n.danger=this.time;continue}if(!(n.type==="pit"&&this.invincible)){if(this.invincible){this.smash(n,a);continue}if(n.type!=="wall"&&o-Math.abs(e.x-a)<ee.edgeGrace){let c=Math.sign(t-a)||Math.sign(e.x-a)||1;e.x=a+c*(o+.01),e.mouse===null&&Math.abs(Ce(e.lane)-a)<o&&(e.lane=yl(e.x+c*2.2*.45)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c,edge:!0}));continue}if(n.type==="wall"&&Math.abs(t-a)>=o-.02&&r<-ee.halfLen){let c=Math.sign(t-a)||1;e.x=a+c*o,e.mouse===null&&(e.lane=yl(e.x)),this.time-n.scraped<.25||(n.scraped=this.time,this.emit("scrape",{x:e.x-c*.5,side:c}));continue}if(this.invuln>0){n.dead=!0,n.row.hit=!0,this.emit("ghost",{o:n,x:a});continue}if(this.hit(n,a),!this.alive)return}}}}passObstacle(t){if(t.row.near||t.row.hit||this.invincible)return;let e=this.p,i=this.time-t.danger,n=Math.abs(e.x-t.x)-t.hw-ee.halfW,r=n<0;if(i<(r?.17:.24)||!r&&n<.28&&t.type!=="wall"){let a=this.stats;t.row.near=!0,a.near++,a.nearStreak++,a.bestNearStreak=Math.max(a.bestNearStreak,a.nearStreak);let o=this.addScore(Di.near*(this.mode.nearMul||1)*(1+Math.min(a.nearStreak-1,4)*.25));this.addEnergy(yn.near),this.addCombo(3,!0),this.emit("near",{pts:o,streak:a.nearStreak,side:r?0:Math.sign(t.x-e.x)||1,o:t})}}passRows(){for(let t of this.gen.rows){if(t.end>this.dist-ee.halfLen-.5)break;t.passed||(t.passed=!0,!t.hit&&(this.stats.dodges++,t.near||(this.stats.nearStreak=0),this.addCombo(1,!1),this.addEnergy(yn.dodge),this.emit("dodge")))}this.surge=!1;for(let t of this.gen.phrases){if(t.s-this.speed*1.9>this.dist)break;t.event&&(t.told||(t.told=!0,this.emit("event",{name:t.event})),t.event==="surge"&&this.dist>=t.s&&this.dist<t.end&&(this.surge=!0))}for(let t of this.gen.phrases){if(t.end>this.dist)break;if(!t.done){if(t.done=!0,t.event){let e=t.event==="rush"?t.got>=t.orbs*.85:t.event==="boost"?t.padGot>=t.pads-1:!t.hit;e&&(this.stats.events=(this.stats.events||0)+1),this.emit("eventEnd",{name:t.event,ok:e,pts:e?this.addScore(Di.event):0,got:t.event==="boost"?t.padGot:t.got,of:t.event==="boost"?t.pads:t.orbs}),e&&(this.addEnergy(yn.perfect),this.addCombo(5,!0));continue}if(!t.hit&&t.orbs>=6&&t.got>=t.orbs*.85){this.stats.perfect++;let e=this.addScore(Di.perfect);this.addEnergy(yn.perfect),this.addCombo(5,!0),this.emit("perfect",{pts:e})}}}}collect(t){let e=this.p,i=this.od>0,n=e.y+e.h*.6;for(let r of this.gen.orbs){let a=r.s-this.dist;if(a>46)break;if(r.got||a<-2.5)continue;if(i||r.pull>0){r.pull=Math.min(1,r.pull+t*4);let l=1-Math.exp(-t*26*r.pull*(1-$r(a/46,0,1)));r.px+=(e.x-r.px)*l,r.py+=(n-r.py)*l}let o=this.magnet;Math.abs(a)<1.3*o&&Math.abs(r.px-e.x)<(r.prism?1.3:1.15)*o&&Math.abs(r.py-n)<1.25*o&&this.take(r,i)}for(let r of this.gen.pads){let a=r.s-this.dist;if(a>3)break;r.got||a<-2||Math.abs(a)<1.6&&Math.abs(r.x-e.x)<1.35&&e.y<1.6&&(r.got=!0,r.phrase&&r.phrase.padGot++,this.boost=Math.min(.42,this.boost+.2),this.addEnergy(yn.prism*.4),this.addCombo(2,!0),this.emit("pad",{pts:this.addScore(Di.pad),x:r.x}))}}take(t,e){t.got=!0,t.phrase&&t.phrase.got++,this.orbStreak++,this.orbT=.9,this.stats.orbs++,t.prism&&this.stats.prisms++;let i=this.addScore((t.prism?Di.prism:Di.orb)*(e?Mi.orbValue:1));e?this.extend(t.prism?.8:Mi.orbExtend):this.addEnergy(t.prism?yn.prism:yn.orb),this.addCombo(t.prism?5:1,!0),this.emit("orb",{o:t,pts:i,streak:this.orbStreak,prism:t.prism,hot:e})}extend(t){let e=Math.min(t,this.odMax-this.odUsed,this.odTime-this.od);e>0&&(this.od+=e,this.odUsed+=e)}smash(t,e){let i=this.od>0;t.dead=!0,t.row.near=!0;let n=0;i&&(this.stats.smashes++,this.odSmash++,n=this.addScore(Di.smash),this.extend(Mi.smashExtend),this.addCombo(1,!0)),this.emit("smash",{o:t,x:e,pts:n,n:this.odSmash})}hit(t,e){let i=this.mode;if(t.dead=!0,t.row.hit=!0,t.row.phrase&&(t.row.phrase.hit=!0),this.stats.nearStreak=0,i.zen){this.invuln=.5,this.slow=.18,this.emit("ghost",{o:t,x:e,zen:!0});return}this.stats.hits++,this.lastHit=this.dist;let n=this.combo;if(this.setCombo(0),i.lethal&&this.shield<=0){this.alive=!1,this.stats.bestSmash=Math.max(this.stats.bestSmash,this.odSmash),this.emit("death",{o:t,x:e,lost:n});return}i.lethal&&(this.shield--,this.shieldT=0),i.hitPenalty&&(this.timeLeft=Math.max(.01,this.timeLeft-i.hitPenalty)),this.invuln=1.6,this.slow=.5,this.emit("hit",{o:t,x:e,lost:n,penalty:i.hitPenalty})}addScore(t){let e=Math.round(t*this.multTotal);return this.score+=e,e}addEnergy(t){this.od>0||(this.energy=Math.min(100,this.energy+t*(this.mode.energyMul||1)),this.energy>=100&&!this.ready&&(this.ready=!0,this.emit("ready")))}addCombo(t,e){e&&(this.comboT=this.comboTime),this.setCombo(this.combo+t)}setCombo(t){let e=this.mult,i=0;for(;i+1<Hn.length&&t>=Hn[i+1];)i++;this.combo=t,this.mult=i+1,this.stats.maxCombo=Math.max(this.stats.maxCombo,t),this.stats.maxMult=Math.max(this.stats.maxMult,this.mult),this.mult!==e&&this.emit("mult",{up:this.mult>e,mult:this.mult})}fadeCombo(){this.comboT=1.3,this.setCombo(this.mult>1?Hn[this.mult-1]-1:0),this.emit("fade")}};var ps=class{constructor({useOD:t=!1,err:e=0,rand:i=Math.random}={}){Object.assign(this,{useOD:t,err:e,rand:i,done:null,seen:null,miss:!1})}update(t){let e=t.dist,i=t.speed;this.useOD&&t.energy>=100&&t.overdrive();let n=t.gen.path.find(o=>o.end+ee.halfLen+.1>e);if(!n||(this.seen!==n&&(this.seen=n,this.miss=this.rand()<this.err),this.miss)||(n.lane!==t.p.lane&&t.move(Math.sign(n.lane-t.p.lane)),this.done===n))return;let r=(n.s+n.end)/2-e,a=Math.abs(t.p.x-Ce(n.lane))<1.6;n.action===Si&&r<i*ee.jumpTime*.5&&a&&(t.jump(),this.done=n),n.action===bn&&r<i*.2+.5&&(t.slide(),t.slideEnd(),this.done=n)}};var he=(s,t,e,i,n,r=null)=>({id:s,name:t,desc:e,goal:i,value:n,reward:r}),qn=[he("ignition","IGNITION","Activate OVERDRIVE",1,s=>s.overdrives,["trail","helix"]),he("warm","WARMED UP","Reach a x3 multiplier",3,s=>s.maxMult,["orb","shard"]),he("close","TOO CLOSE","5 near misses in one run",5,s=>s.near,["fx","shards"]),he("escape","ESCAPE VELOCITY","Travel 1,500 m in one run",1500,s=>s.dist,["env","hexcore"]),he("clean","CLEAN LINE","4 perfect sequences in one run",4,s=>s.perfect,["orb","halo"]),he("wreck","WRECKING LIGHT","Smash 12 hazards in one OVERDRIVE",12,s=>s.bestSmash,["od","fracture"]),he("overclock","OVERCLOCKED","Reach a x6 multiplier",6,s=>s.maxMult,["trail","ribbon"]),he("horizon","EVENT HORIZON","Travel 4,000 m in one run",4e3,s=>s.dist,["env","prism"]),he("razor","RAZOR","15 near misses in one run",15,s=>s.near,["trail","pulse"]),he("wish","DEATH WISH","4 near misses back to back",4,s=>s.bestNearStreak,["fx","rings"]),he("chain","CHAIN REACTION","4 OVERDRIVES in one run",4,s=>s.overdrives,["od","singularity"]),he("untouched","UNTOUCHED","3,000 m without taking a hit",3e3,s=>s.mode==="zen"?0:s.cleanDist,["trail","spectrum"]),he("seven","SEVEN FIGURES","Score 1,000,000 in Classic",1e6,s=>s.mode==="classic"?s.score:0,["env","blackline"]),he("clock","AGAINST THE CLOCK","Score 750,000 in Time Attack",75e4,s=>s.mode==="time"?s.score:0,["fx","pixels"]),he("flow","FLOW STATE","Collect 300 orbs in one Zen run",300,s=>s.mode==="zen"?s.orbs:0,["orb","cube"]),he("driver","DAILY DRIVER","Finish a Daily Challenge run",1,s=>s.mode==="daily"&&s.finished?1:0,["orb","delta"]),he("again","ONE MORE TIME","Beat your own Daily best on the same day",1,s=>s.mode==="daily"&&s.finished&&s.prevDaily>0&&s.score>s.prevDaily?1:0,["trail","comet"]),he("terminal","TERMINAL VELOCITY","Travel 8,000 m in one run",8e3,s=>s.dist,["od","whiteout"]),he("barrier","SOUND BARRIER","Hit 1,235 km/h",1235,s=>s.maxSpeed),he("cold","COLD RUN","Travel 2,500 m without OVERDRIVE",2500,s=>s.overdrives||s.mode==="zen"?0:s.dist),he("redline","REDLINE","Reach the maximum x8 multiplier",8,s=>s.maxMult),he("jumper","WORLD HOPPER","Visit 4 worlds in one run",4,s=>s.worlds,["trail","prismatic"]),he("voyager","VOYAGER","Visit 8 worlds in one run",8,s=>s.worlds,["orb","star"]),he("campaign","CAMPAIGN",`Finish all ${Ie.length} levels`,Ie.length,(s,t)=>Ie.filter((e,i)=>Gn.some(n=>t.levels[i]?.[n]?.stars?.[0])).length),he("ace","ACE","Earn all three stars on a Hard level",1,(s,t)=>Object.values(t.levels).some(e=>e.hard?.stars?.every(Boolean))?1:0),he("tourist","GRAND TOUR","Race in all twelve worlds",12,(s,t)=>t.envs.length,["od","solar"])],wi={env:{name:"WORLD",items:Object.fromEntries(Object.values(Ee).map(s=>[s.id,[s.name,s.desc]]))},trail:{name:"TRAIL",items:{ion:["ION","Twin engine wash"],helix:["HELIX","Two strands, one path"],ribbon:["RIBBON","A wide sheet of light"],pulse:["PULSE","Chevrons off each wingtip"],spectrum:["SPECTRUM","Four-line light staff"],comet:["COMET","Burning triple plume"],prismatic:["PRISMATIC","Every colour at once"]}},fx:{name:"IMPACT FX",items:{sparks:["SPARKS","Hot streaks"],shards:["SHARDS","Broken glass"],rings:["RINGS","Sonic ripples"],pixels:["PIXELS","Voxel scatter"]}},orb:{name:"ENERGY",items:{orb:["ORB","Standard issue"],shard:["SHARD","Cut crystal"],halo:["HALO","Hex rings"],cube:["CUBE","Perfect solids"],delta:["DELTA","Tetrahedra"],star:["STAR","Spiked sparks"]}},od:{name:"OVERDRIVE",items:{hyperlight:["HYPERLIGHT","Everything turns to light"],fracture:["FRACTURE","Reality splinters at the edges"],singularity:["SINGULARITY","Space bends around you"],whiteout:["WHITEOUT","Colour itself burns away"],solar:["SOLAR","Ride the flare"]}}},vh={};for(let s of qn)s.reward&&(vh[s.reward.join(":")]=s);var Ks=(s,t)=>vh[`${s}:${t}`]||null,Yr=class{constructor(t){this.save=t}get d(){return this.save.data}viaPortal(t,e){return t==="env"&&e!=="meridian"&&!Ks(t,e)}has(t,e){if(this.viaPortal(t,e))return this.d.envs.includes(e);let i=Ks(t,e);return!i||!!this.d.ach[i.id]}isNew(t,e){return(!!Ks(t,e)||this.viaPortal(t,e))&&this.has(t,e)&&!this.d.seen.includes(`${t}:${e}`)}get newCount(){let t=0;for(let e in wi)for(let i in wi[e].items)this.isNew(e,i)&&t++;return t}markSeen(t){for(let e in wi[t].items)this.isNew(t,e)&&this.d.seen.push(`${t}:${e}`)}snapshot(t,e,i=!1){let n=t.stats,r=this.d.daily[hs()];return{...n,bestSmash:Math.max(n.bestSmash,t.odSmash),score:Math.floor(t.score),dist:t.dist,time:t.time,mode:t.mode.id,env:e,route:t.visited,finished:i,prevDaily:r?r.score:0}}check(t){let e=[];for(let i of qn)!this.d.ach[i.id]&&i.value(t,this.d)>=i.goal&&(this.d.ach[i.id]=new Date().toISOString(),e.push(i));return e.length&&this.save.write(),e}next(t){let e=null;for(let i of qn){if(this.d.ach[i.id])continue;let n=Math.min(1,i.value(t,this.d)/i.goal);(!e||n>e.pct)&&(e={a:i,pct:n,value:Math.min(i.goal,i.value(t,this.d))})}return e}commit(t){let e=this.d,i=e.totals,n=e.best[t.mode]||{score:0,dist:0,time:0,combo:0,speed:0};i.runs++,i.time+=t.time;for(let o of["dist","orbs","prisms","near","perfect","smashes","overdrives","hits","score"])i[o]+=t[o];for(let o of["maxCombo","maxMult","maxSpeed","bestSmash","bestNearStreak"])i[o]=Math.max(i[o],t[o]);let r=t.score>n.score,a=n.score;if(t.mode==="daily"){let o=hs(),l=e.daily[o]||{score:0,dist:0,runs:0};a=l.score,r=t.score>l.score,e.daily[o]={score:Math.max(l.score,t.score),dist:Math.max(l.dist,t.dist),runs:l.runs+1};let c=Object.keys(e.daily).sort();for(;c.length>60;)delete e.daily[c.shift()]}return t.mode==="level"?(this.save.write(),{isBest:!1,previous:0}):(e.best[t.mode]={score:Math.max(n.score,t.score),dist:Math.max(n.dist,t.dist),time:Math.max(n.time,t.time),combo:Math.max(n.combo,t.maxCombo),speed:Math.max(n.speed,t.maxSpeed)},this.save.write(),{isBest:r,previous:a})}commitLevel(t,{i:e,diff:i},n){this.commit(t);let r=this.d.levels[e]||={},a=r[i]||{stars:[!1,!1,!1],score:0},o=n.finished,l=[o,o&&n.stats.orbs>=n.gen.orbTotal*oh,o&&n.stats.hits===0],c=a.stars.map((u,d)=>u||l[d]),h=c.filter(Boolean).length-a.stars.filter(Boolean).length;return r[i]={stars:c,score:o?Math.max(a.score,t.score):a.score},this.save.write(),{i:e,diff:i,got:l,stars:c,isBest:o&&t.score>a.score,previous:a.score,bonus:h*150*(1+Gn.indexOf(i)),next:o&&e+1<Ie.length?e+1:null}}levelBest(t,e){return{score:this.d.levels[t]?.[e]?.score||0,dist:0}}levelOpen(t){return t===0||Gn.some(e=>this.d.levels[t-1]?.[e]?.stars?.[0])}levelsDone(){return Ie.filter((t,e)=>Gn.some(i=>this.d.levels[e]?.[i]?.stars?.[0])).length}starCount(){let t=0;for(let e in this.d.levels)for(let i in this.d.levels[e])t+=this.d.levels[e][i].stars.filter(Boolean).length;return t}bestFor(t){return t==="daily"?this.d.daily[hs()]||{score:0,dist:0,runs:0}:this.d.best[t]||{score:0,dist:0}}};var kh=0,Yl=1,zh=2;var vr=1,Hh=2,Fs=3,Ci=0,Xe=1,ue=2,is=0,Bs=1,ns=2,Kl=3,Zl=4,Vh=5;var ss=100,Gh=101,Wh=102,qh=103,Xh=104,$h=200,Yh=201,Kh=202,Zh=203,Jl=204,jl=205,Jh=206,jh=207,Qh=208,tu=209,eu=210,iu=211,nu=212,su=213,ru=214,va=0,_a=1,xa=2,Cs=3,ya=4,ba=5,Ma=6,Sa=7,Ql=0,au=1,ou=2,Ji=0,tc=1,ec=2,ic=3,nc=4,sc=5,rc=6,ac=7;var oc=300,rs=301,ks=302,Za=303,Ja=304,wa=1e3,Xi=1001,Ea=1002,Be=1003,lu=1004;var _r=1005;var ke=1006,ja=1007;var fn=1008;var gi=1009,lc=1010,cc=1011,zs=1012,Qa=1013,Bi=1014,ki=1015,vi=1016,to=1017,eo=1018,as=1020,hc=35902,uc=35899,dc=1021,fc=1022,zi=1023,un=1026,pn=1027,pc=1028,io=1029,Nn=1030,no=1031;var so=1033,xr=33776,yr=33777,br=33778,Mr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Sr=37490,mo=37491,go=37808,vo=37809,_o=37810,xo=37811,yo=37812,bo=37813,Mo=37814,So=37815,wo=37816,Eo=37817,To=37818,Ao=37819,Ro=37820,Co=37821,Io=36492,Po=36494,Lo=36495,Do=36283,No=36284,wr=36285,Uo=36286;var er=2300,Ta=2301,ma=2302,Vl=2303,Gl=2400,Wl=2401,ql=2402;var cu=3200;var mc=0,hu=1,mn="",fi="srgb",Zn="srgb-linear",ir="linear",ie="srgb";var ga=7680;var uu=519,du=512,fu=513,pu=514,gc=515,mu=516,gu=517,vc=518,_c=519,vu=35044,Er=35048;var xc="300 es",Ti=2e3,nr=2001;function Hd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Vd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function sr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){let s=sr("canvas");return s.style.display="block",s}var _h={},Is=null;function yc(...s){let t="THREE."+s.shift();Is?Is("log",t,...s):console.log(t,...s)}function xu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pt(...s){s=xu(s);let t="THREE."+s.shift();if(Is)Is("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=xu(s);let t="THREE."+s.shift();if(Is)Is("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function tr(...s){let t=s.join(" ");t in _h||(_h[t]=!0,Pt(...s))}function yu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bu={[va]:va,[xa]:Ma,[ya]:ya,[Cs]:ba,[_a]:_a,[Ma]:xa,[Sa]:Sa,[ba]:Cs},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bl=Math.PI/180,Aa=180/Math.PI;function Tr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ze[s&255]+Ze[s>>8&255]+Ze[s>>16&255]+Ze[s>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]).toLowerCase()}function Zt(s,t,e){return Math.max(t,Math.min(e,s))}function Gd(s,t){return(s%t+t)%t}function Ml(s,t,e){return(1-e)*s+e*t}function Mu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(s,t){if(t.constructor===Float32Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function qd(s,t){if(t.constructor===Float32Array)return s;let e=bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var kt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),w=Math.sin(b);m=Math.sin(m*b)/w,o=Math.sin(o*b)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Zt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new O,xh=new Ai,Nt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=n[0],p=n[3],m=n[6],b=n[1],w=n[4],M=n[7],A=n[2],E=n[5],v=n[8];return r[0]=a*_+o*b+l*A,r[3]=a*p+o*w+l*E,r[6]=a*m+o*M+l*v,r[1]=c*_+h*b+u*A,r[4]=c*p+h*w+u*E,r[7]=c*m+h*M+u*v,r[2]=d*_+f*b+g*A,r[5]=d*p+f*w+g*E,r[8]=d*m+f*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=d*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wl.makeScale(t,e)),this}rotate(t){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wl.makeRotation(-t)),this}translate(t,e){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wl=new Nt,yh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let s={enabled:!0,workingColorSpace:Zn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(n.r=hn(n.r),n.g=hn(n.g),n.b=hn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(n.r=Rs(n.r),n.g=Rs(n.g),n.b=Rs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mn?ir:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Zn]:{primaries:t,whitePoint:i,transfer:ir,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fi},outputColorSpaceConfig:{drawingBufferColorSpace:fi}},[fi]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:yh,fromXYZ:bh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fi}}}),s}var Yt=Xd();function hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ms,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=sr("canvas")),ms.width=t.width,ms.height=t.height;let n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=hn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$d=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(El(n[a].image)):r.push(El(n[a]))}else r=El(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function El(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Yd=0,Tl=new O,oi=class s extends $i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Xi,n=Xi,r=ke,a=fn,o=zi,l=gi,c=s.DEFAULT_ANISOTROPY,h=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Tr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wa:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wa:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=oc;oi.DEFAULT_ANISOTROPY=1;var re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,A=(m+1)/2,E=(h+d)/4,v=(u+_)/4,S=(g+p)/4;return w>M&&w>A?w<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(w),n=E/i,r=v/i):M>A?M<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(M),i=E/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=v/r,n=S/r),this.set(i,n,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Zt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends $i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new oi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},rr=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Zd)}lookAt(t,e,i){let n=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Mn.crossVectors(i,ui),Mn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Mn.crossVectors(i,ui)),Mn.normalize(),Kr.crossVectors(ui,Mn),n[0]=Mn.x,n[4]=Kr.x,n[8]=ui.x,n[1]=Mn.y,n[5]=Kr.y,n[9]=ui.y,n[2]=Mn.z,n[6]=Kr.z,n[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],b=i[3],w=i[7],M=i[11],A=i[15],E=n[0],v=n[4],S=n[8],L=n[12],R=n[1],D=n[5],N=n[9],V=n[13],C=n[2],W=n[6],$=n[10],q=n[14],nt=n[3],Y=n[7],tt=n[11],et=n[15];return r[0]=a*E+o*R+l*C+c*nt,r[4]=a*v+o*D+l*W+c*Y,r[8]=a*S+o*N+l*$+c*tt,r[12]=a*L+o*V+l*q+c*et,r[1]=h*E+u*R+d*C+f*nt,r[5]=h*v+u*D+d*W+f*Y,r[9]=h*S+u*N+d*$+f*tt,r[13]=h*L+u*V+d*q+f*et,r[2]=g*E+_*R+p*C+m*nt,r[6]=g*v+_*D+p*W+m*Y,r[10]=g*S+_*N+p*$+m*tt,r[14]=g*L+_*V+p*q+m*et,r[3]=b*E+w*R+M*C+A*nt,r[7]=b*v+w*D+M*W+A*Y,r[11]=b*S+w*N+M*$+A*tt,r[15]=b*L+w*V+M*q+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],b=l*f-c*d,w=o*f-c*u,M=o*d-l*u,A=a*f-c*h,E=a*d-l*h,v=a*u-o*h;return e*(_*b-p*w+m*M)-i*(g*b-p*A+m*E)+n*(g*w-_*A+m*v)-r*(g*M-_*E+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],b=e*o-i*a,w=e*l-n*a,M=e*c-r*a,A=i*l-n*o,E=i*c-r*o,v=n*c-r*l,S=h*_-u*g,L=h*p-d*g,R=h*m-f*g,D=u*p-d*_,N=u*m-f*_,V=d*m-f*p,C=b*V-w*N+M*D+A*R-E*L+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/C;return t[0]=(o*V-l*N+c*D)*W,t[1]=(n*N-i*V-r*D)*W,t[2]=(_*v-p*E+m*A)*W,t[3]=(d*E-u*v-f*A)*W,t[4]=(l*R-a*V-c*L)*W,t[5]=(e*V-n*R+r*L)*W,t[6]=(p*M-g*v-m*w)*W,t[7]=(h*v-d*M+f*w)*W,t[8]=(a*N-o*R+c*S)*W,t[9]=(i*R-e*N-r*S)*W,t[10]=(g*E-_*M+m*b)*W,t[11]=(u*M-h*E-f*b)*W,t[12]=(o*L-a*D-l*S)*W,t[13]=(e*D-i*L+n*S)*W,t[14]=(_*w-g*A-p*b)*W,t[15]=(h*A-u*w+d*b)*W,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,b=l*c,w=l*h,M=l*u,A=i.x,E=i.y,v=i.z;return n[0]=(1-(_+m))*A,n[1]=(f+M)*A,n[2]=(g-w)*A,n[3]=0,n[4]=(f-M)*E,n[5]=(1-(d+m))*E,n[6]=(p+b)*E,n[7]=0,n[8]=(g+w)*v,n[9]=(p-b)*v,n[10]=(1-(d+_))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gs.set(n[0],n[1],n[2]).length(),o=gs.set(n[4],n[5],n[6]).length(),l=gs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,u=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=u,Ni.elements[9]*=u,Ni.elements[10]*=u,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Ti)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===nr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ti,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Ti)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===nr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gs=new O,Ni=new ve,Kd=new O(0,0,0),Zd=new O(1,1,1),Mn=new O,Kr=new O,ui=new O,Mh=new ve,Sh=new Ai,Yi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yi.DEFAULT_ORDER="XYZ";var ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jd=0,wh=new O,vs=new Ai,sn=new ve,Zr=new O,Zs=new O,jd=new O,Qd=new Ai,Eh=new O(1,0,0),Th=new O(0,1,0),Ah=new O(0,0,1),Rh={type:"added"},tf={type:"removed"},_s={type:"childadded",child:null},Al={type:"childremoved",child:null},Ri=class s extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Yi,i=new Ai,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Nt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(Eh,t)}rotateY(t){return this.rotateOnAxis(Th,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Eh,t)}translateY(t){return this.translateOnAxis(Th,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zr.copy(t):Zr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sn.lookAt(Zs,Zr,this.up):sn.lookAt(Zr,Zs,this.up),this.quaternion.setFromRotationMatrix(sn),n&&(sn.extractRotation(n.matrixWorld),vs.setFromRotationMatrix(sn),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rh),_s.child=t,this.dispatchEvent(_s),_s.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tf),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sn.multiply(t.parent.matrixWorld)),t.applyMatrix4(sn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ri.DEFAULT_UP=new O(0,1,0);Ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends Ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},ef={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new cn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Rl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ct=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Yt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Yt.workingColorSpace){if(t=Gd(t,1),e=Zt(e,0,1),i=Zt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rl(a,r,t+1/3),this.g=Rl(a,r,t),this.b=Rl(a,r,t-1/3)}return Yt.colorSpaceToWorking(this,n),this}setStyle(t,e=fi){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fi){let i=Su[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fi){return Yt.workingToColorSpace(Je.copy(this),t),Math.round(Zt(Je.r*255,0,255))*65536+Math.round(Zt(Je.g*255,0,255))*256+Math.round(Zt(Je.b*255,0,255))}getHexString(t=fi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.workingToColorSpace(Je.copy(this),e);let i=Je.r,n=Je.g,r=Je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=fi){Yt.workingToColorSpace(Je.copy(this),t);let e=Je.r,i=Je.g,n=Je.b;return t!==fi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Jr);let i=Ml(Sn.h,Jr.h,e),n=Ml(Sn.s,Jr.s,e),r=Ml(Sn.l,Jr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Ct;Ct.NAMES=Su;var Jn=class extends Ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new O,rn=new O,Cl=new O,an=new O,xs=new O,ys=new O,Ch=new O,Il=new O,Pl=new O,Ll=new O,Dl=new re,Nl=new re,Ul=new re,An=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ui.subVectors(t,e),n.cross(Ui);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ui.subVectors(n,e),rn.subVectors(i,e),Cl.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(rn),l=Ui.dot(Cl),c=rn.dot(rn),h=rn.dot(Cl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,an.x),l.addScaledVector(a,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Dl.setScalar(0),Nl.setScalar(0),Ul.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Ul.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Dl,r.x),a.addScaledVector(Nl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(t,e,i,n){return Ui.subVectors(i,e),rn.subVectors(t,e),Ui.cross(rn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),Ui.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;xs.subVectors(n,i),ys.subVectors(r,i),Il.subVectors(t,i);let l=xs.dot(Il),c=ys.dot(Il);if(l<=0&&c<=0)return e.copy(i);Pl.subVectors(t,n);let h=xs.dot(Pl),u=ys.dot(Pl);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(xs,a);Ll.subVectors(t,r);let f=xs.dot(Ll),g=ys.dot(Ll);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ys,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Ch.subVectors(r,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(Ch,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(xs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Oi):Oi.fromBufferAttribute(r,a),Oi.applyMatrix4(t.matrixWorld),this.expandByPoint(Oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Oi),Oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Qr.subVectors(this.max,Js),bs.subVectors(t.a,Js),Ms.subVectors(t.b,Js),Ss.subVectors(t.c,Js),wn.subVectors(Ms,bs),En.subVectors(Ss,Ms),Xn.subVectors(bs,Ss);let e=[0,-wn.z,wn.y,0,-En.z,En.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,En.z,0,-En.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-En.y,En.x,0,-Xn.y,Xn.x,0];return!Ol(e,bs,Ms,Ss,Qr)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,bs,Ms,Ss,Qr))?!1:(ta.crossVectors(wn,En),e=[ta.x,ta.y,ta.z],Ol(e,bs,Ms,Ss,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(on[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),on[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),on[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),on[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),on[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),on[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),on[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),on[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(on),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},on=[new O,new O,new O,new O,new O,new O,new O,new O],Oi=new O,jr=new Rn,bs=new O,Ms=new O,Ss=new O,wn=new O,En=new O,Xn=new O,Js=new O,Qr=new O,ta=new O,$n=new O;function Ol(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){$n.fromArray(s,r);let o=n.x*Math.abs($n.x)+n.y*Math.abs($n.y)+n.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),h=i.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Te=new O,ea=new kt,nf=0,je=class extends $i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=t!==void 0?bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):qd(t,this.array)}};var or=class extends je{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var lr=class extends je{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends je{constructor(t,e,i){super(new Float32Array(t),e,i)}},sf=new Rn,js=new O,Fl=new O,Ds=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):sf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(js,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(Fl)),this.expandByPoint(js.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},rf=0,Ei=new ve,Bl=new Ri,ws=new O,di=new Rn,Qs=new Rn,Fe=new O,be=class s extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hd(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,i){return Ei.makeTranslation(t,e,i),this.applyMatrix4(Ei),this}scale(t,e,i){return Ei.makeScale(t,e,i),this.applyMatrix4(Ei),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(di.min,Qs.min),di.expandByPoint(Fe),Fe.addVectors(di.max,Qs.max),di.expandByPoint(Fe)):(di.expandByPoint(Qs.min),di.expandByPoint(Qs.max))}di.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(t,c),Fe.add(ws)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new je(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new O,l[L]=new O;let h=new O,u=new O,d=new O,f=new kt,g=new kt,_=new kt,p=new O,m=new O;function b(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(i,L),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(N),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(N),o[L].add(p),o[R].add(p),o[D].add(p),l[L].add(m),l[R].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,R=w.length;L<R;++L){let D=w[L],N=D.start,V=D.count;for(let C=N,W=N+V;C<W;C+=3)b(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let M=new O,A=new O,E=new O,v=new O;function S(L){E.fromBufferAttribute(n,L),v.copy(E);let R=o[L];M.copy(R),M.sub(E.multiplyScalar(E.dot(R))).normalize(),A.crossVectors(v,R);let N=A.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,N)}for(let L=0,R=i.count;L<R;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new je(d,h,u)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kl=new O,af=new O,of=new Nt,Fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=kl.subVectors(i,e).cross(af.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(kl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||of.getNormalMatrix(t),n=this.coplanarPoint(kl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},lf=0,jn=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Tr(),this.name="",this.type="Material",this.blending=Bs,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=jl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Fi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ln=new O,zl=new O,ia=new O,na=new O,Pa=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ln.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ln.copy(this.origin).addScaledVector(this.direction,e),ln.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),na.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=na.dot(this.direction),l=-na.dot(ia),c=na.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(zl).addScaledVector(ia,d),f}intersectSphere(t,e){if(t.radius<0)return null;ln.subVectors(t.center,this.origin);let i=ln.dot(this.direction),n=ln.dot(ln)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,ln)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,b=i.y-a.y,w=i.z-a.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),v,S,L,R,D,N,V,C,W,$,q,nt;if(M>=A&&M>=E?(L=l,N=u,W=g,nt=m,l>=0?(v=c,S=h,R=d,D=f,V=_,C=p,$=b,q=w):(v=h,S=c,R=f,D=d,V=p,C=_,$=w,q=b)):A>=E?(L=c,N=d,W=_,nt=b,c>=0?(v=h,S=l,R=f,D=u,V=p,C=g,$=w,q=m):(v=l,S=h,R=u,D=f,V=g,C=p,$=m,q=w)):(L=h,N=f,W=p,nt=w,h>=0?(v=l,S=c,R=u,D=d,V=g,C=_,$=m,q=b):(v=c,S=l,R=d,D=u,V=_,C=g,$=b,q=m)),L===0)return null;let Y=v/L,tt=S/L,et=1/L,St=R-Y*N,Ot=D-tt*N,J=V-Y*W,gt=C-tt*W,yt=$-Y*nt,At=q-tt*nt,vt=yt*gt-At*J,Bt=St*At-Ot*yt,Se=J*Ot-gt*St;if(n){if(vt<0||Bt<0||Se<0)return null}else if((vt<0||Bt<0||Se<0)&&(vt>0||Bt>0||Se>0))return null;let It=vt+Bt+Se;if(It===0)return null;let ne=et*(vt*N+Bt*W+Se*nt);return(It>0?ne<0:ne>0)?null:this.at(ne/It,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ih=new ve,Yn=new Pa,sa=new Ds,Ph=new O,ra=new O,aa=new O,oa=new O,Hl=new O,la=new O,Lh=new O,ca=new O,qe=class extends Ri{constructor(t=new be,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Hl.fromBufferAttribute(u,t),a?la.addScaledVector(Hl,h):la.addScaledVector(Hl.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(sa.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(sa,Ph)===null||Yn.origin.distanceToSquared(Ph)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Ih),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,A=w;M<A;M+=3){let E=o.getX(M),v=o.getX(M+1),S=o.getX(M+2);n=ha(this,m,t,i,c,h,u,E,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let b=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);n=ha(this,a,t,i,c,h,u,b,w,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],b=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=b,A=w;M<A;M+=3){let E=M,v=M+1,S=M+2;n=ha(this,m,t,i,c,h,u,E,v,S),n&&(n.faceIndex=Math.floor(M/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let b=p,w=p+1,M=p+2;n=ha(this,a,t,i,c,h,u,b,w,M),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function cf(s,t,e,i,n,r,a,o){let l;if(t.side===Xe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ci,o),l===null)return null;ca.copy(o),ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:s}}function ha(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ra),s.getVertexPosition(l,aa),s.getVertexPosition(c,oa);let h=cf(s,t,e,i,ra,aa,oa,Lh);if(h){let u=new O;An.getBarycoord(Lh,ra,aa,oa,u),n&&(h.uv=An.getInterpolatedAttribute(n,o,l,c,u,new kt)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,l,c,u,new kt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,l,c,u,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};An.getNormal(ra,aa,oa,d.normal),h.face=d,h.barycoord=u}return h}var Da=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Be,h=Be,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends je{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Kn=new Ds,hf=new kt(.5,.5),ua=new O,Qn=class{constructor(t=new Fi,e=new Fi,i=new Fi,n=new Fi,r=new Fi,a=new Fi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],b=r[12],w=r[13],M=r[14],A=r[15];if(n[0].setComponents(c-a,f-h,m-g,A-b).normalize(),n[1].setComponents(c+a,f+h,m+g,A+b).normalize(),n[2].setComponents(c+o,f+u,m+_,A+w).normalize(),n[3].setComponents(c-o,f-u,m-_,A-w).normalize(),i)n[4].setComponents(l,d,p,M).normalize(),n[5].setComponents(c-l,f-d,m-p,A-M).normalize();else if(n[4].setComponents(c-l,f-d,m-p,A-M).normalize(),e===Ti)n[5].setComponents(c+l,f+d,m+p,A+M).normalize();else if(e===nr)n[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){Kn.center.set(0,0,0);let e=hf.distanceTo(t.center);return Kn.radius=.7071067811865476+e,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ua.x=n.normal.x>0?t.max.x:t.min.x,ua.y=n.normal.y>0?t.max.y:t.min.y,ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new ve,Na=class s{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Qn),i[n].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Qn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var hr=class extends oi{constructor(t=[],e=rs,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var dn=class extends oi{constructor(t,e,i=Bi,n,r,a,o=Be,l=Be,c,h=un,u=1){if(h!==un&&h!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ur=class extends dn{constructor(t,e=Bi,i=rs,n,r,a=Be,o=Be,l,c=un){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},dr=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class s extends be{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function g(_,p,m,b,w,M,A,E,v,S,L){let R=M/v,D=A/S,N=M/2,V=A/2,C=E/2,W=v+1,$=S+1,q=0,nt=0,Y=new O;for(let tt=0;tt<$;tt++){let et=tt*D-V;for(let St=0;St<W;St++){let Ot=St*R-N;Y[_]=Ot*b,Y[p]=et*w,Y[m]=C,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[m]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(St/v),u.push(1-tt/S),q+=1}}for(let tt=0;tt<S;tt++)for(let et=0;et<v;et++){let St=d+et+W*tt,Ot=d+et+W*(tt+1),J=d+(et+1)+W*(tt+1),gt=d+(et+1)+W*tt;l.push(St,Ot,gt),l.push(Ot,J,gt),nt+=6}o.addGroup(f,nt,L),f+=nt,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fr=class s extends be{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class s extends be{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;b(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function b(){let M=new O,A=new O,E=0,v=(e-t)/i;for(let S=0;S<=r;S++){let L=[],R=S/r,D=R*(e-t)+t;for(let N=0;N<=n;N++){let V=N/n,C=V*l+o,W=Math.sin(C),$=Math.cos(C);A.x=D*W,A.y=-R*i+p,A.z=D*$,u.push(A.x,A.y,A.z),M.set(W,v,$).normalize(),d.push(M.x,M.y,M.z),f.push(V,1-R),L.push(g++)}_.push(L)}for(let S=0;S<n;S++)for(let L=0;L<r;L++){let R=_[L][S],D=_[L+1][S],N=_[L+1][S+1],V=_[L][S+1];(t>0||L!==0)&&(h.push(R,D,V),E+=3),(e>0||L!==r-1)&&(h.push(D,N,V),E+=3)}c.addGroup(m,E,0),m+=E}function w(M){let A=g,E=new kt,v=new O,S=0,L=M===!0?t:e,R=M===!0?1:-1;for(let N=1;N<=n;N++)u.push(0,p*R,0),d.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let N=0;N<=n;N++){let C=N/n*l+o,W=Math.cos(C),$=Math.sin(C);v.x=L*$,v.y=p*R,v.z=L*W,u.push(v.x,v.y,v.z),d.push(0,R,0),E.x=W*.5+.5,E.y=$*.5*R+.5,f.push(E.x,E.y),g++}for(let N=0;N<n;N++){let V=A+N,C=D+N;M===!0?h.push(C,C+1,V):h.push(C+1,C,V),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class s extends Cn{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Us=class s extends be{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let w=new O,M=new O,A=new O;for(let E=0;E<e.length;E+=3)f(e[E+0],w),f(e[E+1],M),f(e[E+2],A),l(w,M,A,b)}function l(b,w,M,A){let E=A+1,v=[];for(let S=0;S<=E;S++){v[S]=[];let L=b.clone().lerp(M,S/E),R=w.clone().lerp(M,S/E),D=E-S;for(let N=0;N<=D;N++)N===0&&S===E?v[S][N]=L:v[S][N]=L.clone().lerp(R,N/D)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let R=Math.floor(L/2);L%2===0?(d(v[S][R+1]),d(v[S+1][R]),d(v[S][R])):(d(v[S][R+1]),d(v[S+1][R+1]),d(v[S+1][R]))}}function c(b){let w=new O;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(b),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){let b=new O;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];let M=p(b)/2/Math.PI+.5,A=m(b)/Math.PI+.5;a.push(M,1-A)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let w=a[b+0],M=a[b+2],A=a[b+4],E=Math.max(w,M,A),v=Math.min(w,M,A);E>.9&&v<.1&&(w<.2&&(a[b+0]+=1),M<.2&&(a[b+2]+=1),A<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,w){let M=b*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){let b=new O,w=new O,M=new O,A=new O,E=new kt,v=new kt,S=new kt;for(let L=0,R=0;L<r.length;L+=9,R+=6){b.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),E.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),A.copy(b).add(w).add(M).divideScalar(3);let D=p(A);_(E,R+0,b,D),_(v,R+2,w,D),_(S,R+4,M,D)}}function _(b,w,M,A){A<0&&b.x===1&&(a[w]=b.x-1),M.x===0&&M.z===0&&(a[w]=A/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var In=class s extends Us{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Ki=class s extends Us{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ze=class s extends be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let b=m*d-a;for(let w=0;w<c;w++){let M=w*u-r;g.push(M,-b,0),_.push(0,0,1),p.push(w/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let w=b+c*m,M=b+c*(m+1),A=b+1+c*(m+1),E=b+1+c*m;f.push(w,M,E),f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ts=class s extends be{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let b=[],w=m/i,M=a+w*o,A=t*Math.cos(M),E=Math.sqrt(t*t-A*A),v=0;m===0&&a===0?v=.5/e:m===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let L=S/e,R=n+L*r;u.x=-E*Math.cos(R),u.y=A,u.z=E*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(L+v,1-w),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<e;b++){let w=h[m][b+1],M=h[m][b],A=h[m+1][b],E=h[m+1][b+1];(m!==0||a>0)&&f.push(w,M,E),(m!==i-1||l<Math.PI)&&f.push(M,A,E)}this.setIndex(f),this.setAttribute("position",new Kt(g,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},pr=class s extends Us{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Zi=class s extends be{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new O,f=new O,g=new O;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=n;m++){let b=m/n*r;f.x=(t+e*Math.cos(p))*Math.cos(b),f.y=(t+e*Math.cos(p))*Math.sin(b),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/n),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=n;p++){let m=(n+1)*_+p-1,b=(n+1)*(_-1)+p-1,w=(n+1)*(_-1)+p,M=(n+1)*_+p;l.push(m,b,M),l.push(b,w,M)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function os(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Nh(n))n.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Nh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ei(s){let t={};for(let e=0;e<s.length;e++){let i=os(s[e]);for(let n in i)t[n]=i[n]}return t}function Nh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function uf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Mc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var wu={clone:os,merge:ei},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=os(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(n.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new re().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ve().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ua=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oa=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fa=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function da(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Pn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends Pn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gl,endingEnd:Gl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,o=2*e-i;break;case ql:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=t,l=2*i-e;break;case ql:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,b=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,w=(-1-f)*p+(1.5+f)*_+.5*g,M=f*p-f*_;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+b*a[c+A]+w*a[l+A]+M*a[u+A];return r}},ka=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},za=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends Pn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,b=u[m],w=u[m+1],M=t*d+g*2,A=h[M],E=h[M+1],v=mf(i,e,b,A,n);r[g]=Eu(v,_,w,E,p)}return r}};function Eu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function pf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function mf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Eu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=pf(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var mi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),da(t.settings)&&(i.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case er:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return er;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;da(this.settings)&&(Uh(this.settings.inTangents,t),Uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;da(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Vd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,da(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Uh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Oh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ta;var Ln=class extends mi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=er;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="color";var Ga=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};Ga.prototype.ValueTypeName="number";var Wa=class extends Pn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends mi{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=er;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};qa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Tu=new Xa,$a=class{constructor(t){this.manager=t!==void 0?t:Tu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=new O,pa=new Ai,qi=new O,es=class extends Ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fa,pa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(fa,pa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tn=new O,Fh=new kt,Bh=new kt,ni=class extends es{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Bh),e.subVectors(Bh,Fh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bl*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ya=class extends es{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gr=class extends be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,As=1,Os=class extends Ri{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(Ts,As,t,e);n.layers=this.layers,this.add(n);let r=new ni(Ts,As,t,e);r.layers=this.layers,this.add(r);let a=new ni(Ts,As,t,e);a.layers=this.layers,this.add(a);let o=new ni(Ts,As,t,e);o.layers=this.layers,this.add(o);let l=new ni(Ts,As,t,e);l.layers=this.layers,this.add(l);let c=new ni(Ts,As,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ka=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sc="\\[\\]\\.:\\/",gf=new RegExp("["+Sc+"]","g"),wc="[^"+Sc+"]",vf="[^"+Sc.replace("\\.","")+"]",_f=/((?:WC+[\/:])*)/.source.replace("WC",wc),xf=/(WCOD+)?/.source.replace("WCOD",vf),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),Mf=new RegExp("^"+_f+xf+yf+bf+"$"),Sf=["material","materials","bones","map"],Xl=class{constructor(t,e,i){let n=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let e=Mf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Sf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Xl;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v_=new Float32Array(1);var $l=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Ec(s,t,e,i){let n=wf(i);switch(e){case dc:return s*t;case pc:return s*t/n.components*n.byteLength;case io:return s*t/n.components*n.byteLength;case Nn:return s*t*2/n.components*n.byteLength;case no:return s*t*2/n.components*n.byteLength;case fc:return s*t*3/n.components*n.byteLength;case zi:return s*t*4/n.components*n.byteLength;case so:return s*t*4/n.components*n.byteLength;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case br:case Mr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(s,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(s,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case Sr:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Io:case Po:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wr:case Uo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(s){switch(s){case gi:case lc:return{byteLength:1,components:1};case zs:case cc:case vi:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Bi:case Qa:case ki:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Tf(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zf=`#define PI 3.141592653589793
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
} // validated`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_p=`#ifdef USE_ENVMAP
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
#endif`,xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,wp=`uniform sampler2D dfgLUT;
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Kp=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,t0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#ifdef USE_TRANSMISSION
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform float backgroundBlurriness;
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`#include <common>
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
}`,D0=`#if DEPTH_PACKING == 3200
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
}`,N0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`uniform float scale;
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
}`,k0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,H0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define LAMBERT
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
}`,W0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,X0=`#define NORMAL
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
}`,$0=`#define NORMAL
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
}`,Y0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,tm=`uniform float size;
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
}`,em=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,sm=`uniform float rotation;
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
}`,rm=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:If,alphatest_fragment:Pf,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:Nf,batching_pars_vertex:Uf,batching_vertex:Of,begin_vertex:Ff,beginnormal_vertex:Bf,bsdfs:kf,iridescence_fragment:zf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:qf,color_fragment:Xf,color_pars_fragment:$f,color_pars_vertex:Yf,color_vertex:Kf,common:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:jf,displacementmap_vertex:Qf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:ip,colorspace_pars_fragment:np,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:_p,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:vp,lights_toon_fragment:xp,lights_toon_pars_fragment:yp,lights_phong_fragment:bp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,lightprobes_pars_fragment:Rp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:Np,map_particle_fragment:Up,map_particle_pars_fragment:Op,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:kp,morphcolor_vertex:zp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:qp,normal_pars_fragment:Xp,normal_pars_vertex:$p,normal_vertex:Yp,normalmap_pars_fragment:Kp,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:t0,packing:e0,premultiplied_alpha_fragment:i0,project_vertex:n0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:f0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:v0,tonemapping_fragment:_0,tonemapping_pars_fragment:x0,transmission_fragment:y0,transmission_pars_fragment:b0,uv_pars_fragment:M0,uv_pars_vertex:S0,uv_vertex:w0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:I0,cube_frag:P0,depth_vert:L0,depth_frag:D0,distance_vert:N0,distance_frag:U0,equirect_vert:O0,equirect_frag:F0,linedashed_vert:B0,linedashed_frag:k0,meshbasic_vert:z0,meshbasic_frag:H0,meshlambert_vert:V0,meshlambert_frag:G0,meshmatcap_vert:W0,meshmatcap_frag:q0,meshnormal_vert:X0,meshnormal_frag:$0,meshphong_vert:Y0,meshphong_frag:K0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:tm,points_frag:em,shadow_vert:im,shadow_frag:nm,sprite_vert:sm,sprite_frag:rm},mt={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Qi={basic:{uniforms:ei([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ei([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ei([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ei([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ei([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ct(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ei([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ei([mt.points,mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ei([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ei([mt.common,mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ei([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ei([mt.sprite,mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ei([mt.common,mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ei([mt.lights,mt.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Qi.physical={uniforms:ei([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Oo={r:0,b:0,g:0},am=new ve,Ku=new Nt;Ku.set(-1,0,0,0,1,0,0,0,1);function om(s,t,e,i,n,r){let a=new Ct(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let M=b.backgroundBlurriness>0;w=t.get(w,M)}return w}function g(b){let w=!1,M=f(b);M===null?p(a,o):M&&M.isColor&&(p(M,1),w=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(b,w){let M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new qe(new pi(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:os(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ie,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new qe(new ze(2,2),new ti({name:"BackgroundMaterial",uniforms:os(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,w){b.getRGB(Oo,Mc(s)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),o=w,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,p(a,o)},render:g,addToRenderList:_,dispose:m}}function lm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,N,V,C,W){let $=!1,q=u(D,C,V,N);r!==q&&(r=q,c(r.object)),$=f(D,C,V,W),$&&g(D,C,V,W),W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(D,N,V,C),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,N,V,C){let W=C.wireframe===!0,$=i[N.id];$===void 0&&($={},i[N.id]=$);let q=D.isInstancedMesh===!0?D.id:0,nt=$[q];nt===void 0&&(nt={},$[q]=nt);let Y=nt[V.id];Y===void 0&&(Y={},nt[V.id]=Y);let tt=Y[W];return tt===void 0&&(tt=d(l()),Y[W]=tt),tt}function d(D){let N=[],V=[],C=[];for(let W=0;W<e;W++)N[W]=0,V[W]=0,C[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:V,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,N,V,C){let W=r.attributes,$=N.attributes,q=0,nt=V.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=W[Y],St=$[Y];if(St===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),et===void 0||et.attribute!==St||St&&et.data!==St.data)return!0;q++}return r.attributesNum!==q||r.index!==C}function g(D,N,V,C){let W={},$=N.attributes,q=0,nt=V.getAttributes();for(let Y in nt)if(nt[Y].location>=0){let et=$[Y];et===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(et=D.instanceColor));let St={};St.attribute=et,et&&et.data&&(St.data=et.data),W[Y]=St,q++}r.attributes=W,r.attributesNum=q,r.index=C}function _(){let D=r.newAttributes;for(let N=0,V=D.length;N<V;N++)D[N]=0}function p(D){m(D,0)}function m(D,N){let V=r.newAttributes,C=r.enabledAttributes,W=r.attributeDivisors;V[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),W[D]!==N&&(s.vertexAttribDivisor(D,N),W[D]=N)}function b(){let D=r.newAttributes,N=r.enabledAttributes;for(let V=0,C=N.length;V<C;V++)N[V]!==D[V]&&(s.disableVertexAttribArray(V),N[V]=0)}function w(D,N,V,C,W,$,q){q===!0?s.vertexAttribIPointer(D,N,V,W,$):s.vertexAttribPointer(D,N,V,C,W,$)}function M(D,N,V,C){_();let W=C.attributes,$=V.getAttributes(),q=N.defaultAttributeValues;for(let nt in $){let Y=$[nt];if(Y.location>=0){let tt=W[nt];if(tt===void 0&&(nt==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),nt==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let et=tt.normalized,St=tt.itemSize,Ot=t.get(tt);if(Ot===void 0)continue;let J=Ot.buffer,gt=Ot.type,yt=Ot.bytesPerElement,At=gt===s.INT||gt===s.UNSIGNED_INT||tt.gpuType===Qa;if(tt.isInterleavedBufferAttribute){let vt=tt.data,Bt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,Se=tt.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let It=0;It<Y.locationSize;It++)m(Y.location+It,vt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let It=0;It<Y.locationSize;It++)p(Y.location+It);s.bindBuffer(s.ARRAY_BUFFER,J);for(let It=0;It<Y.locationSize;It++)w(Y.location+It,St/Y.locationSize,gt,et,Bt*yt,(Se+St/Y.locationSize*It)*yt,At)}else{if(tt.isInstancedBufferAttribute){for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<Y.locationSize;vt++)p(Y.location+vt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let vt=0;vt<Y.locationSize;vt++)w(Y.location+vt,St/Y.locationSize,gt,et,St*yt,St/Y.locationSize*vt*yt,At)}}else if(q!==void 0){let et=q[nt];if(et!==void 0)switch(et.length){case 2:s.vertexAttrib2fv(Y.location,et);break;case 3:s.vertexAttrib3fv(Y.location,et);break;case 4:s.vertexAttrib4fv(Y.location,et);break;default:s.vertexAttrib1fv(Y.location,et)}}}}b()}function A(){L();for(let D in i){let N=i[D];for(let V in N){let C=N[V];for(let W in C){let $=C[W];for(let q in $)h($[q].object),delete $[q];delete C[W]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let V in N){let C=N[V];for(let W in C){let $=C[W];for(let q in $)h($[q].object),delete $[q];delete C[W]}}delete i[D.id]}function v(D){for(let N in i){let V=i[N];for(let C in V){let W=V[C];if(W[D.id]===void 0)continue;let $=W[D.id];for(let q in $)h($[q].object),delete $[q];delete W[D.id]}}}function S(D){for(let N in i){let V=i[N],C=D.isInstancedMesh===!0?D.id:0,W=V[C];if(W!==void 0){for(let $ in W){let q=W[$];for(let nt in q)h(q[nt].object),delete q[nt];delete W[$]}delete V[C],Object.keys(V).length===0&&delete i[N]}}}function L(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function cm(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function hm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==zi&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==gi&&v!==ki&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),E=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,maxSamples:A,samples:E}}function um(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Fi,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!n||g===null||g.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,w=b*4,M=m.clippingState||null;l.value=M,M=h(g,d,w,f);for(let A=0;A!==w;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,M=f;w!==_;++w,M+=4)a.copy(u[w]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Cr=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new hr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new pi(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:is});r.uniforms.tEquirect.value=e;let a=new qe(n,r),o=e.minFilter;return e.minFilter===fn&&(e.minFilter=ke),new Os(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Au=256,dm=3,fm=20,Zu=256,Ju=16,pm=3,mm=new O,gm=new Ct,Bo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Os(1,10,null),this._boxMesh=new qe(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=mm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(gm));let p=new Os(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Iu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Au,Mu(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===ks?this._setSize(t.image.length===0?Au:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ru(t,!1,!1),i=Math.log2(t)-dm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ru(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Iu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vm(),this._integrationMaterial=_m());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ju);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-pm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ru(s,t,e){return new Cr(s,{minFilter:fn,generateMipmaps:t,type:vi,colorSpace:Zn,depthBuffer:e})}function Ir(s,t,e){return new ti({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Xe,blending:is,depthTest:!1,depthWrite:!1})}function vm(){return Ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function _m(){return Ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function xm(){return Ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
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
	`)}function Cu(){return Ir("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Iu(){return Ir("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ym(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Za||f===Ja)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Cr(g.height);return _.fromEquirectangularTexture(s,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Za||f===Ja,_=f===rs||f===ks;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Bo(s)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let b=d.image;return g&&b&&b.height>0||_&&b&&l(b)?(i===null&&(i=new Bo(s)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Za?d.mapping=rs:f===Ja&&(d.mapping=ks),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function bm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&tr("WebGLRenderer: "+i+" extension not supported."),n}}}function Mm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let b=_!==null?_.array.length:p.array.length/3-1,w=p.count>=65535?lr:or,M=new w(Math.ceil(b/3)*6,1),A=M.array;if(_!==null){let v=_.array;m=_.version;for(let S=0,L=0;S<b;S+=3){let R=v[S+0],D=v[S+1],N=v[S+2];A[L++]=R,A[L++]=D,A[L++]=D,A[L++]=N,A[L++]=N,A[L++]=R}}else{m=p.version;for(let v=0,S=0;v<b;v+=3){let L=v+0,R=v+1,D=v+2;A[S++]=L,A[S++]=R,A[S++]=R,A[S++]=D,A[S++]=D,A[S++]=L}}M.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,M)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in n){let _=n[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Sm(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function wm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Em(s,t,e){let i=new WeakMap,n=new re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;f===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let M=o.attributes.position.count*w,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let E=new Float32Array(M*A*4*u),v=new rr(E,M,A,u);v.type=ki,v.needsUpdate=!0;let S=w*4;for(let R=0;R<u;R++){let D=p[R],N=m[R],V=b[R],C=M*A*4*R;for(let W=0;W<D.count;W++){let $=W*S;f===!0&&(n.fromBufferAttribute(D,W),E[C+$+0]=n.x,E[C+$+1]=n.y,E[C+$+2]=n.z,E[C+$+3]=0),g===!0&&(n.fromBufferAttribute(N,W),E[C+$+4]=n.x,E[C+$+5]=n.y,E[C+$+6]=n.z,E[C+$+7]=0),_===!0&&(n.fromBufferAttribute(V,W),E[C+$+8]=n.x,E[C+$+9]=n.y,E[C+$+10]=n.z,E[C+$+11]=V.itemSize===4?n.w:1)}}d={count:u,texture:v,size:new kt(M,A)},i.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Tm(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Am={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[nc]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function Rm(s,t,e,i,n,r){let a=new Qe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new be;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(h,u),f=new Ya(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,b=null,w=[],M=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),l!==null&&l.setSize(A,E);for(let v=0;v<w.length;v++){let S=w[v];S.setSize&&S.setSize(A,E)}},this.setEffects=function(A){w=A,M=w.length>0&&w[0].isRenderPass===!0;let E=a.width,v=a.height;w.length>0&&o===null&&(o=new Qe(E,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(E,v,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&w.some(L=>L.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new dn(E,v),r===!0&&(c.format=pn,c.type=as)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let L=0;L<w.length;L++){let R=w[L];R.setSize&&R.setSize(E,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,E){if(p||A.toneMapping===Ji&&w.length===0)return!1;if(b=E,E!==null){let v=E.width,S=E.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=Ji,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=m,p=!0;let v=a,S=o;for(let L=0;L<w.length;L++){let R=w[L];R.enabled!==!1&&(R.render(A,S,v,E),R.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,u.defines={},Yt.getTransfer(g)===ie&&(u.defines.SRGB_TRANSFER="");let L=Am[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(b),A.render(d,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var ju=new oi,Qu=new dn(1,1),td=new ur(1),ed=new rr,id=new Ia,nd=new hr,Pu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function Vs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Pu[n];if(r===void 0&&(r=new Float32Array(n),Pu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function zo(s,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Cm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Im(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Pm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Lm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Dm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Uu.set(i),s.uniformMatrix2fv(this.addr,!1,Uu),Le(e,i)}}function Nm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Nu.set(i),s.uniformMatrix3fv(this.addr,!1,Nu),Le(e,i)}}function Um(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Du.set(i),s.uniformMatrix4fv(this.addr,!1,Du),Le(e,i)}}function Om(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Fm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function Bm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function zm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Hm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Vm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Gm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function Ho(s){return s.version===0&&(s.compareFunction=_c,s.needsUpdate=!0),s}function Wm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ho(Qu):r=ju,e.setTexture2D(t||r,n)}function qm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||id,n)}function Xm(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ho(td):r=nd,e.setTextureCube(t||r,n)}function $m(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ed,n)}function Ym(s){switch(s){case 5126:return Cm;case 35664:return Im;case 35665:return Pm;case 35666:return Lm;case 35674:return Dm;case 35675:return Nm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return Fm;case 35668:case 35672:return Bm;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Hm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return $m}}function Km(s,t){s.uniform1fv(this.addr,t)}function Zm(s,t){let e=Vs(t,this.size,2);s.uniform2fv(this.addr,e)}function Jm(s,t){let e=Vs(t,this.size,3);s.uniform3fv(this.addr,e)}function jm(s,t){let e=Vs(t,this.size,4);s.uniform4fv(this.addr,e)}function Qm(s,t){let e=Vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function tg(s,t){let e=Vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function eg(s,t){let e=Vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ig(s,t){s.uniform1iv(this.addr,t)}function ng(s,t){s.uniform2iv(this.addr,t)}function sg(s,t){s.uniform3iv(this.addr,t)}function rg(s,t){s.uniform4iv(this.addr,t)}function ag(s,t){s.uniform1uiv(this.addr,t)}function og(s,t){s.uniform2uiv(this.addr,t)}function lg(s,t){s.uniform3uiv(this.addr,t)}function cg(s,t){s.uniform4uiv(this.addr,t)}function hg(s,t,e){let i=this.cache,n=t.length,r=zo(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Ho(Qu):a=ju;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function ug(s,t,e){let i=this.cache,n=t.length,r=zo(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||id,r[a])}function dg(s,t,e){let i=this.cache,n=t.length,r=zo(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Ho(td):a=nd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function fg(s,t,e){let i=this.cache,n=t.length,r=zo(e,n);Pe(i,r)||(s.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ed,r[a])}function pg(s){switch(s){case 5126:return Km;case 35664:return Zm;case 35665:return Jm;case 35666:return jm;case 35674:return Qm;case 35675:return tg;case 35676:return eg;case 5124:case 35670:return ig;case 35667:case 35671:return ng;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var Rc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},Cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=pg(e.type)}},Ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Tc=/(\w+)(\])?(\[|\.)?/g;function Ou(s,t){s.seq.push(t),s.map[t.id]=t}function mg(s,t,e){let i=s.name,n=i.length;for(Tc.lastIndex=0;;){let r=Tc.exec(i),a=Tc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ou(e,c===void 0?new Rc(o,s,t):new Cc(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ic(o),Ou(e,u)),e=u}}}var Hs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);mg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Fu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var gg=37297,vg=0;function _g(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bu=new Nt;function xg(s){Yt._getMatrix(Bu,Yt.workingColorSpace,s);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case ir:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ku(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+_g(s.getShaderSource(t),o)}else return r}function yg(s,t){let e=xg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bg={[tc]:"Linear",[ec]:"Reinhard",[ic]:"Cineon",[nc]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function Mg(s,t){let e=bg[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new O;function Sg(){Yt.getLuminanceCoefficients(Fo);let s=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Eg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rr(s){return s!==""}function zu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pc(s){return s.replace(Ag,Rg)}function Rg(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Pc(e)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(s){return s.replace(Cg,Ig)}function Ig(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Gu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Pg={[vr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function Lg(s){return Pg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dg={[ks]:"ENVMAP_MODE_REFRACTION"};function Ng(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ug={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[au]:"ENVMAP_BLENDING_MIX",[ou]:"ENVMAP_BLENDING_ADD"};function Og(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ug[s.combine]||"ENVMAP_BLENDING_NONE"}function Fg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Lg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ng(e),u=Og(e),d=wg(e),f=Eg(r),g=n.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(_=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Gu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,yg("linearToOutputTexel",e.outputColorSpace),Sg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Pc(a),a=zu(a,e),a=Hu(a,e),o=Pc(o),o=zu(o,e),o=Hu(o,e),a=Vu(a),o=Vu(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+_+a,w=m+p+o,M=Fu(n,n.VERTEX_SHADER,b),A=Fu(n,n.FRAGMENT_SHADER,w);n.attachShader(g,M),n.attachShader(g,A),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function E(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(g)||"",N=n.getShaderInfoLog(M)||"",V=n.getShaderInfoLog(A)||"",C=D.trim(),W=N.trim(),$=V.trim(),q=!0,nt=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,M,A);else{let Y=ku(n,M,"vertex"),tt=ku(n,A,"fragment");Lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+Y+`
`+tt)}else C!==""?Pt("WebGLProgram: Program Info Log:",C):(W===""||$==="")&&(nt=!1);nt&&(R.diagnostics={runnable:q,programLog:C,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:p}})}n.deleteShader(M),n.deleteShader(A),v=new Hs(n,g),S=Tg(n,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(g,gg)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var Bg=0,Lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Dc(t),e.set(t,i)),i}},Dc=class{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}};function kg(s){return s===Nn||s===Sr||s===wr}function zg(s,t,e,i,n,r){let a=new ar,o=new Lc,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,L,R,D,N){let V=R.fog,C=D.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,q=t.get(v.envMap||W,$),nt=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&Pt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,et=tt!==void 0?tt.length:0,St=0;C.morphAttributes.position!==void 0&&(St=1),C.morphAttributes.normal!==void 0&&(St=2),C.morphAttributes.color!==void 0&&(St=3);let Ot,J,gt,yt;if(nt){let pt=Qi[nt];Ot=pt.vertexShader,J=pt.fragmentShader}else{Ot=v.vertexShader,J=v.fragmentShader;let pt=o.getVertexShaderStage(v),se=o.getFragmentShaderStage(v);o.update(v,pt,se),gt=pt.id,yt=se.id}let At=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,It=!!v.map,ne=!!v.matcap,ae=!!q,qt=ae&&q.isPMREMTexture===!0,Ge=!!v.aoMap,Ae=!!v.lightMap,ai=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,Vi=!!v.displacementMap,De=!!v.emissiveMap,_i=!!v.metalnessMap,xi=!!v.roughnessMap,yi=v.anisotropy>0,U=v.clearcoat>0,bi=v.diffuseRoughness>0,pe=v.dispersion>0,me=v.retroreflectivity>0,ft=v.iridescence>0,Re=v.sheen>0,Rt=v.transmission>0,Ut=yi&&!!v.anisotropyMap,T=U&&!!v.clearcoatMap,x=U&&!!v.clearcoatNormalMap,k=U&&!!v.clearcoatRoughnessMap,it=bi&&!!v.diffuseRoughnessMap,Q=ft&&!!v.iridescenceMap,at=ft&&!!v.iridescenceThicknessMap,ut=Re&&!!v.sheenColorMap,K=Re&&!!v.sheenRoughnessMap,Z=!!v.specularMap,lt=!!v.specularColorMap,I=!!v.specularIntensityMap,j=Rt&&!!v.transmissionMap,X=Rt&&!!v.thicknessMap,ct=!!v.gradientMap,rt=!!v.alphaMap,ot=v.alphaTest>0,Et=!!v.alphaHash,Vt=!!v.extensions,st=Ji;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(st=s.toneMapping);let Tt=qt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ht={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:Ot,fragmentShader:J,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,outputColorSpace:At===null?s.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:It,matcap:ne,envMap:ae,envMapMode:ae&&q.mapping,envMapPMREM:qt,envMapMaxLod:qt?Tt.length-1:null,envMapSize:qt?Tt[0].width:null,aoMap:Ge,lightMap:Ae,bumpMap:ai,normalMap:_e,displacementMap:Vi,emissiveMap:De,normalMapObjectSpace:_e&&v.normalMapType===hu,normalMapTangentSpace:_e&&v.normalMapType===mc,packedNormalMap:_e&&v.normalMapType===mc&&kg(v.normalMap.format),metalnessMap:_i,roughnessMap:xi,anisotropy:yi,anisotropyMap:Ut,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:bi,diffuseRoughnessMap:it,dispersion:pe,retroreflection:me,iridescence:ft,iridescenceMap:Q,iridescenceThicknessMap:at,sheen:Re,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:Z,specularColorMap:lt,specularIntensityMap:I,transmission:Rt,transmissionMap:j,thicknessMap:X,gradientMap:ct,opaque:v.transparent===!1&&v.blending===Bs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:ot,alphaHash:Et,combine:v.combine,mapUv:It&&f(v.map.channel),aoMapUv:Ge&&f(v.aoMap.channel),lightMapUv:Ae&&f(v.lightMap.channel),bumpMapUv:ai&&f(v.bumpMap.channel),normalMapUv:_e&&f(v.normalMap.channel),displacementMapUv:Vi&&f(v.displacementMap.channel),emissiveMapUv:De&&f(v.emissiveMap.channel),metalnessMapUv:_i&&f(v.metalnessMap.channel),roughnessMapUv:xi&&f(v.roughnessMap.channel),anisotropyMapUv:Ut&&f(v.anisotropyMap.channel),clearcoatMapUv:T&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&f(v.sheenRoughnessMap.channel),specularMapUv:Z&&f(v.specularMap.channel),specularColorMapUv:lt&&f(v.specularColorMap.channel),specularIntensityMapUv:I&&f(v.specularIntensityMap.channel),transmissionMapUv:j&&f(v.transmissionMap.channel),thicknessMapUv:X&&f(v.thicknessMap.channel),alphaMapUv:rt&&f(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||yi),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(It||rt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:st,decodeVideoTexture:It&&v.map.isVideoTexture===!0&&Yt.getTransfer(v.map.colorSpace)===ie,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(v.emissiveMap.colorSpace)===ie,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ue,flipSided:v.side===Xe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let S=d[v.type],L;if(S){let R=Qi[S];L=wu.clone(R.uniforms)}else L=v.uniforms;return L}function w(v,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new Fg(s,S,v,n),c.push(L),h.set(S,L)),L}function M(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function Hg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Vg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let b=s[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},s[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=g,b.materialVariant=a(d),b.groupOrder=_,b.renderOrder=d.renderOrder,b.z=p,b.group=m),t++,b}function l(d,f,g,_,p,m,b){b.reversedDepth===!0&&(p=-p);let w=o(d,f,g,_,p,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):e.push(w)}function c(d,f,g,_,p,m){let b=o(d,f,g,_,p,m);g.transmission>0?i.unshift(b):g.transparent===!0?n.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||Vg),i.length>1&&i.sort(f||Wu),n.length>1&&n.sort(f||Wu)}function u(){for(let d=t,f=s.length;d<f;d++){let g=s[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function Gg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new qu,s.set(i,[a])):n>=r.length?(a=new qu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Ct};break;case"SpotLight":e={position:new O,direction:new O,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":e={color:new Ct,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function qg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Xg=0;function $g(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Yg(s){let t=new Wg,e=qg(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let n=new O,r=new ve,a=new ve;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,w=0,M=0,A=0,E=0,v=0,S=0,L=0,R=0;c.sort($g);for(let N=0,V=c.length;N<V;N++){let C=c[N],W=C.color,$=C.intensity,q=C.distance,nt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Nn?nt=C.shadow.map.texture:nt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=W.r*$,u+=W.g*$,d+=W.b*$;else if(C.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(C.sh.coefficients[Y],$);R++}else if(C.isSunLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=nt;let St=tt.getViewportCount();for(let Ot=0;Ot<St;Ot++)i.sunShadowMatrix[_+Ot]=tt.getMatrix(Ot),i.sunShadowCascade[_+Ot]=tt._cascadeData[Ot];_+=St,g++}i.sun[f]=Y,f++}else if(C.isDirectionalLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=nt,i.directionalShadowMatrix[p]=C.shadow.matrix,A++}i.directional[p]=Y,p++}else if(C.isSpotLight){let Y=t.get(C);Y.position.setFromMatrixPosition(C.matrixWorld),Y.color.copy(W).multiplyScalar($),Y.distance=q,Y.coneCos=Math.cos(C.angle),Y.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),Y.decay=C.decay,i.spot[b]=Y;let tt=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,tt.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[b]=tt.matrix,C.castShadow){let et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,i.spotShadow[b]=et,i.spotShadowMap[b]=nt,v++}b++}else if(C.isRectAreaLight){let Y=t.get(C);Y.color.copy(W).multiplyScalar($),Y.halfWidth.set(C.width*.5,0,0),Y.halfHeight.set(0,C.height*.5,0),i.rectArea[w]=Y,w++}else if(C.isPointLight){let Y=t.get(C);if(Y.color.copy(C.color).multiplyScalar(C.intensity),Y.distance=C.distance,Y.decay=C.decay,C.castShadow){let tt=C.shadow,et=e.get(C);et.shadowIntensity=tt.intensity,et.shadowBias=tt.bias,et.shadowNormalBias=tt.normalBias,et.shadowRadius=tt.radius,et.shadowMapSize=tt.mapSize,et.shadowCameraNear=tt.camera.near,et.shadowCameraFar=tt.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=C.shadow.matrix,E++}i.point[m]=Y,m++}else if(C.isHemisphereLight){let Y=t.get(C);Y.skyColor.copy(C.color).multiplyScalar($),Y.groundColor.copy(C.groundColor).multiplyScalar($),i.hemi[M]=Y,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==b||D.rectAreaLength!==w||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==A||D.numPointShadows!==E||D.numSpotShadows!==v||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=w,i.point.length=m,i.hemi.length=M,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=b,D.rectAreaLength=w,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=A,D.numPointShadows=E,D.numSpotShadows=v,D.numSpotMaps=S,D.numLightProbes=R,i.version=Xg++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let M=c[b];if(M.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),d++}else if(M.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),n.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),g++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Xu(s){let t=new Yg(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Xu(s),t.set(n,[o])):r>=a.length?(o=new Xu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,jg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Qg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],$u=new ve,Ar=new O,Ac=new O;function tv(s,t,e){let i=new Qn,n=new kt,r=new kt,a=new re,o=new Oa,l=new Fa,c={},h=e.maxTextureSize,u={[Ci]:Xe,[Xe]:Ci,[ue]:ue},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new be;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let m=this.type;this.render=function(E,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Hh&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let L=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),N=s.state;N.setBlending(is),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let V=m!==this.type;V&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(W=>W.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,W=E.length;C<W;C++){let $=E[C],q=$.shadow;if(q===void 0){Pt("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let nt=q.getFrameExtents();n.multiply(nt),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,q.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||V===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Fs){if($.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Qe(n.x,n.y,{format:Nn,type:vi,minFilter:ke,magFilter:ke,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new dn(n.x,n.y,ki),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=un,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Be,q.map.depthTexture.magFilter=Be}else $.isPointLight?(q.map=new Cr(n.x),q.map.depthTexture=new ur(n.x,Bi)):(q.map=new Qe(n.x,n.y),q.map.depthTexture=new dn(n.x,n.y,Bi)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=un,this.type===vr?(q.map.depthTexture.compareFunction=Y?vc:gc,q.map.depthTexture.minFilter=ke,q.map.depthTexture.magFilter=ke):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Be,q.map.depthTexture.magFilter=Be);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==n.x||q.map.height!==n.y)&&q.map.setSize(n.x,n.y);let tt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();$.isPointLight!==!0&&q.updateMatrices($,S);let et=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:S.layers;for(let St=0;St<tt;St++){let Ot=q.getCamera(St);if($.isPointLight){let J=q.camera,gt=q.matrix,yt=$.distance||J.far;yt!==J.far&&(J.far=yt,J.updateProjectionMatrix()),Ar.setFromMatrixPosition($.matrixWorld),J.position.copy(Ar),Ac.copy(J.position),Ac.add(jg[St]),J.up.copy(Qg[St]),J.lookAt(Ac),J.updateMatrixWorld(),gt.makeTranslation(-Ar.x,-Ar.y,-Ar.z),$u.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),q._frustum.setFromProjectionMatrix($u,J.coordinateSystem,J.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,St),s.clear();else{St===0&&(s.setRenderTarget(q.map),s.clear());let J=q.getViewport(St);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),N.viewport(a)}i=q.getFrustum(St),M(v,S,Ot,$,et,this.type)}q.isPointLightShadow!==!0&&this.type===Fs&&b(q,S),q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(L,R,D)};function b(E,v){let S=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Qe(n.x,n.y,{format:Nn,type:vi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,S,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,S,f,_,null)}function w(E,v,S,L){let R=null,D=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,V=v.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let W=C[V];W===void 0&&(W=R.clone(),C[V]=W,v.addEventListener("dispose",A)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,L===Fs?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=S}return R}function M(E,v,S,L,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===Fs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let C=t.update(E),W=E.material;if(Array.isArray(W)){let $=C.groups;for(let q=0,nt=$.length;q<nt;q++){let Y=$[q],tt=W[Y.materialIndex];if(tt&&tt.visible){let et=w(E,tt,L,D);E.onBeforeShadow(s,E,v,S,C,et,Y),s.renderBufferDirect(S,null,C,et,E,Y),E.onAfterShadow(s,E,v,S,C,et,Y)}}}else if(W.visible){let $=w(E,W,L,D);E.onBeforeShadow(s,E,v,S,C,$,null),s.renderBufferDirect(S,null,C,$,E,null),E.onAfterShadow(s,E,v,S,C,$,null)}}let V=E.children;for(let C=0,W=V.length;C<W;C++)M(V[C],v,S,L,R,D)}function A(E){E.target.removeEventListener("dispose",A);for(let S in c){let L=c[S],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function ev(s,t){function e(){let I=!1,j=new re,X=null,ct=new re(0,0,0,0);return{setMask:function(rt){X!==rt&&!I&&(s.colorMask(rt,rt,rt,rt),X=rt)},setLocked:function(rt){I=rt},setClear:function(rt,ot,Et,Vt,st){st===!0&&(rt*=Vt,ot*=Vt,Et*=Vt),j.set(rt,ot,Et,Vt),ct.equals(j)===!1&&(s.clearColor(rt,ot,Et,Vt),ct.copy(j))},reset:function(){I=!1,X=null,ct.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,X=null,ct=null,rt=null;return{setReversed:function(ot){if(j!==ot){let Et=t.get("EXT_clip_control");ot?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),j=ot;let Vt=rt;rt=null,this.setClear(Vt)}},getReversed:function(){return j},setTest:function(ot){ot?vt(s.DEPTH_TEST):Bt(s.DEPTH_TEST)},setMask:function(ot){X!==ot&&!I&&(s.depthMask(ot),X=ot)},setFunc:function(ot){if(j&&(ot=bu[ot]),ct!==ot){switch(ot){case va:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case xa:s.depthFunc(s.LESS);break;case Cs:s.depthFunc(s.LEQUAL);break;case ya:s.depthFunc(s.EQUAL);break;case ba:s.depthFunc(s.GEQUAL);break;case Ma:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=ot}},setLocked:function(ot){I=ot},setClear:function(ot){rt!==ot&&(rt=ot,j&&(ot=1-ot),s.clearDepth(ot))},reset:function(){I=!1,X=null,ct=null,rt=null,j=!1}}}function n(){let I=!1,j=null,X=null,ct=null,rt=null,ot=null,Et=null,Vt=null,st=null;return{setTest:function(Tt){I||(Tt?vt(s.STENCIL_TEST):Bt(s.STENCIL_TEST))},setMask:function(Tt){j!==Tt&&!I&&(s.stencilMask(Tt),j=Tt)},setFunc:function(Tt,Ht,pt){(X!==Tt||ct!==Ht||rt!==pt)&&(s.stencilFunc(Tt,Ht,pt),X=Tt,ct=Ht,rt=pt)},setOp:function(Tt,Ht,pt){(ot!==Tt||Et!==Ht||Vt!==pt)&&(s.stencilOp(Tt,Ht,pt),ot=Tt,Et=Ht,Vt=pt)},setLocked:function(Tt){I=Tt},setClear:function(Tt){st!==Tt&&(s.clearStencil(Tt),st=Tt)},reset:function(){I=!1,j=null,X=null,ct=null,rt=null,ot=null,Et=null,Vt=null,st=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,w=null,M=null,A=null,E=null,v=null,S=new Ct(0,0,0),L=0,R=!1,D=null,N=null,V=null,C=null,W=null,$=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,nt=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=nt>=1):Y.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=nt>=2);let tt=null,et={},St=s.getParameter(s.SCISSOR_BOX),Ot=s.getParameter(s.VIEWPORT),J=new re().fromArray(St),gt=new re().fromArray(Ot);function yt(I,j,X,ct){let rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(I,ot),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<X;Et++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(j,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,rt):s.texImage2D(j+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,rt);return ot}let At={};At[s.TEXTURE_2D]=yt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(s.DEPTH_TEST),a.setFunc(Cs),ai(!1),_e(Yl),vt(s.CULL_FACE),Ge(is);function vt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Bt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Se(I,j){return d[I]!==j?(s.bindFramebuffer(I,j),d[I]=j,I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=j),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=j),!0):!1}function It(I,j){let X=g,ct=!1;if(I){X=f.get(j),X===void 0&&(X=[],f.set(j,X));let rt=I.textures;if(X.length!==rt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,Et=rt.length;ot<Et;ot++)X[ot]=s.COLOR_ATTACHMENT0+ot;X.length=rt.length,ct=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,ct=!0);ct&&s.drawBuffers(X)}function ne(I){return _!==I?(s.useProgram(I),_=I,!0):!1}let ae={[ss]:s.FUNC_ADD,[Gh]:s.FUNC_SUBTRACT,[Wh]:s.FUNC_REVERSE_SUBTRACT};ae[qh]=s.MIN,ae[Xh]=s.MAX;let qt={[$h]:s.ZERO,[Yh]:s.ONE,[Kh]:s.SRC_COLOR,[Jl]:s.SRC_ALPHA,[eu]:s.SRC_ALPHA_SATURATE,[Qh]:s.DST_COLOR,[Jh]:s.DST_ALPHA,[Zh]:s.ONE_MINUS_SRC_COLOR,[jl]:s.ONE_MINUS_SRC_ALPHA,[tu]:s.ONE_MINUS_DST_COLOR,[jh]:s.ONE_MINUS_DST_ALPHA,[iu]:s.CONSTANT_COLOR,[nu]:s.ONE_MINUS_CONSTANT_COLOR,[su]:s.CONSTANT_ALPHA,[ru]:s.ONE_MINUS_CONSTANT_ALPHA};function Ge(I,j,X,ct,rt,ot,Et,Vt,st,Tt){if(I===is){p===!0&&(Bt(s.BLEND),p=!1);return}if(p===!1&&(vt(s.BLEND),p=!0),I!==Vh){if(I!==m||Tt!==R){if((b!==ss||A!==ss)&&(s.blendEquation(s.FUNC_ADD),b=ss,A=ss),Tt)switch(I){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFunc(s.ONE,s.ONE);break;case Kl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",I);break}else switch(I){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Kl:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zl:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",I);break}w=null,M=null,E=null,v=null,S.set(0,0,0),L=0,m=I,R=Tt}return}rt=rt||j,ot=ot||X,Et=Et||ct,(j!==b||rt!==A)&&(s.blendEquationSeparate(ae[j],ae[rt]),b=j,A=rt),(X!==w||ct!==M||ot!==E||Et!==v)&&(s.blendFuncSeparate(qt[X],qt[ct],qt[ot],qt[Et]),w=X,M=ct,E=ot,v=Et),(Vt.equals(S)===!1||st!==L)&&(s.blendColor(Vt.r,Vt.g,Vt.b,st),S.copy(Vt),L=st),m=I,R=!1}function Ae(I,j){I.side===ue?Bt(s.CULL_FACE):vt(s.CULL_FACE);let X=I.side===Xe;j&&(X=!X),ai(X),I.blending===Bs&&I.transparent===!1?Ge(is):Ge(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ct=I.stencilWrite;o.setTest(ct),ct&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),De(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(s.SAMPLE_ALPHA_TO_COVERAGE):Bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ai(I){D!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),D=I)}function _e(I){I!==kh?(vt(s.CULL_FACE),I!==N&&(I===Yl?s.cullFace(s.BACK):I===zh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Bt(s.CULL_FACE),N=I}function Vi(I){I!==V&&(q&&s.lineWidth(I),V=I)}function De(I,j,X){I?(vt(s.POLYGON_OFFSET_FILL),(C!==j||W!==X)&&(C=j,W=X,a.getReversed()&&(j=-j,X=-X),s.polygonOffset(j,X))):Bt(s.POLYGON_OFFSET_FILL)}function _i(I){I?vt(s.SCISSOR_TEST):Bt(s.SCISSOR_TEST)}function xi(I){I===void 0&&(I=s.TEXTURE0+$-1),tt!==I&&(s.activeTexture(I),tt=I)}function yi(I,j,X){X===void 0&&(tt===null?X=s.TEXTURE0+$-1:X=tt);let ct=et[X];ct===void 0&&(ct={type:void 0,texture:void 0},et[X]=ct),(ct.type!==I||ct.texture!==j)&&(tt!==X&&(s.activeTexture(X),tt=X),s.bindTexture(I,j||At[I]),ct.type=I,ct.texture=j)}function U(){let I=et[tt];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function bi(){try{s.compressedTexImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function pe(){try{s.compressedTexImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function me(){try{s.texSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function ft(){try{s.texSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Re(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Ut(){try{s.texStorage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function T(){try{s.texStorage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function x(){try{s.texImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function k(){try{s.texImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function it(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function Q(I,j){u[I]!==j&&(s.pixelStorei(I,j),u[I]=j)}function at(I){J.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),J.copy(I))}function ut(I){gt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function K(I,j){let X=c.get(j);X===void 0&&(X=new WeakMap,c.set(j,X));let ct=X.get(I);ct===void 0&&(ct=s.getUniformBlockIndex(j,I.name),s.uniformBlockBinding(j,ct,ct),X.set(I,ct))}function Z(I,j,X){let rt=c.get(j).get(I);l[rt]!==X&&(s.bindBufferBase(s.UNIFORM_BUFFER,rt,X),l[rt]=X)}function lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,et={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,b=null,w=null,M=null,A=null,E=null,v=null,S=new Ct(0,0,0),L=0,R=!1,D=null,N=null,V=null,C=null,W=null,J.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Bt,bindFramebuffer:Se,drawBuffers:It,useProgram:ne,setBlending:Ge,setMaterial:Ae,setFlipSided:ai,setCullFace:_e,setLineWidth:Vi,setPolygonOffset:De,setScissorTest:_i,activeTexture:xi,bindTexture:yi,unbindTexture:U,compressedTexImage2D:bi,compressedTexImage3D:pe,texImage2D:x,texImage3D:k,pixelStorei:Q,getParameter:it,updateUBOMapping:K,uniformBlockBinding:Z,texStorage2D:Ut,texStorage3D:T,texSubImage2D:me,texSubImage3D:ft,compressedTexSubImage2D:Re,compressedTexSubImage3D:Rt,scissor:at,viewport:ut,reset:lt}}function iv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return p?new OffscreenCanvas(T,x):sr("canvas")}function b(T,x,k){let it=1,Q=Ut(T);if((Q.width>k||Q.height>k)&&(it=k/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let at=Math.floor(it*Q.width),ut=Math.floor(it*Q.height);d===void 0&&(d=m(at,ut));let K=x?m(at,ut):d;return K.width=at,K.height=ut,K.getContext("2d").drawImage(T,0,0,at,ut),Pt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+at+"x"+ut+")."),K}else return"data"in T&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function w(T){return T.generateMipmaps}function M(T){s.generateMipmap(T)}function A(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(T,x,k,it,Q,at=!1){if(T!==null){if(s[T]!==void 0)return s[T];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ut;it&&(ut=t.get("EXT_texture_norm16"),ut||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=x;if(x===s.RED&&(k===s.FLOAT&&(K=s.R32F),k===s.HALF_FLOAT&&(K=s.R16F),k===s.UNSIGNED_BYTE&&(K=s.R8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),k===s.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),x===s.RED_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.R8UI),k===s.UNSIGNED_SHORT&&(K=s.R16UI),k===s.UNSIGNED_INT&&(K=s.R32UI),k===s.BYTE&&(K=s.R8I),k===s.SHORT&&(K=s.R16I),k===s.INT&&(K=s.R32I)),x===s.RG&&(k===s.FLOAT&&(K=s.RG32F),k===s.HALF_FLOAT&&(K=s.RG16F),k===s.UNSIGNED_BYTE&&(K=s.RG8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),k===s.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),x===s.RG_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RG8UI),k===s.UNSIGNED_SHORT&&(K=s.RG16UI),k===s.UNSIGNED_INT&&(K=s.RG32UI),k===s.BYTE&&(K=s.RG8I),k===s.SHORT&&(K=s.RG16I),k===s.INT&&(K=s.RG32I)),x===s.RGB_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGB8UI),k===s.UNSIGNED_SHORT&&(K=s.RGB16UI),k===s.UNSIGNED_INT&&(K=s.RGB32UI),k===s.BYTE&&(K=s.RGB8I),k===s.SHORT&&(K=s.RGB16I),k===s.INT&&(K=s.RGB32I)),x===s.RGBA_INTEGER&&(k===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),k===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),k===s.UNSIGNED_INT&&(K=s.RGBA32UI),k===s.BYTE&&(K=s.RGBA8I),k===s.SHORT&&(K=s.RGBA16I),k===s.INT&&(K=s.RGBA32I)),x===s.RGB&&(k===s.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),k===s.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),k===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),k===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),x===s.RGBA){let Z=at?ir:Yt.getTransfer(Q);k===s.FLOAT&&(K=s.RGBA32F),k===s.HALF_FLOAT&&(K=s.RGBA16F),k===s.UNSIGNED_BYTE&&(K=Z===ie?s.SRGB8_ALPHA8:s.RGBA8),k===s.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),k===s.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),k===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),k===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(T,x){let k;return T?x===null||x===Bi||x===as?k=s.DEPTH24_STENCIL8:x===ki?k=s.DEPTH32F_STENCIL8:x===zs&&(k=s.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Bi||x===as?k=s.DEPTH_COMPONENT24:x===ki?k=s.DEPTH_COMPONENT32F:x===zs&&(k=s.DEPTH_COMPONENT16),k}function S(T,x){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Be&&T.minFilter!==ke?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function L(T){let x=new WeakRef(T);i.get(T).__ref=x,g.add(x),_.register(T,x,x)}function R(T){let x=i.get(T).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function D(T){V(T.target)}function N(T){C(T.target)}function V(T){T.removeEventListener("dispose",D),R(T),$(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function C(T){T.removeEventListener("dispose",N),R(T),nt(T)}function W(){for(let T of g){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?C(x):V(x))}g.clear(),u.clear()}function $(T){let x=i.get(T);if(x.__webglInit===void 0)return;let k=T.source,it=f.get(k);if(it){let Q=it[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&q(T),Object.keys(it).length===0&&f.delete(k)}i.remove(T)}function q(T){let x=i.get(T);s.deleteTexture(x.__webglTexture);let k=T.source,it=f.get(k);delete it[x.__cacheKey],a.memory.textures--}function nt(T){let x=i.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&V(k),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let at=0;at<x.__webglFramebuffer[Q].length;at++)s.deleteFramebuffer(x.__webglFramebuffer[Q][at]);else s.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)s.deleteFramebuffer(x.__webglFramebuffer[Q]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let it=T.textures;for(let Q=0,at=it.length;Q<at;Q++){let ut=i.get(it[Q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(it[Q])}i.remove(T)}let Y=0;function tt(){Y=0}function et(){return Y}function St(T){Y=T}function Ot(){let T=Y;return T>=n.maxTextures&&Pt("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+n.maxTextures),Y+=1,T}function J(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function gt(T,x){let k=i.get(T);if(T.isVideoTexture&&Re(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let it=T.image;if(it===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,k.__webglTexture,s.TEXTURE0+x)}function yt(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Ae(k,T,x);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,k.__webglTexture,s.TEXTURE0+x)}function At(T,x){let k=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Ae(k,T,x);return}e.bindTexture(s.TEXTURE_3D,k.__webglTexture,s.TEXTURE0+x)}function vt(T,x){let k=i.get(T);if(T.version>0&&k.__version!==T.version){ai(k,T,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+x)}let Bt={[wa]:s.REPEAT,[Xi]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},Se={[Be]:s.NEAREST,[lu]:s.NEAREST_MIPMAP_NEAREST,[_r]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[fn]:s.LINEAR_MIPMAP_LINEAR},It={[du]:s.NEVER,[_c]:s.ALWAYS,[fu]:s.LESS,[gc]:s.LEQUAL,[pu]:s.EQUAL,[vc]:s.GEQUAL,[mu]:s.GREATER,[gu]:s.NOTEQUAL};function ne(T,x){if(x.type===ki&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ke||x.magFilter===ja||x.magFilter===_r||x.magFilter===fn||x.minFilter===ke||x.minFilter===ja||x.minFilter===_r||x.minFilter===fn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Bt[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Bt[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Bt[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,Se[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,Se[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,It[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Be||x.minFilter!==_r&&x.minFilter!==fn||x.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ae(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",D),L(x));let it=x.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let at=J(x);if(at!==T.__cacheKey){Q[at]===void 0&&(Q[at]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[at].usedTimes++;let ut=Q[T.__cacheKey];ut!==void 0&&(Q[T.__cacheKey].usedTimes--,ut.usedTimes===0&&q(x)),T.__cacheKey=at,T.__webglTexture=Q[at].texture}return k}function qt(T,x,k){return Math.floor(Math.floor(T/k)/x)}function Ge(T,x,k,it){let at=T.updateRanges;if(at.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,x.width,x.height,k,it,x.data);else{at.sort((I,j)=>I.start-j.start);let ut=0;for(let I=1;I<at.length;I++){let j=at[ut],X=at[I],ct=j.start+j.count,rt=qt(X.start,x.width,4),ot=qt(j.start,x.width,4);X.start<=ct+1&&rt===ot&&qt(X.start+X.count-1,x.width,4)===rt?j.count=Math.max(j.count,X.start+X.count-j.start):(++ut,at[ut]=X)}at.length=ut+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),Z=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,x.width);for(let I=0,j=at.length;I<j;I++){let X=at[I],ct=Math.floor(X.start/4),rt=Math.ceil(X.count/4),ot=ct%x.width,Et=Math.floor(ct/x.width),Vt=rt,st=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,ot,Et,Vt,st,k,it,x.data)}T.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Ae(T,x,k){let it=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(it=s.TEXTURE_3D);let Q=ae(T,x),at=x.source;e.bindTexture(it,T.__webglTexture,s.TEXTURE0+k);let ut=i.get(at);if(at.version!==ut.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let st=Yt.getPrimaries(Yt.workingColorSpace),Tt=x.colorSpace===mn?null:Yt.getPrimaries(x.colorSpace),Ht=x.colorSpace===mn||st===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=b(x.image,!1,n.maxTextureSize);Z=Rt(x,Z);let lt=r.convert(x.format,x.colorSpace),I=r.convert(x.type),j=E(x.internalFormat,lt,I,x.normalized,x.colorSpace,x.isVideoTexture);ne(it,x);let X,ct=x.mipmaps,rt=x.isVideoTexture!==!0,ot=ut.__version===void 0||Q===!0,Et=at.dataReady,Vt=S(x,Z);if(x.isDepthTexture)j=v(x.format===pn,x.type),ot&&(rt?e.texStorage2D(s.TEXTURE_2D,1,j,Z.width,Z.height):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,I,null));else if(x.isDataTexture)if(ct.length>0){rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,Tt=ct.length;st<Tt;st++)X=ct[st],rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,X.width,X.height,lt,I,X.data):e.texImage2D(s.TEXTURE_2D,st,j,X.width,X.height,0,lt,I,X.data);x.generateMipmaps=!1}else rt?(ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,Z.width,Z.height),Et&&Ge(x,Z,lt,I)):e.texImage2D(s.TEXTURE_2D,0,j,Z.width,Z.height,0,lt,I,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){rt&&ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,ct[0].width,ct[0].height,Z.depth);for(let st=0,Tt=ct.length;st<Tt;st++)if(X=ct[st],x.format!==zi)if(lt!==null)if(rt){if(Et)if(x.layerUpdates.size>0){let Ht=Ec(X.width,X.height,x.format,x.type);for(let pt of x.layerUpdates){let se=X.data.subarray(pt*Ht/X.data.BYTES_PER_ELEMENT,(pt+1)*Ht/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,pt,X.width,X.height,1,lt,se)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,Z.depth,lt,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,st,j,X.width,X.height,Z.depth,0,X.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,Z.depth,lt,I,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,st,j,X.width,X.height,Z.depth,0,lt,I,X.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{rt&&ot&&e.texStorage2D(s.TEXTURE_2D,Vt,j,ct[0].width,ct[0].height);for(let st=0,Tt=ct.length;st<Tt;st++)X=ct[st],x.format!==zi?lt!==null?rt?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,st,0,0,X.width,X.height,lt,X.data):e.compressedTexImage2D(s.TEXTURE_2D,st,j,X.width,X.height,0,X.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,X.width,X.height,lt,I,X.data):e.texImage2D(s.TEXTURE_2D,st,j,X.width,X.height,0,lt,I,X.data)}else if(x.isDataArrayTexture)if(rt){if(ot&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Vt,j,Z.width,Z.height,Z.depth),Et)if(x.layerUpdates.size>0){let st=Ec(Z.width,Z.height,x.format,x.type);for(let Tt of x.layerUpdates){let Ht=Z.data.subarray(Tt*st/Z.data.BYTES_PER_ELEMENT,(Tt+1)*st/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Tt,Z.width,Z.height,1,lt,I,Ht)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,lt,I,Z.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,j,Z.width,Z.height,Z.depth,0,lt,I,Z.data);else if(x.isData3DTexture)rt?(ot&&e.texStorage3D(s.TEXTURE_3D,Vt,j,Z.width,Z.height,Z.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,lt,I,Z.data)):e.texImage3D(s.TEXTURE_3D,0,j,Z.width,Z.height,Z.depth,0,lt,I,Z.data);else if(x.isFramebufferTexture){if(ot)if(rt)e.texStorage2D(s.TEXTURE_2D,Vt,j,Z.width,Z.height);else{let st=Z.width,Tt=Z.height;for(let Ht=0;Ht<Vt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,j,st,Tt,0,lt,I,null),st>>=1,Tt>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in s){let st=s.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),Z.parentNode!==st){st.appendChild(Z),u.add(x),st.onpaint=Tt=>{let Ht=Tt.changedElements;for(let pt of u)Ht.includes(pt.image)&&(pt.needsUpdate=!0)},st.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Z);else{let Ht=s.RGBA,pt=s.RGBA,se=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ht,pt,se,Z)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ct.length>0){if(rt&&ot){let st=Ut(ct[0]);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}for(let st=0,Tt=ct.length;st<Tt;st++)X=ct[st],rt?Et&&e.texSubImage2D(s.TEXTURE_2D,st,0,0,lt,I,X):e.texImage2D(s.TEXTURE_2D,st,j,lt,I,X);x.generateMipmaps=!1}else if(rt){if(ot){let st=Ut(Z);e.texStorage2D(s.TEXTURE_2D,Vt,j,st.width,st.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,I,Z)}else e.texImage2D(s.TEXTURE_2D,0,j,lt,I,Z);w(x)&&x.mipmapsAutoUpdate===!0&&M(it),ut.__version=at.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ai(T,x,k){if(x.image.length!==6)return;let it=ae(T,x),Q=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+k);let at=i.get(Q);if(Q.version!==at.__version||it===!0){e.activeTexture(s.TEXTURE0+k);let ut=Yt.getPrimaries(Yt.workingColorSpace),K=x.colorSpace===mn?null:Yt.getPrimaries(x.colorSpace),Z=x.colorSpace===mn||ut===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let lt=x.isCompressedTexture||x.image[0].isCompressedTexture,I=x.image[0]&&x.image[0].isDataTexture,j=[];for(let pt=0;pt<6;pt++)!lt&&!I?j[pt]=b(x.image[pt],!0,n.maxCubemapSize):j[pt]=I?x.image[pt].image:x.image[pt],j[pt]=Rt(x,j[pt]);let X=j[0],ct=r.convert(x.format,x.colorSpace),rt=r.convert(x.type),ot=E(x.internalFormat,ct,rt,x.normalized,x.colorSpace),Et=x.isVideoTexture!==!0,Vt=at.__version===void 0||it===!0,st=Q.dataReady,Tt=S(x,X);ne(s.TEXTURE_CUBE_MAP,x);let Ht;if(x.isDepthTexture){if(ot=v(x.format===pn,x.type),Vt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ot,X.width,X.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,X.width,X.height,0,ct,rt,null)}else if(lt){Et&&Vt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,ot,X.width,X.height);for(let pt=0;pt<6;pt++){Ht=j[pt].mipmaps;for(let se=0;se<Ht.length;se++){let Ne=Ht[se];x.format!==zi?ct!==null?Et?st&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,0,0,Ne.width,Ne.height,ct,Ne.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,ot,Ne.width,Ne.height,0,Ne.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,0,0,Ne.width,Ne.height,ct,rt,Ne.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se,ot,Ne.width,Ne.height,0,ct,rt,Ne.data)}}}else{if(Ht=x.mipmaps,Et&&Vt){Ht.length>0&&Tt++;let pt=Ut(j[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Tt,ot,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(I){Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,j[pt].width,j[pt].height,ct,rt,j[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,j[pt].width,j[pt].height,0,ct,rt,j[pt].data);for(let se=0;se<Ht.length;se++){let _n=Ht[se].image[pt].image;Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,0,0,_n.width,_n.height,ct,rt,_n.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,ot,_n.width,_n.height,0,ct,rt,_n.data)}}else{Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,ct,rt,j[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ot,ct,rt,j[pt]);for(let se=0;se<Ht.length;se++){let Ne=Ht[se];Et?st&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,0,0,ct,rt,Ne.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,se+1,ot,ct,rt,Ne.image[pt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),at.__version=Q.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function _e(T,x,k,it,Q,at){let ut=r.convert(k.format,k.colorSpace),K=r.convert(k.type),Z=E(k.internalFormat,ut,K,k.normalized,k.colorSpace),lt=i.get(x),I=i.get(k);if(I.__renderTarget=x,!lt.__hasExternalTextures){let j=Math.max(1,x.width>>at),X=Math.max(1,x.height>>at);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,at,Z,j,X,x.depth,0,ut,K,null):e.texImage2D(Q,at,Z,j,X,0,ut,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,Q,I.__webglTexture,0,me(x)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,Q,I.__webglTexture,at),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vi(T,x,k){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){let it=x.depthTexture,Q=it&&it.isDepthTexture?it.type:null,at=v(x.stencilBuffer,Q),ut=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ft(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(x),at,x.width,x.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(x),at,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,at,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,T)}else{let it=x.textures;for(let Q=0;Q<it.length;Q++){let at=it[Q],ut=r.convert(at.format,at.colorSpace),K=r.convert(at.type),Z=E(at.internalFormat,ut,K,at.normalized,at.colorSpace);ft(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me(x),Z,x.width,x.height):k?s.renderbufferStorageMultisample(s.RENDERBUFFER,me(x),Z,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,Z,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function De(T,x,k){let it=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(x.depthTexture);Q.__renderTarget=x;let at=it?x.depthTexture.image[0]:x.depthTexture.image;(!Q.__webglTexture||at.width!==x.width||at.height!==x.height)&&(at.width=x.width,at.height=x.height,x.depthTexture.needsUpdate=!0),it?vt(x.depthTexture,0):gt(x.depthTexture,0);let ut=Q.__webglTexture,K=me(x),Z=it?s.TEXTURE_CUBE_MAP_POSITIVE_X+k:s.TEXTURE_2D,lt=x.depthTexture.format===pn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(x.depthTexture.format===un)ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else if(x.depthTexture.format===pn)ft(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,lt,Z,ut,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,lt,Z,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(T){let x=i.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let it=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),it){let Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=it}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let it=0;it<6;it++)De(x.__webglFramebuffer[it],T,it);else T.texture.mipmaps.length>0?De(x.__webglFramebuffer[0],T,0):De(x.__webglFramebuffer,T,0);else if(k){x.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[it]),x.__webglDepthbuffer[it]===void 0)x.__webglDepthbuffer[it]=s.createRenderbuffer(),Vi(x.__webglDepthbuffer[it],T,!1);else{let Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),Vi(x.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xi(T,x,k){let it=i.get(T);x!==void 0&&_e(it.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),k!==void 0&&_i(T)}function yi(T){let x=T.texture,k=i.get(T),it=i.get(x);T.addEventListener("dispose",N),L(T);let Q=T.textures,at=T.isWebGLCubeRenderTarget===!0,ut=Q.length>1;if(ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=x.version,a.memory.textures++),at){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(x.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let Z=0;Z<x.mipmaps.length;Z++)k.__webglFramebuffer[K][Z]=s.createFramebuffer()}else k.__webglFramebuffer[K]=s.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<x.mipmaps.length;K++)k.__webglFramebuffer[K]=s.createFramebuffer()}else k.__webglFramebuffer=s.createFramebuffer();if(ut)for(let K=0,Z=Q.length;K<Z;K++){let lt=i.get(Q[K]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ft(T)===!1){k.__webglMultisampledFramebuffer=s.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<Q.length;K++){let Z=Q[K];k.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let lt=r.convert(Z.format,Z.colorSpace),I=r.convert(Z.type),j=E(Z.internalFormat,lt,I,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),X=me(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,j,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,k.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=s.createRenderbuffer(),Vi(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(at){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),ne(s.TEXTURE_CUBE_MAP,x);for(let K=0;K<6;K++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_e(k.__webglFramebuffer[K][Z],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,Z);else _e(k.__webglFramebuffer[K],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(x)?M(s.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let K=0,Z=Q.length;K<Z;K++){let lt=Q[K],I=i.get(lt),j=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(j=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,I.__webglTexture),ne(j,lt),_e(k.__webglFramebuffer,T,lt,s.COLOR_ATTACHMENT0+K,j,0),w(lt)&&M(j)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(K=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,it.__webglTexture),ne(K,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_e(k.__webglFramebuffer[Z],T,x,s.COLOR_ATTACHMENT0,K,Z);else _e(k.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,K,0);w(x)?M(K):x.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&_i(T)}function U(T){let x=T.textures;for(let k=0,it=x.length;k<it;k++){let Q=x[k];if(w(Q)&&Q.mipmapsAutoUpdate===!0){let at=A(T),ut=i.get(Q).__webglTexture;e.bindTexture(at,ut),M(at),e.unbindTexture()}}}let bi=[];function pe(T){if(T.samples>0){if(ft(T)===!1){let x=T.textures,k=T.width,it=T.height,Q=s.COLOR_BUFFER_BIT,at=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(T),K=x.length>1;if(K)for(let lt=0;lt<x.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<x.length;lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=i.get(x[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,I,0)}s.blitFramebuffer(0,0,k,it,0,0,k,it,Q,s.NEAREST),l===!0&&(bi.length=0,bi.push(s.COLOR_ATTACHMENT0+lt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&bi.push(at),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let lt=0;lt<x.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let I=i.get(x[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,I,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function me(T){return Math.min(n.maxSamples,T.samples)}function ft(T){let x=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Re(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Rt(T,x){let k=T.colorSpace,it=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Zn&&k!==mn&&(Yt.getTransfer(k)===ie?(it!==zi||Q!==gi)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),x}function Ut(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Ot,this.resetTextureUnits=tt,this.getTextureUnits=et,this.setTextureUnits=St,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=At,this.setTextureCube=vt,this.rebindTextures=xi,this.setupRenderTarget=yi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=ft,this.dispose=W}function nv(s,t){function e(i,n=mn){let r,a=Yt.getTransfer(n);if(i===gi)return s.UNSIGNED_BYTE;if(i===to)return s.UNSIGNED_SHORT_4_4_4_4;if(i===eo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===uc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===lc)return s.BYTE;if(i===cc)return s.SHORT;if(i===zs)return s.UNSIGNED_SHORT;if(i===Qa)return s.INT;if(i===Bi)return s.UNSIGNED_INT;if(i===ki)return s.FLOAT;if(i===vi)return s.HALF_FLOAT;if(i===dc)return s.ALPHA;if(i===fc)return s.RGB;if(i===zi)return s.RGBA;if(i===un)return s.DEPTH_COMPONENT;if(i===pn)return s.DEPTH_STENCIL;if(i===pc)return s.RED;if(i===io)return s.RED_INTEGER;if(i===Nn)return s.RG;if(i===no)return s.RG_INTEGER;if(i===so)return s.RGBA_INTEGER;if(i===xr||i===yr||i===br||i===Mr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===ho||i===uo||i===fo||i===po||i===Sr||i===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===ho)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fo)return r.COMPRESSED_R11_EAC;if(i===po)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Sr)return r.COMPRESSED_RG11_EAC;if(i===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===go||i===vo||i===_o||i===xo||i===yo||i===bo||i===Mo||i===So||i===wo||i===Eo||i===To||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===To)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===Po||i===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Io)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===No||i===wr||i===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Nc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new ze(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uc=class extends $i{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Nc,m={},b=e.getContextAttributes(),w=null,M=null,A=[],E=[],v=new kt,S=null,L=null,R=new ni;R.viewport=new re;let D=new ni;D.viewport=new re;let N=[R,D],V=new Ka,C=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let gt=A[J];return gt===void 0&&(gt=new Ls,A[J]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(J){let gt=A[J];return gt===void 0&&(gt=new Ls,A[J]=gt),gt.getGripSpace()},this.getHand=function(J){let gt=A[J];return gt===void 0&&(gt=new Ls,A[J]=gt),gt.getHandSpace()};function $(J){let gt=E.indexOf(J.inputSource);if(gt===-1)return;let yt=A[gt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){n.removeEventListener("select",$),n.removeEventListener("selectstart",$),n.removeEventListener("selectend",$),n.removeEventListener("squeeze",$),n.removeEventListener("squeezestart",$),n.removeEventListener("squeezeend",$),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",nt);for(let J=0;J<A.length;J++){let gt=E[J];gt!==null&&(E[J]=null,A[J].disconnect(gt))}C=null,W=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(w),f=null,d=null,u=null,n=null,M=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let J=L.camera;J.fov=L.fov,J.zoom=L.zoom,J.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(w=t.getRenderTarget(),n.addEventListener("select",$),n.addEventListener("selectstart",$),n.addEventListener("selectend",$),n.addEventListener("squeeze",$),n.addEventListener("squeezestart",$),n.addEventListener("squeezeend",$),n.addEventListener("end",q),n.addEventListener("inputsourceschange",nt),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,At=null,vt=null;b.depth&&(vt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=b.stencil?pn:un,At=b.stencil?as:Bi);let Bt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Bt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Qe(d.textureWidth,d.textureHeight,{format:zi,type:gi,depthTexture:new dn(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,yt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Qe(f.framebufferWidth,f.framebufferHeight,{format:zi,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Ot.setContext(n),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(J){for(let gt=0;gt<J.removed.length;gt++){let yt=J.removed[gt],At=E.indexOf(yt);At>=0&&(E[At]=null,A[At].disconnect(yt))}for(let gt=0;gt<J.added.length;gt++){let yt=J.added[gt],At=E.indexOf(yt);if(At===-1){for(let Bt=0;Bt<A.length;Bt++)if(Bt>=E.length){E.push(yt),At=Bt;break}else if(E[Bt]===null){E[Bt]=yt,At=Bt;break}if(At===-1)break}let vt=A[At];vt&&vt.connect(yt)}}function Y(J,gt){gt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(gt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let gt=J.near,yt=J.far;p.texture!==null&&(p.depthNear>0&&(gt=p.depthNear),p.depthFar>0&&(yt=p.depthFar)),V.near=D.near=R.near=gt,V.far=D.far=R.far=yt,(C!==V.near||W!==V.far)&&(n.updateRenderState({depthNear:V.near,depthFar:V.far}),C=V.near,W=V.far),V.layers.mask=J.layers.mask|6,R.layers.mask=V.layers.mask&-5,D.layers.mask=V.layers.mask&-3;let At=J.parent,vt=V.cameras;Y(V,At);for(let Bt=0;Bt<vt.length;Bt++)Y(vt[Bt],At);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&J.isPerspectiveCamera&&(L={camera:J,fov:J.fov,zoom:J.zoom}),tt(J,V,At)};function tt(J,gt,yt){yt===null?J.matrix.copy(gt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(gt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(gt.projectionMatrix),J.projectionMatrixInverse.copy(gt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Aa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(V)},this.getCameraTexture=function(J){return m[J]};let et=null;function St(J,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let At=!1;yt.length!==V.cameras.length&&(V.cameras.length=0,At=!0);for(let It=0;It<yt.length;It++){let ne=yt[It],ae=null;if(f!==null)ae=f.getViewport(ne);else{let Ge=u.getViewSubImage(d,ne);ae=Ge.viewport,It===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let qt=N[It];qt===void 0&&(qt=new ni,qt.layers.enable(It),qt.viewport=new re,N[It]=qt),qt.matrix.fromArray(ne.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(ne.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ae.x,ae.y,ae.width,ae.height),It===0&&(V.matrix.copy(qt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),At===!0&&V.cameras.push(qt)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let It=u.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&p.init(It,n.renderState)}if(vt&&vt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let It=0;It<yt.length;It++){let ne=yt[It].camera;if(ne){let ae=m[ne];ae||(ae=new dr,m[ne]=ae);let qt=u.getCameraImage(ne);ae.sourceTexture=qt}}}}for(let yt=0;yt<A.length;yt++){let At=E[yt],vt=A[yt];At!==null&&vt!==void 0&&vt.update(At,gt,c||a)}et&&et(J,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let Ot=new Yu;Ot.setAnimationLoop(St),this.setAnimationLoop=function(J){et=J},this.dispose=function(){}}},av=new ve,sd=new Nt;sd.set(-1,0,0,0,1,0,0,0,1);function ov(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Mc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,b,w,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,w):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xe&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xe&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),w=b.envMap,M=b.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function lv(s,t,e,i){let n={},r={};function a(b,w){let M=w.program;i.uniformBlockBinding(b,M,n[b.id])}function o(b,w){let M=n[b.id];M===void 0&&(g(b),M=l(b),n[b.id]=M,b.addEventListener("dispose",p));let A=w.program;i.updateUBOMapping(b,A);let E=t.render.frame;r[b.id]!==E&&(c(b),r[b.id]=E)}function l(b){let w=s.createBuffer(),M=b.__size,A=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,w),s.bufferData(s.UNIFORM_BUFFER,M,A),s.bindBuffer(s.UNIFORM_BUFFER,null),w}function c(b){let w=n[b.id],M=b.uniforms,A=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let E=0,v=M.length;E<v;E++){let S=M[E];if(Array.isArray(S))for(let L=0,R=S.length;L<R;L++)h(S[L],E,L,A);else h(S,E,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(b,w,M,A){if(d(b,w,M,A)===!0){let E=b.__offset,v=b.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let R=v[L],D=_(R,!0);u(R,b.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,E,b.__data)}}function u(b,w,M){typeof b=="number"||typeof b=="boolean"?w[M]=b:b.isMatrix3?(w[M]=b.elements[0],w[M+1]=b.elements[1],w[M+2]=b.elements[2],w[M+3]=0,w[M+4]=b.elements[3],w[M+5]=b.elements[4],w[M+6]=b.elements[5],w[M+7]=0,w[M+8]=b.elements[6],w[M+9]=b.elements[7],w[M+10]=b.elements[8],w[M+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-M),M):b.toArray(w,M)}function d(b,w,M,A){let E=b.value,v=w+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let S=A[v],L=!1;for(let R=0;R<E.length;R++)f(E[R],S,R)===!0&&(L=!0);return L}return f(E,A,v)}function f(b,w,M){if(w[M]===void 0)return typeof b=="number"||typeof b=="boolean"?w[M]=b:ArrayBuffer.isView(b)?w[M]=b.slice():w[M]=b.clone(),!0;{let A=w[M];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return w[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function g(b){let w=b.uniforms,M=0,A=16;for(let v=0,S=w.length;v<S;v++){let L=Array.isArray(w[v])?w[v]:[w[v]];for(let R=0,D=L.length;R<D;R++){let N=L[R],V=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(w[v])||Array.isArray(N.value),W=M;for(let q=0,nt=V.length;q<nt;q++){let Y=V[q],tt=_(Y,C),et=M%A,St=et%tt.boundary,Ot=et+St;M+=St,Ot!==0&&A-Ot<tt.storage&&(M+=A-Ot),q===0&&(W=M),M+=tt.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((M-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let E=M%A;return E>0&&(M+=A-E),b.__size=M,b.__cache={},this}function _(b,w){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(b){let w=b.target;w.removeEventListener("dispose",p),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function m(){for(let b in n)s.deleteBuffer(n[b]);n={},r={}}return{bind:a,update:o,dispose:m}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function hv(){return ji===null&&(ji=new Da(cv,16,16,Nn,vi),ji.name="DFG_LUT",ji.minFilter=ke,ji.magFilter=ke,ji.wrapS=Xi,ji.wrapT=Xi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var ko=class{constructor(t={}){let{canvas:e=_u(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([so,no,io]),m=new Set([gi,Bi,zs,as,to,eo]),b=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],S=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,V=null,C=null,W=null;this._outputColorSpace=fi;let $=0,q=0,nt=null,Y=-1,tt=null,et=new re,St=new re,Ot=null,J=new Ct(0),gt=0,yt=e.width,At=e.height,vt=1,Bt=null,Se=null,It=new re(0,0,yt,At),ne=new re(0,0,yt,At),ae=!1,qt=new Qn,Ge=new Na,Ae=!1,ai=!1,_e=new ve,Vi=new O,De=new re,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xi=!1;function yi(){return nt===null?vt:1}let U=i;function bi(y,P){return e.getContext(y,P)}let pe,me,ft,Re,Rt,Ut,T,x,k,it,Q,at,ut,K,Z,lt,I,j,X,ct,rt,ot,Et;try{let y={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){let P="webgl2";if(U=bi(P,y),U===null)throw bi(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(y){throw e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Lt("WebGLRenderer: "+y.message),y}function Vt(){pe=new bm(U),pe.init(),rt=new nv(U,pe),me=new hm(U,pe,t,rt),ft=new ev(U,pe),me.reversedDepthBuffer&&d&&ft.buffers.depth.setReversed(!0),V=U.createFramebuffer(),C=U.createFramebuffer(),W=U.createFramebuffer(),Re=new wm(U),Rt=new Hg,Ut=new iv(U,pe,ft,Rt,me,rt,Re),T=new ym(R),x=new Tf(U),ot=new lm(U,x),k=new Mm(U,x,Re,ot),it=new Tm(U,k,x,ot,Re),j=new Em(U,me,Ut),Z=new um(Rt),Q=new zg(R,T,pe,me,ot,Z),at=new ov(R,Rt),ut=new Gg,K=new Kg(pe),I=new om(R,T,ft,it,g,l),lt=new tv(R,it,me),Et=new lv(U,Re,me,ft),X=new cm(U,pe,Re),ct=new Sm(U,pe,Re),Re.programs=Q.programs,R.capabilities=me,R.extensions=pe,R.properties=Rt,R.renderLists=ut,R.shadowMap=lt,R.state=ft,R.info=Re}_!==gi&&(L=new Rm(_,e.width,e.height,o,n,r));let st=new Uc(R,U);this.xr=st,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(y){y!==void 0&&(vt=y,this.setSize(yt,At,!1))},this.getSize=function(y){return y.set(yt,At)},this.setSize=function(y,P,G=!0){if(st.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=y,At=P,e.width=Math.floor(y*vt),e.height=Math.floor(P*vt),G===!0&&(e.style.width=y+"px",e.style.height=P+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(yt*vt,At*vt).floor()},this.setDrawingBufferSize=function(y,P,G){yt=y,At=P,vt=G,e.width=Math.floor(y*G),e.height=Math.floor(P*G),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(_===gi){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(et)},this.getViewport=function(y){return y.copy(It)},this.setViewport=function(y,P,G,B){y.isVector4?It.set(y.x,y.y,y.z,y.w):It.set(y,P,G,B),ft.viewport(et.copy(It).multiplyScalar(yi()).round())},this.getScissor=function(y){return y.copy(ne)},this.setScissor=function(y,P,G,B){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,P,G,B),ft.scissor(St.copy(ne).multiplyScalar(yi()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(y){ft.setScissorTest(ae=y)},this.setOpaqueSort=function(y){Bt=y},this.setTransparentSort=function(y){Se=y},this.getClearColor=function(y){return y.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,G=!0){let B=0;if(y){let H=!1;if(nt!==null){let dt=nt.texture.format;H=p.has(dt)}if(H){let dt=nt.texture.type,xt=m.has(dt),ht=I.getClearColor(),_t=I.getClearAlpha(),wt=ht.r,Ft=ht.g,Xt=ht.b;xt?(b[0]=wt,b[1]=Ft,b[2]=Xt,b[3]=_t,U.clearBufferuiv(U.COLOR,0,b)):(w[0]=wt,w[1]=Ft,w[2]=Xt,w[3]=_t,U.clearBufferiv(U.COLOR,0,w))}else B|=U.COLOR_BUFFER_BIT}P&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),I.dispose(),ut.dispose(),K.dispose(),Ut.dispose(),Rt.dispose(),T.dispose(),it.dispose(),k.dispose(),ot.dispose(),Et.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",Zc),st.removeEventListener("sessionend",Jc),Bn.stop()};function Tt(y){y.preventDefault(),yc("WebGLRenderer: Context Lost."),D=!0}function Ht(){yc("WebGLRenderer: Context Restored."),D=!1;let y=Re.autoReset,P=lt.enabled,G=lt.autoUpdate,B=lt.needsUpdate,H=lt.type;Vt(),Re.autoReset=y,lt.enabled=P,lt.autoUpdate=G,lt.needsUpdate=B,lt.type=H}function pt(y){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function se(y){let P=y.target;P.removeEventListener("dispose",se),Ne(P)}function Ne(y){_n(y),Rt.remove(y)}function _n(y){let P=Rt.get(y).programs;P!==void 0&&(P.forEach(function(G){Q.releaseProgram(G)}),y.isShaderMaterial&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,G,B,H,dt){P===null&&(P=_i);let xt=H.isMesh&&H.matrixWorld.determinantAffine()<0,ht=Pd(y,P,G,B,H);ft.setMaterial(B,xt);let _t=G.index,wt=1;if(B.wireframe===!0){if(_t=k.getWireframeAttribute(G),_t===void 0)return;wt=2}let Ft=G.drawRange,Xt=G.attributes.position,bt=Ft.start*wt,$t=(Ft.start+Ft.count)*wt;dt!==null&&(bt=Math.max(bt,dt.start*wt),$t=Math.min($t,(dt.start+dt.count)*wt)),_t!==null?(bt=Math.max(bt,0),$t=Math.min($t,_t.count)):Xt!=null&&(bt=Math.max(bt,0),$t=Math.min($t,Xt.count));let we=$t-bt;if(we<0||we===1/0)return;ot.setup(H,B,ht,G,_t);let le,oe=X;if(_t!==null&&(le=x.get(_t),oe=ct,oe.setIndex(le)),H.isMesh)B.wireframe===!0?(ft.setLineWidth(B.wireframeLinewidth*yi()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(H.isLine){let $e=B.linewidth;$e===void 0&&($e=1),ft.setLineWidth($e*yi()),H.isLineSegments?oe.setMode(U.LINES):H.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else H.isPoints?oe.setMode(U.POINTS):H.isSprite&&oe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))oe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let $e=H._multiDrawStarts,Mt=H._multiDrawCounts,ii=H._multiDrawCount,te=_t?x.get(_t).bytesPerElement:1,kn=Rt.get(B).currentProgram.getUniforms();for(let Ye=0;Ye<ii;Ye++)kn.setValue(U,"_gl_DrawID",Ye),oe.render($e[Ye]/te,Mt[Ye])}else if(H.isInstancedMesh)oe.renderInstances(bt,we,H.count);else if(G.isInstancedBufferGeometry){let $e=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Mt=Math.min(G.instanceCount,$e);oe.renderInstances(bt,we,Mt)}else oe.render(bt,we)};function Kc(y,P,G,B){N!==null&&y.isNodeMaterial&&N.setObject(B,y),Ae===!0&&Z.setState(y,G,!1),y.transparent===!0&&y.side===ue&&y.forceSinglePass===!1?(y.side=Xe,y.needsUpdate=!0,Xs(y,P,B),y.side=Ci,y.needsUpdate=!0,Xs(y,P,B),y.side=ue):Xs(y,P,B)}this.compile=function(y,P,G=null){G===null&&(G=y),N!==null&&N.renderStart(y,P,G),E=K.get(G),E.init(P),S.push(E),G.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),y!==G&&y.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),ai=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,ai),Ae===!0&&Z.setGlobalState(this.clippingPlanes,P),N!==null&&lt.render(E.state.shadowsArray,G,P);let B=new Set;return y.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let dt=H.material;if(dt)if(Array.isArray(dt))for(let xt=0;xt<dt.length;xt++){let ht=dt[xt];Kc(ht,G,P,H),B.add(ht)}else Kc(dt,G,P,H),B.add(dt)}),E=S.pop(),N!==null&&N.renderEnd(),B},this.compileAsync=function(y,P,G=null){let B=this.compile(y,P,G);return new Promise(H=>{function dt(){if(B.forEach(function(xt){let _t=Rt.get(xt).currentProgram;(_t===void 0||_t.isReady())&&B.delete(xt)}),B.size===0){H(y);return}setTimeout(dt,10)}pe.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ll=null;function Cd(y){ll&&ll(y)}function Zc(){Bn.stop()}function Jc(){Bn.start()}let Bn=new Yu;Bn.setAnimationLoop(Cd),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(y){ll=y,st.setAnimationLoop(y),y===null?Bn.stop():Bn.start()},st.addEventListener("sessionstart",Zc),st.addEventListener("sessionend",Jc),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(y,P);let G=st.enabled===!0&&st.isPresenting===!0,B=L!==null&&(nt===null||G)&&L.begin(R,nt);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,P,nt),E=K.get(y,S.length),E.init(P),E.state.textureUnits=Ut.getTextureUnits(),S.push(E),_e.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ge.setFromArrayCamera(P):qt.setFromProjectionMatrix(_e,Ti,P.reversedDepth),ai=this.localClippingEnabled,Ae=Z.init(this.clippingPlanes,ai),A=ut.get(y,v.length),A.init(),v.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let xt=R.xr.getDepthSensingMesh();xt!==null&&cl(xt,P,-1/0,R.sortObjects)}cl(y,P,0,R.sortObjects),A.finish(),N!==null&&N.updateLights(E.state.lightsArray),R.sortObjects===!0&&A.sort(Bt,Se),xi=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,xi&&I.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Z.beginShadows();let H=E.state.shadowsArray;if(lt.render(H,y,P),Ae===!0&&Z.endShadows(),(B&&L.hasRenderPass())===!1){let xt=A.opaque,ht=A.transmissive;if(E.setupLights(),P.isArrayCamera){let _t=P.cameras;if(ht.length>0)for(let wt=0,Ft=_t.length;wt<Ft;wt++){let Xt=_t[wt];Qc(xt,ht,y,Xt)}xi&&I.render(y);for(let wt=0,Ft=_t.length;wt<Ft;wt++){let Xt=_t[wt];jc(A,y,Xt,Xt.viewport)}}else ht.length>0&&Qc(xt,ht,y,P),xi&&I.render(y),jc(A,y,P)}nt!==null&&q===0&&(Ut.updateMultisampleRenderTarget(nt),Ut.updateRenderTargetMipmap(nt)),B&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,P),ot.resetDefaultState(),Y=-1,tt=null,S.pop(),S.length>0?(E=S[S.length-1],Ut.setTextureUnits(E.state.textureUnits),Ae===!0&&Z.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,N!==null&&N.renderEnd()};function cl(y,P,G,B){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let xt=P.isArrayCamera?Ge:qt;if(!y.frustumCulled||y.intersectsFrustum(xt)){B&&De.setFromMatrixPosition(y.matrixWorld).applyMatrix4(_e);let ht=it.update(y),_t=y.material;_t.visible&&A.push(y,ht,_t,G,De.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let xt=P.isArrayCamera?Ge:qt;if(!y.frustumCulled||y.intersectsFrustum(xt)){let ht=it.update(y),_t=y.material;if(B&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),De.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),De.copy(ht.boundingSphere.center)),De.applyMatrix4(y.matrixWorld).applyMatrix4(_e)),Array.isArray(_t)){let wt=ht.groups;for(let Ft=0,Xt=wt.length;Ft<Xt;Ft++){let bt=wt[Ft],$t=_t[bt.materialIndex];$t&&$t.visible&&A.push(y,ht,$t,G,De.z,bt,P)}}else _t.visible&&A.push(y,ht,_t,G,De.z,null,P)}}}let dt=y.children;for(let xt=0,ht=dt.length;xt<ht;xt++)cl(dt[xt],P,G,B)}function jc(y,P,G,B){let{opaque:H,transmissive:dt,transparent:xt}=y;E.setupLightsView(G),Ae===!0&&Z.setGlobalState(R.clippingPlanes,G),B&&ft.viewport(et.copy(B)),H.length>0&&Ur(H,P,G),dt.length>0&&Ur(dt,P,G),xt.length>0&&Ur(xt,P,G),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function Qc(y,P,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[B.id]===void 0){let bt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[B.id]=new Qe(1,1,{generateMipmaps:!0,type:bt?vi:gi,minFilter:fn,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Yt.workingColorSpace})}let dt=E.state.transmissionRenderTarget[B.id],xt=B.viewport||et;dt.setSize(xt.z*R.transmissionResolutionScale,xt.w*R.transmissionResolutionScale);let ht=R.getRenderTarget(),_t=R.getActiveCubeFace(),wt=R.getActiveMipmapLevel();R.setRenderTarget(dt),R.getClearColor(J),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),xi&&I.render(G);let Ft=R.toneMapping;R.toneMapping=Ji;let Xt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),E.setupLightsView(B),Ae===!0&&Z.setGlobalState(R.clippingPlanes,B),Ur(y,G,B),Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let $t=0,we=P.length;$t<we;$t++){let le=P[$t],{object:oe,geometry:$e,material:Mt,group:ii}=le;if(Mt.side===ue&&oe.layers.test(B.layers)){let te=Mt.side;Mt.side=Xe,Mt.needsUpdate=!0,th(oe,G,B,$e,Mt,ii),Mt.side=te,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Ut.updateMultisampleRenderTarget(dt),Ut.updateRenderTargetMipmap(dt))}R.setRenderTarget(ht,_t,wt),R.setClearColor(J,gt),Xt!==void 0&&(B.viewport=Xt),R.toneMapping=Ft}function Ur(y,P,G){let B=P.isScene===!0?P.overrideMaterial:null;for(let H=0,dt=y.length;H<dt;H++){let xt=y[H],{object:ht,geometry:_t,group:wt}=xt,Ft=xt.material;Ft.allowOverride===!0&&B!==null&&(Ft=B),ht.layers.test(G.layers)&&th(ht,P,G,_t,Ft,wt)}}function th(y,P,G,B,H,dt){N!==null&&H.isNodeMaterial&&N.setObject(y,H),y.onBeforeRender(R,P,G,B,H,dt),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),H.onBeforeRender(R,P,G,B,y,dt),H.transparent===!0&&H.side===ue&&H.forceSinglePass===!1?(H.side=Xe,H.needsUpdate=!0,R.renderBufferDirect(G,P,B,H,y,dt),H.side=Ci,H.needsUpdate=!0,R.renderBufferDirect(G,P,B,H,y,dt),H.side=ue):R.renderBufferDirect(G,P,B,H,y,dt),y.onAfterRender(R,P,G,B,H,dt)}function eh(y){let P=0;for(let G of y)G.texture!==null&&P++;return P}function Xs(y,P,G){P.isScene!==!0&&(P=_i);let B=Rt.get(y),H=E.state.lights,dt=E.state.shadowsArray,xt=H.state.version,ht=Q.getParameters(y,H.state,dt,P,G,E.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ht),wt=B.programs;B.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,B.fog=P.fog;let Ft=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;B.envMap=T.get(y.envMap||B.environment,Ft),B.envMapRotation=B.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,wt===void 0&&(y.addEventListener("dispose",se),wt=new Map,B.programs=wt,B.programVariants=new Map);let Xt=wt.get(_t);if(Xt!==void 0){if(B.currentProgram===Xt&&B.lightsStateVersion===xt)return nh(y,ht),Xt}else ht.uniforms=Q.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,G,ht),y.onBeforeCompile(ht,R),Xt=Q.acquireProgram(ht,_t),wt.set(_t,Xt),B.uniforms=ht.uniforms;let bt=B.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(bt.clippingPlanes=Z.uniform),nh(y,ht),B.needsLights=Dd(y),B.lightsStateVersion=xt,B.needsLights&&(bt.ambientLightColor.value=H.state.ambient,bt.lightProbe.value=H.state.probe,bt.sunLights.value=H.state.sun,bt.sunLightShadows.value=H.state.sunShadow,bt.directionalLights.value=H.state.directional,bt.directionalLightShadows.value=H.state.directionalShadow,bt.spotLights.value=H.state.spot,bt.spotLightShadows.value=H.state.spotShadow,bt.rectAreaLights.value=H.state.rectArea,bt.ltc_1.value=H.state.rectAreaLTC1,bt.ltc_2.value=H.state.rectAreaLTC2,bt.pointLights.value=H.state.point,bt.pointLightShadows.value=H.state.pointShadow,bt.hemisphereLights.value=H.state.hemi,bt.sunShadowMatrix.value=H.state.sunShadowMatrix,bt.sunShadowCascade.value=H.state.sunShadowCascade,bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,bt.spotLightMatrix.value=H.state.spotLightMatrix,bt.spotLightMap.value=H.state.spotLightMap,bt.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=eh(E.state.lightProbeGridArray),B.currentProgram=Xt,B.uniformsList=null,Xt}function Id(y,P,G,B,H){let dt=Rt.get(y),xt=dt.currentProgram.id+","+B+","+H,ht=dt.programVariants.get(xt);return ht===void 0?(ht=Xs(y,P,G),dt.programVariants.set(xt,ht)):(dt.currentProgram=ht,dt.uniformsList=null,dt.outputColorSpace=B,dt.toneMapping=H),ht}function ih(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Hs.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function nh(y,P){let G=Rt.get(y);G.outputColorSpace=P.outputColorSpace,G.batching=P.batching,G.batchingColor=P.batchingColor,G.instancing=P.instancing,G.instancingColor=P.instancingColor,G.instancingMorph=P.instancingMorph,G.skinning=P.skinning,G.morphTargets=P.morphTargets,G.morphNormals=P.morphNormals,G.morphColors=P.morphColors,G.morphTargetsCount=P.morphTargetsCount,G.numClippingPlanes=P.numClippingPlanes,G.numIntersection=P.numClipIntersection,G.vertexAlphas=P.vertexAlphas,G.vertexTangents=P.vertexTangents,G.toneMapping=P.toneMapping}function Pd(y,P,G,B,H){P.isScene!==!0&&(P=_i),Ut.resetTextureUnits();let dt=P.fog,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?P.environment:null,ht=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Yt.workingColorSpace,_t=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,wt=T.get(B.envMap||xt,_t),Ft=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),bt=!!G.morphAttributes.position,$t=!!G.morphAttributes.normal,we=!!G.morphAttributes.color,le=Ji;B.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(le=R.toneMapping);let oe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,$e=oe!==void 0?oe.length:0,Mt=Rt.get(B),ii=E.state.lights;if(Ae===!0&&(ai===!0||y!==tt)){let xe=y===tt&&B.id===Y;Z.setState(B,y,xe)}let te=!1,kn=!1;B.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==ii.state.version||H.isBatchedMesh&&Mt.batching===!1||!H.isBatchedMesh&&Mt.batching===!0||H.isBatchedMesh&&Mt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Mt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Mt.instancing===!1||!H.isInstancedMesh&&Mt.instancing===!0||H.isSkinnedMesh&&Mt.skinning===!1||!H.isSkinnedMesh&&Mt.skinning===!0||H.isInstancedMesh&&Mt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Mt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Mt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Mt.instancingMorph===!1&&H.morphTexture!==null||Mt.envMap!==wt||B.fog===!0&&Mt.fog!==dt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Z.numPlanes||Mt.numIntersection!==Z.numIntersection)||Mt.vertexAlphas!==Ft||Mt.vertexTangents!==Xt||Mt.morphTargets!==bt||Mt.morphNormals!==$t||Mt.morphColors!==we||Mt.morphTargetsCount!==$e||Mt.numLightProbeGrids!==eh(E.state.lightProbeGridArray)?te=!0:(Mt.outputColorSpace!==ht||Mt.toneMapping!==le)&&(kn=!0):(te=!0,Mt.__version=B.version);let Ye=Mt.currentProgram;(te===!0||kn===!0)&&(Ye=kn===!0?Id(B,P,H,ht,le):Xs(B,P,H),N&&B.isNodeMaterial&&N.onUpdateProgram(B,Ye,Mt));let Or=!1,xn=!1,zn=!1,jt=Ye.getUniforms(),We=Mt.uniforms;if(ft.useProgram(Ye.program)&&(Or=!0,xn=!0,zn=!0),B.id!==Y&&(Y=B.id,xn=!0),Or||tt!==y){ft.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),jt.setValue(U,"projectionMatrix",y.projectionMatrix),jt.setValue(U,"viewMatrix",y.matrixWorldInverse);let Ue=jt.map.cameraPosition;Ue!==void 0&&Ue.setValue(U,Vi.setFromMatrixPosition(y.matrixWorld)),me.logarithmicDepthBuffer&&jt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&jt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),tt!==y&&(tt=y,xn=!0,zn=!0)}if(Mt.needsLights&&(ii.state.sunShadowMap.length>0&&jt.setValue(U,"sunShadowMap",ii.state.sunShadowMap,Ut),ii.state.directionalShadowMap.length>0&&jt.setValue(U,"directionalShadowMap",ii.state.directionalShadowMap,Ut),ii.state.spotShadowMap.length>0&&jt.setValue(U,"spotShadowMap",ii.state.spotShadowMap,Ut),ii.state.pointShadowMap.length>0&&jt.setValue(U,"pointShadowMap",ii.state.pointShadowMap,Ut)),H.isSkinnedMesh){jt.setOptional(U,H,"bindMatrix"),jt.setOptional(U,H,"bindMatrixInverse");let xe=H.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),jt.setValue(U,"boneTexture",xe.boneTexture,Ut))}H.isBatchedMesh&&(jt.setOptional(U,H,"batchingTexture"),jt.setValue(U,"batchingTexture",H._matricesTexture,Ut),jt.setOptional(U,H,"batchingIdTexture"),jt.setValue(U,"batchingIdTexture",H._indirectTexture,Ut),jt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&jt.setValue(U,"batchingColorTexture",H._colorsTexture,Ut));let Li=G.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&j.update(H,G,Ye),(xn||Mt.receiveShadow!==H.receiveShadow)&&(Mt.receiveShadow=H.receiveShadow,jt.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&P.environment!==null&&(We.envMapIntensity.value=P.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=hv()),xn){if(jt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Mt.needsLights&&Ld(We,zn),dt&&B.fog===!0&&at.refreshFogUniforms(We,dt),at.refreshMaterialUniforms(We,B,vt,At,E.state.transmissionRenderTarget[y.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let xe=M,Ue=0;for(let nn of E.state.lightProbeGridArray)nn.texture!==null&&(xe.textures[Ue]=nn.texture,xe.min[Ue]=nn.boundingBox.min,xe.max[Ue]=nn.boundingBox.max,xe.resolution[Ue]=nn.resolution,Ue++);for(let nn in xe)xe[nn].length=Ue;We.probesSH.value=xe.textures,We.probesMin.value=xe.min,We.probesMax.value=xe.max,We.probesResolution.value=xe.resolution}Hs.upload(U,ih(Mt),We,Ut)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Hs.upload(U,ih(Mt),We,Ut),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&jt.setValue(U,"center",H.center),jt.setValue(U,"modelViewMatrix",H.modelViewMatrix),jt.setValue(U,"normalMatrix",H.normalMatrix),jt.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let xe=B.uniformsGroups;for(let Ue=0,nn=xe.length;Ue<nn;Ue++){let rh=xe[Ue];Et.update(rh,Ye),Et.bind(rh,Ye)}}return Ye}function Ld(y,P){y.ambientLightColor.needsUpdate=P,y.lightProbe.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function Dd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(y,P,G){let B=Rt.get(y);B.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Rt.get(y.texture).__webglTexture=P,Rt.get(y.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let G=Rt.get(y);G.__webglFramebuffer=P,G.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,G=0){nt=y,$=P,q=G;let B=null,H=!1,dt=!1;if(y){let ht=Rt.get(y);if(ht.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),et.copy(y.viewport),St.copy(y.scissor),Ot=y.scissorTest,ft.viewport(et),ft.scissor(St),ft.setScissorTest(Ot),Y=-1;return}else if(ht.__webglFramebuffer===void 0)Ut.setupRenderTarget(y);else if(ht.__hasExternalTextures)Ut.rebindTextures(y,Rt.get(y.texture).__webglTexture,Rt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ft=y.depthTexture;if(ht.__boundDepthTexture!==Ft){if(Ft!==null&&Rt.has(Ft)&&(y.width!==Ft.image.width||y.height!==Ft.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(dt=!0);let wt=Rt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(wt[P])?B=wt[P][G]:B=wt[P],H=!0):y.samples>0&&Ut.useMultisampledRTT(y)===!1?B=Rt.get(y).__webglMultisampledFramebuffer:Array.isArray(wt)?B=wt[G]:B=wt,et.copy(y.viewport),St.copy(y.scissor),Ot=y.scissorTest}else et.copy(It).multiplyScalar(vt).floor(),St.copy(ne).multiplyScalar(vt).floor(),Ot=ae;if(G!==0&&(B=V),ft.bindFramebuffer(U.FRAMEBUFFER,B)&&ft.drawBuffers(y,B),ft.viewport(et),ft.scissor(St),ft.setScissorTest(Ot),H){let ht=Rt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,ht.__webglTexture,G)}else if(dt){let ht=P;for(let _t=0;_t<y.textures.length;_t++){let wt=Rt.get(y.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,wt.__webglTexture,G,ht)}}else if(y!==null&&G!==0){let ht=Rt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,G)}Y=-1};function sh(y){let P=Rt.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=me.textureFormatReadable(y.format),P.__typeReadable=me.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,G,B,H,dt,xt,ht=0){if(!(y&&y.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Rt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt],Array.isArray(_t)&&(_t=_t[0])),_t){ft.bindFramebuffer(U.FRAMEBUFFER,_t);try{let wt=y.textures[ht],Ft=wt.format,Xt=wt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let bt=sh(wt);if(bt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-B&&G>=0&&G<=y.height-H&&U.readPixels(P,G,B,H,rt.convert(Ft),rt.convert(Xt),dt)}finally{let wt=nt!==null?Rt.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(y,P,G,B,H,dt,xt,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Rt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&xt!==void 0&&(_t=_t[xt],Array.isArray(_t)&&(_t=_t[0])),_t)if(P>=0&&P<=y.width-B&&G>=0&&G<=y.height-H){ft.bindFramebuffer(U.FRAMEBUFFER,_t);let wt=y.textures[ht],Ft=wt.format,Xt=wt.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let bt=sh(wt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(P,G,B,H,rt.convert(Ft),rt.convert(Xt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let we=nt!==null?Rt.get(nt).__webglFramebuffer:null;ft.bindFramebuffer(U.FRAMEBUFFER,we);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yu(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,$t),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer($t),U.deleteSync(le),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,G=0){let B=Math.pow(2,-G),H=Math.floor(y.image.width*B),dt=Math.floor(y.image.height*B),xt=P!==null?P.x:0,ht=P!==null?P.y:0;Ut.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,xt,ht,H,dt),ft.unbindTexture()},this.copyTextureToTexture=function(y,P,G=null,B=null,H=0,dt=0){let xt,ht,_t,wt,Ft,Xt,bt,$t,we,le=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(G!==null)xt=G.max.x-G.min.x,ht=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,wt=G.min.x,Ft=G.min.y,Xt=G.isBox3?G.min.z:0;else{let jt=Math.pow(2,-H);xt=Math.floor(le.width*jt),ht=Math.floor(le.height*jt),y.isDataArrayTexture?_t=le.depth:y.isData3DTexture?_t=Math.floor(le.depth*jt):_t=1,wt=0,Ft=0,Xt=0}B!==null?(bt=B.x,$t=B.y,we=B.z):(bt=0,$t=0,we=0);let oe=rt.convert(P.format),$e=rt.convert(P.type),Mt;P.isData3DTexture?(Ut.setTexture3D(P,0),Mt=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ut.setTexture2DArray(P,0),Mt=U.TEXTURE_2D_ARRAY):(Ut.setTexture2D(P,0),Mt=U.TEXTURE_2D),ft.activeTexture(U.TEXTURE0),ft.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),ft.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ft.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let ii=ft.getParameter(U.UNPACK_ROW_LENGTH),te=ft.getParameter(U.UNPACK_IMAGE_HEIGHT),kn=ft.getParameter(U.UNPACK_SKIP_PIXELS),Ye=ft.getParameter(U.UNPACK_SKIP_ROWS),Or=ft.getParameter(U.UNPACK_SKIP_IMAGES);ft.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,wt),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Ft),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let xn=y.isDataArrayTexture||y.isData3DTexture,zn=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let jt=Rt.get(y),We=Rt.get(P),Li=Rt.get(jt.__renderTarget),xe=Rt.get(We.__renderTarget);ft.bindFramebuffer(U.READ_FRAMEBUFFER,Li.__webglFramebuffer),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Ue=0;Ue<_t;Ue++)xn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(y).__webglTexture,H,Xt+Ue),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.get(P).__webglTexture,dt,we+Ue)),U.blitFramebuffer(wt,Ft,wt+xt,Ft+ht,bt,$t,bt+xt,$t+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||y.isRenderTargetTexture||Rt.has(y)){let jt=Rt.get(y),We=Rt.get(P);ft.bindFramebuffer(U.READ_FRAMEBUFFER,C),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let Li=0;Li<_t;Li++)xn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,jt.__webglTexture,H,Xt+Li):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,jt.__webglTexture,H),zn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,We.__webglTexture,dt,we+Li):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,We.__webglTexture,dt),H!==0?U.blitFramebuffer(wt,Ft,wt+xt,Ft+ht,bt,$t,bt+xt,$t+ht,U.COLOR_BUFFER_BIT,U.NEAREST):zn?U.copyTexSubImage3D(Mt,dt,bt,$t,we+Li,wt,Ft,xt,ht):U.copyTexSubImage2D(Mt,dt,bt,$t,wt,Ft,xt,ht);ft.bindFramebuffer(U.READ_FRAMEBUFFER,null),ft.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else zn?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Mt,dt,bt,$t,we,xt,ht,_t,oe,$e,le.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Mt,dt,bt,$t,we,xt,ht,_t,oe,le.data):U.texSubImage3D(Mt,dt,bt,$t,we,xt,ht,_t,oe,$e,le):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,bt,$t,xt,ht,oe,$e,le.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,bt,$t,le.width,le.height,oe,le.data):U.texSubImage2D(U.TEXTURE_2D,dt,bt,$t,xt,ht,oe,$e,le);ft.pixelStorei(U.UNPACK_ROW_LENGTH,ii),ft.pixelStorei(U.UNPACK_IMAGE_HEIGHT,te),ft.pixelStorei(U.UNPACK_SKIP_PIXELS,kn),ft.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),ft.pixelStorei(U.UNPACK_SKIP_IMAGES,Or),dt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(Mt),ft.unbindTexture()},this.initRenderTarget=function(y){Rt.get(y).__webglFramebuffer===void 0&&Ut.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ut.setTextureCube(y,0):y.isData3DTexture?Ut.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ut.setTexture2DArray(y,0):Ut.setTexture2D(y,0),ft.unbindTexture()},this.resetState=function(){$=0,q=0,nt=null,ft.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Jt={uTime:{value:0},uDist:{value:0},uCurve:{value:new kt},uA:{value:new Ct},uB:{value:new Ct},uC:{value:new Ct},uFog:{value:new Ct},uOD:{value:0},uSpeed:{value:0},uBeat:{value:0},uWarn:{value:0},uSun:{value:new O(0,1,0)},uSunC:{value:new Ct},uAmb:{value:new Ct}},Vo=`
  uniform float uTime, uDist, uOD, uSpeed, uBeat, uWarn;
  uniform vec3 uA, uB, uC, uFog;
  float hash(float n){ return fract(sin(n*127.1)*43758.5453); }
  float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x), mix(hash2(i+vec2(0,1)),hash2(i+vec2(1,1)),f.x), f.y); }
`,uv=`
  uniform vec2 uCurve; uniform float uMirror;
  varying float vDepth;
  // The world bends away from the player; at z = 0 the bend is zero, so collisions stay exact.
  vec4 place(vec3 w){
    w.y *= uMirror;
    float d = max(0., -w.z); vDepth = d;
    w.xy += uCurve * d * d;
    return projectionMatrix * viewMatrix * vec4(w, 1.);
  }
`,dv=`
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
`;function rd({vs:s,fs:t,uniforms:e={},mirror:i=!1,...n}){return new ti({uniforms:{...Jt,uMirror:{value:i?-1:1},...e},vertexShader:Vo+uv+s,fragmentShader:Vo+dv+t,side:i?ue:Ci,...n})}var Ii={transparent:!0,depthWrite:!1,blending:ns},Oc=new Set;function de(s,t,e,{reflect:i=!0,order:n=2}={}){let r=new qe(t,rd(e));if(r.frustumCulled=!1,r.renderOrder=n,s.add(r),i){let a=new qe(t,rd({...e,mirror:!0}));a.frustumCulled=!1,a.renderOrder=n-10,s.add(a),r.userData.mirror=a,Oc.add(a)}return r}var He=class{constructor(t,e,i,n=!0){let r=this.geo=new gr;r.index=t.index;for(let a in t.attributes)r.setAttribute(a,t.attributes[a]);this.max=i,this.n=0,this.a={};for(let[a,o]of Object.entries(e)){let l=new cr(new Float32Array(i*o),o);n&&l.setUsage(Er),r.setAttribute(a,l),this.a[a]=l}r.instanceCount=0}reset(){this.n=0}set(t,e,i,n,r,a){let o=this.a[t],l=e*o.itemSize,c=o.array;c[l]=i,o.itemSize>1&&(c[l+1]=n),o.itemSize>2&&(c[l+2]=r),o.itemSize>3&&(c[l+3]=a)}next(){return this.n<this.max?this.n++:-1}commit(){this.geo.instanceCount=this.n;for(let t in this.a){let e=this.a[t];e.clearUpdateRanges(),e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0}}};function Un(s){let t=s.index?s.toNonIndexed():s;t.computeVertexNormals();let e=t.attributes.position.count,i=new Float32Array(e*3);for(let n=0;n<e;n++)i[n*3+n%3]=1;return t.setAttribute("bary",new je(i,3)),t}var Ve=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));var fv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",Fc=(s,t,e={})=>new ti({vertexShader:fv,fragmentShader:s,uniforms:t,depthTest:!1,depthWrite:!1,...e}),Go=class{constructor(t){this.r=t,this.scene=new Jn,this.cam=new es,this.quad=new qe(new ze(2,2)),this.quad.frustumCulled=!1,this.scene.add(this.quad);let e=()=>({value:null});this.down=Fc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(max(texture2D(tex, vUv + o*px).rgb, vec3(0.)), vec3(24.)); return first > .5 ? c/(1. + .6*max(c.r, max(c.g, c.b))) : c; } // tame lone bright pixels, or the glow twinkles
      void main(){
        vec3 c = s(vec2(0))*.25 + (s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125
               + (s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;
        if(first > .5){ float l = max(c.r, max(c.g, c.b)); c *= smoothstep(.35, 1.1, l); }
        gl_FragColor = vec4(c, 1.);
      }`,{tex:e(),px:{value:new kt},first:{value:0}}),this.up=Fc(`
      varying vec2 vUv; uniform sampler2D tex; uniform vec2 px; uniform float gain;
      vec3 s(vec2 o){ return texture2D(tex, vUv + o*px).rgb; }
      void main(){
        vec3 c = s(vec2(0))*4. + (s(vec2(-1,0))+s(vec2(1,0))+s(vec2(0,-1))+s(vec2(0,1)))*2.
               + s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1));
        gl_FragColor = vec4(c/16.*gain, 1.);
      }`,{tex:e(),px:{value:new kt},gain:{value:1}},{blending:ns,transparent:!0}),this.u={uCRT:{value:1},tex:e(),bloom:e(),uBloom:{value:.9},uBlur:{value:0},uChroma:{value:0},uCenter:{value:new kt(.5,.55)},uFlash:{value:new re(1,1,1,0)},uVig:{value:1},uHurt:{value:0},uTime:{value:0},uAspect:{value:1.7},uShock:{value:new re(.5,.4,0,0)},uOD:{value:0},uStyle:{value:0},uTint:{value:new Ct},uSat:{value:1},uFade:{value:1}},this.comp=Fc(`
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
      }`,this.u,{defines:{SAMPLES:8}}),this.mips=[],this.bloomOn=!0}configure({samples:t,msaa:e,bloom:i}){this.comp.defines.SAMPLES=t,this.comp.needsUpdate=!0,this.msaa=e,this.bloomOn=i,this.w&&this.resize(this.w,this.h,!0)}resize(t,e,i){if(t=Math.max(2,Math.round(t)),e=Math.max(2,Math.round(e)),!i&&t===this.w&&e===this.h)return;this.w=t,this.h=e,this.rt?.dispose(),this.mips.forEach(o=>o.dispose()),this.mips=[];let n={type:vi,minFilter:ke,magFilter:ke};this.rt=new Qe(t,e,{...n,samples:this.msaa,depthBuffer:!0});let r=t,a=e;for(let o=0;o<6;o++)r=Math.max(2,r>>1),a=Math.max(2,a>>1),this.mips.push(new Qe(r,a,{...n,depthBuffer:!1}));this.u.uAspect.value=t/e}draw(t,e){this.quad.material=t,this.r.setRenderTarget(e),this.r.render(this.scene,this.cam)}render(t,e){let i=this.r;if(i.autoClear=!0,i.setRenderTarget(this.rt),i.render(t,e),this.bloomOn){let r=this.rt,a=this.down.uniforms,o=this.up.uniforms;this.mips.forEach((l,c)=>{a.tex.value=r.texture,a.px.value.set(1/r.width,1/r.height),a.first.value=c?0:1,this.draw(this.down,l),r=l}),i.autoClear=!1;for(let l=this.mips.length-1;l>0;l--){let c=this.mips[l];o.tex.value=c.texture,o.px.value.set(1/c.width,1/c.height),o.gain.value=.82,this.draw(this.up,this.mips[l-1])}i.autoClear=!0}this.u.tex.value=this.rt.texture,this.u.bloom.value=this.mips[0].texture;let n=this.u.uBloom.value;this.bloomOn||(this.u.uBloom.value=0),this.draw(this.comp,null),this.u.uBloom.value=n}};var Wo=`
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
`;var Ws=s=>{let t=s.index?s.toNonIndexed():s;return t.computeVertexNormals(),t},Gs=s=>Ws(s.translate(0,.5,0)),ad=(s,t=12)=>new Zi(.42,.08,6,t,s);function pv(){let s=[],e=n=>[n,.34*Math.sin(n*2.3)-.62*n*n*n,.17*Math.sin(Math.PI*Math.min(1,n*.92+.08))];for(let n=0;n<5;n++){let[r,a,o]=e(n/5),[l,c,h]=e((n+1)/5);for(let u of[-1,1])s.push(r,a,0,l,c,0,l,c-h*.5,u*h,r,a,0,l,c-h*.5,u*h,r,a-o*.5,u*o)}let i=new be;return i.setAttribute("position",new Kt(s,3)),i.computeVertexNormals(),i}var mv={box:()=>Gs(new pi(1,1,1)),cyl:()=>Gs(new Cn(.42,.5,1,7)),rod:()=>Gs(new Cn(.5,.5,1,10)),hex:()=>Gs(new Cn(.5,.5,1,6)),cone:()=>Gs(new Ns(.5,1,8)),pyr:()=>Gs(new Ns(.7071,1,4).rotateY(Math.PI/4)),dome:()=>Ws(new ts(.5,12,5,0,Math.PI*2,0,Math.PI/2).scale(1,2,1)),ball:()=>Ws(new In(.5,2)),gem:()=>Ws(new Ki(.5)),ring:()=>Ws(ad(Math.PI*2,18)),arch:()=>Ws(ad(Math.PI)),frond:pv},si=class{constructor(){this.lists={}}add(t,e,i,n,r,a,{yaw:o=0,tilt:l=0,sway:c=0,spin:h=0,bob:u=0,glow:d=0,stripe:f=0,ph:g=e*1.7+n*.37}={}){(this.lists[t]||=[]).push([e,i,n,o,r,a,d,c,h,u,l,f,g])}build(t,e){for(let i in this.lists){let n=this.lists[i],r=new He(mv[i](),{iPos:4,iSize:4,iCol:4,iMove:4,iPh:1},n.length,!1);n.forEach(([a,o,l,c,h,u,d,f,g,_,p,m,b],w)=>{r.set("iPh",w,b),r.set("iPos",w,a,o,l,c),r.set("iSize",w,h[0],h[1],h[2],m),r.set("iCol",w,u[0],u[1],u[2],d),r.set("iMove",w,f,g,_,p)}),r.n=n.length,r.commit(),de(t,r.geo,{uniforms:{uLoop:{value:e},uSun:Jt.uSun,uSunC:Jt.uSunC,uAmb:Jt.uAmb},side:i==="frond"?ue:Ci,vs:gv,fs:vv},{reflect:!1,order:1})}}},gv=`
  attribute vec4 iPos, iSize, iCol, iMove; attribute float iPh; uniform float uLoop; varying vec3 vN, vL; varying vec4 vC; varying float vSt;
  void main(){
    float z = mod(iPos.z + uDist, uLoop) - uLoop + 40., ph = iPh;
    vec3 q = position*iSize.xyz, n = normal/iSize.xyz; float c = cos(iMove.w), s = sin(iMove.w); mat2 t = mat2(c,s,-s,c); q.xy = t*q.xy; n.xy = t*n.xy;
    float a = iPos.w + uTime*iMove.y; c = cos(a); s = sin(a); mat2 y = mat2(c,s,-s,c); q.xz = y*q.xz; n.xz = y*n.xz;
    float lift = q.y*q.y/max(iSize.y*iSize.y, 1.); q.x += sin(uTime*1.3 + ph)*iMove.x*min(lift, 1.5); q.y += sin(uTime*.9 + ph)*iMove.z;
    vN = n; vL = position; vC = iCol; vSt = iSize.w; gl_Position = place(vec3(iPos.xy, z) + q);
  }`,vv=`
  varying vec3 vN, vL; varying vec4 vC; varying float vSt; uniform vec3 uSun, uSunC, uAmb;
  void main(){
    vec3 n = normalize(vN), col = vC.rgb; if(!gl_FrontFacing) n = -n;
    if(vSt > .5){ float k = fract(vL.y*vSt + atan(vL.z, vL.x)*.159); col = mix(col, vec3(.80,.80,.76), mix(.5, smoothstep(.46,.52,k)*smoothstep(1.,.94,k), near(50., 140.))); }
    float l = max(0., dot(n, uSun)*.6 + .4);
    vec3 c = col*(uAmb*(.75 + .25*n.y) + uSunC*l*l) + vC.rgb*vC.w;
    gl_FragColor = vec4(fog(c, 235.), 1.);
  }`;var z=(s,t,e)=>[s,t,e],Wt=(s,t,e=.2)=>{let i=s.range(1-e,1+e);return[t[0]*i,t[1]*i,t[2]*i]},cd={coast:{sky:4,a:"#4fe3ff",b:"#ff8a3c",c:"#ffc46b",fog:[.42,.13,.085],sun:[[.15,.45,-.9],[.95,.5,.28],[.24,.17,.26]],air:{color:[1,.7,.4],size:.07,fall:-.2,drift:.8,alpha:.35}},reef:{sky:5,a:"#4ff0ff",b:"#3ad6b8",c:"#ffd27a",fog:[.012,.135,.185],sun:[[.2,1,.1],[.42,.75,.72],[.1,.23,.28]],air:{color:[.6,.95,1],size:.16,fall:-2.4,drift:.7,alpha:.35,ring:1}},dune:{sky:6,a:"#6fe9ff",b:"#ffb35c",c:"#ff8f4a",fog:[.4,.205,.09],sun:[[-.45,.6,-.5],[.95,.62,.34],[.24,.17,.15]],air:{color:[.9,.62,.35],size:.07,fall:.2,drift:7,alpha:.4}},frost:{sky:7,a:"#7fe8ff",b:"#8fb8ff",c:"#d8ecff",fog:[.27,.36,.49],sun:[[.4,.6,-.5],[.52,.52,.58],[.22,.28,.4]],air:{color:[.92,.96,1],size:.13,fall:3.2,drift:1.8,alpha:.75}},candy:{sky:8,a:"#5ff5ff",b:"#8dffb0",c:"#ffe27a",fog:[.17,.35,.36],sun:[[-.3,.8,.5],[.62,.6,.55],[.26,.26,.34]],air:{color:[1,.95,.7],size:.12,fall:.8,drift:1.2,alpha:.5}},haunt:{sky:9,a:"#8dffcf",b:"#8ae05a",c:"#ffae4a",fog:[.034,.072,.052],sun:[[.35,.7,-.6],[.26,.36,.26],[.05,.075,.1]],air:{color:[.75,1,.45],size:.1,fall:-.3,drift:1,alpha:.7}},caldera:{sky:10,a:"#ffc48a",b:"#ff7a2a",c:"#ffb04a",fog:[.155,.036,.014],sun:[[0,.25,-1],[.75,.25,.1],[.11,.07,.08]],air:{color:[1,.45,.1],size:.1,fall:-3.2,drift:1.6,alpha:.9}},cloud:{sky:12,a:"#5fe8ff",b:"#7fb8ff",c:"#ffd88a",fog:[.085,.15,.3],sun:[[.35,.75,-.5],[.8,.74,.62],[.22,.27,.4]],air:{color:[1,1,1],size:.22,fall:.3,drift:3.2,alpha:.22}},lunar:{sky:13,a:"#8fe9ff",b:"#a6b4ff",c:"#ffd27a",fog:[.016,.018,.03],sun:[[-.6,.45,-.4],[.95,.95,.9],[.07,.08,.12]],air:{color:[.8,.85,1],size:.06,fall:-.15,drift:.4,alpha:.3}},sakura:{sky:14,a:"#7ff0ff",b:"#ff8fc0",c:"#ffc27a",fog:[.36,.17,.2],sun:[[.1,.3,-.95],[.95,.62,.55],[.22,.16,.24]],air:{color:[1,.62,.78],size:.14,fall:1.1,drift:2.4,alpha:.8}},rust:{sky:15,a:"#6fe6ff",b:"#ff9a3c",c:"#ffcf6a",fog:[.17,.085,.04],sun:[[.3,.5,-.8],[.8,.46,.22],[.12,.09,.08]],air:{color:[1,.55,.2],size:.08,fall:-1.2,drift:1.4,alpha:.75}},canopy:{sky:11,a:"#7dffd8",b:"#b6e04a",c:"#ffe08a",fog:[.13,.19,.065],sun:[[.3,.8,-.45],[.6,.56,.28],[.1,.16,.1]],air:{color:[.9,1,.5],size:.09,fall:-.2,drift:.8,alpha:.65}}};function od(s,t,e,i,n){let r=t.range(-.22,.22),a=[e-Math.sin(r)*n,Math.cos(r)*n];s.add("cyl",e,0,i,[.55,n,.55],Wt(t,z(.17,.085,.05)),{tilt:r});for(let o=0,l=t.next()*6;o<8;o++){let c=t.range(3.4,4.6);s.add("frond",a[0],a[1]-.1,i,[c,c*.8,c],Wt(t,z(.045,.16,.085),.35),{yaw:l+o*.785,sway:.25})}}function _v(s,t,e,i,n){let r=Wt(t,z(.035,.115,.095),.3);s.add("cyl",e,0,i,[n*.08,n*.3,n*.08],z(.07,.04,.03));for(let a=0;a<3;a++){let o=n*(.48-a*.12),l=n*(.14+a*.24);s.add("cone",e,l,i,[o,n*.42,o],r,{yaw:a}),s.add("cone",e,l+n*.2,i,[o*.56,n*.235,o*.56],z(.55,.63,.72),{yaw:a})}}function xv(s,t,e,i,n){let r=z(.03,.034,.036),a=t.range(-.12,.12);s.add("cyl",e,0,i,[.8,n*.62,.8],r,{tilt:a});for(let o=0;o<6;o++){let l=n*t.range(.28,.6),c=n*t.range(.25,.5);s.add("cyl",e-Math.sin(a)*l,l,i,[.3,c,.3],r,{tilt:t.range(.5,1.15)*(o%2?1:-1),yaw:t.range(-1,1)})}}function yv(s,t,e,i,n){s.add("cyl",e,0,i,[n*.11,n,n*.11],Wt(t,z(.085,.062,.036)));for(let r=0;r<4;r++)s.add("ball",e+t.range(-.2,.2)*n,n*t.range(.78,1.08),i+t.range(-.2,.2)*n,[n*t.range(.45,.7),n*t.range(.22,.34),n*t.range(.45,.7)],Wt(t,z(.045,.13,.035),.4));for(let r=0;r<2;r++)s.add("rod",e+t.range(-.25,.25)*n,n*.35,i,[.12,n*.5,.12],z(.05,.12,.03),{sway:.5})}function Bc(s,t,e,i,n){let r=z(.085,.125,.075),a=z(.13,.16,.09),o={ph:t+e,sway:0},l=Math.PI/2;s.add("ball",t,7*i,e,[5.2*i,5.6*i,11*i],r,o),s.add("ball",t,6.2*i,e+.5*i,[4.6*i,4.4*i,9.4*i],a,o);for(let[c,h]of[[-1.6,-3.2],[1.6,-3.2],[-1.6,3.4],[1.6,3.4]])s.add("cyl",t+c*i,0,e+h*i,[1.9*i,6.4*i,1.9*i],r,o);s.add("cyl",t,8*i,e+3.6*i,[1.7*i,11.5*i,1.7*i],r,{...o,tilt:-.55,yaw:l,sway:.06}),s.add("ball",t,17.4*i,e+10.4*i,[1.9*i,1.7*i,3.6*i],r,{...o,sway:.06}),s.add("ball",t+.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("ball",t-.55*i,17.9*i,e+11.6*i,[.35*i,.35*i,.35*i],z(.9,.8,.3),{...o,glow:.4,sway:.06}),s.add("cone",t,6.6*i,e-4.6*i,[2.8*i,14*i,2.8*i],r,{...o,tilt:1.42,yaw:l});for(let c=0;c<5;c++)s.add("pyr",t,9.1*i-Math.abs(c-2)*.4*i,e+(c-2)*2.2*i,[.9*i,1.3*i,.9*i],z(.35,.16,.06),o)}function ld(s,t,e,i,n){let r=z(.035,.085,.13),a={bob:1.2,ph:t+i};s.add("ball",t,e,i,[7*n,6*n,22*n],r,a),s.add("ball",t,e-.9*n,i+2*n,[6*n,5*n,17*n],z(.16,.24,.27),a),s.add("ball",t,e+.4*n,i-11*n,[2.4*n,2.2*n,9*n],r,a);for(let o of[-1,1])s.add("ball",t+o*2.4*n,e+.5*n,i-15*n,[5*n,.6*n,2.4*n],r,a),s.add("ball",t+o*4.4*n,e-1.6*n,i+4*n,[5*n,.6*n,2.2*n],r,a)}var Dt=(s,t)=>{for(let e=0;e<s;e++)t(e%2?1:-1,e/s,e)},hd={coast(s){let t=new ce(101),e=640,i=new si;Dt(46,(n,r)=>od(i,t,n*t.range(9.5,13),r*e+t.range(-3,3),t.range(8,13))),Dt(30,(n,r)=>{if(n>0)od(i,t,t.range(18,60),r*e,t.range(8,15));else{let a=t.range(6,22);i.add("dome",-t.range(55,150),-.5,r*e,[a*1.5,a*t.range(.3,.9),a],Wt(t,z(.13,.07,.1)))}});for(let n=0;n<7;n++){let r=t.range(30,60);i.add("dome",t.range(95,150),-1,n*92,[r,r*t.range(.35,.6),r*1.4],Wt(t,z(.12,.085,.075)))}for(let n=0;n<6;n++){let r=t.range(34,52),a=n*106+40,o=t.range(9,14),l=t.range(12,26);i.add("box",r,0,a,[o,l,o],z(.36,.22,.2));for(let c=2.4;c<l;c+=3)i.add("box",r,c,a,[o*1.06,.8,o*1.06],z(.9,.46,.16),{glow:.25})}for(let n=0;n<6;n++){let r=-t.range(26,70),a=n*107+20,o={bob:.25};i.add("ball",r,.3,a,[2.4,1.6,7],z(.5,.45,.42),o),i.add("rod",r,.5,a,[.15,8,.15],z(.4,.3,.2),o),i.add("pyr",r,1.8,a+1.2,[.2,6,4.4],z(.85,.65,.5),o)}Dt(32,(n,r,a)=>{a%4<2&&(i.add("rod",n*8,0,r*e,[.12,2.2,.12],z(.4,.3,.25)),i.add("cone",n*8,1.9,r*e,[2.6,.9,2.6],a%8<4?z(.75,.32,.08):z(.06,.42,.5)))}),i.build(s,e)},reef(s){let t=new ce(103),e=600,i=new si,n=[z(.62,.2,.1),z(.55,.38,.08),z(.1,.42,.34),z(.2,.22,.52)];Dt(150,(r,a)=>{let o=r*t.range(8.6,34),l=a*e+t.range(-4,4),c=t.pick(n),h=t.range(1,4.6),u=t.int(0,3);if(u===0)for(let d=0;d<5;d++)i.add("cone",o,0,l,[h*.22,h*t.range(.7,1.2),h*.22],Wt(t,c),{tilt:t.range(-.7,.7),yaw:t.next()*6});else if(u===1)i.add("dome",o,0,l,[h,h*.55,h],Wt(t,c));else if(u===2)i.add("cyl",o,0,l,[h*.2,h*.6,h*.2],Wt(t,c)),i.add("ball",o,h*.65,l,[h*1.2,h*.25,h*1.2],Wt(t,c));else for(let d=0;d<3;d++)i.add("cyl",o+d*.5,0,l+d%2*.6,[.5,h*t.range(.5,1),.5],Wt(t,c))}),Dt(70,(r,a)=>{let o=r*t.range(9.5,46),l=t.range(6,19);for(let c=0;c<2;c++)i.add("cone",o+c*.8,0,a*e+c,[.6,l*(1-c*.2),.25],Wt(t,z(.05,.22,.1)),{sway:2.2})}),Dt(44,(r,a)=>{let o=t.range(6,20);i.add("dome",r*t.range(34,110),-1,a*e,[o,o*t.range(.6,1.8),o],Wt(t,z(.06,.12,.15)))}),Dt(26,(r,a)=>{let o=r*t.range(8,34),l=t.range(7,20),c=a*e,h=t.range(1.4,3.6),u=t.chance(.5)?z(.3,.75,.85):z(.75,.55,.85),d=o+c;i.add("dome",o,l,c,[h,h*.7,h],u,{glow:.35,bob:1.4,ph:d});for(let f=0;f<5;f++)i.add("cone",o+Math.cos(f*1.26)*h*.28,l+.05,c+Math.sin(f*1.26)*h*.28,[.16,h*1.4,.16],u,{tilt:Math.PI,glow:.2,bob:1.4,ph:d})});for(let r=0;r<8;r++){let a=(r%2?1:-1)*t.range(10,24),o=t.range(5,13),l=r*75,c=t.pick([z(.9,.55,.1),z(.75,.8,.85)]);for(let h=0;h<12;h++)i.add("gem",a+t.range(-4,4),o+t.range(-1.6,1.6),l+t.range(-5,5),[.22,.5,1.1],c,{bob:.8})}for(let r=0;r<2;r++)i.add("arch",0,-1,r*300+90,[38,36,30],z(.085,.15,.16));ld(i,-34,24,220,1.5),ld(i,46,30,500,1.9),i.build(s,e)},dune(s){let t=new ce(107),e=640,i=new si,n=z(.42,.24,.11);for(let[r,a,o]of[[-78,60,70],[92,190,92],[-110,330,110],[70,470,60],[-64,560,44]])i.add("pyr",r,-1,a,[o,o*.64,o],z(.4,.22,.1)),i.add("pyr",r,o*.5-1,a,[o*.222,o*.145,o*.222],z(.85,.6,.2),{glow:.2});Dt(56,(r,a,o)=>{let l=r*t.range(10.5,15),c=a*e,h=t.chance(.35)?t.range(2,5):9;i.add("box",l,0,c,[2.2,.8,2.2],Wt(t,n)),i.add("rod",l,.8,c,[1.5,h,1.5],Wt(t,n,.1)),h===9&&(i.add("box",l,9.8,c,[2.3,.9,2.3],Wt(t,n)),o%4<2&&i.add("box",l,10.7,c+e/56,[2,1.1,e/28+2],Wt(t,n)))}),Dt(14,(r,a)=>{let o=r*t.range(18,26),l=a*e+12;i.add("box",o,0,l,[2,15,2],z(.34,.19,.09)),i.add("pyr",o,15,l,[2,2.2,2],z(.9,.62,.2),{glow:.3})}),Dt(40,(r,a)=>{let o=t.range(18,50);i.add("dome",r*t.range(40,120),-2,a*e,[o,t.range(4,12),o*.8],Wt(t,z(.36,.19,.085),.1),{yaw:t.next()*3})}),Dt(34,(r,a)=>{let o=r*t.range(8.4,30),l=a*e+5,c=t.range(2,4),h=Wt(t,z(.09,.16,.07));i.add("cyl",o,0,l,[.7,c,.7],h);for(let u of[-1,1])i.add("cyl",o,c*.45,l,[.4,1,.4],h,{tilt:u*1.5}),i.add("cyl",o+u*.95,c*.45,l,[.4,c*.4,.4],h)});for(let r of[0,320]){for(let a of[-1,1])i.add("box",a*14,0,r,[6,19,7],z(.38,.21,.1)),i.add("box",a*14,19,r,[7,1.6,8],n),i.add("box",a*14,4,r+3.6,[2.4,9,.5],z(.95,.55,.15),{glow:.25});i.add("box",0,17,r,[24,4,5],z(.38,.21,.1)),i.add("ball",0,23,r,[4,4,1],z(1,.65,.2),{glow:.5})}i.build(s,e)},frost(s){let t=new ce(109),e=640,i=new si,n=z(.46,.55,.66),r=z(1,.62,.22);Dt(110,(a,o)=>_v(i,t,a*(t.chance(.5)?t.range(10.5,22):t.range(24,75)),o*e+t.range(-3,3),t.range(7,19))),Dt(60,(a,o)=>{let l=t.range(3,20);i.add("dome",a*(6.6+l/2+t.range(0,60)),-.4,o*e,[l,l*t.range(.12,.3),l*1.2],Wt(t,n,.1))}),Dt(34,(a,o)=>{let l=a*t.range(8.5,14),c=t.range(2,6);for(let h=0;h<3;h++)i.add("cone",l+h*.6,0,o*e+4,[c*.22,c*(1-h*.28),c*.22],z(.22,.48,.66),{tilt:(h-1)*.3,glow:.15})});for(let a=0;a<10;a++){let o=a%2?1:-1,l=o*t.range(19,30),c=a*64+20;i.add("box",l,0,c,[7,4,8],z(.16,.085,.05)),i.add("pyr",l,4,c,[9.6,4.4,10.6],z(.6,.68,.78)),i.add("box",l+2,6,c,[1,3,1],z(.2,.14,.12));for(let h of[-2,2])i.add("box",l-o*3.55,1.3,c+h,[.2,1.4,1.4],r,{glow:.8}),i.add("box",l+h,1.3,c+4.05,[1.3,1.4,.2],r,{glow:.8})}Dt(40,(a,o)=>{i.add("rod",a*7.6,0,o*e,[.16,2.4,.16],z(.12,.08,.06)),i.add("ball",a*7.6,2.5,o*e,[.5,.5,.5],z(1,.7,.3),{glow:.9})});for(let a=0;a<5;a++)i.add("cone",(a%2?1:-1)*t.range(80,130),-3,a*128,[80,t.range(45,75),80],z(.2,.26,.36));i.build(s,e)},candy(s){let t=new ce(113),e=600,i=new si,n=[z(.1,.5,.3),z(.68,.46,.08),z(.1,.34,.62),z(.62,.22,.1),z(.5,.5,.52)],r=z(.75,.75,.7);Dt(60,(a,o)=>{let l=a*t.range(9,26),c=o*e,h=t.range(4,12),u=t.range(2.4,5.4),d=h+u*.4;i.add("rod",l,0,c,[.3,h,.3],r),i.add("ball",l,d,c,[u,u,u*.34],t.pick(n)),i.add("ring",l,d,c,[u*.72,u*.72,u*.95],r),i.add("ball",l,d,c,[u*.24,u*.24,u*.42],r)}),Dt(40,(a,o,l)=>{let c=a*8.6,h=o*e+6,u=4.4,d=l%4<2?n[3]:n[0];i.add("rod",c,0,h,[.5,u,.5],d,{stripe:5}),i.add("arch",c+a*.85,u,h,[2.02,2.3,1.6],d,{stripe:3})}),Dt(70,(a,o)=>{let l=t.range(2,7);i.add("dome",a*t.range(13,60),0,o*e+3,[l,l*.85,l],Wt(t,t.pick(n),.15))}),Dt(22,(a,o)=>{let l=a*t.range(24,46),c=o*e,h=t.range(7,13);i.add("ring",l,h*.46,c,[h,h,h*1.1],z(.48,.27,.11)),i.add("ring",l,h*.46,c+.3,[h*1.01,h*1.01,h*.95],t.pick(n))}),Dt(16,(a,o)=>{let l=a*t.range(42,85),c=o*e,h=t.range(12,22);i.add("cone",l,h*1.5,c,[h,h*1.5,h],z(.46,.27,.11),{tilt:Math.PI}),i.add("ball",l,h*1.6,c,[h*1.1,h,h*1.1],z(.62,.6,.5)),i.add("ball",l,h*2.15,c,[h*.85,h*.8,h*.85],t.pick(n)),i.add("ball",l,h*2.65,c,[h*.2,h*.2,h*.2],z(.7,.12,.08))});for(let a of[80,380])i.add("arch",0,0,a,[30,34,20],n[3],{stripe:4});i.build(s,e)},haunt(s){let t=new ce(127),e=640,i=new si,n=z(.03,.034,.045),r=z(.022,.024,.036),a=z(1,.62,.12);Dt(64,(o,l)=>xv(i,t,o*t.range(10,34),l*e+t.range(-3,3),t.range(8,17))),Dt(90,(o,l)=>{let c=o*t.range(7.6,20),h=l*e+2,u=t.range(1,2.2),d=Wt(t,z(.11,.13,.13)),f=t.range(-.18,.18);t.chance(.6)?i.add("box",c,0,h,[1.2,u,.35],d,{tilt:f}):(i.add("box",c,0,h,[.35,u*1.4,.3],d,{tilt:f}),i.add("box",c-Math.sin(f)*u,u*.85,h,[1.3,.35,.3],d,{tilt:f}))}),Dt(40,(o,l)=>{let c=o*t.range(7.8,16),h=l*e+7,u=t.range(.9,1.9);i.add("ball",c,u*.4,h,[u,u*.8,u],z(.7,.24,.03),{glow:.2}),i.add("cyl",c,u*.72,h,[u*.16,u*.3,u*.16],z(.06,.12,.04));for(let d of[-.2,.2])i.add("gem",c+d*u,u*.48,h+u*.45,[u*.2,u*.2,u*.16],a,{glow:1});i.add("box",c,u*.18,h+u*.43,[u*.5,u*.1,u*.12],a,{glow:1})});for(let[o,l,c]of[[-46,110,1],[50,300,1.25],[-58,470,1.4],[42,600,.9]]){i.add("box",o,0,l,[22*c,15*c,14*c],n),i.add("pyr",o,15*c,l,[25*c,9*c,17*c],r);for(let h of[-1,1]){let u=o+h*12*c;i.add("box",u,0,l,[6*c,23*c,6*c],n),i.add("pyr",u,23*c,l,[7.4*c,12*c,7.4*c],r);for(let d=0;d<3;d++)i.add("box",u,(4+d*6.5)*c,l+3.05*c,[1.5*c,2.8*c,.2],a,{glow:.55})}for(let h=0;h<8;h++)t.chance(.7)&&i.add("box",o+(h%4-1.5)*4.4*c,(3+(h>>2)*6)*c,l+7.05*c,[1.8*c,3*c,.2],a,{glow:.5})}Dt(20,(o,l)=>{let c=o*t.range(9,24),h=t.range(3.5,8.5),u=l*e+12,d=t.range(1.6,2.8),f=z(.5,.7,.62),g={bob:1.1,glow:.2,ph:c+u};i.add("ball",c,h,u,[d,d,d],f,g),i.add("rod",c,h-d*.85,u,[d*.98,d*.85,d*.98],f,g);for(let _=0;_<4;_++){let p=_/4*Math.PI*2+.4;i.add("cone",c+Math.cos(p)*d*.3,h-d*.85,u+Math.sin(p)*d*.3,[d*.42,d*.38,d*.42],f,{...g,tilt:Math.PI})}for(let _ of[-.2,.2])i.add("ball",c+_*d,h+d*.08,u+d*.44,[d*.17,d*.26,d*.12],z(.01,.01,.02),{bob:1.1,ph:c+u});i.add("ball",c,h-d*.22,u+d*.45,[d*.14,d*.18,d*.1],z(.01,.01,.02),{bob:1.1,ph:c+u})});for(let o of[-1,1]){for(let l=0;l<e;l+=5)i.add("rod",o*6.9,0,l,[.1,1.5,.1],n),i.add("cone",o*6.9,1.5,l,[.24,.4,.24],n);for(let l=0;l<e;l+=40)i.add("box",o*6.9,1.1,l,[.08,.08,40],n)}i.build(s,e)},caldera(s){let t=new ce(131),e=600,i=new si,n=z(.075,.055,.058),r=z(1,.3,.03),a=z(.05,.034,.036);Dt(120,(o,l)=>{let c=o*t.range(9,20),h=l*e+t.range(-2,2),u=t.range(2,11);for(let d=0;d<3;d++)i.add("hex",c+o*d*1.6,0,h+d%2*1.5,[1.9,u*t.range(.6,1.3),1.9],Wt(t,n,.35))}),Dt(46,(o,l)=>{let c=t.range(14,44),h=t.range(8,18);i.add("cone",o*t.range(26,62),-1,l*e,[h,c,h],Wt(t,z(.06,.042,.045),.3),{tilt:t.range(-.15,.15),yaw:t.next()*6})});for(let[o,l,c]of[[-105,80,90],[120,250,110],[-120,430,105]])i.add("cone",o,-2,l,[c,c*.6,c],a),i.add("cone",o,c*.4,l,[c*.33,c*.205,c*.33],r,{glow:.4});Dt(26,(o,l)=>{let c=o*t.range(12,30),h=l*e,u=t.range(8,20);i.add("box",c,0,h,[5,u,3],Wt(t,n)),i.add("box",c,0,h+1.4,[1.4,u*.98,.5],r,{glow:.75}),i.add("dome",c,-.1,h+2.5,[5,.5,5],r,{glow:.6})}),Dt(50,(o,l)=>{let c=t.range(.8,3.2);i.add("gem",o*t.range(8,30),c*.2,l*e+5,[c,c*1.2,c],Wt(t,n,.3),{yaw:t.next()*6,tilt:t.next()})});for(let o of[50,250,450])for(let l of[-1,1])i.add("cone",l*13,-1,o,[7,26,7],n,{tilt:l*.32}),i.add("cone",l*15,-1,o+8,[5,17,5],n,{tilt:l*.3});i.build(s,e)},canopy(s){let t=new ce(137),e=640,i=new si,n=z(.2,.19,.13);Dt(60,(r,a)=>yv(i,t,r*t.range(15,46),a*e+t.range(-3,3),t.range(14,30))),Dt(110,(r,a)=>{let o=r*t.range(8.4,15),l=a*e,c=t.range(1.4,2.6),h=t.next()*6;for(let u=0;u<5;u++)i.add("frond",o,.2,l,[c,c*1.1,c],Wt(t,z(.055,.19,.045),.35),{yaw:h+u*1.26,sway:.2})}),Dt(44,(r,a)=>{let o=r*t.range(9.5,26),l=a*e+6,c=t.range(1.4,6.5);i.add("cyl",o,0,l,[c*.2,c,c*.2],z(.42,.4,.28)),i.add("dome",o,c*.9,l,[c*1.05,c*.45,c*1.05],t.pick([z(.6,.32,.06),z(.12,.5,.44),z(.55,.16,.07)]),{glow:.12})});for(let[r,a,o]of[[-50,130,1],[58,330,1.3],[-62,520,1.5]]){for(let l=0;l<6;l++)i.add("box",r,l*4*o,a,[(34-l*5)*o,4*o,(34-l*5)*o],Wt(t,n,.12));i.add("box",r,24*o,a,[7*o,5*o,7*o],n),i.add("box",r,25*o,a+3.55*o,[2*o,3.4*o,.2],z(.9,.75,.2),{glow:.6});for(let l=0;l<12;l++)i.add("box",r,l*2*o,a+(18.4-l*1.28)*o,[5*o,2*o,1.3*o],z(.27,.25,.17))}for(let r of[20,340]){for(let a of[-1,1])i.add("box",a*10.5,0,r,[3.4,11,3.4],n),i.add("box",a*10.5,5.5,r+1.75,[1.4,2.4,.2],z(.15,.8,.6),{glow:.4});i.add("box",0,11,r,[26,2.6,4],n),i.add("box",0,13.6,r,[12,2,3.4],n);for(let a=0;a<9;a++){let o=2+a%3*.6;i.add("rod",(a-4)*2.6,11-o,r+1.6,[.12,o,.12],z(.05,.14,.035))}}Bc(i,-27,240,1.15,-1),Bc(i,31,440,1.35,1),Bc(i,25,70,.75,1),i.build(s,e)},cloud(s){let t=new ce(139),e=640,i=new si,n=z(.13,.15,.21),r=z(.16,.42,.14),a=z(.3,.24,.22);Dt(70,(o,l)=>{let c=t.range(4,12);i.add("ball",o*t.range(9,40),t.range(-2.5,.5),l*e+t.range(-4,4),[c*1.6,c*.5,c],Wt(t,n,.08))}),Dt(18,(o,l,c)=>{let h=o*t.range(26,70),u=t.range(10,30),d=l*e,f=t.range(8,18),g={bob:1.4,ph:h+d};i.add("cone",h,u-f*1.3,d,[f,f*1.3,f],Wt(t,a),{...g,tilt:Math.PI}),i.add("dome",h,u-.2,d,[f*1.04,f*.12,f*1.04],r,g);for(let _=0;_<3;_++){let p=t.next()*6,m=t.range(0,f*.3);i.add("cyl",h+Math.cos(p)*m,u,d+Math.sin(p)*m,[.5,f*.35,.5],z(.2,.12,.07),g),i.add("ball",h+Math.cos(p)*m,u+f*.4,d+Math.sin(p)*m,[f*.3,f*.24,f*.3],Wt(t,z(.12,.36,.1),.2),g)}c%3===0&&(i.add("box",h,u,d,[f*.3,f*.25,f*.3],z(.75,.7,.62),g),i.add("pyr",h,u+f*.25,d,[f*.42,f*.2,f*.42],z(.55,.16,.1),g))}),Dt(14,(o,l)=>{let c=o*t.range(16,44),h=t.range(12,26),u=l*e+20,d=t.range(4,6),f=t.pick([z(.8,.2,.12),z(.95,.6,.1),z(.15,.45,.8),z(.6,.2,.6)]),g={bob:1.6,ph:c*3+u};i.add("ball",c,h,u,[d,d*1.15,d],f,{...g,stripe:6}),i.add("cone",c,h-d*.95,u,[d*.5,d*.4,d*.5],f,{...g,tilt:Math.PI}),i.add("box",c,h-d*1.45,u,[1,.9,1],z(.35,.22,.12),g)});for(let o=0;o<9;o++){let l=t.range(40,90);i.add("ball",(o%2?1:-1)*t.range(90,160),t.range(-8,4),o*72,[l*1.4,l*.4,l],z(.17,.2,.27))}for(let o of[60,380])i.add("ring",0,12,o,[34,34,18],z(.85,.75,.45),{glow:.15}),i.add("ring",0,12,o,[30,30,10],z(.3,.7,.95),{glow:.35});Dt(30,(o,l)=>{i.add("rod",o*7.8,-1,l*e,[.18,2.8,.18],z(.85,.82,.75)),i.add("ball",o*7.8,1.9,l*e,[.6,.6,.6],z(1,.85,.5),{glow:.8,bob:.2})}),i.build(s,e)},lunar(s){let t=new ce(149),e=640,i=new si,n=z(.18,.18,.2),r=z(.07,.07,.085),a=z(.5,.85,1);Dt(60,(o,l)=>{let c=o*t.range(10,60),h=l*e,u=t.range(4,16);i.add("dome",c,-.1,h,[u,u*.07,u],Wt(t,n,.1)),i.add("dome",c,-.05,h,[u*.78,u*.072,u*.78],r)}),Dt(60,(o,l)=>{let c=t.range(.8,3);i.add("gem",o*t.range(8,30),c*.25,l*e+3,[c,c*.8,c],Wt(t,n,.25),{yaw:t.next()*6,tilt:t.next()})});for(let o=0;o<6;o++){let l=o%2?1:-1,c=l*t.range(20,34),h=o*106+30,u=t.range(8,13);i.add("dome",c,0,h,[u,u*.45,u],z(.55,.58,.62)),i.add("dome",c,0,h,[u*.7,u*.62,u*.7],z(.25,.45,.6),{glow:.35}),i.add("rod",c-l*u*.5,1,h,[1.4,1.4,14],z(.6,.6,.64),{tilt:Math.PI/2});for(let d=0;d<6;d++){let f=d/6*6.28;i.add("box",c+Math.cos(f)*u*.5,1,h+Math.sin(f)*u*.5,[1.2,.6,1.2],a,{glow:.9})}i.add("rod",c+l*6,0,h+8,[.25,9,.25],z(.6,.6,.62)),i.add("dome",c+l*6,9,h+8,[3.5,.8,3.5],z(.8,.8,.82),{tilt:.6,spin:.4})}for(let[o,l]of[[-48,200],[54,520]]){i.add("box",o,0,l,[14,1,14],z(.22,.22,.24)),i.add("rod",o,1,l,[3.4,26,3.4],z(.82,.82,.85)),i.add("cone",o,27,l,[3.4,7,3.4],z(.8,.22,.12));for(let c=0;c<4;c++)i.add("pyr",o+Math.cos(c*1.57)*2.2,1,l+Math.sin(c*1.57)*2.2,[1.4,6,.3],z(.8,.22,.12),{yaw:c*1.57});for(let c=0;c<5;c++)i.add("box",o+4,c*5.5+1,l,[.4,.5,.4],z(1,.2,.15),{glow:1});i.add("box",o+4,0,l,[1.2,28,1.2],z(.35,.35,.38))}Dt(40,(o,l,c)=>{i.add("rod",o*7.6,0,l*e,[.14,1.6,.14],z(.5,.5,.55)),i.add("box",o*7.6,1.6,l*e,[.4,.4,.4],c%4?a:z(1,.3,.2),{glow:1})});for(let o=0;o<6;o++){let l=t.range(60,120);i.add("dome",(o%2?1:-1)*t.range(110,170),-2,o*110,[l,l*t.range(.25,.45),l*1.3],z(.17,.17,.19))}Dt(6,(o,l)=>{let c=o*t.range(14,30),h=l*e+50;i.add("box",c,.8,h,[2.6,1,3.6],z(.75,.74,.7)),i.add("dome",c,1.8,h+.6,[1.6,.6,1.4],z(.3,.55,.7),{glow:.3});for(let u of[-1,1])for(let d of[-1,1])i.add("ring",c+u*1.5,.55,h+d*1.3,[1.1,1.1,.8],z(.15,.15,.16),{yaw:Math.PI/2})}),i.build(s,e)},sakura(s){let t=new ce(151),e=640,i=new si,n=z(.62,.08,.05),r=z(.16,.08,.07),a=[z(.95,.52,.66),z(.85,.4,.58),z(.98,.7,.78)],o=(l,c,h)=>{let u=t.range(-.2,.2);i.add("cyl",l,0,c,[h*.09,h*.75,h*.09],r,{tilt:u});for(let d=0;d<6;d++)i.add("ball",l-Math.sin(u)*h*.7+t.range(-.35,.35)*h,h*t.range(.65,.95),c+t.range(-.3,.3)*h,[h*t.range(.3,.5),h*t.range(.22,.32),h*t.range(.3,.5)],Wt(t,t.pick(a),.1),{sway:.15})};Dt(64,(l,c)=>o(l*t.range(10,40),c*e+t.range(-3,3),t.range(6,11))),Dt(70,(l,c)=>{let h=l*t.range(8.6,30),u=c*e;for(let d=0;d<4;d++)i.add("rod",h+d*.45,0,u+d%2*.4,[.22,t.range(5,11),.22],Wt(t,z(.16,.36,.1)),{sway:.4})});for(let l of[20,180,340,500]){for(let c of[-1,1])i.add("cyl",c*9.5,0,l,[1.1,11,1.1],n),i.add("box",c*9.5,0,l,[1.6,.8,1.6],z(.1,.08,.08));i.add("box",0,8,l,[21,.8,.8],n),i.add("box",0,10.6,l,[25,1,1.4],z(.08,.06,.06)),i.add("box",0,10,l,[23,.7,1.1],n),i.add("box",0,8.8,l+.5,[2.4,1.6,.2],z(.9,.75,.3),{glow:.3})}for(let[l,c,h]of[[-46,110,1],[52,300,1.2],[-58,470,1.4],[44,610,1]]){for(let u=0;u<5;u++){let d=(12-u*1.6)*h,f=u*5.6*h;i.add("box",l,f,c,[d*.7,4*h,d*.7],z(.55,.42,.32)),i.add("pyr",l,f+3.6*h,c,[d*1.25,2.2*h,d*1.25],z(.12,.1,.12)),i.add("box",l,f+1.2*h,c+d*.36,[d*.4,1.4*h,.2],z(1,.7,.35),{glow:.55})}i.add("rod",l,28*h,c,[.3,6*h,.3],z(.7,.55,.2))}Dt(36,(l,c)=>{let h=l*8,u=c*e+9;i.add("box",h,0,u,[.9,.6,.9],z(.4,.4,.42)),i.add("rod",h,.6,u,[.4,1,.4],z(.4,.4,.42)),i.add("box",h,1.6,u,[.8,.7,.8],z(1,.66,.3),{glow:.9}),i.add("pyr",h,2.3,u,[1.3,.6,1.3],z(.35,.35,.38))}),Dt(16,(l,c)=>{let h=l*t.range(14,30),u=t.range(5,9),d=c*e+30;i.add("rod",h,u,d,[.02,3,.02],z(.1,.1,.1)),i.add("ball",h,u-.6,d,[1.1,1.5,1.1],z(1,.42,.2),{glow:.8,bob:.3})});for(let l=0;l<5;l++){let c=t.range(70,110);i.add("cone",(l%2?1:-1)*t.range(100,160),-2,l*128,[c,c*.45,c],z(.3,.16,.24))}i.build(s,e)},rust(s){let t=new ce(157),e=640,i=new si,n=z(.16,.1,.08),r=z(.22,.2,.21),a=z(1,.42,.08),o=z(.85,.6,.05);for(let l=0;l<10;l++){let c=l%2?1:-1,h=c*t.range(30,70),u=l*64+10,d=t.range(30,55);i.add("cyl",h,0,u,[5,d,5],Wt(t,n)),i.add("cyl",h,d,u,[4.4,.8,4.4],a,{glow:.8});for(let f=1;f<4;f++)i.add("rod",h,d*f/4,u,[5.4,.6,5.4],o);i.add("box",h,d+.5,u,[.5,.5,.5],z(1,.15,.1),{glow:1})}Dt(36,(l,c)=>{let h=l*t.range(12,30),u=c*e,d=t.int(1,3);for(let f=0;f<d;f++)i.add("box",h+t.range(-.4,.4),f*2.6,u,[2.4,2.6,6],t.pick([z(.45,.1,.06),z(.08,.2,.35),z(.5,.32,.06),z(.12,.28,.14)]),{stripe:3})}),Dt(60,(l,c)=>{let h=t.range(1,3.5);i.add(t.pick(["gem","box","cyl"]),l*t.range(8.5,22),0,c*e+4,[h,h*.8,h*1.3],Wt(t,t.pick([n,r]),.3),{yaw:t.next()*6,tilt:t.range(-.5,.5)})});for(let[l,c]of[[-26,90],[30,300],[-30,500]]){let h=Math.sign(l);i.add("box",l,0,c,[3,34,3],o,{stripe:2}),i.add("box",l-h*12,34,c,[36,2.4,2.4],o),i.add("box",l+h*6,32,c,[6,4,4],r),i.add("rod",l-h*22,18,c,[.15,16,.15],z(.1,.1,.1)),i.add("box",l-h*22,15,c,[3.5,3,3.5],z(.3,.3,.32),{bob:.6})}for(let l of[40,250,460]){for(let c of[-1,1])i.add("box",c*10,0,l,[1.4,9,1.4],r);i.add("rod",0,9.6,l,[1.6,22,1.6],n,{tilt:Math.PI/2}),i.add("rod",0,8.4,l+2,[1,22,1],z(.3,.32,.2),{tilt:Math.PI/2});for(let c of[-6,0,6])i.add("box",c,8.8,l-1,[.5,.5,.5],a,{glow:1})}Dt(10,(l,c)=>{let h=l*t.range(24,40),u=c*e+32;i.add("box",h,0,u,[12,7,10],n),i.add("box",h-l*6.05,.5,u,[.2,5,6],a,{glow:.9})}),Dt(40,(l,c,h)=>{i.add("rod",l*7.4,0,c*e,[.3,1.4,.3],h%2?o:z(.1,.1,.1))}),i.build(s,e)}};var bv=new pi(1,1,1),qo=s=>new Ct(s),kc={meridian:{sky:0,a:"#19e3ff",b:"#ff2fa8",c:"#7b3cff",fog:"#0a0620"},hexcore:{sky:1,a:"#7d6bff",b:"#18d8ff",c:"#ff2fa8",fog:"#07051c"},prism:{sky:2,a:"#a56bff",b:"#ff46b8",c:"#22dcff",fog:"#0b0824"},blackline:{sky:3,a:"#dfe9ff",b:"#ff2f9a",c:"#8f9cc8",fog:"#06070d"},...cd},fd={};for(let s in kc){let t=kc[s];fd[s]={sky:t.sky,tint:Ee[s].tint,a:qo(t.a),b:qo(t.b),c:qo(t.c),fog:Array.isArray(t.fog)?new Ct().setRGB(...t.fog):qo(t.fog)}}var $o=s=>fd[s],pd=`
  uniform float uLoop;
  float scroll(float z){ return mod(z + uDist, uLoop) - uLoop + 40.; }   // recycled once behind the camera
`;function Mv(s){let t={value:0},e=new qe(new ts(900,32,20),new ti({uniforms:{...Jt,uSky:t},side:Xe,depthTest:!1,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position = p.xyww; }",fragmentShader:`${Vo} varying vec3 vD; uniform float uSky; ${Wo}
      void main(){ vec3 d = normalize(vD), c = sky(d, uSky, uA, uB, uC, uFog);
        c += (uA*.5+vec3(.3))*exp(-abs(d.y)*22.)*uOD*.4*smoothstep(0.,.3,-d.z); gl_FragColor = vec4(c, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-100,s.add(e),t}function Sv(s){let t=new ze(1,1,40,110);t.rotateX(-Math.PI/2);let e={uStyle:{value:0},uPlayer:{value:0},uGloss:{value:1},uPB:{value:-1}};return{mesh:de(s,t,{uniforms:e,transparent:!0,vs:"varying vec3 vW; void main(){ float s = .5 - position.z; s = s*s; vec3 w = vec3(position.x*420., 0., 24. - s*480.); w.x *= mix(.4,1.,s); vW = w; gl_Position = place(w); }",fs:`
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
      }`},{reflect:!1,order:0}),u:e}}function wv(s,t){let e=new ze(1,1),i=new He(e,{i0:4},t,!1),n=new ce(4);for(let o=0;o<t;o++){let l=n.range(-.25,Math.PI+.25),c=n.range(6.5,26);i.set("i0",o,Math.cos(l)*c,Math.max(.3,Math.sin(l)*c*.7+.6),n.range(0,260),n.next())}i.n=t,i.commit();let r={value:4},a={value:0};return de(s,i.geo,{uniforms:{uLen:r,uAmt:a},...Ii,side:ue,vs:`attribute vec4 i0; uniform float uLen; varying vec2 vU; varying float vS;
      void main(){ vU = uv; vS = i0.w; float z = mod(i0.z + uDist*(1.15 + i0.w*.5), 260.) - 240.;
        vec2 side = normalize(vec2(-i0.y + 1.5, i0.x)); vec3 w = vec3(i0.xy + side*position.x*(.025 + .03*i0.w), z + position.y*uLen*(.5 + i0.w));
        gl_Position = place(w); }`,fs:`varying vec2 vU; varying float vS; uniform float uAmt;
      void main(){ float a = smoothstep(0.,.5,vU.y)*smoothstep(1.,.5,vU.y)*smoothstep(200.,60.,vDepth);
        vec3 c = vS < .55 ? uA : (vS < .85 ? vec3(.9,.95,1.) : uB); gl_FragColor = vec4(c*a*uAmt*(.35+uOD*1.1), 1.); }`},{reflect:!1,order:6}),{len:r,amt:a}}function Ev(s,t){let e=new He(new ze(1,1),{i0:4},t,!1),i=new ce(8);for(let a=0;a<t;a++)e.set("i0",a,i.next(),i.next(),i.next(),i.next());e.n=t,e.commit();let n={uTint:{value:new Ct},uAir:{value:new re},uRing:{value:0}};return{mesh:de(s,e.geo,{uniforms:n,transparent:!0,depthWrite:!1,side:ue,vs:`attribute vec4 i0; uniform vec4 uAir; varying vec2 vU; varying float vA;
      void main(){ vU = uv*2.-1.; float z = mod(i0.z*130. + uDist*.85, 130.) - 122., k = .6 + i0.w*.8;
        vec3 w = vec3(mod(i0.x*90. + uTime*uAir.z*k, 90.) - 45. + sin(uTime*1.1 + i0.w*40.)*.6, mod(i0.y*26. - uTime*uAir.y*k, 26.), z);
        w.x += (w.x < 0. ? -6.2 : 6.2)*smoothstep(8.,0.,abs(w.x));           // keep the racing line clear
        vA = smoothstep(122.,70.,-z)*smoothstep(-2.,10.,-z)*smoothstep(0.,2.,w.y)*smoothstep(26.,20.,w.y);
        vec3 e = normalize(cross(vec3(0.,1.,0.), cameraPosition - w)); float sz = max(uAir.x*k, -z*.0022);
        gl_Position = place(w + e*position.x*sz*2. + vec3(0.,position.y*sz*2.,0.)); }`,fs:`varying vec2 vU; varying float vA; uniform vec3 uTint; uniform vec4 uAir; uniform float uRing;
      void main(){ float r = length(vU), a = mix(smoothstep(1.,.2,r), smoothstep(.3,.1,abs(r-.7)) + .15*step(r,.7), uRing); gl_FragColor = vec4(uTint, a*vA*uAir.w*(1.-uOD*.5)); }`},{reflect:!1,order:6}),u:n}}var Tv=`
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
  }`,Av=pd+`
  attribute vec4 iPos, iInfo; attribute vec3 iSize; varying vec3 vP, vS, vN; varying vec4 vI;
  void main(){ float sz = scroll(iPos.z), thin = iInfo.x > .5 && iInfo.x < 1.5 ? max(0., -sz)*.0034 : 0.;
    vec3 size = max(iSize, vec3(thin)); vI = iInfo; vI.z = min(1., (min(iSize.x, iSize.y) + .02)/max(min(size.x, size.y), .01)); // thin lights keep at least a pixel of width, dimmed to match
    vP = position; vS = size; vN = normal; float a = iPos.w, c = cos(a), s = sin(a);
    vec3 q = position*size; q.xy = mat2(c,s,-s,c)*q.xy;
    gl_Position = place(vec3(iPos.xy, 0.) + vec3(q.xy, q.z + sz)); }`;function Xo(s,t,e){let i=new He(bv,{iPos:4,iSize:3,iInfo:4},e.length,!1);e.forEach((n,r)=>{i.set("iPos",r,n[0],n[1],n[2],n[3]),i.set("iSize",r,n[4],n[5],n[6]),i.set("iInfo",r,n[7],n[8],0,0)}),i.n=e.length,i.commit(),de(s,i.geo,{uniforms:{uLoop:{value:t}},vs:Av,fs:Tv},{order:1})}var Rv={vs:pd+`attribute vec4 iPos, iInfo; attribute vec3 iSize, bary; varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vB = bary; vSeed = iInfo.y; vH = position.y; float t = iPos.w + uTime*iInfo.z, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
      vec3 q = position*iSize; q.xz = m*q.xz; float k = iInfo.w, ck = cos(k), sk = sin(k); q.xy = mat2(ck,sk,-sk,ck)*q.xy;
      vN = normal; vN.xz = m*vN.xz; gl_Position = place(vec3(iPos.x, iPos.y + sin(uTime*.7 + iInfo.y*30.)*.6, scroll(iPos.z)) + q); }`,fs:`varying vec3 vB, vN; varying float vSeed, vH;
    void main(){ vec3 tint = vSeed < .4 ? uA : (vSeed < .75 ? uB : uC); vec3 w = fwidth(vB); vec3 l = smoothstep(vec3(0.), w*1.6 + .012, vB);
      float e = mix(.3, 1. - min(l.x, min(l.y, l.z)), near(40., 130.)); float li = .5 + .5*dot(normalize(vN), normalize(vec3(.5,.7,.6)));
      vec3 c = tint*(.05 + .42*li*li*li) + uC*.07*(1.-li) + mix(tint,vec3(1.),.35)*e*1.2 + tint*smoothstep(.5,0.,abs(vH))*.12*(1.+uBeat*.3);
      c = mix(vec3(dot(c, vec3(.3,.5,.2))), c, .65)*.45; gl_FragColor = vec4(fog(c, 255.), 1.); }`},ud={meridian(s){let t=new ce(11),e=640,i=[];for(let n=0;n<210;n++){let r=n%2?1:-1,a=t.weighted([[0,3],[1,3],[2,2]]),o=t.range(6,13),l=t.range(8,20),c=[t.range(8,26),t.range(22,58),t.range(50,125)][a],h=r*([t.range(17,24),t.range(34,52),t.range(66,120)][a]+o/2),u=n/210*e+t.range(-6,6),d=t.next();i.push([h,c/2,u,0,o,c,l,0,d]),a&&t.chance(.35)&&i.push([h,c+3.5,u,0,.35,7,.35,1,d]),a<2&&t.chance(.4)&&i.push([h-r*(o/2+.5),c*t.range(.4,.75),u,0,.7,c*.3,2.6,2,t.next()])}for(let n=0;n<e;n+=160)for(let[r,a,o,l,c]of[[-10.5,5.5,.16,.45,12],[10.5,5.5,-.16,.45,12],[0,11.6,0,18.4,.45],[0,12.6,0,13,.16]])i.push([r,a,n,o,l,c,.5,1,n%320?.1:.6]);for(let n=0;n<e;n+=16)for(let r of[-1,1])i.push([r*8.2,.9,n,0,.12,1.8,.12,1,n%64?.1:.6]);Xo(s,e,i)},hexcore(s){let t=new ce(23),e=480,i=[],n=15;for(let r=0;r<e;r+=24){let a=r%96===0;for(let o=0;o<6;o++){let l=o*Math.PI/3+Math.PI/2,c=Math.cos(l)*n,h=5.5+Math.sin(l)*n;if(i.push([c,h,r,l+Math.PI/2,n*1.16,a?.34:.16,a?.6:.2,1,a?.6:.1]),o!==3){for(let u=-1;u<=1;u++)if(t.chance(.8)){let d=l+Math.PI/2;i.push([c*1.1+Math.cos(d)*u*5.6,h+Math.sin(l)*1.5+Math.sin(d)*u*5.6,r+12,d,5.2,t.range(.5,2),21,3,t.next()])}}}}for(let r=0;r<e;r+=12)for(let a of[-1,1])i.push([a*8.4,.35,r,0,.3,.7,5,1,r%48?.9:.6]);Xo(s,e,i)},prism(s){let t=new ce(31),e=600,i=190,n=new He(Un(new Ki(1)),{iPos:4,iSize:3,iInfo:4},i,!1);for(let a=0;a<i;a++){let o=a%2?1:-1,l=t.chance(.3),c=l?t.range(4,10):t.range(.7,2.6),h=c*t.range(1.8,4.2),u=!l&&t.chance(.35);n.set("iPos",a,o*(l?t.range(26,95):t.range(11,40)),u?t.range(9,30):h*t.range(.25,.8),a/i*e,t.next()*6),n.set("iSize",a,c,h,c),n.set("iInfo",a,0,t.next(),u?t.range(-.8,.8):0,t.range(-.35,.35))}n.n=i,n.commit(),de(s,n.geo,{uniforms:{uLoop:{value:e}},...Rv},{order:1});let r=[];for(let a=0;a<e;a+=150)for(let o of[-1,1])r.push([o*6.3,8.2,a,o*.65,.3,19,.3,1,.1],[o*4.6,14,a+3,o*.65,.14,12,.14,1,.6]);for(let a=0;a<e;a+=15)for(let o of[-1,1])r.push([o*7.6,.5,a,.78,.42,.42,.42,1,.9]);Xo(s,e,r)},blackline(s){let t=new ce(47),e=600,i=[];for(let n=0;n<150;n++){let r=n%2?1:-1,a=t.range(10,80),o=t.range(1.2,3);i.push([r*t.range(13,80),a/2-2,n/150*e,t.chance(.2)?r*.3:0,o,a,t.range(8,26),3,t.chance(.07)?.6:.1])}for(let n=0;n<e;n+=50){let r=n%200===0,a=r?12:10,o=r?.6:.1;i.push([-a,7,n,0,.14,14,.14,1,o],[a,7,n,0,.14,14,.14,1,o],[0,14,n,0,a*2,.14,.14,1,o])}Xo(s,e,i)},...hd},Yo=class{constructor(t){this.scene=t,this.sky=Mv(t),this.floor=Sv(t),this.streaks=wv(t,160),this.air=Ev(t,420),this.groups={},this.id=null,this.target=$o("meridian"),this.curveT=0;for(let e in ud){let i=this.groups[e]=new cn;ud[e](i),i.visible=!1,t.add(i)}}set(t){if(this.id===t)return;this.id&&(this.groups[this.id].visible=!1),this.id=t,this.groups[t].visible=!0,this.target=$o(t);let e=kc[t],i=e.air;this.sky.value=e.sky,this.floor.u.uStyle.value=e.sky,e.sun&&(Jt.uSun.value.set(...e.sun[0]).normalize(),Jt.uSunC.value.setRGB(...e.sun[1]),Jt.uAmb.value.setRGB(...e.sun[2])),this.air.mesh.visible=!!i,i&&(this.air.u.uTint.value.setRGB(...i.color),this.air.u.uAir.value.set(i.size,i.fall,i.drift,i.alpha),this.air.u.uRing.value=i.ring||0),this.snap()}snap(){for(let[t,e]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]])Jt[t].value.copy(this.target[e])}update(t,{od:e,odPal:i,speed:n,playerX:r,curve:a}){for(let[c,h]of[["uA","a"],["uB","b"],["uC","c"],["uFog","fog"]]){let u=Jt[c].value,d=this.target[h],f=1-Math.exp(-t*(e>.5?9:2.5));i&&e>.02?(dd.copy(d).lerp(i[h],Math.min(1,e*1.1)),u.lerp(dd,f)):u.lerp(d,f)}this.curveT+=t*.12*a;let o=Jt.uCurve.value,l=this.curveT;o.x=Ve(o.x,(Math.sin(l*2.1)+Math.sin(l*1.27+1))*22e-5*a,2,t),o.y=Ve(o.y,(-16e-5+Math.sin(l*1.7)*13e-5)*a,2,t),this.floor.u.uPlayer.value=r,this.streaks.len.value=2+n*9+e*12,this.streaks.amt.value=Math.max(0,n*.8-.15)+e*.7}},dd=new Ct;var Cv=2.72,Iv=5.6,Pv=5.3,Lv=2.85,zc=330,Hc=(s="")=>`varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow, uX;
  void main(){ vU = position.xy; vec3 w = vec3(uX, ${Pv.toFixed(2)}, uZ) + (position*vec3(${Cv}, ${Iv}, 1.)${s})*uGrow; vW = w; gl_Position = place(w); }`,Ko=class{constructor(t){let e=()=>({value:new Ct});this.sides=[-1,1].map(n=>{let r={uZ:{value:0},uGrow:{value:0},uOn:{value:0},uX:{value:n*Lv},uK:{value:0},uPA:e(),uPB:e(),uPC:e(),uPF:e(),uTint:e()},a=de(t,new fr(1,48),{uniforms:r,depthWrite:!1,vs:Hc(),fs:`varying vec2 vU; varying vec3 vW; uniform float uK, uOn; uniform vec3 uPA, uPB, uPC, uPF, uTint; ${Wo}
          void main(){ float r = length(vU); vec3 d = normalize(vec3(vU.x*.55, vU.y*.42 + .22, -1.)); d.xy += vU*.04*sin(r*9. - uTime*2.)*smoothstep(.35,1.,r);
            vec3 c = sky(normalize(d), uK, uPA, uPB, uPC, uPF)*1.2 + uTint*(pow(r,5.)*.6 + .04);
            gl_FragColor = vec4(c*(.72 + .28*uOn), 1.); }`},{reflect:!1,order:1.5}),o=de(t,new Zi(1,.07,8,72),{uniforms:r,vs:Hc(),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float a = atan(vU.y, vU.x), s = smoothstep(.1,.2,abs(fract(a*1.9099 + uTime*.35) - .5)); gl_FragColor = vec4(mix(uTint, vec3(1.), .35)*(.7 + s*.6 + uOn*.7), 1.); }`}),l=de(t,new ze(2,2),{uniforms:r,...Ii,vs:Hc(" + vec3(position.xy*vec2(1.7, 2.2), 0.)"),fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint; uniform float uOn;
          void main(){ float r = length(vU*vec2(1.62,1.54)), a = exp(-abs(r-1.)*5.)*step(1.,r)*smoothstep(1.55,1.1,r); gl_FragColor = vec4(uTint*a*(.22+.3*uOn)*arrive(), 1.); }`},{reflect:!1,order:5});return{u:r,meshes:[a,o,l]}});let i=this.frame={uZ:{value:0},uGrow:{value:0},uX:{value:0},uTint:e(),uTint2:e()};this.sides.push({u:null,meshes:[de(t,new Zi(1,.035,6,96),{uniforms:i,vs:"varying vec2 vU; varying vec3 vW; uniform float uZ, uGrow; void main(){ vU = position.xy; vec3 w = vec3(0., 5., uZ) + position*vec3(9.6, 10.4, 12.)*uGrow; vW = w; gl_Position = place(w); }",fs:`varying vec2 vU; varying vec3 vW; uniform vec3 uTint, uTint2;
        void main(){ gl_FragColor = vec4(mix(uFog, mix(mix(uTint, uTint2, smoothstep(-.35,.35,vU.x)), vec3(1.), .12)*.95, arrive()), 1.); }`},{reflect:!1})]}),this.show(!1)}show(t){for(let e of this.sides)for(let i of e.meshes)i.visible=t,i.userData.mirror&&(i.userData.mirror.visible=t&&this.reflect!==!1)}update(t,e,i,n){let r=t?t.s-e:1e9,a=r>-2&&r<zc;if(this.show(a),!a)return;let o=this.frame;o.uZ.value=-r,o.uGrow.value=Math.min(1,(zc-r)/60),o.uTint.value.set(i(t.worlds[0]).tint),o.uTint2.value.set(i(t.worlds[1]).tint),this.sides.forEach(({u:l},c)=>{if(!l)return;let h=i(t.worlds[c]);l.uZ.value=-r,l.uGrow.value=Math.min(1,(zc-r)/60),l.uK.value=h.sky,l.uTint.value.set(h.tint),l.uOn.value+=((n===c?1:0)-l.uOn.value)*.18,l.uPA.value.copy(h.a),l.uPB.value.copy(h.b),l.uPC.value.copy(h.c),l.uPF.value.copy(h.fog)})}};var Zo=`
  const vec3 HOT = vec3(1.,.05,.30), JUMPC = vec3(.02,.80,1.), SLIDEC = vec3(.50,.16,1.);
  vec3 charged(vec3 c){ return mix(c, vec3(1.,.96,1.)*max(c.r,max(c.g,c.b)), uOD*.4); } // brittle and white-hot in OVERDRIVE
`,md=`
  attribute vec4 iPos; attribute vec4 iSize; varying vec3 vP, vS, vN; varying float vKind;
  void main(){ vP = position; vS = iSize.xyz; vN = normal; vKind = iSize.w;
    gl_Position = place(iPos.xyz + vec3(0., iSize.y*.5, -iSize.z*.5) + position*iSize.xyz); }`,Vc={orb:()=>new In(.36,1),shard:()=>new Ki(.42).scale(.72,1.25,.72),cube:()=>new pi(.5,.5,.5).rotateX(.615).rotateZ(Math.PI/4),halo:()=>new Zi(.34,.085,4,6),delta:()=>new pr(.5),star:()=>{let s=new In(.2,0).attributes.position,t=[];for(let i=0;i<s.count;i+=3){let n=[0,1,2].map(a=>new O().fromBufferAttribute(s,i+a)),r=n[0].clone().add(n[1]).add(n[2]).normalize().multiplyScalar(.52);for(let a=0;a<3;a++)t.push(...n[a],...n[(a+1)%3],...r)}let e=new be;return e.setAttribute("position",new Kt(t,3)),e}},Jo=class{constructor(t){let e=new pi(1,1,1),i={iPos:4,iSize:4};this.solid=new He(e,i,120),de(t,this.solid.geo,{vs:md,fs:Zo+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`}),this.field=new He(e,i,120),de(t,this.field.geo,{transparent:!0,depthWrite:!1,side:ue,vs:md,fs:Zo+`varying vec3 vP, vS, vN; varying float vKind;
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
        }`},{order:4}),this.mover=new He(Un(new Ki(1)),{iPos:4},24),de(t,this.mover.geo,{vs:`attribute vec4 iPos; attribute vec3 bary; varying vec3 vB, vN;
        void main(){ vB = bary; float t = uTime*3.4 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*vec3(1.18,1.36,1.18); q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:Zo+`varying vec3 vB, vN;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.8+.035, vB); float nr = near(50., 150.), e = mix(.3, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 n = mix(vec3(0.,0.,1.), normalize(vN), nr); float core = smoothstep(.25,.0,length(vB-.3333));
          vec3 c = HOT*.35 + HOT*(.5+.5*n.y)*(.5+.5*n.y)*.28 + mix(HOT,vec3(1.),.25)*e*2.2 + HOT*core*(1.+uBeat*.3)*1.4*nr + HOT*(1.-nr)*.25;
          gl_FragColor = vec4(mix(uFog, fog(charged(c), 420.), arrive()), 1.); }`}),this.mark=new He(new ze(1,1).rotateX(-Math.PI/2),i,240),de(t,this.mark.geo,{...Ii,vs:`attribute vec4 iPos, iSize; varying vec2 vP, vS; varying vec2 vK;
        void main(){ vP = position.xz*iSize.xz; vS = iSize.xz*.5; vK = vec2(iSize.w, iPos.w); gl_Position = place(vec3(iPos.x,.03,iPos.z) + position*vec3(iSize.x,1.,iSize.z)); }`,fs:Zo+`varying vec2 vP, vS; varying vec2 vK;
        void main(){ vec3 c = vK.x < .5 ? HOT : (vK.x < 1.5 ? JUMPC : (vK.x < 2.5 ? SLIDEC : HOT)); float a;
          if(vK.x > 5.5){ vec2 q = vP/vS; float ch = step(.5, fract(-vP.y*.5 - abs(vP.x)*.55 + uTime*3.)), e = max(abs(q.x), abs(q.y));
            c = mix(vec3(1.,.78,.15), vec3(.4,1.,.5), .5+.5*sin(uTime*6.)); a = (ch*.9 + smoothstep(.8,.98,e)*1.6)*step(e,1.)*vK.y;
            gl_FragColor = vec4(c*a*exp(-vDepth*vDepth/62500.), 1.); return; }
          if(vK.x < 3.){ vec2 q = vP/vS; a = pow(max(0.,1.-dot(q,q)),2.)*.65; }
          else { vec2 e = vS - abs(vP); float ed = min(e.x,e.y); float st = mix(.5, step(.5,fract((vP.x+vP.y*.35)*.8 - uTime*1.2)), near(30., 90.));
            a = (smoothstep(.12,.04,ed)*1.6 + st*.45*smoothstep(0.,.1,ed))*(.85+.15*sin(uTime*7.))*vK.y; }
          gl_FragColor = vec4(charged(c)*a*exp(-vDepth*vDepth/62500.), 1.); }`},{reflect:!1,order:3}),this.core=new He(Un(Vc.orb()),{iPos:4,iLook:4},260),this.coreMesh=de(t,this.core.geo,this.coreSpec={vs:`attribute vec4 iPos, iLook; attribute vec3 bary; varying vec3 vB, vN; varying vec4 vL;
        void main(){ vB = bary; vL = iLook; float t = uTime*2.6 + iPos.w, c = cos(t), s = sin(t); mat2 m = mat2(c,s,-s,c);
          vec3 q = position*iLook.x; q.xz = m*q.xz; vN = normal; vN.xz = m*vN.xz; gl_Position = place(iPos.xyz + q); }`,fs:`varying vec3 vB, vN; varying vec4 vL;
        void main(){ vec3 w = fwidth(vB), l = smoothstep(vec3(0.), w*1.6+.03, vB); float nr = near(35., 110.), e = mix(.35, 1.-min(l.x,min(l.y,l.z)), nr);
          vec3 tint = mix(vec3(.06,.72,1.), vec3(1.,.14,.62), vL.y); tint = mix(tint, vec3(1.,.97,1.), uOD*.6);
          float f = mix(.75, .5+.5*normalize(vN).z, nr); vec3 c = tint*(.12 + f*f*.6) + mix(tint,vec3(1.),.25)*e*.6 + vec3(.12)*pow(max(f,0.),6.)*nr;
          gl_FragColor = vec4(fog(c*mix(.55, 1., near(60., 200.)), 290.), 1.); }`}),this.halo=new He(new ze(1,1),{iPos:4,iLook:4},260),de(t,this.halo.geo,{...Ii,side:ue,vs:`attribute vec4 iPos, iLook; varying vec2 vU; varying vec4 vL;
        void main(){ vU = uv*2.-1.; vL = iLook; gl_Position = place(iPos.xyz + vec3(position.xy*iLook.x*(2.1+uBeat*.2), .0)); }`,fs:`varying vec2 vU; varying vec4 vL;
        void main(){ float r = length(vU); float a = exp(-r*r*5.)*.20*near(60., 200.);
          if(vL.y > .5){ float an = atan(vU.y,vU.x)+uTime*1.5; a += smoothstep(.07,.0,abs(r-.72))*step(.3,fract(an*.955))*1.1; }
          vec3 tint = mix(vec3(.1,.75,1.), vec3(1.,.2,.8), vL.y); gl_FragColor = vec4(tint*a*smoothstep(1.,.8,r)*exp(-vDepth*vDepth/62500.)*(1.+uOD*.5), 1.); }`},{order:5}),this.y={y0:0,y1:0,k:1}}setOrb(t){let e=Un((Vc[t]||Vc.orb)());for(let i in this.core.geo.attributes)this.core.a[i]||this.core.geo.deleteAttribute(i);for(let i in e.attributes)this.core.geo.setAttribute(i,e.attributes[i]);this.core.geo.setDrawRange(0,e.attributes.position.count)}update(t,e){let{solid:i,field:n,mover:r,mark:a,core:o,halo:l}=this,c=this.y;for(let u of[i,n,r,a,o,l])u.reset();let h=(u,d,f,g,_,p,m,b,w)=>{let M=u.next();M>=0&&(u.set("iPos",M,d,f,g,_),u.set("iSize",M,p,m,b,w))};for(let u of t.gen.obstacles){if(u.dead)continue;let d=u.s-t.dist;if(d>335)break;let f=-d,g=qr(u,d);Xr(u,d,c);let _=u.hw*2,p=c.y1-c.y0;if(u.type==="low"||u.type==="high")h(n,g,c.y0,f,0,_,p,u.len,u.type==="low"?3:4),h(a,g,0,f-u.len/2,1,_*1.1,1,5,u.type==="low"?1:2);else if(u.type==="mover"){let m=r.next();m>=0&&r.set("iPos",m,g,1.42,f-u.len/2,u.id),h(a,g,0,f-u.len/2,1,4.4,1,5,0)}else u.type==="pit"?(h(i,g,0,f,0,_,.05,u.len,6),h(n,g,0,f,0,_,.42,.12,3),h(n,g,0,f-u.len+.12,0,_,.7,.12,3),h(a,g,0,f-u.len/2,1,_*1.1,1,5,1)):(p>.02&&h(i,g,c.y0,f,0,_,p,u.len,u.type==="popup"||u.type==="drop"?1:u.type==="wall"||u.type==="crusher"?2:0),p>.4&&h(a,g,0,f-u.len/2,1,4.2,1,u.len+4.5,0));if(u.type==="mover"||u.type==="popup"||u.type==="crusher"||u.type==="drop"){let m=Math.min(9,t.speed*.14);h(a,u.x,0,f-u.len/2,Math.min(1,Math.max(0,(u.settle1*1.5-d)/(u.settle1*.4))),2,1,m,5)}}for(let u of t.gen.pads){let d=u.s-t.dist;if(d>300)break;d>-4&&h(a,u.x,0,-d+1.6,u.got?.25:1,2.4,1,3.2,6)}for(let u of t.gen.orbs){if(u.got)continue;let d=u.s-t.dist;if(d>300)break;let f=o.next();if(f<0)break;l.next();let g=(u.prism?1.9:1)*Math.min(1,(300-d)/40),_=u.prism?Math.sin(e*3+u.id)*.12:0;o.set("iPos",f,u.px,u.py+_,-d,u.id*.35),o.set("iLook",f,g,u.prism?1:0,0,0),l.set("iPos",f,u.px,u.py+_,-d,0),l.set("iLook",f,g,u.prism?1:0,0,0)}for(let u of[i,n,r,a,o,l])u.commit()}};function Gc(s,t=0,e=t){let i=[],n=[],r=([l,c,h,u,d,f=0])=>[[f,h,l],[f+c*.62,u+(h-u)*.62,l],[f+c,u,l],[f+c*.5,d,l],[f-c*.5,d,l],[f-c,u,l],[f-c*.62,u+(h-u)*.62,l]],a=(l,c,h,u)=>{i.push(...l,...c,...h),n.push(u,u,u)};for(let l=0;l<s.length-1;l++){let c=r(s[l]),h=r(s[l+1]);for(let u=0;u<7;u++){let d=(u+1)%7;a(c[u],h[u],h[d],t),a(c[u],h[d],c[d],t)}}let o=r(s[s.length-1]);for(let l=1;l<6;l++)a(o[0],o[l],o[l+1],e);return{pos:i,glow:n}}function jo(s,t,e=0){let i=[],n=[],r=s.map(l=>[l[0],l[1]+t,l[2]]),a=s.map(l=>[l[0],l[1]-t,l[2]]),o=(l,c,h)=>{i.push(...l,...c,...h),n.push(e,e,e)};for(let l=1;l<s.length-1;l++)o(r[0],r[l],r[l+1]),o(a[0],a[l+1],a[l]);for(let l=0;l<s.length;l++){let c=(l+1)%s.length;o(r[l],a[l],a[c]),o(r[l],a[c],r[c])}return{pos:i,glow:n}}function Dv(){let s=[Gc([[-1.95,.02,.2,.18,.16],[-1.2,.17,.34,.22,.12],[-.3,.3,.5,.28,.08],[.6,.32,.48,.28,.1],[1.05,.2,.38,.28,.16]],0,1),Gc([[-.95,.02,.38,.36,.34],[-.45,.13,.57,.46,.4],[.15,.13,.6,.48,.4],[.7,.03,.5,.46,.4]],.55)];for(let e of[-1,1])s.push(jo([[e*.26,.27,-.75],[e*.95,.2,.45],[e*1.02,.2,.95],[e*.3,.27,.8]],.025),jo([[e*.93,.2,.2],[e*1.06,.2,.5],[e*1.08,.2,1.25],[e*.98,.2,1.1]],.05,1),jo([[e*.17,.27,-1.35],[e*.4,.23,-.95],[e*.2,.27,-.85]],.02,1),Gc([[-.25,.04,.34,.28,.22,e*.5],[.15,.15,.42,.28,.14,e*.5],[.95,.15,.4,.28,.16,e*.5],[1.15,.11,.36,.28,.2,e*.5]],0,1),(()=>{let i=jo([[0,0,.35],[0,0,1.1],[.46,0,1.3],[.46,0,1.02]],.018);for(let n=0;n<i.pos.length;n+=3){let[r,a]=[i.pos[n],i.pos[n+1]];i.pos[n]=e*(.46+r*.45+a),i.pos[n+1]=.38+r*.9}return i})());let t=new be;return t.setAttribute("position",new Kt(s.flatMap(e=>e.pos),3)),t.setAttribute("glow",new Kt(s.flatMap(e=>e.glow),1)),Un(t)}var gd={ion:{style:0,off:[-.5,.5],width:.16,len:1},helix:{style:1,off:[0,0],width:.13,len:1.2,helix:.62},ribbon:{style:2,off:[0],width:1,len:1.1},spectrum:{style:3,off:[-.95,-.32,.32,.95],width:.13,len:1.25},pulse:{style:4,off:[-1,1],width:.3,len:1.1},comet:{style:5,off:[-.5,0,.5],width:.42,len:1.5},prismatic:{style:6,off:[0],width:.85,len:1.4}},tn=44,Qo=class{constructor(t){this.group={x:0,y:0,roll:0,pitch:0,yaw:0,squash:1},this.m={value:new ve},this.heat={value:0},this.vis={value:1},this.shield={value:0};let e="uniform mat4 uM; vec3 ship(vec3 p){ return (uM*vec4(p,1.)).xyz; }";this.meshes=[];let i=de(t,Dv(),{uniforms:{uM:this.m,uHeat:this.heat,uVis:this.vis,uShield:this.shield},side:ue,vs:e+`attribute vec3 bary; attribute float glow; varying vec3 vB, vN, vW, vL; varying float vG;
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
          gl_FragColor = vec4(uMirror < 0. ? c*.42 : c, 1.); }`},{order:3}),n=[],r=[];for(let[f,g]of[[-.5,.17],[.5,.17],[0,.2]])for(let _ of[0,1]){let p=_?[[f-g,.28],[f+g,.28]]:[[f,.28-g],[f,.28+g]],m=1.08,b=[[...p[0],m,0,0],[...p[1],m,1,0],[...p[1],m+1,1,1],[...p[0],m+1,0,1]];for(let w of[0,1,2,0,2,3])n.push(b[w][0],b[w][1],b[w][2]),r.push(b[w][3],b[w][4])}let a=new be;a.setAttribute("position",new Kt(n,3)),a.setAttribute("uv",new Kt(r,2)),this.flame={value:1};let o=de(t,a,{uniforms:{uM:this.m,uLen:this.flame,uVis:this.vis},...Ii,side:ue,vs:e+"uniform float uLen; varying vec2 vU; void main(){ vU = uv; vec3 p = position; p.z = 1.08 + (p.z-1.08)*uLen; gl_Position = place(ship(p)); }",fs:`varying vec2 vU; uniform float uVis; void main(){ if(uVis < .5) discard; float r = abs(vU.x-.5)*2., t = vU.y;
        float n = noise(vec2(vU.x*4., t*5. - uTime*26.)); float a = smoothstep(1.-t*.75,0.,r)*pow(max(0.,1.-t),1.4)*(.65+.7*n);
        gl_FragColor = vec4(mix(uA, vec3(1.), smoothstep(.55,1.2,a)*.7 + uOD*.3)*a*(.6+uOD*.7), 1.); }`},{order:6});this.meshes.push(i,o),this.hist=[],this.trailMeshes=[];let l=4,c=this.tg=new be,h=l*(tn+1)*2,u=[];c.setAttribute("position",new je(new Float32Array(h*3),3).setUsage(Er));let d=new Float32Array(h*3);for(let f=0;f<l;f++)for(let g=0;g<=tn;g++)for(let _=0;_<2;_++){let p=(f*(tn+1)+g)*2+_;d.set([_*2-1,g/tn,f],p*3),g<tn&&!_&&u.push(p,p+1,p+2,p+1,p+3,p+2)}c.setAttribute("tuv",new je(d,3)),c.setIndex(u),this.tStyle={value:0},this.trail=de(t,c,{uniforms:{uStyle:this.tStyle,uVis:this.vis},...Ii,side:ue,vs:"attribute vec3 tuv; varying vec3 vT; void main(){ vT = tuv; gl_Position = place(position); }",fs:`varying vec3 vT; uniform float uStyle, uVis;
        void main(){ if(uVis < .5) discard; float r = abs(vT.x), t = vT.y, a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t); vec3 c = uA;
          if(uStyle < .5) a *= exp(-r*r*3.);
          else if(uStyle < 1.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : uB; }
          else if(uStyle < 2.5){ a *= .16 + smoothstep(.12,.0,abs(r-.93))*.9 + .3*step(.7,fract(t*16.-uTime*5.)); c = mix(uA,uB,t); }
          else if(uStyle < 3.5){ a *= exp(-r*r*3.); c = vT.z < .5 ? uA : (vT.z < 1.5 ? uC*1.3 : (vT.z < 2.5 ? uB : vec3(.9,.95,1.))); }
          else if(uStyle < 4.5){ a *= step(.42,fract(t*9. - uTime*3.5 + r*.22))*smoothstep(1.,.75,r)*1.1; c = mix(uB,vec3(1.),.15); }
          else { a *= exp(-r*r*4.)*(.35+.9*noise(vec2(vT.x*3.+vT.z*7., t*13.-uTime*16.))); c = mix(vec3(1.),uA,smoothstep(0.,.35,t)); c = mix(c,uB,smoothstep(.3,1.,t)); }
          if(uStyle > 5.5){ a = pow(max(0.,1.-t),1.5)*smoothstep(0.,.04,t)*(.5+.5*smoothstep(1.,.7,r)); c = .55+.45*cos(6.283*(vT.x*.42+t*.8-uTime*.5+vec3(0.,.67,.33))); }
          c = mix(c, vec3(1.), uOD*.35); gl_FragColor = vec4(c*a*(.30+uOD*.45), 1.); }`},{order:5}),this.setTrail("ion")}setTrail(t){this.t=gd[t]||gd.ion,this.tStyle.value=this.t.style,this.tg.setDrawRange(0,this.t.off.length*tn*6)}reset(){this.hist.length=0}update(t,e,{time:i,visible:n,hover:r=1}){let a=e.p,o=this.group,l=a.slide>0;o.x=a.x,o.y=Ve(o.y,a.y+(l?.02:.3+Math.sin(i*5)*.035*r),a.ground?22:60,t),o.roll=Ve(o.roll,Math.max(-.95,Math.min(.95,-a.vx*.032)),16,t),o.yaw=Ve(o.yaw,Math.max(-.4,Math.min(.4,-a.vx*.012)),14,t),o.pitch=Ve(o.pitch,a.ground?l?-.05:0:Math.max(-.4,Math.min(.45,a.vy*.026)),14,t),o.squash=Ve(o.squash,l?.6:1,24,t),this.m.value.compose(Nv.set(o.x,o.y,0),Uv.setFromEuler(Ov.set(o.pitch,o.yaw,o.roll)),Fv.set(l?1.2:1.12,o.squash*1.12,1.08));let c=e.invuln>0&&e.alive&&Math.sin(i*48)<-.2&&!e.mode.zen;for(this.vis.value=n&&!c?1:0,this.heat.value=Ve(this.heat.value,e.invuln>0?1:0,8,t),this.shield.value=Ve(this.shield.value,e.grace>0?1.2*(.5+.5*Math.sin(i*30)):e.shield?.12:0,12,t),this.flame.value=.8+Jt.uSpeed.value*1.3+e.odBlend*1.8+Math.sin(i*70)*.08,this.trail.visible=n,this.trail.userData.mirror.visible=n,this.hist.unshift({t:i,x:o.x,y:o.y+.28,r:o.roll});this.hist.length>2&&this.hist[this.hist.length-2].t<i-1.1;)this.hist.pop();let h=this.tg.attributes.position,u=h.array,d=this.t,f=.5*d.len,g=17+e.odBlend*6,_=0,p=0;for(let m=0;m<=tn;m++){let b=m/tn*f,w=i-b;for(;_<this.hist.length-2&&this.hist[_+1].t>w;)_++;let M=this.hist[_],A=this.hist[_+1]||M,E=M.t>A.t?Math.min(1,Math.max(0,(M.t-w)/(M.t-A.t))):0,v=M.x+(A.x-M.x)*E,S=M.y+(A.y-M.y)*E,L=M.r+(A.r-M.r)*E,R=1.15+b*g,D=Math.cos(L),N=Math.sin(L);for(let V=0;V<d.off.length;V++){p=(V*(tn+1)+m)*6;let C=d.off[V],W=0,$=d.width*(d.style===2?1-m/tn*.5:1);if(d.helix){let q=w*17+V*Math.PI;C=Math.cos(q)*d.helix,W=Math.sin(q)*d.helix*.5}u[p]=v+(C-$)*D-W*N,u[p+1]=Math.max(.06,S+(C-$)*N+W*D),u[p+2]=R,u[p+3]=v+(C+$)*D-W*N,u[p+4]=Math.max(.06,S+(C+$)*N+W*D),u[p+5]=R}}h.needsUpdate=!0}},Nv=new O,Uv=new Ai,Ov=new Yi,Fv=new O;var qs=3e3,ye={spark:0,shard:1,ring:2,pixel:3,glow:4},tl=class{constructor(t){this.inst=new He(new ze(1,1),{p0:4,p1:4,p2:4,p3:4},qs),this.inst.n=qs,this.inst.commit(),this.head=0,this.lo=qs,this.hi=-1,this.density=1,de(t,this.inst.geo,{...Ii,side:ue,vs:`attribute vec4 p0, p1, p2, p3; varying vec2 vU; varying vec4 vC; varying float vSh, vT;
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
          gl_FragColor = vec4(vC.rgb*vC.a*a*(uMirror < 0. ? .4 : 1.), 1.); }`},{order:7})}emit(t,e,i,n,r,a,o,l,c,h,u=0,d=.25,f=0){let g=this.head,_=this.inst;this.head=(g+1)%qs,_.set("p0",g,t,e,i,Jt.uTime.value),_.set("p1",g,n,r,a,o),_.set("p2",g,l.r*c,l.g*c,l.b*c,h),_.set("p3",g,d,Jt.uDist.value,f,u),this.lo=Math.min(this.lo,g),this.hi=Math.max(this.hi,g)}burst(t,e){t=Math.round(t*this.density);let{x:i,y:n,z:r=0,w:a=0,h:o=0,d:l=0,speed:c=8,up:h=0,back:u=0,life:d=.6,colors:f,gain:g=1.6,size:_=.4,shape:p=0,scroll:m=.25,gravity:b=0}=e;for(let w=0;w<t;w++){let M=Math.random()*6.283,A=Math.acos(Math.random()*2-1),E=c*(.35+Math.random()*.9);this.emit(i+(Math.random()-.5)*a,n+(Math.random()-.5)*o,r-Math.random()*l,Math.sin(A)*Math.cos(M)*E,Math.cos(A)*E+h,Math.sin(A)*Math.sin(M)*E+u,d*(.5+Math.random()*.8),f[Math.random()*f.length|0],g*(.6+Math.random()*.7),_*(.5+Math.random()),p,m,b)}}flush(){if(!(this.hi<0)){for(let t in this.inst.a){let e=this.inst.a[t];e.clearUpdateRanges(),e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0}this.lo=qs,this.hi=-1}}clear(){this.inst.a.p1.array.fill(0),this.lo=0,this.hi=qs-1}};var Lr={low:{name:"LOW",pr:.75,samples:1,msaa:0,reflect:!1,particles:.4},medium:{name:"MEDIUM",pr:1,samples:4,msaa:2,reflect:!0,particles:.75},high:{name:"HIGH",pr:1.5,samples:8,msaa:4,reflect:!0,particles:1},ultra:{name:"ULTRA",pr:2,samples:12,msaa:4,reflect:!0,particles:1.5}},ci=s=>new Ct(s),Pr=(s,t,e,i)=>({a:ci(s),b:ci(t),c:ci(e),fog:ci(i)}),vd={hyperlight:{style:0,pal:Pr("#8df2ff","#19c8ff","#3b6bff","#061233"),tint:ci("#2fd0ff")},singularity:{style:1,pal:Pr("#b98cff","#7a35ff","#ff4fd0","#10042c"),tint:ci("#8a3dff")},fracture:{style:2,pal:Pr("#ff6cc0","#ff2f9a","#b34dff","#1c0418"),tint:ci("#ff2f8a")},whiteout:{style:3,pal:Pr("#ffffff","#ffd2ec","#b9c0e0","#15161f"),tint:ci("#cfd6ff")},solar:{style:0,pal:Pr("#ffd58a","#ff9a2e","#ff5a2a","#2a0d02"),tint:ci("#ff9a3a")}},Bv={sparks:ye.spark,shards:ye.shard,rings:ye.ring,pixels:ye.pixel},Pi=ci("#2fe4ff"),li=ci("#ff2f8e"),On=ci("#9a5cff"),Qt=ci("#ffffff"),Wc={block:[li,li,Qt],popup:[li,Qt],wall:[li,On],mover:[li,Qt,On],low:[Pi,Qt],high:[On,Qt],pit:[Pi,Qt],crusher:[li,On,Qt],drop:[li,Qt]},el=class{constructor(t){this.r=new ko({canvas:t,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.r.outputColorSpace=Zn,this.scene=new Jn,this.cam=new ni(72,16/9,.1,1200),this.env=new Yo(this.scene),this.portals=new Ko(this.scene),this.ents=new Jo(this.scene),this.ship=new Qo(this.scene),this.parts=new tl(this.scene),this.post=new Go(this.r),this.fx={trauma:0,flash:0,flashC:Qt,shock:0,shockR:9,punch:0,hurt:0,kick:0,chroma:0},this.opt={blur:.25,shake:.5,flash:.6,bloom:.45,fov:66},this.camT=0,this.garage=0,this.offset=0,this.orbit=0,this.look=new O(0,1.2,-14),this.time=0,this.scale=1,this.dead=!1,this.fxShape=0,this.x=0,this.y=0,this.setOD("hyperlight")}setOD(t){this.odStyle=vd[t]||vd.hyperlight,this.post.u.uStyle.value=this.odStyle.style,this.post.u.uTint.value.copy(this.odStyle.tint)}equip(t){this.env.set(t.env),this.ship.setTrail(t.trail),this.ents.setOrb(t.orb),this.fxShape=Bv[t.fx]??0,this.setOD(t.od)}configure(t){let e=this.q=Lr[t.quality]||Lr.high;Object.assign(this.opt,{blur:t.blur,shake:t.shake,flash:t.flash,bloom:t.bloom,fov:t.fov}),this.post.configure({samples:t.blur>.01?e.samples:1,msaa:e.msaa,bloom:t.bloom>.01}),this.parts.density=e.particles,this.env.floor.u.uGloss.value=e.reflect?1:0,this.reflect=this.portals.reflect=e.reflect;for(let i of Oc)i.visible=e.reflect;this.resize()}resize(){let t=window.innerWidth||1280,e=window.innerHeight||720;this.r.setPixelRatio(1);let i=window.devicePixelRatio||1,n=this.q.pr,r=(n>1.5?Math.min(2,i*1.25):n>1?Math.min(i,n):n)*this.scale;this.r.setSize(t*r,e*r,!1),this.post.resize(t*r,e*r),this.cam.aspect=t/e,this.w=t,this.h=e}setScale(t){this.scale=t,this.resize()}shake(t){this.fx.trauma=Math.min(1,this.fx.trauma+t)}flash(t,e){this.fx.flashC=t,this.fx.flash=Math.max(this.fx.flash,e)}shock(t=1){this.fx.shock=t,this.fx.shockR=0}reset(){this.dead=!1,this.ship.reset(),this.parts.clear(),Object.assign(this.fx,{hurt:0,trauma:0,chroma:0}),this.env.floor.u.uPB.value=-1}on(t,e){let i=e.p,n=this.parts,r=i.y+.5,a=this.fx,o=this.fxShape;switch(t.type){case"orb":{let l=t.prism?[li,Qt,On]:[Pi,Qt];n.burst(t.prism?46:9,{x:t.o.px,y:t.o.py,z:-.6,speed:t.prism?11:6,back:-6,life:t.prism?.7:.4,colors:l,size:(t.prism?.45:.3)*(o===ye.ring?.7:1),gain:1.7,shape:o,scroll:.12}),n.emit(t.o.px,t.o.py,-.7,0,0,0,.26,l[0],1.1,t.prism?1.1:.5,ye.ring,.05),t.prism&&(this.flash(li,.1),a.punch+=.35,this.shake(.12));break}case"near":{let l=i.x+t.side*.95;n.burst(26,{x:l,y:t.side?.9:r+(t.o.type==="high"?.5:-.3),z:.2,h:t.side?1.6:.2,w:t.side?.1:1.6,speed:5,back:16,up:2,life:.5,colors:Wc[t.o.type],size:.42,gain:2.2,shape:ye.spark,scroll:.35,gravity:-9}),a.kick=-t.side*.6,a.punch+=.4,a.chroma=Math.max(a.chroma,.6),this.shake(.2),this.flash(Qt,.07);break}case"perfect":this.flash(Pi,.14),a.punch+=.5,n.burst(50,{x:i.x,y:r,speed:12,life:.7,colors:[Pi,Qt,On],size:.4,shape:o,scroll:.05}),n.emit(i.x,r,0,0,0,-8,.6,Qt,1,2.4,ye.ring,0);break;case"mult":t.up&&(a.punch+=.3,n.emit(i.x,r,0,0,0,-4,.45,On,1.3,1.6,ye.ring,0));break;case"ready":n.emit(i.x,r,0,0,0,0,.6,Pi,1.2,2,ye.ring,0),this.flash(Pi,.08);break;case"overdrive":this.flash(Qt,.75),this.shock(1.5),a.punch+=2.4,a.chroma=2.2,this.shake(.85),n.burst(170,{x:i.x,y:r,speed:26,life:.9,colors:[Qt,this.odStyle.pal.a,this.odStyle.pal.b],size:.6,gain:2.4,shape:o,scroll:.1});for(let l=0;l<4;l++)n.emit(i.x,r,-l*4,0,0,-20-l*14,.8,l%2?Qt:this.odStyle.pal.a,1.3,3+l,ye.ring,0);break;case"odend":this.shock(.6),a.punch-=1.2,a.chroma=.8;break;case"smash":{let l=t.o,c=Math.min(l.hw*2,6);n.burst(34,{x:t.x,y:(l.y0+Math.min(l.y1,3))/2,z:-1,w:c,h:Math.min(3,l.y1-l.y0),speed:13,back:-18,up:4,life:.85,colors:Wc[l.type],size:.75,gain:1.7,shape:ye.shard,scroll:.45,gravity:-20}),n.burst(16,{x:i.x,y:r,z:-1.4,speed:20,back:6,life:.4,colors:[Qt,this.odStyle.pal.a],size:.5,gain:2.4,scroll:.3}),n.emit(i.x,r,-1.5,0,0,0,.35,Qt,1.3,1.9,ye.ring,.1),this.shake(.3),a.chroma=Math.max(a.chroma,.9),this.flash(Qt,.09),a.punch+=.25;break}case"hit":case"ghost":{let l=t.type==="ghost",c=t.o;n.burst(l?20:60,{x:t.x,y:1.2,z:-.8,w:Math.min(4,c.hw*2),h:1.8,speed:l?5:15,back:l?0:-8,up:2,life:.8,colors:Wc[c.type],size:l?.4:.6,gain:l?1:2,shape:ye.shard,scroll:.3,gravity:l?0:-16}),l||(this.shake(.8),a.hurt=1,a.chroma=2.4,this.flash(li,.35),a.punch-=1.4,this.shock(.8));break}case"scrape":n.burst(18,{x:t.x,y:.7,z:-.4,h:.5,speed:4,back:18,up:3,life:.4,colors:[li,Qt],size:.35,gain:2.2,scroll:.3,gravity:-14}),this.shake(.15);break;case"death":this.dead=!0,this.shake(1),a.hurt=1,a.chroma=3,this.flash(Qt,.8),this.shock(1.8),a.punch-=2,n.burst(150,{x:i.x,y:r,speed:17,back:-4,up:3,life:1.6,colors:[Qt,Pi,li],size:.75,gain:2,shape:ye.shard,scroll:.2,gravity:-9}),n.burst(120,{x:i.x,y:r,speed:28,life:1.1,colors:[Qt,Pi,Jt.uA.value.clone()],size:.6,gain:2.6,scroll:.1});for(let l=0;l<3;l++)n.emit(i.x,r,0,0,0,0,.9+l*.3,l?li:Qt,1.4,3+l*2,ye.ring,0);n.emit(i.x,r,0,0,0,0,.5,Qt,3,9,ye.glow,0);break;case"portal":{let l=ci(Ee[t.world].tint);this.env.set(t.world),this.flash(l.clone().multiplyScalar(.7),.8),this.shock(1.4),a.punch+=2.2,a.chroma=1.4,this.shake(.4);for(let c=0;c<5;c++)n.emit(i.x,r+.6,-c*5,0,0,-16-c*12,.8,c%2?Qt:l,1.1,3+c,ye.ring,0);n.burst(120,{x:i.x,y:r,speed:22,life:.9,colors:[Qt,l],size:.5,gain:1.8,shape:o,scroll:.1});break}case"best":this.flash(Qt,.3),a.punch+=.8,n.burst(110,{x:i.x,y:r+1,z:-3,w:8,speed:15,up:6,life:1.3,colors:[Qt,Pi,li,On],size:.5,shape:ye.shard,scroll:.05,gravity:-14});break;case"shield":n.emit(i.x,r,0,0,0,0,.6,Pi,1.2,1.8,ye.ring,0);break;case"land":n.burst(8,{x:i.x,y:.1,z:.2,w:1.4,speed:4,back:8,life:.3,colors:[Jt.uA.value.clone()],size:.3,scroll:.3}),this.shake(.05);break;case"jump":n.emit(i.x,.15,.4,0,0,0,.3,Pi,.7,1.1,ye.ring,.3);break}}update(t,e,i,{mode:n,beat:r,intensity:a}){let o=this.fx,l=this.opt,c=i.p,h=i.odBlend,u=this.cam;this.time+=t,Jt.uTime.value=this.time,Jt.uDist.value=i.dist,Jt.uBeat.value=r;let d=Math.min(1,Math.max(0,(Wn(i.speed)-330)/820));Jt.uSpeed.value=Ve(Jt.uSpeed.value,d,6,e);let f=i.od>0&&i.od<1.2?.82+.18*Math.sin(this.time*15):1;Jt.uOD.value=h*f,this.env.update(e,{od:h,odPal:this.odStyle.pal,speed:Jt.uSpeed.value,playerX:c.x,curve:n==="garage"?.2:1}),this.ents.update(i,this.time),this.portals.update(n==="game"?i.portal:null,i.dist,$o,i.portalSide),this.ship.update(t,i,{time:this.time,visible:!this.dead}),!this.dead&&t>0&&(c.slide>0&&Math.random()<t*70&&this.parts.burst(2,{x:c.x,y:.1,z:.9,w:1.1,speed:2.5,back:12,up:4,life:.35,colors:[Qt,Jt.uA.value.clone()],size:.3,gain:2,scroll:.3,gravity:-18}),h>.4&&Math.random()<t*90&&this.parts.burst(2,{x:c.x,y:c.y+.5,z:1.2,w:1.8,h:.5,speed:3,back:18,life:.5,colors:[this.odStyle.pal.a,Qt],size:.4,gain:2,shape:this.fxShape===ye.ring?0:this.fxShape,scroll:.2})),this.parts.flush();for(let[L,R]of[["trauma",1.5],["flash",5.5],["hurt",1.8],["chroma",3.2]])o[L]=L==="trauma"?Math.max(0,o[L]-R*e):o[L]*Math.exp(-R*e);o.punch*=Math.exp(-4.5*e),o.kick*=Math.exp(-6*e),o.shockR+=e*1.7,o.shock*=Math.exp(-2.6*e);let g=n==="game";this.camT=Ve(this.camT,g?1:0,g?5.5:3,e),this.garage=Ve(this.garage,n==="garage"?1:0,4,e),this.x=Ve(this.x,c.x,11,e),this.y=Ve(this.y,c.y,7,e),this.orbit+=e*(n==="garage"?.32:.1);let _=this.camT,p=this.garage,m=this.dead?-1.4:0,b=p>.01?-.55+Math.sin(this.orbit)*1.1*p-.1:-.62+Math.sin(this.orbit)*.1,w=5.6-p*1.7;_d.set(c.x*.6+Math.sin(b)*w,1.35+p*.45+Math.sin(this.orbit*1.3)*.12,Math.cos(b)*w),yd.set(c.x*.6,.75-p*.25,-1.5+p*1.4),xd.set(this.x*.78,5.3+this.y*.25-(c.slide>0?.35:0)-h*.35,7.6+m+h*.5),bd.set(this.x*.6,.55+this.y*.15,-14),u.position.lerpVectors(_d,xd,_),this.look.lerpVectors(yd,bd,_);let M=o.trauma*o.trauma*l.shake,A=this.time*31,E=(Jt.uSpeed.value*.012+h*.03)*l.shake*_;u.position.x+=(Math.sin(A*1.1)+Math.sin(A*2.3))*(.22*M+E*.4),u.position.y+=(Math.sin(A*1.7+2)+Math.sin(A*2.9))*(.2*M+E*.4),u.position.y=Math.max(.4,u.position.y),u.lookAt(this.look),u.rotateZ((-c.vx*.0024+o.kick*.035*l.shake)*_+Math.sin(A*1.3)*.035*M);let v=Math.min(1,this.w/this.h/1.6);u.fov=46+(l.fov-46)*_+_*(Jt.uSpeed.value*9+h*12-o.punch*4.5*(o.punch>0?1:.6))+(1-v)*14,u.fov=Math.max(30,Math.min(128,u.fov)),this.offset=(1-_)*(this.w>900?.17+p*.06:.05),this.offset>.002?u.setViewOffset(this.w,this.h,-this.w*this.offset,0,this.w,this.h):u.view&&u.clearViewOffset(),u.updateProjectionMatrix(),u.updateMatrixWorld();let S=this.post.u;qc.set(Jt.uCurve.value.x*14400,1.2+Jt.uCurve.value.y*14400,-120).project(u),S.uCenter.value.set(qc.x*.5+.5,qc.y*.5+.5),S.uTime.value=this.time,S.uOD.value=h,S.uBloom.value=l.bloom*(.62+h*.3+r*.05),S.uBlur.value=l.blur*_*(Jt.uSpeed.value*.16+h*.2+Math.max(0,o.punch)*.06),S.uChroma.value=(4e-4+Jt.uSpeed.value*6e-4+h*.003+o.chroma*.011)*(h>.2&&this.odStyle.style===2?1.8:1),S.uFlash.value.set(o.flashC.r,o.flashC.g,o.flashC.b,Math.min(.85,o.flash*l.flash)),S.uHurt.value=o.hurt*(.3+.7*l.flash),S.uShock.value.set(this.scr(0),this.scr(1),o.shockR,o.shock),S.uSat.value=Ve(S.uSat.value,this.dead?.25:this.env.air.mesh.visible?1.25:1,3,e)}scr(t){return t?Xc.y*.5+.5:(Xc.set(this.ship.group.x,this.ship.group.y+.3,0).project(this.cam),Xc.x*.5+.5)}render(){this.post.render(this.scene,this.cam)}warm(){this.r.compile(this.scene,this.cam);let t=this.ents;for(let i of[t.solid,t.field,t.mover,t.mark,t.core,t.halo])i.geo.instanceCount||(i.geo.instanceCount=1);let e=this.env.id;this.portals.show(!0);for(let i in Ee)this.env.set(i),this.render();this.portals.show(!1),this.env.set(e)}},_d=new O,xd=new O,yd=new O,bd=new O,qc=new O,Xc=new O;var hi=Math.PI*2,ri=()=>Math.random()*2-1;function Me(s,t,e,i=1){let n=s.sampleRate,r=Math.floor(n*t),a=s.createBuffer(i,r,n);for(let o=0;o<i;o++){let l=a.getChannelData(o),c=e(n,o),h=0;for(let d=0;d<r;d++)l[d]=c(d/n,d),h=Math.max(h,Math.abs(l[d]));let u=Math.min(r,200);for(let d=0;d<u;d++)l[r-1-d]*=d/u;if(h>0)for(let d=0;d<r;d++)l[d]/=h}return a}function Hi(s){let t=0,e=0;return(i,n,r)=>{let a=2*Math.sin(Math.PI*Math.min(n,s/6.5)/s);t+=a*e;let o=i-t-r*e;return e+=a*o,{l:t,b:e,h:o}}}function Md(s){let t={};t.kick=Me(s,.42,()=>{let r=0;return a=>{let o=46+190*Math.exp(-a*42)+60*Math.exp(-a*12);return r+=hi*o/s.sampleRate,Math.tanh((Math.sin(r)*Math.exp(-a*7.5)+ri()*Math.exp(-a*420)*.5)*2.6)}}),t.softkick=Me(s,.4,()=>{let r=0;return a=>(r+=hi*(44+80*Math.exp(-a*30))/s.sampleRate,Math.sin(r)*Math.exp(-a*9))}),t.clap=Me(s,.36,r=>{let a=Hi(r);return o=>{let l=0;for(let h of[0,.011,.023])o>=h&&(l=Math.max(l,Math.exp(-(o-h)*130)));l=Math.max(l,o>.032?Math.exp(-(o-.032)*17)*.75:0);let c=a(ri(),1500,.55);return Math.tanh((c.b+c.h*.25)*l*2.4)}},2),t.snare=Me(s,.28,r=>{let a=Hi(r),o=0;return l=>(o+=hi*(185+120*Math.exp(-l*50))/r,Math.tanh(Math.sin(o)*Math.exp(-l*24)*.9+a(ri(),3800,.8).h*Math.exp(-l*19)*.8))});let e=(r,a)=>{let o=Hi(r),l=[3120,4170,5320,6410,7730,8890];return c=>{let h=0;for(let u of l)h+=Math.sign(Math.sin(hi*u*c));return o(h*.12+ri()*.75,7200,.7).h*Math.exp(-c*a)}};t.hat=Me(s,.09,r=>e(r,62)),t.openhat=Me(s,.3,r=>e(r,13)),t.crash=Me(s,1.9,r=>e(r,2.3),2),t.bell=Me(s,.42,r=>{let a=Hi(r),o=Hi(r);return l=>{let c=Math.sign(Math.sin(hi*554.4*l))+Math.sign(Math.sin(hi*831.6*1.003*l))*.8,h=a(c,1650,.5),u=o(c,900,.8);return Math.tanh((h.b*.9+u.b*.55)*(Math.exp(-l*40)*1.1+Math.exp(-l*9)*.75)*1.7)}}),t.impact=Me(s,1.7,r=>{let a=Hi(r),o=0;return l=>(o+=hi*(28+95*Math.exp(-l*7))/r,Math.tanh(Math.sin(o)*Math.exp(-l*2.4)*2.2+a(ri(),300+5200*Math.exp(-l*9),.9).l*Math.exp(-l*5)*1.6))},2),t.crunch=Me(s,.5,r=>{let a=Hi(r),o=0;return(l,c)=>(c%Math.floor(3+l*70)===0&&(o=ri()),Math.tanh(a(o,900+4200*Math.exp(-l*14),.7).l*Math.exp(-l*9)*3.2))},2),t.glass=Me(s,.55,r=>{let a=Hi(r),o=Array.from({length:11},()=>[1900+Math.random()*6200,Math.random()*.07,14+Math.random()*26]);return l=>{let c=0;for(let[h,u,d]of o)l>u&&(c+=Math.sin(hi*h*(l-u))*Math.exp(-(l-u)*d)*.22);return c+a(ri(),4600,.9).h*Math.exp(-l*34)*.55}},2),t.whoosh=Me(s,.42,r=>{let a=Hi(r);return o=>{let l=o/.42,c=Math.sin(Math.PI*Math.pow(l,.55))**2;return a(ri(),380+3400*Math.sin(Math.PI*Math.pow(l,.6)),.42).b*c}}),t.riser=Me(s,1.1,r=>{let a=Hi(r);return o=>a(ri(),300+7e3*(o/1.1)**2,.35).b*(o/1.1)**2},2),t.tom=Me(s,.36,()=>{let r=0;return a=>(r+=hi*(118+95*Math.exp(-a*26))/s.sampleRate,Math.tanh(Math.sin(r)*Math.exp(-a*12)*1.5+ri()*Math.exp(-a*260)*.5))}),t.rim=Me(s,.09,()=>r=>(Math.sin(hi*1720*r)+Math.sin(hi*2310*r)*.6)*Math.exp(-r*85)+ri()*Math.exp(-r*500)*.4);let i=r=>()=>{let a=0;return(o,l)=>(l%r===0&&(a=ri()>0?1:-1),a)};t.chipnoise=Me(s,.2,()=>{let r=i(5)();return(a,o)=>r(a,o)*Math.exp(-a*20)}),t.chiphat=Me(s,.05,()=>{let r=i(2)();return(a,o)=>r(a,o)*Math.exp(-a*75)}),t.marimba=Me(s,.8,()=>r=>Math.sin(hi*440*r)*Math.exp(-r*7)+Math.sin(hi*1760*r)*Math.exp(-r*26)*.4+Math.sin(hi*4350*r)*Math.exp(-r*70)*.16);let n=(r,a,o,l)=>{let c=Math.round(r/a),h=new Float32Array(c),u=0;for(let f=0;f<c;f++)u+=(ri()-u)*l,h[f]=u;let d=0;return()=>{let f=h[d],g=h[(d+1)%c];return h[d]=(f+g)*.5*o,d=(d+1)%c,f}};return t.oud=Me(s,1.1,r=>{let a=n(r,220,.994,.55),o=n(r,220.9,.994,.45);return l=>Math.tanh((a()+o())*1.5)*Math.exp(-l*1.6)}),t.chug=Me(s,.3,r=>{let a=n(r,82.41,.975,.8),o=n(r,123.6,.975,.8),l=n(r,164.8,.97,.7),c=Hi(r);return h=>c(Math.tanh((a()+o()+l()*.7)*9),2700,.9).l*Math.exp(-h*7)}),t.noise=Me(s,2,()=>()=>ri()),t}function Sd(s,t=1.9){let e=Math.floor(s.sampleRate*t),i=s.createBuffer(2,e,s.sampleRate);for(let n=0;n<2;n++){let r=i.getChannelData(n),a=0;for(let o=0;o<e;o++){let l=o/e;a+=(ri()-a)*(.75-.55*l),r[o]=a*(1-l)**2.6*(o<600?o/600:1)}}return i}function $c(s,t){let e=s.createWaveShaper(),i=new Float32Array(1025);for(let n=0;n<1025;n++){let r=n/512-1;i[n]=Math.tanh(r*t+.08*r*r*t)}return e.curve=i,e.oversample="2x",e}var Fn=s=>440*2**((s-69)/12);var ls="9...9...9...9...",vn="....9.......9...",wd={coast:{name:"GOLDEN HOUR LOOP",key:33,bpm:122,lead:2.1,gain:1,scale:[0,3,5,7,10],drums:{k:ls,s:vn,h:"5.7.5.7.5.7.5.75",o:"..6...6...6...6.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,null,0,0,12,null,0,null,0,null,0,0,12,null,0,10,0,null,0,0,12,null,0,null,0,null,0,0,12,null,7,10],hookVoice:"supersaw",hooks:{A:[12,null,null,null,null,null,10,null,7,null,null,null,3,null,5,null,7,null,null,null,null,null,5,null,3,null,null,null,2,null,3,null],B:[15,null,null,14,null,null,12,null,null,null,10,null,12,null,null,null,7,null,null,10,null,null,12,null,null,null,14,null,10,null,null,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:.9,arpVoice:"pluck",arp:[0,1,2,3,2,1,0,2]},reef:{name:"BLUE HOUR ROLLERS",key:29,bpm:172,push:.4,lead:.95,gain:1,scale:[0,3,5,7,10],drums:{k:"9.........8.....",s:vn,h:"7.5.6.5.7.5.6.57",p:".......3.2.....3",od:{k:"9.....7...8....."}},snare:"snare",perc:"rim",bassVoice:"reese",bassLen:5,bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,3,null,0,null,null,null,null,null,0,null,null,null,-5,null,null,null,-2,null],hookVoice:"keys",hooks:{A:[14,null,null,null,12,null,null,10,null,null,7,null,null,null,null,null,10,null,null,null,7,null,null,5,null,null,3,null,null,null,null,null],B:[7,null,null,10,null,null,14,null,null,null,null,null,15,null,14,null,10,null,null,7,null,null,12,null,null,null,null,null,null,null,10,null]},chords:[[0,"m9"],[-4,"M9"],[-2,"M"],[-5,"m9"]],pad:1.2,arpVoice:"soft",arp:[2,0,3,1]},dune:{name:"SERPENT ROAD",key:30,bpm:144,lead:1.75,gain:1,scale:[0,1,4,5,7],drums:{k:"9.....7...8.....",s:"........9.......",h:"7.5.7.5.7.5575.5",p:"8..55.6.8.5.6.55",od:{k:"9..9..7...8..9.."}},snare:"clap",perc:"tom",bassVoice:"808",bass:[0,null,null,null,null,null,0,null,null,null,0,null,null,null,null,null,0,null,null,null,null,null,1,null,null,null,0,null,null,null,4,null],hookVoice:"oud",hooks:{A:[12,null,13,12,null,null,10,null,8,null,7,null,5,4,null,null,5,null,7,null,8,7,5,null,4,null,1,null,0,null,null,null],B:[0,null,4,null,5,null,7,null,8,7,8,null,10,null,8,null,7,null,null,8,7,5,4,null,5,4,1,null,0,null,null,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[0,"5"]],pad:.7,arpVoice:"oud",arp:[0,1,2,1]},frost:{name:"NORTHERN ENGINE",key:30,bpm:138,lead:2.4,gain:1,scale:[0,3,5,7,10],drums:{k:ls,s:vn,h:"3.5.3.5.3.5.3.5.",o:"..8...8...8...8."},snare:"clap",bassVoice:"saw",bass:[null,null,0,0,null,null,0,0,null,null,0,0,null,null,0,12,null,null,0,0,null,null,0,0,null,null,0,0,null,null,12,0],hookVoice:"supersaw",hooks:{A:[7,null,null,7,null,null,10,null,null,12,null,null,10,null,7,null,8,null,null,8,null,null,7,null,null,5,null,null,3,null,5,null],B:[12,null,null,12,null,null,14,null,null,15,null,null,14,null,12,null,10,null,null,10,null,null,12,null,null,7,null,null,8,null,10,null]},chords:[[0,"m"],[-4,"M"],[3,"M"],[-2,"M"]],pad:1.1,arpVoice:"pluck",arp:[0,2,3,1,2,3,0,3]},candy:{name:"LEVEL SUGAR",key:36,bpm:156,lead:2.7,gain:.9,scale:[0,2,4,7,9],drums:{k:"9...9...9...9.7.",s:vn,h:"6.4.6.4.6.4.6.44",od:{k:"9.9.9.9.9.9.9.9."}},snare:"chipnoise",hat:"chiphat",bassVoice:"pulse",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,7,0,null,12,null,0,null,12,null,0,null,12,null,7,null,12,null],hookVoice:"chip",hooks:{A:[12,null,16,null,19,null,16,null,21,null,19,null,16,14,12,null,14,null,17,null,21,null,17,null,19,null,17,16,14,null,null,null],B:[24,null,23,null,19,null,16,null,21,null,null,19,null,null,16,null,17,null,21,null,24,null,21,null,23,null,21,19,17,null,14,null]},chords:[[0,"M"],[-5,"M"],[-3,"m"],[5,"M"]],arpVoice:"chip",arp:[0,1,2,3],arpMin:0},haunt:{name:"MIDNIGHT MANSION",key:31,bpm:124,swing:.34,lead:1.8,gain:1,scale:[0,3,5,7,11],drums:{k:ls,s:"....8.......8..4",h:"7.457.457.457.45",p:"..5...5...5...5.",od:{s:"....9..5....9.55"}},snare:"snare",perc:"rim",bassVoice:"upright",bass:[0,null,null,null,7,null,null,null,3,null,null,null,7,null,null,null,0,null,null,null,7,null,null,6,5,null,null,null,7,null,10,null],hookVoice:"brass",hooks:{A:[7,null,null,6,7,null,3,null,null,null,0,null,2,3,null,null,5,null,null,4,5,null,2,null,null,null,-1,null,0,null,null,null],B:[12,null,11,12,null,null,7,null,8,null,7,8,null,null,3,null,5,null,3,5,null,null,2,null,3,null,2,-1,0,null,null,null]},chords:[[0,"m"],[5,"m"],[-5,"7"],[0,"m"]],compVoice:"organ",comp:"..7...7...7..57.",arpVoice:"organ",arp:[3,2,1,2],arpMin:.6},caldera:{name:"MOLTEN THRONE",key:28,bpm:160,lead:1.9,gain:.72,scale:[0,3,5,7,10],drums:{k:"9.7.9.779.7.9.77",s:vn,h:"8...8...8...8...",o:"....3.......3...",od:{k:"9797979797979797"}},snare:"snare",bassVoice:"pick",bass:[0,null,0,0,null,0,null,0,0,null,0,null,0,0,null,0,0,null,0,0,null,0,null,0,0,null,0,null,3,null,1,null],hookVoice:"guitar",hooks:{A:[12,null,null,null,15,null,14,null,12,null,null,null,7,null,null,null,8,null,null,null,10,null,8,null,7,null,null,null,3,null,1,null],B:[0,7,12,7,15,7,12,7,0,7,12,7,14,7,12,7,1,8,13,8,15,8,13,8,3,10,15,10,17,15,14,10]},chords:[[0,"5"],[0,"5"],[-4,"5"],[1,"5"]],compVoice:"chug",comp:"9.69.6.69.6.96.6",arpVoice:null},canopy:{name:"ROOTS OF THE SUN",key:33,bpm:126,lead:1.6,gain:1,scale:[0,3,5,7,10],drums:{k:ls,s:"............7...",h:"4564456445644564",p:"8..6..7...6.7.5.",o:"..5...5...5...5.",od:{s:vn}},snare:"clap",perc:"tom",perc2:["rim","7..7...7..7.7..."],bassVoice:"round",bass:[0,null,null,0,null,null,0,null,null,null,7,null,null,10,null,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,3,null,null],hookVoice:"marimba",hooks:{A:[12,null,null,10,null,7,null,null,10,null,12,null,null,7,null,null,12,null,null,10,null,14,null,null,12,null,10,null,7,null,5,null],B:[0,null,7,null,12,7,null,10,null,7,null,5,7,null,3,null,0,null,7,null,12,7,null,15,null,14,null,12,10,null,7,null]},chords:[[0,"m"],[0,"m"],[5,"M"],[3,"M"]],pad:.7,arpVoice:"marimba",arp:[0,2,1,3,2]},cloud:{name:"SKY HIGH DRIFT",key:33,bpm:156,lead:2.2,gain:.95,scale:[0,3,5,7,10],drums:{k:ls,s:vn,h:"..7...7...7...7.",o:"..5...5...5...5.",od:{k:"9...9...9...9.9."}},snare:"snare",bassVoice:"saw",bass:[0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,0,12,10,12],hookVoice:"supersaw",hooks:{A:[12,null,12,null,14,null,15,null,null,null,14,null,12,null,10,null,12,null,null,null,7,null,null,null,10,null,12,null,14,null,15,null],B:[19,null,17,null,15,null,14,null,15,null,17,null,19,null,null,null,22,null,19,null,17,null,15,null,14,null,12,null,14,null,null,null]},chords:[[0,"m"],[-4,"M"],[-2,"M"],[3,"M"]],pad:.8,arpVoice:"pluck",arp:[0,1,2,3,2,1,2,3]},lunar:{name:"LOW ORBIT BOOGIE",key:29,bpm:118,lead:1.9,gain:1,scale:[0,3,5,7,10],drums:{k:ls,s:vn,h:"5.7.5.7.5.7.5.7.",o:"..8...8...8...8.",p:"...5.....5..5...",od:{k:"9...9...9...9.9."}},snare:"clap",perc:"rim",bassVoice:"round",bass:[0,null,12,null,0,null,12,null,0,null,12,null,0,null,12,10,0,null,12,null,0,null,12,null,3,null,15,null,5,null,17,null],hookVoice:"keys",hooks:{A:[12,null,null,10,12,null,15,null,null,null,12,null,10,null,7,null,10,null,null,7,null,5,null,3,null,null,5,null,7,null,null,null],B:[15,null,15,null,17,null,15,null,12,null,null,null,10,null,12,null,15,null,15,null,19,null,17,null,15,null,12,null,10,null,null,null]},chords:[[0,"m9"],[5,"M9"],[3,"M9"],[-2,"M"]],compVoice:"stab",comp:"..7..7....7..7..",arpVoice:"soft",arp:[0,2,1,3],arpMin:.3},sakura:{name:"PETAL FREEWAY",key:34,bpm:112,lead:1.8,gain:1,scale:[0,2,4,7,9],drums:{k:"9.....7.9.......",s:vn,h:"6.5.6.5.6.5.6.56",o:"..............6.",od:{k:"9.....7.9.7....."}},snare:"snare",bassVoice:"round",bass:[0,null,null,0,null,null,7,null,12,null,null,7,null,null,5,null,0,null,null,0,null,null,7,null,9,null,null,7,null,5,4,null],hookVoice:"keys",hooks:{A:[16,null,null,14,null,null,12,null,14,null,16,null,19,null,null,null,21,null,null,19,null,null,16,null,14,null,12,null,14,null,null,null],B:[12,null,14,null,16,null,null,19,null,null,16,null,14,null,12,null,9,null,12,null,14,null,null,16,null,null,14,null,12,null,null,null]},chords:[[0,"M9"],[-3,"m9"],[5,"M9"],[7,"7"]],pad:.9,arpVoice:"pluck",arp:[0,2,1,3,2,1],arpMin:.25},rust:{name:"IRON LUNG",key:28,bpm:136,push:.3,lead:1.5,gain:.9,scale:[0,1,3,7,10],drums:{k:"9.....9.9.....7.",s:"....9..5....9...",h:"7.5.7.5.7.5.7.57",p:"...6.......6..6.",od:{k:"9..9..9.9..9..7.",s:"....9..5.5..9.55"}},snare:"snare",perc:"tom",bassVoice:"reese",bassLen:3,bass:[0,null,null,0,null,null,0,null,null,null,1,null,null,null,3,null,0,null,null,0,null,null,0,null,null,null,-2,null,null,null,-5,null],hookVoice:"stab",hooks:{A:[12,null,null,12,null,null,13,null,null,null,12,null,10,null,null,null,7,null,null,7,null,null,8,null,null,null,7,null,3,null,null,null],B:[0,null,12,null,0,null,13,null,0,null,15,null,13,null,12,null,0,null,12,null,0,null,10,null,0,null,8,null,7,null,3,null]},chords:[[0,"5"],[0,"5"],[1,"5"],[-2,"5"]],compVoice:"chug",comp:"9..9..9...9..9..",arpVoice:null},hexcore:{name:"REACTOR HYMN",key:28,bpm:140,lead:1.35,gain:1,scale:[0,3,5,7,10],drums:{k:ls,s:"....6.......6...",h:"4.4.4.4.4.4.4.44",o:"..9...9...9...9.",p:"...5..5....5..5."},snare:"clap",perc:"rim",bassVoice:"rumble",bass:[null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,0,0,null,0,1,0],hookVoice:"acid",hooks:{A:[0,null,0,12,null,0,3,null,0,0,null,12,0,null,1,null,0,null,0,12,null,0,3,null,0,7,null,12,10,null,1,null],B:[12,0,null,0,15,null,0,12,null,0,0,null,13,null,0,null,12,0,null,0,15,null,0,18,null,12,0,null,13,null,1,0]},chords:[[0,"m"],[0,"m"],[1,"M"],[0,"m"]],pad:.5,arpVoice:null,compVoice:"stab",comp:"...6..6.....6..."}};var F=null,nl={meridian:{name:"DEAD STAR DRIFT",key:30,bpm:144,riffs:{A:[0,F,F,0,F,F,3,F,0,F,-2,F,0,F,F,7,0,F,F,0,F,F,5,F,3,F,2,F,-2,F,F,F],B:[7,F,7,F,F,5,F,3,F,F,5,F,3,F,2,F,0,F,0,F,F,3,F,2,F,F,-2,F,0,F,F,F],C:[12,F,F,10,F,F,7,F,8,F,7,F,5,F,3,F,5,F,F,3,F,F,2,F,3,F,2,F,0,F,-2,F]},chords:{A:[0,0,-4,-2],B:[0,3,-4,-2],C:[-4,-2,0,0]}},prism:{name:"AURORA SLIP",key:33,bpm:140,riffs:{A:[7,F,F,3,F,F,5,F,F,7,F,F,10,F,7,F,5,F,F,3,F,F,0,F,F,2,F,F,3,F,F,F],B:[0,F,F,7,F,F,12,F,F,10,F,F,7,F,5,F,3,F,F,7,F,F,10,F,F,7,F,F,5,F,2,F],C:[15,F,14,F,12,F,F,7,F,F,10,F,12,F,F,F,14,F,12,F,10,F,F,5,F,F,7,F,3,F,F,F]},chords:{A:[0,-4,3,-2],B:[-4,-2,0,3],C:[5,0,-4,-2]}},blackline:{name:"ZERO LIGHT",key:29,bpm:152,riffs:{A:[0,F,F,F,0,F,0,F,F,F,6,F,5,F,F,F,0,F,F,F,0,F,0,F,F,F,3,F,-1,F,F,F],B:[12,F,0,F,11,F,0,F,7,F,0,F,6,F,5,F,12,F,0,F,11,F,0,F,7,F,0,F,3,F,2,F],C:[0,3,F,0,F,5,F,0,F,6,F,5,F,3,F,F,0,3,F,0,F,7,F,0,F,6,F,5,F,3,2,F]},chords:{A:[0,0,0,-1],B:[0,0,-4,-5],C:[5,5,0,-1]}},...wd},kv=[0,3,5,7,10],zv={m:[0,3,7,12],M:[0,4,7,12],5:[0,7,12,19],7:[0,4,7,10],m9:[0,3,10,14],M9:[0,4,11,14]},Ed=Object.fromEntries(Object.entries(nl).map(([s,t])=>[s,t.name])),il="AABACCBA",Dr=4,Hv={A:"x...x...x...x...",B:"x...x..x..x.x...",C:"x..x..x...x.x..x"},Vv={A:[0,3,6,10,14],B:[0,2,6,8,11,14],C:[0,3,6,8,10,13]},sl=class{constructor(t,e,i,n){Object.assign(this,{ctx:t,S:e,intensity:0,od:0,style:"menu",on:!1,beats:[],step:0,nextT:0,tempo:144,speed:0}),this.song=nl.meridian;let r=(d,f)=>{let g=t.createGain();return g.gain.value=d,g.connect(f),g};this.filter=t.createBiquadFilter(),this.filter.type="lowpass",this.filter.frequency.value=900,this.filter.Q.value=.6,this.out=r(1,i),this.trim=r(1,this.out),this.filter.connect(this.trim),this.duck=r(1,this.filter),this.L={drums:r(.9,this.filter),perc:r(0,this.filter),bass:r(.6,this.duck),bell:r(0,this.duck),pad:r(.2,this.duck),arp:r(0,this.duck),lead:r(0,this.duck)},this.rev=r(.5,n);for(let d of["bell","pad","lead","arp"])this.L[d].connect(this.rev);this.clap=r(.22,n),this.L.perc.connect(this.clap),this.sub=t.createOscillator(),this.sub.type="sine",this.sub.frequency.value=46,this.saw=t.createOscillator(),this.saw.type="sawtooth",this.saw.frequency.value=46;let a=r(.22,this.bassEnv=r(0,this.drive=$c(t,3.4)));this.sub.connect(this.bassEnv),this.saw.connect(a),this.bassLP=t.createBiquadFilter(),this.bassLP.type="lowpass",this.bassLP.frequency.value=420,this.drive.connect(this.bassLP),this.bassLP.connect(this.L.bass),this.sub.start(),this.saw.start();let o=$c(t,7),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3600,this.amp=t.createGain(),this.amp.connect(o),o.connect(l),l.connect(r(.3,this.L.bell));let c=new Float32Array(24),h=new Float32Array(24);for(let d=1;d<24;d++)c[d]=2/(d*Math.PI)*Math.sin(d*Math.PI*.25);this.thin=t.createPeriodicWave(h,c);let u=new Float32Array(9);for(let[d,f]of[[1,1],[2,.7],[3,.45],[4,.35],[6,.2],[8,.16]])u[d]=f;this.organ=t.createPeriodicWave(new Float32Array(9),u)}setSong(t){this.song=nl[t]||nl.meridian}get key(){return this.song.key}get scale(){return this.song.scale||kv}travel(t){let e=this.ctx.currentTime;this.setSong(t),this.step=0,this.nextT=e+.06,this.beats.length=0,this.arrived=!0,this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.02)}start(t,{restart:e=!0}={}){let i=this.ctx.currentTime;this.style=t,(e||!this.on)&&(this.step=0,this.nextT=i+.04,this.beats.length=0,this.arrived=!1),this.on=!0,this.out.gain.cancelScheduledValues(i),this.out.gain.setTargetAtTime(1,i,.02),this.mix(.05)}stop(t=.5){let e=this.ctx.currentTime;this.on=!1,this.filter.frequency.cancelScheduledValues(e),this.filter.frequency.setTargetAtTime(90,e,t*.35),this.out.gain.setTargetAtTime(0,e+t*.5,t*.3),this.bassEnv.gain.cancelScheduledValues(e),this.bassEnv.gain.setTargetAtTime(0,e,.08),this.sub.frequency.setTargetAtTime(20,e,.2)}muffle(t){this.muffled=t,this.mix(.08)}set(t,e,i){this.intensity=t,this.od=e,this.speed=i}mix(t=.25){let e=this.ctx.currentTime,i=this.intensity,n=this.od,r=this.L,a=(h,u)=>h.gain.setTargetAtTime(u,e,t),o=this.style,l=(h,u)=>Math.min(1,Math.max(0,(i-h)/(u-h))),c=18e3;o==="menu"?(a(r.drums,.45),a(r.perc,.5),a(r.bass,.22),a(r.bell,.42),a(r.pad,.3),a(r.arp,.1),a(r.lead,0),c=2100):o==="zen"?(a(r.drums,.4),a(r.perc,.26),a(r.bass,.2),a(r.bell,.16),a(r.pad,.75),a(r.arp,.62),a(r.lead,n*.22),c=3800+n*9e3):this.song.drums?(a(r.drums,.62),a(r.perc,.72+.2*l(0,.5)),a(r.bass,.34+n*.04),a(r.bell,.6+.1*l(0,.5)),a(r.pad,.34+.12*l(.2,.8)),a(r.arp,.3+.3*l(.1,.6)),a(r.lead,.25*l(.5,1)+n*.4),c=11e3+7e3*Math.max(l(0,.4),n)):(a(r.drums,.58+.1*l(0,.4)),a(r.perc,.55+.55*l(.03,.4)+n*.1),a(r.bass,.25+.08*l(.1,.8)+n*.04),a(r.bell,.46+.3*l(0,.35)),a(r.pad,.16+.34*l(.25,.8)+n*.14),a(r.arp,.5*l(.25,.6)+n*.16),a(r.lead,.42*l(.65,1)+n*.5),c=5200+12e3*Math.max(l(0,.3),n)),this.trim.gain.setTargetAtTime(this.song.gain||1,e,.03),this.muffled&&(c=420),a(this.rev,this.muffled?.04:.5),a(this.clap,this.muffled?.02:.22),this.filter.frequency.setTargetAtTime(c,e,t),this.bassLP.frequency.setTargetAtTime(380+500*i+900*n,e,t)}tick(t=.14){if(!this.on)return;let e=this.ctx.currentTime;for(this.nextT<e-.3&&(this.nextT=e+.02),e-(this.lastMix||0)>.1&&(this.lastMix=e,this.mix());this.nextT<e+t;)this.tempo=this.style==="zen"?this.song.drums?this.song.bpm*.86:118:this.song.bpm+(this.style==="menu"?-8:(this.speed*20+this.od*5)*(this.song.push??1)),this.song.drums?this.playGenre(this.step,this.nextT):this.play(this.step,this.nextT),this.step++,this.nextT+=15/this.tempo}one(t,e,i,n,{rate:r=1,pan:a=0}={}){let o=this.ctx.createBufferSource(),l=this.ctx.createGain();if(o.buffer=t,o.playbackRate.value=r,l.gain.value=i,o.connect(l),a){let c=this.ctx.createStereoPanner();c.pan.value=a,l.connect(c),c.connect(n)}else l.connect(n);o.start(e)}tone(t,e,i,n,r,a,{cut:o=3e3,q:l=1,det:c=0,att:h=.004,sweep:u=1}={}){let d=this.ctx,f=d.createOscillator(),g=d.createGain(),_=d.createBiquadFilter();typeof t=="string"?f.type=t:f.setPeriodicWave(t),f.frequency.value=Fn(e),f.detune.value=c,_.type="lowpass",_.Q.value=l,_.frequency.setValueAtTime(o*u,i),_.frequency.exponentialRampToValueAtTime(Math.max(80,o),i+n*.6),g.gain.setValueAtTime(0,i),g.gain.linearRampToValueAtTime(r,i+h),g.gain.setTargetAtTime(0,i+n*.55,n*.2),f.connect(_),_.connect(g),g.connect(a),f.start(i),f.stop(i+n*1.6)}play(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=il[Math.floor(u/Dr)%il.length],f=u%Dr,g=15/this.tempo,_=r.riffs[d],p=r.chords[d][u%4],m=r.key,b=f===Dr-1&&h>=8&&!l&&!c&&!o,w=u%4===3;if(c?h%8===0:o?h%4===0||h===14&&u%2:Hv[d][h]==="x"&&!b){this.one(c||l?i.softkick:i.kick,e,c?.8:.95,n.drums);let v=this.duck.gain;v.cancelScheduledValues(e),v.setValueAtTime(c?.75:.34,e),v.linearRampToValueAtTime(1,e+g*3.1),this.beats.push(e)}f===0&&h===0&&(u>0||this.arrived)&&!c&&this.one(i.crash,e,l?.15:.34,n.drums),(h===4||h===12)&&this.one(i.clap,e,c?.3:.85,n.perc),b&&this.one(i.snare,e,.3+(h-8)*.07,n.perc,{rate:1+(h-8)*.035}),u%8===7&&h===0&&!l&&!c&&this.one(i.riser,e,.2,n.drums,{rate:1.1*this.tempo/240});let A=h%2?g*.08:0;if((h%2===0||a>.25&&(h*7+u)%5<2||o)&&this.one(i.hat,e+A,(h%4===2?.34:.18)*(.85+Math.random()*.3),n.perc,{pan:h%4===1?-.3:.18,rate:.96+Math.random()*.08}),h%4===2&&(a>.15||l)&&this.one(i.openhat,e,c?.08:.22,n.perc,{rate:1.05}),a>.5&&w&&h>=12&&this.one(i.hat,e+g/2,.2,n.perc,{rate:1.1,pan:.35}),!b&&(c?h===0||h===10:Vv[d].includes(h)||o&&h%4===2)){let v=h===14&&u%2?12:h===10&&a>.3&&u%4===1?7:0,S=m+p+v,L=Fn(S),R=this.bassEnv.gain,D=g*(c?7:2.6);for(let N of[this.sub,this.saw])N.frequency.cancelScheduledValues(e),N.frequency.setTargetAtTime(L,e,h===0?.004:.018);R.cancelScheduledValues(e),R.setTargetAtTime(c?.5:.92,e,.004),R.setTargetAtTime(0,e+D*.6,D*.3)}let E=_[t%32];if(E!==F&&!(l&&u%4===3&&h>8)){let v=2**((m+24+E+12-73)/12);if(n.bell.gain.value>.01&&(this.one(i.bell,e,.62,n.bell,{rate:v,pan:-.06}),this.one(i.bell,e+g*3,.13,n.bell,{rate:v,pan:.5}),a>.45&&f>=Dr/2&&this.one(i.bell,e,.2,n.bell,{rate:v*2,pan:.2})),o||a>.7&&!c)for(let S of[-13,0,12])this.tone("sawtooth",m+36+E,e,g*2.4,.15,n.lead,{det:S,cut:2600+a*2500,sweep:2.2,q:3})}if(h===0){let v=[0,5,-5].includes(p)?3:4,S=g*15;for(let[L,R]of[0,v,7,12].entries())for(let D of[-9,8])this.tone("sawtooth",m+24+p+R,e,S,.085,n.pad,{det:D+L,cut:c?1300:900+a*900,att:S*.2,q:1.5})}if(a>.28||c||o||l){let v=[0,5,-5].includes(p)?3:4,S=[0,7,12,v+12,7,12,v,19][(t*3+u%2*2)%8];(c?h%2===0:(h*5+u)%8!==3)&&this.tone(c?"triangle":"square",m+36+p+S+(c?12:0),e+A,g*(c?3:1.2),c?.34:.13,n.arp,{cut:900+2600*a+(c?900:0),sweep:2,q:4})}}voice(t,e,i,n,r,a){let o=15/this.tempo,l=n*o,c=this.intensity,h=(u,d,f)=>this.one(this.S[u],i,r*f,a,{rate:2**((e-d)/12)});switch(t){case"supersaw":for(let u of[-16,-6,7,15])this.tone("sawtooth",e,i,l*1.1,r*.2,a,{det:u,cut:2600+c*3500,sweep:1.5,q:.8,att:.01});break;case"pluck":this.tone("sawtooth",e,i,o*1.5,r*.42,a,{cut:700+c*900,sweep:4.5,q:3});break;case"soft":this.tone("triangle",e,i,o*3,r*.5,a,{cut:2600});break;case"keys":this.tone("sine",e,i,o*5,r*.62,a,{cut:6e3}),this.tone("triangle",e+12,i,o*2,r*.2,a,{cut:5e3}),this.tone("sine",e+24,i,o,r*.12,a,{cut:9e3});break;case"chip":this.tone(this.thin,e,i,Math.min(l,o*1.5),r*.5,a,{cut:9e3,q:.3,att:.001});break;case"brass":for(let u of[-8,7])this.tone("sawtooth",e,i,l*.9,r*.36,a,{det:u,cut:1900,sweep:.5,q:1.4,att:.022});this.tone("square",e,i,l*.8,r*.1,a,{cut:1400,att:.02});break;case"organ":this.tone(this.organ,e,i,Math.min(l,o*2),r*.34,a,{cut:4200,q:.4});break;case"stab":for(let u of[-10,9])this.tone("sawtooth",e,i,o*1.4,r*.24,a,{det:u,cut:900,sweep:3,q:3});break;case"acid":this.tone("sawtooth",e,i,o*1.7,r*.42,a,{cut:260+c*700+420*(1+Math.sin(this.step*.11)),sweep:4.2,q:13});break;case"guitar":for(let u of[-5,4])this.tone("sawtooth",e,i,l*1.2,r*.5,this.amp,{det:u,cut:5200,q:.5});break;case"chug":h("chug",40,.5);break;case"oud":h("oud",57,.75);break;case"marimba":h("marimba",69,.85);break}}bassNote(t,e,i,n,r){let a=15/this.tempo,o=this.L.bass,l=n*a;if(t==="808"){let c=Fn(e),h=this.bassEnv.gain;for(let u of[this.sub,this.saw])u.frequency.cancelScheduledValues(i),u.frequency.setTargetAtTime(c,i,.012);h.cancelScheduledValues(i),h.setTargetAtTime(r,i,.004),h.setTargetAtTime(0,i+a*2.4,a*1.4);return}if(t==="saw")this.tone("sawtooth",e,i,a*1.1,r*.95,o,{cut:420+this.intensity*500,sweep:3,q:2}),this.tone("sine",e,i,a*1.2,r*.8,o);else if(t==="reese"){for(let c of[-18,17])this.tone("sawtooth",e+12,i,l,r*.5,o,{det:c,cut:360+this.intensity*300,q:1});this.tone("sine",e,i,l,r*1.1,o)}else t==="pulse"?this.tone("triangle",e,i,a*1.6,r*1.5,o,{cut:5e3}):t==="upright"?(this.tone("triangle",e,i,a*3.2,r*1.3,o,{cut:700,sweep:2.5}),this.tone("sine",e,i,a*3,r*.8,o)):t==="pick"?(this.tone("sawtooth",e,i,a*1.1,r*.9,o,{cut:900,sweep:2}),this.tone("sine",e,i,a*1.2,r*.6,o)):t==="round"?(this.tone("sine",e,i,a*2.6,r*1.5,o,{cut:900}),this.tone("triangle",e+12,i,a*1.2,r*.35,o,{cut:800})):t==="rumble"&&(this.tone("sine",e,i,a,r*1.2,o,{cut:300}),this.tone("sawtooth",e,i,a*.9,r*.4,o,{cut:240,q:2}))}playGenre(t,e){let{S:i,L:n,song:r}=this,a=this.intensity,o=this.od>.5,l=this.style==="menu",c=this.style==="zen",h=t%16,u=Math.floor(t/16),d=15/this.tempo,f=e+(h%2?d*(r.swing||0):0),g=r.key,_=o&&r.drums.od?{...r.drums,...r.drums.od}:r.drums,p=N=>N&&N[h]!=="."?+N[h]/9:0,m=(N,V)=>{let C=1;for(;C<8&&N[(V+C)%32]===null;)C++;return C},b=u%4===3&&h>=12&&!l&&!c,w=p(_.k);if(w&&!(c&&h%8)&&(this.one(c||l?i.softkick:i.kick,f,.95*w,n.drums),h%4===0&&this.beats.push(f),w>.8)){let N=this.duck.gain;N.cancelScheduledValues(f),N.setValueAtTime(c?.8:.45,f),N.linearRampToValueAtTime(1,f+d*2.8)}h===0&&u%8===0&&(u||this.arrived)&&!c&&this.one(i.crash,f,l?.12:.32,n.drums);let M=p(_.s);b&&(M=Math.max(M,.4+(h-12)*.12)),M&&this.one(i[r.snare],f,M*(c?.35:.85),n.perc),(M=p(_.h))&&this.one(i[r.hat||"hat"],f,M*.42*(.88+Math.random()*.24),n.perc,{pan:h%4===1?-.3:.2,rate:.96+Math.random()*.08}),(M=p(_.o))&&this.one(i.openhat,f,M*.3,n.perc,{rate:1.05}),(M=p(_.p))&&r.perc&&this.one(i[r.perc],f,M*.62,n.perc,{rate:[1,1.34,.89,1.12][(h*5+u)%4],pan:Math.sin(h*2.1)*.5}),r.perc2&&(M=p(r.perc2[1]))&&this.one(i[r.perc2[0]],f,M*.36,n.perc,{pan:.35});let[A,E]=r.chords[u%4],v=zv[E],S=t%32,L=il[Math.floor(u/Dr)%il.length]==="B"?"B":"A",R=r.bass[S];if(R!==null&&!(c&&h%4)&&this.bassNote(r.bassVoice,g+A+R,f,r.bassLen||m(r.bass,S),.6),h===0&&(r.pad||c))for(let[N,V]of v.entries())for(let C of[-9,8])this.tone("sawtooth",g+24+A+V,f,d*15,.14*(r.pad||.8),n.pad,{det:C+N,cut:1e3+a*1200,att:d*2.5,q:.9});if(r.comp&&(M=p(r.comp))&&!(c&&h%4))if(r.compVoice==="chug")this.voice("chug",g+12+A,f,1,M*(l?.5:1),n.pad);else for(let N of v.slice(0,3))this.voice(r.compVoice,g+24+A+N,f,1,M*.62,n.pad);let D=r.hooks[L][S];if(D!==null){let N=g+24+D+(r.key<33?12:0),V=m(r.hooks[L],S);if(this.voice(r.hookVoice,N,f,V,.62*r.lead,n.bell),r.hookVoice!=="guitar"&&this.voice(r.hookVoice,N,f+d*3,Math.min(V,2),.13*r.lead,n.bell),o||a>.7)for(let C of[-12,11])this.tone("sawtooth",N+12,f,d*Math.min(V,3),.11,n.lead,{det:C,cut:2600+a*2500,sweep:2,q:2})}if(r.arpVoice&&(a>(r.arpMin??.08)||c||l)&&!(c&&h%2)){let N=v[r.arp[t%r.arp.length]];this.voice(r.arpVoice,g+36+A+N,f,1,h%4===0?.85:.62,n.arp)}}pulse(){let t=this.ctx.currentTime;for(;this.beats.length>1&&this.beats[1]<=t;)this.beats.shift();let e=this.beats[0];return e!==void 0&&e<=t?Math.exp(-(t-e)*7.5):0}};var cs=s=>1+(Math.random()*2-1)*s,Td={whoosh:["chipnoise",1.6,.55],glass:["chiphat",.8,.8],crunch:["chipnoise",.7,.9],riser:["chipnoise",2.2,.35],crash:["chipnoise",.5,.5],bell:["chiphat",1.4,.7]},Nr=class{constructor(t=null){this.vol={master:.8,music:.75,sfx:.85},t&&this.build(t)}init(){if(!this.ctx)try{this.build(new AudioContext({latencyHint:"interactive"}))}catch{return}this.ctx.state==="suspended"&&!this.paused&&this.ctx.resume()}get ready(){return!!this.ctx}build(t){this.ctx=t,this.S=Md(t);let e=(a,o)=>{let l=t.createGain();return l.gain.value=a,l.connect(o),l},i=t.createDynamicsCompressor();i.threshold.value=-8,i.ratio.value=12,i.knee.value=6,i.attack.value=.002,i.release.value=.14,i.connect(t.destination),this.master=e(this.vol.master,i),this.musicBus=e(1,this.master),this.sfxBus=e(1,this.master);let n=t.createConvolver();n.buffer=Sd(t),n.connect(e(.5,this.master)),this.send=n,this.musicSend=e(1,n),this.sfxSend=e(.35,n),this.sfxBus.connect(this.sfxSend),this.music=new sl(t,this.S,this.musicBus,this.musicSend),this.eng=e(0,this.sfxBus),this.engF=t.createBiquadFilter(),this.engF.type="lowpass",this.engF.frequency.value=240,this.engF.connect(this.eng),this.engO=[0,7].map(a=>{let o=t.createOscillator();return o.type="sawtooth",o.detune.value=a*2,o.frequency.value=48,o.connect(this.engF),o.start(),o}),this.wind=e(0,this.sfxBus),this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.Q.value=.7,this.windF.frequency.value=700,this.windF.connect(this.wind);let r=t.createBufferSource();r.buffer=this.S.noise,r.loop=!0,r.connect(this.windF),r.start(),this.last={},this.setVolumes(this.vol)}setVolumes(t){if(Object.assign(this.vol,t),!this.ctx)return;let e=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.vol.master**1.5,e,.03);for(let i of[this.musicBus,this.musicSend])i.gain.setTargetAtTime(this.vol.music**1.5*.8,e,.03);this.sfxBus.gain.setTargetAtTime(this.vol.sfx**1.5,e,.03)}suspend(t){this.paused=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}hit(t,e,{rate:i=1,pan:n=0,when:r=0,cut:a=0}={}){if(!this.ctx)return;let o=this.ctx,l=o.createBufferSource(),c=o.createGain(),h=o.createStereoPanner();if(this.retro&&Td[t]){let[u,d,f]=Td[t];t=u,i*=d,e*=f}if(l.buffer=this.S[t],l.playbackRate.value=i,c.gain.value=e,h.pan.value=n,a){let u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=a,l.connect(u),u.connect(c)}else l.connect(c);c.connect(h),h.connect(this.sfxBus),l.start(o.currentTime+r)}note(t,e,i,{type:n="sine",when:r=0,pan:a=0,to:o=null,det:l=0}={}){if(!this.ctx)return;e*=2,this.retro&&(n=n==="sawtooth"?"square":n==="sine"?"triangle":n,l=0,n==="square"&&(e*=.45));let c=this.ctx,h=c.currentTime+r,u=c.createOscillator(),d=c.createGain(),f=c.createStereoPanner();if(u.type=n,u.detune.value=l,u.frequency.setValueAtTime(Fn(t),h),o!==null&&this.retro){let g=Math.max(2,Math.round(i*30));for(let _=1;_<=g;_++)u.frequency.setValueAtTime(Fn(t+(o-t)*_/g),h+i*_/g)}else o!==null&&u.frequency.exponentialRampToValueAtTime(Fn(o),h+i);d.gain.setValueAtTime(0,h),d.gain.linearRampToValueAtTime(e,h+.004),d.gain.exponentialRampToValueAtTime(6e-4,h+i),f.pan.value=a,u.connect(d),d.connect(f),f.connect(this.sfxBus),u.start(h),u.stop(h+i+.02)}limit(t,e){let i=performance.now();return i-(this.last[t]||0)<e?!0:(this.last[t]=i,!1)}get penta(){return this.music?.scale||[0,3,5,7,10]}get root(){return(this.music?.key||30)+48}duckMusic(t,e,i=.25){let n=this.music.out.gain,r=this.ctx.currentTime;n.cancelScheduledValues(r),n.setTargetAtTime(t,r,.015),n.setTargetAtTime(1,r+e,i)}orb(t,e,i){if(e){[0,7,12,19,24].forEach((o,l)=>this.note(this.root+o,.15,.5,{type:"triangle",when:l*.045,pan:i*.5})),this.hit("glass",.16,{rate:1.3});return}if(this.limit("orb",34))return;let n=t-1,r=n<15?n:10+[0,2,1,3,4,2][n%6],a=this.penta[r%5]+12*Math.floor(r/5);this.note(this.root+a,.2,.22,{pan:i}),this.note(this.root+a+12,.07,.11,{type:"triangle",pan:i}),this.note(this.root+a+24,.02,.05,{type:"square",pan:i})}near(t,e){this.hit("whoosh",.62,{rate:1.15*cs(.08)+t*.05,pan:e*.75}),this.note(this.root+12+this.penta[Math.min(4,t-1)],.13,.28,{type:"triangle",when:.03,pan:e*.3}),this.note(this.root+(t>1?24:19)+(t>1?this.penta[Math.min(4,t-1)]:0),.09,.32,{type:"triangle",when:.085,pan:e*.3})}mult(t,e){if(!t){this.note(this.root-5,.1,.3,{type:"triangle",to:this.root-12});return}let i=this.penta;[0,i[1],i[3],i[4],12,12+i[1],12+i[3]].slice(0,2+Math.min(5,e-1)).forEach((r,a)=>{this.note(this.root+r,.1,.45,{type:"sawtooth",when:a*.035,det:-6}),this.note(this.root+r,.1,.45,{type:"triangle",when:a*.035})}),this.hit("clap",.25,{rate:1.2})}overdrive(){this.hit("impact",1.15),this.hit("crash",.4,{rate:.8}),this.note(62,.24,1,{type:"sine",to:24});for(let[t,e]of[0,7,12,19,24].entries())for(let i of[-14,12])this.note(this.root-12+e,.075,1.1,{type:"sawtooth",det:i,when:t*.012,pan:i/20});this.duckMusic(.12,.16,.05)}odend(){this.note(this.root+12,.14,.6,{type:"sawtooth",to:this.root-24}),this.hit("whoosh",.5,{rate:.55})}ready_(){[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.15,.4,{type:"square",when:e*.07})),this.hit("riser",.28,{rate:2})}smash(t,e){this.limit("smash",40)||(this.hit("crunch",.75,{rate:cs(.12),pan:e}),this.hit("glass",.4,{rate:cs(.2),pan:e}),this.note(this.root-24+this.penta[t%5],.22,.2,{type:"triangle"}))}warn(t,e){if(!this.limit("warn",110))if(t==="mover")this.note(this.root+18,.12,.07,{type:"square",pan:e}),this.note(this.root+24,.12,.07,{type:"square",pan:e,when:.09});else if(t==="popup")for(let i of[0,.07,.14])this.note(this.root-11,.15,.05,{type:"square",pan:e,when:i});else this.note(this.root,.1,.24,{type:"sawtooth",to:this.root+13,pan:e})}jump(){this.hit("whoosh",.24,{rate:1.9*cs(.06)}),this.note(this.root-12,.09,.16,{type:"triangle",to:this.root})}pad(){this.hit("whoosh",.5,{rate:1.6}),[0,7,12].forEach((t,e)=>this.note(this.root+12+t,.09,.14,{type:"square",when:e*.035}))}land(){this.hit("softkick",.35,{rate:1.5})}slide(){this.hit("whoosh",.34,{rate:.95*cs(.06),cut:2600})}lane(t){this.limit("lane",60)||this.hit("whoosh",.13,{rate:2.3*cs(.08),pan:t*.35})}scrape(t){this.hit("crunch",.3,{rate:1.7*cs(.1),pan:t})}collide(){this.hit("impact",.85,{rate:1.25}),this.hit("crunch",.85,{rate:.75}),this.hit("glass",.4,{rate:.7}),this.duckMusic(.2,.35,.3)}death(){this.hit("impact",1.3,{rate:.8}),this.hit("crunch",1,{rate:.5}),this.hit("glass",.6,{rate:.5,when:.05}),this.note(50,.2,1.4,{type:"sawtooth",to:22}),this.music.stop(.9)}ghost(){this.note(this.root-12,.07,.4,{type:"sine",to:this.root-17})}shield(){[0,5,12].forEach((t,e)=>this.note(this.root+t,.1,.4,{when:e*.06,type:"triangle"}))}perfect(){let t=this.penta;[12,12+t[1],12+t[3],24,24+t[1]].forEach((e,i)=>this.note(this.root+e,.1,.5,{type:"triangle",when:i*.05,pan:(i-2)*.25})),this.hit("crash",.14,{rate:1.5})}approach(){this.hit("riser",.5,{rate:1.15}),this.note(this.root-12,.05,.9,{type:"sawtooth",to:this.root+7})}portal(){this.hit("impact",.9),this.hit("whoosh",.8,{rate:.6}),this.hit("glass",.2,{rate:1.5}),this.note(80,.1,.5,{to:36})}sector(){this.hit("impact",.6,{rate:1.1}),this.hit("riser",.3,{rate:1.6}),[0,12,19].forEach(t=>this.note(this.root+t,.09,.9,{type:"sawtooth"}))}best(){[0,7,12,16,19,24,28,31].forEach((t,e)=>this.note(this.root+t,.11,.8,{type:"triangle",when:e*.06,pan:Math.sin(e)*.5})),this.hit("crash",.35)}tick(t){this.note(this.root+(t?12:24),.12,.12,{type:"square"})}unlock(){[0,4,7,12,16].forEach((t,e)=>this.note(this.root+12+t,.09,.6,{type:"triangle",when:e*.07}))}hover(){this.limit("hover",35)||this.note(this.root+12,.035,.05,{type:"triangle"})}click(){this.hit("bell",.16,{rate:1.5}),this.hit("softkick",.3,{rate:1.8})}back(){this.hit("bell",.12,{rate:1})}launch(){this.hit("impact",.8),this.hit("whoosh",.7,{rate:.7}),this.hit("crash",.3)}update({running:t,speed:e,od:i,intensity:n}){if(!this.ctx)return;this.music.set(n,i,e),this.music.tick();let r=this.ctx.currentTime,a=t?1:0;this.eng.gain.setTargetAtTime(a*(.05+i*.03),r,.1),this.engF.frequency.setTargetAtTime(170+e*340+i*600,r,.1);for(let o of this.engO)o.frequency.setTargetAtTime(40+e*42+i*26,r,.1);this.wind.gain.setTargetAtTime(a*(.012+e*.05+i*.05),r,.12),this.windF.frequency.setTargetAtTime(500+e*1500+i*1400,r,.12)}};var zt=s=>Math.floor(s).toLocaleString("en-US"),Ad=20,rl=class{constructor(t){t.innerHTML=`
      <div class="h-tl"><div class="lab">SCORE</div><div class="h-score" data-h="score">0</div>
        <div class="h-best"><i data-h="bestbar"></i></div><div class="h-bestt" data-h="best"></div></div>
      <div class="h-tr"><div class="lab" data-h="sector">WORLD 1</div><div class="h-dist"><b data-h="dist">0</b><span>M</span></div></div>
      <div class="h-time" data-h="time"></div>
      <div class="h-bl"><div class="h-speed"><b data-h="speed">0</b><span>KM/H</span></div><div class="h-sbar"><i data-h="sbar"></i></div></div>
      <div class="h-br" data-h="cbox"><div class="h-mult" data-h="mult">x1</div><div class="h-combo"><b data-h="combo">0</b> COMBO</div>
        <div class="h-cbar"><i data-h="cbar"></i></div><div class="h-nbar"><i data-h="nbar"></i></div></div>
      <div class="h-od" data-h="od"><div class="h-odl"><span data-h="odl">OVERDRIVE</span><span class="h-shield" data-h="shield"></span></div>
        <div class="h-segs">${"<i></i>".repeat(Ad)}</div></div>
      <div class="h-gate" data-h="gate"><div></div><div></div></div><div class="h-hint" data-h="hint"></div><div class="h-banner" data-h="banner"></div><div class="h-pops" data-h="pops"></div><div class="h-toasts" data-h="toasts"></div><div class="h-frame"></div>`,this.root=t,this.e={},this.c={},t.querySelectorAll("[data-h]").forEach(e=>{this.e[e.dataset.h]=e}),this.segs=[...t.querySelectorAll(".h-segs i")],this.shown=0}txt(t,e){this.c[t]!==e&&(this.c[t]=e,this.e[t].textContent=e)}bar(t,e){e=Math.round(Math.max(0,Math.min(1,e))*400)/400,this.c["b"+t]!==e&&(this.c["b"+t]=e,this.e[t].style.transform=`scaleX(${e})`)}cls(t,e,i){let n=e+(t.dataset.h||"root");this.c[n]!==i&&(this.c[n]=i,t.classList.toggle(e,i))}reset(t,e){this.best=e,this.shown=0,this.e.pops.innerHTML="",this.e.banner.className="h-banner",this.e.banner.innerHTML="",this.hint(null),this.gate(null),this.e.time.style.display=t.mode.limit?"":"none",this.txt("best",e?`BEST ${zt(e)}`:"SET A RECORD"),this.cls(this.root,"zen",!!t.mode.zen),this.cls(this.root,"record",!1)}update(t,e){this.shown+=(t.score-this.shown)*(1-Math.exp(-e*14)),t.score-this.shown<2&&(this.shown=t.score);{let c=String(Math.floor(this.shown)),h=Math.max(0,8-c.length);this.c.score!==c&&(this.c.score=c,this.e.score.innerHTML=`<i>${"0".repeat(h)}</i>${c}`)}this.bar("bestbar",this.best?t.score/this.best:1),this.txt("dist",zt(t.dist)),this.txt("sector",t.mode.length?`${Ee[t.world].name}  ${Math.min(99,Math.floor(t.dist/t.mode.length*100))}%`:Ee[t.world].name),this.txt("speed",String(Math.round(Wn(t.speed)/3)*3)),this.bar("sbar",(Wn(t.speed)-250)/1100),this.txt("mult",`x${t.multTotal}`),this.txt("combo",String(t.combo));let i=t.mult,n=Hn[i-1],r=Hn[i];this.bar("nbar",r?(t.combo-n)/(r-n):1),this.bar("cbar",t.od>0?1:t.combo?t.comboT/$s:0),this.cls(this.e.cbox,"off",t.combo===0),this.cls(this.e.cbox,"low",t.combo>0&&t.od<=0&&t.comboT<1.3),this.c.tier!==i&&(this.c.tier=i,this.e.cbox.style.setProperty("--t",(i-1)/7));let a=t.od>0,o=a?t.od/Mi.time:t.energy/100,l=Math.ceil(o*Ad-.001);this.c.seg!==l&&(this.c.seg=l,this.segs.forEach((c,h)=>c.classList.toggle("on",h<l))),this.cls(this.root,"od",a),this.cls(this.e.od,"ready",!a&&t.energy>=100),this.cls(this.e.od,"ending",a&&t.od<1.5),this.txt("odl",a?`OVERDRIVE ${t.od.toFixed(1)}`:t.energy>=100?"PRESS E":"OVERDRIVE"),this.txt("shield",t.mode.shield?t.shield?"SHIELD UP":t.mode.regen?`SHIELD ${Math.floor(t.shieldT/t.mode.regen*100)}%`:"SHIELD LOST":""),this.cls(this.e.shield,"down",!!t.mode.shield&&!t.shield),t.mode.limit&&(this.txt("time",t.timeLeft.toFixed(t.timeLeft<10?1:0)),this.cls(this.e.time,"low",t.timeLeft<10))}bump(t){let e=this.e[t];e.classList.remove("bump"),e.offsetWidth,e.classList.add("bump")}pop(t,e,i,n,r=""){let a=this.e.pops;for(;a.childElementCount>5;)a.firstChild.remove();let o=document.createElement("div");o.className=`pop ${r}`,o.style.left=`${i}px`,o.style.top=`${n}px`,o.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,o.addEventListener("animationend",()=>o.remove()),a.append(o)}gate(t,e){let i=this.e.gate,n=t?t[0].id+t[1].id:"";this.c.gate!==n&&(this.c.gate=n,t&&t.forEach((r,a)=>{i.children[a].style.setProperty("--c",r.tint),i.children[a].innerHTML=`<b>${r.name}</b><span>${r.genre}</span>`}),i.classList.toggle("show",!!t)),t&&this.c.gside!==e&&(this.c.gside=e,i.children[0].classList.toggle("on",e===0),i.children[1].classList.toggle("on",e===1))}bannerOn(){return performance.now()<this.bannerT}banner(t,e,i="",n=""){this.bannerT=performance.now()+1050;let r=this.e.banner;r.style.setProperty("--c",n||"#fff"),r.className="h-banner",r.offsetWidth,r.innerHTML=`<b>${t}</b>${e?`<span>${e}</span>`:""}`,r.className=`h-banner show ${i}`}toast(t,e){let i=document.createElement("div");i.className="toast",i.innerHTML=`<b>${t}</b><span>${e}</span>`,i.addEventListener("animationend",()=>i.remove());let n=this.e.toasts;for(;n.childElementCount>2;)n.firstChild.remove();n.append(i)}hint(t){let e=t?t.key+t.text:"";this.c.hint!==e&&(this.c.hint=e,this.e.hint.innerHTML=t?`${t.key.split(" ").map(i=>`<kbd>${i}</kbd>`).join("")}<span>${t.text}</span>`:"",this.e.hint.classList.toggle("show",!!t))}};var Gv=[...ul,"levels"],Wv={O:"M19 7H53V60L41 73H7V20Z",V:"M5 0L30 71L55 0",E:"M56 7H7V73H56M9 40H46",R:"M7 80V7H42L53 18V35L44 45H9M33 45L54 80",D:"M7 7H39L53 21V59L39 73H7Z",I:"M7 0V80"};function qv(){let s=0,t="";return[..."OVERDRIVE"].forEach((e,i)=>{let n=e==="I"?14:60;t+=`<path d="${Wv[e]}" transform="translate(${s} 0)" stroke="url(#${i<4?"lg1":"lg2"})"/>`,s+=n+13}),`<svg class="logo" viewBox="-70 -6 690 92" role="img" aria-label="OVERDRIVE"><defs>
    <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset=".45" stop-color="#fff"/><stop offset="1" stop-color="#7defff"/></linearGradient>
    <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="80"><stop offset="0" stop-color="#ff8fcf"/><stop offset=".5" stop-color="#ff2f9a"/><stop offset="1" stop-color="#8a3dff"/></linearGradient>
    <mask id="cut" maskUnits="userSpaceOnUse" x="-80" y="-10" width="760" height="110"><rect x="-80" y="-10" width="760" height="110" fill="#fff"/><g fill="#000"><rect class="slit" x="-80" y="52" width="760" height="3.4"/><rect x="-80" y="61" width="760" height="2.2"/></g></mask></defs>
    <g transform="skewX(-14)" mask="url(#cut)"><g fill="none" stroke-width="14" stroke-linejoin="miter">${t}</g></g>
    <g transform="skewX(-14)" class="dash"><rect x="-52" y="18" width="46" height="5" fill="#19e3ff"/><rect x="-30" y="32" width="26" height="5" fill="#fff"/><rect x="-62" y="67" width="54" height="5" fill="#ff2f9a"/></g></svg>`}var Xv=[["GRAPHICS",[["quality","Quality","pick",Object.keys(Lr).map(s=>[s,Lr[s].name])],["dynamic","Adaptive resolution","bool"],["bloom","Bloom",0,1],["blur","Motion blur",0,1],["fov","Field of view",55,95],["fullscreen","Fullscreen","bool"],["fps","Show frame rate","bool"]]],["COMFORT",[["shake","Camera shake",0,1],["flash","Screen flashes",0,1]]],["RETRO",[["crt","CRT scanlines","bool"],["retro","Chiptune sound effects","bool"]]],["AUDIO",[["master","Master",0,1],["music","Music",0,1],["sfx","Effects",0,1]]],["CONTROLS",[["mouse","Mouse steering","bool"],["sens","Mouse sensitivity",.4,2],["rumble","Controller vibration","bool"]]]],$v=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`,Yv=s=>s>=3600?`${(s/3600).toFixed(1)} h`:`${Math.floor(s/60)} min`,al=class{constructor(t,e){this.root=t,this.api=e,this.screen=null,this.cat="env",this.stab="records",t.addEventListener("click",i=>{let n=i.target.closest("[data-act]");n&&this.act(n.dataset.act,n.dataset.v,n)}),t.addEventListener("mouseover",i=>{let n=i.target.closest(".nav");n&&n!==this.sel&&this.select(n)}),t.addEventListener("input",i=>{i.target.dataset.set&&this.slider(i.target)})}get d(){return this.api.save.data}show(t,e){this.screen=t,this.data=e,this.root.dataset.screen=t||"",this.root.innerHTML=t?`<div class="screen s-${t}">${this[t](e)}</div>`:"",this.sel=null;let i=this.root.querySelector(".nav.first")||this.root.querySelector(".nav");i&&(this.select(i,!0),i.scrollIntoView({block:"nearest"}))}refresh(t){let e=this.sel?.dataset,i=this.root.querySelector(".scroll")?.scrollTop;this.show(this.screen,this.data),this.root.firstChild?.classList.add("still");let n=this.root.querySelector(".scroll");if(n&&i&&(n.scrollTop=i),e&&t!==!1){let r=[...this.root.querySelectorAll(".nav")].find(a=>a.dataset.act===e.act&&a.dataset.v===e.v&&a.dataset.set===e.set);r&&this.select(r,!0)}}select(t,e){this.sel&&this.sel.classList.remove("sel"),this.sel=t,t.classList.add("sel"),e||this.api.audio.hover()}key(t){if(!this.screen)return!1;let e={ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1],ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0]}[t];if(e&&this.sel){if(e[0]&&this.sel.matches("input")){let l=this.sel;return l.value=+l.value+e[0]*(l.max-l.min)*.05,this.slider(l),!0}let i=this.sel.getBoundingClientRect(),n=i.x+i.width/2,r=i.y+i.height/2,a=null,o=1e9;for(let l of this.root.querySelectorAll(".nav")){if(l===this.sel)continue;let c=l.getBoundingClientRect(),h=c.x+c.width/2-n,u=c.y+c.height/2-r,d=h*e[0]+u*e[1],f=Math.abs(h*e[1])+Math.abs(u*e[0]);d>4&&d+f*(e[0]?4:.6)<o&&(!e[0]||f<40)&&(o=d+f*(e[0]?4:.6),a=l)}return a&&(this.select(a),a.scrollIntoView({block:"nearest"})),!0}return(t==="Enter"||t==="Space"||t==="NumpadEnter")&&this.sel?(this.screen==="over"&&performance.now()-this.shownAt<200||this.sel.matches("input")||this.sel.click(),!0):!1}act(t,e,i){let n=this.api,r=n.audio;if(t!=="play"&&t!=="resume"&&t!=="restart"&&(t==="back"||t==="menu"?r.back():r.click()),t==="mode"){if(this.d.mode===e){n.play();return}this.d.mode=e,n.save.write(),this.refresh()}else if(t==="cat")this.cat=e,n.prog.markSeen(e),n.save.write(),this.refresh(),n.preview(e);else if(t==="equip")n.prog.has(this.cat,e)?(this.d.equipped[this.cat]=e,n.save.write(),n.equip(this.cat),this.refresh()):(i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny"));else if(t==="diff")this.d.levelDiff=e,n.save.write(),this.refresh();else if(t==="deny"||t==="buy"&&!n.buy(e))i.classList.remove("deny"),i.offsetWidth,i.classList.add("deny");else if(t!=="buy")if(t==="stab")this.stab=e,this.refresh();else if(t==="toggle")this.d.settings[e]=!this.d.settings[e],n.settings(e),this.refresh();else if(t==="pick"){let[a,o]=e.split(":");this.d.settings[a]=o,n.settings(a),this.refresh()}else t==="wipe"?i.dataset.arm?(n.save.reset(),n.equip(),this.refresh()):(i.dataset.arm=1,i.textContent="PRESS AGAIN TO ERASE EVERYTHING"):n[t]?.(e)}slider(t){let e=t.dataset.set;this.d.settings[e]=+t.value,t.style.setProperty("--p",(t.value-t.min)/(t.max-t.min)),t.nextElementSibling.textContent=this.val(e,+t.value),this.api.settings(e)}val(t,e){return t==="fov"?`${Math.round(e)}\xB0`:`${Math.round(e*100)}%`}menu(){let{prog:t}=this.api,e=this.d.mode,i=t.bestFor(e),n=this.api.dailyInfo(),r=t.newCount,a=t.next({...this.d.totals,dist:0,score:0,time:0,near:0,perfect:0,overdrives:0,orbs:0,cleanDist:0,mode:""}),o=e==="levels",l=o?"Twelve fixed courses, one per world. Easy, Medium or Hard, three stars each.":e==="daily"?`Today: <em>${n.name}</em>. ${n.desc}.`:Gi[e].tag,c={classic:"CLASSIC",time:"TIME ATTACK",zen:"ZEN",daily:"DAILY",levels:"LEVELS"};return`<div class="col"><div class="brand">${qv()}</div>
      <button class="nav first play" data-act="play"><b>PLAY</b><span>${o?"LEVELS":Gi[e].name}</span></button>
      <div class="modes">${Gv.map(h=>`<button class="nav mode ${h===e?"on":""}" data-act="mode" data-v="${h}">${c[h]}</button>`).join("")}</div>
      <div class="mtag">${l}<br><span>${o?`${t.levelsDone()} of ${Ie.length} finished, ${t.starCount()} of ${Ie.length*9} stars`:i.score?`${e==="daily"?"Best today":"Your best"} <b>${zt(i.score)}</b> at ${zt(i.dist)} m`:"No score yet. Set the first one."}</span></div>
      <nav class="links"><button class="nav" data-act="garage">GARAGE${r?`<i>${r} NEW</i>`:""}</button><button class="nav" data-act="upgrades">UPGRADES<i class="fx">${zt(this.d.flux||0)} FLUX</i></button><button class="nav" data-act="stats">STATISTICS</button><button class="nav" data-act="settingsOpen">SETTINGS</button><button class="nav" data-act="quit">QUIT</button></nav></div>
      <div class="keys"><span><kbd>A</kbd><kbd>D</kbd> move</span><span><kbd>SPACE</kbd> jump</span><span><kbd>SHIFT</kbd> or <kbd>S</kbd> slide</span><span><kbd>E</kbd> OVERDRIVE</span><span>Controllers work too</span></div>
      ${a?`<div class="target"><div class="lab">NEXT TARGET</div><b>${a.a.name}</b><span>${a.a.desc}${this.reward(a.a)}</span></div>`:""}`}reward(t){return t.reward?`<em>Unlocks ${wi[t.reward[0]].items[t.reward[1]][0]} ${wi[t.reward[0]].name.toLowerCase()}</em>`:""}garage(){let{prog:t}=this.api,e=this.cat,i=this.d.equipped[e];return`<div class="col wide"><h1>GARAGE</h1>
      <div class="tabs">${Object.entries(wi).map(([n,r])=>{let a=Object.keys(r.items).some(o=>t.isNew(n,o));return`<button class="nav tab ${n===e?"on":""}" data-act="cat" data-v="${n}">${r.name}${a?"<i></i>":""}</button>`}).join("")}</div>
      <div class="items ${e==="env"?"many":""}">${Object.entries(wi[e].items).map(([n,[r,a]])=>{let o=t.has(e,n),l=Ks(e,n);return`<button class="nav item ${n===i?"on first":""} ${o?"":"locked"}" data-act="equip" data-v="${n}"><b>${r}</b><span>${o?a:l?`Locked: ${l.desc.toLowerCase()}`:"Locked: reach it through a portal"}</span><u>${n===i?"EQUIPPED":o?"EQUIP":"LOCKED"}</u></button>`}).join("")}</div>
      ${e==="env"?`<p class="note">Runs start here; portals take you onward. Now playing: ${Ed[i]} (${Ee[i].genre.toLowerCase()})</p>`:""}
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}stats(){let t=this.d.totals,e=this.stab==="records",i=qn.filter(a=>this.d.ach[a.id]).length,n=(a,o)=>`<div><dt>${a}</dt><dd>${o}</dd></div>`,r=e?`<table><thead><tr><th>MODE</th><th>SCORE</th><th>DISTANCE</th><th>COMBO</th><th>TOP SPEED</th></tr></thead><tbody>${ul.map(a=>{let o=this.d.best[a];return`<tr><th>${Gi[a].name}</th>${o?`<td>${zt(o.score)}</td><td>${zt(o.dist)} m</td><td>${zt(o.combo)}</td><td>${zt(o.speed)} km/h</td>`:'<td colspan="4" class="dim">Not raced yet</td>'}</tr>`}).join("")}</tbody></table>
      <dl>${n("Runs",zt(t.runs))}${n("Time raced",Yv(t.time))}${n("Distance",`${(t.dist/1e3).toFixed(1)} km`)}${n("Energy collected",zt(t.orbs))}${n("Prisms",zt(t.prisms))}${n("Near misses",zt(t.near))}${n("Perfect sequences",zt(t.perfect))}${n("OVERDRIVES",zt(t.overdrives))}${n("Hazards smashed",zt(t.smashes))}${n("Best smash chain",zt(t.bestSmash))}${n("Highest combo",zt(t.maxCombo))}${n("Daily courses",zt(Object.keys(this.d.daily).length))}</dl>`:`<div class="ach">${qn.map(a=>`<div class="${this.d.ach[a.id]?"got":""}"><b>${a.name}</b><span>${a.desc}${this.reward(a)}</span></div>`).join("")}</div>`;return`<div class="col xwide"><h1>STATISTICS</h1><div class="tabs"><button class="nav tab ${e?"on first":""}" data-act="stab" data-v="records">RECORDS</button><button class="nav tab ${e?"":"on first"}" data-act="stab" data-v="ach">ACHIEVEMENTS ${i}/${qn.length}</button></div>
      <div class="scroll">${r}</div><button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}settings(){let t=this.d.settings;return`<div class="col xwide"><h1>SETTINGS</h1><div class="scroll sets">${Xv.map(([e,i])=>`<section><h2>${e}</h2>${i.map(([n,r,a,o])=>`<div class="set"><label>${r}</label>${a==="bool"?`<button class="nav tog ${t[n]?"on":""}" data-act="toggle" data-v="${n}" role="switch" aria-checked="${!!t[n]}">${t[n]?"ON":"OFF"}</button>`:a==="pick"?`<div class="picks">${o.map(([l,c])=>`<button class="nav pick ${t[n]===l?"on":""}" data-act="pick" data-v="${n}:${l}">${c}</button>`).join("")}</div>`:`<input class="nav" type="range" tabindex="-1" aria-label="${r}" data-set="${n}" min="${a}" max="${o}" step="0.01" value="${t[n]}" style="--p:${(t[n]-a)/(o-a)}"><output>${this.val(n,t[n])}</output>`}</div>`).join("")}</section>`).join("")}
      <section><h2>DATA</h2><div class="set"><label>Scores, unlocks and statistics</label><button class="nav pick" data-act="wipe">ERASE PROGRESS</button></div></section></div>
      <button class="nav back first" data-act="back">BACK<kbd>ESC</kbd></button></div>`}pause(){return`<div class="center"><h1>PAUSED</h1><button class="nav first big" data-act="resume">RESUME</button><button class="nav big" data-act="restart">RESTART<kbd>R</kbd></button><button class="nav big" data-act="settingsOpen">SETTINGS</button>${this.data?.zen?'<button class="nav big" data-act="finish">FINISH RUN</button>':""}<button class="nav big" data-act="menu">MAIN MENU</button></div>`}levels(){let{prog:t}=this.api,e=this.d.levelDiff||"medium",i=Ie.map((r,a)=>({...r,i:a,open:t.levelOpen(a),r:this.d.levels[a]?.[e]})),n=this.lastLevel??Math.max(0,...i.filter(r=>r.open).map(r=>r.i));return`<div class="col xwide"><h1>LEVELS</h1>
      <div class="tabs">${Gn.map(r=>`<button class="nav tab ${r===e?"on":""}" data-act="diff" data-v="${r}">${Vn[r].name}</button>`).join("")}<span class="startot">${t.starCount()} / ${Ie.length*9} <s>&#9733;</s></span></div>
      <p class="note">${Vn[e].tag} Stars: finish, collect 70% of the energy, take no hits.</p>
      <div class="scroll lvscroll">${[0,12].map(r=>`<h2 class="circ">CIRCUIT ${r?"II":"I"}</h2><div class="levels">${i.slice(r,r+12).map(a=>{let o=Ee[a.world],l=a.r?.stars||[0,0,0];return`<button class="nav lvl ${a.open?"":"locked"} ${a.i===n?"first":""}" data-act="${a.open?"playLevel":"deny"}" data-v="${a.i}" style="--c:${o.tint}"><em>${a.i+1}</em><b>${a.name}</b><span>${a.open?`${o.name}  /  ${o.genre}`:"Finish the previous level"}</span><i>${l.map(c=>`<s class="${c?"on":""}">&#9733;</s>`).join("")}</i><u>${a.r?.score?zt(a.r.score):`${zt(a.len)} m`}</u></button>`}).join("")}</div>`).join("")}</div>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}upgrades(){let t=this.d,e=t.flux||0;return`<div class="col wide"><h1>UPGRADES</h1><div class="flux">FLUX <b>${zt(e)}</b></div>
      <div class="items ups">${ch.map((i,n)=>{let r=t.up[i.id]|0,a=r>=5,o=Fr[r];return`<button class="nav item ${n?"":"first"} ${a?"on":e<o?"locked":""}" data-act="buy" data-v="${i.id}"><b>${i.name}</b><span>${a?i.show(r):`${i.show(r)}  >  ${i.show(r+1)}`}</span><i>${[0,1,2,3,4].map(l=>`<s class="${l<r?"on":""}"></s>`).join("")}</i><u>${a?"MAX":`${zt(o)} FLUX`}</u></button>`}).join("")}</div>
      <p class="note">Every run earns FLUX; new level stars earn a bonus. Upgrades apply everywhere except the Daily Challenge, which stays the same for everyone.</p>
      <button class="nav back" data-act="back">BACK<kbd>ESC</kbd></button></div>`}over({run:t,res:e,unlocked:i,next:n,cause:r,flux:a=0,level:o=null}){let l=(_,p)=>`<div><dt>${_}</dt><dd>${p}</dd></div>`,c=e.previous-t.score,h=o?.got[0],u=o&&!h?`<div class="miss">${zt(t.dist)} of ${zt(Ie[o.i].len)} m</div>`:e.isBest?'<div class="pb">NEW PERSONAL BEST</div>':`<div class="miss">${c>0?`${zt(c)} short of your best`:"Matched your best"}</div>`,d=o?`LEVEL ${o.i+1} ${Ie[o.i].name}  /  ${Vn[o.diff].name}`:Gi[t.mode].name,f=o?`<div class="stars">${["FINISH","70% ENERGY","NO HITS"].map((_,p)=>`<div class="${o.got[p]?"on":""}" style="--i:${p}"><s>&#9733;</s><span>${_}</span></div>`).join("")}</div>`:"",g=o?`${o.next!==null?`<button class="nav first play" data-act="nextLevel"><b>NEXT LEVEL</b><span>${Ie[o.next].name}</span></button><div class="row"><button class="nav" data-act="restart">RETRY</button>`:'<button class="nav first play" data-act="restart"><b>RETRY</b><span>R</span></button><div class="row">'}<button class="nav" data-act="levelsOpen">LEVELS</button><button class="nav" data-act="menu">MAIN MENU</button></div>`:'<button class="nav first play" data-act="restart"><b>RACE AGAIN</b><span>SPACE</span></button><div class="row"><button class="nav" data-act="garage">GARAGE</button><button class="nav" data-act="upgrades">UPGRADES</button><button class="nav" data-act="menu">MAIN MENU</button></div>';return`<div class="center over ${e.isBest?"isbest":""}"><div class="lab">${r} / ${d}</div><div class="final" data-n="${t.score}">0</div>${u}
      <dl>${l("Distance",`${zt(t.dist)} m`)}${l("Max speed",`${zt(t.maxSpeed)} km/h`)}${l("Highest combo",zt(t.maxCombo))}${l("Near misses",t.near)}${l("Perfects",t.perfect)}${l("Time",$v(t.time))}</dl>
      ${f}<div class="fluxwin">+${zt(a)} FLUX</div>
      ${o?"":`<div class="route">${t.route.slice(-6).map(_=>`<span style="--c:${Ee[_].tint}">${Ee[_].name}</span>`).join("")}</div>`}
      ${i.length?`<div class="earned"><div class="lab">REWARDS EARNED</div>${i.map((_,p)=>`<div style="--i:${p}"><b>${_.name}</b><span>${_.desc}${this.reward(_)}</span></div>`).join("")}</div>`:""}
      ${n&&!o?`<div class="nexts"><span>Next: <b>${n.a.name}</b> ${n.a.desc}</span><i><u style="width:${Math.round(n.pct*100)}%"></u></i></div>`:""}
      ${g}</div>`}animateOver(){this.shownAt=performance.now();let t=this.root.querySelector(".final"),e=+t.dataset.n,i=performance.now(),n=()=>{if(!t.isConnected)return;let r=Math.min(1,(performance.now()-i)/380),a=1-(1-r)**4;t.textContent=zt(e*a),r<1&&requestAnimationFrame(n)};n(),setTimeout(()=>{t.isConnected&&(t.textContent=zt(e))},450)}bye(){return'<div class="center"><h1>SEE YOU OUT THERE</h1><p>Your progress is saved. You can close this window.</p><button class="nav first big" data-act="menu">BACK TO MENU</button></div>'}};var en=s=>document.getElementById(s),Kv={...Gi.zen,id:"attract",v0:70,vMax:70,gapScale:1.2},Rd=["menu","garage","stats","settings","bye","levels","upgrades"],ol={rush:["ORB RUSH","Grab every orb"],surge:["SURGE","Double score. Stay clean"],boost:["BOOST LANE","Hit every pad"]},Yc=class{constructor(){this.save=new Br,this.prog=new Yr(this.save),this.audio=new Nr,this.input=new zr,this.view=new el(en("view")),this.hud=new rl(en("hud")),this.ui=new al(en("ui"),{save:this.save,prog:this.prog,audio:this.audio,dailyInfo:()=>this.daily(),play:()=>this.play(),restart:()=>this.restart(),playLevel:t=>this.playLevel(+t),nextLevel:()=>this.playLevel(this.result.level.next,this.level.diff),levelsOpen:()=>{this.state==="over"&&this.attract(),this.go("levels")},upgrades:()=>this.go("upgrades"),buy:t=>this.buy(t),resume:()=>this.resume(),menu:()=>this.menu(),finish:()=>{this.ui.show(null),this.sim.alive=!1,this.finish("RUN COMPLETE")},garage:()=>{this.state==="over"&&this.attract(),this.go("garage")},stats:()=>this.go("stats"),settingsOpen:()=>{this.back=this.state,this.state="settings",this.ui.show("settings")},goBack:()=>this.goBack(),back:()=>this.goBack(),quit:()=>this.quit(),settings:t=>this.applySettings(t),equip:t=>{this.equip(),this.preview(t)},preview:t=>this.preview(t)}),this.state="menu",this.slowmo=1,this.slowT=0,this.frames=[],this.scaleUps=0,this.good=0,this.input.onKey=(t,e)=>this.key(t,e),this.input.onOverdrive=()=>this.trigger(),this.input.onMouseToggle=()=>{let t=this.save.data.settings;t.mouse=!t.mouse,this.applySettings("mouse"),this.hud.banner(t.mouse?"MOUSE STEERING":"KEYBOARD STEERING",t.mouse?"Click jumps, right-click slides":"")},addEventListener("resize",()=>this.view.resize()),addEventListener("pointerdown",()=>this.gesture(),!0),addEventListener("keydown",()=>this.gesture(),!0),addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.pause(),this.audio.suspend(document.hidden)}),document.addEventListener("fullscreenchange",()=>{!!document.fullscreenElement?navigator.keyboard?.lock?.(["Escape"]).catch(()=>{}):this.wantFS&&(this.wantFS=!1,this.save.data.settings.fullscreen=!1,this.save.write(),this.state==="settings"&&this.ui.refresh())}),document.addEventListener("pointerlockchange",()=>{!document.pointerLockElement&&this.save.data.settings.mouse&&this.pause()}),this.applySettings(),this.equip(),this.attract(),this.ui.show("menu"),this.view.warm(),this.audio.init(),this.last=performance.now(),requestAnimationFrame(t=>this.loop(t)),requestAnimationFrame(()=>en("boot").classList.add("off"))}gesture(){let t=!this.audio.ready||this.audio.ctx.state!=="running";this.audio.init(),t&&this.audio.ready&&!this.audio.music.on&&this.startMenuMusic(),this.gestured||(this.gestured=!0,this.setFullscreen(this.save.data.settings.fullscreen))}setFullscreen(t){t&&!document.fullscreenElement?document.documentElement.requestFullscreen?.({navigationUI:"hide"}).then(()=>{this.wantFS=!0}).catch(()=>{}):!t&&document.fullscreenElement&&(this.wantFS=!1,document.exitFullscreen())}applySettings(t){let e=this.save.data.settings;(!t||["quality","blur","bloom","shake","flash","fov"].includes(t))&&(t==="quality"&&(this.view.scale=1,this.scaleUps=0),this.view.configure(e)),(!t||["master","music","sfx"].includes(t))&&this.audio.setVolumes({master:e.master,music:e.music,sfx:e.sfx}),t==="fullscreen"&&this.setFullscreen(e.fullscreen),t==="dynamic"&&!e.dynamic&&this.view.setScale(1),this.view.post.u.uCRT.value=e.crt===!1?0:1,this.audio.retro=e.retro!==!1,this.input.mouseOn=e.mouse,this.input.sens=e.sens,this.input.rumbleOn=e.rumble!==!1,en("fps").style.display=e.fps?"block":"none",t&&(clearTimeout(this.saveT),this.saveT=setTimeout(()=>this.save.write(),200))}equip(){let t=this.save.data.equipped;for(let e in t)(!wi[e].items[t[e]]||!this.prog.has(e,t[e]))&&(t[e]=Object.keys(wi[e].items)[0]);this.view.equip(t),this.audio.ready&&this.audio.music.song&&Rd.includes(this.state)&&this.startMenuMusic(!1)}startMenuMusic(t=!0){if(!this.audio.ready)return;let e=this.audio.music;e.setSong(this.save.data.equipped.env),e.muffle(!1),e.start("menu",{restart:t})}daily(){let t=hs(),e=dh(`OVERDRIVE-${t}`),i=dl[e%dl.length];return{key:t,seed:e,...i,mod:i}}attract(){this.sim=new Ys({...Kv},Math.random()*1e9|0),this.sim.dist=30,this.sim.boost=0,this.bot=new ps,this.view.reset(),this.view.env.set(this.save.data.equipped.env),this.input.attach(null),this.hudOn(!1),this.slowT=0}go(t){this.state=t,this.ui.show(t),document.body.classList.remove("racing")}menu(){let t=this.state;this.attract(),this.go("menu"),(!["garage","stats","settings","bye"].includes(t)||!this.audio.music?.on)&&this.startMenuMusic()}goBack(){if(this.state==="settings"&&this.back==="pause"){this.state="pause",this.ui.show("pause",{zen:this.sim.mode.zen});return}this.go("menu"),this.audio.ready&&!this.audio.music.on&&this.startMenuMusic()}hudOn(t){en("hud").classList.toggle("show",t)}play(){let t=this.save.data,e=t.mode;if(e==="levels"){this.level=null,this.go("levels");return}let i={...Gi[e]},n=Math.random()*2**31|0;if(this.level=null,e==="daily"){let r=this.daily();r.mod.apply(i),n=r.seed}else fl(i,t.up);this.run(i,n,t.equipped.env)}playLevel(t,e=this.save.data.levelDiff){this.level={i:t,diff:e},this.ui.lastLevel=t,this.run(fl(ah(t,e),this.save.data.up),lh(t),Ie[t].world)}restart(){this.level?this.playLevel(this.level.i,this.level.diff):this.play()}run(t,e,i){let n=this.save.data,r=t.id,a=this.level;this.sim=new Ys(t,e,i),this.bot=null,this.state="play",this.ui.show(null),document.body.classList.add("racing");let o=a?this.prog.levelBest(a.i,a.diff):this.prog.bestFor(r);if(this.best=o.score,this.beaten=!1,this.earned=[],this.checkT=0,this.tickN=11,this.slowT=0,this.lastHint=null,this.env=i,n.envs.includes(i)||n.envs.push(i),this.gateNear=0,this.view.reset(),this.view.env.set(this.env),this.view.env.floor.u.uPB.value=o.dist>60?o.dist:-1,this.hud.reset(this.sim,o.score),this.hud.update(this.sim,1),this.hudOn(!0),this.input.attach(this.sim),n.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}if(this.view.fx.punch=1.6,this.view.flash(this.view.env.target.a,.25),this.view.shake(.35),this.audio.ready){let l=this.audio.music;l.setSong(this.env),l.muffle(!1),l.start(t.zen?"zen":"game"),this.audio.launch()}a?this.hud.banner(Ie[a.i].name,`LEVEL ${a.i+1}  ${Vn[a.diff].name}  ${Ie[a.i].intro}`):r==="daily"?this.hud.banner(this.daily().name,this.daily().desc):this.hud.banner(t.name,o.score?`Beat ${zt(o.score)}`:"")}pause(){this.state==="play"&&(this.state="pause",this.input.clear(),this.input.sim=null,this.ui.show("pause",{zen:this.sim.mode.zen}),document.body.classList.remove("racing"),document.exitPointerLock?.(),this.audio.ready&&this.audio.music.muffle(!0))}resume(){if(this.state==="pause"){if(this.state="play",this.ui.show(null),this.input.attach(this.sim),document.body.classList.add("racing"),this.slow(.6,.35),this.save.data.settings.mouse)try{document.documentElement.requestPointerLock?.()?.catch?.(()=>{})}catch{}this.audio.ready&&this.audio.music.muffle(!1)}}slow(t,e){this.slowmo=t,this.slowT=this.slowDur=e}trigger(){this.state==="play"&&!this.sim.overdrive()&&this.sim.od<=0&&this.hud.bump("odl")}finish(t){let e=this.prog.snapshot(this.sim,this.env,!0),i=this.prog.check(e);this.earned.push(...i);let n=this.level?this.prog.commitLevel(e,this.level,this.sim):null,r=n?{isBest:n.isBest,previous:n.previous}:this.prog.commit(e);n&&this.earned.push(...this.prog.check(e));let a=hh(e)+(n?n.bonus:0);this.save.data.flux+=a,this.save.write(),this.result={run:e,res:r,unlocked:this.earned,next:this.prog.next(e),cause:t,flux:a,level:n},this.input.attach(null),this.state="dying",this.dyingT=this.sim.over||t==="RUN COMPLETE"?.3:.5,document.exitPointerLock?.()}showOver(){if(this.state="over",this.hudOn(!1),document.body.classList.remove("racing"),this.ui.show("over",this.result),this.ui.animateOver(),this.audio.ready){let t=this.audio.music;t.start("menu"),t.muffle(!1),this.result.res.isBest?this.audio.best():this.result.unlocked.length&&this.audio.unlock()}}buy(t){let e=this.save.data,i=e.up[t]|0,n=Fr[i];return i>=5||e.flux<n?(this.audio.back(),!1):(e.flux-=n,e.up[t]=i+1,this.save.write(),this.audio.unlock(),this.ui.refresh(),!0)}quit(){this.save.write(),this.go("bye"),this.audio.music?.stop(.4),document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),setTimeout(()=>window.close(),250)}preview(t){if(this.state!=="garage")return;let e=this.sim.p,i=this.view;if(t==="od"&&(this.sim.energy=100,this.sim.od=0,this.sim.overdrive(),this.sim.od=2.4),t==="fx")for(let n=0;n<3;n++)setTimeout(()=>i.on({type:"orb",prism:!0,o:{px:e.x+(n-1)*1.1,py:1.2}},this.sim),n*130)}key(t){let e=this.state;return t==="F11"?!0:t==="Escape"?(e==="play"?this.pause():e==="pause"?this.resume():e==="over"?this.level?this.ui.act("levelsOpen"):this.menu():["garage","stats","settings","bye","levels","upgrades"].includes(e)&&(this.audio.back(),this.goBack()),!0):t==="KeyR"&&["over","dying","pause"].includes(e)?(this.restart(),!0):e==="play"?!1:e==="dying"?!0:this.ui.key(t)}events(){let t=this.sim,e=this.state==="play",i=this.audio,n=this.hud,r=this.view;for(let a of t.events){if(!e&&a.type==="portal")continue;if(!e&&this.bot){["orb","smash","overdrive","odend","jump","land"].includes(a.type)&&(a.type==="overdrive"&&i.overdrive?.call(i.ready?i:{hit(){},note(){},duckMusic(){}}),r.on(a,t));continue}r.on(a,t);let o=innerWidth*Math.max(.12,Math.min(.88,r.scr(0))),l=innerHeight*(1-r.scr(1))-innerHeight*.13,c=Math.max(-.8,Math.min(.8,t.p.x/6));if(i.ready)switch(a.type){case"orb":i.orb(a.streak,a.prism,c);break;case"near":i.near(a.streak,a.side);break;case"mult":i.mult(a.up,a.mult);break;case"overdrive":i.overdrive();break;case"odend":i.odend();break;case"ready":i.ready_();break;case"smash":i.smash(a.n,c);break;case"warn":i.warn(a.o.type==="mover"||a.o.type==="crusher"?"mover":a.o.type==="popup"||a.o.type==="drop"?"popup":"shift",Math.max(-.9,Math.min(.9,a.x/5)));break;case"jump":i.jump();break;case"land":i.land();break;case"slide":i.slide();break;case"lane":i.lane(a.dir);break;case"scrape":i.scrape(a.side*-.7);break;case"hit":i.collide();break;case"ghost":i.ghost();break;case"death":i.death();break;case"shield":i.shield();break;case"perfect":i.perfect();break;case"event":i.sector();break;case"eventEnd":a.ok&&i.unlock();break;case"pad":i.pad();break;case"portal":i.portal(),i.music.travel(a.world);break}switch(a.type){case"orb":a.prism&&n.pop("PRISM",`+${zt(a.pts)}`,o,l,"prism");break;case"near":n.pop(a.streak>1?`NEAR MISS x${a.streak}`:"NEAR MISS",`+${zt(a.pts)}`,o+a.side*innerWidth*.06,l,"near");break;case"mult":a.up&&n.bump("mult");break;case"perfect":n.pop("PERFECT",`+${zt(a.pts)}`,innerWidth/2,innerHeight*(n.bannerOn()?.44:.3),"perfect");break;case"event":n.banner(ol[a.name][0],ol[a.name][1],"event","#ffd45c");break;case"eventEnd":n.banner(a.ok?`${ol[a.name][0]} CLEAR`:`${ol[a.name][0]} OVER`,a.ok?`+${zt(a.pts)}  ${a.got} of ${a.of}`:`${a.got} of ${a.of}`,a.ok?"event":"",a.ok?"#ffd45c":"");break;case"pad":n.bump("mult");break;case"overdrive":n.banner("OVERDRIVE","","od");break;case"odend":a.smashed>3&&n.banner(`${a.smashed} SMASHED`,"OVERDRIVE complete","good");break;case"smash":a.pts&&n.pop(`SMASH ${a.n}`,`+${zt(a.pts)}`,o+(Math.random()-.5)*160,l-20,"smash small");break;case"hit":n.pop(a.penalty?`-${a.penalty} SECONDS`:"SHIELD DOWN",a.lost>5?`${a.lost} combo lost`:"",innerWidth/2,innerHeight*.36,"bad");break;case"portal":this.enterWorld(a);break;case"shield":n.pop("SHIELD RESTORED","",innerWidth/2,innerHeight*.4,"small");break;case"death":this.slow(.4,.3),this.finish("CRASHED");break;case"timeup":i.ready&&(i.music.stop(.6),i.sector()),this.finish("TIME UP"),this.coast();break;case"finish":i.ready&&(i.perfect(),i.portal()),n.banner("FINISH","","world",Ee[t.world].tint),this.finish("LEVEL COMPLETE"),this.coast();break}switch(a.type){case"hit":this.input.rumble(.7,220);break;case"death":this.input.rumble(1,450);break;case"overdrive":this.input.rumble(.45,350);break;case"near":this.input.rumble(.18,70);break;case"pad":this.input.rumble(.3,90);break;case"portal":case"finish":this.input.rumble(.4,220);break;case"scrape":this.input.rumble(.14,60);break}}t.events.length=0}enterWorld(t){let e=Ee[t.world],i=this.save.data,n=!i.envs.includes(e.id);this.env=e.id,this.hud.banner(e.name,`${e.genre}  +${zt(t.pts)}`,"world",e.tint),this.hud.gate(null),n&&(i.envs.push(e.id),this.save.write(),this.prog.viaPortal("env",e.id)&&this.hud.toast("NEW WORLD",`${e.name} unlocked as a start`))}gate(){let t=this.sim,e=t.portal.s-t.dist,i=e<t.speed*3;if(t.portal.finish){this.hud.gate(null);return}this.hud.gate(i?t.portal.worlds.map(n=>Ee[n]):null,t.portalSide),e<t.speed*1.1&&this.gateNear!==t.sector&&(this.gateNear=t.sector,this.audio.ready&&this.audio.approach())}coast(){let t=this.sim;t.over=!1,t.mode={...t.mode,zen:!0,limit:0},t.grace=1e9,t.od=0,this.bot=new ps}hints(){if(this.save.data.totals.runs>=3)return;let t=this.sim,e=t.gen.path.find(r=>r.end>t.dist),i=e?(e.s+e.end)/2-t.dist:1e9,n=null;t.energy>=100&&t.od<=0?n={key:"E",text:"OVERDRIVE"}:e&&t.od<=0&&i<t.speed*.95&&(e.action===Si&&t.p.ground&&i>t.speed*.12?n={key:"SPACE",text:"JUMP"}:e.action===bn&&t.p.slide<=0?n={key:"SHIFT",text:"SLIDE"}:!e.action&&e.lane!==t.p.lane&&t.gen.obstacles.some(r=>Math.abs(r.s-e.s)<1&&Math.abs(r.x-t.p.x)<r.hw)&&(n=e.lane<t.p.lane?{key:"A",text:"LEFT"}:{key:"D",text:"RIGHT"})),this.hud.hint(n)}loop(t){requestAnimationFrame(i=>this.loop(i));let e=Math.min(.05,Math.max(5e-4,(t-this.last)/1e3));this.perf(t-this.last),this.last=t,this.frame(e)}frame(t){this.input.poll(t);let e=this.sim,i=this.state,n=1;if(this.slowT>0){this.slowT-=t;let u=Math.max(0,this.slowT/this.slowDur);n=this.slowmo+(1-this.slowmo)*(1-Math.min(1,u*1.6))**2}let r=i==="pause"||i==="settings"&&this.back==="pause"?0:t*n;r>0&&(this.bot?this.bot.update(e):i==="play"&&this.input.update(t),e.alive?e.update(r):(e.speed*=Math.exp(-r*1.6),e.dist+=e.speed*r,e.gen.ensure(e.dist+340),e.gen.prune(e.dist-16)),Rd.includes(i)&&e.od<=0&&e.dist>6e4&&this.attract()),this.events(),this.state==="play"&&this.live(t),this.state==="dying"&&(this.dyingT-=t)<=0&&this.showOver();let a=this.state==="play",o=Math.min(1,Math.max(0,(e.speed-40)/75)),l=a?Math.min(1,e.dist/5200+(e.mult-1)*.055+.04):.1;this.audio.update({running:a||this.state==="dying",speed:a?o:.1,od:e.odBlend,intensity:l});let c=this.audio.ready&&this.audio.music.on?this.audio.music.pulse():0,h=["play","pause","dying","over"].includes(this.state)||this.state==="settings"&&this.back==="pause"?"game":this.state==="garage"?"garage":"menu";this.view.update(r,t,e,{mode:h,beat:c,intensity:l}),this.view.render()}live(t){let e=this.sim;if(this.hud.update(e,t),this.hints(),this.gate(),!this.beaten&&this.best>0&&e.score>this.best&&(this.beaten=!0,this.hud.cls(en("hud"),"record",!0),this.hud.txt("best","NEW RECORD"),this.hud.banner("NEW RECORD",`Old best ${zt(this.best)}`,"rec"),this.view.on({type:"best"},e),this.audio.ready&&this.audio.best()),e.mode.limit){let i=Math.ceil(e.timeLeft);i<=10&&i<this.tickN&&(this.tickN=i,this.audio.ready&&i&&this.audio.tick(i>3))}if((this.checkT+=t)>.4){this.checkT=0;for(let i of this.prog.check(this.prog.snapshot(e,this.env)))this.earned.push(i),this.hud.toast(i.name,i.reward?`Unlocked ${wi[i.reward[0]].items[i.reward[1]][0]}`:i.desc),this.audio.ready&&this.audio.unlock()}}perf(t){if(document.hidden||t>250){this.frames.length=0;return}if(this.frames.push(t),this.frames.length<90)return;let e=this.frames.reduce((r,a)=>r+a)/this.frames.length;this.frames.length=0;let i=this.save.data.settings,n=this.view;i.fps&&(en("fps").textContent=`${Math.round(1e3/e)} FPS  ${Math.round(n.scale*100)}%`),i.dynamic&&(e>19.5&&n.scale>.5?(n.setScale(Math.max(.5,n.scale*.85)),this.good=0):e<17.2&&n.scale<1&&++this.good>8&&this.scaleUps<2&&(this.scaleUps++,this.good=0,n.setScale(Math.min(1,n.scale/.85))))}};try{let s=new Yc;location.search.includes("debug")&&(window.game=s,window.Bot=ps,window.AudioRig=Nr)}catch(s){console.error(s),en("fail").style.display="grid",en("boot").remove()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
