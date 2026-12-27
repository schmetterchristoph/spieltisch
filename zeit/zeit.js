// Spielzeit: gemeinsame Regeln und verschlüsselte Verbindung für Spieltisch (Spieltisch.html) und Handy-App (handy/).
// Beide Seiten kennen nur den Verbindungs-Code. Daraus entstehen der Kanalname und der Schlüssel (AES-256-GCM).
// Vermittelt wird über öffentliche MQTT-Server. Sie sehen nur verschlüsselten Text. Ohne Code baut der Tisch keine Verbindung auf.
(root=>{
// Alle Server gleichzeitig: Es genügt, wenn einer davon auf beiden Seiten erreichbar ist.
const SERVER=root.SPIELZEIT_SERVER||['wss://broker.hivemq.com:8884/mqtt','wss://broker.emqx.io:8084/mqtt','wss://test.mosquitto.org:8081/mqtt'];

// ---------- Regeln ----------
// soll = Einstellungen vom Handy. rev: neuere Fassung gewinnt. wt/we: Minuten pro Tag Mo–Fr / Sa–So.
// extra: Zusatzminuten für einen Tag, frei: Tag ohne Grenze, gnade: bis dahin (ms) gilt die Uhrzeit-Grenze nicht.
const NEU={rev:1,limit:false,wt:60,we:120,uhr:false,von:'08:00',bis:'19:00',sperre:false,extra:{d:'',m:0},frei:'',gnade:0};
const zwei=n=>String(n).padStart(2,'0');
const tag=ms=>{const d=new Date(ms);return d.getFullYear()+'-'+zwei(d.getMonth()+1)+'-'+zwei(d.getDate())};
const um=(ms,hhmm)=>{const d=new Date(ms),[h,m]=hhmm.split(':');d.setHours(+h,+m,0,0);return d.getTime()};
const zahl=(v,a,b,d)=>Number.isFinite(v)?Math.min(b,Math.max(a,Math.round(v))):d;
const zeitOk=(v,d)=>/^([01]\d|2[0-3]):[0-5]\d$/.test(v)?v:d;
function pruefen(o){o=o&&typeof o==='object'?o:{};const e=o.extra||{};return{
 rev:zahl(o.rev,0,1e15,0),limit:!!o.limit,wt:zahl(o.wt,0,1440,NEU.wt),we:zahl(o.we,0,1440,NEU.we),uhr:!!o.uhr,von:zeitOk(o.von,NEU.von),bis:zeitOk(o.bis,NEU.bis),
 sperre:!!o.sperre,extra:{d:String(e.d||'').slice(0,10),m:zahl(e.m,-1440,2880,0)},frei:String(o.frei||'').slice(0,10),gnade:zahl(o.gnade,0,1e15,0)}}
const grenze=(s,jetzt)=>{const w=new Date(jetzt).getDay();return w===0||w===6?s.we:s.wt};
const bonus=(s,jetzt)=>s.extra.d===tag(jetzt)?s.extra.m:0;
// Offenes Uhrzeit-Fenster: Sekunden bis Schluss, 0 = zu. „bis“ vor „von“ heißt über Mitternacht.
function fenster(s,jetzt){const a=um(jetzt,s.von),b=um(jetzt,s.bis);let e;
 if(a===b)return Infinity;if(a<b)e=jetzt>=a&&jetzt<b?b:0;else e=jetzt<b?b:jetzt>=a?b+864e5:0;
 return Math.max(0,(e-jetzt)/1000)}
// used: heute gespielte Sekunden. grund: null = offen, sonst 'sperre' | 'zeit' | 'uhr'. rest: Sekunden bis zur Sperre, null = unbegrenzt.
function lage(s,used,jetzt){
 if(s.sperre)return{grund:'sperre',rest:0};
 if(s.frei===tag(jetzt))return{grund:null,rest:null};
 let r=Infinity,g=null;
 if(s.limit){r=Math.max(0,(grenze(s,jetzt)+bonus(s,jetzt))*60-used);if(r<=0)g='zeit'}
 if(s.uhr){const f=Math.max(fenster(s,jetzt),(s.gnade-jetzt)/1000,0);if(f<=0&&!g)g='uhr';r=Math.min(r,f)}
 return{grund:g,rest:g?0:r===Infinity?null:r}}
// Änderungen liefern immer eine neue Fassung mit höherer rev.
const neu=(s,jetzt,o)=>pruefen({...s,...o,rev:Math.max(jetzt,s.rev+1)});
function plus(s,used,jetzt,min){const o={};
 if(s.limit){const g=grenze(s,jetzt);let m=bonus(s,jetzt);if(min>0)m=Math.max(m,Math.ceil(used/60)-g);o.extra={d:tag(jetzt),m:Math.max(-g,m+min)}}
 if(min>0){o.sperre=false;if(s.uhr&&fenster(s,jetzt)<min*60)o.gnade=Math.max(s.gnade,jetzt)+min*6e4}
 else if(s.gnade>jetzt)o.gnade=Math.max(jetzt,s.gnade+min*6e4);
 return neu(s,jetzt,o)}

// ---------- Code ----------
const ABC='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',LEN=12;
const code=()=>[...root.crypto.getRandomValues(new Uint8Array(LEN))].map(b=>ABC[b&31]).join('');
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const codeOk=s=>s.length===LEN&&[...s].every(c=>ABC.includes(c));
const schoen=s=>norm(s).replace(/(.{4})(?=.)/g,'$1-');

// ---------- Verbindung ----------
const te=new TextEncoder(),td=new TextDecoder();
async function schluessel(c){const S=root.crypto.subtle,k=await S.importKey('raw',te.encode(c),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await S.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('spieltisch-spielzeit-v1'),iterations:300000},k,384));
 return{key:await S.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),kanal:'st'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('')}}
