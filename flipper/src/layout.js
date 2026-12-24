// Aufbau des Flippertischs. Einheiten: Tisch 10 breit, 20 lang, Kugelradius .27. x nach rechts, y vom Spieler weg, z nach oben.
export const R=.27,TW=10,TL=20,MX=4.6; // MX: Mittelachse des Spielfelds (rechts daneben liegt die Abschussbahn)
const mir=x=>2*MX-x;

// ---------- Schienen (Achterbahn und Wilde Maus) ----------
function catmull(P,n=40){const out=[];for(let i=0;i<P.length-1;i++){const p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(P.length-1,i+2)];
 for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;out.push([0,1,2].map(a=>.5*(2*p1[a]+(p2[a]-p0[a])*t+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*t2+(3*p1[a]-p0[a]-3*p2[a]+p3[a])*t3)))}}
 out.push(P[P.length-1].slice());return out}
const len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function makePath(name,parts,crestZ,step=.06){ // parts: Punktlisten; Looping-Teile bringen eigene "oben"-Richtung mit
 const raw=[];for(const p of parts)for(const q of p.pts)raw.push({p:q,up:p.up?p.up(q):[0,0,1]});
 const S=[];let acc=0,next=0;
 for(let i=0;i<raw.length-1;i++){const a=raw[i],b=raw[i+1],l=len(a.p,b.p);if(l<1e-6)continue;
  while(next<=acc+l){const t=(next-acc)/l;S.push({p:a.p.map((v,k)=>v+(b.p[k]-v)*t),up:norm(a.up.map((v,k)=>v+(b.up[k]-v)*t))});next+=step}acc+=l}
 // "oben" glätten, damit die Schiene sanft in den Looping übergeht
 for(let n=0;n<6;n++){const u=S.map(s=>s.up);S.forEach((s,i)=>{const a=u[Math.max(0,i-2)],b=u[Math.min(S.length-1,i+2)];s.up=norm(s.up.map((v,k)=>v*2+a[k]+b[k]))})}
 S.forEach((s,i)=>{const a=S[Math.max(0,i-1)].p,b=S[Math.min(S.length-1,i+1)].p;s.t=norm(b.map((v,k)=>v-a[k]));s.s=norm(cross(s.t,s.up));s.up=cross(s.s,s.t)});
 let crest=S.findIndex(s=>s.p[2]>=crestZ);if(crest<0)crest=S.length>>1;
 return{name,S,step,L:(S.length-1)*step,crest:crest*step}}
export function pathAt(P,s){const f=Math.max(0,Math.min(P.S.length-1.001,s/P.step)),i=f|0,t=f-i,a=P.S[i],b=P.S[i+1]||a;return{x:a.p[0]+(b.p[0]-a.p[0])*t,y:a.p[1]+(b.p[1]-a.p[1])*t,z:a.p[2]+(b.p[2]-a.p[2])*t,t:a.t}}

const Z=R; // Höhe des Kugelmittelpunkts auf dem Spielfeld
const loopC=[8.72,12.6,3.1],loopR=.95;
const loop=[];for(let i=0;i<=72;i++){const a=-Math.PI/2+i/72*Math.PI*2;loop.push([loopC[0]-.36+.72*i/72,loopC[1]-Math.cos(a)*loopR,loopC[2]+Math.sin(a)*loopR])}
export const PATHS={
 L:makePath('L',[
  {pts:catmull([[2.5,10.55,Z],[2.46,11.6,.55],[2.34,13,1.2],[2.05,14.6,1.95],[2.0,16,2.5],[2.7,17.6,2.9],[4.6,18.35,3],[6.7,17.7,2.9],[8.0,16.0,2.6],[loop[0][0],14.2,2.3],[loop[0][0],loop[0][1],loop[0][2]]])},
  {pts:loop,up:q=>norm([0,loopC[1]-q[1],loopC[2]-q[2]])},
  {pts:catmull([loop[72],[9.05,11.2,2.1],[8.9,9.4,1.75],[8.45,7.9,1.3],[7.95,6.9,.9],[7.8,6.15,.62]])}],2.45),
 R:makePath('R',[
  {pts:catmull([[6.7,10.55,Z],[6.74,11.6,.55],[6.86,13,1.15],[7.15,14.6,1.7],[7.0,16,2.0],[6.0,17.0,2.1],[4.6,17.2,2.05],[3.0,16.9,2.0],[1.5,15.7,1.9],[.75,14,1.75],[.95,12.4,1.65],[.45,10.9,1.55],[.75,9.3,1.4],[.6,8.0,1.2],[1.2,7.0,.9],[1.4,6.15,.62]])}],1.95)};

