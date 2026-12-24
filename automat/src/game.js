// Spielablauf ohne Bild und Ton: Scheiben, Gewinnplan, Ausspielung, Risiko-Leitern, Sonderspiele.
// Alle Beträge in Pfennig. Es gibt nur Spielgeld.
export const STAKE=30,MAX_SS=110,PAYOUT_AT=11000,PAYOUT=5000;
// Seitenscheiben: außen (oberes Fenster) und innen (unteres Fenster), im Uhrzeigersinn. Beide Scheiben sind gleich.
export const OUTER=[40,'S',40,160,40,'S',40,160,40,'S',40,80];
export const INNER=[30,120,30,240,30,60,30,60,120,30,60,'T'];
// Mittlere Scheibe: jedes zweite Feld ist gestreift (gewinnt in Sonderspielen 3 DM)
export const MID=[40,120,60,160,'S',30,40,80,40,30,40,240];
export const striped=i=>i%2===0;
// Risiko-Leitern von unten nach oben: p = Pfennig, s = Sonderspiele
const P=p=>({p}),S=s=>({s});
export const LAD={L:[P(30),P(60),P(120),P(240),S(3),S(6),S(12),S(25),S(50),S(100)],R:[P(40),P(80),P(160),S(2),S(5),S(10),S(20),S(40),S(90)]};
export const PCT_MONEY=[65,21,12,1,1],PCT_SS=[80,8,7,3,1,1];
export const TABLEAU=[[100,2],[10,41],[25,4],[90,2],[40,3],[50,3],[12,41],[20,4]];
export const ssStart=side=>LAD[side].findIndex(f=>f.s);
const findSS=s=>{for(const side of['L','R']){const i=LAD[side].findIndex(f=>f.s===s);if(i>=0)return{side,i}}};
const findDM=p=>{for(const side of['L','R']){const i=LAD[side].findIndex(f=>f.p===p);if(i>=0)return{side,i}}};
export const top=i=>OUTER[i],bottom=i=>INNER[(i+6)%12];
export function draw(pct,rnd){let r=rnd()*100;for(let i=0;i<pct.length;i++){r-=pct[i];if(r<0)return i}return 0}
// Was zeigen die drei Scheiben? l, m, r = Feld, das oben im Fenster steht
export function evaluate(l,m,r){
 const M=MID[m],a=[top(l),bottom(l)],b=[top(r),bottom(r)],o={sun:M==='S',stripe:striped(m),amt:0,combo:false,series:0,win:[]};
 if(o.sun&&a[0]==='S'&&b[0]==='S'){const t=(a[1]==='T')+(b[1]==='T');o.series=1+t;o.win=['LT','M','RT'];if(a[1]==='T')o.win.push('LB');if(b[1]==='T')o.win.push('RB');return o}
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=a[i];if(typeof v==='number'&&v===b[j]&&(M===v||o.sun)&&v>o.amt){o.amt=v;o.combo=true;o.win=['L'+'TB'[i],'M','R'+'TB'[j]]}}
 if(!o.amt&&o.sun){o.amt=30;o.win=['M']}
 return o}
