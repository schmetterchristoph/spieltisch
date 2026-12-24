// Aufbau des Flippertischs. Einheiten: Tisch 10 breit, 20 lang, Kugelradius .27. x nach rechts, y vom Spieler weg, z nach oben.
export const R=.27,TW=10,TL=20,MX=4.6; // MX: Mittelachse des Spielfelds (rechts daneben liegt die Abschussbahn)
export const mir=x=>2*MX-x;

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
const KPATHS={
 L:makePath('L',[
  {pts:catmull([[2.5,10.55,Z],[2.46,11.6,.55],[2.34,13,1.2],[2.05,14.6,1.95],[2.0,16,2.5],[2.7,17.6,2.9],[4.6,18.35,3],[6.7,17.7,2.9],[8.0,16.0,2.6],[loop[0][0],14.2,2.3],[loop[0][0],loop[0][1],loop[0][2]]])},
  {pts:loop,up:q=>norm([0,loopC[1]-q[1],loopC[2]-q[2]])},
  {pts:catmull([loop[72],[9.05,11.2,2.1],[8.9,9.4,1.75],[8.45,7.9,1.3],[7.95,6.9,.9],[7.8,6.15,.62]])}],2.45),
 R:makePath('R',[
  {pts:catmull([[6.7,10.55,Z],[6.74,11.6,.55],[6.86,13,1.15],[7.15,14.6,1.7],[7.0,16,2.0],[6.0,17.0,2.1],[4.6,17.2,2.05],[3.0,16.9,2.0],[1.5,15.7,1.9],[.75,14,1.75],[.95,12.4,1.65],[.45,10.9,1.55],[.75,9.3,1.4],[.6,8.0,1.2],[1.2,7.0,.9],[1.4,6.15,.62]])}],1.95)};

// ---------- Hindernisse ----------
export function buildColliders(){return build(TABLE)}
function build(TB){
 const C=[],seg=(ax,ay,bx,by,o={})=>{const c={k:'s',ax,ay,bx,by,r:.05,e:.45,f:.02,on:true,...o};C.push(c);return c};
 const poly=(P,o)=>{for(let i=0;i<P.length-1;i++)seg(...P[i],...P[i+1],o)};
 const circ=(x,y,r,o={})=>{const c={k:'c',x,y,r,e:.55,f:.02,on:true,...o};C.push(c);return c};
 const arc=(cx,cy,RR,a0,a1,o={})=>{const c={k:'a',cx,cy,R:RR,a0,a1,r:.05,e:.35,f:.005,on:true,...o};C.push(c);return c};
 // Außenwände, Abschussbahn und großer Bogen
 seg(-.05,-1,-.05,15,{e:.4});seg(10.05,-1,10.05,15,{e:.3});seg(9.235,-1,9.235,15.42,{r:.035,e:.35});
 arc(5,15,5.05,0,Math.PI);
 seg(9.235,15.47,10.02,16.05,{id:'gate',oneway:[-.594,.804],e:.2,r:.03});
 // Orbit-Innenwände (bei allen Tischen gleich)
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
 }
 // Obere Bahnen
 for(const x of[2.92,4.05,5.15,6.3])seg(x,16.95,x,17.65,{r:.09,e:.4,id:'lanepost'});
 TB.mid({seg,poly,circ,arc});
 return C}
// Schalter, über die die Kugel rollt: Punkt, Radius
const BASE_SENSORS=[
 {id:'top0',x:3.49,y:17.3,r:.42},{id:'top1',x:4.6,y:17.3,r:.42},{id:'top2',x:5.72,y:17.3,r:.42},
 {id:'inL',x:1.42,y:5.2,r:.42},{id:'inR',x:mir(1.42),y:5.2,r:.42},{id:'outL',x:.42,y:4.6,r:.42},{id:'outR',x:mir(.42),y:4.6,r:.42},
 {id:'spin',x:.53,y:12.4,r:.45},{id:'orbR',x:8.68,y:12.4,r:.45},{id:'kick',x:.42,y:3.2,r:.4}];
