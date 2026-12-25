// node zeit/test/regeln.js : prüft Zeitregeln und Verschlüsselung
const Z=require('../zeit.js'),A=require('assert');
const t=(s)=>new Date(s).getTime(),M=60,S=o=>Z.pruefen({...Z.NEU,...o});
const mo=t('2026-12-21T15:00:00'),sa=t('2026-12-26T15:00:00');
A.deepEqual(Z.lage(S({}),9999,mo),{grund:null,rest:null});
A.equal(Z.lage(S({limit:true}),10*M,mo).rest,50*M);A.equal(Z.lage(S({limit:true}),10*M,sa).rest,110*M);
A.equal(Z.lage(S({limit:true}),60*M,mo).grund,'zeit');
A.equal(Z.lage(S({limit:true,extra:{d:'2026-12-20',m:30}}),60*M,mo).grund,'zeit','Bonus von gestern gilt nicht');
A.equal(Z.lage(S({uhr:true}),0,mo).rest,4*3600);A.equal(Z.lage(S({uhr:true}),0,t('2026-12-21T19:00:00')).grund,'uhr');A.equal(Z.lage(S({uhr:true}),0,t('2026-12-21T07:59:00')).grund,'uhr');
A.equal(Z.lage(S({uhr:true,von:'20:00',bis:'02:00'}),0,t('2026-12-21T23:00:00')).rest,3*3600);A.equal(Z.lage(S({uhr:true,von:'20:00',bis:'02:00'}),0,t('2026-12-21T01:00:00')).rest,3600);
A.equal(Z.lage(S({limit:true,uhr:true}),0,t('2026-12-21T18:30:00')).rest,30*M);
A.equal(Z.lage(S({limit:true,uhr:true,frei:'2026-12-21'}),9e4,t('2026-12-21T23:00:00')).grund,null);
A.equal(Z.lage(S({sperre:true,frei:'2026-12-21'}),0,mo).grund,'sperre');
// +15 gibt immer 15 Minuten: nach Überziehen, nach Schlafenszeit, bei Sperre
let s=Z.plus(S({limit:true}),100*M,mo,15);A.equal(Z.lage(s,100*M,mo).rest,15*M);A.ok(s.rev>=mo);
const nacht=t('2026-12-21T21:00:00');s=Z.plus(S({limit:true,uhr:true}),10*M,nacht,15);A.equal(Z.lage(s,10*M,nacht).rest,15*M);
s=Z.plus(s,10*M,nacht,15);A.equal(Z.lage(s,10*M,nacht).rest,30*M);
s=Z.plus(S({limit:true,uhr:true}),10*M,mo,15);A.equal(s.gnade,0,'mitten am Tag bleibt die Schlafenszeit');A.equal(Z.lage(s,10*M,mo).rest,65*M);
A.equal(Z.plus(S({sperre:true,limit:true}),0,mo,15).sperre,false);
s=Z.plus(S({limit:true}),10*M,mo,-15);A.equal(Z.lage(s,10*M,mo).rest,35*M);
s=S({limit:true});for(let i=0;i<9;i++)s=Z.plus(s,10*M,mo,-15);A.equal(Z.lage(s,10*M,mo).grund,'zeit');s=Z.plus(s,10*M,mo,15);A.equal(Z.lage(s,10*M,mo).rest,15*M);
A.ok(Z.neu(S({rev:mo+5000}),mo,{}).rev===mo+5001);
A.deepEqual(Z.pruefen({von:'x',wt:1e9,extra:null}).von,'08:00');
A.equal(Z.dauer(3540),'59 Min');A.equal(Z.dauer(3600),'1 Std');A.equal(Z.dauer(5400),'1 Std 30 Min');
const c=Z.code();A.ok(Z.codeOk(c));A.equal(Z.norm(Z.schoen(c).toLowerCase()),c);
(async()=>{const k=await Z.schluessel(c),k2=await Z.schluessel(Z.code());const x=await Z.zu(k.key,{a:'ä'});A.deepEqual(await Z.auf(k.key,x),{a:'ä'});await A.rejects(Z.auf(k2.key,x));A.ok(/^st[0-9a-f]{32}$/.test(k.kanal));A.notEqual(k.kanal,k2.kanal);console.log('Regeln und Verschlüsselung ok')})();
