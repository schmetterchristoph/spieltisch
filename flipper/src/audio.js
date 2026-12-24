// Alle Geräusche werden live erzeugt (keine Tondateien): Mechanik wie im echten Flipper, Glockenspiel, Jahrmarktsorgel.
let ac=null,out,rev,mus,sfx,nb,rollN,rollG,rollF,railG,railF,comp;
const rnd=(a,b)=>a+Math.random()*(b-a);
export const Snd={musicOn:true,mode:'',
 start(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
   comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;comp.attack.value=.002;comp.release.value=.18;out=ac.createGain();out.gain.value=.95;out.connect(comp);const tr=ac.createGain();tr.gain.value=.84;comp.connect(tr);tr.connect(ac.destination);this.node=tr;
   sfx=ac.createGain();sfx.connect(out);mus=ac.createGain();mus.gain.value=.34;mus.connect(out);
   nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const L=ac.sampleRate*1.5|0,ir=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){lp+=(Math.random()*2-1-lp)*.45;q[i]=lp*Math.pow(1-i/L,3.2)}}
   rev=ac.createConvolver();rev.buffer=ir;const rg=ac.createGain();rg.gain.value=.55;rev.connect(rg);rg.connect(out);const mr=ac.createGain();mr.gain.value=.25;mus.connect(mr);mr.connect(rev);
   // Rollgeräusch: dauerhaft laufendes Rauschen, Lautstärke und Klang folgen dem Tempo der Kugel
   const loop=(type,f,q)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(sfx);s.start();return[g,b]};
   [rollG,rollF]=loop('bandpass',180,.8);[railG,railF]=loop('bandpass',1500,5)}
  if(ac.state==='suspended')ac.resume()}catch(e){ac=null}},
 stop(){this.mode='';clearInterval(this.tm);this.roll(0,0);if(ac)setTimeout(()=>{if(!this.tm2)ac.suspend()},1200);try{speechSynthesis.cancel()}catch(e){}},
 roll(v,r){if(!ac)return;const t=ac.currentTime;rollG.gain.setTargetAtTime(Math.min(.3,v*.008),t,.04);rollF.frequency.setTargetAtTime(110+v*11,t,.05);railG.gain.setTargetAtTime(Math.min(.22,r*.012),t,.04);railF.frequency.setTargetAtTime(900+r*55,t,.05)}};
function dest(pan,wet,bus){let n=bus||sfx;const g=ac.createGain();if(pan&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=Math.max(-.8,Math.min(.8,pan));g.connect(p);p.connect(n)}else g.connect(n);if(wet){const w=ac.createGain();w.gain.value=wet;g.connect(w);w.connect(rev)}return g}
function tone(f,d,type='sine',v=.2,o={}){if(!ac)return;const t=ac.currentTime+(o.at||0),s=ac.createOscillator(),g=ac.createGain();s.type=type;s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.sweep||d));
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.att||.002));if(o.hold)g.gain.setValueAtTime(v,t+o.hold);g.gain.exponentialRampToValueAtTime(.0002,t+d);s.connect(g);g.connect(dest(o.pan,o.wet,o.bus));
 if(o.vib){const l=ac.createOscillator(),q=ac.createGain();l.frequency.value=o.vib[0];q.gain.value=o.vib[1];l.connect(q);q.connect(s.frequency);l.start(t);l.stop(t+d)}s.start(t);s.stop(t+d+.03)}
function nz(d,f,q,v,o={}){if(!ac)return;const t=ac.currentTime+(o.at||0),s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;b.type=o.type||'bandpass';b.frequency.setValueAtTime(f,t);if(o.to)b.frequency.exponentialRampToValueAtTime(o.to,t+d);b.Q.value=q;
 g.gain.setValueAtTime(o.att?.0001:v,t);if(o.att)g.gain.linearRampToValueAtTime(v,t+o.att);g.gain.exponentialRampToValueAtTime(.0002,t+d);s.connect(b);b.connect(g);g.connect(dest(o.pan,o.wet));s.start(t,Math.random()*1.5,d+.05)}