const FL={len:1.74,r0:.2,r1:.125,rest:-.52,up:.5};
const BASE_FLIPS=[{x:2.63,y:3.02,s:1,b:0,...FL},{x:mir(2.63),y:3.02,s:-1,b:1,...FL}]; // b: Taste links/rechts
export const LANE={x:9.64,y:1.75};

// ---------- Lampen im Spielfeld ----------
const AR={gold:'#ffb21a',red:'#ff2a3a',cyan:'#18d8ff',mag:'#ff2fb0',green:'#2bff6a',vio:'#9a5bff',white:'#fff2d8'};
const maker=()=>{const LP=[];const lamp=(id,sh,x,y,s,c,label='',rot=0)=>LP.push({id,sh,x,y,s,c,label,rot});return[LP,lamp]};
// Lampen, die jeder Tisch hat
function commonLamps(lamp){lamp('aSpin','a',.52,10.75,.42,AR.cyan);lamp('aOrbR','a',8.68,10.75,.42,AR.cyan);
 [2,3,4,5].forEach((m,i)=>lamp('x'+m,'o',3.62+i*.653,4.72+(i===1||i===2?-.1:0),.25,AR.gold,m+'X'));lamp('again','o',MX,2.1,.36,AR.red,'NOCHMAL');
 lamp('kick','a',.42,5.35,.27,AR.green);lamp('outR','o',mir(.42),5.35,.2,AR.red);lamp('inL','o',1.42,5.75,.2,AR.gold);lamp('inR','o',mir(1.42),5.75,.2,AR.gold);
 ['top0','top1','top2'].forEach((id,i)=>lamp(id,'o',[3.49,4.6,5.72][i],17.3,.24,[AR.cyan,AR.mag,AR.gold][i]))}

// ================= Tisch 1: Kirmesnacht =================
function kirmesMid({seg,circ}){
 for(const s of[0,1]){const m=s?mir:x=>x,S=s?'R':'L';
  // Herz-Ziel zwischen Außenbahn und Rampe
  seg(m(1.07),11.42,m(1.95),11.1,{r:.1,e:.4,id:'heart'+S});
  // Rampen-Eingang: Seitenwände, darunter dreieckiger Abschluss Richtung Mitte
  seg(m(1.97),10.75,m(1.97),12.6,{e:.35,r:.06});seg(m(3.03),10.75,m(3.03),12.4,{e:.35,r:.06});
  circ(m(1.97),10.7,.09);circ(m(3.03),10.7,.09);
  seg(m(1.07),13.7,m(3.03),12.42,{e:.35,r:.06});
  seg(m(2.02),10.95,m(2.98),10.95,{id:'ramp'+S,trigger:1,r:0});
  }
 // Bumper
 [[2.95,15.35],[6.15,15.45],[4.5,14.3]].forEach(([x,y],i)=>circ(x,y,.62,{id:'bump'+i,bump:1,kick:17,e:.6}));
 // Geisterbahn
 seg(3.85,11.15,3.85,12.5,{r:.06});seg(5.35,11.15,5.35,12.5,{r:.06});seg(3.85,12.5,4.6,12.95,{r:.06});seg(4.6,12.95,5.35,12.5,{r:.06});
 seg(3.85,11.15,5.35,11.15,{r:.05,id:'door',e:.3});
 seg(3.95,11.45,5.25,11.45,{r:0,id:'ghost',trigger:1});
 for(let i=0;i<3;i++){const x=4.0+i*.6;seg(x-.2,10.78,x+.2,10.78,{r:.12,id:'can'+i,e:.35})}
}
function kirmesLamps(){const[LP,lamp]=maker();
[['gRampL','ACHTER|BAHN',AR.red],['gBump','AUTO|SCOOTER',AR.gold],['gGhost','GEISTER|BAHN',AR.green],['gSpin','KETTEN|KARUSSELL',AR.cyan],['gRampR','WILDE|MAUS',AR.mag]].forEach(([id,l,c],i)=>{
 const a=Math.PI/2+(i-2)*-.98+0;lamp(id,'o',MX+Math.cos(a)*1.45,7.2+Math.sin(a)*1.4,.45,c,l)});
lamp('finale','o',MX,7.15,.56,AR.white,'FINALE');
lamp('aRampL','a',2.5,9.75,.5,AR.red,'',0);lamp('aGhost','a',4.6,9.72,.5,AR.green,'',0);lamp('aRampR','a',6.7,9.75,.5,AR.mag,'',0);
lamp('jRampL','r',2.5,8.95,.3,AR.gold,'JACKPOT');lamp('jRampR','r',6.7,8.95,.3,AR.gold,'JACKPOT');
lamp('lock1','o',3.72,9.35,.2,AR.green,'1');lamp('lock2','o',5.48,9.35,.2,AR.green,'2');
lamp('heartL','h',1.55,10.72,.24,AR.mag,'');lamp('heartR','h',mir(1.55),10.72,.24,AR.mag,'');
lamp('extra','o',7.75,8.05,.3,AR.gold,'EXTRA|KUGEL');
commonLamps(lamp);return LP}

