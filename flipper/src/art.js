// Gemalte Oberflächen: Spielfeld, Leuchtkarte, Schilder.
import{LAMPS,MX,TABLE}from'./layout.js';
import{PAINT}from'./paint.js';
export const F='"Arial Black","Segoe UI Black",Impact,Arial,sans-serif';
export function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]}
export const PS=150; // Pixel pro Tischeinheit
export const seeded=(s=>()=>(s=(s*16807)%2147483647)/2147483647);
export function star(g,x,y,r,n=5,k=.45,a=-Math.PI/2){g.beginPath();for(let i=0;i<n*2;i++){const q=i%2?r*k:r,b=a+i*Math.PI/n;g.lineTo(x+Math.cos(b)*q,y+Math.sin(b)*q)}g.closePath()}
export function outlined(g,s,x,y,size,fill,line='#160726',lw=.2,font=F){g.font=`900 ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*lw;g.strokeStyle=line;g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y)}
export function shape(g,sh,x,y,s,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.beginPath();
 if(sh==='o')g.arc(0,0,s,0,7);else if(sh==='a'){g.moveTo(0,-s);g.lineTo(s*.78,s*.15);g.lineTo(s*.36,s*.15);g.lineTo(s*.36,s);g.lineTo(-s*.36,s);g.lineTo(-s*.36,s*.15);g.lineTo(-s*.78,s*.15);g.closePath()}
 else if(sh==='w'){g.moveTo(-s*.95,s);g.lineTo(-s*.95,-s*.25);g.quadraticCurveTo(-s*.9,-s*1.05,0,-s*1.1);g.quadraticCurveTo(s*.9,-s*1.05,s*.95,-s*.25);g.lineTo(s*.95,s);g.closePath()}
 else if(sh==='r')g.roundRect(-s*1.55,-s*.55,s*3.1,s*1.1,s*.25);
 else{g.moveTo(0,s);g.bezierCurveTo(-s*1.5,-s*.1,-s*.8,-s*1.1,0,-s*.35);g.bezierCurveTo(s*.8,-s*1.1,s*1.5,-s*.1,0,s);g.closePath()}g.restore()}
export function playfield(){const W=10*PS,H=20*PS,[c,g]=canvas(W,H),X=x=>x*PS,Y=y=>(20-y)*PS,rnd=seeded(77);if(PAINT[TABLE.id])PAINT[TABLE.id].field({g,W,H,X,Y,rnd,PS});else kirmesField(g,W,H,X,Y,rnd);finishField(g,W,H,X,Y,rnd);return c}
function kirmesField(g,W,H,X,Y,rnd){
 let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#1a0b46');q.addColorStop(.35,'#3a1270');q.addColorStop(.62,'#7a1b7c');q.addColorStop(.82,'#3b1064');q.addColorStop(1,'#12072e');g.fillStyle=q;g.fillRect(0,0,W,H);
 // Strahlen aus der Mitte
 const cx=X(MX),cy=Y(7.2);for(let i=0;i<32;i++){const a=i/32*Math.PI*2,b=a+Math.PI/32;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*3000,cy+Math.sin(a)*3000);g.lineTo(cx+Math.cos(b)*3000,cy+Math.sin(b)*3000);g.closePath();const r=g.createRadialGradient(cx,cy,100,cx,cy,1500);r.addColorStop(0,'rgba(255,170,40,.75)');r.addColorStop(.35,'rgba(255,60,120,.42)');r.addColorStop(1,'rgba(90,60,255,.05)');g.fillStyle=r;g.fill()}
 // Sterne und Konfetti
 for(let i=0;i<320;i++){const x=rnd()*W,y=rnd()*H*.62,r=1.5+rnd()*5;g.fillStyle=['#fff','#ffe9a8','#9fe8ff','#ffb3e6'][i%4];g.globalAlpha=.35+rnd()*.6;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 for(let i=0;i<46;i++){g.globalAlpha=.75;g.fillStyle=['#ffd23a','#ff5aa8','#38d9ff','#8cff6a'][i%4];star(g,rnd()*W,rnd()*H*.55,9+rnd()*17);g.fill()}g.globalAlpha=1;
 // Kirmes-Silhouette hinter der Mitte: Zelte, Wimpel, Riesenrad
 const tent=(x,y,w,h,a,b)=>{const n=8;for(let i=0;i<n;i++){g.fillStyle=i%2?a:b;g.beginPath();g.moveTo(X(x),Y(y+h));g.lineTo(X(x-w/2+w*i/n),Y(y+h*.42));g.lineTo(X(x-w/2+w*(i+1)/n),Y(y+h*.42));g.fill();g.fillRect(X(x-w*.42+w*.84*i/n),Y(y+h*.42),w*.84/n*PS+1,h*.42*PS);g.beginPath();g.arc(X(x-w/2+w*(i+.5)/n),Y(y+h*.42),w/n/2*PS,0,Math.PI);g.fill()}
  g.strokeStyle='#160726';g.lineWidth=7;g.beginPath();g.moveTo(X(x-w/2),Y(y+h*.42));g.lineTo(X(x),Y(y+h));g.lineTo(X(x+w/2),Y(y+h*.42));g.stroke();g.fillStyle='#ffd23a';g.beginPath();g.moveTo(X(x),Y(y+h+.45));g.lineTo(X(x+.45),Y(y+h+.28));g.lineTo(X(x),Y(y+h+.12));g.fill();g.fillStyle='#fff1c4';g.fillRect(X(x)-3,Y(y+h+.45),6,.5*PS)};
 g.save();g.globalAlpha=.95;tent(2.2,13.2,2.3,2.3,'#e8273f','#fff1d6');tent(7.05,13.3,2.3,2.2,'#1b7fe0','#fff1d6');g.restore();
 g.strokeStyle='rgba(255,220,120,.9)';g.lineWidth=9;for(const r of[1.35,1.12]){g.beginPath();g.arc(X(4.55),Y(15.3),r*PS,0,7);g.stroke()}g.lineWidth=5;for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(X(4.55),Y(15.3));g.lineTo(X(4.55)+Math.cos(a)*1.35*PS,Y(15.3)+Math.sin(a)*1.35*PS);g.stroke();g.fillStyle=['#ff4b5c','#ffd23a','#38d9ff','#8cff6a'][i%4];g.beginPath();g.arc(X(4.55)+Math.cos(a)*1.4*PS,Y(15.3)+Math.sin(a)*1.4*PS,22,0,7);g.fill()}
 // Orbitbahnen als leuchtende Straßen
 for(const x of[.53,8.68]){q=g.createLinearGradient(X(x-.5),0,X(x+.5),0);q.addColorStop(0,'rgba(0,220,255,.12)');q.addColorStop(.5,'rgba(0,220,255,.55)');q.addColorStop(1,'rgba(0,220,255,.12)');g.fillStyle=q;g.fillRect(X(x-.5),Y(15),PS,5.6*PS);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=6;for(let y=10;y<15;y+=.55){g.beginPath();g.moveTo(X(x-.25),Y(y));g.lineTo(X(x),Y(y+.22));g.lineTo(X(x+.25),Y(y));g.stroke()}}
 // Schriftzug
 g.save();g.translate(X(MX),Y(3.42));g.scale(.86,.86);outlined(g,'KIRMES',0,-64,128,'#ffd23a','#2a0838',.24);outlined(g,'NACHT',0,38,98,'#ff4f9d','#2a0838',.26);g.restore();
 // Sockelring um die Attraktionen
 g.strokeStyle='#ffd23a';g.lineWidth=10;g.beginPath();g.arc(cx,cy,2.2*PS,0,7);g.stroke();g.strokeStyle='#160726';g.lineWidth=4;g.beginPath();g.arc(cx,cy,2.27*PS,0,7);g.stroke();
 q=g.createRadialGradient(cx,cy,20,cx,cy,2.4*PS);q.addColorStop(0,'rgba(20,6,46,.45)');q.addColorStop(1,'rgba(20,6,46,.86)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,2.17*PS,0,7);g.fill();
}
// Bei allen Tischen gleich: Außenbahnen, Abschussbahn, ausgeschaltete Lampen, Lack
function finishField(g,W,H,X,Y,rnd){let q;
 // Außenbahnen dunkel, Abschussbahn Holz
 g.fillStyle='rgba(10,3,28,.6)';g.fillRect(0,Y(6.7),X(.8),6.7*PS);g.fillRect(X(8.4),Y(6.7),X(.8),6.7*PS);
 q=g.createLinearGradient(X(9.24),0,W,0);q.addColorStop(0,'#5a3013');q.addColorStop(.5,'#a8662c');q.addColorStop(1,'#5a3013');g.fillStyle=q;g.fillRect(X(9.24),Y(15.4),X(.76),15.4*PS);g.strokeStyle='rgba(40,16,4,.35)';g.lineWidth=2;for(let i=0;i<14;i++){const x=X(9.27+i*.052);g.beginPath();g.moveTo(x,Y(15.4));for(let y=15;y>0;y-=.7)g.lineTo(x+rnd()*5,Y(y));g.stroke()}
 g.fillStyle='#ffd23a';for(let y=4;y<15;y+=1.6){g.beginPath();g.moveTo(X(9.64),Y(y+.4));g.lineTo(X(9.85),Y(y));g.lineTo(X(9.43),Y(y));g.fill()}
 // Lampen (ausgeschaltet)
 for(const l of LAMPS){const x=X(l.x),y=Y(l.y),s=l.s*PS;g.lineJoin='round';shape(g,l.sh,x,y,s*1.16,l.rot);g.fillStyle='#160726';g.fill();g.strokeStyle='#fff1c4';g.lineWidth=5;g.stroke();shape(g,l.sh,x,y,s,l.rot);const r=g.createRadialGradient(x,y-s*.2,s*.1,x,y,s*1.1);r.addColorStop(0,l.c+'aa');r.addColorStop(1,l.c+'50');g.fillStyle=r;g.fill();label(g,l,x,y,s,'rgba(255,255,255,.95)','#160726')}
 // Klarlack-Körnung
 g.globalAlpha=.05;for(let i=0;i<5000;i++){g.fillStyle=i%2?'#fff':'#000';g.fillRect(rnd()*W,rnd()*H,2,2)}g.globalAlpha=1}
function label(g,l,x,y,s,col,line){if(!l.label)return;const L=l.label.split('|'),n=Math.max(...L.map(t=>t.length)),z=Math.min(s*(l.sh==='r'?.8:n===1?1.3:.95),(l.sh==='r'?s*3.6:l.sh==='w'?s*2.3:s*2.2)/n);L.forEach((t,i)=>outlined(g,t,x,y+(i-(L.length-1)/2)*z*1.12,z,col,line,.24))}
// Lampenebene: gleiche Form, weiß/farbig, wird additiv nach Helligkeit eingeblendet. Jede Lampe bekommt ein Feld im Atlas.
export function lampAtlas(){const n=8,sz=192,[c,g]=canvas(n*sz,Math.ceil(LAMPS.length/n)*sz);LAMPS.forEach((l,i)=>{const x=(i%n+.5)*sz,y=((i/n|0)+.5)*sz,s=l.sh==='r'?sz*.19:sz*.29;g.save();g.beginPath();g.rect(x-sz/2,y-sz/2,sz,sz);g.clip();
  const h=g.createRadialGradient(x,y,s*.3,x,y,sz*.5);h.addColorStop(0,l.c+'99');h.addColorStop(.6,l.c+'33');h.addColorStop(1,l.c+'00');g.fillStyle=h;g.fillRect(x-sz/2,y-sz/2,sz,sz);
  shape(g,l.sh,x,y,s,l.rot);const r=g.createRadialGradient(x,y,0,x,y,s*1.2);r.addColorStop(0,l.label?l.c:'#fff');r.addColorStop(.3,l.c);r.addColorStop(1,l.c+(l.label?'cc':'ff'));g.fillStyle=r;g.fill();label(g,l,x,y,s,'#fff','#000');g.restore()});return{c,n,rows:Math.ceil(LAMPS.length/n),k:l=>l.sh==='r'?.19:.29}}
// Lichtkegel der Glühlampen unter den Plastiken (fest gemalt, sehr billig für schwache Grafik)
export const BULBS=[[1.5,6,'#ffb060'],[7.7,6,'#ffb060'],[2.4,5.4,'#ff6a90'],[6.8,5.4,'#ff6a90'],[.5,8.1,'#ff9040'],[8.7,8.1,'#ff9040'],[1.5,11.9,'#ff50b0'],[7.7,11.9,'#ff50b0'],[3.45,11.6,'#60ff90'],[5.75,11.6,'#60ff90'],[2.95,15.35,'#ff4050'],[6.15,15.45,'#40b0ff'],[4.5,14.3,'#ffd040'],[4.05,17.2,'#50e0ff'],[5.15,17.2,'#ff60d0'],[2.9,17.2,'#ffc060'],[6.3,17.2,'#ffc060'],[.5,13.5,'#40d0ff'],[8.7,13.5,'#40d0ff'],[1.6,18.2,'#b070ff'],[8.4,18.2,'#b070ff'],[4.6,3.2,'#ff8a50'],[2.0,3.6,'#ffc070'],[7.2,3.6,'#ffc070'],[4.6,19.3,'#ff60a0']];
export function glowMap(){const s=32,[c,g]=canvas(10*s,20*s);g.fillStyle='#000';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='lighter';for(const[x,y,k]of(PAINT[TABLE.id]?PAINT[TABLE.id].bulbs:BULBS)){const r=g.createRadialGradient(x*s,(20-y)*s,2,x*s,(20-y)*s,2.5*s);r.addColorStop(0,k);r.addColorStop(.25,k+'99');r.addColorStop(1,k+'00');g.fillStyle=r;g.fillRect(0,0,c.width,c.height)}return c}
export function bumperCap(col,i){const[c,g]=canvas(256,256);if(PAINT[TABLE.id]){PAINT[TABLE.id].cap(g,col,i);return c}g.fillStyle='#fff1d6';g.fillRect(0,0,256,256);g.translate(128,128);for(let k=0;k<12;k++){g.fillStyle=k%2?col:'#fff1d6';g.beginPath();g.moveTo(0,0);g.arc(0,0,128,k*Math.PI/6,(k+1)*Math.PI/6);g.fill()}g.fillStyle='#160726';g.beginPath();g.arc(0,0,78,0,7);g.fill();g.rotate(-Math.PI/2);g.fillStyle='#ffd23a';star(g,0,0,70);g.fill();outlined(g,'1000',0,6,44,'#fff','#160726',.3);g.rotate(0);return c}
export function sign(text,w,h,bg,fg,bulbs=true){const[c,g]=canvas(w,h);g.fillStyle=bg;g.roundRect(0,0,w,h,h*.18);g.fill();g.strokeStyle='#ffd23a';g.lineWidth=h*.06;g.roundRect(h*.05,h*.05,w-h*.1,h-h*.1,h*.15);g.stroke();let z=h*.56;g.font=`900 ${z}px ${F}`;z*=Math.min(1,(w-h*.6)/g.measureText(text).width);outlined(g,text,w/2,h*.53,z,fg,'#160726',.16);
 if(bulbs){g.fillStyle='#fff6d0';const n=Math.round(w/h*5);for(let i=0;i<n;i++)for(const y of[h*.1,h*.9]){g.beginPath();g.arc(h*.2+(w-h*.4)*i/(n-1),y,h*.035,0,7);g.fill()}}return c}
export function backdrop(){if(PAINT[TABLE.id])return PAINT[TABLE.id].backdrop();const[c,g]=canvas(1024,512),r=seeded(5);const q=g.createLinearGradient(0,0,0,512);q.addColorStop(0,'#0b0628');q.addColorStop(.6,'#45146e');q.addColorStop(1,'#d2386c');g.fillStyle=q;g.fillRect(0,0,1024,512);for(let i=0;i<160;i++){g.fillStyle='#fff';g.globalAlpha=r();g.fillRect(r()*1024,r()*300,2,2)}g.globalAlpha=1;
 g.fillStyle='#fff6d8';g.beginPath();g.arc(880,95,48,0,7);g.fill();g.fillStyle='#1c0838';for(let i=0;i<14;i++){const x=i*80,h=60+r()*110;g.beginPath();g.moveTo(x-20,512);g.lineTo(x-20,512-h*.6);g.lineTo(x+40,512-h-40);g.lineTo(x+100,512-h*.6);g.lineTo(x+100,512);g.fill()}
 for(let i=0;i<200;i++){g.fillStyle=['#ffd23a','#ff7ab8','#62e2ff'][i%3];g.fillRect(r()*1024,370+r()*140,4,4)}outlined(g,'KIRMESNACHT',512,225,122,'#ffd23a','#2a0838',.2);return c}
// Unscharfe Kirmeslichter als Hintergrund rund um den Tisch
export function bokeh(){const T=PAINT[TABLE.id],[c,g]=canvas(960,540),r=seeded(21);const q=g.createLinearGradient(0,0,0,540);q.addColorStop(0,T?T.sky[0]:'#12072c');q.addColorStop(1,T?T.sky[1]:'#07030f');g.fillStyle=q;g.fillRect(0,0,960,540);g.globalCompositeOperation='lighter';for(let i=0;i<120;i++){const x=r()*960,y=r()*540,s=8+r()*34;g.globalAlpha=.03+r()*.09;g.fillStyle=(T?T.bokeh:['#ff8a30','#ff3f8a','#38b4ff','#ffd060','#8a50ff'])[i%5];g.beginPath();g.arc(x,y,s,0,7);g.fill();g.globalAlpha*=.8;g.strokeStyle=g.fillStyle;g.lineWidth=1.5;g.stroke()}return c}
export function apron(){const T=PAINT[TABLE.id];const[c,g]=canvas(1380,300);const q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,T?T.apron[0]:'#b0142e');q.addColorStop(1,T?T.apron[1]:'#4a0716');g.fillStyle=q;g.fillRect(0,0,1380,300);g.strokeStyle='#ffd23a';g.lineWidth=8;g.strokeRect(12,12,1356,276);
 for(const x of[190,1190]){g.fillStyle='#fff1d6';g.beginPath();g.roundRect(x-150,85,300,170,10);g.fill();g.fillStyle='#2a0838';g.textAlign='center';g.font=`900 25px ${F}`;(T?T.cards:[['DOSEN UMWERFEN,','DANN AB IN DIE','GEISTERBAHN!'],['3× RAMPE =','ATTRAKTION','GESCHAFFT!']])[x<600?0:1].forEach((t,i)=>g.fillText(t,x,130+i*42))}
 for(let i=0;i<9;i++){g.fillStyle=i%2?'#ffd23a':'#fff1d6';star(g,410+i*70,225,18);g.fill()}return c}
export function houseFront(){const[c,g]=canvas(384,384);g.fillStyle='#3b2355';g.fillRect(0,0,384,384);g.strokeStyle='#24123a';g.lineWidth=5;for(let y=0;y<384;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(384,y);g.stroke();for(let x=(y/32%2)*32;x<384;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+32);g.stroke()}}for(const x of[70,314]){g.fillStyle='#b6ff5a';g.beginPath();g.moveTo(x-30,170);g.lineTo(x-30,110);g.arc(x,110,30,Math.PI,0);g.lineTo(x+30,170);g.fill();g.fillStyle='#24123a';g.fillRect(x-3,78,6,92);g.fillRect(x-30,125,60,6)}return c}
