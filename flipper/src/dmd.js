// Punktmatrix-Anzeige wie an echten Flippern: 128×32 orange Punkte.
const F5={' ':'0000000000','!':'00005F0000','"':'0007000700','#':'147F147F14','%':'2313086462','&':'3649552250',"'":'0005030000','(':'001C224100',')':'0041221C00','*':'082A1C2A08','+':'08083E0808',',':'0050300000','-':'0808080808','.':'0060600000','/':'2010080402',
0:'3E5149453E',1:'00427F4000',2:'4261514946',3:'2141454B31',4:'1814127F10',5:'2745454539',6:'3C4A494930',7:'0171090503',8:'3649494936',9:'064949291E',':':'0036360000','<':'0814224100','=':'1414141414','>':'0041221408','?':'0201510906',
A:'7E1111117E',B:'7F49494936',C:'3E41414122',D:'7F4141221C',E:'7F49494941',F:'7F09090901',G:'3E4149497A',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F020C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'4649494931',T:'01017F0101',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0708700807',Z:'6151494543','Ä':'7914121479','Ö':'3D4242423D','Ü':'3D4040403D','ß':'7E01494E30','_':'4040404040'};
const NARROW=new Set([' ','.',',',':','!',"'",'I','1']);
const glyph={};for(const k in F5){const c=F5[k].match(/../g).map(h=>parseInt(h,16));let a=0,b=5;if(NARROW.has(k)&&k!==' '){while(!c[a])a++;while(!c[b-1])b--}else if(k===' ')b=3;glyph[k]=c.slice(a,b)}
export const W=128,H=32;
export class DMD{
 constructor(){this.b=new Uint8Array(W*H);this.small=document.createElement('canvas');this.small.width=W;this.small.height=H;this.sx=this.small.getContext('2d');this.id=this.sx.createImageData(W,H);this.q=[];this.cur=null;this.t=0;this.last=-1}
 clear(){this.b.fill(0)}
 px(x,y,v=3){x|=0;y|=0;if(x>=0&&y>=0&&x<W&&y<H)this.b[y*W+x]=v}
 width(s,k=1){let w=0;for(const c of s.toUpperCase().replace(/ẞ/g,'ß'))w+=((glyph[c]||glyph['?']).length+1)*k;return w-k}
 text(s,x,y,k=1,v=3){for(const c of String(s).replace(/ß/g,'\u0001').toUpperCase().replace(/\u0001/g,'ß')){const g=glyph[c]||glyph['?'];g.forEach((col,i)=>{for(let r=0;r<7;r++)if(col>>r&1)for(let a=0;a<k;a++)for(let b=0;b<k;b++)this.px(x+i*k+a,y+r*k+b,v)});x+=(g.length+1)*k}}
 center(s,y,k=1,v=3){s=String(s);while(k>1&&this.width(s,k)>W)k--;this.text(s,Math.round((W-this.width(s,k))/2),y,k,v);return k}
 disc(x,y,r,v=3){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r)this.px(x+i,y+j,v)}
 ring(x,y,r,v=3){const n=Math.ceil(r*7);for(let i=0;i<n;i++)this.px(Math.round(x+Math.cos(i/n*6.283)*r),Math.round(y+Math.sin(i/n*6.283)*r),v)}
 line(x0,y0,x1,y1,v=3){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0||1;for(let i=0;i<=n;i++)this.px(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),v)}
 // Meldung einreihen; höhere Wichtigkeit verdrängt niedrigere
 show(l1,l2='',d=1.6,anim='',pr=1){if(this.cur&&this.cur.pr>pr)return;if(this.cur&&this.cur.pr<=pr)this.q=[];this.cur={l1,l2,d,anim,pr,t:0}}
 update(dt){this.t+=dt;if(this.cur){this.cur.t+=dt;if(this.cur.t>this.cur.d)this.cur=null}}
 render(base){const f=Math.floor(this.t*24);if(f===this.last)return false;this.last=f;this.clear();if(this.cur)this.msg(this.cur);else base(this);
  const d=this.id.data,P=[[38,12,2],[120,38,4],[205,72,8],[255,124,26]];for(let i=0;i<W*H;i++){const c=P[this.b[i]];d[i*4]=c[0];d[i*4+1]=c[1];d[i*4+2]=c[2];d[i*4+3]=255}this.sx.putImageData(this.id,0,0);return true}
 msg(m){const t=m.t,bl=Math.floor(t*8)%2;if(m.anim&&ANIM[m.anim]){ANIM[m.anim](this,t,m);if(Math.max(this.width(m.l1,2),this.width(m.l2||''))>82)for(let i=0;i<W*H;i++)if(this.b[i])this.b[i]=1}
  if(m.l2){this.center(m.l1,m.anim==='count'?2:3,2,3);this.center(m.l2,22,1,bl||t>.6?3:1)}else this.center(m.l1,this.width(m.l1,3)<=W?6:9,this.width(m.l1,3)<=W?3:2,bl&&t<.7?1:3)}}