// ================= Tisch 2: Villa Schauderstein =================
// Bücherwand links (öffnet sich zur Gruft), Villa in der Mitte, Wendeltreppen-Rampe rechts, fünf Kürbis-Bumper, dritter Flipper, Geistermagnet
export const BOOK={a:[1.07,10.95],d:[1.98,1.0],n:[.451,-.893],ang:Math.atan2(1,1.98),at(t,o=0){return[this.a[0]+this.d[0]*t+this.n[0]*o,this.a[1]+this.d[1]*t+this.n[1]*o]}};
const spiral=(cx,cy,r,a0,turns,z0,z1,n=18)=>Array.from({length:n+1},(_,i)=>{const t=i/n,a=a0+turns*Math.PI*2*t;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r,z0+(z1-z0)*t]});
const VILLA_PATHS={R:makePath('R',[{pts:catmull([[6.7,10.55,Z],[6.74,11.6,.6],[6.95,13,1.35],[7.45,14.4,2.1],[7.75,15.6,2.75],...spiral(6.75,16.1,1.0,-.1,1.45,3.1,2.35,16),[5.0,17.55,2.25],[3.2,17.6,2.15],[1.6,16.3,2.05],[.85,14.5,1.9],[.95,12.6,1.75],[.5,11,1.6],[.75,9.4,1.4],[.6,8.0,1.2],[1.2,7.0,.9],[1.4,6.15,.62]],14)}],2.95)};
function villaMid({seg,circ,poly}){const B=(t,o)=>BOOK.at(t,o);
 seg(...B(0),...B(.2),{r:.07,e:.35});seg(...B(.82),...B(1),{r:.07,e:.35});seg(...B(.2),...B(.82),{r:.09,e:.35,id:'books'});seg(...B(.22,-.36),...B(.8,-.36),{r:0,id:'vault',trigger:1});
 poly([B(1),[3.05,12.45],[1.07,13.7]],{e:.35,r:.06});
 const m=mir;seg(m(1.07),11.42,m(1.95),11.1,{r:.1,e:.4,id:'heartR'});seg(m(1.97),10.75,m(1.97),12.6,{e:.35,r:.06});seg(m(3.03),10.75,m(3.03),12.4,{e:.35,r:.06});circ(m(1.97),10.7,.09);circ(m(3.03),10.7,.09);seg(m(1.07),13.7,m(3.03),12.42,{e:.35,r:.06});seg(m(2.02),10.95,m(2.98),10.95,{id:'rampR',trigger:1,r:0});
 [[2.5,15.6],[6.3,15.7],[3.4,14.2],[5.5,14.3],[4.35,15.75]].forEach(([x,y],i)=>circ(x,y,.5,{id:'bump'+i,bump:1,kick:15.5,e:.6}));
 seg(3.85,10.95,3.85,12.5,{r:.06});seg(5.35,10.95,5.35,12.5,{r:.06});seg(3.85,12.5,4.6,12.95,{r:.06});seg(4.6,12.95,5.35,12.5,{r:.06});seg(3.92,11.3,5.28,11.3,{r:0,id:'ghost',trigger:1})}