// ---------- Hindernisse ----------
export function buildColliders(){
 const C=[],seg=(ax,ay,bx,by,o={})=>{const c={k:'s',ax,ay,bx,by,r:.05,e:.45,f:.02,on:true,...o};C.push(c);return c};
 const poly=(P,o)=>{for(let i=0;i<P.length-1;i++)seg(...P[i],...P[i+1],o)};
 const circ=(x,y,r,o={})=>{const c={k:'c',x,y,r,e:.55,f:.02,on:true,...o};C.push(c);return c};
 const arc=(cx,cy,RR,a0,a1,o={})=>{const c={k:'a',cx,cy,R:RR,a0,a1,r:.05,e:.35,f:.005,on:true,...o};C.push(c);return c};
 // Außenwände, Abschussbahn und großer Bogen
 seg(-.05,-1,-.05,15,{e:.4});seg(10.05,-1,10.05,15,{e:.3});seg(9.235,-1,9.235,15.42,{r:.035,e:.35});
 arc(5,15,5.05,0,Math.PI);
 seg(9.235,15.47,10.02,16.05,{id:'gate',oneway:[-.594,.804],e:.2,r:.03});
 // Orbit-Innenwände
 seg(1.07,11.2,1.07,15,{e:.35});arc(5,15,3.93,125*Math.PI/180,Math.PI);
 seg(8.13,11.2,8.13,15,{e:.35});arc(5,15,3.13,0,62*Math.PI/180);
 circ(1.07,11.2,.1);circ(8.13,11.2,.1);
 for(const s of[0,1]){const m=s?mir:x=>x,S=s?'R':'L';
  // Wandvorsprung: lenkt Kugeln aus der Außenbahn zurück ins Spiel
  poly([[m(0),10.2],[m(.78),8.6],[m(.78),7.28],[m(0),6.75]],{e:.35,r:.06});
  // Führung Innenbahn
  seg(m(.8),6.35,m(.8),4.1,{e:.3,r:.06});seg(m(.8),4.1,m(2.52),3.2,{e:.15,r:.06,f:.003});circ(m(.8),6.37,.11,{e:.5});
  // Schleuder (Slingshot)
  const A=[m(1.95),6.6],B=[m(1.95),4.85],D=[m(3.05),4.2];
  seg(...A,...B,{r:.13,e:.5});seg(...B,...D,{r:.13,e:.4});seg(...A,...D,{r:.13,e:.5,id:'sling'+S,kick:15,min:2.2});
  // Herz-Ziel zwischen Außenbahn und Rampe
  seg(m(1.07),11.42,m(1.95),11.1,{r:.1,e:.4,id:'heart'+S});
  // Rampen-Eingang: Seitenwände, darunter dreieckiger Abschluss Richtung Mitte
  seg(m(1.97),10.75,m(1.97),12.6,{e:.35,r:.06});seg(m(3.03),10.75,m(3.03),12.4,{e:.35,r:.06});
  circ(m(1.97),10.7,.09);circ(m(3.03),10.7,.09);
  seg(m(1.07),13.7,m(3.03),12.42,{e:.35,r:.06});
  seg(m(2.02),10.95,m(2.98),10.95,{id:'ramp'+S,trigger:1,r:0});
 }
 // Obere Bahnen
 for(const x of[2.92,4.05,5.15,6.3])seg(x,16.95,x,17.65,{r:.09,e:.4,id:'lanepost'});
 // Bumper
 [[2.95,15.35],[6.15,15.45],[4.5,14.3]].forEach(([x,y],i)=>circ(x,y,.62,{id:'bump'+i,bump:1,kick:17,e:.6}));
 // Geisterbahn
 seg(3.85,11.15,3.85,12.5,{r:.06});seg(5.35,11.15,5.35,12.5,{r:.06});seg(3.85,12.5,4.6,12.95,{r:.06});seg(4.6,12.95,5.35,12.5,{r:.06});
 seg(3.85,11.15,5.35,11.15,{r:.05,id:'door',e:.3});
 seg(3.95,11.45,5.25,11.45,{r:0,id:'ghost',trigger:1});
 for(let i=0;i<3;i++){const x=4.0+i*.6;seg(x-.2,10.78,x+.2,10.78,{r:.12,id:'can'+i,e:.35})}
 return C}
