// Spielzeit: gemeinsame Regeln und verschlüsselte Verbindung für Spieltisch (Spieltisch.html) und Handy-App (handy/).
// Beide Seiten kennen nur den Verbindungs-Code. Daraus entstehen der Kanalname und der Schlüssel (AES-256-GCM).
// Der Vermittlungsdienst ntfy.sh sieht deshalb nur verschlüsselten Text. Ohne Code baut der Tisch keine Verbindung auf.
(root=>{
const SERVER=root.SPIELZEIT_SERVER||'https://ntfy.sh';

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

// rolle 'tisch' hört auf <kanal>-t und sendet an <kanal>-h, 'handy' umgekehrt.
// nachricht(o): entschlüsselte Nachricht, netz(z): 'an' | 'aus' | 'voll' (Tageskontingent des Dienstes erschöpft)
function verbinden(c,rolle,{nachricht,netz}){
 let zuEnde=false,es=null,last='',warte=1000,wach=0,tm=null,K=null;const hoer=rolle==='tisch'?'-t':'-h',send=rolle==='tisch'?'-h':'-t';
 const bereit=schluessel(c).then(k=>{K=k;auf_()});
 function auf_(){if(zuEnde||!K)return;clearTimeout(tm);if(es)es.close();
  // Tisch: beim Start auch Änderungen holen, die ankamen, während er aus war (der Dienst hebt sie 12 Stunden auf)
  const seit=last||(rolle==='tisch'?'12h':'');const q=es=new EventSource(SERVER+'/'+K.kanal+hoer+'/sse'+(seit?'?since='+seit:''));wach=Date.now();
  const da=()=>{if(q!==es)return;wach=Date.now();warte=1000};
  q.onopen=()=>{if(q!==es)return;da();netz&&netz('an')};q.addEventListener('keepalive',da);q.addEventListener('open',da);
  q.onmessage=async e=>{da();let m;try{m=JSON.parse(e.data)}catch(x){return}if(m.event&&m.event!=='message')return;if(m.id)last=m.id;
   try{const o=await auf(K.key,m.message);if(!zuEnde)nachricht(o)}catch(x){/* fremde oder beschädigte Nachricht */}};
  q.onerror=()=>{if(q!==es)return;neuVersuch()}}
 function neuVersuch(){if(es){es.close();es=null}if(zuEnde)return;netz&&netz('aus');clearTimeout(tm);tm=setTimeout(auf_,warte);warte=Math.min(warte*2,60000)}
 // Der Dienst meldet sich etwa alle 45 Sekunden. Bleibt das aus, ist die Verbindung tot.
 const iv=setInterval(()=>{if(es&&Date.now()-wach>130000)neuVersuch()},15000);
 const jetzt=()=>{if(!es||Date.now()-wach>60000){warte=1000;auf_()}};
 if(root.addEventListener)root.addEventListener('online',jetzt);
 return{
  // merken: Nachricht wird aufgehoben, falls die andere Seite gerade aus ist
  async senden(o,merken){try{await bereit;const r=await fetch(SERVER+'/'+K.kanal+send+(merken?'':'?cache=no'),{method:'POST',body:await zu(K.key,o)});
    if(r.status===429)netz&&netz('voll');return r.ok}catch(e){return false}},
  jetzt,ende(){zuEnde=true;clearInterval(iv);clearTimeout(tm);if(root.removeEventListener)root.removeEventListener('online',jetzt);if(es)es.close();es=null}}}

const dauer=s=>{const m=Math.ceil(s/60-1e-6),h=Math.floor(m/60);return h?h+' Std'+(m%60?' '+m%60+' Min':''):m+' Min'};
root.SPIELZEIT={NEU,pruefen,lage,plus,neu,grenze,bonus,fenster,tag,code,norm,codeOk,schoen,verbinden,schluessel,zu,auf,dauer};
if(typeof module!=='undefined')module.exports=root.SPIELZEIT;
})(typeof window!=='undefined'?window:globalThis);
