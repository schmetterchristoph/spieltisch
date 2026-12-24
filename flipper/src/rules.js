// Eigene Regeln der drei Tische
import{Game,pan}from'./game.js';import{Snd}from'./audio.js';import{BOOK,BALLC}from'./layout.js';import{fmt}from'./dmd.js';
const hit=(G,id)=>{const n=+id[4];return n};
// ---------- Kirmesnacht ----------
export class Kirmes extends Game{
 get goals(){return KG}get tx(){return KT}
 targets(){this.setCans(1)}openHole(){this.setCans(0)}
 target(a,b,v){if(a.startsWith('can')){if(v>3)this.canDown(+a[3],b)}else if(a.startsWith('heart'))this.heart(a[5]==='L'?0:1,b);else if(a==='door')this.S('metal',v,pan(b));else return false;return true}
 canDown(i,b){if(!this.can[i])return;this.can[i]=0;this.ph.by['can'+i].on=false;this.S('can',pan(b));this.add(5000);this.sc.burst(4+i*.6,10.8,.5,['#ffffff','#ffd040','#ff4060'],10,6);
  if(this.can.every(k=>!k)){this.setDoor(true);this.S('door');this.msg('TOR IST OFFEN','AB IN DIE GEISTERBAHN',2.2,'ghost',2);this.say('Das Tor ist offen!');this.add(25000)}else this.msg('DOSE!','NOCH '+this.can.filter(Boolean).length,1,'',1)}
 heart(i,b){const p=this.p;this.S('heart',pan(b));this.sc.light(5+i,i?7.7:1.5,11,.6,'#ff40a0',4);this.add(3000);if(this.demo)return;p.hearts[i]=1;if(p.hearts[0]&&p.hearts[1]){p.hearts=[0,0];p.hc++;p.kick=true;if(p.hc===2||p.hc%5===0){p.xLit=true;this.msg('EXTRAKUGEL','TRIFF DIE WILDE MAUS',2.4,'heart',3);this.say('Extrakugel wartet!')}else this.msg('LEBKUCHENHERZ','+'+fmt(this.add(30000)),1.6,'heart',2)}}
 holeFx(){this.ghostT=2.2;this.sc.light(8,4.6,10.6,1.2,'#40ff80',9,1.2);this.S('ghost')}
 award(){const p=this.p;p.locks++;if(p.locks>=2){p.locks=0;this.goal('ghost');this.startMulti(false);return 2.8}this.msg('KUGEL GEFANGEN','NOCH 1 BIS MULTIBALL',2.2,'ghost',3);this.say('Hu hu hu! Kugel gefangen!');this.add(50000)}
 afterEject(){if(!this.finaleReady()&&!this.multi)this.after(1,()=>{this.setCans(1);this.S('cansUp')})}
 multiOn(){this.setCans(0)}
 tableLamps(L,p){for(const g of KG)L[LG[g[0]]]=p.done[g[0]]?1:p.cnt[g[0]]?2:0;
  L.aRampL=this.multi?(this.jack.L?3:0):p.done.rampL?0:2;L.aRampR=this.multi?(this.jack.R?3:0):p.xLit?3:p.done.rampR?0:2;L.jRampL=this.multi&&this.jack.L?3:0;L.jRampR=this.multi&&this.jack.R?3:0;L.aGhost=this.door?3:0;
  L.lock1=p.locks>0?1:this.door?2:0;L.lock2=p.locks>0&&this.door?2:0;L.heartL=p.hearts[0]?1:2;L.heartR=p.hearts[1]?1:2}}
const KG=[['rampL','Achterbahn',3],['rampR','Wilde Maus',3],['spin','Kettenkarussell',40],['bump','Autoscooter',30],['ghost','Geisterbahn',1]],LG={rampL:'gRampL',rampR:'gRampR',spin:'gSpin',bump:'gBump',ghost:'gGhost'};
const KT={name:['KIRMES','NACHT'],lukas:'HAU DEN LUKAS!',orbit:'KARUSSELL',ramp:{L:'ACHTERBAHN',R:'WILDE MAUS'},aOrb:'spin',aRamp:'coaster',aHole:'ghost',xAt:'ramp',jacks:{L:1,R:1},boo:'BUH!',multi:['GEISTERSTUNDE','TRIFF DIE RAMPEN','Geisterstunde! Multiball!'],fin:'KIRMES-FINALE',finGo:['AB IN DIE GEISTERBAHN','Ab in die Geisterbahn!'],superAt:'GEISTERBAHN: SUPER!',jackAt:'RAMPEN: JACKPOT'};