export class Game{
 constructor(ev={},rnd=Math.random){this.ev=ev;this.rnd=rnd;this.bank=0;this.ss=0;this.phase='idle';this.auto=false;this.rAuto=false;this.t=0;this.q=[];this.prize=null;this.win=[];this.hop=null;this.lost=false;this.inSS=false;
  this.d=[0,4,1].map(i=>({pos:i,v:0,mode:'stop',idx:i}));this.last=0}
 emit(n,...a){if(this.ev[n])this.ev[n](...a)}
 after(s,f){this.q.push({t:this.t+s,f})}
 update(dt){this.t+=dt;
  for(;;){const i=this.q.findIndex(e=>e.t<=this.t);if(i<0)break;const[e]=this.q.splice(i,1);e.f()}
  this.d.forEach((d,i)=>{if(d.mode==='run'){d.v=Math.min(17,d.v+dt*60);d.pos=(d.pos+d.v*dt)%12}
   else if(d.mode==='brake'){const k=Math.min(1,(this.t-d.t0)/d.T);d.pos=d.from+d.dist*(1-Math.pow(1-k,2));d.v=d.dist*2*(1-k)/d.T;if(k>=1){d.mode='stop';d.pos=d.idx;d.v=0;d.hit=this.t;this.stopped(i)}}})}
 cancel(){this.q=[]}
 coin(p){this.bank+=p;this.emit('coin',p);if(this.auto&&this.phase==='idle')this.after(.7,()=>this.phase==='idle'&&this.start())}
 payAll(){if(this.phase!=='idle'||this.bank<=0)return 0;const b=this.bank;this.bank=0;this.auto=false;this.emit('payout',b);return b}
 // ---- Tasten ----
 press(k){const ph=this.phase;
  if(k==='start'){
   if(ph==='idle'){if(!this.start())this.emit('noMoney');return}
   if(ph==='spin'&&this.canRestart()){this.restart();return}
   if(ph==='risk'){this.take();this.wantStart=true;return}
   this.auto=!this.auto;this.emit('toggle',this.auto);return}
  if(k==='risk'){if(ph==='risk'){this.roll();return}if(ph==='roll'||ph==='draw')return;this.rAuto=!this.rAuto;this.emit('toggle',this.rAuto);return}
  if(k==='mid'){if(ph==='spin'&&this.d[0].mode==='stop'&&this.d[1].mode==='run')this.brake(1);else if(ph==='draw')this.drawT=0;else if(ph==='risk')this.half();return}
  if(k==='right'){if(ph==='spin'&&this.d[1].mode==='stop'&&this.d[2].mode==='run')this.brake(2);else if(ph==='risk')this.take()}}
 canRestart(){return this.phase==='spin'&&this.d[0].mode==='stop'&&this.d[1].mode==='run'&&!this.restarted}
 start(){if(this.phase!=='idle'||this.bank<STAKE)return false;this.cancel();this.bank-=STAKE;this.phase='spin';this.win=[];this.prize=null;this.lost=false;this.restarted=false;this.wantStart=false;this.last=0;this.inSS=this.ss>0;
  this.d.forEach(d=>{d.mode='run'});this.emit('start');this.after(1.5,()=>this.brake(0));return true}
 restart(){this.restarted=true;this.cancel();this.d[0].mode='run';this.emit('restart');this.after(.9,()=>this.brake(0))}
 brake(i){const d=this.d[i];if(d.mode!=='run')return;d.idx=Math.floor(this.rnd()*12);d.from=d.pos;d.dist=((d.idx-d.pos)%12+12)%12;if(d.dist<3)d.dist+=12;d.T=d.dist*2/17;d.t0=this.t;d.mode='brake'}
 stopped(i){this.emit('stop',i);
  if(i===0){if(this.auto&&!this.restarted&&top(this.d[0].idx)!=='S'){this.after(.45,()=>this.canRestart()&&this.restart());return}
   this.after(this.restarted?1:2.4,()=>this.brake(1))}
  else if(i===1){this.cancel();this.after(1.6,()=>this.brake(2))}
  else{this.cancel();this.phase='eval';this.after(.35,()=>this.settle())}}
 credit(p){this.bank+=p;this.last+=p;this.emit('credit',p)}
 addSS(n){this.ss=Math.min(MAX_SS,this.ss+n);this.emit('ss',n)}
 settle(){const e=evaluate(...this.d.map(d=>d.idx));this.win=e.win;const at=this.ss;
  if(this.inSS){const won=e.series||e.amt||e.stripe;if(at>1||won)this.ss--;
   if(!won){this.emit('nothing');this.end(.5);return}
   if(!this.win.length)this.win=['M'];
   if(e.series){this.credit(300);this.emit('series',e.series);this.after(1.3,()=>this.playSeries(e.series));return}
   if(e.sun&&(at===13||at===17)){this.credit(300);this.emit('series',1);this.after(1.3,()=>this.playSeries(1));return}
   if(this.ss>9&&!e.sun){this.credit(300);this.end(.9);return}
   this.credit(60);this.offer('L',3);return}
  if(e.series){this.credit(30);this.emit('series',e.series);this.after(1.3,()=>this.playSeries(e.series));return}
  if(!e.amt){this.emit('nothing');this.end(.35);return}
  this.emit('win',e.amt);const f=findDM(e.amt);
  if(e.combo&&(e.amt===30||e.amt===40)){const side=f.side;this.after(.7,()=>this.playDraw(PCT_MONEY.map((_,i)=>({side,i})),PCT_MONEY,1.9));return}
  this.after(.5,()=>this.offer(f.side,f.i))}
 playSeries(n){if(n===3){const f=TABLEAU.map(([s],i)=>({...findSS(s),tab:i}));this.playDraw(f,TABLEAU.map(t=>t[1]),3.6);return}
  const side=n===2?'L':'R',o=ssStart(side);this.playDraw(PCT_SS.map((_,i)=>({side,i:i+o})),PCT_SS,3)}
 // Ausspielung: das Licht springt über die Felder und bleibt mit den aufgedruckten Wahrscheinlichkeiten stehen
 playDraw(f,pct,T){this.phase='draw';this.drawT=T;const res=draw(pct,this.rnd);let k=0,t=0,st=.06;const step=()=>{if(t>=this.drawT&&k>2){this.hop=f[res];this.emit('hop',k,true);this.after(.55,()=>{this.hop=null;this.offer(f[res].side,f[res].i)});return}
   this.hop=f[k%f.length];this.emit('hop',k,false);k++;t+=st;this.after(st,step);if(t>this.drawT*.55)st*=1.16};step()}
 // Risiko: Betrag oder Sonderspiele leuchten in der Leiter
 offer(side,i){this.prize={side,i};this.phase='risk';this.t0=this.t;if(i>=LAD[side].length-1){this.emit('top');this.after(1.2,()=>this.take());return}
  this.emit('offer',side,i);
  if(this.rAuto&&!this.inSS&&i<ssStart(side))this.after(.75,()=>this.phase==='risk'&&this.roll());
  else if(this.auto)this.after(LAD[side][i].s>3?9:4,()=>this.phase==='risk'&&this.take())}
 roll(){const p=this.prize;if(!p||p.i>=LAD[p.side].length-1)return;this.cancel();this.phase='roll';this.t0=this.t;this.emit('roll',p.side,p.i);
  this.after(.8,()=>{if(this.rnd()<.5){this.emit('up',p.side,p.i+1);this.offer(p.side,p.i+1)}else{this.prize=null;this.lost=p.side;this.phase='eval';this.emit('lose',p.side,p.i);this.end(1.1)}})}
 canHalf(){const p=this.prize;return this.phase==='risk'&&!!p&&(LAD[p.side][p.i].s||0)>=5}
 half(){if(!this.canHalf())return;this.cancel();const p=this.prize,now=LAD[p.side][p.i].s,rest=LAD[p.side][p.i-1].s;this.addSS(now-rest);this.emit('half');this.offer(p.side,p.i-1)}
 take(){if(this.phase!=='risk'||!this.prize)return;this.cancel();const f=LAD[this.prize.side][this.prize.i];this.phase='eval';if(f.p)this.credit(f.p);else this.addSS(f.s);this.prize=null;this.end(f.s>=10?2.2:.7)}
 end(s){this.after(s,()=>{this.phase='idle';this.hop=null;this.lost=false;
  if(this.bank>=PAYOUT_AT){this.bank-=PAYOUT;this.emit('payout',PAYOUT)}
  this.emit('idle');if((this.auto||this.wantStart)&&this.bank>=STAKE)this.after(.25,()=>this.phase==='idle'&&this.start());else if(this.auto){this.auto=false;this.emit('noMoney')}this.wantStart=false})}
}