function villaLamps(){const[LP,lamp]=maker(),R=['KÜCHE','LABOR','KELLER','SALON','BALL|SAAL','GRUFT','TURM','DACH|BODEN','GARTEN'],C=['#ffb21a','#2bff6a','#9a5bff'];
 R.forEach((n,i)=>lamp('room'+i,'w',3.5+(i%3)*1.1,8.35-(i/3|0)*1.08,.4,C[(i+(i/3|0))%3],n));lamp('finale','r',MX,5.35,.36,AR.white,'MITTERNACHT');
 'GRUFT'.split('').forEach((c,i)=>{const p=BOOK.at(.12+i*.19,.52);lamp('let'+i,'o',p[0],p[1],.17,AR.gold,c)});lamp('aVault','a',...BOOK.at(.51,1.35),.42,AR.green,'',-.468);lamp('lock1','o',1.75,8.75,.2,AR.green,'1');lamp('lock2','o',2.3,8.75,.2,AR.green,'2');
 lamp('aGhost','a',4.6,9.95,.4,AR.vio);lamp('aRampR','a',6.7,9.85,.45,AR.mag);lamp('jRampR','r',6.7,9.1,.28,AR.gold,'JACKPOT');lamp('heartR','h',mir(1.55),10.72,.24,AR.mag);lamp('extra','o',2.05,7.95,.3,AR.gold,'EXTRA|KUGEL');commonLamps(lamp);return LP}

// ================= Tisch 3: Billard-König =================
// Sieben Kugel-Fallziele, gefangene schwarze Acht, Mittelrampe mit Weiche nach links und rechts, Jukebox-Loch
const bk=[[4.6,10.55,Z],[4.6,11.6,.65],[4.6,12.9,1.4]];
const BILL_PATHS={
 L:makePath('L',[{pts:catmull([...bk,[4.35,14.4,2.05],[3.9,15.7,2.65],...spiral(2.75,16.0,1.05,.1,1.35,2.95,2.3,15),[1.0,14.4,2.05],[.85,12.6,1.85],[.5,11,1.65],[.75,9.4,1.4],[.6,8.0,1.2],[1.2,7.0,.9],[1.4,6.15,.62]],14)}],2.8),
 R:makePath('R',[{pts:catmull([...bk,[4.85,14.4,2.05],[5.4,15.8,2.65],[6.6,16.7,2.75],[7.95,16.2,2.6],[8.6,14.6,2.35],[8.4,12.7,2.0],[8.75,11,1.75],[8.45,9.4,1.45],[8.6,8.0,1.2],[8.0,7.0,.9],[7.8,6.15,.62]],14)}],2.6)};
