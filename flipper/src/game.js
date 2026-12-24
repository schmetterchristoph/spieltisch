// Spielregeln von „Kirmesnacht“
import{Physics}from'./physics.js';import{LANE,FLIPS,LAMPS}from'./layout.js';import{Snd,SFX}from'./audio.js';import{fmt}from'./dmd.js';
export const GOALS=[['rampL','Achterbahn',3],['rampR','Wilde Maus',3],['spin','Kettenkarussell',40],['bump','Autoscooter',30],['ghost','Geisterbahn',1]];
const LG={rampL:'gRampL',rampR:'gRampR',spin:'gSpin',bump:'gBump',ghost:'gGhost'},SAY={rampL:'Achterbahn geschafft!',rampR:'Wilde Maus geschafft!',spin:'Karussell geschafft!',bump:'Autoscooter geschafft!'};
const pan=b=>(b.x-4.6)/6;
const KEY='spieltisch.flipper3d';
export const store={get(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}},set(o){try{localStorage.setItem(KEY,JSON.stringify({...this.get(),...o}))}catch(e){}}};
const DEF=[['MAX',2000000],['MIA',1200000],['TOM',700000],['LEA',400000],['BEN',200000]];
export const scores=()=>{const s=store.get().scores;return Array.isArray(s)?s:DEF};
export class Game{
 constructor(sc,dmd){this.sc=sc;this.d=dmd;this.ph=new Physics((...a)=>this.ev(...a));this.lamps={};this.tm=[];this.spinV=0;this.spinP=0;this.pull=0;this.ghostT=0;this.sling=[0,0];this.can=[1,1,1];this.nx=this.ny=0;this.gt=0;this.demo=true;this.state='demo';this.ps=[];this.cur=0;this.rel=[0,0];this.showT=0;this.resetTable();this.serve(true)}
 get p(){return this.ps[this.cur]}
 S(n,...a){if(!this.demo)SFX[n](...a)}
 after(t,f){this.tm.push({t,f})}
 say(t){if(!this.demo)Snd.say(t)}
 msg(...a){if(!this.demo)this.d.show(...a)}
 resetTable(){this.tm=[];this.setCans(1);this.multi=0;this.party=0;this.finale=false;this.jack={L:0,R:0};this.combo=0;this.comboT=0;this.saveT=0;this.queue=0;this.warn=0;this.warnT=0;this.tilt=false;this.ph.dead=false;this.ph.balls.length=0;this.held=0;this.orb=0;this.orbR=0}
 setCans(on){for(let i=0;i<3;i++){this.can[i]=on;this.ph.by['can'+i].on=!!on}this.setDoor(!on)}
 setDoor(o){this.door=o;this.ph.by.door.on=!o}
 // ---------- Ablauf ----------
 start(n){this.demo=false;this.state='play';this.d.q=[];this.d.cur=null;this.ps=Array.from({length:n},(_,i)=>({n:i+1,score:0,cnt:{rampL:0,rampR:0,spin:0,bump:0,ghost:0},done:{},locks:0,mult:1,lanes:[0,0,0],hearts:[0,0],hc:0,extra:0,xLit:false,kick:true,level:1}));this.cur=0;this.ball=1;this.S('start');Snd.music('play');this.newBall(true);}
 newBall(first){this.resetTable();const p=this.p;p.mult=1;p.lanes=[0,0,0];p.kick=true;p.bn=0;this.state='play';this.skill=Math.random()*3|0;this.skillOn=true;this.scored=false;this.sc.giT=1;this.serve();Snd.music('play');
  if(this.ps.length>1){this.msg('SPIELER '+p.n,'KUGEL '+this.ball,2.2,'rays',3);this.say('Spieler '+p.n)}else this.msg(first?'LOS GEHT\'S!':'KUGEL '+this.ball,first?'KNOPF HALTEN UND LOSLASSEN':'TRIFF DIE BLINKENDE BAHN',2.4,'rays',3)}
 serve(auto){const b=this.ph.add(LANE.x,LANE.y);b.auto=auto?.9:0}
 addBalls(n){this.queue=Math.max(this.queue,Math.min(this.queue+n,4-this.held-this.ph.balls.length))} // höchstens 4 Kugeln gleichzeitig
 add(v){const p=this.p;if(this.demo||!p||this.tilt||this.state!=='play')return 0;v=Math.round(v*(this.party?2:1));p.score+=v;this.scored=true;return v}
 bonus(n){if(!this.demo)this.p.bn=(this.p.bn||0)+n}
 goal(k,n=1){const p=this.p,g=GOALS.find(q=>q[0]===k);if(this.demo||p.done[k]||this.tilt)return;p.cnt[k]+=n;if(p.cnt[k]>=g[2]){p.done[k]=1;const v=this.add(250000);this.msg(g[1],'GESCHAFFT!  +'+fmt(v),2.6,'fire',4);this.S('done');this.showT=1.6;for(let i=0;i<5;i++)this.after(i*.25,()=>this.sc.firework());if(SAY[k])this.say(SAY[k]);
   if(GOALS.every(q=>p.done[q[0]]))this.after(2.6,()=>{this.msg('FINALE!','AB IN DIE GEISTERBAHN',3,'rays',5);this.say('Finale! Ab in die Geisterbahn!');this.S('siren');this.setCans(0)})}}
 finaleReady(){return!this.demo&&this.p&&!this.party&&GOALS.every(q=>this.p.done[q[0]])}
 // ---------- Ereignisse aus der Physik ----------
 ev(t,b,a,c,dy){const s=this.sc,P=pan(b),D=this.demo;
  if(t==='wall'){this.S('wall',a,P);return}if(t==='flipball'){this.S('flipBall',a,P);return}if(t==='ballball'){this.S('metal',a,P);return}if(t==='land'){this.S('land',P);return}
  if(t==='kick'){if(a.startsWith('bump')){const i=+a[4];s.hitBump(i);this.S('bumper',i,P);this.add(1000);this.lukas=Math.min(1,(this.lukas||0)+.13);if(this.lukas>=1){this.lukas=0;this.S('knock');this.msg('HAU DEN LUKAS!','+'+fmt(this.add(50000)),1.6,'rays',2)}this.goal('bump');this.bonus(200)}
   else{const i=a==='slingL'?0:1;this.sling[i]=1;s.light(3+i,i?6.7:2.5,5.3,.8,i?'#30a0ff':'#ff3050',4);s.burst(b.x,b.y,.4,'#ffffff',6,5);this.S('sling',P);this.add(500)}return}
  if(t==='hit'){if(a.startsWith('can')){if(c>3)this.canDown(+a[3],b)}else if(a.startsWith('heart'))this.heart(a[5]==='L'?0:1,b);else if(a==='door'){this.S('metal',c,P)}else if(a==='gate')this.S('metal',Math.min(8,c),P);else this.S('wall',c,P);return}
  if(t==='sensor')return this.sensor(b,a);
  if(t==='railin'){this.S('railin',P);return}if(t==='railback'){this.S('wall',9,P);return}
  if(t==='crest')return this.ramp(a,b);if(t==='railend'){this.S('land',P);return}
  if(t==='ghost')return this.ghostHit(b);if(t==='drain')return this.drain(b)}
 canDown(i,b){if(!this.can[i])return;this.can[i]=0;this.ph.by['can'+i].on=false;this.S('can',pan(b));this.add(5000);this.sc.burst(4+i*.6,10.8,.5,['#ffffff','#ffd040','#ff4060'],10,6);
  if(this.can.every(k=>!k)){this.setDoor(true);this.S('door');this.msg('TOR IST OFFEN','AB IN DIE GEISTERBAHN',2.2,'ghost',2);this.say('Das Tor ist offen!');this.add(25000)}else this.msg('DOSE!','NOCH '+this.can.filter(Boolean).length,1,'',1)}
 heart(i,b){const p=this.p;this.S('heart',pan(b));this.sc.light(5+i,i?7.7:1.5,11,.6,'#ff40a0',4);this.add(3000);if(this.demo)return;p.hearts[i]=1;if(p.hearts[0]&&p.hearts[1]){p.hearts=[0,0];p.hc++;p.kick=true;if(p.hc===2||p.hc%5===0){p.xLit=true;this.msg('EXTRAKUGEL','TRIFF DIE WILDE MAUS',2.4,'heart',3);this.say('Extrakugel wartet!')}else this.msg('LEBKUCHENHERZ','+'+fmt(this.add(30000)),1.6,'heart',2)}}
 sensor(b,id){const p=this.p,P=pan(b);
  if(id==='spin'||id==='orbR'){const L=id==='spin',up=b.vy>0;if(L){this.spinV=Math.min(40,Math.abs(b.vy)*1.5);this.spinPan=P}
   if(up){this[L?'orb':'orbR']=this.gt}else{const o=L?this.orbR:this.orb;if(o&&this.gt-o<2.6){this.orb=this.orbR=0;this.shot('orbit',15000,L?'KARUSSELL':'KARUSSELL',b);if(!L)this.goal('spin',5)}}return}
  if(id.startsWith('top')){const i=+id[3];this.S('lane',i);if(this.demo)return;
   if(this.skillOn){this.skillOn=false;if(i===this.skill){this.msg('VOLLTREFFER!','+'+fmt(this.add(75000)),2,'rays',3);this.S('done');this.say('Volltreffer!');this.showT=1}}
   this.add(2000);p.lanes[i]=1;if(p.lanes.every(Boolean)){p.lanes=[0,0,0];if(p.mult<5){p.mult++;this.msg('BONUS '+p.mult+'X','',1.6,'rays',2);this.S('save')}else this.msg('BAHNEN','+'+fmt(this.add(50000)),1.4,'',2)}return}
  if(id==='inL'||id==='inR'){this.S('inlane',P);this.add(1000);return}
  if(id==='kick'&&b.vy<0){if(this.demo||p.kick&&!this.tilt){if(!this.demo)p.kick=false;b.vx=.2;b.vy=36;b.y+=.1;this.S('eject');this.sc.burst(.4,3,.4,'#40ff80',14,6);this.msg('GERETTET!','',1.1,'',2)}return}
  if(id==='outL'||id==='outR')this.add(5000)}
 shot(k,v,name,b){this.combo=this.comboT>0?this.combo+1:1;this.comboT=5;const w=this.add(v*this.combo);if(this.combo>1){this.msg(this.combo+'ER KOMBO','+'+fmt(w),1.6,'rays',2);if(this.combo===3)this.say('Super Kombo!')}else this.msg(name,'+'+fmt(w),1.5,k==='orbit'?'spin':'coaster',1);this.bonus(1000);return w}
 ramp(n,b){const P=pan(b),k='ramp'+n;this.S('coaster',P);this.sc.flash=Math.max(this.sc.flash,.6);this.sc.light(7,n==='L'?2.2:7,14.5,2,n==='L'?'#ff4050':'#ff40d0',6,2.5);if(this.demo)return;const p=this.p;this.skillOn=false;
  if(this.multi&&this.jack[n]){this.jack[n]=0;const v=this.add(this.finale?300000:150000);this.jackpot('JACKPOT!',v);if(!this.jack.L&&!this.jack.R)this.super=true;return}
  if(n==='R'&&p.xLit){p.xLit=false;p.extra++;this.msg('EXTRAKUGEL!','',2.6,'heart',5);this.S('extra');this.say('Extrakugel!');this.showT=1.5}
  else this.shot(k,25000,n==='L'?'ACHTERBAHN':'WILDE MAUS',b);this.goal(k)}
 jackpot(t,v){this.msg(t,fmt(v),2.4,'fire',5);this.S('jackpot');Snd.duck(1.8);this.say(t==='JACKPOT!'?'Jackpot!':'Superjackpot!');this.sc.flash=1;this.sc.kick(.18);this.showT=1.8;for(let i=0;i<7;i++)this.after(i*.2,()=>this.sc.firework())}
 ghostHit(b){this.ph.remove(b);this.held++;this.ghostT=2.2;this.sc.flash=.7;this.sc.light(8,4.6,10.6,1.2,'#40ff80',9,1.2);this.S('ghost');const p=this.p;let wait=1.7;
  if(!this.demo&&!this.tilt){this.skillOn=false;
   if(this.finaleReady()){this.startMulti(true);wait=2.6}
   else if(this.multi){if(this.super){this.super=false;this.jack={L:1,R:1};this.jackpot('SUPERJACKPOT',this.add(400000))}else this.msg('BUH!','+'+fmt(this.add(15000)),1.4,'ghost',2);wait=1.2}
   else{p.locks++;if(p.locks>=2){p.locks=0;this.startMulti(false);wait=2.8}else{this.msg('KUGEL GEFANGEN','NOCH 1 BIS MULTIBALL',2.2,'ghost',3);this.say('Hu hu hu! Kugel gefangen!');this.add(50000)}}}
  this.after(wait,()=>{this.held--;const s=Math.random()<.5?-1:1;this.ph.add(4.6,10.32,s*(2.3+Math.random()*.9),-12);this.S('eject');this.sc.kick(.06);this.sc.burst(4.6,10.6,.4,'#60ff90',16,7);if(!this.finaleReady()&&!this.multi)this.after(1,()=>{this.setCans(1);this.S('cansUp')})})}
 startMulti(fin){this.multi=1;this.finale=fin;this.super=false;this.jack={L:1,R:1};this.S('siren');if(fin){this.party=1;this.msg('KIRMES-FINALE','ALLES ZÄHLT DOPPELT!',3,'fire',6);this.say('Kirmesfinale! Alles zählt doppelt!');this.addBalls(3);this.saveT=45}else{this.goal('ghost');this.msg('GEISTERSTUNDE','TRIFF DIE RAMPEN',3,'ghost',6);this.say('Geisterstunde! Multiball!');this.addBalls(2);this.saveT=22;this.party=0}this.showT=2.5;Snd.duck(2.5);Snd.music('multi');this.setDoor(true);for(let i=0;i<3;i++){this.can[i]=0;this.ph.by['can'+i].on=false}}
 endMulti(){const f=this.finale;this.multi=0;this.party=0;this.finale=false;this.super=false;Snd.music('play');this.setCans(1);this.S('cansUp');if(f&&this.p){const p=this.p;p.level++;p.done={};for(const k in p.cnt)p.cnt[k]=0;this.msg('RUNDE '+p.level,'ALLE ATTRAKTIONEN NEU',2.5,'rays',3)}}
 drain(b){if(this.demo){if(!this.ph.balls.length&&!this.held)this.after(.6,()=>this.serve(true));return}
  const left=this.ph.balls.length+this.held+this.queue;if(!this.tilt&&this.state==='play'&&(this.saveT>0||!this.scored)){this.addBalls(1);if(!this.multi){this.msg('KUGEL GERETTET','NOCHMAL SCHIESSEN',2,'',4);this.S('save');this.say('Kugel gerettet!');this.saveT=Math.min(this.saveT,4)}return}
  if(this.multi&&left<=1){this.S('drain');this.endMulti();return}if(left>0)return;this.endBall()}
 endBall(){this.state='bonus';Snd.music('');this.S('drain');this.sc.giT=.25;const p=this.p,t=this.tilt;let i=0;const tot=t?0:Math.round(((p.bn||0)+Object.keys(p.done).length*20000)*p.mult);
  if(!tot){this.after(t?2.2:1.4,()=>this.next());if(!t)this.msg('SCHADE!','',1.3,'',4);return}
  const n=14,step=()=>{i++;this.S('bonus',i);this.d.cur=null;this.msg('BONUS '+(p.mult>1?p.mult+'X':''),fmt(tot*i/n),1,'count',5);if(i<n)this.after(.07,step);else{p.score+=tot;this.S('knock');this.after(1.1,()=>this.next())}};this.after(.7,step)}
 next(){const p=this.p;if(p.extra>0){p.extra--;this.newBall();this.msg('EXTRAKUGEL','SPIELER '+p.n+' NOCHMAL',2.4,'heart',5);return}
  if(this.cur<this.ps.length-1)this.cur++;else{this.cur=0;this.ball++}if(this.ball>3)return this.over();this.newBall()}
 over(){this.state='over';this.ph.balls.length=0;this.sc.giT=.8;this.S('over');this.say('Spiel vorbei!');this.d.cur=null;this.msg('SPIEL VORBEI','',2.4,'',6);this.after(2.4,()=>{this.rank=this.ps.slice().sort((a,b)=>b.score-a.score);this.todo=this.rank.filter(p=>scores().length<8||p.score>scores()[scores().length-1][1]);this.askName()})}
 askName(){const p=this.todo.shift();if(p&&p.score>0){this.state='name';this.nameP=p;this.S('extra');this.onName&&this.onName(p)}else{this.state='result';this.onResult&&this.onResult(this.rank)}}
 setName(n){const l=scores().concat([[n,this.nameP.score]]).sort((a,b)=>b[1]-a[1]).slice(0,8);store.set({scores:l});this.askName()}
 toDemo(){this.resetTable();this.demo=true;this.state='demo';this.ps=[];this.sc.giT=1;this.spinV=0;Snd.music('attract');this.d.cur=null;this.serve(true)}
 // ---------- Bedienung ----------
 flip(i,on){const f=this.ph.fl[i];if(f.held===on)return;f.held=on;if(this.demo)return;if(this.ph.dead)return;SFX[on?'flipUp':'flipDown'](i?.4:-.4);if(on&&this.p&&this.state==='play'){const L=this.p.lanes;if(this.skillOn)this.skill=(this.skill+(i?1:2))%3;else if(i)L.unshift(L.pop());else L.push(L.shift())}}
 laneBall(){return this.ph.balls.find(b=>!b.auto&&this.ph.inLane(b))}
 pullStart(){if(this.state==='play'&&this.laneBall())this.pulling=true}
 pullEnd(){if(!this.pulling)return;this.pulling=false;const b=this.laneBall(),k=this.pull;if(b){b.vy=12+k*27+Math.random();this.S('launch',k);this.sc.kick(.05*k);if(this.saveT<=0)this.saveT=17}}
 nudge(dx,dy){if(this.state!=='play'||this.tilt||this.laneBall())return;this.ph.nudge(dx*4.5,dy*4.5);this.nx=dx*.35;this.ny=dy*.35;this.S('wall',14,0);this.warn++;this.warnT=2.5;if(this.warn===3||this.warn===4){this.msg('VORSICHT!','NICHT SO DOLL RÜTTELN',1.4,'',5);this.S('warn')}else if(this.warn>4){this.tilt=true;this.ph.dead=true;this.multi=0;this.party=0;this.queue=0;this.saveT=0;this.sc.giT=0;this.d.cur=null;this.msg('TILT','',5,'',9);this.S('tilt');Snd.music('')}}
 // ---------- Zeitschritt ----------
 update(dt){this.gt+=dt;const T=this.tm;for(let i=T.length-1;i>=0;i--)T[i].t-=dt;for(;;){const i=T.findIndex(e=>e.t<=0);if(i<0)break;const[e]=T.splice(i,1);e.f();if(this.tm!==T)break}
  if(this.demo)this.bot();
  this.ph.step(dt);const B=this.ph.balls;
  // automatischer Abschuss
  for(const b of B)if(b.auto){if(this.ph.inLane(b)){b.auto-=dt;if(b.auto<=0){b.auto=this.demo?.9:.8;b.vy=33+Math.random()*4;this.S('launch',.9)}}}
  if(this.queue>0){this.qT=(this.qT||0)-dt;if(this.qT<=0&&!B.some(b=>b.x>9.2&&b.y<15)&&B.length+this.held<4){this.queue--;this.qT=1.1;this.serve(.5)}}
  if(!this.demo&&this.state==='play'){const waiting=B.length===1&&this.laneBall();if(!waiting&&this.saveT>0)this.saveT-=dt;if(waiting&&this.saveT>0&&!this.scored)this.saveT=0}
  this.comboT-=dt;this.warnT-=dt;if(this.warnT<=0&&this.warn>0){this.warn--;this.warnT=2.5}this.ghostT=Math.max(0,this.ghostT-dt);this.showT=Math.max(0,this.showT-dt);this.lukas=Math.max(0,(this.lukas||0)-dt*.06);for(let i=0;i<2;i++)this.sling[i]=Math.max(0,this.sling[i]-dt*7);this.nx*=Math.exp(-dt*10);this.ny*=Math.exp(-dt*10);
  this.spinV*=Math.exp(-dt*1.1);if(this.spinV<1.2)this.spinV=0;this.spinP+=this.spinV*dt;while(this.spinP>Math.PI){this.spinP-=Math.PI;this.S('spin',this.spinV,this.spinPan);this.add(500);this.goal('spin')}
  this.pull+=((this.pulling?1:0)-this.pull)*(this.pulling?0:Math.min(1,dt*25))+(this.pulling?dt/1.1:0);this.pull=Math.min(1,Math.max(0,this.pull));if(this.pulling){this.pk=(this.pk||0)-dt;if(this.pk<=0&&this.pull<1){this.pk=.09;this.S('pull',this.pull)}}
  let v=0,r=0;if(!this.demo)for(const b of B)if(b.rail)r=Math.max(r,Math.abs(b.rail.v));else v=Math.max(v,Math.hypot(b.vx,b.vy));Snd.roll(v,r);
  this.lampsUpd()}
 bot(){for(const b of this.ph.balls)this.ph.fl.forEach((f,i)=>{const dx=(b.x-f.x)*f.s;if(!b.rail&&b.y<3.4&&b.y>1.6&&dx>.4&&dx<2&&b.vy<3&&Math.random()<.5){f.held=true;this.rel[i]=this.gt+.17}});this.ph.fl.forEach((f,i)=>{if(this.gt>this.rel[i])f.held=false})}
 lampsUpd(){const L=this.lamps={},p=this.p;if(this.demo){this.show=this.gt%14<7?'wave':null;if(!this.show)LAMPS.forEach((l,i)=>L[l.id]=Math.sin(this.gt*5+i*1.7)>.2?1:0);return}this.show=this.showT>0?'all':null;if(!p||this.tilt||this.state!=='play')return;
  for(const g of GOALS)L[LG[g[0]]]=p.done[g[0]]?1:p.cnt[g[0]]?2:0;const fin=this.finaleReady();L.finale=this.party?3:fin?3:0;
  L.aRampL=this.multi?(this.jack.L?3:0):p.done.rampL?0:2;L.aRampR=this.multi?(this.jack.R?3:0):p.xLit?3:p.done.rampR?0:2;L.jRampL=this.multi&&this.jack.L?3:0;L.jRampR=this.multi&&this.jack.R?3:0;L.aSpin=L.aOrbR=p.done.spin?0:2;L.aGhost=this.door?3:0;
  L.lock1=p.locks>0?1:this.door?2:0;L.lock2=p.locks>0&&this.door?2:0;for(let i=2;i<=5;i++)L['x'+i]=p.mult>=i?1:0;L.again=this.saveT>0?(this.saveT<4?3:2):p.extra?1:0;L.kick=p.kick?1:0;L.inL=L.inR=this.comboT>0?2:0;L.heartL=p.hearts[0]?1:2;L.heartR=p.hearts[1]?1:2;L.extra=p.xLit?3:0;
  for(let i=0;i<3;i++)L['top'+i]=this.skillOn?(i===this.skill?3:0):p.lanes[i]}
 view(){const s=this;return{lamps:s.lamps,show:s.show,party:s.party||s.showT>.8&&!s.demo&&s.multi,fl:s.ph.fl,balls:s.ph.balls,can:s.can,door:s.door,ghost:s.ghostT,spinV:s.spinV,pull:s.pull,sling:s.sling,lukas:s.lukas||0,gate:s.ph.balls.some(b=>b.x>9&&b.y>14.6&&b.y<16.8&&b.vy>0),nx:s.nx,ny:s.ny,attract:s.demo}}
 // Grundbild der Punktanzeige
 dmdBase(D){const t=D.t;if(this.demo){const k=Math.floor(t/3.2)%4;if(k===0){D.center('KIRMES',2,2);D.center('NACHT',17,2,Math.floor(t*4)%2?3:2)}else if(k===1){D.center('BESTENLISTE',1,1,2);scores().slice(0,3).forEach(([n,v],i)=>{D.text(`${i+1} ${n}`,8,9+i*8);const s=fmt(v);D.text(s,120-D.width(s),9+i*8)})}else if(k===2)D.center('SPIEL STARTEN',12,1,Math.floor(t*3)%2?3:1);else{D.center('1-4 SPIELER',4,2);D.center('3 KUGELN',22,1)}return}
  const p=this.p;if(!p)return;if(this.state==='name'||this.state==='result'){D.center(this.state==='name'?'NEUER REKORD':'ERGEBNIS',3,this.state==='name'?1:2);if(this.state==='name')D.center(fmt(this.nameP.score),14,2);return}
  const f=fmt(p.score);D.center(f,this.multi?3:4,D.width(f,3)<=126?3:2);const w=this.laneBall()&&this.state==='play';if(this.multi)D.center(this.super?'GEISTERBAHN: SUPERJACKPOT':'RAMPEN: JACKPOT',24,1,Math.floor(t*4)%2?3:1);else if(w&&t%3<1.5)D.center('ABSCHUSS HALTEN',25,1);else{D.text('SPIELER '+p.n,2,25,1,2);const b='KUGEL '+this.ball;D.text(b,126-D.width(b),25,1,2)}}
}
