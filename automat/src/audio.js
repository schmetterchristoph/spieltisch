// Töne im Stil alter Geldspielautomaten, komplett live erzeugt (keine Tondateien, eigene Tonfolgen).
let ac=null,out,sp,room,nb,motG,motF,humG,comp;
export const Snd={on:true,
 start(){try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=5;out=ac.createGain();out.gain.value=this.on?.9:0;out.connect(comp);comp.connect(ac.destination);
   // Kleiner Blechlautsprecher für alle Pieptöne
   sp=ac.createBiquadFilter();sp.type='bandpass';sp.frequency.value=1350;sp.Q.value=.45;const pk=ac.createBiquadFilter();pk.type='peaking';pk.frequency.value=2300;pk.gain.value=5;sp.connect(pk);pk.connect(out);
   nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const L=ac.sampleRate*.7|0,ir=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const q=ir.getChannelData(c);for(let i=0;i<L;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/L,4)}room=ac.createConvolver();room.buffer=ir;const rg=ac.createGain();rg.gain.value=.22;out.connect(room);room.connect(rg);rg.connect(comp);
   const s=ac.createBufferSource();s.buffer=nb;s.loop=true;motF=ac.createBiquadFilter();motF.type='bandpass';motF.frequency.value=420;motF.Q.value=1.4;motG=ac.createGain();motG.gain.value=0;s.connect(motF);motF.connect(motG);motG.connect(out);s.start();
   const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=50;const lf=ac.createBiquadFilter();lf.type='lowpass';lf.frequency.value=260;humG=ac.createGain();humG.gain.value=0;o.connect(lf);lf.connect(humG);humG.connect(out);o.start()}
  if(ac.state==='suspended')ac.resume()}catch(e){ac=null}},
 motor(n){if(!ac)return;const t=ac.currentTime;motG.gain.setTargetAtTime(n*.055,t,.06);humG.gain.setTargetAtTime(n?.05+n*.02:0,t,.06);motF.frequency.setTargetAtTime(300+n*90,t,.1)},
 toggle(){this.on=!this.on;if(ac)out.gain.setTargetAtTime(this.on?.9:0,ac.currentTime,.02);return this.on},
 stop(){this.motor(0);if(ac)setTimeout(()=>ac&&ac.suspend(),500)}};
// Rechteckton aus dem Tongenerator
function b(f,at=0,d=.07,v=.2,type='square'){if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.setValueAtTime(v,t+d*.8);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);g.connect(sp);o.start(t);o.stop(t+d+.02)}
function nz(d,f,q,v,at=0){if(!ac)return;const t=ac.currentTime+at,s=ac.createBufferSource(),l=ac.createBiquadFilter(),g=ac.createGain();s.buffer=nb;l.type='bandpass';l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);s.connect(l);l.connect(g);g.connect(out);s.start(t,Math.random()*1.5,d+.05)}
function thud(f,d,v,at=0){if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.4,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0002,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02)}
const ring=(f,v,d,at=0)=>[1,2.7,5.2].forEach((k,i)=>{if(!ac)return;const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(v/(1+i),t);g.gain.exponentialRampToValueAtTime(.0002,t+d/(1+i));o.connect(g);g.connect(out);o.start(t);o.stop(t+d)});
const N=n=>440*Math.pow(2,(n-69)/12),seq=(ns,st,d=st*.9,v=.2,at=0)=>ns.forEach((n,i)=>n&&b(N(n),at+i*st,d,v));
export const SFX={
 key(){nz(.02,1800,1,.4);thud(170,.05,.35)},
 coin(){ring(3100,.12,.25);nz(.05,4200,2,.25,.06);ring(2500,.09,.3,.12);nz(.04,2600,2,.3,.24);thud(220,.06,.35,.3);seq([84,91],.07,.06,.17,.34)},
 start(){thud(120,.12,.6);nz(.05,900,1,.5);seq([72,76,79],.05,.045,.14)},
 restart(){thud(140,.1,.5);nz(.04,1100,1,.4);seq([79,84],.05,.045,.14)},
 stop(i){thud(105,.13,.9);nz(.035,1500,.9,.75);nz(.05,420,1.2,.6,.02);b(N([67,71,74][i]),.03,.07,.16)},
 nothing(){b(N(55),0,.09,.12)},
 win(){seq([76,79,84,79,84],.075)},
 hop(k){b(N(k%2?83:78),0,.035,.17)},
 hopEnd(){seq([83,0,83,0,88],.055)},
 // Risiko-Pendeln: zwei Töne im Wechsel, je höher die Leiter desto höher der Ton
 pend(hi,i,fast){b(N(64+i*2+(hi?7:0)),0,fast?.04:.075,fast?.2:.1)},
 up(i){const r=64+i*2;seq([r,r+4,r+7,r+12,r+7,r+12,r+16],.05,.045,.22)},
 lose(){[60,56,52,47].forEach((n,i)=>b(N(n),i*.1,.1,.2));b(N(35),.42,.42,.28);thud(80,.3,.4,.42)},
 top(){seq([72,76,79,84,79,84,88,84,88,91,96,0,96,0,96],.075,.07,.23)},
 series(n){const r=70+n*2;for(let k=0;k<2;k++)seq([r,r+4,r+7,r+12,r+7,r+4],.07,.065,.22,k*.42);seq([r+12,0,r+12,r+12,0,r+16],.08,.075,.23,.84)},
 ss(n){for(let i=0;i<Math.min(n,24);i++){b(N(72+i%12),i*.075,.04,.15);nz(.02,2400,2,.3,i*.075)}},
 credit(p){const n=Math.min(10,Math.max(1,p/30|0));for(let i=0;i<n;i++){b(N(88),i*.075,.04,.13);nz(.015,3000,2,.18,i*.075)}},
 three(){seq([79,83,86,91,86,91],.06,.055,.2)},
 money(){seq([48,0,48],.12,.1,.2)},
 toggle(on){seq(on?[79,84]:[84,79],.07,.06,.15)},
 clink(){ring(2300+Math.random()*1500,.11,.18+Math.random()*.2);nz(.025,4500,1.5,.35);thud(300,.03,.15)}};