const ANIM={
 coaster(D,t){for(let x=0;x<W;x++){const y=z(x);D.px(x,y,1);if(x%6===0)for(let j=y+1;j<H;j+=2)D.px(x,j,1)}for(let k=0;k<4;k++){const x=((t*90-k*8)%(W+40)),y=z(x);D.disc(x,y-2,2,2)}function z(x){return Math.round(20+Math.sin(x*.07)*9)}},
 ghost(D,t){for(const s of[-1,1]){const x=64+s*(50-Math.sin(t*3)*3),y=13+Math.sin(t*5+s)*3;D.disc(x,y,7,2);for(let i=-7;i<=7;i++)for(let j=0;j<9+((i+Math.floor(t*8))&3);j++)D.px(x+i,y+j,2);D.disc(x-3,y-1,1,0);D.disc(x+3,y-1,1,0);D.disc(x,y+4,1,0)}},
 fire(D,t){for(let k=0;k<6;k++){const p=(t*1.3+k*.37)%1,x=(k*47+Math.floor(t*1.3+k*.37)*31)%W,y=6+(k*13)%18;for(let i=0;i<10;i++){const a=i*.628;D.px(x+Math.cos(a)*p*15,y+Math.sin(a)*p*11,p<.6?2:1)}}},
 spin(D,t){for(let k=0;k<2;k++){const x=k?112:15;for(let i=0;i<8;i++){const a=i*.785+t*4;D.line(x,4,x+Math.cos(a)*12,20+Math.sin(a)*4,1);D.disc(x+Math.cos(a)*12,20+Math.sin(a)*4,1,2)}}},
 rays(D,t){for(let i=0;i<14;i++){const a=i*.4488+t*1.5;D.line(64+Math.cos(a)*26,16+Math.sin(a)*12,64+Math.cos(a)*80,16+Math.sin(a)*50,1)}},
 heart(D,t){for(const x of[12,115]){const r=1+Math.sin(t*9)*.18;for(let j=-9;j<=9;j++)for(let i=-10;i<=10;i++){const u=i/(8*r),v=-j/(8*r),q=u*u+v*v-.55;if(q*q*q-u*u*v*v*v<0)D.px(x+i,14+j,2)}}}};
Object.assign(ANIM,{
 bats(D,t){for(let k=0;k<5;k++){const x=((t*70+k*37)%150)-10,y=8+Math.sin(t*4+k*2)*5+(k%3)*6,f=Math.sin(t*22+k)>0?-3:2;D.disc(x,y,1,2);D.line(x-6,y+f,x,y,2);D.line(x+6,y+f,x,y,2)}},
 stairs(D,t){for(let i=0;i<16;i++){const o=(t*18)%8,x=i*8-o,y=30-i*1.8;D.line(x,y,x+8,y,1);D.line(x+8,y,x+8,y-2,1)}},
 pool(D,t){const p=(t*.9)%1;D.disc(-6+p*150,26,4,2);for(const[x,y]of[[8,8],[118,8]]){D.ring(x,y,6,2);D.disc(x,y,2,2)}},
 notes(D,t){for(let k=0;k<6;k++){const x=8+k*22,y=26-((t*22+k*13)%34);D.disc(x,y,2,2);D.line(x+2,y,x+2,y-7,2);D.line(x+2,y-7,x+5,y-5,2)}}});
ANIM.count=ANIM.rays;
export const fmt=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
