// Kugelphysik: feste Schritte mit 1000 Hz, damit auch schnelle Kugeln nie durch Wände rutschen.
import{R,PATHS,pathAt,buildColliders,SENSORS,FLIPS,TABLE,LANE}from'./layout.js';
const G=17,GZ=52,H=1/1000,VMAX=52;
export class Physics{
 constructor(on){this.on=on;this.C=buildColliders();this.by={};for(const c of this.C)if(c.id)this.by[c.id]=c;this.balls=[];this.acc=0;this.time=0;this.dead=false;
  this.fl=FLIPS.map(f=>({...f,a:f.rest,w:0,held:false}));this.caps=TABLE.caps.map(([x,y])=>({cap:true,x,y,z:R,vx:0,vy:0,vz:0,rail:null,cool:{}}));this.mags=TABLE.mags.map(m=>({...m,on:0}));this.alt=0;this.plunge=0;this.nid=1;this.nx=0;this.ny=0}
 add(x,y,vx=0,vy=0){const b={id:this.nid++,x,y,z:R,vx,vy,vz:0,rail:null,sens:new Set(),still:0,cool:{},spin:0};this.balls.push(b);return b}
 remove(b){const i=this.balls.indexOf(b);if(i>=0)this.balls.splice(i,1)}
 inLane(b){return !b.rail&&b.x>9.25&&b.y<2.4&&Math.abs(b.vy)<1.2}
 nudge(dx,dy){for(const b of this.balls)if(!b.rail&&b.x<9.25){b.vx+=dx;b.vy+=dy}}
 step(dt){this.acc+=dt;let n=0;while(this.acc>=H&&n++<120){this.acc-=H;this.tick(H)}if(n>=120)this.acc=0}
 flipperTick(f,h){const tg=f.held&&!this.dead,lim=tg?f.up:f.rest;
  if(tg)f.w=Math.min(25,f.w+1500*h);else f.w=Math.max(-13,f.w-500*h);
  let a=f.a+f.w*h;if(tg?a>=lim:a<=lim){a=lim;f.w=0}f.a=a}
 tick(h){this.time+=h;for(const f of this.fl)this.flipperTick(f,h);
  const B=this.balls;
  for(let i=B.length-1;i>=0;i--){const b=B[i];if(!b)continue;if(b.rail){this.rail(b,h);continue}
   b.vy-=G*h;const d=1-.045*h;b.vx*=d;b.vy*=d;
   if(b.z>R||b.vz){b.vz-=130*h;b.z+=b.vz*h;if(b.z<=R){b.z=R;if(b.vz<-4){this.on('land',b,-b.vz);b.vz*=-.28}else b.vz=0}}
   const v=Math.hypot(b.vx,b.vy);if(v>VMAX){b.vx*=VMAX/v;b.vy*=VMAX/v}
   b.x+=b.vx*h;b.y+=b.vy*h;
   if(b.x>9.25&&b.y<LANE.y&&b.vy<=0){b.y=LANE.y;if(b.vy<-2)this.on('wall',b,-b.vy);b.vy=b.vy<-2?-b.vy*.25:0;b.vx*=.98}
   for(const m of this.mags)if(m.on>0){const dx=m.x-b.x,dy=m.y-b.y,d=Math.hypot(dx,dy);if(d<m.r&&d>.05){const w=Math.sin(this.time*9)>0?1:-1;b.vx+=(dx*55-dy/d*95*w)*h;b.vy+=(dy*55+dx/d*95*w)*h}}
   this.collide(b);if(!B.includes(b)||b.rail)continue;
   for(const f of this.fl)this.flip(b,f);
   for(const s of SENSORS){const inn=Math.hypot(b.x-s.x,b.y-s.y)<s.r&&b.z<.8;if(inn&&!b.sens.has(s.id)){b.sens.add(s.id);this.on('sensor',b,s.id)}else if(!inn&&b.sens.has(s.id))b.sens.delete(s.id)}
   if(!B.includes(b))continue;
   if(b.y<.3&&b.x<9.25){this.remove(b);this.on('drain',b);continue}
   // Festhänger lösen
   const slow=Math.hypot(b.vx,b.vy)<.6&&b.x<9.25&&!(b.y<4.2&&this.fl.some(f=>f.held));b.still=slow?b.still+h:Math.max(0,b.still-h*4);
   if(b.still>2.5){b.still=0;b.vx+=(Math.random()-.5)*12;b.vy+=5+Math.random()*8;this.on('stuck',b)}
  }
  for(const m of this.mags)if(m.on>0)m.on-=h;
  for(const c of this.caps){c.vy-=G*h;c.vx*=1-.3*h;c.vy*=1-.3*h;c.x+=c.vx*h;c.y+=c.vy*h;this.collide(c)}
  const A=this.caps.length?B.concat(this.caps):B;
  for(let i=0;i<B.length;i++)for(let j=i+1;j<A.length;j++){const a=B[i],b=A[j];if(a.rail||b.rail)continue;const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d>=2*R||d===0)continue;
   const nx=dx/d,ny=dy/d,p=(2*R-d)/2;a.x-=nx*p;a.y-=ny*p;b.x+=nx*p;b.y+=ny*p;const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0){const k=vn*.96;a.vx+=k*nx;a.vy+=k*ny;b.vx-=k*nx;b.vy-=k*ny;if(vn<-2)this.on('ballball',a,-vn)}}
 }
 rail(b,h){const r=b.rail,P=r.P,a=pathAt(P,r.s);const acc=-(G*a.t[1]+GZ*a.t[2]);r.v+=acc*h;r.v*=1-.12*h;
  if(r.s>P.crest){if(!r.over){r.over=true;this.on('crest',b,P.name)}r.v=Math.min(Math.max(r.v,10),24)}
  r.s+=r.v*h;
  if(r.s<=0){b.rail=null;const p=pathAt(P,0);b.x=p.x;b.y=p.y-.05;b.z=R;b.vx=(Math.random()-.5);b.vy=-Math.max(2,Math.abs(r.v)*.8);b.vz=0;this.on('railback',b,P.name);return}
  if(r.s>=P.L){const p=pathAt(P,P.L);b.rail=null;b.x=p.x;b.y=p.y;b.z=p.z;b.vx=0;b.vy=-5;b.vz=-1;this.on('railend',b,P.name);return}
  const p=pathAt(P,r.s);b.x=p.x;b.y=p.y;b.z=p.z;b.vx=p.t[0]*r.v;b.vy=p.t[1]*r.v}
 hit(b,nx,ny,pen,sx,sy,e,fr){b.x+=nx*pen;b.y+=ny*pen;const vn=(b.vx-sx)*nx+(b.vy-sy)*ny;if(vn>=0)return 0;const im=-vn,ee=im<1.5?e*im/1.5:e*(1-Math.min(.35,im*.008));
  b.vx+=(1+ee)*im*nx;b.vy+=(1+ee)*im*ny;const tx=-ny,ty=nx,vt=(b.vx-sx)*tx+(b.vy-sy)*ty,dv=Math.sign(vt)*Math.min(Math.abs(vt),fr*im);b.vx-=dv*tx;b.vy-=dv*ty;return im}
 collide(b){for(const c of this.C){if(!c.on)continue;let nx,ny,d,m=R+c.r;
   if(c.k==='s'){const dx=c.bx-c.ax,dy=c.by-c.ay,l2=dx*dx+dy*dy;let t=((b.x-c.ax)*dx+(b.y-c.ay)*dy)/l2;t=t<0?0:t>1?1:t;const ex=b.x-c.ax-dx*t,ey=b.y-c.ay-dy*t;d=ex*ex+ey*ey;if(d>=m*m||d===0)continue;d=Math.sqrt(d);nx=ex/d;ny=ey/d}
   else if(c.k==='c'){const ex=b.x-c.x,ey=b.y-c.y;d=ex*ex+ey*ey;if(d>=m*m||d===0)continue;d=Math.sqrt(d);nx=ex/d;ny=ey/d}
   else{const ex=b.x-c.cx,ey=b.y-c.cy,q=Math.hypot(ex,ey);if(Math.abs(q-c.R)>=m||q===0)continue;let a=Math.atan2(ey,ex);if(a<-1e-6)a+=Math.PI*2;if(a<c.a0||a>c.a1)continue;const s=q<c.R?-1:1;nx=ex/q*s;ny=ey/q*s;d=Math.abs(q-c.R)}
   if(c.trigger){if(b.cap)continue;this.trigger(b,c);if(b.rail||!this.balls.includes(b))return;continue}
   if(c.oneway&&(nx*c.oneway[0]+ny*c.oneway[1]<.3||b.vx*c.oneway[0]+b.vy*c.oneway[1]>.01))continue;
   const im=this.hit(b,nx,ny,m-d,0,0,c.e,c.f);
   if(c.kick&&im>(c.min||0)&&!this.dead){const cur=b.vx*nx+b.vy*ny;if(cur<c.kick){b.vx+=(c.kick-cur)*nx;b.vy+=(c.kick-cur)*ny}const a=(Math.random()-.5)*.12,cs=Math.cos(a),sn=Math.sin(a),vx=b.vx;b.vx=vx*cs-b.vy*sn;b.vy=vx*sn+b.vy*cs;this.on('kick',b,c.id,nx,ny)}
   else if(im>.8){const n=this.time;if(c.id&&!(b.cool[c.id]>n)){b.cool[c.id]=n+.12;this.on('hit',b,c.id,im)}else if(im>1.5&&!(b.cool.w>n)){b.cool.w=n+.05;this.on('wall',b,im)}}}}
 trigger(b,c){if(c.id.startsWith('ramp')){if(b.vy>1&&b.y<10.95){let k=c.id[4];if(k==='M')k=(this.alt^=1)?'L':'R';const P=PATHS[k];b.rail={P,s:Math.max(0,b.y-10.55),v:Math.hypot(b.vx,b.vy)*.97,over:false};this.on('railin',b,P.name)}}
  else if(b.vy>0||c.id==='vault'&&b.vx<1)this.on('hole',b,c.id)}
 flip(b,f){const c=Math.cos(f.a),s=Math.sin(f.a),dx=c*f.s*f.len,dy=s*f.len;const px=b.x-f.x,py=b.y-f.y;if(px*px+py*py>6)return;
  let t=(px*dx+py*dy)/(f.len*f.len);t=t<0?0:t>1?1:t;const qx=dx*t,qy=dy*t,ex=px-qx,ey=py-qy,d=Math.hypot(ex,ey),m=R+f.r0+(f.r1-f.r0)*t;if(d>=m||d===0)return;
  const nx=ex/d,ny=ey/d,w=f.w*f.s,cx=qx+nx*.15,cy=qy+ny*.15;const im=this.hit(b,nx,ny,m-d,-w*cy,w*cx,f.w>3?.32:.38,.03);
  if(im>2&&!(b.cool.f>this.time)){b.cool.f=this.time+.06;this.on('flipball',b,im)}}
}