const b64=u=>{let s='';for(const x of u)s+=String.fromCharCode(x);return btoa(s)};
async function zu(key,o){const iv=root.crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await root.crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o))));
 const u=new Uint8Array(12+c.length);u.set(iv);u.set(c,12);return b64(u)}
async function auf(key,t){const u=Uint8Array.from(atob(t),c=>c.charCodeAt(0));return JSON.parse(td.decode(await root.crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))))}

// Kleiner MQTT-3.1.1-Client über WebSocket: ein Kanal zum Hören, einer zum Senden, QoS 0
const wort=t=>{const b=te.encode(t);return[b.length>>8,b.length&255,...b]};
function paket(kopf,rumpf){const l=[];let n=rumpf.length;do{let d=n&127;n>>=7;if(n)d|=128;l.push(d)}while(n);return Uint8Array.from([kopf,...l,...rumpf])}
function mqtt(url,hoeren,{da,offen,weg}){let ws,puffer=new Uint8Array(0),ping=null,wach=Date.now(),tot=false;
 const ende=()=>{if(tot)return;tot=true;clearInterval(ping);try{ws.close()}catch(e){}weg()};
 try{ws=new WebSocket(url,'mqtt')}catch(e){setTimeout(ende,0);return{ende,senden(){}}}
 ws.binaryType='arraybuffer';const raus=p=>{if(ws.readyState===1)ws.send(p)};
 ws.onopen=()=>raus(paket(0x10,[...wort('MQTT'),4,2,0,60,...wort('st'+[...root.crypto.getRandomValues(new Uint8Array(9))].map(x=>x.toString(16).padStart(2,'0')).join(''))]));
 ws.onclose=ws.onerror=ende;
 ws.onmessage=e=>{if(tot)return;wach=Date.now();const n=new Uint8Array(e.data),z=new Uint8Array(puffer.length+n.length);z.set(puffer);z.set(n,puffer.length);puffer=z;
  for(;;){let l=0,i=1,m=1,b;if(puffer.length<2)return;do{if(i>=puffer.length)return;b=puffer[i++];l+=(b&127)*m;m*=128}while(b&128&&i<5);
   if(l>65536)return ende();if(puffer.length<i+l)return;const k=puffer[0],r=puffer.slice(i,i+l);puffer=puffer.slice(i+l);
   if(k>>4===2){if(r[1])return ende();raus(paket(0x82,[0,1,...wort(hoeren),0]))}
   else if(k>>4===9){if(r[2]>2)return ende();offen()}
   else if(k>>4===3){const t=(r[0]<<8|r[1])+2+(k&6?2:0);if(r.length>t)da(td.decode(r.slice(t)))}}};
 // Alle 25 Sekunden anklopfen. Bleibt die Antwort aus (auch beim Verbindungsaufbau), neu verbinden.
 ping=setInterval(()=>{if(Date.now()-wach>60000)return ende();raus(Uint8Array.of(0xc0,0))},25000);
 return{ende,wach:()=>wach,senden(kanal,text,merken){raus(paket(merken?0x31:0x30,[...wort(kanal),...te.encode(text)]))}}}

