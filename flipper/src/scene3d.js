import*as T from'three';
import{mergeGeometries}from'three/examples/jsm/utils/BufferGeometryUtils.js';
import{R,MX,PATHS,FLIPS,LAMPS,CANS,LANE,TABLE}from'./layout.js';
import{THEMES}from'./themes.js';
import*as Art from'./art.js';
const mir=x=>2*MX-x,V=(x,y,z)=>new T.Vector3(x,y,z),NL=10;
const vsQuad='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
export const QUAL=[{px:.75e6,ms:0,refl:0,bloom:3},{px:1.15e6,ms:2,refl:0,bloom:4},{px:1.6e6,ms:4,refl:.33,bloom:5},{px:2.1e6,ms:4,refl:.5,bloom:5},{px:4e6,ms:4,refl:.5,bloom:5}];
export class Scene3D{
 constructor(cv){this.cv=cv;this.K=TABLE.id==='kirmes';this.th=THEMES[TABLE.id];const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'high-performance',stencil:false});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;r.info.autoReset=false;
  this.s=new T.Scene();this.s.background=null;this.root=new T.Group();this.s.add(this.root);this.cam=new T.PerspectiveCamera(34,1,2,120);this.cam.up.set(0,0,1);
  this.t=0;this.shake=0;this.shx=0;this.shy=0;this.gi=1;this.giT=1;this.flash=0;this.q=2;this.tex=[];
  this.u={gi:{value:1},pf:{value:null},glow:{value:null},lp:{value:Array.from({length:NL},()=>V(0,0,-9))},lc:{value:Array.from({length:NL},()=>V(0,0,0))},refl:{value:null},rk:{value:0},res:{value:new T.Vector2(1,1)},ball:{value:[V(0,0,-9),V(0,0,-9),V(0,0,-9),V(0,0,-9)]}};
  this.lights=Array.from({length:NL},()=>({v:0,dec:7}));
  this.s.background=this.ctex(Art.bokeh());this.env();this.batch=new Map();this.mats();this.field();this.walls();this.toys();this.rails();this.movers();this.flush();this.dyn();this.post();
  r.shadowMap.needsUpdate=true}
 ctex(c,o={}){const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=Math.min(8,this.r.capabilities.getMaxAnisotropy());Object.assign(t,o);this.tex.push(t);return t}
 // Umgebung für Spiegelungen auf Chrom: dunkle Kneipe mit Neonröhren
 env(){const e=new T.Scene();e.background=new T.Color('#0a0612');const box=(x,y,z,a,b,c,col,k)=>{const m=new T.Mesh(new T.BoxGeometry(a,b,c),new T.MeshBasicMaterial({color:new T.Color(col).multiplyScalar(k)}));m.position.set(x,y,z);e.add(m)};
  box(0,2,9,7,1.1,.2,'#ffe2b0',5);box(0,-6,9,7,.8,.2,'#ffd0a0',3.5);box(-9,2,4,.2,9,.7,'#ff2f9a',7);box(9,2,4,.2,9,.7,'#20c8ff',7);box(0,10,3,12,.2,1.6,'#8040ff',4);box(0,0,-9,20,20,.2,'#40143c',.8);box(-5,-9,3,4,.2,2,'#ffb060',3);
  const p=new T.PMREMGenerator(this.r);this.s.environment=p.fromScene(e,.02).texture;this.s.environmentIntensity=.75;p.dispose();
  const k=this.key=new T.DirectionalLight('#ffe6c8',2.1);k.position.set(-2,3,24);k.target.position.set(5,10,0);k.castShadow=true;k.shadow.mapSize.set(2048,2048);Object.assign(k.shadow.camera,{left:-11,right:11,top:12,bottom:-12,near:4,far:45});k.shadow.radius=3;k.shadow.bias=-.0006;k.shadow.normalBias=.03;this.root.add(k,k.target);
  this.root.add(new T.HemisphereLight('#8a7cff','#ff5f8a',.55));this.fl=[0,1].map(i=>{const l=new T.PointLight(i?'#30b0ff':'#ff3060',0,13,1.6);l.position.set(i?8.4:.8,16.5,3.2);this.root.add(l);return l})}
 mats(){const S=(c,o)=>new T.MeshStandardMaterial({color:c,roughness:.4,metalness:0,...o});this.m={
   chrome:S('#dfe6f0',{metalness:1,roughness:.13}),wire:S('#f4f7ff',{metalness:.7,roughness:.3,envMapIntensity:1.3}),rail:S('#8d93a5',{metalness:.9,roughness:.42,envMapIntensity:.5}),wood:S('#5b2c12',{roughness:.38}),black:S('#140b1e',{roughness:.3}),rubber:S('#f4f0e6',{roughness:.75}),red:S('#d3122c',{roughness:.25}),gold:S('#ffc23a',{metalness:.9,roughness:.25}),cream:S('#fff0d0',{roughness:.35}),
   blue:S('#1668d8',{roughness:.25}),purple:S('#57248c',{roughness:.4}),green:S('#2ad06a',{roughness:.3}),
   plR:new T.MeshStandardMaterial({color:'#ff2440',transparent:true,opacity:.36,roughness:.08,side:T.DoubleSide,depthWrite:false,emissive:'#ff1030',emissiveIntensity:.22}),plB:new T.MeshStandardMaterial({color:'#ff30c8',transparent:true,opacity:.34,roughness:.08,side:T.DoubleSide,depthWrite:false,emissive:'#e010a0',emissiveIntensity:.25}),
   neonR:new T.MeshBasicMaterial({color:new T.Color('#ff3048').multiplyScalar(2.2)}),neonB:new T.MeshBasicMaterial({color:new T.Color('#ff38c0').multiplyScalar(2)}),neonC:new T.MeshBasicMaterial({color:new T.Color('#20d0ff').multiplyScalar(1.9)}),neonG:new T.MeshBasicMaterial({color:new T.Color('#ffb020').multiplyScalar(1.7)})};
  for(const[k,c]of Object.entries(this.th.mat)){const m=this.m[k];m.color.set(c);if(k.startsWith('neon'))m.color.multiplyScalar(2);if(m.transparent)m.emissive.set(c)}}
 add(m,g,x=0,y=0,z=0,rx=0,ry=0,rz=0){if(g.index)g=g.toNonIndexed();for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z));if(!this.batch.has(m))this.batch.set(m,[]);this.batch.get(m).push(g)}
 flush(){for(const[m,G]of this.batch){const me=new T.Mesh(mergeGeometries(G),this.m[m]);const tr=this.m[m].transparent;me.castShadow=!tr&&!m.startsWith('neon');me.receiveShadow=!tr;if(tr)me.renderOrder=5;this.root.add(me);G.forEach(g=>g.dispose())}this.batch.clear()}
 mesh(g,m,x=0,y=0,z=0,p=this.root,sh=true){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;p.add(o);return o}
 // Spielfeldplatte mit Lack, Spiegelung, gemaltem Glühlampenlicht und beweglichen Lichtern
 field(){const u=this.u,pf=u.pf.value=this.ctex(Art.playfield()),gl=u.glow.value=this.ctex(Art.glowMap());
  const m=this.pfm=new T.MeshStandardMaterial({map:pf,roughness:.32,envMapIntensity:.5});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uGI:u.gi,uGlow:u.glow,uLP:u.lp,uLC:u.lc,uRefl:u.refl,uRK:u.rk,uRes:u.res,uBall:u.ball});
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position.xy;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec2 vP;uniform float uGI,uRK;uniform sampler2D uGlow,uRefl;uniform vec3 uLP[${NL}],uLC[${NL}],uBall[4];uniform vec2 uRes;`)
    .replace('#include <opaque_fragment>',`vec3 add=texture2D(uGlow,vP/vec2(10.,20.)).rgb*uGI*1.7;for(int i=0;i<${NL};i++){vec3 d=uLP[i]-vec3(vP,0.);add+=uLC[i]*uLP[i].z/(.35+dot(d,d));}
    float sh=1.;for(int i=0;i<4;i++){vec2 d=(vP-uBall[i].xy+vec2(-.5,-.3)*(uBall[i].z-.1)*.55);float r=.3+uBall[i].z*.14;sh*=1.-.78*smoothstep(r,r*.35,length(d))/(1.+uBall[i].z*.35)*step(0.,uBall[i].z);}
    outgoingLight=(outgoingLight+diffuseColor.rgb*add)*sh;
    if(uRK>0.){vec3 rf=texture2D(uRefl,gl_FragCoord.xy/uRes).rgb;float fr=.13+.5*pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);outgoingLight+=rf*fr*uRK;}
    #include <opaque_fragment>`)};
  const g=new T.PlaneGeometry(10,20);g.translate(5,10,0);this.pf=new T.Mesh(g,m);this.pf.receiveShadow=true;this.root.add(this.pf)}
 capsule(m,ax,ay,bx,by,r,h,z=0){const l=Math.hypot(bx-ax,by-ay),a=Math.atan2(by-ay,bx-ax);this.add(m,new T.BoxGeometry(l,r*2,h),(ax+bx)/2,(ay+by)/2,z+h/2,0,0,a);for(const[x,y]of[[ax,ay],[bx,by]])this.add(m,new T.CylinderGeometry(r,r,h,12),x,y,z+h/2,Math.PI/2)}
 arcWall(m,R0,a0,a1,th,h,z=0){const s=new T.Shape();s.absarc(0,0,R0+th/2,a0,a1,false);s.absarc(0,0,R0-th/2,a1,a0,true);this.add(m,new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:48}),5,15,z)}
 post(){const mk=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,depthBuffer:false,...o});this.mk=mk;const q=(f,un)=>new T.ShaderMaterial({vertexShader:vsQuad,fragmentShader:f,uniforms:un,depthTest:false,depthWrite:false});
  this.pq=new T.Mesh(new T.PlaneGeometry(2,2));this.pq.frustumCulled=false;this.ps=new T.Scene();this.ps.add(this.pq);this.pc=new T.Camera();
  this.mDown=q(`varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb;c/=8.;if(th>0.){c=min(c,vec3(12.));float b=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,b);}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new T.Vector2},th:{value:0}});
  this.mUp=q(`varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);c+=texture2D(t,u+vec2(-px.x*2.,0.)).rgb+texture2D(t,u+vec2(px.x*2.,0.)).rgb+texture2D(t,u+vec2(0.,px.y*2.)).rgb+texture2D(t,u-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb);gl_FragColor=vec4(c/12.*.85,1.);}`,{t:{value:null},px:{value:new T.Vector2}});this.mUp.blending=T.AdditiveBlending;this.mUp.transparent=true;
  this.mOut=q(`varying vec2 u;uniform sampler2D t,b;uniform float k,f,ti;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,u).rgb+texture2D(b,u).rgb*k;c+=c*f*.5;vec2 d=u-.5;c*=1.-dot(d,d)*.75;c=aces(c*.92);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(u*913.7+ti,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},k:{value:.5},f:{value:0},ti:{value:0}})}
 size(w,h,px){this.w=w;this.h=h;const Q=QUAL[this.q],dpr=Math.min(devicePixelRatio||1,2.5,Math.sqrt(Q.px/(w*h)));const pw=Math.max(2,Math.round(w*dpr)),ph=Math.max(2,Math.round(h*dpr));this.r.setSize(pw,ph,false);
  for(const t of[this.rt,this.rr,...(this.mips||[])])t&&t.dispose();this.rt=this.mk(pw,ph,{samples:Q.ms,depthBuffer:true});this.rr=Q.refl?this.mk(Math.round(pw*Q.refl),Math.round(ph*Q.refl),{depthBuffer:true}):null;this.u.refl.value=this.rr?this.rr.texture:null;this.u.rk.value=this.rr?1:0;
  this.mips=[];let a=pw,b=ph;for(let i=0;i<Q.bloom;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);this.mips.push(this.mk(a,b))}this.u.res.value.set(pw,ph);this.frameCam()}
 setQ(q){this.q=q;this.size(this.w,this.h)}
 // Kamera so legen, dass der ganze Tisch ins freie Feld passt (Ränder in Anteilen der Bildhöhe)
 frameCam(){const w=this.w,h=this.h,port=w<h,tilt=port?.5:.8,top=port?w*.2/h:.015,bot=.01;const c=this.cam;c.aspect=w/h;c.fov=port?34:28;c.updateProjectionMatrix();
  const pts=[[-.45,-.75,.6],[10.45,-.75,.6],[-.45,20.4,1.4],[10.45,20.4,1.4],[2,21,3.4],[8,21,3.4]].map(p=>V(...p)),dir=V(0,-Math.sin(tilt),Math.cos(tilt));let ty=10,D=30;
  for(let it=0;it<60;it++){c.position.set(5,ty,0).addScaledVector(dir,D);c.lookAt(5,ty,0);c.updateMatrixWorld();let mx=0,hi=-9,lo=9;for(const p of pts){const q=p.clone().project(c);mx=Math.max(mx,Math.abs(q.x));hi=Math.max(hi,q.y);lo=Math.min(lo,q.y)}const th=1-2*top,tl=-1+2*bot;const k=Math.max(mx/.995,(hi-lo)/(th-tl));D*=1+(k-1)*.6;ty+=((hi-th)+(lo-tl))/2*D*.3}
  this.base={ty,D,dir};this.camK={x:5,y:ty,D}}
 walls(){const A=(...a)=>this.add(...a),B=(m,x0,x1,y0,y1,z0,z1)=>A(m,new T.BoxGeometry(x1-x0,y1-y0,z1-z0),(x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
  B('wood',-.5,-.06,-.8,20.5,-.6,1.25);B('wood',10.06,10.5,-.8,20.5,-.6,1.25);B('wood',-.5,10.5,20.1,20.6,-.6,1.4);
  B('rail',-.55,-.08,-.8,20.5,1.25,1.33);B('rail',10.08,10.55,-.8,20.5,1.25,1.33);
  B('rail',-.55,10.55,-1.15,-.55,.2,1.0);B('black',-.5,10.5,-.8,20.6,-.7,-.02);
  this.arcWall('rail',5.06,0,Math.PI,.1,.85);B('rail',-.08,-.02,0,15,0,.85);B('rail',10.02,10.08,0,15,0,.85);
  this.capsule('wire',9.235,.1,9.235,15.42,.035,.75);
  for(const r of[3.93])this.arcWall('red',r,125*Math.PI/180,Math.PI,.1,.62);this.arcWall('red',3.13,0,62*Math.PI/180,.1,.62);this.arcWall('neonC',3.93,125*Math.PI/180,Math.PI,.05,.05,.63);this.arcWall('neonC',3.13,0,62*Math.PI/180,.05,.05,.63);
  this.capsule('gold',9.235,15.47,9.98,16.02,.03,.05,.5);
  for(const s of[0,1]){const m=s?mir:x=>x,P=(M,a,b,r,h,z)=>this.capsule(M,m(a[0]),a[1],m(b[0]),b[1],r,h,z);
   P('red',[1.07,11.2],[1.07,15],.05,.62);P('neonC',[1.07,11.2],[1.07,15],.025,.05,.63);
   for(const[a,b]of[[[0,10.2],[.78,8.6]],[[.78,8.6],[.78,7.28]],[[.78,7.28],[0,6.75]]])P('blue',a,b,.06,.55);
   P('wire',[.8,6.35],[.8,4.1],.045,.5);P('wire',[.8,4.1],[2.5,3.21],.045,.5);
   const A0=[1.95,6.6],B0=[1.95,4.85],D0=[3.05,4.2];for(const[a,b]of[[A0,B0],[B0,D0],[A0,D0]])P('rubber',a,b,.1,.16,.2);for(const p of[A0,B0,D0,[.8,6.37],...(this.K?[[1.97,10.7],[3.03,10.7]]:[]),[1.07,11.2]]){A('chrome',new T.CylinderGeometry(.075,.075,.62,12),m(p[0]),p[1],.31,Math.PI/2);A('gold',new T.SphereGeometry(.095,12,8),m(p[0]),p[1],.66)}
   P('rubber',[.8,6.37],[.8,6.371],.12,.14,.22);
   if(this.K){P('black',[1.97,10.75],[1.97,12.6],.05,.5);P('black',[3.03,10.75],[3.03,12.4],.05,.5);P('purple',[1.07,13.7],[3.03,12.42],.05,.5)}}
  if(!this.K)this.midWalls();
  for(const x of[2.92,4.05,5.15,6.3]){this.capsule('cream',x,16.95,x,17.65,.085,.5);this.capsule('neonG',x,17.0,x,17.6,.035,.05,.5)}
  // Plastikabdeckungen auf den Schleudern und Vorsprüngen
  const plastic=(P,z,col,txt,tx,ty,rot)=>{const s=new T.Shape(P.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:.06,bevelEnabled:true,bevelSize:.05,bevelThickness:.02,bevelSegments:2});const ma=new T.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:.4,roughness:.12,transparent:true,opacity:.82});const me=this.mesh(g,ma,0,0,z,this.root,false);me.renderOrder=4;this.gimats.push(ma);if(txt){const c=Art.sign(txt,384,96,'#160726','#ffd23a',false),q=new T.Mesh(new T.PlaneGeometry(1.35,.34),new T.MeshBasicMaterial({map:this.ctex(c),transparent:true}));q.position.set(tx,ty,z+.11);q.rotation.z=rot;q.renderOrder=6;this.root.add(q)}return ma};
  this.gimats=[];this.slm=[0,1].map(s=>{const m=s?mir:x=>x;return plastic([[m(1.95),6.55],[m(1.95),4.88],[m(3.0),4.25]],.7,this.th.pl[s],null)});
  for(const s of[0,1]){const m=s?mir:x=>x;plastic([[m(0),10.1],[m(.74),8.58],[m(.74),7.3],[m(0),6.8]],.6,this.th.pl[2+s],this.th.side[s],m(.4),8.2,s?-Math.PI/2:Math.PI/2);if(this.K)plastic([[m(1.1),13.6],[m(2.95),12.45],[m(1.95),12.4],[m(1.95),11.25],[m(1.1),11.55]],.62,s?'#20c070':'#ffb020',null)}
  // Schürze vorn mit Regelkarten
  const as=new T.Shape([[0,-.6],[9.2,-.6],[9.2,2.55],[8.4,2.5],[6.6,1.35],[5.4,1.02],[3.8,1.02],[2.6,1.35],[.8,2.5],[0,2.55]].map(p=>new T.Vector2(...p)));const ag=new T.ExtrudeGeometry(as,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:1}),uv=ag.attributes.uv,po=ag.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,po.getX(i)/9.2,(po.getY(i)+.6)/2.1);
  const am=this.mesh(ag,new T.MeshStandardMaterial({map:this.ctex(Art.apron()),roughness:.25}),0,0,.62);am.receiveShadow=true;
  B('black',9.28,10.02,-.6,1.2,.05,.7)}
 // Wände der Tischmitte direkt aus den Kollisionsdaten, damit Bild und Physik immer zusammenpassen
 midWalls(){const seg=(ax,ay,bx,by,o={})=>{if(o.trigger||o.id&&!o.id.startsWith('heart'))return;if(o.id)return;this.capsule('purple',ax,ay,bx,by,Math.max(.045,o.r||.05),.52);this.capsule('neonC',ax,ay,bx,by,.022,.045,.53)};
  TABLE.mid({seg,circ:(x,y,r,o={})=>{if(o.bump)return;this.add('chrome',new T.CylinderGeometry(r*.8,r*.8,.62,14),x,y,.31,Math.PI/2);this.add('gold',new T.SphereGeometry(r,12,8),x,y,.66)},poly:(P,o)=>{for(let i=0;i<P.length-1;i++)seg(...P[i],...P[i+1],o)},arc:()=>{}})}
 backWall(){const bd=this.bd=new T.MeshBasicMaterial({map:this.ctex(Art.backdrop())});const p=this.mesh(new T.PlaneGeometry(10.9,3.4),bd,5,21.3,1.9,this.root,false);p.rotation.x=.45}
 mkGhost(x,y){const gh=this.ghost=new T.Group(),pr=[[.001,1],[.2,.95],[.33,.75],[.36,.5],[.4,.2],[.5,0]].map(p=>new T.Vector2(...p)),gm=new T.MeshStandardMaterial({color:'#e8fff0',emissive:'#a8ffc8',emissiveIntensity:.8,transparent:true,opacity:.95,roughness:.3});const gb=this.mesh(new T.LatheGeometry(pr,24),gm,0,0,0,gh,false);gb.rotation.x=Math.PI/2;for(const s of[-1,1])this.mesh(new T.SphereGeometry(.075,10,8),this.m.black,s*.13,-.3,.68,gh,false);this.mesh(new T.SphereGeometry(.09,10,8),this.m.black,0,-.35,.45,gh,false);gh.visible=false;this.root.add(gh);this.gp=[x,y]}
 toys(){this.backWall();if(!this.K){this.th.build(this);return}const A=(...a)=>this.add(...a);
  // Rückwand
  // Riesenrad: dreht sich, Lichter laufen um
  const w=this.wheel=new T.Group();w.position.set(5,19.55,2.15);w.rotation.x=.62;this.root.add(w);const wr=this.wheelR=new T.Group();w.add(wr);const RR=1.62;const parts=[];const tb=(g,x=0,y=0,z=0,rz=0,rx=0)=>{g=g.toNonIndexed();g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz)).setPosition(x,y,z));parts.push(g)};
  for(const z of[-.16,.16]){tb(new T.TorusGeometry(RR,.035,8,64),0,0,z);tb(new T.TorusGeometry(RR*.62,.025,6,48),0,0,z);for(let i=0;i<12;i++){const a=i*Math.PI/6;tb(new T.CylinderGeometry(.022,.022,RR,6),Math.cos(a)*RR/2,Math.sin(a)*RR/2,z,a+Math.PI/2)}}tb(new T.CylinderGeometry(.2,.2,.5,20),0,0,0,0,Math.PI/2);
  wr.add(new T.Mesh(mergeGeometries(parts),this.m.wire));wr.children[0].castShadow=true;
  this.gond=new T.InstancedMesh(new T.CapsuleGeometry(.15,.12,4,10),new T.MeshStandardMaterial({roughness:.25}),12);const pal=['#ff3048','#ffc23a','#24b6ff','#38e070'];for(let i=0;i<12;i++)this.gond.setColorAt(i,new T.Color(pal[i%4]));w.add(this.gond);
  for(const s of[-1,1])A('gold',new T.CylinderGeometry(.05,.07,2.6,8),5+s*.62,19.75,1.0,Math.PI/2-.35,0,s*.42);
  // Kettenkarussell links hinten
  const k=this.car=new T.Group();k.position.set(1.0,18.95,0);this.root.add(k);A('gold',new T.CylinderGeometry(.09,.13,1.7,12),1.0,18.95,.85,Math.PI/2);const roof=new T.ConeGeometry(.72,.42,12,1).toNonIndexed(),rc=[];for(let i=0;i<roof.attributes.position.count;i++){const c=new T.Color((i/3|0)%2?'#fff0d0':'#ff2f55');rc.push(c.r,c.g,c.b)}roof.setAttribute('color',new T.Float32BufferAttribute(rc,3));roof.computeVertexNormals();roof.rotateX(Math.PI/2);this.mesh(roof,new T.MeshStandardMaterial({vertexColors:true,roughness:.4}),0,0,1.85,k);
  this.seats=new T.InstancedMesh(new T.BoxGeometry(.13,.13,.1),new T.MeshStandardMaterial({color:'#ffc23a',roughness:.3}),8);this.chains=new T.InstancedMesh(new T.CylinderGeometry(.012,.012,1,4),this.m.wire,8);k.add(this.seats,this.chains);
  // Hau den Lukas rechts hinten: Lichtsäule steigt mit den Autoscooter-Treffern
  A('red',new T.BoxGeometry(.6,.26,2.1),9.15,19.2,1.05);A('gold',new T.CylinderGeometry(.28,.28,.12,20),9.15,19.05,2.2,.6);this.luk=new T.InstancedMesh(new T.SphereGeometry(.075,10,8),new T.MeshBasicMaterial(),10);for(let i=0;i<10;i++)this.luk.setMatrixAt(i,new T.Matrix4().makeTranslation(9.15,19.02,.25+i*.18));this.root.add(this.luk);
  // Geisterbahn
  const hf=this.ctex(Art.houseFront()),hm=new T.MeshStandardMaterial({map:hf,emissiveMap:hf,emissive:'#6cff7a',emissiveIntensity:.25,roughness:.7});this.hm=hm;
  for(const x of[3.86,5.34])A('purple',new T.BoxGeometry(.12,1.45,1.3),x,11.85,.65);A('purple',new T.BoxGeometry(1.5,.1,1.3),4.6,12.55,.65);this.mesh(new T.BoxGeometry(1.6,.1,.55),hm,4.6,11.12,1.05);A('black',new T.BoxGeometry(1.4,1.35,.02),4.6,11.85,.012);
  for(const s of[-1,1])A('red',new T.BoxGeometry(1.02,1.85,.09),4.6+s*.42,11.8,1.62,0,s*.62,0);A('gold',new T.CylinderGeometry(.05,.05,1.95,8),4.6,11.8,1.93);for(const x of[3.86,5.34]){A('purple',new T.CylinderGeometry(.16,.18,1.7,10),x,11.1,.85,Math.PI/2);A('green',new T.ConeGeometry(.24,.5,10),x,11.1,1.95,Math.PI/2)}
  const sg=this.sg=new T.MeshBasicMaterial({map:this.ctex(Art.sign('GEISTERBAHN',768,160,'#12331f','#8dff5a'))});const sgn=this.mesh(new T.PlaneGeometry(2.1,.44),sg,4.6,10.98,2.12,this.root,false);sgn.rotation.x=.5;
  this.door=this.mesh(new T.BoxGeometry(1.36,.06,.8),new T.MeshStandardMaterial({color:'#6b3a1c',roughness:.6,emissive:'#401800',emissiveIntensity:.4}),4.6,11.13,.4);
  this.inGlow=this.mesh(new T.PlaneGeometry(1.35,1.2),new T.MeshBasicMaterial({color:'#38ff70',transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),4.6,11.8,.05,this.root,false);
  this.mkGhost(4.6,11.3);
  // Schilder an den Rampen
  const rs=(t,x,bg,fg)=>{const m=this.mesh(new T.PlaneGeometry(1.75,.4),new T.MeshBasicMaterial({map:this.ctex(Art.sign(t,768,176,bg,fg)),side:T.DoubleSide}),x,12.95,1.95,this.root,false);m.rotation.x=.6;for(const s of[-.7,.7])A('wire',new T.CylinderGeometry(.03,.03,1.8,6),x+s,12.98,.95,Math.PI/2)};rs('ACHTERBAHN',2.38,'#5a0a18','#ffd23a');rs('WILDE MAUS',6.84,'#4a0a48','#ffd23a')}
 rails(){const tube=(m,P,ox,oz,r,i0,i1,n=6)=>{const pos=[],nor=[],uv=[],ix=[];let k=0;for(let i=i0;i<=i1;i+=2){const s=P.S[Math.min(i,P.S.length-1)];for(let j=0;j<=n;j++){const a=j/n*Math.PI*2,c=Math.cos(a),d=Math.sin(a),N=[0,1,2].map(q=>s.s[q]*c+s.up[q]*d);for(let q=0;q<3;q++){pos.push(s.p[q]+s.s[q]*ox+s.up[q]*oz+N[q]*r);nor.push(N[q])}uv.push(0,0)}if(k){const a=(k-1)*(n+1),b=k*(n+1);for(let j=0;j<n;j++)ix.push(a+j,a+j+1,b+j,b+j,a+j+1,b+j+1)}k++}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);this.add(m,g)};
  for(const[n,pl,neo]of[['L','plR','neonR'],['R','plB','neonB']]){if(!PATHS[n])continue;const P=PATHS[n],c=Math.min(P.S.length-1,Math.round(P.crest/P.step*.86)),e=P.S.length-1;
   // Plexiglas-Rinne bis zum Scheitel
   const prof=[[-.42,.42],[-.4,-.1],[-.3,-.27],[.3,-.27],[.4,-.1],[.42,.42]],pos=[],ix=[];let k=0;for(let i=0;i<=c;i+=2){const s=P.S[i];for(const[a,b]of prof)for(let q=0;q<3;q++)pos.push(s.p[q]+s.s[q]*a+s.up[q]*b);if(k){const a=(k-1)*6,b=k*6;for(let j=0;j<5;j++)ix.push(a+j,b+j,a+j+1,b+j,b+j+1,a+j+1)}k++}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();this.add(pl,g);
   tube(neo,P,-.42,.43,.03,0,c);tube(neo,P,.42,.43,.03,0,c);
   for(const[a,b]of[[-.17,-.24],[.17,-.24],[-.36,.05],[.36,.05]])tube('wire',P,a,b,.034,c-2,e);
   for(let i=c;i<e;i+=11){const s=P.S[i];const rg=new T.TorusGeometry(.36,.024,5,14,Math.PI*1.12);rg.rotateZ(Math.PI*.94);rg.translate(0,.05,0);rg.applyMatrix4(new T.Matrix4().makeBasis(V(...s.s),V(...s.up),V(...s.t).negate()));this.add('wire',rg,...s.p)}
   for(let i=c;i<e-12;i+=58){const s=P.S[i];if(s.up[2]<.9||s.p[1]>15&&s.p[0]>3&&s.p[0]<6.5)continue;const h=s.p[2]-.3;this.add('gold',new T.CylinderGeometry(.035,.035,h,6),s.p[0]+(s.p[0]<5?-.36:.36),s.p[1],h/2,Math.PI/2)}}}
 movers(){// Flipperhebel
  this.flip=FLIPS.map(f=>{const G=new T.Group();G.position.set(f.x,f.y,0);const mk=(r0,r1,L)=>{const s=new T.Shape(),a=Math.asin((r0-r1)/L);s.absarc(0,0,r0,Math.PI/2-a,Math.PI*1.5+a,false);s.absarc(L,0,r1,-Math.PI/2+a,Math.PI/2-a,false);return s};const b=(sh,z,d,m)=>{const g=new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.03,bevelSegments:2,curveSegments:16});if(f.s<0)g.rotateZ(Math.PI);this.mesh(g,m,0,0,z,G,false)};
   b(mk(f.r0-.01,f.r1-.01,f.len),.14,.28,this.m.red);b(mk(f.r0-.05,f.r1-.045,f.len),.12,.44,this.m.cream);this.mesh(new T.CylinderGeometry(.09,.09,.7,14),this.m.gold,0,0,.35,G,false).rotation.x=Math.PI/2;this.root.add(G);return G});
  // Autoscooter-Bumper
  const bc=this.bc=this.th.bumps,bk=TABLE.br/.62;this.bump=TABLE.bumps.map(([x,y],i)=>{const G=new T.Group();G.scale.set(bk,bk,1);G.position.set(x,y,0);this.root.add(G);const gm=new T.MeshStandardMaterial({color:bc[i],emissive:bc[i],emissiveIntensity:.8,roughness:.3});const c=(a,b,h,z,m,n=32)=>{const q=this.mesh(new T.CylinderGeometry(a,b,h,n),m,0,0,z,G);q.rotation.x=Math.PI/2;return q};c(.6,.62,.12,.06,this.m.cream);c(.4,.4,.55,.35,gm);const ring=this.mesh(new T.TorusGeometry(.55,.05,10,36),this.m.chrome,0,0,.42,G);
   const cm=new T.MeshStandardMaterial({map:this.ctex(Art.bumperCap(bc[i],i)),emissiveMap:null,emissive:bc[i],emissiveIntensity:.15,roughness:.2});const cap=new T.Mesh(new T.CylinderGeometry(.56,.64,.16,36),[gm,cm,gm]);cap.rotation.x=Math.PI/2;cap.position.z=.76;cap.castShadow=true;G.add(cap);return{G,ring,cap,gm,cm,hit:0}});
  if(this.th.cans)this.cans=this.th.cans(this);else{// Dosen
  const[cc,g]=Art.canvas(256,128);for(const[y,c]of[[0,'#ff2f48'],[40,'#fff0d0'],[88,'#1668d8']]){g.fillStyle=c;g.fillRect(0,y,256,48)}g.fillStyle='#ffd23a';g.font='900 40px Arial';g.textAlign='center';g.fillText('★ ★ ★ ★',128,78);const ct=this.ctex(cc);this.cans=CANS.map(([x,y])=>{const G=new T.Group();G.position.set(x,y,0);this.root.add(G);const b=this.mesh(new T.CylinderGeometry(.25,.25,.68,20),new T.MeshStandardMaterial({map:ct,metalness:.35,roughness:.28}),0,0,.36,G,false);b.rotation.x=Math.PI/2;for(const z of[.02,.7]){const t=this.mesh(new T.TorusGeometry(.245,.025,6,20),this.m.chrome,0,0,z,G,false)}return{G,down:0,t:0}})}
  // Herz-Ziele
  this.hearts=this.th.hearts.map(s=>{const m=s?mir:x=>x,h=new T.Shape();h.moveTo(0,-.32);h.bezierCurveTo(-.62,.02,-.32,.42,0,.16);h.bezierCurveTo(.32,.42,.62,.02,0,-.32);const ma=new T.MeshStandardMaterial({color:'#ff2f88',emissive:'#ff1070',emissiveIntensity:.5,roughness:.25}),q=this.mesh(new T.ExtrudeGeometry(h,{depth:.08,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),ma,m(1.5),11.13,.5,this.root,false);q.rotation.x=.9;ma.side_=s;return ma});
  // Drehkreuz in der linken Bahn
  this.spin=this.mesh(new T.BoxGeometry(.8,.04,.42),this.m.gold,.53,12.4,.62,this.root,false);this.capsule('wire',.05,12.4,1.02,12.4,.02,.04,.6);
  // Abschussfeder
  this.plg=new T.Group();this.root.add(this.plg);const rod=this.mesh(new T.CylinderGeometry(.09,.09,1.3,12),this.m.chrome,LANE.x,.65,.3,this.plg,false);const tip=this.mesh(new T.CylinderGeometry(.17,.17,.14,16),this.m.red,LANE.x,1.38,.3,this.plg,false);
  this.gate=this.mesh(new T.BoxGeometry(.7,.03,.3),this.m.wire,9.6,15.75,.38,this.root,false);this.gate.rotation.z=.64}
 dyn(){// Lampen im Spielfeld (ein Zeichenaufruf)
  const at=Art.lampAtlas(),t=this.ctex(at.c),n=LAMPS.length,pos=[],uv=[],li=[],ix=[];LAMPS.forEach((l,i)=>{const h=l.s/at.k(l)/2,cx=i%at.n,cy=i/at.n|0;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){pos.push(l.x+a*h,l.y+b*h,.012);uv.push((cx+(a+1)/2)/at.n,1-(cy+(1-b)/2)/at.rows);li.push(i)}const o=i*4;ix.push(o,o+1,o+2,o,o+2,o+3)});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));this.la=new T.Float32BufferAttribute(new Float32Array(n*4),1);this.la.setUsage(T.DynamicDrawUsage);g.setAttribute('l',this.la);g.setIndex(ix);this.lv=new Float32Array(n);this.lt=new Float32Array(n);
  const me=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:{value:t}},vertexShader:'attribute float l;varying float k;varying vec2 u;void main(){k=l;u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float k;varying vec2 u;uniform sampler2D t;void main(){if(k<.01)discard;vec4 c=texture2D(t,u);gl_FragColor=vec4(c.rgb*c.a*k*1.9,1.);}',transparent:true,blending:T.AdditiveBlending,depthWrite:false}));me.renderOrder=1;me.frustumCulled=false;this.root.add(me);
  // Lichterkette rundum
  const B=[];for(let y=.4;y<15;y+=.62){B.push([-.28,y,1.4],[10.28,y,1.4])}for(let i=0;i<=26;i++){const a=i/26*Math.PI;B.push([5+Math.cos(a)*5.26,15+Math.sin(a)*5.0,1.44])}this.nb=B.length;this.bulbs=new T.InstancedMesh(new T.SphereGeometry(.085,8,6),new T.MeshBasicMaterial(),B.length);B.forEach((b,i)=>this.bulbs.setMatrixAt(i,new T.Matrix4().makeTranslation(...b)));this.bulbs.frustumCulled=false;this.root.add(this.bulbs);this.bulbPos=B;this.chase='run';
  if(this.K){this.wb=new T.InstancedMesh(new T.SphereGeometry(.05,6,5),new T.MeshBasicMaterial(),36);for(let i=0;i<36;i++){const a=i/36*Math.PI*2;this.wb.setMatrixAt(i,new T.Matrix4().makeTranslation(Math.cos(a)*1.62,Math.sin(a)*1.62,.23))}this.wheelR.add(this.wb)}
  // Kugel: echte Spiegelung des Spielfelds, im Shader berechnet
  const u=this.u;this.bm=new T.ShaderMaterial({uniforms:{pf:u.pf,gl:u.glow,gi:u.gi,lp:u.lp,lc:u.lc},vertexShader:'varying vec3 p,n;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}',
   fragmentShader:`varying vec3 p,n;uniform sampler2D pf,gl;uniform float gi;uniform vec3 lp[${NL}],lc[${NL}];float bx(vec3 r,vec2 c,vec2 s){vec2 q=abs(r.xy/max(r.z,.05)-c)-s;return step(0.,r.z)*smoothstep(.07,-.03,max(q.x,q.y));}
   void main(){vec3 N=normalize(n),v=normalize(p-cameraPosition),r=reflect(v,N);vec3 c;if(r.z<0.){float t=p.z/-r.z;vec2 h=p.xy+r.xy*t,q=h/vec2(10.,20.);vec3 a=texture2D(pf,clamp(q,0.,1.)).rgb;vec3 L=vec3(.55)+texture2D(gl,q).rgb*gi*1.7;for(int i=0;i<${NL};i++){vec3 d=lp[i]-vec3(h,0.);L+=lc[i]*lp[i].z/(.35+dot(d,d));}float ins=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);c=mix(vec3(.09,.04,.03),a*L,ins)*smoothstep(0.,.55,t*.9+.12);}
   else{c=mix(vec3(.16,.12,.24),vec3(.62,.66,.78),smoothstep(.1,.95,r.z));c+=vec3(3.2,2.7,2.1)*bx(r,vec2(0.,.35),vec2(.75,.12));c+=vec3(2.6,2.,1.4)*bx(r,vec2(0.,-.55),vec2(.75,.09));c+=vec3(1.6,.15,.8)*bx(r,vec2(-1.5,0.),vec2(.12,1.1));c+=vec3(.1,.9,1.6)*bx(r,vec2(1.5,0.),vec2(.12,1.1));}
   for(int i=0;i<${NL};i++)c+=lc[i]*pow(max(dot(r,normalize(lp[i]+vec3(0.,0.,.3)-p)),0.),90.)*2.;c+=.18*pow(1.-max(dot(-v,N),0.),3.);gl_FragColor=vec4(c*vec3(.93,.96,1.),1.);}`});
  const bg=new T.SphereGeometry(R,36,24);this.balls=[0,1,2,3].map(()=>{const m=new T.Mesh(bg,this.bm);m.visible=false;this.root.add(m);return m});
  // Kugelschweif und Funken
  const PN=this.PN=700;this.pp=new Float32Array(PN*3);this.pcol=new Float32Array(PN*3);this.pv=Array.from({length:PN},()=>({l:0,m:1,x:0,y:0,z:0,g:0,r:0,gr:0,b:0}));this.pi=0;const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(this.pp,3).setUsage(T.DynamicDrawUsage));pg.setAttribute('color',new T.BufferAttribute(this.pcol,3).setUsage(T.DynamicDrawUsage));
  const[sc,sg]=Art.canvas(32,32),rg=sg.createRadialGradient(16,16,1,16,16,15);rg.addColorStop(0,'#fff');rg.addColorStop(.35,'rgba(255,255,255,.7)');rg.addColorStop(1,'rgba(255,255,255,0)');sg.fillStyle=rg;sg.fillRect(0,0,32,32);this.pts=new T.Points(pg,new T.PointsMaterial({size:.24,map:this.ctex(sc),vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));this.pts.frustumCulled=false;this.pts.renderOrder=9;this.root.add(this.pts);this.tc=new T.Color}
 part(x,y,z,vx,vy,vz,col,life,g=18){const i=this.pi=(this.pi+1)%this.PN,p=this.pv[i];this.tc.set(col);Object.assign(p,{l:life,m:life,x:vx,y:vy,z:vz,g,r:this.tc.r*2.2,gr:this.tc.g*2.2,b:this.tc.b*2.2});this.pp[i*3]=x;this.pp[i*3+1]=y;this.pp[i*3+2]=z}
 burst(x,y,z,col,n=14,s=6){for(let i=0;i<n;i++){const a=Math.random()*6.283,k=s*(.3+Math.random()*.7);this.part(x,y,z,Math.cos(a)*k,Math.sin(a)*k,Math.random()*s*.9,Array.isArray(col)?col[i%col.length]:col,.3+Math.random()*.4)}}
 firework(){const x=1+Math.random()*8,y=8+Math.random()*10,z=4+Math.random()*1.5,c=['#ff4060','#ffd040','#40d0ff','#70ff80','#ff70e0'][Math.random()*5|0];for(let i=0;i<46;i++){const a=Math.random()*6.283,b=Math.acos(2*Math.random()-1),k=4.5+Math.random()*1.5;this.part(x,y,z,Math.sin(b)*Math.cos(a)*k,Math.sin(b)*Math.sin(a)*k,Math.cos(b)*k,i%5?c:'#ffffff',.7+Math.random()*.6,5)}}
 light(i,x,y,z,col,v,dec=7){const l=this.lights[i];this.u.lp.value[i].set(x,y,z);l.c=new T.Color(col);l.v=v;l.dec=dec}
 hitBump(i){const b=this.bump[i];b.hit=1;const p=b.G.position;this.light(i<3?i:9,p.x,p.y,.9,this.bc[i],5);this.burst(p.x,p.y,.8,['#ffffff',this.bc[i]],10,7);this.kick(.05)}
 kick(a){this.shake=Math.min(.3,this.shake+a)}
 // Lampenbefehl: 0 aus, 1 an, 2 blinkt, 3 blinkt schnell
 update(dt,st){this.t+=dt;const t=this.t,S=Math.sin,C=Math.cos,M=this._m||(this._m=new T.Matrix4),q=this._q||(this._q=new T.Quaternion),v=this._v||(this._v=V(0,0,0)),one=this._o||(this._o=V(1,1,1));
  this.gi+=(this.giT-this.gi)*Math.min(1,dt*9);const fl=st.party?(.75+.25*S(t*17)):1;this.u.gi.value=this.gi*fl;this.key.intensity=2.1*(.25+.75*this.gi);this.s.environmentIntensity=.35+.45*this.gi;
  LAMPS.forEach((l,i)=>{const m=st.lamps[l.id]||0;let k=m===1?1:m===2?(S(t*7+i*.0)>0?1.25:.05):m===3?(S(t*19)>0?1.5:.05):0;if(st.show)k=st.show==='all'?(S(t*22+i)>0?1.4:0):Math.max(0,S(t*4-l.y*.55))*1.2;this.lv[i]+=(k-this.lv[i])*Math.min(1,dt*(k>this.lv[i]?28:13));for(let j=0;j<4;j++)this.la.array[i*4+j]=this.lv[i]});this.la.needsUpdate=true;
  this.lights.forEach((l,i)=>{l.v*=Math.exp(-dt*l.dec);if(l.v<.01)l.v=0;if(l.c)this.u.lc.value[i].set(l.c.r*l.v,l.c.g*l.v,l.c.b*l.v)});
  const c=this.tc;for(let i=0;i<this.nb;i++){const b=this.bulbPos[i],y=b[1]+(b[0]>5?0:.3);let k;if(st.party){k=S(t*16-y*1.3)>0?1:.08;c.setHSL((t*.35+y*.05)%1,1,.5)}else{k=.25+.9*Math.pow(.5+.5*S(t*3.2-y*1.35),4);c.set(this.th.bulb[i%3])}this.bulbs.setColorAt(i,c.multiplyScalar(k*(.3+.7*this.gi)*2.2))}this.bulbs.instanceColor.needsUpdate=true;
  this.th.update&&this.th.update(this,dt,st,M,q,v,one,c);
  if(this.K){this.wheelA=(this.wheelA||0)+dt*(st.party?1.6:.35);this.wheelR.rotation.z=this.wheelA;for(let i=0;i<36;i++){c.setHSL((i/12+t*.12)%1,1,.55).multiplyScalar(S(t*6-i*.9)>-.2?2.4:.2);this.wb.setColorAt(i,c)}this.wb.instanceColor.needsUpdate=true;for(let i=0;i<12;i++){const a=this.wheelA+i*Math.PI/6;M.makeTranslation(C(a)*1.62,S(a)*1.62-.14,0);this.gond.setMatrixAt(i,M)}this.gond.instanceMatrix.needsUpdate=true;
  this.carV=(this.carV||.8)+((st.spinV>1?7:.8)-(this.carV||.8))*Math.min(1,dt*2);this.car.rotation.z+=dt*this.carV;const tl=.15+this.carV*.095;for(let i=0;i<8;i++){const a=i*Math.PI/4,r0=.6,L=.85;q.setFromEuler(new T.Euler(0,0,a));v.set(C(a)*(r0+S(tl)*L),S(a)*(r0+S(tl)*L),1.68-C(tl)*L);this.seats.setMatrixAt(i,M.compose(v,q,one));v.set(C(a)*(r0+S(tl)*L/2),S(a)*(r0+S(tl)*L/2),1.68-C(tl)*L/2);q.setFromUnitVectors(V(0,1,0),V(-C(a)*S(tl),-S(a)*S(tl),C(tl)));this.chains.setMatrixAt(i,M.compose(v,q,V(1,L,1)))}this.seats.instanceMatrix.needsUpdate=this.chains.instanceMatrix.needsUpdate=true;
  for(let i=0;i<10;i++){const on=i<(st.lukas||0)*10;c.set(i>7?'#ff3040':i>4?'#ffb020':'#40ff80').multiplyScalar(on?2.4:.12);this.luk.setColorAt(i,c)}this.luk.instanceColor.needsUpdate=true}
  st.fl.forEach((f,i)=>this.flip[i].rotation.z=f.a*f.s);
  this.bump.forEach(b=>{b.hit=Math.max(0,b.hit-dt*6);b.ring.position.z=.42-.24*S(b.hit*Math.PI);b.gm.emissiveIntensity=.55*this.gi+b.hit*4;b.cm.emissiveIntensity=.12+b.hit*1.6;b.cap.scale.setScalar(1+b.hit*.05)});
  this.cans.forEach((k,i)=>{const dn=!st.can[i];k.t+=((dn?1:0)-k.t)*Math.min(1,dt*(dn?13:7));k.G.position.z=-k.t*.95;k.G.rotation.x=-k.t*.9;k.G.visible=k.t<.97});
  if(this.K){this.dt=(this.dt||0)+((st.door?1:0)-(this.dt||0))*Math.min(1,dt*4);this.door.position.z=.4-this.dt*.85;this.inGlow.material.opacity=this.dt*(.55+.3*S(t*6));this.hm.emissiveIntensity=.25+this.dt*.6+.1*S(t*3);this.sg.color.setScalar(st.door?(S(t*9)>0?2.2:.7):.85+.15*S(t*2))}
  if(this.ghost)if(st.ghost>0){this.ghost.visible=true;const k=Math.min(1,(2.2-st.ghost)*3)*Math.min(1,st.ghost*2.5);this.ghost.position.set(this.gp[0]+S(t*3)*.25,this.gp[1],-.3+k*(this.K?2.6:3.5)+S(t*7)*.08);this.ghost.rotation.set(-.75,0,S(t*4)*.3);this.ghost.scale.setScalar(.6+k*.75)}else this.ghost.visible=false;
  this.hearts.forEach((m,i)=>m.emissiveIntensity=st.lamps['heart'+'LR'[m.side_]]===1?2:.35+.25*S(t*5+i*3));
  this.spinA=(this.spinA||0)+dt*(st.spinV||0);this.spin.rotation.x=this.spinA;this.plg.position.y=-st.pull*.85;this.gate.rotation.x=st.gate?-1:0;
  this.slm.forEach((m,i)=>m.emissiveIntensity=.35*this.gi+(st.sling[i]||0)*4);
  const u=this.u.ball.value;for(let i=0;i<4;i++){const b=st.balls[i],m=this.balls[i];m.visible=!!b;if(b){m.position.set(b.x,b.y,b.z);u[i].set(b.x,b.y,b.z);const sp=Math.hypot(b.vx,b.vy);if(sp>17&&st.balls.length<5)this.part(b.x,b.y,b.z,0,0,0,b.rail?'#ff9040':'#5070ff',.16,0)}else u[i].set(0,0,-9)}
  if(st.party&&Math.random()<dt*2.2)this.firework();
  const P=this.pp,K=this.pcol;for(let i=0;i<this.PN;i++){const p=this.pv[i];if(p.l<=0){if(K[i*3]||K[i*3+1]||K[i*3+2])K[i*3]=K[i*3+1]=K[i*3+2]=0;continue}p.l-=dt;p.z-=p.g*dt;P[i*3]+=p.x*dt;P[i*3+1]+=p.y*dt;P[i*3+2]+=p.z*dt;if(P[i*3+2]<.05){P[i*3+2]=.05;p.z*=-.4}const k=Math.max(0,p.l/p.m);K[i*3]=p.r*k;K[i*3+1]=p.gr*k;K[i*3+2]=p.b*k}this.pts.geometry.attributes.position.needsUpdate=this.pts.geometry.attributes.color.needsUpdate=true;
  this.fl[0].intensity=st.party?(S(t*14)>0?60:0):this.flash*70;this.fl[1].intensity=st.party?(S(t*14)>0?0:60):this.flash*70;this.flash=Math.max(0,this.flash-dt*2.5);
  this.shake*=Math.exp(-dt*9);const b=this.base,a=this.cam;let cx=5,cy=b.ty,D=b.D;const dir=v.copy(b.dir);if(st.attract){cx+=S(t*.23)*1.1;cy+=S(t*.31)*1.2;D*=.86+.1*S(t*.19);dir.set(S(t*.17)*.45,-.72,.78).normalize()}
  const kk=this.camS||(this.camS={x:cx,y:cy,D,d:dir.clone()}),e=Math.min(1,dt*2.6);kk.x+=(cx-kk.x)*e;kk.y+=(cy-kk.y)*e;kk.D+=(D-kk.D)*e;kk.d.lerp(dir,e).normalize();const n=this.shake;a.position.set(kk.x+(Math.random()-.5)*n+st.nx,kk.y+(Math.random()-.5)*n+st.ny,0).addScaledVector(kk.d,kk.D);a.lookAt(kk.x+st.nx,kk.y+st.ny,0)}
 snapCam(){this.camS=null}
 pass(m,out){this.pq.material=m;this.r.setRenderTarget(out);this.r.render(this.ps,this.pc)}
 render(){const r=this.r;r.autoClear=true;r.info.reset();
  if(this.rr){this.pf.visible=false;this.root.scale.z=-1;this.root.updateMatrixWorld(true);this.pts.visible=false;r.setRenderTarget(this.rr);r.render(this.s,this.cam);this.pf.visible=true;this.pts.visible=true;this.root.scale.z=1;this.root.updateMatrixWorld(true)}
  r.setRenderTarget(this.rt);r.render(this.s,this.cam);
  let src=this.rt;this.mips.forEach((m,i)=>{this.mDown.uniforms.t.value=src.texture;this.mDown.uniforms.px.value.set(1/src.width,1/src.height);this.mDown.uniforms.th.value=i?0:.85;this.pass(this.mDown,m);src=m});
  r.autoClear=false;for(let i=this.mips.length-1;i>0;i--){const s=this.mips[i];this.mUp.uniforms.t.value=s.texture;this.mUp.uniforms.px.value.set(.5/s.width,.5/s.height);this.pass(this.mUp,this.mips[i-1])}r.autoClear=true;
  const o=this.mOut.uniforms;o.t.value=this.rt.texture;o.b.value=this.mips[0].texture;o.f.value=this.flash;o.ti.value=this.t%7;this.pass(this.mOut,null)}
 dispose(){this.s.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;m&&(Array.isArray(m)?m:[m]).forEach(x=>x.dispose())});this.tex.forEach(t=>t.dispose());for(const t of[this.rt,this.rr,...(this.mips||[])])t&&t.dispose();this.r.dispose();this.r.forceContextLoss()}
}
