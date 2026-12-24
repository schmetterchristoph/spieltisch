// Spielt den Tisch ohne Bild mit einem einfachen Automaten und prüft, dass alle Bahnen erreichbar sind und nichts hängen bleibt.
import{Physics}from'../src/physics.js';import{R,LANE,setTable}from'../src/layout.js';
const tab=process.argv[3]||'kirmes',TB=setTable(tab);
const cnt={},balls=+process.argv[2]||150;let inc=k=>cnt[k]=(cnt[k]||0)+1,out=0,total=0,longest=0;
for(let n=0;n<balls;n++){let life=0,dead=false;
 const p=new Physics((t,b,a,c)=>{if(t==='drain'){dead=true;inc('drain x '+Math.round(b.x))}else if(t==='sensor'||t==='hole'||t==='hit'||t==='kick'||t==='railin'||t==='crest'||t==='railend'||t==='railback')inc(t+' '+a);else inc(t);
  if(t==='hole'){p.remove(b);const h=TB.hole[a],s=h[2]||(Math.random()<.5?-1:1)*2.6;p.add(h[0],h[1],s+(Math.random()-.5),h[3]);if(a==='vault')p.by.books.on=true}
  if(t==='hit'&&a==='books'&&Math.random()<.3)p.by.books.on=false;if(Math.random()<.01)for(const m of p.mags)m.on=1.2;
  if(t==='hit'&&/^can/.test(a)){p.by[a].on=false;if(tab==='kirmes'&&[0,1,2].every(i=>!p.by['can'+i].on))p.by.door.on=false;if(tab==='billard'&&Math.random()<.2)for(let i=0;i<7;i++)p.by['can'+i].on=true}});
 p.add(LANE.x,LANE.y,0,24+Math.random()*16);const rel=[0,0];
 while(!dead&&life<240){p.step(1/60);life+=1/60;for(const b of p.balls){if(!isFinite(b.x+b.y)||b.x<-.3||b.x>10.3||b.y>20.4)out++;if(p.inLane(b))b.vy=24+Math.random()*16;
   p.fl.forEach((f,i)=>{const dx=(b.x-f.x)*f.s;if(!b.rail&&b.y<f.y+.4&&b.y>f.y-1.4&&dx>.3&&dx<2&&b.vy<3&&Math.random()<.45){f.held=true;rel[i]=life+.18}})}
  p.fl.forEach((f,i)=>{if(life>rel[i])f.held=false})}
 total+=life;longest=Math.max(longest,life)}
console.log(Object.entries(cnt).sort().map(e=>e.join(': ')).join('\n'));console.log('Ø Sekunden pro Kugel',(total/balls).toFixed(1),'längste',longest.toFixed(0),'außerhalb',out);
const need={kirmes:['railin L','railin R','crest L','crest R','railend L','railend R','sensor spin','sensor orbR','hole ghost','hit heartL','hit heartR','sensor top0','sensor top1','sensor top2'],
 villa:['railin R','crest R','railend R','sensor spin','sensor orbR','hole ghost','hole vault','hit books','hit heartR','sensor top0','sensor top1','sensor top2'],
 billard:['crest L','crest R','railend L','railend R','sensor spin','sensor orbR','hole ghost','hit eight',...[0,1,2,3,4,5,6].map(i=>'hit can'+i),'sensor top0','sensor top1','sensor top2']}[tab];
const miss=need.filter(k=>!cnt[k]);if(miss.length||out){console.error('FEHLER: nie erreicht:',miss,'außerhalb:',out);process.exit(1)}
