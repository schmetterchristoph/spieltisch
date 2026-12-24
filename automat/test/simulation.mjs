// Spielt den Automaten ohne Bild und prüft Auszahlung, Ablauf und Leitern.
import{Game,LAD,PCT_MONEY,PCT_SS,TABLEAU,STAKE,evaluate}from'../src/game.js';
const sum=a=>a.reduce((x,y)=>x+y,0);const bad=[];
for(const[n,a]of[['Geld',PCT_MONEY],['Serie',PCT_SS],['Tableau',TABLEAU.map(t=>t[1])]])if(sum(a)!==100)bad.push(n+' ergibt nicht 100 %');
const N=+process.argv[2]||60000;
for(const[name,risk]of[['nur annehmen',0],['immer bis 2/3 Sonderspiele riskieren',1]]){
 let paid=0,series=0,games=0,maxSS=0,hits=0;const g=new Game({payout:p=>paid+=p,series:()=>series++,win:()=>hits++,start:()=>games++});g.bank=1e7;g.end=function(){this.phase='idle'};let steps=0;
 while(games<N||g.ss>0){if(g.phase==='idle'){g.q=[];g.hop=null;g.start()}else if(g.phase==='risk'){const f=LAD[g.prize.side][g.prize.i];risk&&f.p?g.roll():g.take()}
  if(g.canRestart()&&g.d[0].idx%4!==1)g.restart();
  if(g.q.length)g.t=Math.max(g.t,Math.min(...g.q.map(e=>e.t)));for(const d of g.d)if(d.mode==='brake'&&!g.q.length)g.t=Math.max(g.t,d.t0+d.T);g.update(1e-6);maxSS=Math.max(maxSS,g.ss);if(++steps>N*400){bad.push('hängt: '+g.phase);break}}
 const rtp=(g.bank-1e7+games*STAKE)/(games*STAKE);console.log(`${name}: ${games} Spiele, Rückzahlung ${(rtp*100).toFixed(1)} %, Serien ${series}, Gewinne ${(hits/games*100).toFixed(1)} %, höchster Sonderspiel-Stand ${maxSS}`);
 if(rtp<.6||rtp>1.0)bad.push('Rückzahlung außerhalb 60 bis 100 %');if(maxSS>110)bad.push('mehr als 110 Sonderspiele')}
if(evaluate(1,4,1).series!==1||evaluate(5,4,1).series!==2||evaluate(5,4,5).series!==3)bad.push('Serien falsch erkannt');
if(evaluate(0,0,0).amt!==40||evaluate(0,4,0).amt!==40)bad.push('40er falsch erkannt');
if(bad.length){console.error('FEHLER',bad);process.exit(1)}console.log('Alles in Ordnung');
