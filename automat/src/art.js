// Gemalte Flächen: Frontscheibe, Drehscheiben, Wand, Tasten. Name, Sonne und Schriftzug sind eigene Entwürfe.
import{FW,FH,R,HUB,DISC,WIN,WW,WH,CW,CH,CELLS,BLACK,COINS}from'./layout.js';
import{OUTER,INNER,MID,striped}from'./game.js';
export const canvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const F='"Arial Black","Segoe UI Black",Impact,Arial,sans-serif',RED='#c0160f',GOLD='#c8a052',YEL='#f5b52a';
export const hexPts=(w,h)=>[[-w/2,0],[-w*.27,h/2],[w*.27,h/2],[w/2,0],[w*.27,-h/2],[-w*.27,-h/2]];
const poly=(g,p)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
// Eigene Sonne: runde Flammenzacken, Sonnenbrille, schiefes Grinsen
export function sun(g,x,y,r,mini){g.save();g.translate(x,y);g.scale(r,r);g.lineJoin='round';
 for(const[n,a,b,c]of[[11,.98,.66,'#e4581c'],[11,.9,.6,'#ffc62e']]){g.beginPath();for(let i=0;i<=n*2;i++){const t=(i+(c==='#e4581c'?0:1))/n*Math.PI,q=i%2?b:a;const X=Math.cos(t)*q,Y=Math.sin(t)*q;if(!i)g.moveTo(X,Y);else{const m=t-Math.PI/n/2;g.quadraticCurveTo(Math.cos(m)*(i%2?.86:.62),Math.sin(m)*(i%2?.86:.62),X,Y)}}g.closePath();g.fillStyle=c;g.fill()}
 g.beginPath();g.arc(0,0,.58,0,7);g.fillStyle='#fff3c4';g.fill();g.lineWidth=.045;g.strokeStyle='#7a2a08';g.stroke();
 g.fillStyle='#1a1210';for(const s of[-1,1]){g.beginPath();g.moveTo(s*.04,-.2);g.lineTo(s*.47,-.24);g.quadraticCurveTo(s*.5,.1,s*.26,.1);g.quadraticCurveTo(s*.06,.1,s*.04,-.2);g.fill()}g.fillRect(-.52,-.25,1.04,.07);
 if(!mini){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.04;for(const s of[-.32,.14]){g.beginPath();g.moveTo(s,.0);g.lineTo(s+.12,-.15);g.stroke()}}
 g.strokeStyle='#7a2a08';g.lineWidth=.06;g.lineCap='round';g.beginPath();g.moveTo(-.22,.24);g.quadraticCurveTo(.1,.46,.3,.18);g.stroke();
 g.fillStyle='rgba(240,90,40,.45)';for(const s of[-.38,.4]){g.beginPath();g.arc(s,.22,.08,0,7);g.fill()}g.restore()}
