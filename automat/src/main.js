// Verbindet Spielablauf, 3D-Bild, Töne und Berührung. Wird von Spieltisch.html über window.Automat3D gestartet.
import{Scene3D,QUAL}from'./scene3d.js';import{Game,LAD,TABLEAU,STAKE,ssStart}from'./game.js';import{BTN,CELLS}from'./layout.js';import{Snd,SFX}from'./audio.js';
const LS='spieltisch.automat',store={get(){try{return JSON.parse(localStorage.getItem(LS))||{}}catch(e){return{}}},set(o){try{localStorage.setItem(LS,JSON.stringify({...this.get(),...o}))}catch(e){}}};
const eur=p=>(p<0?'−':'')+Math.floor(Math.abs(p)/100)+','+String(Math.abs(p)%100).padStart(2,'0');
const POCKET=5000,COINV=[10,100,200,500];
const CSS=`.a3{position:fixed;inset:0;z-index:0;overflow:hidden;background:#120a06;pointer-events:none;color:#ffeccb;font-family:"Segoe UI",Arial,sans-serif}.a3 .ro{position:absolute;left:50%;top:50%;overflow:hidden}.a3 .gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.a3 .pn{position:absolute;box-sizing:border-box;background:rgba(24,10,5,.82);border:.1em solid #a8803a;border-radius:.8em;padding:.8em 1em}.a3 .pn h3{margin:0 0 .4em;font-size:1em;color:#ffcf5c}.a3 .big{font-size:1.9em;font-weight:900;line-height:1.1;font-variant-numeric:tabular-nums}.a3 small{opacity:.75;font-size:.72em}
.a3 .cs{display:flex;gap:.5em;margin-top:.6em;flex-wrap:wrap}.a3 .co{width:2.6em;height:2.6em;flex:none;border-radius:50%;display:grid;place-items:center;font-weight:900;line-height:1;text-align:center;color:#2a221a;background:radial-gradient(circle at 35% 30%,#fff,#aeb4ba 70%);border:.14em solid #6d7278;box-shadow:0 .15em .4em #000}.a3 .co i{font-style:normal;font-size:.5em;display:block}.a3 .co.g{background:radial-gradient(circle at 35% 30%,#ffe9b0,#c08c34 70%);border-color:#7c561a}
.a3 .off{opacity:.35}.a3 .b{display:inline-block;white-space:nowrap;align-self:center;padding:.6em .8em;border-radius:.6em;background:linear-gradient(#ffd765,#e09a14);color:#2a1000;font-weight:800;text-align:center}.a3 .b.k{background:rgba(255,255,255,.14);color:#ffeccb}.a3 .hi{font-size:1.15em;font-weight:700;line-height:1.3;min-height:3.9em}.a3 .ls{font-size:.85em;margin-top:.5em;display:grid;gap:.15em}.a3 .ls div{display:flex;justify-content:space-between}`;
export function create(host){
 const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
 const el=(c,p,h='')=>{const e=document.createElement('div');e.className=c;e.innerHTML=h;p.append(e);return e};
 const root=el('a3',document.body),ro=el('ro',root),gl=document.createElement('canvas');gl.className='gl';ro.append(gl);
 let sc;try{sc=new Scene3D(gl)}catch(e){root.remove();st.remove();throw e}
 if(host.neu)store.set({bank:0,ss:0,pocket:POCKET,taken:POCKET}); // Neustart: frisches Spielgeld, Rekord bleibt
 const sv=store.get();if(sv.q>=0&&sv.q<QUAL.length)sc.q=sv.q;if(sv.snd===false)Snd.on=false;
 let seat=host.seat||0,lw=1,lh=1,port=false,mode='seat',dead=false,pocket=sv.pocket??POCKET,taken=sv.taken??POCKET,best=sv.best||0,log=[],msg='',msgT=0,sigH='',sigW='',pend=0,pendS=false,hop=0,saveT=0;
 const say=(t,s=2.2)=>{msg=t;msgT=s};const note=t=>{log.unshift(t);log.length=Math.min(log.length,5);sigW=''};
 const G=new Game({
  start(){SFX.start();hop=0},restart:()=>SFX.restart(),stop:i=>SFX.stop(i),nothing:()=>SFX.nothing(),win:()=>SFX.win(),
  hop(k,end){end?SFX.hopEnd():SFX.hop(k)},offer(){pend=0},roll(){pend=0},up(s,i){SFX.up(i);sc.flash=.35},lose(s,i){const f=LAD[s][i];SFX.lose();say('Leider verloren.',1.6);note(['Risiko',f.p?'− '+eur(f.p)+' DM':'− '+f.s+' SoSp'])},
  top(){SFX.top();sc.flash=1},series(n){SFX.series(n);sc.flash=.8;say(['','Drei Sonnen! Sonderspiele werden ausgelost.','Drei Sonnen und TRIO! Die linke Leiter wird ausgelost.','Drei Sonnen und zweimal TRIO! Große Ausspielung!'][n],3.6)},
  credit(p){p===300?SFX.three():SFX.credit(p);say('Gewonnen: '+eur(p)+' DM',1.8);if(p>30)note(['Gewinn','+ '+eur(p)+' DM'])},ss(n){SFX.ss(n);if(G.ss>best){best=G.ss;store.set({best})}say(n+' Sonderspiele übernommen!',2.6);note(['Sonderspiele','+ '+n])},half(){},
  toggle:on=>SFX.toggle(on),noMoney(){SFX.money();say('Bitte erst eine Münze einwerfen.')},coin(p){SFX.coin();sc.insert(p)},
  payout(p){pocket+=p;save();let r=p,n=0;const seq=[];for(const v of[500,200,100,10])while(r>=v&&seq.length<30){r-=v;seq.push(v)}for(const v of seq)sc.drop(v,.12*n++);say('Auszahlung: '+eur(p)+' DM',3);note(['Auszahlung',eur(p)+' DM'])},idle(){save()}});
 // Angefangenes Guthaben bleibt nach dem Ausschalten erhalten
 G.bank=sv.bank|0;G.ss=Math.min(110,sv.ss|0);sc.ssPos=G.ss;
 const save=()=>{store.set({bank:G.bank,ss:G.ss,pocket,taken});sigW=''};
 // Beim Schließen läuft das angefangene Spiel ohne Bild und Ton zu Ende, damit kein Einsatz verloren geht
 const settle=()=>{G.auto=G.rAuto=G.wantStart=false;G.emit=(n,p)=>{if(n==='payout')pocket+=p;if(n==='ss'&&G.ss>best){best=G.ss;store.set({best})}};for(let i=0;i<4000&&G.phase!=='idle';i++){if(G.phase==='risk')G.take();G.update(.05)}};
 const wa=el('pn',ro),hp=el('pn',ro);
 function layout(){const W=innerWidth,H=innerHeight;port=(seat%2?H/W:W/H)<1.15;lw=seat%2?H:W;lh=seat%2?W:H;const a=[0,90,180,-90][seat];ro.style.cssText=`width:${lw}px;height:${lh}px;transform:translate(-50%,-50%) rotate(${a}deg)`;const u=Math.min(lw,lh),vis=mode==='play'?'visible':'hidden';
  if(port){const h=Math.max(lh*.13,lh-lw*1.5);const k=Math.min(h,lh*.2);sc.size(lw,lh,k/lh,.01);const f=Math.min(k*.105,lw*.0215);hp.style.cssText=`left:${u*.02}px;bottom:${u*.015}px;width:${lw*.44}px;height:${k-u*.03}px;font-size:${f}px;visibility:${vis}`;wa.style.cssText=`right:${u*.02}px;bottom:${u*.015}px;width:${lw*.5}px;height:${k-u*.03}px;font-size:${f}px;visibility:${vis}`}
  else{sc.size(lw,lh,.005,.005);const pw=Math.min(lw*.27,(lw-lh*.68)/2-u*.03),f=Math.min(u*.026,pw*.056);hp.style.cssText=`left:${u*.02}px;top:${u*.15}px;width:${pw}px;font-size:${f}px;visibility:${vis}`;wa.style.cssText=`right:${u*.02}px;bottom:${u*.03}px;width:${pw}px;font-size:${f}px;visibility:${vis}`}
  sigH=sigW=''}
 const f2=f=>f.p?eur(f.p)+' DM':f.s+' Sonderspiele';
 function hint(){if(msgT>0)return msg;const p=G.prize;switch(G.phase){
  case'idle':return G.bank<STAKE?'Münze antippen und einwerfen. Ein Spiel kostet 0,30 DM Spielgeld.':'Start drücken!';
  case'spin':return G.canRestart()?'Start: linke Scheibe nochmal drehen. Linke Stop-Taste: Mitte anhalten.':G.d[1].mode==='stop'&&G.d[2].mode==='run'?'Rechte Stop-Taste: rechte Scheibe anhalten.':G.inSS?'Sonderspiel läuft: Gestreiftes Feld in der Mitte gewinnt 3,- DM.':'Die Scheiben drehen sich …';
  case'draw':return'Ausspielung! Linke Stop-Taste beendet sie früher.';
  case'risk':{const L=LAD[p.side];return p.i>=L.length-1?'Ganz oben! '+f2(L[p.i])+'!':`${f2(L[p.i])}: Gelbe Taste riskiert auf ${f2(L[p.i+1])}. Rechte Stop-Taste nimmt an.${G.canHalf()?' Linke Stop-Taste nimmt die Hälfte.':''}`}
  case'roll':return'Risiko läuft …'}return'…'}
 function panels(){const h=hint(),k=h+G.auto+G.rAuto;if(k!==sigH){sigH=k;hp.innerHTML=`<h3>Trio · Spielgeld-Automat</h3><div class="hi">${h}</div><small>Start-Automatik ${G.auto?'<b>an</b>':'aus'} · Risiko-Automatik ${G.rAuto?'<b>an</b>':'aus'}</small>${port?'':`<div class="ls" data-log="1">${log.map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`}`}
  const w=[pocket,G.bank>0&&G.phase==='idle',Snd.on,best,log.length&&log[0]].join('|');if(w!==sigW){if(!port&&sigW!==w)sigH='';sigW=w;const bal=pocket+G.bank-taken;wa.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:flex-start"><div><small>Dein Spielgeld</small><div class="big">${eur(pocket)} DM</div></div><span class="b k" data-s="1">${Snd.on?'Ton an':'Ton aus'}</span></div><small>${bal<0?'Verlust':'Gewinn'} bisher: ${eur(Math.abs(bal))} DM${best?' · Rekord: '+best+' Sonderspiele':''}</small><div class="cs">${COINV.map(c=>`<span class="co${c===10?' g':''}${pocket<c?' off':''}" data-c="${c}"><span>${c<100?c:c/100}<i>${c<100?'Pf':'DM'}</i></span></span>`).join('')}${pocket<100&&G.bank<STAKE?'<span class="b" data-n="1">+ 50 DM</span>':`<span class="b k${G.bank>0&&G.phase==='idle'?'':' off'}" data-p="1">Auszahlen</span>`}</div>`}}
 const inside=(e,p,g=4)=>{const r=e.getBoundingClientRect();return r.width&&p.x>r.left-g&&p.x<r.right+g&&p.y>r.top-g&&p.y<r.bottom+g};
 const local=p=>{const x=p.x-innerWidth/2,y=p.y-innerHeight/2;return[[x,y],[y,-x],[-x,-y],[-y,x]][seat].map((v,i)=>v/(i?-lh:lw)*2)};
 const coin=p=>{if(pocket<p){SFX.money();say(pocket<100&&G.bank<STAKE?'Spielgeld alle. Tippe auf „+ 50 DM“.':'Dafür reicht dein Spielgeld nicht.');return}pocket-=p;G.coin(p);save()};
 const pay=()=>{if(G.phase!=='idle'){say('Auszahlen geht, wenn das Spiel zu Ende ist.');return}if(!G.payAll())say('Der Münzspeicher ist leer.')};
 const act=new Map(),down=new Set();const press=(i,id)=>{act.set(id,i);down.add(i);SFX.key();G.press(BTN[i].k)};const rel=id=>{const i=act.get(id);act.delete(id);if(![...act.values()].includes(i))down.delete(i)};
 const KM={Space:1,Enter:1,ArrowLeft:0,KeyR:0,ArrowDown:2,ArrowRight:3};const kd=e=>{if(mode!=='play'||e.repeat)return;if(e.code in KM){press(KM[e.code],e.code);e.preventDefault()}else if(/^(Digit|Numpad)[125]$/.test(e.code))coin(+e.code.slice(-1)*100)};const ku=e=>rel(e.code);addEventListener('keydown',kd);addEventListener('keyup',ku);
 // Lampenbild je nach Spielzustand
 const glow=[0,0,0,0,0];
 function lights(dt){const t=G.t,bl=(f,o=0)=>Math.floor(t*f+o)%2?0:1;sc.dark();const L=(k,v)=>sc.lamp(k,v),ph=G.phase,run=ph==='spin';for(const k of['LT','LB','M','RT','RB'])L(k,.0);
  for(const k of G.win)L(k,bl(5)*.24);glow.fill(0);
  if(mode!=='play'||ph==='idle'&&G.bank<STAKE&&!down.size){const n=Math.floor(t*7);CELLS.forEach(c=>{if(!c.tab){const i=c.zero?0:+c.id.slice(1)+1;L(c.id,(n-i+(c.side==='R'?0:0))%11<3&&(n-i)>=0?1:.0)}else L(c.id,(n+ +c.id.slice(1))%8<2?1:0)});['B0','B1','B2','B3','TM'].forEach((k,i)=>L(k,(n>>2)%5===i?1:.1));if(mode==='play')return;glow[1]=bl(1.5)*.6;return}
  if(ph==='idle'){L('Lz',.0);glow[1]=G.auto?.4:bl(2)}
  if(run){if(G.canRestart()){glow[1]=bl(5);glow[2]=.8}else glow[1]=G.auto?.35:0;if(G.d[0].mode==='stop'&&G.d[1].mode==='run')glow[2]=.8;if(G.d[1].mode==='stop'&&G.d[2].mode==='run')glow[3]=.8}
  if(G.rAuto&&ph!=='risk'&&ph!=='roll')glow[0]=glow[4]=.35;
  if(ph==='draw'){if(G.hop){L(G.hop.tab!==undefined?'T'+G.hop.tab:G.hop.side+G.hop.i,1)}glow[2]=.8;if(G.hop&&G.hop.tab!==undefined)L('TM',1);else L(G.hop&&G.hop.side==='L'?'B1':'B2',G.inSS||LAD[G.hop?.side||'L'][G.hop?.i||0].s?1:.0)}
  const p=G.prize;if(p&&(ph==='risk'||ph==='roll')){const id=p.side+p.i,topm=p.i>=LAD[p.side].length-1;if(topm){CELLS.filter(c=>c.side===p.side&&!c.zero).forEach((c,i)=>L(c.id,Math.floor(t*14-i)%3?0:1));L(id,bl(8));return}
   const f=ph==='roll'?16:5,hi=Math.floor((t-G.t0)*f)%2===0;L(id,ph==='roll'?.25:1);L(p.side+(p.i+1),hi?1:0);L(p.side+'z',hi?0:1);glow[0]=glow[4]=ph==='risk'?(hi?1:.15):0;if(ph==='risk'){glow[3]=.8;if(G.canHalf())glow[2]=.8}
   const k=Math.floor((t-G.t0)*f);if(k!==pend){pend=k;SFX.pend(hi,p.i,ph==='roll')}}
  if(G.lost)L(G.lost+'z',bl(6))}
 // Bildqualität passt sich an die Grafikleistung an
 let fT=0,fN=0,good=0,warm=3,maxQ=QUAL.length-1;
 function perf(dt){if(document.hidden||dt>.4){fT=fN=0;return}if(warm>0){warm-=dt;return}fT+=dt;fN++;if(fT<2)return;const ms=fT/fN*1000;fT=fN=0;
  if(ms>21.5&&sc.q>0){maxQ=sc.q-1;sc.setQ(ms>34?Math.max(0,sc.q-2):sc.q-1);good=0;warm=1;store.set({q:sc.q})}else if(ms<18.2){if(++good>=4&&sc.q<maxQ){sc.setQ(sc.q+1);good=0;warm=1;store.set({q:sc.q})}}else good=0}
 let last=performance.now(),mot=-1,clT=0;const clink=()=>{const n=performance.now();if(n-clT>35){clT=n;SFX.clink()}};
 const api={game:G,scene:sc,
  needSeat:()=>mode==='seat',seat:()=>seat,setSeat(s){seat=s;mode='play';Snd.start();SFX.series(1);layout();panels()},resize:layout,
  down(p){Snd.start();if(mode!=='play')return;for(const e of wa.querySelectorAll('.co,.b'))if(inside(e,p)){const d=e.dataset;if(d.c)coin(+d.c);else if(d.p)pay();else if(d.s){store.set({snd:Snd.toggle()});sigW=''}else if(d.n){pocket+=POCKET;taken+=POCKET;SFX.coin();save()}return}
   if(inside(wa,p)||inside(hp,p))return;const h=sc.pick(...local(p));if(!h)return;if(h.btn!==undefined)press(h.btn,p.id);else if(h.coin)coin(h.coin);else if(h.pay)pay();else if(h.tray)sc.clearCoins()},
  up(p){rel(p.id)},
  update(){const now=performance.now(),dt=(now-last)/1000;perf(dt);last=now;this.tick(Math.min(.05,dt))},
  tick(dt){if(mode==='play')G.update(dt);else G.t+=dt;if(msgT>0)msgT-=dt;const n=G.d.filter(d=>d.mode!=='stop').length;if(n!==mot){mot=n;Snd.motor(n)}lights(dt);sc.update(dt,{discs:G.d,t:G.t,bank:G.bank,ss:G.ss,glow,down,clink});if(mode==='play')panels()},
  draw(){sc.render()},
  running:()=>mode==='play',save:()=>({seat}),
  destroy(){if(dead)return;dead=true;settle();save();removeEventListener('keydown',kd);removeEventListener('keyup',ku);Snd.stop();sc.dispose();root.remove();st.remove()}};
 layout();if(host.saved)api.setSeat(host.saved.seat);return api}
window.Automat3D={create};