const metal=(f,v,d,o={})=>[1,2.76,5.4,8.93].forEach((k,i)=>tone(f*k*rnd(.99,1.01),d/(1+i*.7),'sine',v/(1+i*1.1),o));
const chime=(f,v=.2,at=0,pan=0)=>{tone(f,1.1,'sine',v,{at,wet:.5,pan});tone(f*3.01,.5,'sine',v*.35,{at,wet:.5,pan});tone(Math.min(f*6.2,16000),.12,'sine',v*.25,{at,pan});nz(.012,4500,1,v*.8,{at,pan})};
const N=n=>440*Math.pow(2,(n-69)/12);
const run=(ns,st,f)=>ns.forEach((n,i)=>f(N(n),i*st,i));
const brass=(f,at,d=.16,v=.1)=>{tone(f,d,'sawtooth',v,{at,wet:.3,hold:d*.6});tone(f*1.005,d,'square',v*.5,{at,wet:.2,hold:d*.6})};
export const SFX={
 flipUp(p){nz(.035,2400,.9,.5,{pan:p});nz(.05,650,1.4,.7,{pan:p});tone(150,.09,'sine',.6,{to:58,pan:p});tone(1900,.02,'square',.05,{pan:p})},
 flipDown(p){nz(.03,1300,1.2,.25,{pan:p});tone(110,.06,'sine',.25,{to:60,pan:p})},
 flipBall(v,p){nz(.03,1600,1,Math.min(.5,v*.02),{pan:p});tone(230,.05,'triangle',Math.min(.3,v*.012),{to:120,pan:p})},
 wall(v,p){const k=Math.min(1,v/22)*1.8;nz(.035,900+k*900,1.5,.35*k,{pan:p});tone(320,.04,'triangle',.2*k,{to:140,pan:p})},
 metal(v,p){const k=Math.min(1,v/18);metal(1350,.17*k,.35,{pan:p,wet:.2})},
 bumper(i,p){nz(.05,1900,.7,.55,{pan:p});tone(190,.13,'sine',.8,{to:48,pan:p});chime([N(76),N(79),N(84)][i%3],.17,.01,p);tone(900+i*200,.1,'sawtooth',.05,{to:220,pan:p})},
 sling(p){nz(.045,2900,.8,.6,{pan:p});tone(260,.08,'sine',.6,{to:70,pan:p});tone(1500,.09,'square',.04,{to:380,pan:p})},
 can(p){metal(rnd(620,820),.26,.5,{pan:p,wet:.35});nz(.12,3800,.7,.4,{pan:p,wet:.2});for(let i=1;i<5;i++)metal(rnd(700,1100),.07/i,.15,{pan:p,at:.11*i+rnd(0,.04)})},
 cansUp(){for(let i=0;i<3;i++){nz(.05,900,1,.45,{at:i*.09});metal(700,.08,.2,{at:i*.09})}},
 heart(p){chime(N(81),.2,0,p);chime(N(88),.2,.08,p)},
 lane(i=0){chime(N([72,76,79][i%3]),.24)},
 inlane(p){chime(N(67),.15,0,p)},
 spin(k,p){nz(.018,3300,2,.3,{pan:p});tone(520+k*9,.05,'square',.06,{pan:p,wet:.2})},
 railin(p){nz(.35,500,1,1,{to:2200,pan:p});tone(200,.4,'sawtooth',.13,{to:700,pan:p})},
 coaster(p){for(let i=0;i<7;i++)nz(.03,1500,2,.7,{at:i*.055,pan:p});tone(420,.9,'sawtooth',.15,{to:1250,sweep:.7,wet:.5,vib:[7,30]});for(let i=0;i<4;i++)tone(rnd(900,1300),.8,'triangle',.09,{at:.25+i*.05,to:rnd(500,700),vib:[rnd(6,9),50],wet:.8})},
 land(p){nz(.04,700,1,.35,{pan:p});metal(900,.06,.2,{pan:p})},
 launch(k){nz(.12,1200,.8,.7);tone(120,.2,'sine',.8,{to:45});metal(260,.12,.5);nz(.6,600,1.2,.25*k,{to:3500,att:.1})},
 pull(k){tone(180+k*260,.05,'triangle',.07);nz(.02,1800,3,.08)},
 drain(){tone(330,1.1,'sawtooth',.14,{to:70,wet:.4,vib:[5,14]});tone(247,1.1,'square',.06,{to:52,wet:.3});tone(65,.5,'sine',.6,{to:35,at:.1})},
 save(){run([67,72,76,84],.07,(f,at)=>brass(f,at))},
 knock(){nz(.02,2500,.6,1);nz(.09,420,1,1);tone(170,.13,'sine',1,{to:60});nz(.4,900,.5,.12,{wet:1})},
 ghost(){[0,.28,.52,.72,.88,1.02].forEach((at,i)=>tone(260-i*18,.24,'sawtooth',.11,{at,to:170-i*12,vib:[24,22],wet:.9}));tone(90,1.8,'sine',.3,{to:55,vib:[5,6],wet:.5});tone(660,1.9,'sine',.1,{to:330,vib:[6,45],wet:1})},
 door(){nz(1,300,6,.5,{to:900,wet:.7});tone(75,1,'sawtooth',.12,{to:140,vib:[11,12],wet:.6})},
 eject(){nz(.06,800,.8,.8);tone(150,.16,'sine',.8,{to:50});nz(.3,1500,1,.3,{to:300,wet:.4})},
 jackpot(){this.knock();run([60,64,67,72,76,79,84,88],.055,(f,at)=>{brass(f,at,.2,.1);chime(f*2,.1,at)});[72,76,79,84].forEach(n=>brass(N(n),.5,.8,.07));for(let i=0;i<3;i++)this.boom(.55+i*.33)},
 boom(at=0){nz(.9,900,.5,.55,{at,to:120,wet:.8,type:'lowpass'});tone(90,.6,'sine',.6,{at,to:30});for(let i=0;i<6;i++)nz(.03,rnd(3000,6000),1,.12,{at:at+rnd(.1,.7),wet:.6})},
 done(){run([67,67,67,72,76,79,84],.1,(f,at)=>brass(f,at,.2,.11));run([84,88,91,96],.07,(f,at)=>chime(f,.13,.7+at))},
 siren(){tone(500,2.2,'sawtooth',.1,{vib:[2.2,220],wet:.4,hold:1.9});tone(505,2.2,'square',.05,{vib:[2.2,220],wet:.4,hold:1.9})},
 tilt(){tone(110,1.4,'square',.25,{hold:1.1});tone(82,1.4,'sawtooth',.2,{hold:1.1});nz(.3,300,1,.6)},
 warn(){tone(220,.18,'square',.18);tone(220,.18,'square',.18,{at:.25})},
 bonus(i){chime(N(60+i%24),.15);nz(.02,2500,2,.15)},
 start(){this.knock();run([60,64,67,72,67,72,76,79],.09,(f,at)=>{brass(f,at,.16,.1);chime(f*2,.08,at)})},
 extra(){this.knock();setTimeout(()=>this.knock(),260);run([72,79,84,79,84,91],.09,(f,at)=>chime(f,.2,at))},
 over(){run([72,71,69,67,65,64,62,60],.16,(f,at)=>brass(f,at,.24,.08))},
 tick(){chime(N(79),.08)},
 // Villa
 book(p){nz(.12,500,.9,.9,{pan:p});tone(140,.12,'sine',.5,{to:70,pan:p});tone(310,.35,'sawtooth',.05,{to:240,vib:[17,20],pan:p,wet:.6})},
 chair(){for(let i=0;i<14;i++)nz(.04,rnd(1500,6000),2,.5,{at:i*.07,wet:.3});tone(60,1.1,'sawtooth',.25,{vib:[55,18],hold:.8});this.thunder(.2)},
 thunder(at=0){nz(.12,3000,.4,.6,{at,wet:.8});nz(2.2,420,.4,.9,{at:at+.05,to:60,type:'lowpass',wet:.9});tone(48,1.8,'sine',.5,{at:at+.08,to:28,vib:[7,6]})},
 magnet(){tone(70,1.3,'sawtooth',.16,{to:190,sweep:1,vib:[13,16],wet:.4});tone(880,1.3,'sine',.07,{to:440,vib:[6,60],wet:.9})},
 // Billard
 clack(v,p){const k=Math.min(1,v/16);tone(2350,.045,'sine',.45*k,{to:1700,pan:p});tone(1180,.05,'triangle',.4*k,{to:800,pan:p});nz(.012,5200,1,.5*k,{pan:p})},
 pot(i,p){this.clack(18,p);tone(150,.1,'sine',.6,{at:.05,to:70,pan:p});for(let k=0;k<4;k++)tone(rnd(1500,2100),.03,'triangle',.12/(k+1),{at:.16+k*.07,pan:p});chime(N([60,62,64,67,69,72,74][i]+12),.2,.06,p)},
 coin(){metal(2400,.16,.25,{at:0});metal(2900,.14,.3,{at:.09});nz(.06,900,1,.5,{at:.32});nz(.25,1400,3,.25,{at:.4});tone(95,.2,'sine',.5,{at:.42,to:60})}};