// Dicke Zahl mit Schlagschatten
function num(g,t,x,y,h,col,maxW,edge='#1a0a06',sh=.09){g.save();g.translate(x,y);g.font=`900 ${h*1.32}px ${F}`;g.textAlign='center';g.textBaseline='middle';const w=g.measureText(t).width;if(w>maxW)g.scale(maxW/w,1);g.lineJoin='round';g.lineWidth=h*.14;g.strokeStyle=g.fillStyle=edge;for(let i=3;i>0;i--){g.strokeText(t,h*sh*i/3,h*.05+h*sh*i/3);g.fillText(t,h*sh*i/3,h*.05+h*sh*i/3)}g.strokeText(t,0,h*.05);g.fillStyle=col;g.fillText(t,0,h*.05);g.restore()}
const txt=(g,t,x,y,s,c,al='center',w=700,f='Arial,sans-serif')=>{g.font=`${w} ${s}px ${f}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
const dm=p=>p>=100?`${p/100|0},${String(p%100).padStart(2,'0')}`:''+p;
export const word=(g,x,y,s,scale=1)=>{num(g,'TRIO',x,y,s,'#e8261a',s*3.1*scale,'#2a0a04',.06)};
function cell(g,c,on,X,Y,S){const x=X(c.x),y=Y(c.y),w=CW*S,h=CH*S,W=w*.84,H=h*.8;g.save();g.translate(x,y);
 poly(g,hexPts(w*1.02,h*1.04).map(([a,b])=>[a+S*.035,b+S*.045]));g.fillStyle='rgba(30,0,0,.7)';g.fill();
 poly(g,hexPts(W,H));const gr=g.createRadialGradient(0,0,0,0,0,w*.55);if(on){gr.addColorStop(0,'#fffaf0');gr.addColorStop(.6,'#ffe9c4');gr.addColorStop(1,'#ffc98a')}else{gr.addColorStop(0,'#b0aaa2');gr.addColorStop(1,'#948d84')}g.fillStyle=gr;g.fill();
 const red=on?'#f01a10':'#a3150e',yel=on?'#ffb312':'#b98416';
 if(c.zero){num(g,'00',0,-h*.07,h*.36,yel,W*.6);txt(g,'leider nix',0,h*.24,h*.13,'#1a1210')}
 else if(c.f.s){num(g,''+c.f.s,0,c.tab?-h*.06:-h*.09,h*.45,red,W*.62);txt(g,c.tab?c.pct+'%':'Sonderspiele',0,h*(c.tab?.3:.27),h*(c.tab?.15:.13),'#1a1210')}
 else{const b=c.f.p>=100;num(g,dm(c.f.p),-w*.05,-h*.02,h*.42,yel,W*.55);txt(g,b?'DM':'Pf',w*.25,h*(b?.22:.03),h*.17,'#1a1210')}
 g.restore()}
// Wahrscheinlichkeiten auf den Rahmen der Leitern, ein Streifen je Seite (1,6 breit, 10 hoch, unten bei 0)
export function tags(side){const S=204.8,[c,g]=canvas(328,2048),s=side==='L'?1:-1,x0=(side==='L'?-4.14:4.14)-.8;for(const q of CELLS)if(q.side===side)for(const[p,d,col]of[[q.money,s,YEL],[q.ser,-s,'#ff4a2a']])if(p){const x=(q.x-x0+d*.56)*S,y=(10-q.y)*S;g.fillStyle=col;g.fillRect(x-S*.15,y-S*.095,S*.3,S*.19);txt(g,p+'%',x,y+1,S*.15,'#160504',undefined,900)}return c}
function black(g,b,on,X,Y,S){const w=CW*S*.98,h=CH*S;g.save();g.translate(X(b.x),Y(b.y));poly(g,hexPts(w*.86,h*.84));g.fillStyle=on?'#3a1a08':'#0c0908';g.fill();
 if(b.k==='13'){txt(g,'bei 13 oder 17',0,-h*.2,h*.14,'#fff');txt(g,'Sonderspielen und',0,-h*.05,h*.105,'#fff');sun(g,0,h*.2,h*.15,1)}
 else{const P=[[-.24,-.2],[0,-.02],[.24,-.2],[-.24,.2],[.24,.2]];b.k.forEach((k,i)=>{const x=P[i][0]*w,y=P[i][1]*h;if(k==='S')sun(g,x,y,h*.17,1);else if(k==='T')num(g,'TRIO',x,y,h*.13,'#ff3a1e',w*.24,'#ffb930',0);else{g.fillStyle='#fff';g.fillRect(x-w*.05,y-h*.02,w*.1,h*.04)}})}
 g.restore()}
function para(g,x,y,w,s,items){for(const[k,t]of items){if(k){txt(g,k,x,y,s*1.35,'#e2bd72','left',700);y+=s*1.5}g.font=`400 ${s}px Arial,sans-serif`;let ln='';for(const q of t.split(' ')){if(g.measureText(ln+q).width>w){txt(g,ln,x,y,s,'#d9b06a','left',400);y+=s*1.22;ln=''}ln+=q+' '}txt(g,ln,x,y,s,'#d9b06a','left',400);y+=s*1.9}}
export function face(on,S=204.8){const[c,g]=canvas(Math.round(FW*S),Math.round(FH*S)),X=x=>(x+5)*S,Y=y=>(FH-y)*S;
 if(!on){g.fillStyle=RED;g.fillRect(0,0,c.width,c.height);const v=g.createRadialGradient(X(0),Y(7),S,X(0),Y(6.5),S*8.5);v.addColorStop(0,'rgba(255,60,30,.22)');v.addColorStop(1,'rgba(60,0,0,.35)');g.fillStyle=v;g.fillRect(0,0,c.width,c.height);
  // Leuchtschienen an den Leitern
  const line=(p,col,w)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(X(x),Y(y)):g.moveTo(X(x),Y(y)));g.lineWidth=w*S;g.lineJoin='miter';g.strokeStyle=col;g.stroke()};
  for(const s of[-1,1]){const L=s<0,q=CELLS.filter(a=>a.side===(L?'L':'R')&&!a.zero),lo=q[0].y,hi=q[4].y,s0=q.find(a=>a.ser).y,tp=q[q.length-1].y,xi=s*3.42,xo=s*4.86;
   line([[s*3.75,lo-.42],[xi,lo-.05],[xi,hi+.1],[s*3.72,hi+.44]],YEL,.085);line([[s*4.5,s0-.44],[xo,s0-.08],[xo,tp+.3],[s*4.62,tp+.62],[s*3.6,tp+.62]],'#ff2c14',.13)}
  g.fillStyle='rgba(255,44,20,.9)';for(const b of[...BLACK,...CELLS.filter(a=>a.tab)]){g.save();g.translate(X(b.x),Y(b.y));poly(g,hexPts(CW*S*1.16,CH*S*1.22));g.fill();g.restore()}
  for(const s of[-1,1]){g.save();g.translate(X(s<0?-3.25:3.0),Y(10.17));num(g,'AUSSPIELUNG',0,0,S*.15,'#1a0806',S*(s<0?1.1:.66),'rgba(0,0,0,0)',0);g.restore()}
  {const d=DISC[1];g.beginPath();g.arc(X(0),Y(d.y),(R+.1)*S,0,7);g.lineWidth=.035*S;g.strokeStyle=GOLD;g.stroke()}
  // Schriftzug-Fächer
  const fx=X(0),fy=Y(DISC[1].y),a0=-Math.PI/2-.56,a1=-Math.PI/2+.56;g.beginPath();g.arc(fx,fy,2.72*S,a0,a1);g.arc(fx,fy,1.62*S,a1-.12,a0+.12,true);g.closePath();g.fillStyle=YEL;g.fill();g.lineWidth=.05*S;g.strokeStyle='#ffdf8a';g.stroke();g.lineWidth=.02*S;g.strokeStyle='#5a1a06';g.stroke();
  'TRIO'.split('').forEach((ch,i)=>{const a=[-.235,-.068,.058,.2][i];g.save();g.translate(fx,fy);g.rotate(a);g.translate(0,-2.25*S);g.scale(.92,2.2);num(g,ch,0,0,S*.33,'#e8261a',S*.62,'#2a0a04',.1);g.restore()});
  // Ringe um die Scheiben
  for(const[i,r]of[[0,.1],[2,.1]]){const d=DISC[i];g.beginPath();g.arc(X(d.x),Y(d.y),(R+r)*S,0,7);g.fillStyle=RED;g.fill();g.lineWidth=.035*S;g.strokeStyle=GOLD;g.stroke()}
  sun(g,X(-.12),Y(10.74),S*.92);num(g,'KNEIPENSONNE',X(0),Y(9.5),S*.19,'#f0d9a8',S*2.1,'#5a0a04',.08);
  txt(g,'Sonderspiele',X(-4.12),Y(10.78),S*.19,'#e2bd72',undefined,900,F);txt(g,'Münzspeicher',X(1.62),Y(10.72),S*.17,'#e2bd72',undefined,900,F);txt(g,'Risiko-Leiter',X(-4.14),Y(.09),S*.12,'#e2bd72',undefined,900,F);txt(g,'Risiko-Leiter',X(4.14),Y(.39),S*.12,'#e2bd72',undefined,900,F);
  for(const k of COINS){const x=X(k.x),y=Y(k.y),r=S*.17;g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=k.p===10?'#c79a45':'#d9dcdf';g.fill();g.lineWidth=S*.016;g.strokeStyle='#241a12';g.stroke();g.beginPath();g.arc(x,y,r*.8,0,7);g.lineWidth=S*.008;g.stroke();txt(g,k.p<100?'10':''+k.p/100,x,y,S*.2,'#1a1210',undefined,900,F);g.beginPath();g.moveTo(x+S*.26,y-S*.1);g.lineTo(x+S*.44,y);g.lineTo(x+S*.26,y+S*.1);g.fillStyle='#f4ead2';g.fill()}
  txt(g,'Münzeinwurf',X(4.15),Y(9.86),S*.13,'#e2bd72',undefined,700);
  const s=S*.094;para(g,X(-3.25),Y(4.72),S*2.0,s,[['Spiel und Gewinn','Ein Spiel kostet 0,30 DM. Dreimal der gleiche Betrag, oder zweimal und in der Mitte die Sonne: Betrag gewonnen. Sonne allein in der Mitte: 0,30 DM. Bei 0,30 und 0,40 lost die gelbe Leiter einen höheren Betrag aus.'],['Tasten','Start: linke Scheibe einmal nachstarten. Linke Stop-Taste: Mitte anhalten. Rechte Stop-Taste: rechte Scheibe anhalten.']]);
  para(g,X(-.98),Y(4.52),S*2.02,s,[['Risiko 1:1','Der Gewinn leuchtet in der Leiter. Risiko-Taste: eine Stufe höher oder alles weg. Rechte Stop-Taste: annehmen. Ab 5 Sonderspielen nimmt die linke Stop-Taste die Hälfte.']]);
  para(g,X(1.32),Y(4.72),S*2.0,s,[['Sonderspiele','Auf jeder Scheibe eine Sonne: Sonderspiele werden ausgelost. Darin gewinnt jedes gestreifte Feld in der Mitte 3,- DM. Das letzte Sonderspiel bleibt stehen, bis es gewinnt. Höchstens 110.'],['Hinweis','Spielgeld, kein echter Gewinn. Ab 18 Jahren.']]);
  g.strokeStyle=GOLD;g.lineWidth=S*.012;g.strokeRect(X(-3.2),Y(.55),S*1.35,S*.36);txt(g,'NUR SPIELGELD',X(-2.52),Y(.37),S*.12,'#e2bd72')}
 for(const c0 of CELLS)cell(g,c0,on,X,Y,S);for(const b of BLACK)black(g,b,on,X,Y,S);
 if(on){for(const k in WIN){const[x,y]=WIN[k];g.save();g.translate(X(x),Y(y));poly(g,hexPts(WW*S,WH*S));g.fillStyle='#ffd070';g.fill();g.restore()}}
 else{// Durchsichtige Bereiche: Scheiben leicht abgedunkelt, Fenster ganz frei
  const circ=(p,d,r)=>{p.moveTo(X(d.x)+r*S,Y(d.y));p.arc(X(d.x),Y(d.y),r*S,0,7)};
  g.globalCompositeOperation='destination-out';g.fillStyle='#000';
  g.save();const m=new Path2D();m.rect(0,0,c.width,c.height);circ(m,DISC[0],R+.12);circ(m,DISC[2],R+.12);g.clip(m,'evenodd');const mc=new Path2D();circ(mc,DISC[1],R);g.fill(mc);g.restore();
  for(const s of[0,2]){const p=new Path2D();circ(p,DISC[s],R);g.fill(p)}
  g.save();g.translate(X(WIN.M[0]),Y(WIN.M[1]));poly(g,hexPts(WW*S*.96,WH*S*.96));g.fill();g.restore()
  g.globalCompositeOperation='destination-over';const w=new Path2D();w.rect(0,0,c.width,c.height);for(const k in WIN){hexPts(WW*S*.95,WH*S*.95).forEach(([x,y],i)=>i?w.lineTo(X(WIN[k][0])+x,Y(WIN[k][1])+y):w.moveTo(X(WIN[k][0])+x,Y(WIN[k][1])+y));w.closePath()}g.fillStyle='rgba(30,0,0,.3)';g.fill(w,'evenodd');g.globalCompositeOperation='source-over'}
 return c}
const VC={30:'#19a7d8',40:'#c2281f',60:'#ea6a14',80:'#6b2a86',120:'#15467c',160:'#1c8f3c',240:'#e0a010'};
// Drehscheiben; blur = verwischte Fassung für die schnelle Drehung
export function disc(mid,blur){const N=1024,S=N/2/R,[c,g]=canvas(N,N);g.translate(N/2,N/2);const paint=()=>{
  g.beginPath();g.arc(0,0,N/2,0,7);g.fillStyle='#eef3f0';g.fill();
  if(mid)for(let i=0;i<12;i+=2){g.save();g.rotate(i*Math.PI/6);for(let k=-5;k<=5;k++){g.save();g.rotate(k*.0475);g.fillStyle='#a8733a';g.beginPath();g.moveTo(-1,-HUB*S);g.lineTo(-4.5,-N/2);g.lineTo(4.5,-N/2);g.lineTo(1,-HUB*S);g.fill();g.restore()}g.restore()}
  const put=(v,i,r,h,flip)=>{g.save();g.rotate(i*Math.PI/6);g.translate(0,-r*S);if(flip)g.rotate(Math.PI);if(v==='S')sun(g,0,0,h*S*.98,0);else if(v==='T'){g.fillStyle=YEL;poly(g,[[-S*.27,-S*.13],[S*.27,-S*.13],[S*.21,S*.15],[-S*.21,S*.15]]);g.fill();num(g,'TRIO',0,0,S*.16,'#e8261a',S*.42,'#2a0a04',0)}else num(g,v>=100?dm(v).replace(',','.'):''+v,0,0,h*S*.62,VC[v],h*S*(v>=100?1.5:1.25),'#20242c',.05);g.restore()};
  if(mid)MID.forEach((v,i)=>put(v,i,1.18,v==='S'?.36:.44));else{OUTER.forEach((v,i)=>put(v,i,1.2,v==='S'?.34:.42));INNER.forEach((v,i)=>put(v,i,.8,.35,true))}
  g.beginPath();g.arc(0,0,N/2-3,0,7);g.lineWidth=5;g.strokeStyle='#b9a070';g.stroke()};
 if(!blur){paint();return c}
 const base=disc(mid,false);for(let i=0;i<36;i++){g.save();g.rotate(i/36*Math.PI*2);g.globalAlpha=1/(i+1);g.drawImage(base,-N/2,-N/2);g.restore()}return c}
export function button(t,col){const[c,g]=canvas(256,256);g.fillStyle=col==='r'?'#d8140e':'#ffc20c';g.fillRect(0,0,256,256);const v=g.createRadialGradient(110,100,20,128,128,128);v.addColorStop(0,'rgba(255,255,255,.28)');v.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=v;g.fillRect(0,0,256,256);const k=col==='r'?'#1c0504':'#1a1204';if(t.length>1){txt(g,t[0],128,92,50,k,undefined,900);txt(g,t[1],128,158,80,k,undefined,900,F)}else txt(g,t[0],128,132,70,k,undefined,900,F);return c}
export function panel(){const[c,g]=canvas(2048,390);const l=g.createLinearGradient(0,0,0,390);l.addColorStop(0,'#c9cccf');l.addColorStop(.5,'#a9adb2');l.addColorStop(1,'#8b8f95');g.fillStyle=l;g.fillRect(0,0,2048,390);for(let i=0;i<900;i++){g.fillStyle=`rgba(${Math.random()<.5?'255,255,255':'40,45,50'},.05)`;g.fillRect(Math.random()*2048-400,Math.random()*390,200+Math.random()*900,1)}
 const T=(t,x,y,s=25,w=700)=>txt(g,t,(x+5)*204.8,y,s,'#23201e',undefined,w);T('Spiel starten',-1.75,42);T('Nachstart · Automatik',-1.75,360,23,400);T('Mitte',.1,42);T('Hälfte nehmen',.1,360,23,400);T('Rechts',1.95,42);T('Gewinn annehmen',1.95,360,23,400);for(const x of[-4.05,4.05]){T('Höher oder weg',x,42);T('Risiko-Automatik',x,360,23,400)}return c}
export function wall(){const[c,g]=canvas(2048,1024);for(let i=0;i<16;i++){const b=30+Math.random()*10;g.fillStyle=`rgb(${b*1.9|0},${b*1.02|0},${b*.55|0})`;g.fillRect(i*128,0,128,1024);for(let k=0;k<70;k++){g.fillStyle=`rgba(${Math.random()<.5?'20,8,2':'130,72,34'},${Math.random()*.16})`;g.fillRect(i*128+Math.random()*128,0,1+Math.random()*3,1024)}g.fillStyle='rgba(0,0,0,.65)';g.fillRect(i*128,0,5,1024);g.fillStyle='rgba(255,190,120,.10)';g.fillRect(i*128+5,0,3,1024)}
 for(const[x,r]of[[400,430],[1650,430]]){const v=g.createRadialGradient(x,230,10,x,300,r);v.addColorStop(0,'rgba(255,190,90,.6)');v.addColorStop(.4,'rgba(255,140,50,.22)');v.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=v;g.fillRect(0,0,2048,1024)}
 const d=g.createLinearGradient(0,0,0,1024);d.addColorStop(0,'rgba(0,0,0,.35)');d.addColorStop(.3,'rgba(0,0,0,0)');d.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=d;g.fillRect(0,0,2048,1024);return c}
export function glass(){const[c,g]=canvas(512,512);g.translate(256,256);g.rotate(-.5);const st=(x,w,a)=>{const l=g.createLinearGradient(x,0,x+w,0);l.addColorStop(0,'rgba(255,240,220,0)');l.addColorStop(.5,`rgba(255,240,220,${a})`);l.addColorStop(1,'rgba(255,240,220,0)');g.fillStyle=l;g.fillRect(x,-500,w,1000)};st(-230,120,.10);st(-90,40,.07);st(90,170,.08);return c}
export function coinFace(p){const[c,g]=canvas(128,128),k=p===10;g.fillStyle=k?'#d0a04a':'#d4d8dc';g.fillRect(0,0,128,128);g.strokeStyle='rgba(40,30,20,.7)';g.lineWidth=4;g.beginPath();g.arc(64,64,54,0,7);g.stroke();txt(g,k?'10':''+p/100,64,68,70,'#3a322a',undefined,900,F);return c}
