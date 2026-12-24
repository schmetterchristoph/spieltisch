// Spielt den Tisch ohne Bild mit einem einfachen Automaten und prüft, dass alle Bahnen erreichbar sind und nichts hängen bleibt.
import{Physics}from'../src/physics.js';import{R,LANE}from'../src/layout.js';
const cnt={},balls=+process.argv[2]||150;let inc=k=>cnt[k]=(cnt[k]||0)+1,out=0,total=0,longest=0;
for(let n=0;n<balls;n++){let life=0,dead=false;
 const p=new Physics((t,b,a,c)=>{if(t==='drain'){dead=true;inc('drain x '+Math.round(b.x))}else if(t==='sensor'||t==='hit'||t==='kick'||t==='railin'||t==='crest'||t==='railend'||t==='railback')inc(t+' '+a);else inc(t);
  if(t==='ghost'){p.remove(b);const s=Math.random()<.5?-1:1;p.add(4.6,10.35,s*(2.2+Math.random()),-12)}
  if(t==='hit'&&/^can/.test(a)){p.by[a].on=false;if([0,1,2].every(i=>!p.by['can'+i].on))p.by.door.on=false}});
 p.add(LANE.x,LANE.y,0,24+Math.random()*16);const rel=[0,0];
 while(!dead&&life<240){p.step(1/60);life+=1/60;for(const b of p.balls){if(!isFinite(b.x+b.y)||b.x<-.3||b.x>10.3||b.y>20.4)out++;if(p.inLane(b))b.vy=24+Math.random()*16;
   p.fl.forEach((f,i)=>{const dx=(b.x-f.x)*f.s;if(!b.rail&&b.y<3.4&&b.y>1.6&&dx>.3&&dx<2&&b.vy<3&&Math.random()<.45){f.held=true;rel[i]=life+.18}})}
  p.fl.forEach((f,i)=>{if(life>rel[i])f.held=false})}
 total+=life;longest=Math.max(longest,life)}
console.log(Object.entries(cnt).sort().map(e=>e.join(': ')).join('\n'));console.log('Ø Sekunden pro Kugel',(total/balls).toFixed(1),'längste',longest.toFixed(0),'außerhalb',out);
const need=['railin L','railin R','crest L','crest R','railend L','railend R','sensor spin','sensor orbR','ghost','hit heartL','hit heartR','sensor top0','sensor top1','sensor top2'];
const miss=need.filter(k=>!cnt[k]);if(miss.length||out){console.error('FEHLER: nie erreicht:',miss,'außerhalb:',out);process.exit(1)}