for(const k in SFX)SFX[k]=SFX[k].bind(SFX);
// ---------- Musik: eigene Drehorgel-Melodien ----------
const organ=(n,at,d,v)=>{const f=N(n);tone(f,d,'square',v*.42,{at,bus:mus,att:.012,hold:d*.75});tone(f*2,d,'triangle',v*.6,{at,bus:mus,att:.012,hold:d*.75,vib:[6,3]});tone(f*3,d*.8,'sine',v*.16,{at,bus:mus,att:.01,hold:d*.5})};
const drum=(k,at,v)=>{if(k)nz2(.04,5200,at,v*.5);else tone(120,.12,'sine',v*1.7,{at,to:48,bus:mus})};
const nz2=(d,f,at,v)=>{if(!ac)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+at;s.buffer=nb;b.type='highpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);s.connect(b);b.connect(g);g.connect(mus);s.start(t,Math.random(),d+.02)};
const CH={C:[48,64,67,72],F:[41,65,69,72],G:[43,62,67,71],D:[50,66,69,72],Am:[45,64,69,72],E:[40,64,68,71],Dm:[50,65,69,74],A7:[45,61,67,69]};
const TUNES={
 play:{bpm:196,beats:3,ch:'C C G G G G C C F F C A7 D G C C'.split(' '),mel:[[76,0,1],[79,1,1],[84,2,1],[83,3,2],[79,5,1],[77,6,1],[79,7,1],[83,8,1],[81,9,2],[79,11,1],[74,12,1],[77,13,1],[81,14,1],[79,15,1],[78,16,1],[79,17,1],[76,18,1],[74,19,1],[76,20,1],[72,21,3],[81,24,1],[84,25,1],[81,26,1],[77,27,2],[81,29,1],[79,30,1],[84,31,1],[79,32,1],[76,33,2],[73,35,1],[74,36,1],[78,37,1],[81,38,1],[79,39,1],[83,40,1],[86,41,1],[84,42,1],[79,43,1],[76,44,1],[72,45,2]]},
 multi:{bpm:330,beats:4,ch:'Am Am E E E E Am Am Dm Dm Am Am E E Am E'.split(' '),mel:[[69,0,1],[72,1,1],[76,2,1],[72,3,1],[81,4,2],[76,6,2],[68,8,1],[71,9,1],[76,10,1],[71,11,1],[80,12,2],[76,14,2],[71,16,1],[74,17,1],[77,18,1],[74,19,1],[80,20,1],[77,21,1],[74,22,1],[71,23,1],[69,24,1],[72,25,1],[76,26,1],[81,27,1],[84,28,3],[86,32,1],[84,33,1],[81,34,1],[77,35,1],[74,36,2],[77,38,2],[84,40,1],[83,41,1],[81,42,1],[76,43,1],[72,44,2],[76,46,2],[83,48,1],[80,49,1],[76,50,1],[74,51,1],[71,52,1],[74,53,1],[77,54,1],[80,55,1],[81,56,3],[76,60,1],[74,61,1],[71,62,1],[68,63,1]]},
 attract:{bpm:120,beats:3,ch:'C F G C Am Dm G C'.split(' '),mel:[[72,0,2],[76,2,1],[77,3,2],[81,5,1],[79,6,1],[77,7,1],[74,8,1],[76,9,3],[72,12,1],[76,13,1],[81,14,1],[77,15,2],[74,17,1],[71,18,1],[74,19,1],[79,20,1],[72,21,3]]}};
// ---------- Musik der anderen Tische ----------
const pluck=(n,at,d,v)=>{const f=N(n);tone(f,Math.max(.35,d*1.4),'sawtooth',v*.5,{at,bus:mus,att:.003});tone(f*2,Math.max(.3,d),'square',v*.16,{at,bus:mus,att:.003})}; // Cembalo
const pipe=(n,at,d,v)=>{const f=N(n);tone(f,d*1.1,'square',v*.3,{at,bus:mus,att:.03,hold:d*.8});tone(f/2,d*1.1,'triangle',v*.5,{at,bus:mus,att:.03,hold:d*.8});tone(f*2,d*1.1,'sine',v*.3,{at,bus:mus,att:.03,hold:d*.8})};
const slap=(n,at,d,v)=>{tone(N(n),d,'triangle',v*1.5,{at,bus:mus,att:.004,hold:d*.4});tone(N(n)*1.01,d*.5,'sawtooth',v*.25,{at,bus:mus})};
const guitar=(n,at,d,v)=>{const f=N(n);tone(f,d*1.05,'sawtooth',v*.55,{at,bus:mus,att:.006,hold:d*.6,vib:[6,f*.006]});tone(f*1.004,d,'square',v*.35,{at,bus:mus,att:.006,hold:d*.6})};
Object.assign(CH,{Gm:[43,62,67,70],Bb:[46,62,65,70],Eb:[51,63,67,70],A:[45,61,64,69]});
const VTUNE={
 play:{bpm:158,beats:3,lead:pluck,comp:pluck,bass:pipe,soft:1,ch:'Dm Dm A7 A7 A7 A7 Dm Dm Gm Gm Dm Dm E A7 Dm Dm'.split(' '),mel:[[74,0,1],[77,1,1],[81,2,1],[82,3,2],[81,5,1],[79,6,1],[76,7,1],[73,8,1],[76,9,2],[69,11,1],[73,12,1],[76,13,1],[79,14,1],[82,15,1],[81,16,1],[79,17,1],[77,18,1],[76,19,1],[74,20,1],[69,21,3],[79,24,1],[82,25,1],[86,26,1],[85,27,1],[86,28,1],[82,29,1],[81,30,1],[77,31,1],[74,32,1],[77,33,2],[74,35,1],[76,36,1],[80,37,1],[83,38,1],[82,39,1],[81,40,1],[73,41,1],[74,42,3],[62,45,1],[69,46,1],[74,47,1]]},
 multi:{bpm:340,beats:4,lead:pipe,comp:pluck,bass:slap,ch:'Dm Dm Bb Bb Gm Gm A7 A7 Dm Dm Bb Bb Gm A7 Dm A7'.split(' '),mel:[]},
 attract:{bpm:96,beats:3,lead:pipe,comp:pluck,bass:pipe,soft:1,ch:'Dm Gm A7 Dm Bb Gm A7 Dm'.split(' '),mel:[[69,0,2],[74,2,1],[70,3,2],[67,5,1],[73,6,2],[76,8,1],[74,9,3],[77,12,2],[74,14,1],[79,15,2],[74,17,1],[73,18,1],[70,19,1],[73,20,1],[74,21,3]]}};
VTUNE.multi.ch.forEach((c,b)=>{const t=CH[c];[[t[3],0,1],[t[2],1,1],[t[3],2,1],[t[3]+(b%2?1:3),3,1]].forEach(([n,s,d])=>VTUNE.multi.mel.push([n+(b%4===3?12:0),b*4+s,d]))});
// Rock 'n' Roll: zwölftaktiger Blues in Achteln, Boogie-Bass, Schlagzeug, eigene Gitarrenlicks
const BLUES='C F C C F F C C G F C G'.split(' '),ROOT={C:36,F:41,G:43};
const LICKS=[[[72,0,1],[75,1,1],[76,2,1],[79,3,2],[81,5,1],[79,6,2]],[[84,0,2],[82,2,1],[79,3,1],[81,4,1],[79,5,1],[76,6,1],[72,7,1]],[[79,0,1],[79,1,1],[82,3,1],[79,4,1],[77,5,1],[75,6,1],[72,7,1]],[[72,1,1],[74,2,1],[75,3,1],[76,4,3]]];
const rock=(bpm,seq)=>({bpm,beats:8,boogie:1,lead:guitar,ch:BLUES,mel:BLUES.flatMap((c,b)=>LICKS[seq[b]].map(([n,s,d])=>[n+(c==='F'?5:c==='G'?7:0)-(c==='G'?12:0),b*8+s,d]))});
const BTUNE={play:rock(330,[0,3,1,2,0,3,1,3,2,2,0,1]),play1:rock(300,[2,2,0,3,1,3,0,3,1,0,2,3]),play2:rock(356,[1,0,1,3,2,0,2,3,0,1,1,3]),multi:rock(400,[2,1,2,1,0,1,2,1,1,2,0,1]),attract:rock(250,[0,3,3,3,0,3,3,3,1,3,0,3])};
const SETS={kirmes:TUNES,villa:VTUNE,billard:BTUNE};let SET=TUNES;
Snd.table=function(id){SET=SETS[id]||TUNES;this.mode=''};
Snd.music=function(m){if(this.mode===m)return;this.mode=m;clearInterval(this.tm);this.tm=0;if(!ac||!m)return;const T=SET[m]||SET.play,lead=T.lead||organ,comp=T.comp||organ,bass=T.bass||organ,bt=60/T.bpm,total=T.ch.length*T.beats;let beat=0,next=ac.currentTime+.1;
 this.tm=setInterval(()=>{if(!ac)return;if(next<ac.currentTime-.3)next=ac.currentTime+.05;while(next<ac.currentTime+.25){const at=Math.max(0,next-ac.currentTime);if(this.musicOn){const b=beat%total,c=CH[T.ch[b/T.beats|0]],q=b%T.beats;
   if(T.boogie){const rt=ROOT[T.ch[b/8|0]];slap(rt+[0,0,7,7,9,10,9,7][q],at,bt*.9,.3);drum(1,at,q%2?.13:.24);if(q===0||q===4||q===5)drum(0,at,.34);if(q===2||q===6){nz2(.11,1500,at,.26);for(const n of[12,16,19])tone(N(rt+n+12),bt*.7,'sawtooth',.045,{at,bus:mus})}}
   else if(T.beats===3){if(q===0){bass(c[0],at,bt*.8,.3);drum(0,at,T.soft?.1:.22)}else{for(const n of c.slice(1))comp(n-12,at,bt*.35,.11);if(!T.soft)drum(1,at,.18)}}
   else{if(q%2===0){bass(q?c[0]+7:c[0],at,bt*.8,.3);drum(0,at,.3)}else{for(const n of c.slice(1))comp(n-12,at,bt*.4,.12);drum(1,at,.3)}}
   for(const[n,s,d]of T.mel)if(s===b)lead(n,at,bt*d*.92,.26)}
  beat++;next+=bt}},70)};
Snd.toggle=function(){this.musicOn=!this.musicOn;return this.musicOn};
let duckT=0;Snd.duck=function(d=1.2){if(!ac)return;clearTimeout(duckT);mus.gain.setTargetAtTime(.12,ac.currentTime,.04);duckT=setTimeout(()=>mus.gain.setTargetAtTime(.34,ac.currentTime,.25),d*1000)};
// Ansager
let voice;Snd.say=function(t){try{const s=window.speechSynthesis;if(!s)return;if(!voice)voice=s.getVoices().filter(v=>/^de/i.test(v.lang)).sort((a,b)=>/(natural|online|google|conrad|stefan)/i.test(b.name)-/(natural|online|google|conrad|stefan)/i.test(a.name))[0];if(!voice)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=voice;u.lang='de-DE';u.pitch=.75;u.rate=1.12;u.volume=1;this.duck(1.4);s.speak(u)}catch(e){}};
