// Verbindet Spiel, 3D-Bild, Anzeige und Berührung. Wird von Spieltisch.html über window.Flipper3D gestartet.
import{Scene3D,QUAL}from'./scene3d.js';import{Game,GOALS,scores,store}from'./game.js';import{DMD,W as DW,H as DH,fmt}from'./dmd.js';import{Snd,SFX}from'./audio.js';
const CSS=`.f3{position:fixed;inset:0;z-index:0;overflow:hidden;background:#05020f;pointer-events:none;color:#fff;font-family:"Segoe UI",Arial,sans-serif}.f3 .ro{position:absolute;left:50%;top:50%;transform-origin:50% 50%;overflow:hidden}.f3 canvas{display:block;touch-action:none}.f3 .gl{position:absolute;inset:0;width:100%;height:100%}
.f3 .dm{position:absolute;border-radius:.9em;border:.35em solid #1a1420;box-shadow:0 0 0 .12em #6b5a3a,0 0 2.4em rgba(255,110,20,.45);background:#120602}.f3 .bt{position:absolute;display:grid;place-items:center;border-radius:50%;font-weight:900;text-align:center;line-height:1.05;border:.14em solid rgba(255,255,255,.75);background:radial-gradient(circle at 40% 30%,rgba(255,255,255,.35),rgba(255,40,80,.28));color:#fff;text-shadow:0 .08em .2em #000;transition:transform .05s}.f3 .bt.on{transform:scale(.92);background:radial-gradient(circle,rgba(255,255,255,.75),rgba(255,40,80,.6))}
.f3 .la{background:radial-gradient(circle at 40% 30%,#ffe27a,#e08a00);color:#2a1000;text-shadow:none;border-color:#fff6d0;animation:f3p 1s infinite alternate}.f3 .la i{position:absolute;inset:-.55em;border-radius:50%;background:conic-gradient(#ff3050 var(--k),rgba(255,255,255,.18) 0);-webkit-mask:radial-gradient(closest-side,transparent 84%,#000 85%);mask:radial-gradient(closest-side,transparent 84%,#000 85%)}@keyframes f3p{to{box-shadow:0 0 1.4em #ffc030}}
.f3 .pa{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(18,6,40,.93);border:.12em solid #ffd23a;border-radius:1.1em;padding:1em 1.2em;text-align:center;box-shadow:0 0 3em rgba(255,60,160,.5)}.f3 .pa h2{margin:0 0 .5em;font-size:1.35em}.f3 .pa p{margin:.5em 0 0;font-size:.72em;opacity:.85;line-height:1.35}.f3 .rw{display:flex;gap:.6em;justify-content:center;align-items:center}
.f3 .b{min-width:2.4em;padding:.55em .5em;border-radius:.6em;background:linear-gradient(#ffe27a,#f09a10);color:#2a1000;font-weight:900;font-size:1.25em}.f3 .b.g{background:rgba(255,255,255,.16);color:#fff;font-size:.95em}.f3 ol{margin:0 0 .7em;padding:0;list-style:none;font-size:.95em;font-weight:700}.f3 li{display:flex;justify-content:space-between;gap:2em;padding:.18em 0;border-bottom:.06em solid rgba(255,255,255,.15)}
.f3 .sd{position:absolute;font-weight:700}.f3 .sd div{display:flex;justify-content:space-between;gap:.6em;padding:.38em .7em;margin-bottom:.35em;border-radius:.5em;background:rgba(255,255,255,.08)}.f3 .sd div.ok{background:rgba(60,220,110,.35)}.f3 .sd div.me{background:rgba(255,190,40,.35)}.f3 .sd h3{margin:.6em 0 .4em;font-size:1em;color:#ffd23a}.f3 .mu{background:rgba(0,0,0,.5);border-color:rgba(255,255,255,.4)}.f3 .ch{font-size:2em;font-weight:900;width:1.3em}`;
export function create(host){
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 const el=(c,p,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;p.append(e);return e};
 const root=el('f3',document.body),ro=el('ro',root),gl=document.createElement('canvas');gl.className='gl';ro.append(gl);const dm=document.createElement('canvas');dm.className='dm';ro.append(dm);const dx=dm.getContext('2d');
 let sc;try{sc=new Scene3D(gl)}catch(e){root.remove();st.remove();throw e}
 const saved=store.get();if(saved.q>=0&&saved.q<QUAL.length)sc.q=saved.q;if(saved.mus===false)Snd.musicOn=false;
 const D=new DMD(),G=new Game(sc,D);let seat=host.seat||0,lw=1,lh=1,port=false,mode='seat',panel=null,dead=false,mask=null,sig='';
 const bl=el('bt',ro,'◀'),br=el('bt',ro,'▶'),la=el('bt la',ro,'<i></i><span>AB-<br>SCHUSS</span>'),mu=el('bt mu',ro,'♪'),sd=el('sd',ro),sr=el('sd',ro);
 function layout(){const W=innerWidth,H=innerHeight;port=seat%2===1;lw=port?H:W;lh=port?W:H;port=lw<lh;const a=[0,90,180,-90][seat];ro.style.cssText=`width:${lw}px;height:${lh}px;transform:translate(-50%,-50%) rotate(${a}deg)`;const u=Math.min(lw,lh);
  sc.size(lw,lh);sc.snapCam();const pw=port?lw*.735:Math.max(lw*.2,Math.min(lw*.31,(lw-lh*.86)/2-u*.03)),w=Math.round(pw),h=Math.round(w/4);const dpr=Math.min(devicePixelRatio||1,2),k=Math.max(2,Math.floor(w*dpr/DW));dm.width=DW*k;dm.height=DH*k;
  dm.style.cssText=`font-size:${u*.012}px;width:${w}px;height:${h}px;`+(port?`left:${(lw-w)/2-u*.004}px;top:${u*.004}px`:`right:${u*.02}px;top:${u*.13}px`);
  mask=document.createElement('canvas');mask.width=dm.width;mask.height=dm.height;const m=mask.getContext('2d');for(let y=0;y<DH;y++)for(let x=0;x<DW;x++){m.beginPath();m.arc((x+.5)*k,(y+.5)*k,k*.45,0,7);m.fill()}D.last=-1;
  const B=(e,x,y,r,f)=>e.style.cssText=`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;font-size:${f}px;box-sizing:border-box`;const r=u*.075;
  if(port){B(bl,r*1.25,lh-r*1.25,r,r);B(br,lw-r*1.25,lh-r*1.25,r,r);B(la,lw-r*1.35,lh-r*3.9,r*1.02,r*.36);B(mu,u*.06,u*.19,u*.034,u*.034)}
  else{const q=u*.12;B(bl,q*1.35,lh-q*1.35,q,q);B(br,lw-q*1.35,lh-q*1.35,q,q);B(la,lw-q*1.35,lh-q*3.75,q*.9,q*.32);B(mu,lw-u*.06,u*.13+h+u*.075,u*.034,u*.034)}
  sd.style.cssText=port?'display:none':`left:${u*.02}px;top:${u*.13}px;width:${pw}px;font-size:${Math.min(u*.026,pw*.06)}px`;sr.style.cssText=port?'display:none':`right:${u*.13}px;top:${u*.13+h+u*.03}px;width:${pw-u*.11}px;font-size:${Math.min(u*.026,pw*.06)}px`;ro.style.fontSize=u*.04+'px';sig=''}
 function close(){if(panel){panel.remove();panel=null}}
 function open(h){close();panel=el('pa',ro,h);return panel}
 const inside=(e,p,g=0)=>{const r=e.getBoundingClientRect();return r.width&&p.x>r.left-g&&p.x<r.right+g&&p.y>r.top-g&&p.y<r.bottom+g};
 const local=p=>{const x=p.x-innerWidth/2,y=p.y-innerHeight/2;return[[x,y],[y,-x],[-x,-y],[-y,x]][seat].map((v,i)=>v+(i?lh:lw)/2)};
 function players(){mode='menu';open(`<h2>Wie viele Spieler?</h2><div class="rw">${[1,2,3,4].map(n=>`<span class="b" data-n="${n}">${n}</span>`).join('')}</div><p>Links tippen: linker Flipper · Rechts tippen: rechter Flipper<br>Oben auf den Tisch tippen: rütteln (nicht zu oft!)</p><div class="rw" style="margin-top:.8em"><span class="b g" data-back="1">Anderer Platz</span></div>`)}
 G.onName=p=>{mode='name';let c=(store.get().last||'AAA').split('');const A='ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ♥'.replace('♥','').split('');const dr=()=>{const h=`<h2>${G.ps.length>1?'Spieler '+p.n+': ':''}Platz in der Bestenliste!</h2><div class="rw">${c.map((x,i)=>`<div><div class="b g" data-u="${i}">▲</div><div class="ch" style="margin:.1em auto">${x}</div><div class="b g" data-d="${i}">▼</div></div>`).join('')}</div><div class="rw" style="margin-top:.8em"><span class="b" data-ok="1">Fertig</span></div>`;if(panel)panel.innerHTML=h;else open(h)};close();dr();
  G.nameTap=t=>{const s=(i,d)=>{c[i]=A[(A.indexOf(c[i])+d+A.length)%A.length];SFX.tick();dr()};if(t.u)s(+t.u,1);else if(t.d)s(+t.d,-1);else if(t.ok){store.set({last:c.join('')});close();SFX.start();G.setName(c.join(''))}}};
 G.onResult=r=>{mode='result';Snd.music('attract');open(`<h2>${r.length>1?'Spieler '+r[0].n+' gewinnt!':'Gut gespielt!'}</h2><ol>${r.map(p=>`<li><span>Spieler ${p.n}</span><span>${fmt(p.score)}</span></li>`).join('')}</ol><h2 style="font-size:1em;color:#ffd23a">Bestenliste</h2><ol>${scores().slice(0,5).map(([n,v],i)=>`<li><span>${i+1}. ${n}</span><span>${fmt(v)}</span></li>`).join('')}</ol><div class="rw"><span class="b" data-again="1">Nochmal</span><span class="b g" data-back="1">Anderer Platz</span></div>`)};
 function begin(n){close();mode='play';G.start(n)}
 function tapPanel(p){for(const b of panel.querySelectorAll('.b'))if(inside(b,p,6)){const d=b.dataset;if(d.n)begin(+d.n);else if(d.again){G.toDemo();players()}else if(d.back){close();G.toDemo();mode='seat'}else if(G.nameTap)G.nameTap(d);return}}
 const act=new Map(),keys=new Set();const hold=()=>{for(let i=0;i<2;i++){const on=[...act.values()].includes(i)||keys.has(i);G.flip(i,on);[bl,br][i].classList.toggle('on',on)}};
 const KM={ArrowLeft:0,ShiftLeft:0,KeyA:0,ArrowRight:1,ShiftRight:1,KeyD:1};
 const kd=e=>{if(mode!=='play'||e.repeat)return;if(e.code in KM){keys.add(KM[e.code]);hold();e.preventDefault()}else if(e.code==='Space'||e.code==='ArrowDown'){G.pullStart();e.preventDefault()}else if(e.code==='ArrowUp')G.nudge(0,1)};
 const ku=e=>{if(e.code in KM){keys.delete(KM[e.code]);hold()}else if(e.code==='Space'||e.code==='ArrowDown')G.pullEnd()};addEventListener('keydown',kd);addEventListener('keyup',ku);
 // Bildqualität passt sich an die Grafikleistung an
 let fT=0,fN=0,good=0,warm=3,maxQ=QUAL.length-1;
 function perf(dt){if(document.hidden||dt>.4){fT=fN=0;return}if(warm>0){warm-=dt;return}fT+=dt;fN++;if(fT<2)return;const ms=fT/fN*1000;fT=fN=0;
  if(ms>21.5&&sc.q>0){maxQ=sc.q-1;sc.setQ(ms>34?Math.max(0,sc.q-2):sc.q-1);good=0;warm=1;store.set({q:sc.q})}else if(ms<18.2){if(++good>=4&&sc.q<maxQ){sc.setQ(sc.q+1);good=0;warm=1;store.set({q:sc.q})}}else good=0}
 let last=performance.now();
 function side(){if(port)return;const p=G.p,k=p&&!G.demo?JSON.stringify([p.cnt,p.done,G.cur,G.ps.map(q=>q.score),G.ball]):'x'+mode;if(k===sig)return;sig=k;
  if(k[0]==='x'){sd.innerHTML='<h3>Bestenliste</h3>'+scores().slice(0,6).map(([n,v],i)=>`<div><span>${i+1}. ${n}</span><span>${fmt(v)}</span></div>`).join('');sr.innerHTML='';return}
  sd.innerHTML='<h3>Attraktionen</h3>'+GOALS.map(([id,n,m])=>`<div class="${p.done[id]?'ok':''}"><span>${n}</span><span>${p.done[id]?'✓':id==='ghost'?p.locks+'/2':Math.min(m,p.cnt[id])+'/'+m}</span></div>`).join('')+'<h3>Alle 5 geschafft: Finale!</h3>';
  sr.innerHTML=G.ps.length>1?G.ps.map((q,i)=>`<div class="${i===G.cur?'me':''}"><span>Spieler ${q.n}</span><span>${fmt(q.score)}</span></div>`).join(''):''}
 const api={game:G,scene:sc,dmd:D,
  needSeat:()=>mode==='seat',seat(){return seat},
  setSeat(s){seat=s;Snd.start();SFX.knock();Snd.music('attract');layout();players()},
  resize:layout,
  down(p){Snd.start();if(inside(mu,p,8)){mu.style.opacity=Snd.toggle()?1:.4;store.set({mus:Snd.musicOn});return}if(panel){tapPanel(p);return}if(mode!=='play')return;
   if(G.laneBall()&&inside(la,p,lw*.02)){act.set(p.id,'p');G.pullStart();return}const[x,y]=local(p);
   if(y<lh*(port?.42:.36)){const k=(x/lw-.5)*2;G.nudge(Math.abs(k)>.25?-Math.sign(k):0,.7);return}act.set(p.id,x<lw/2?0:1);hold()},
  up(p){const a=act.get(p.id);act.delete(p.id);if(a==='p')G.pullEnd();else if(a!==undefined)hold()},
  update(){const now=performance.now(),dt=Math.min(.05,(now-last)/1000);perf((now-last)/1000);last=now;this.tick(dt)},
  tick(dt){G.update(dt);D.update(dt);sc.update(dt,G.view());const lb=mode==='play'&&!!G.laneBall();la.style.visibility=lb?'visible':'hidden';if(lb)la.style.setProperty('--k',G.pull*360+'deg');bl.style.visibility=br.style.visibility=mode==='play'?'visible':'hidden';side()},
  draw(){sc.render();if(D.render(d=>G.dmdBase(d))){dx.globalCompositeOperation='copy';dx.imageSmoothingEnabled=false;dx.drawImage(D.small,0,0,dm.width,dm.height);dx.globalCompositeOperation='destination-in';dx.drawImage(mask,0,0)}},
  destroy(){if(dead)return;dead=true;removeEventListener('keydown',kd);removeEventListener('keyup',ku);Snd.stop();sc.dispose();root.remove();st.remove()}};
 mu.style.opacity=Snd.musicOn?1:.4;layout();return api}
window.Flipper3D={create};