// rolle 'tisch' hört auf <kanal>/t und sendet an <kanal>/h, 'handy' umgekehrt.
// nachricht(o): entschlüsselte Nachricht (jede nur einmal), netz(z): 'an' sobald ein Server steht, sonst 'aus'
function verbinden(c,rolle,{nachricht,netz}){
 let zuEnde=false,K=null,letzte=null;const hoer=rolle==='tisch'?'/t':'/h',send=rolle==='tisch'?'/h':'/t',gesehen=[];
 const S=SERVER.map(url=>({url,m:null,an:false,warte:1000,tm:null}));
 const steht=()=>S.some(s=>s.an),melde=()=>{if(!zuEnde&&netz)netz(steht()?'an':'aus')};
 async function da(t){try{const o=await auf(K.key,t);if(zuEnde||!o||gesehen.includes(o.nr))return;gesehen.push(o.nr);if(gesehen.length>60)gesehen.shift();nachricht(o)}catch(e){/* fremde oder beschädigte Nachricht */}}
 function auf_(s){clearTimeout(s.tm);if(zuEnde||!K||s.m)return;
  const m=s.m=mqtt(s.url,K.kanal+hoer,{da,
   offen(){s.an=true;s.warte=1000;if(letzte&&Date.now()-letzte.t<15000)m.senden(...letzte.p);melde()}, // gerade Gesendetes nachreichen
   weg(){if(s.m!==m)return;s.m=null;s.an=false;melde();if(!zuEnde){s.tm=setTimeout(()=>auf_(s),s.warte*(.8+Math.random()*.4));s.warte=Math.min(s.warte*2,60000)}}})}
 const bereit=schluessel(c).then(k=>{K=k;S.forEach(auf_)});
 // Nach dem Aufwachen oder wenn das Internet wieder da ist: stille Verbindungen ersetzen, wartende sofort versuchen
 const jetzt=()=>S.forEach(s=>{s.warte=1000;if(s.m&&Date.now()-s.m.wach()>35000)s.m.ende();auf_(s)});
 if(root.addEventListener)root.addEventListener('online',jetzt);
 const raus=p=>{letzte={t:Date.now(),p};S.forEach(s=>s.an&&s.m.senden(...p))};
 return{
  // merken: Die Server heben die Nachricht auf, falls die andere Seite gerade aus ist
  async senden(o,merken){try{await bereit;const t=await zu(K.key,{...o,nr:Math.random().toString(36).slice(2)});for(let i=0;i<40&&!steht()&&!zuEnde;i++)await new Promise(r=>setTimeout(r,200));
    if(zuEnde)return false;raus([K.kanal+send,t,merken]);return steht()}catch(e){return false}},
  // Aufgehobene Einstellungen auf den Servern löschen (beim Trennen am Tisch)
  leeren(){if(K)S.forEach(s=>s.an&&s.m.senden(K.kanal+hoer,'',true))},
  jetzt,ende(){zuEnde=true;if(root.removeEventListener)root.removeEventListener('online',jetzt);S.forEach(s=>{clearTimeout(s.tm);if(s.m)s.m.ende()})}}}

const dauer=s=>{const m=Math.ceil(s/60-1e-6),h=Math.floor(m/60);return h?h+' Std'+(m%60?' '+m%60+' Min':''):m+' Min'};
root.SPIELZEIT={NEU,pruefen,lage,plus,neu,grenze,bonus,fenster,tag,code,norm,codeOk,schoen,verbinden,schluessel,zu,auf,dauer};
if(typeof module!=='undefined')module.exports=root.SPIELZEIT;
})(typeof window!=='undefined'?window:globalThis);