// ---------- Villa Schauderstein ----------
const ROOMS=[['KÜCHE','Die Suppe blubbert',50000],['LABOR','Bonus steigt',30000],['KELLER','Der Geistermagnet erwacht',40000],['SALON','Tee mit Gespenstern',60000],['BALLSAAL','Darf ich bitten?',100000],['GRUFT','Die Bücherwand geht auf',30000],['TURM','Fledermausalarm',75000],['DACHBODEN','Extrakugel gefunden',30000],['GARTEN','Kürbisernte',80000]];
export class Villa extends Game{
 get goals(){return VG}get tx(){return VT}
 P0(){return{rooms:Array(9).fill(0),let:0,chair:true}}
 targets(){this.setBook(false);if(this.p){this.p.chair=true;this.room=this.room||0}}
 setBook(o){this.door=o;this.ph.by.books.on=!o}
 openHole(){this.p.chair=true}
 newBall(f){super.newBall(f);if(!this.pickRoom(0))this.room=0}
 pickRoom(d=1){const R=this.p.rooms;for(let i=d;i<=9;i++){const k=((this.room||0)+i)%9;if(!R[k]){this.room=k;return true}}return false}
 ev(t,b,a,c,d){super.ev(t,b,a,c,d);if(t==='kick'&&a.startsWith('bump')&&!this.demo&&this.p)this.pickRoom()}
 target(a,b,v){if(a==='books'){this.S('book',pan(b));this.sc.kick(.04);this.sc.burst(...BOOK.at(.5,.3),.6,['#ffd890','#c08040','#ffffff'],12,5);if(this.demo){if(Math.random()<.25)this.setBook(true);return true}if(this.tilt)return true;
   const p=this.p;this.add(5000);p.let++;if(p.let>=5){p.let=0;this.setBook(true);this.S('door');this.msg('GEHEIMGANG!','AB IN DIE GRUFT',2.2,'ghost',3);this.say('Der Geheimgang ist offen!')}else this.msg('GRUFT'.slice(0,p.let)+'_'.repeat(5-p.let),'BÜCHERWAND',1.1,'',1);return true}
  if(a==='heartR'){this.S('heart',pan(b));this.sc.light(6,7.7,11,.6,'#b060ff',4);this.add(5000);if(!this.demo&&!this.tilt){this.ph.mags[0].on=1.6;this.S('magnet');this.p.kick=true;this.msg('GEISTERHAND','',1,'ghost',1)}return true}return false}
 holeFx(id,h){this.ghostT=2.2;this.sc.light(8,h[0],h[1]+.4,1.2,id==='vault'?'#ffc040':'#a050ff',10,1.2);this.S(id==='vault'?'ghost':'chair');this.bolt=1}
 award(id){const p=this.p;if(id==='vault'){p.locks++;this.setBook(false);if(p.locks>=2){p.locks=0;this.goal('gruft');this.startMulti(false);return 2.8}this.msg('IN DER GRUFT','NOCH 1 BIS MULTIBALL',2.2,'ghost',3);this.say('Willkommen in der Gruft!');this.add(50000);return}
  if(!p.chair){this.msg('SESSEL SCHLÄFT','RAMPE WECKT IHN',1.6,'',2);this.add(5000);return 1.2}
  const k=this.room,[n,t,v]=ROOMS[k];p.chair=false;p.rooms[k]=1;this.add(v);this.msg(n,t.length>21?'+'+fmt(v):t,2.2,'rays',3);this.say(n[0]+n.slice(1).toLowerCase()+'! '+t);this.S('lane',k%3);
  if(k===1&&p.mult<5)p.mult++;if(k===2)this.ph.mags[0].on=4;if(k===5)this.setBook(true);if(k===6){this.sc.batT=6;this.spinV=40}if(k===7)p.xLit=true;this.goal('room');if(!this.pickRoom())p.rooms.fill(p.done.room?1:0);return 2}
 rampDone(){const p=this.p;if(!p.chair){p.chair=true;this.after(1.2,()=>this.msg('SESSEL BEREIT','',1.1,'',1))}}
 multiOn(){this.setBook(true);this.p.chair=true}
 tableTick(dt){this.bolt=Math.max(0,(this.bolt||0)-dt*1.6);if(!this.demo&&this.multi){this.mT=(this.mT||3)-dt;if(this.mT<=0){this.mT=5+Math.random()*4;this.ph.mags[0].on=1.3;this.S('magnet')}}if(this.party&&Math.random()<dt*.6)this.bolt=1}
 tableLamps(L,p){for(let i=0;i<9;i++)L['room'+i]=p.rooms[i]?1:i===this.room&&p.chair&&!this.multi?3:0;for(let i=0;i<5;i++)L['let'+i]=this.door?3:i<p.let?1:i===p.let?2:0;L.aVault=this.door?3:2;L.lock1=p.locks>0?1:this.door?2:0;L.lock2=p.locks>0&&this.door?2:0;L.aGhost=this.super||this.finaleReady()?3:p.chair?2:0;
  L.aRampR=this.multi?(this.jack.L?3:0):p.xLit?3:!p.chair||!p.done.ramp?2:0;L.jRampR=this.multi&&this.jack.L?3:0;L.heartR=2}}