const BL=[[1.98,11.0],[3.15,12.6]],BR=[[7.22,11.0],[6.05,12.6]];
const onSeg=([a,b],t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const BILL_T=[...[0,1,2,3].map(i=>[BL,(i+.5)/4,.2]),...[0,1,2].map(i=>[BR,1-(i+.5)/3,.25])];
function billMid({seg,circ,poly}){
 poly([BL[0],BL[1],[3.15,12.75],[1.07,13.8]],{e:.35,r:.06});poly([BR[0],BR[1],[6.05,12.75],[8.13,13.8]],{e:.35,r:.06});
 BILL_T.forEach(([S,t,w],i)=>{const n=i<4?[.807,-.59]:[-.807,-.59],p=onSeg(S,t),u=[-n[1]*w*.85,n[0]*w*.85];const c=[p[0]+n[0]*.24,p[1]+n[1]*.24];seg(c[0]-u[0],c[1]-u[1],c[0]+u[0],c[1]+u[1],{r:.1,id:'can'+i,e:.35})});
 // Jukebox-Loch links
 seg(1.98,11.0,1.98,12.4,{r:.06});seg(1.12,11.75,1.93,11.75,{r:0,id:'ghost',trigger:1});circ(1.98,10.95,.09);
 // Gefangene Acht rechts: Kugel sitzt in einem Kanal, die Öffnung ist enger als die Kugel
 seg(7.22,11.0,7.36,11.45,{r:.05});seg(7.36,11.4,7.36,13.2,{r:.04,e:.2});seg(8.06,11.4,8.06,13.2,{r:.04,e:.2});circ(7.36,11.3,.1);circ(8.06,11.3,.1);seg(7.36,13.25,8.06,13.25,{r:.08,id:'eight',e:.35});
 // Mittelrampe
 seg(4.05,10.75,4.05,12.5,{r:.06});seg(5.15,10.75,5.15,12.5,{r:.06});circ(4.05,10.7,.09);circ(5.15,10.7,.09);seg(4.05,12.5,4.6,12.95,{r:.06});seg(4.6,12.95,5.15,12.5,{r:.06});seg(4.1,10.95,5.1,10.95,{id:'rampM',trigger:1,r:0});
 [[2.7,15.2],[6.45,15.2],[4.6,14.55]].forEach(([x,y],i)=>circ(x,y,.6,{id:'bump'+i,bump:1,kick:17,e:.6}))}
export const BALLC=['#ffc414','#1f5fe0','#e8202c','#7a2fc0','#ff7a14','#12a04a','#8a1626'];
function billLamps(){const[LP,lamp]=maker();BALLC.forEach((c,i)=>{const a=Math.PI/2-i*Math.PI*2/7;lamp('ball'+i,'o',MX+Math.cos(a)*1.5,7.25+Math.sin(a)*1.42,.4,i===1?'#3f8cff':i===3?'#b060ff':i===6?'#ff4070':c,String(i+1))});lamp('eight','o',MX,7.25,.56,'#f4f4ff','8');lamp('finale','r',MX,5.35,.36,AR.gold,'FINALE');
 lamp('aRampM','a',MX,10.15,.42,AR.mag);lamp('jRampM','r',MX,9.4,.28,AR.gold,'JACKPOT');lamp('aGhost','a',1.52,10.45,.38,AR.gold);lamp('aEight','a',7.71,10.45,.38,AR.white);lamp('extra','o',2.0,8.9,.3,AR.gold,'EXTRA|KUGEL');commonLamps(lamp);return LP}

const canSensor=a=>BASE_SENSORS.concat(a||[]);
export const TABLES={
 kirmes:{id:'kirmes',paths:KPATHS,mid:kirmesMid,cans:[4.0,4.6,5.2].map(x=>[x,10.85]),sensors:canSensor(),flips:BASE_FLIPS,lamps:kirmesLamps(),bumps:[[2.95,15.35],[6.15,15.45],[4.5,14.3]],br:.62,caps:[],mags:[],hole:{ghost:[4.6,10.32,0,-12]}},
 villa:{id:'villa',paths:VILLA_PATHS,mid:villaMid,cans:[],sensors:canSensor(),flips:[...BASE_FLIPS,{x:8.27,y:8.35,s:-1,b:1,len:1.25,r0:.17,r1:.11,rest:-.75,up:.25}],lamps:villaLamps(),bumps:[[2.5,15.6],[6.3,15.7],[3.4,14.2],[5.5,14.3],[4.35,15.75]],br:.5,caps:[],mags:[{x:4.6,y:7.25,r:1.5}],hole:{ghost:[4.6,10.35,0,-12],vault:[...BOOK.at(.51,.7),4.4,-11]}},
 billard:{id:'billard',paths:BILL_PATHS,mid:billMid,cans:BILL_T.map(([S,t],i)=>{const p=onSeg(S,t),n=i<4?[.807,-.59]:[-.807,-.59];return[p[0]+n[0]*.2,p[1]+n[1]*.2]}),sensors:canSensor(),flips:BASE_FLIPS,lamps:billLamps(),bumps:[[2.7,15.2],[6.45,15.2],[4.6,14.55]],br:.6,caps:[[7.71,11.6]],mags:[],hole:{ghost:[1.52,10.45,1.5,-11]}}};
// Aktueller Tisch (wird beim Tischwechsel umgestellt; alle Module sehen sofort die neuen Werte)
export let TABLE,PATHS,CANS,SENSORS,FLIPS,LAMPS;
export function setTable(id){TABLE=TABLES[id]||TABLES.kirmes;PATHS=TABLE.paths;CANS=TABLE.cans;SENSORS=TABLE.sensors;FLIPS=TABLE.flips;LAMPS=TABLE.lamps;return TABLE}
setTable('kirmes');