export const CANS=[4.0,4.6,5.2].map(x=>[x,10.85]);
// Schalter, über die die Kugel rollt: Punkt, Radius
export const SENSORS=[
 {id:'top0',x:3.49,y:17.3,r:.42},{id:'top1',x:4.6,y:17.3,r:.42},{id:'top2',x:5.72,y:17.3,r:.42},
 {id:'inL',x:1.42,y:5.2,r:.42},{id:'inR',x:mir(1.42),y:5.2,r:.42},{id:'outL',x:.42,y:4.6,r:.42},{id:'outR',x:mir(.42),y:4.6,r:.42},
 {id:'spin',x:.53,y:12.4,r:.45},{id:'orbR',x:8.68,y:12.4,r:.45},{id:'kick',x:.42,y:3.2,r:.4}];
export const FLIPS=[{x:2.63,y:3.02,s:1},{x:mir(2.63),y:3.02,s:-1}];
export const FL={len:1.74,r0:.2,r1:.125,rest:-.52,up:.5};
export const LANE={x:9.64,y:1.75};

// ---------- Lampen im Spielfeld ----------
const LP=[];const lamp=(id,sh,x,y,s,c,label,rot=0,o={})=>LP.push({id,sh,x,y,s,c,label,rot,...o});
const AR={gold:'#ffb21a',red:'#ff2a3a',cyan:'#18d8ff',mag:'#ff2fb0',green:'#2bff6a',vio:'#9a5bff',white:'#fff2d8'};
[['gRampL','ACHTER|BAHN',AR.red],['gBump','AUTO|SCOOTER',AR.gold],['gGhost','GEISTER|BAHN',AR.green],['gSpin','KETTEN|KARUSSELL',AR.cyan],['gRampR','WILDE|MAUS',AR.mag]].forEach(([id,l,c],i)=>{
 const a=Math.PI/2+(i-2)*-.98+0;lamp(id,'o',MX+Math.cos(a)*1.45,7.2+Math.sin(a)*1.4,.45,c,l)});
lamp('finale','o',MX,7.15,.56,AR.white,'FINALE');
lamp('aSpin','a',.52,10.75,.42,AR.cyan,'',0);lamp('aRampL','a',2.5,9.75,.5,AR.red,'',0);lamp('aGhost','a',4.6,9.72,.5,AR.green,'',0);lamp('aRampR','a',6.7,9.75,.5,AR.mag,'',0);lamp('aOrbR','a',8.68,10.75,.42,AR.cyan,'',0);
lamp('jRampL','r',2.5,8.95,.3,AR.gold,'JACKPOT');lamp('jRampR','r',6.7,8.95,.3,AR.gold,'JACKPOT');
lamp('lock1','o',3.72,9.35,.2,AR.green,'1');lamp('lock2','o',5.48,9.35,.2,AR.green,'2');
[2,3,4,5].forEach((m,i)=>lamp('x'+m,'o',3.62+i*.653,4.72+(i===1||i===2?-.1:0),.25,AR.gold,m+'X'));
lamp('again','o',MX,2.1,.36,AR.red,'NOCHMAL');
lamp('kick','a',.42,5.35,.27,AR.green,'',0);lamp('outR','o',mir(.42),5.35,.2,AR.red,'');
lamp('inL','o',1.42,5.75,.2,AR.gold,'');lamp('inR','o',mir(1.42),5.75,.2,AR.gold,'');
lamp('heartL','h',1.55,10.72,.24,AR.mag,'');lamp('heartR','h',mir(1.55),10.72,.24,AR.mag,'');
lamp('extra','o',7.75,8.05,.3,AR.gold,'EXTRA|KUGEL');
['top0','top1','top2'].forEach((id,i)=>lamp(id,'o',[3.49,4.6,5.72][i],17.3,.24,[AR.cyan,AR.mag,AR.gold][i],''));
export const LAMPS=LP;