const VG=[['room','Zimmer besuchen',9],['ramp','Wendeltreppe',4],['gruft','Gruft öffnen',1],['bump','Kürbisse',25],['spin','Fledermäuse',40]];
const VT={name:['VILLA','SCHAUDER'],lukas:'KÜRBISBREI!',orbit:'FLEDERMAUS',ramp:{R:'WENDELTREPPE'},aOrb:'bats',aRamp:'stairs',aHole:'ghost',xAt:'ramp',jackAll:true,jacks:{L:1},boo:'BUH!',multi:['MITTERNACHT!','TRIFF DIE TREPPE','Mitternacht! Multiball!'],fin:'SPUK-FINALE',finGo:['AB IN DEN SESSEL','Ab in den Sessel!'],superAt:'SESSEL: SUPERJACKPOT',jackAt:'TREPPE: JACKPOT'};

// ---------- Billard-König ----------
export class Billard extends Game{
 get goals(){return BG}get tx(){return BT}
 P0(){return{balls:Array(7).fill(0),racks:0}}
 targets(){const p=this.p;for(let i=0;i<7;i++){const on=!(p&&p.balls[i]);this.can[i]=on?1:0;this.ph.by['can'+i].on=on}}
 openHole(){}
 target(a,b,v){if(a.startsWith('can')){if(v>2.5)this.pot(+a[3],b);else this.S('clack',v,pan(b));return true}
  if(a==='eight'){this.sc.light(6,7.7,12.6,.8,'#ffffff',6);this.sc.burst(7.7,13,.5,['#ffffff','#ffd23a'],16,7);this.S('clack',20,.4);if(this.demo||this.tilt)return true;const p=this.p;
   if(this.multi){this.msg('ACHT!','+'+fmt(this.add(25000)),1.2,'pool',2);return true}
   if(p.balls.every(Boolean)){p.racks++;p.balls.fill(0);this.add(200000);this.goal('eight');this.startMulti(false);if(p.racks===1||p.racks%3===0)this.p.xLit=true}
   else{this.spinLit=12;p.kick=true;this.msg('DREHKREUZ x10','+'+fmt(this.add(8000)),1.4,'pool',1)}return true}return false}
 pot(i,b){if(!this.can[i])return;this.can[i]=0;this.ph.by['can'+i].on=false;const[x,y]=[b.x,b.y];this.S('pot',i,pan(b));this.sc.burst(x,y+.3,.5,[BALLC[i],'#ffffff'],12,6);if(this.demo){if(this.can.every(k=>!k))this.after(1,()=>this.targets());return}
  const p=this.p;p.balls[i]=1;this.add(10000);this.bonus(1500);this.goal('balls');const n=p.balls.filter(k=>!k).length;if(this.multi){if(!n){p.balls.fill(0);this.add(100000);this.msg('ABGERÄUMT!','+100.000',1.6,'pool',3);this.after(1.2,()=>{this.targets();this.S('cansUp')})}return}
  if(!n){this.msg('JETZT DIE ACHT!','RECHTS OBEN',2.4,'pool',3);this.say('Jetzt die schwarze Acht!');this.S('save')}else this.msg('KUGEL '+(i+1),'NOCH '+n+' BIS ZUR ACHT',1.2,'pool',1)}
 holeFx(id,h){this.sc.light(8,1.5,11.4,1.4,'#ffc040',9,1.2);this.S('coin');this.jukeT=2}
 award(){const p=this.p;this.goal('juke');if(p.xLit){this.extraBall();return 2.2}this.song=((this.song||0)+1)%3;const k=Math.random()*4|0;
  if(k===0)this.msg('WUNSCHKONZERT','+'+fmt(this.add(60000)),2,'notes',3);else if(k===1&&p.mult<5){p.mult++;this.msg('BONUS '+p.mult+'X','MUSIKWUNSCH',2,'notes',3)}else if(k===2){this.spinLit=20;this.msg('DREHKREUZ x10','20 SEKUNDEN',2,'notes',3)}
  else{const i=p.balls.indexOf(0);if(i>=0&&!this.multi){this.msg('KUNSTSTOSS','KUGEL '+(i+1)+' VERSENKT',2,'pool',3);this.pot(i,{x:4.6,y:9})}else this.msg('ZUGABE!','+'+fmt(this.add(60000)),2,'notes',3)}const m=['play','play1','play2'][this.song];this.after(1.6,()=>{if(!this.multi&&this.state==='play')Snd.music(m)})}
 multiOn(){this.targets()}multiEnd(){this.targets()}
 tableTick(dt){this.jukeT=Math.max(0,(this.jukeT||0)-dt);this.spinLit=Math.max(0,(this.spinLit||0)-dt);if(this.spinLit>0&&this.spinV>0&&!this.demo){this.sp2=(this.sp2||0)+this.spinV*dt;while(this.sp2>Math.PI){this.sp2-=Math.PI;this.add(4500)}}}
 tableLamps(L,p){p.balls.forEach((k,i)=>L['ball'+i]=k?1:0);const all=p.balls.every(Boolean);L.eight=all?3:0;L.aEight=all?3:2;L.aRampM=this.multi?(this.jack.L?3:0):p.done.ramp?0:2;L.jRampM=this.multi&&this.jack.L?3:0;L.aGhost=this.super||this.finaleReady()||p.xLit?3:p.done.juke?0:2;if(this.spinLit>0)L.aSpin=L.aOrbR=3}}
const BG=[['balls','Kugeln versenken',7],['eight','Schwarze Acht',1],['ramp','Queue-Bahn',5],['juke','Jukebox',3],['spin','Drehkreuz',40]];
const BT={name:['BILLARD','KÖNIG'],lukas:'VOLLE PLATTE!',orbit:'BANDE!',ramp:{L:'QUEUE-BAHN',R:'QUEUE-BAHN'},aOrb:'spin',aRamp:'pool',aHole:'notes',xAt:'hole',jackAll:true,jacks:{L:1},boo:'ZUGABE!',multi:["ROCK'N'ROLL!",'TRIFF DIE RAMPE','Rock and Roll! Multiball!'],fin:'KÖNIGS-FINALE',finGo:['AB IN DIE JUKEBOX','Ab in die Jukebox!'],superAt:'JUKEBOX: SUPERJACKPOT',jackAt:'RAMPE: JACKPOT'};
export const RULES={kirmes:Kirmes,villa:Villa,billard:Billard};
