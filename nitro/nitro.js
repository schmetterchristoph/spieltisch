(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Cl="170";var Wh=0,Ql=1,Xh=2;var th=1,qh=2,Nn=3,Qn=0,He=1,tn=2,Kn=0,$i=1,jl=2,tc=3,ec=4,eo=5,vi=100,Yh=101,Zh=102,$h=103,Jh=104,Kh=200,no=201,Qh=202,jh=203,ha=204,ji=205,tu=206,eu=207,nu=208,iu=209,su=210,ru=211,ou=212,au=213,lu=214,ua=0,fa=1,da=2,ts=3,pa=4,ma=5,ga=6,_a=7,eh=0,cu=1,hu=2,En=0,uu=1,fu=2,du=3,pu=4,mu=5,gu=6,_u=7;var nh=300,es=301,ns=302,xa=303,va=304,io=306,is=1e3,bi=1001,ya=1002,en=1003,xu=1004;var nr=1005;var Ve=1006,Po=1007;var an=1008;var kn=1009,ih=1010,sh=1011,Ds=1012,Rl=1013,Si=1014,On=1015,ei=1016,Il=1017,Pl=1018,ss=1020,rh=35902,oh=1021,so=1022,qe=1023,ah=1024,lh=1025,Ji=1026,rs=1027,ch=1028,Ll=1029,hh=1030,Dl=1031;var Ul=1033,Tr=33776,Ar=33777,Er=33778,Cr=33779,Ma=35840,ba=35841,Sa=35842,wa=35843,Ta=36196,Aa=37492,Ea=37496,Ca=37808,Ra=37809,Ia=37810,Pa=37811,La=37812,Da=37813,Ua=37814,Na=37815,Fa=37816,Oa=37817,za=37818,Ba=37819,ka=37820,Va=37821,Rr=36492,Ha=36494,Ga=36495,uh=36283,Wa=36284,Xa=36285,qa=36286;var Ir=2300,Ya=2301,Lo=2302,nc=2400,ic=2401,sc=2402;var vu=3200,yu=3201;var Mu=0,bu=1,Jn="",De="srgb",ni="srgb-linear",ro="linear",pe="srgb";var Ui=7680;var rc=519,Su=512,wu=513,Tu=514,fh=515,Au=516,Eu=517,Cu=518,Ru=519,oc=35044,dh=35048;var ac="300 es",zn=2e3,Pr=2001,jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Do=Math.PI/180,Za=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Iu(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function Ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],_=n[5],x=n[8],g=s[0],d=s[3],u=s[6],M=s[1],w=s[4],b=s[7],D=s[2],P=s[5],L=s[8];return r[0]=o*g+a*M+l*D,r[3]=o*d+a*w+l*P,r[6]=o*u+a*b+l*L,r[1]=c*g+h*M+f*D,r[4]=c*d+h*w+f*P,r[7]=c*u+h*b+f*L,r[2]=p*g+_*M+x*D,r[5]=p*d+_*w+x*P,r[8]=p*u+_*b+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,_=c*r-o*l,x=e*f+n*p+s*_;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=p*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=_*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new Jt;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pu(){let i=Lr("canvas");return i.style.display="block",i}var lc={};function Cs(i){i in lc||(lc[i]=!0,console.warn(i))}function Lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Du(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Uu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=Bn(i.r),i.g=Bn(i.g),i.b=Bn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?ro:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Bn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cc=[.64,.33,.3,.6,.15,.06],hc=[.2126,.7152,.0722],uc=[.3127,.329],fc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[ni]:{primaries:cc,whitePoint:uc,transfer:ro,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:hc,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:cc,whitePoint:uc,transfer:pe,toXYZ:fc,fromXYZ:dc,luminanceCoefficients:hc,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});var Ni,$a=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ni===void 0&&(Ni=Lr("canvas")),Ni.width=t.width,Ni.height=t.height;let n=Ni.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ni}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fo(s[o].image)):r.push(Fo(s[o]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fu=0,Je=class i extends jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=Ve,o=an,a=qe,l=kn,c=i.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Bs(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=nh;Je.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],_=l[5],x=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-g)<.01&&Math.abs(x-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+g)<.1&&Math.abs(x+d)<.1&&Math.abs(c+_+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(_+1)/2,D=(u+1)/2,P=(h+p)/4,L=(f+g)/4,E=(x+d)/4;return w>b&&w>D?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=P/n,r=L/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=L/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-x)*(d-x)+(f-g)*(f-g)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(d-x)/M,this.y=(f-g)/M,this.z=(p-h)/M,this.w=Math.acos((c+_+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends jn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Dr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},os=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[o+0],_=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=_,t[e+2]=x,t[e+3]=g;return}if(f!==g||l!==p||c!==_||h!==x){let d=1-a,u=l*p+c*_+h*x+f*g,M=u>=0?1:-1,w=1-u*u;if(w>Number.EPSILON){let D=Math.sqrt(w),P=Math.atan2(D,u*M);d=Math.sin(d*P)/D,a=Math.sin(a*P)/D}let b=a*M;if(l=l*d+p*b,c=c*d+_*b,h=h*d+x*b,f=f*d+g*b,d===1-a){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],p=r[o+1],_=r[o+2],x=r[o+3];return t[e]=a*x+h*f+l*_-c*p,t[e+1]=l*x+h*p+c*f-a*_,t[e+2]=c*x+h*_+a*p-l*f,t[e+3]=h*x-a*f-l*p-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),p=l(n/2),_=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*_*x,this._y=c*_*f-p*h*x,this._z=c*h*x+p*_*f,this._w=c*h*f-p*_*x;break;case"YXZ":this._x=p*h*f+c*_*x,this._y=c*_*f-p*h*x,this._z=c*h*x-p*_*f,this._w=c*h*f+p*_*x;break;case"ZXY":this._x=p*h*f-c*_*x,this._y=c*_*f+p*h*x,this._z=c*h*x+p*_*f,this._w=c*h*f-p*_*x;break;case"ZYX":this._x=p*h*f-c*_*x,this._y=c*_*f+p*h*x,this._z=c*h*x-p*_*f,this._w=c*h*f+p*_*x;break;case"YZX":this._x=p*h*f+c*_*x,this._y=c*_*f+p*h*x,this._z=c*h*x-p*_*f,this._w=c*h*f-p*_*x;break;case"XZY":this._x=p*h*f-c*_*x,this._y=c*_*f-p*h*x,this._z=c*h*x+p*_*f,this._w=c*h*f+p*_*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+a+f;if(p>0){let _=.5/Math.sqrt(p+1);this._w=.25/_,this._x=(h-l)*_,this._y=(r-c)*_,this._z=(o-s)*_}else if(n>a&&n>f){let _=2*Math.sqrt(1+n-a-f);this._w=(h-l)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+c)/_}else if(a>f){let _=2*Math.sqrt(1+a-n-f);this._w=(r-c)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(l+h)/_}else{let _=2*Math.sqrt(1+f-n-a);this._w=(o-s)/_,this._x=(r+c)/_,this._y=(l+h)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*n+e*this._x,this._y=_*s+e*this._y,this._z=_*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new X,pc=new ti,wi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,gn):gn.fromBufferAttribute(r,o),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ws),sr.subVectors(this.max,ws),Fi.subVectors(t.a,ws),Oi.subVectors(t.b,ws),zi.subVectors(t.c,ws),Wn.subVectors(Oi,Fi),Xn.subVectors(zi,Oi),fi.subVectors(Fi,zi);let e=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-fi.z,fi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,fi.z,0,-fi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-fi.y,fi.x,0];return!zo(e,Fi,Oi,zi,sr)||(e=[1,0,0,0,1,0,0,0,1],!zo(e,Fi,Oi,zi,sr))?!1:(rr.crossVectors(Wn,Xn),e=[rr.x,rr.y,rr.z],zo(e,Fi,Oi,zi,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},In=[new X,new X,new X,new X,new X,new X,new X,new X],gn=new X,ir=new wi,Fi=new X,Oi=new X,zi=new X,Wn=new X,Xn=new X,fi=new X,ws=new X,sr=new X,rr=new X,di=new X;function zo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ou=new wi,Ts=new X,Bo=new X,Us=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(Bo)),this.expandByPoint(Ts.copy(t.center).sub(Bo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new X,ko=new X,or=new X,qn=new X,Vo=new X,ar=new X,Ho=new X,Qa=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ko.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(ko);let r=t.distanceTo(e)*.5,o=-this.direction.dot(or),a=qn.dot(this.direction),l=-qn.dot(or),c=qn.lengthSq(),h=Math.abs(1-o*o),f,p,_,x;if(h>0)if(f=o*l-a,p=o*a-l,x=r*h,f>=0)if(p>=-x)if(p<=x){let g=1/h;f*=g,p*=g,_=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),_=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),_=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),_=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-r,-l),r),_=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),_=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),_=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ko).addScaledVector(or,p),_}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){Vo.subVectors(e,t),ar.subVectors(n,t),Ho.crossVectors(Vo,ar);let o=this.direction.dot(Ho),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);let l=a*this.direction.dot(ar.crossVectors(qn,ar));if(l<0)return null;let c=a*this.direction.dot(Vo.cross(qn));if(c<0||l+c>o)return null;let h=-a*qn.dot(Ho);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,p,_,x,g,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,p,_,x,g,d)}set(t,e,n,s,r,o,a,l,c,h,f,p,_,x,g,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=_,u[7]=x,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),o=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,_=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=_+x*c,e[5]=p-g*c,e[9]=-a*l,e[2]=g-p*c,e[6]=x+_*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,_=l*f,x=c*h,g=c*f;e[0]=p+g*a,e[4]=x*a-_,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=_*a-x,e[6]=g+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,_=l*f,x=c*h,g=c*f;e[0]=p-g*a,e[4]=-o*f,e[8]=x+_*a,e[1]=_+x*a,e[5]=o*h,e[9]=g-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,_=o*f,x=a*h,g=a*f;e[0]=l*h,e[4]=x*c-_,e[8]=p*c+g,e[1]=l*f,e[5]=g*c+p,e[9]=_*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,_=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-p*f,e[8]=x*f+_,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=_*f+x,e[10]=p-g*f}else if(t.order==="XZY"){let p=o*l,_=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+g,e[5]=o*h,e[9]=_*f-x,e[2]=x*f-_,e[6]=a*h,e[10]=g*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zu,t,Bu)}lookAt(t,e,n){let s=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),Yn.crossVectors(n,Qe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),Yn.crossVectors(n,Qe)),Yn.normalize(),lr.crossVectors(Qe,Yn),s[0]=Yn.x,s[4]=lr.x,s[8]=Qe.x,s[1]=Yn.y,s[5]=lr.y,s[9]=Qe.y,s[2]=Yn.z,s[6]=lr.z,s[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],_=n[13],x=n[2],g=n[6],d=n[10],u=n[14],M=n[3],w=n[7],b=n[11],D=n[15],P=s[0],L=s[4],E=s[8],S=s[12],y=s[1],C=s[5],F=s[9],B=s[13],O=s[2],W=s[6],V=s[10],q=s[14],k=s[3],tt=s[7],nt=s[11],st=s[15];return r[0]=o*P+a*y+l*O+c*k,r[4]=o*L+a*C+l*W+c*tt,r[8]=o*E+a*F+l*V+c*nt,r[12]=o*S+a*B+l*q+c*st,r[1]=h*P+f*y+p*O+_*k,r[5]=h*L+f*C+p*W+_*tt,r[9]=h*E+f*F+p*V+_*nt,r[13]=h*S+f*B+p*q+_*st,r[2]=x*P+g*y+d*O+u*k,r[6]=x*L+g*C+d*W+u*tt,r[10]=x*E+g*F+d*V+u*nt,r[14]=x*S+g*B+d*q+u*st,r[3]=M*P+w*y+b*O+D*k,r[7]=M*L+w*C+b*W+D*tt,r[11]=M*E+w*F+b*V+D*nt,r[15]=M*S+w*B+b*q+D*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],_=t[14],x=t[3],g=t[7],d=t[11],u=t[15];return x*(+r*l*f-s*c*f-r*a*p+n*c*p+s*a*_-n*l*_)+g*(+e*l*_-e*c*p+r*o*p-s*o*_+s*c*h-r*l*h)+d*(+e*c*f-e*a*_-r*o*f+n*o*_+r*a*h-n*c*h)+u*(-s*a*h-e*l*f+e*a*p+s*o*f-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],_=t[11],x=t[12],g=t[13],d=t[14],u=t[15],M=f*d*c-g*p*c+g*l*_-a*d*_-f*l*u+a*p*u,w=x*p*c-h*d*c-x*l*_+o*d*_+h*l*u-o*p*u,b=h*g*c-x*f*c+x*a*_-o*g*_-h*a*u+o*f*u,D=x*f*l-h*g*l-x*a*p+o*g*p+h*a*d-o*f*d,P=e*M+n*w+s*b+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=M*L,t[1]=(g*p*r-f*d*r-g*s*_+n*d*_+f*s*u-n*p*u)*L,t[2]=(a*d*r-g*l*r+g*s*c-n*d*c-a*s*u+n*l*u)*L,t[3]=(f*l*r-a*p*r-f*s*c+n*p*c+a*s*_-n*l*_)*L,t[4]=w*L,t[5]=(h*d*r-x*p*r+x*s*_-e*d*_-h*s*u+e*p*u)*L,t[6]=(x*l*r-o*d*r-x*s*c+e*d*c+o*s*u-e*l*u)*L,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*_+e*l*_)*L,t[8]=b*L,t[9]=(x*f*r-h*g*r-x*n*_+e*g*_+h*n*u-e*f*u)*L,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*u+e*a*u)*L,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*_-e*a*_)*L,t[12]=D*L,t[13]=(h*g*s-x*f*s+x*n*p-e*g*p-h*n*d+e*f*d)*L,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*d-e*a*d)*L,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*p+e*a*p)*L,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,_=r*h,x=r*f,g=o*h,d=o*f,u=a*f,M=l*c,w=l*h,b=l*f,D=n.x,P=n.y,L=n.z;return s[0]=(1-(g+u))*D,s[1]=(_+b)*D,s[2]=(x-w)*D,s[3]=0,s[4]=(_-b)*P,s[5]=(1-(p+u))*P,s[6]=(d+M)*P,s[7]=0,s[8]=(x+w)*L,s[9]=(d-M)*L,s[10]=(1-(p+g))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),o=Bi.set(s[4],s[5],s[6]).length(),a=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let c=1/r,h=1/o,f=1/a;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),_,x;if(a===zn)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(o-r),p=(e+t)*c,_=(n+s)*h,x,g;if(a===zn)x=(o+r)*f,g=-2*f;else if(a===Pr)x=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=g,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new X,_n=new _e,zu=new X(0,0,0),Bu=new X(1,1,1),Yn=new X,lr=new X,Qe=new X,mc=new _e,gc=new ti,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,_),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,_),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ku=0,_c=new X,ki=new ti,Ln=new _e,cr=new X,As=new X,Vu=new X,Hu=new ti,xc=new X(1,0,0),vc=new X(0,1,0),yc=new X(0,0,1),Mc={type:"added"},Gu={type:"removed"},Vi={type:"childadded",child:null},Go={type:"childremoved",child:null},yn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Vn,n=new ti,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Jt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(xc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ln.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cr.copy(t):cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),As.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ln.lookAt(As,cr,this.up):Ln.lookAt(cr,As,this.up),this.quaternion.setFromRotationMatrix(Ln),s&&(Ln.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Ln),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Gu),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(As,Hu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),_=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),_.length>0&&(n.animations=_),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};yn.DEFAULT_UP=new X(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new X,Dn=new X,Wo=new X,Un=new X,Hi=new X,Gi=new X,bc=new X,Xo=new X,qo=new X,Yo=new X,Zo=new me,$o=new me,Jo=new me,yi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Dn.subVectors(n,e),Wo.subVectors(t,e);let o=xn.dot(xn),a=xn.dot(Dn),l=xn.dot(Wo),c=Dn.dot(Dn),h=Dn.dot(Wo),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,_=(c*l-a*h)*p,x=(o*h-a*l)*p;return r.set(1-_-x,x,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Zo.setScalar(0),$o.setScalar(0),Jo.setScalar(0),Zo.fromBufferAttribute(t,e),$o.fromBufferAttribute(t,n),Jo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector($o,r.y),o.addScaledVector(Jo,r.z),o}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Dn.subVectors(t,e),xn.cross(Dn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),xn.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hi.subVectors(s,n),Gi.subVectors(r,n),Xo.subVectors(t,n);let l=Hi.dot(Xo),c=Gi.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);let h=Hi.dot(qo),f=Gi.dot(qo);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Hi,o);Yo.subVectors(t,r);let _=Hi.dot(Yo),x=Gi.dot(Yo);if(x>=0&&_<=x)return e.copy(r);let g=_*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Gi,a);let d=h*x-_*f;if(d<=0&&f-h>=0&&_-x>=0)return bc.subVectors(r,s),a=(f-h)/(f-h+(_-x)),e.copy(s).addScaledVector(bc,a);let u=1/(d+g+p);return o=g*u,a=p*u,e.copy(n).addScaledVector(Hi,o).addScaledVector(Gi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=Iu(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ko(o,r,t+1/3),this.g=Ko(o,r,t),this.b=Ko(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return oe.fromWorkingColorSpace(Be.copy(this),t),Math.round(Ue(Be.r*255,0,255))*65536+Math.round(Ue(Be.g*255,0,255))*256+Math.round(Ue(Be.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=De){oe.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(hr);let n=Uo(Zn.h,hr.h,e),s=Uo(Zn.s,hr.s,e),r=Uo(Zn.l,hr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Ot;Ot.NAMES=mh;var Wu=0,as=class extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Bs(),this.name="",this.blending=$i,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ji,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},cn=class extends as{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new X,ur=new Pt,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oc&&(t.usage=this.usage),t}};var Nr=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Xu=0,on=new _e,Qo=new yn,Wi=new X,je=new wi,Es=new wi,Re=new X,we=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Fr:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return Qo.lookAt(t),Qo.updateMatrix(),this.applyMatrix4(Qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new re(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Es.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(je.min,Es.min),je.expandByPoint(Re),Re.addVectors(je.max,Es.max),je.expandByPoint(Re)):(je.expandByPoint(Es.min),je.expandByPoint(Es.max))}je.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Re.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(t,c),Re.add(Wi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new X,l[E]=new X;let c=new X,h=new X,f=new X,p=new Pt,_=new Pt,x=new Pt,g=new X,d=new X;function u(E,S,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),p.fromBufferAttribute(r,E),_.fromBufferAttribute(r,S),x.fromBufferAttribute(r,y),h.sub(c),f.sub(c),_.sub(p),x.sub(p);let C=1/(_.x*x.y-x.x*_.y);isFinite(C)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(f,-_.y).multiplyScalar(C),d.copy(f).multiplyScalar(_.x).addScaledVector(h,-x.x).multiplyScalar(C),a[E].add(g),a[S].add(g),a[y].add(g),l[E].add(d),l[S].add(d),l[y].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,S=M.length;E<S;++E){let y=M[E],C=y.start,F=y.count;for(let B=C,O=C+F;B<O;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let w=new X,b=new X,D=new X,P=new X;function L(E){D.fromBufferAttribute(s,E),P.copy(D);let S=a[E];w.copy(S),w.sub(D.multiplyScalar(D.dot(S))).normalize(),b.crossVectors(P,S);let C=b.dot(l[E])<0?-1:1;o.setXYZW(E,w.x,w.y,w.z,C)}for(let E=0,S=M.length;E<S;++E){let y=M[E],C=y.start,F=y.count;for(let B=C,O=C+F;B<O;B+=3)L(t.getX(B+0)),L(t.getX(B+1)),L(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,_=n.count;p<_;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let p=0,_=t.count;p<_;p+=3){let x=t.getX(p+0),g=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,_=e.count;p<_;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),_=0,x=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?_=l[g]*a.data.stride+a.offset:_=l[g]*h;for(let u=0;u<h;u++)p[x++]=c[_++]}return new Ie(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],_=t(p,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let _=c[f];h.push(_.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,_=f.length;p<_;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new _e,pi=new Qa,fr=new Us,wc=new X,dr=new X,pr=new X,mr=new X,jo=new X,gr=new X,Tc=new X,_r=new X,ce=class extends yn{constructor(t=new we,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(jo.fromBufferAttribute(f,t),o?gr.addScaledVector(jo,h):gr.addScaledVector(jo.sub(e),h))}e.add(gr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(fr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(fr,wc)===null||pi.origin.distanceToSquared(wc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,_=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let d=p[x],u=o[d.materialIndex],M=Math.max(d.start,_.start),w=Math.min(a.count,Math.min(d.start+d.count,_.start+_.count));for(let b=M,D=w;b<D;b+=3){let P=a.getX(b),L=a.getX(b+1),E=a.getX(b+2);s=xr(this,u,t,n,c,h,f,P,L,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,_.start),g=Math.min(a.count,_.start+_.count);for(let d=x,u=g;d<u;d+=3){let M=a.getX(d),w=a.getX(d+1),b=a.getX(d+2);s=xr(this,o,t,n,c,h,f,M,w,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=p.length;x<g;x++){let d=p[x],u=o[d.materialIndex],M=Math.max(d.start,_.start),w=Math.min(l.count,Math.min(d.start+d.count,_.start+_.count));for(let b=M,D=w;b<D;b+=3){let P=b,L=b+1,E=b+2;s=xr(this,u,t,n,c,h,f,P,L,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let x=Math.max(0,_.start),g=Math.min(l.count,_.start+_.count);for(let d=x,u=g;d<u;d+=3){let M=d,w=d+1,b=d+2;s=xr(this,o,t,n,c,h,f,M,w,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function qu(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qn,a),l===null)return null;_r.copy(a),_r.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_r);return c<e.near||c>e.far?null:{distance:c,point:_r.clone(),object:i}}function xr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,dr),i.getVertexPosition(l,pr),i.getVertexPosition(c,mr);let h=qu(i,t,e,n,dr,pr,mr,Tc);if(h){let f=new X;yi.getBarycoord(Tc,dr,pr,mr,f),s&&(h.uv=yi.getInterpolatedAttribute(s,a,l,c,f,new Pt)),r&&(h.uv1=yi.getInterpolatedAttribute(r,a,l,c,f,new Pt)),o&&(h.normal=yi.getInterpolatedAttribute(o,a,l,c,f,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};yi.getNormal(dr,pr,mr,p.normal),h.face=p,h.barycoord=f}return h}var Cn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,_=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(f,2));function x(g,d,u,M,w,b,D,P,L,E,S){let y=b/L,C=D/E,F=b/2,B=D/2,O=P/2,W=L+1,V=E+1,q=0,k=0,tt=new X;for(let nt=0;nt<V;nt++){let st=nt*C-B;for(let Rt=0;Rt<W;Rt++){let Ht=Rt*y-F;tt[g]=Ht*M,tt[d]=st*w,tt[u]=O,c.push(tt.x,tt.y,tt.z),tt[g]=0,tt[d]=0,tt[u]=P>0?1:-1,h.push(tt.x,tt.y,tt.z),f.push(Rt/L),f.push(1-nt/E),q+=1}}for(let nt=0;nt<E;nt++)for(let st=0;st<L;st++){let Rt=p+st+W*nt,Ht=p+st+W*(nt+1),K=p+(st+1)+W*(nt+1),lt=p+(st+1)+W*nt;l.push(Rt,Ht,lt),l.push(Ht,K,lt),k+=6}a.addGroup(_,k,S),_+=k,p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xe(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Yu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Zu={clone:ls,merge:Xe},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends as{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=Ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Yu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Or=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new X,Ac=new Pt,Ec=new Pt,ke=class extends Or{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Do*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Do*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,Ac,Ec),e.subVectors(Ec,Ac)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Do*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xi=-90,qi=1,Ns=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ke(Xi,qi,t,e);s.layers=this.layers,this.add(s);let r=new ke(Xi,qi,t,e);r.layers=this.layers,this.add(r);let o=new ke(Xi,qi,t,e);o.layers=this.layers,this.add(o);let a=new ke(Xi,qi,t,e);a.layers=this.layers,this.add(a);let l=new ke(Xi,qi,t,e);l.layers=this.layers,this.add(l);let c=new ke(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,p,_),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},zr=class extends Je{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:es,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fs=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Cn(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:Kn});r.uniforms.tEquirect.value=e;let o=new ce(s,r),a=e.minFilter;return e.minFilter===an&&(e.minFilter=Ve),new Ns(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new X,Ku=new X,Qu=new Jt,Fn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Qu.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Us,vr=new X,Br=class{constructor(t=new Fn,e=new Fn,n=new Fn,s=new Fn,r=new Fn,o=new Fn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],_=s[8],x=s[9],g=s[10],d=s[11],u=s[12],M=s[13],w=s[14],b=s[15];if(n[0].setComponents(l-r,p-c,d-_,b-u).normalize(),n[1].setComponents(l+r,p+c,d+_,b+u).normalize(),n[2].setComponents(l+o,p+h,d+x,b+M).normalize(),n[3].setComponents(l-o,p-h,d-x,b-M).normalize(),n[4].setComponents(l-a,p-f,d-g,b-w).normalize(),e===zn)n[5].setComponents(l+a,p+f,d+g,b+w).normalize();else if(e===Pr)n[5].setComponents(a,f,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _h(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ju(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((_,x)=>_.start-x.start);let p=0;for(let _=1;_<f.length;_++){let x=f[p],g=f[_];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let _=0,x=f.length;_<x;_++){let g=f[_];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var hn=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,_=[],x=[],g=[],d=[];for(let u=0;u<h;u++){let M=u*p-o;for(let w=0;w<c;w++){let b=w*f-r;x.push(b,-M,0),g.push(0,0,1),d.push(w/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let M=0;M<a;M++){let w=M+c*u,b=M+c*(u+1),D=M+1+c*(u+1),P=M+1+c*u;_.push(w,b,P),_.push(b,D,P)}this.setIndex(_),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,af=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,mf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,wf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Af=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,If=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Yf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,td=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,id=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ad=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,hd=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Td=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ad=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Id=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Od=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$d=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ap=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,mp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_p=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ep=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ip=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Lp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Dp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Kt={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:of,aomap_fragment:af,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:ff,bsdfs:df,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:xf,clipping_planes_vertex:vf,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:bf,color_vertex:Sf,common:wf,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:Af,displacementmap_pars_vertex:Ef,displacementmap_vertex:Cf,emissivemap_fragment:Rf,emissivemap_pars_fragment:If,colorspace_fragment:Pf,colorspace_pars_fragment:Lf,envmap_fragment:Df,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Nf,envmap_pars_vertex:Ff,envmap_physical_pars_fragment:Yf,envmap_vertex:Of,fog_vertex:zf,fog_pars_vertex:Bf,fog_fragment:kf,fog_pars_fragment:Vf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Gf,lights_lambert_fragment:Wf,lights_lambert_pars_fragment:Xf,lights_pars_begin:qf,lights_toon_fragment:Zf,lights_toon_pars_fragment:$f,lights_phong_fragment:Jf,lights_phong_pars_fragment:Kf,lights_physical_fragment:Qf,lights_physical_pars_fragment:jf,lights_fragment_begin:td,lights_fragment_maps:ed,lights_fragment_end:nd,logdepthbuf_fragment:id,logdepthbuf_pars_fragment:sd,logdepthbuf_pars_vertex:rd,logdepthbuf_vertex:od,map_fragment:ad,map_pars_fragment:ld,map_particle_fragment:cd,map_particle_pars_fragment:hd,metalnessmap_fragment:ud,metalnessmap_pars_fragment:fd,morphinstance_vertex:dd,morphcolor_vertex:pd,morphnormal_vertex:md,morphtarget_pars_vertex:gd,morphtarget_vertex:_d,normal_fragment_begin:xd,normal_fragment_maps:vd,normal_pars_fragment:yd,normal_pars_vertex:Md,normal_vertex:bd,normalmap_pars_fragment:Sd,clearcoat_normal_fragment_begin:wd,clearcoat_normal_fragment_maps:Td,clearcoat_pars_fragment:Ad,iridescence_pars_fragment:Ed,opaque_fragment:Cd,packing:Rd,premultiplied_alpha_fragment:Id,project_vertex:Pd,dithering_fragment:Ld,dithering_pars_fragment:Dd,roughnessmap_fragment:Ud,roughnessmap_pars_fragment:Nd,shadowmap_pars_fragment:Fd,shadowmap_pars_vertex:Od,shadowmap_vertex:zd,shadowmask_pars_fragment:Bd,skinbase_vertex:kd,skinning_pars_vertex:Vd,skinning_vertex:Hd,skinnormal_vertex:Gd,specularmap_fragment:Wd,specularmap_pars_fragment:Xd,tonemapping_fragment:qd,tonemapping_pars_fragment:Yd,transmission_fragment:Zd,transmission_pars_fragment:$d,uv_pars_fragment:Jd,uv_pars_vertex:Kd,uv_vertex:Qd,worldpos_vertex:jd,background_vert:tp,background_frag:ep,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:sp,cube_frag:rp,depth_vert:op,depth_frag:ap,distanceRGBA_vert:lp,distanceRGBA_frag:cp,equirect_vert:hp,equirect_frag:up,linedashed_vert:fp,linedashed_frag:dp,meshbasic_vert:pp,meshbasic_frag:mp,meshlambert_vert:gp,meshlambert_frag:_p,meshmatcap_vert:xp,meshmatcap_frag:vp,meshnormal_vert:yp,meshnormal_frag:Mp,meshphong_vert:bp,meshphong_frag:Sp,meshphysical_vert:wp,meshphysical_frag:Tp,meshtoon_vert:Ap,meshtoon_frag:Ep,points_vert:Cp,points_frag:Rp,shadow_vert:Ip,shadow_frag:Pp,sprite_vert:Lp,sprite_frag:Dp},yt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},An={basic:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Xe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Xe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Xe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Xe([yt.points,yt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Xe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Xe([yt.common,yt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Xe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Xe([yt.sprite,yt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Xe([yt.common,yt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Xe([yt.lights,yt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};An.physical={uniforms:Xe([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var yr={r:0,b:0,g:0},gi=new Vn,Up=new _e;function Np(i,t,e,n,s,r,o){let a=new Ot(0),l=r===!0?0:1,c,h,f=null,p=0,_=null;function x(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?e:t).get(w)),w}function g(M){let w=!1,b=x(M);b===null?u(a,l):b&&b.isColor&&(u(b,1),w=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(M,w){let b=x(w);b&&(b.isCubeTexture||b.mapping===io)?(h===void 0&&(h=new ce(new Cn(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:ls(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,P,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(w.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler(gi)),h.material.toneMapped=oe.getTransfer(b.colorSpace)!==pe,(f!==b||p!==b.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,_=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ce(new hn(2,2),new Te({name:"BackgroundMaterial",uniforms:ls(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=oe.getTransfer(b.colorSpace)!==pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||_!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,p=b.version,_=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function u(M,w){M.getRGB(yr,gh(i)),n.buffers.color.setClear(yr.r,yr.g,yr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),l=w,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,u(a,l)},render:g,addToRenderList:d}}function Fp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(y,C,F,B,O){let W=!1,V=f(B,F,C);r!==V&&(r=V,c(r.object)),W=_(y,B,F,O),W&&x(y,B,F,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,b(y,C,F,B),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,C,F){let B=F.wireframe===!0,O=n[y.id];O===void 0&&(O={},n[y.id]=O);let W=O[C.id];W===void 0&&(W={},O[C.id]=W);let V=W[B];return V===void 0&&(V=p(l()),W[B]=V),V}function p(y){let C=[],F=[],B=[];for(let O=0;O<e;O++)C[O]=0,F[O]=0,B[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:B,object:y,attributes:{},index:null}}function _(y,C,F,B){let O=r.attributes,W=C.attributes,V=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let nt=O[k],st=W[k];if(st===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(st=y.instanceColor)),nt===void 0||nt.attribute!==st||st&&nt.data!==st.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function x(y,C,F,B){let O={},W=C.attributes,V=0,q=F.getAttributes();for(let k in q)if(q[k].location>=0){let nt=W[k];nt===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor));let st={};st.attribute=nt,nt&&nt.data&&(st.data=nt.data),O[k]=st,V++}r.attributes=O,r.attributesNum=V,r.index=B}function g(){let y=r.newAttributes;for(let C=0,F=y.length;C<F;C++)y[C]=0}function d(y){u(y,0)}function u(y,C){let F=r.newAttributes,B=r.enabledAttributes,O=r.attributeDivisors;F[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),O[y]!==C&&(i.vertexAttribDivisor(y,C),O[y]=C)}function M(){let y=r.newAttributes,C=r.enabledAttributes;for(let F=0,B=C.length;F<B;F++)C[F]!==y[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function w(y,C,F,B,O,W,V){V===!0?i.vertexAttribIPointer(y,C,F,O,W):i.vertexAttribPointer(y,C,F,B,O,W)}function b(y,C,F,B){g();let O=B.attributes,W=F.getAttributes(),V=C.defaultAttributeValues;for(let q in W){let k=W[q];if(k.location>=0){let tt=O[q];if(tt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),tt!==void 0){let nt=tt.normalized,st=tt.itemSize,Rt=t.get(tt);if(Rt===void 0)continue;let Ht=Rt.buffer,K=Rt.type,lt=Rt.bytesPerElement,pt=K===i.INT||K===i.UNSIGNED_INT||tt.gpuType===Rl;if(tt.isInterleavedBufferAttribute){let ut=tt.data,Ft=ut.stride,Gt=tt.offset;if(ut.isInstancedInterleavedBuffer){for(let Zt=0;Zt<k.locationSize;Zt++)u(k.location+Zt,ut.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Zt=0;Zt<k.locationSize;Zt++)d(k.location+Zt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Zt=0;Zt<k.locationSize;Zt++)w(k.location+Zt,st/k.locationSize,K,nt,Ft*lt,(Gt+st/k.locationSize*Zt)*lt,pt)}else{if(tt.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)u(k.location+ut,tt.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let ut=0;ut<k.locationSize;ut++)d(k.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let ut=0;ut<k.locationSize;ut++)w(k.location+ut,st/k.locationSize,K,nt,st*lt,st/k.locationSize*ut*lt,pt)}}else if(V!==void 0){let nt=V[q];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(k.location,nt);break;case 3:i.vertexAttrib3fv(k.location,nt);break;case 4:i.vertexAttrib4fv(k.location,nt);break;default:i.vertexAttrib1fv(k.location,nt)}}}}M()}function D(){E();for(let y in n){let C=n[y];for(let F in C){let B=C[F];for(let O in B)h(B[O].object),delete B[O];delete C[F]}delete n[y]}}function P(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let F in C){let B=C[F];for(let O in B)h(B[O].object),delete B[O];delete C[F]}delete n[y.id]}function L(y){for(let C in n){let F=n[C];if(F[y.id]===void 0)continue;let B=F[y.id];for(let O in B)h(B[O].object),delete B[O];delete F[y.id]}}function E(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:L,initAttributes:g,enableAttribute:d,disableUnusedAttributes:M}}function Op(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x];e.update(_,n,1)}function l(c,h,f,p){if(f===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let x=0;x<c.length;x++)o(c[x],h[x],p[x]);else{_.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g]*p[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==qe&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){let E=L===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(L!==kn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==On&&!E)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:_,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:b,vertexTextures:D,maxSamples:P}}function Bp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let _=f.length!==0||p||n!==0||s;return s=p,n=f.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,_){let x=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||x===null||x.length===0||r&&!d)r?h(null):c();else{let M=r?0:n,w=M*4,b=u.clippingState||null;l.value=b,b=h(x,p,w,_);for(let D=0;D!==w;++D)b[D]=e[D];u.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,_,x){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,x!==!0||d===null){let u=_+g*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<u)&&(d=new Float32Array(u));for(let w=0,b=_;w!==g;++w,b+=4)o.copy(f[w]).applyMatrix4(M,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function kp(i){let t=new WeakMap;function e(o,a){return a===xa?o.mapping=es:a===va&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xa||a===va)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fs(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Os=class extends Or{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zi=4,Cc=[.125,.215,.35,.446,.526,.582],Mi=20,ea=new Os,Rc=new Ot,na=null,ia=0,sa=0,ra=!1,xi=(1+Math.sqrt(5))/2,Yi=1/xi,Ic=[new X(-xi,Yi,0),new X(xi,Yi,0),new X(-Yi,0,xi),new X(Yi,0,xi),new X(0,xi,-Yi),new X(0,xi,Yi),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:ei,format:qe,colorSpace:ni,depthBuffer:!1},s=Pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(r)),this._blurMaterial=Hp(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let a=new ke(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Rc),h.toneMapping=En,h.autoClear=!1;let _=new cn({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),x=new ce(new Cn,_),g=!1,d=t.background;d?d.isColor&&(_.color.copy(d),t.background=null,g=!0):(_.color.copy(Rc),g=!0);for(let u=0;u<6;u++){let M=u%3;M===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):M===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let w=this._cubeSize;Mr(s,M*w,u>2?w:0,w,w),h.setRenderTarget(s),g&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=f,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Mr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ic[(s-r-1)%Ic.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ce(this._lodPlanes[s],c),p=c.uniforms,_=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*_):2*Math.PI/(2*Mi-1),g=r/x,d=isFinite(r)?1+Math.floor(h*g):Mi;d>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Mi}`);let u=[],M=0;for(let L=0;L<Mi;++L){let E=L/g,S=Math.exp(-E*E/2);u.push(S),L===0?M+=S:L<d&&(M+=2*S)}for(let L=0;L<u.length;L++)u[L]=u[L]/M;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let b=this._sizeLods[s],D=3*b*(s>w-Zi?s-w+Zi:0),P=4*(this._cubeSize-b);Mr(e,D,P,3*b,2*b),l.setRenderTarget(e),l.render(f,ea)}};function Vp(i){let t=[],e=[],n=[],s=i,r=i-Zi+1+Cc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Zi?l=Cc[o-i+Zi-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],_=6,x=6,g=3,d=2,u=1,M=new Float32Array(g*x*_),w=new Float32Array(d*x*_),b=new Float32Array(u*x*_);for(let P=0;P<_;P++){let L=P%3*2/3-1,E=P>2?0:-1,S=[L,E,0,L+2/3,E,0,L+2/3,E+1,0,L,E,0,L+2/3,E+1,0,L,E+1,0];M.set(S,g*x*P),w.set(p,d*x*P);let y=[P,P,P,P,P,P];b.set(y,u*x*P)}let D=new we;D.setAttribute("position",new Ie(M,g)),D.setAttribute("uv",new Ie(w,d)),D.setAttribute("faceIndex",new Ie(b,u)),t.push(D),s>Zi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pc(i,t,e){let n=new vn(i,t,e);return n.texture.mapping=io,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hp(i,t,e){let n=new Float32Array(Mi),s=new X(0,1,0);return new Te({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Lc(){return new Te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Dc(){return new Te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xa||l===va,h=l===es||l===ns;if(c||h){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new kr(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let _=a.image;return c&&_&&_.height>0||h&&_&&s(_)?(e===null&&(e=new kr(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let x in p.attributes)t.remove(p.attributes[x]);for(let x in p.morphAttributes){let g=p.morphAttributes[x];for(let d=0,u=g.length;d<u;d++)t.remove(g[d])}p.removeEventListener("dispose",o),delete s[p.id];let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(f){let p=f.attributes;for(let x in p)t.update(p[x],i.ARRAY_BUFFER);let _=f.morphAttributes;for(let x in _){let g=_[x];for(let d=0,u=g.length;d<u;d++)t.update(g[d],i.ARRAY_BUFFER)}}function c(f){let p=[],_=f.index,x=f.attributes.position,g=0;if(_!==null){let M=_.array;g=_.version;for(let w=0,b=M.length;w<b;w+=3){let D=M[w+0],P=M[w+1],L=M[w+2];p.push(D,P,P,L,L,D)}}else if(x!==void 0){let M=x.array;g=x.version;for(let w=0,b=M.length/3-1;w<b;w+=3){let D=w+0,P=w+1,L=w+2;p.push(D,P,P,L,L,D)}}else return;let d=new(ph(p)?Fr:Nr)(p,1);d.version=g;let u=r.get(f);u&&t.remove(u),r.set(f,d)}function h(f){let p=r.get(f);if(p){let _=f.index;_!==null&&p.version<_.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function qp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,_){i.drawElements(n,_,r,p*o),e.update(_,n,1)}function c(p,_,x){x!==0&&(i.drawElementsInstanced(n,_,r,p*o,x),e.update(_,n,x))}function h(p,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,r,p,0,x);let d=0;for(let u=0;u<x;u++)d+=_[u];e.update(d,n,1)}function f(p,_,x,g){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<p.length;u++)c(p[u]/o,_[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(n,_,0,r,p,0,g,0,x);let u=0;for(let M=0;M<x;M++)u+=_[M]*g[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zp(i,t,e){let n=new WeakMap,s=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==f){let S=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],w=0;_===!0&&(w=1),x===!0&&(w=2),g===!0&&(w=3);let b=a.attributes.position.count*w,D=1;b>t.maxTextureSize&&(D=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let P=new Float32Array(b*D*4*f),L=new os(P,b,D,f);L.type=On,L.needsUpdate=!0;let E=w*4;for(let y=0;y<f;y++){let C=d[y],F=u[y],B=M[y],O=b*D*4*y;for(let W=0;W<C.count;W++){let V=W*E;_===!0&&(s.fromBufferAttribute(C,W),P[O+V+0]=s.x,P[O+V+1]=s.y,P[O+V+2]=s.z,P[O+V+3]=0),x===!0&&(s.fromBufferAttribute(F,W),P[O+V+4]=s.x,P[O+V+5]=s.y,P[O+V+6]=s.z,P[O+V+7]=0),g===!0&&(s.fromBufferAttribute(B,W),P[O+V+8]=s.x,P[O+V+9]=s.y,P[O+V+10]=s.z,P[O+V+11]=B.itemSize===4?s.w:1)}}p={count:f,texture:L,size:new Pt(b,D)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];let x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function $p(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Vr=class extends Je{constructor(t,e,n,s,r,o,a,l,c,h=Ji){if(h!==Ji&&h!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=Si),n===void 0&&h===rs&&(n=ss),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xh=new Je,Uc=new Vr(1,1),vh=new os,yh=new Ka,Mh=new zr,Nc=[],Fc=[],Oc=new Float32Array(16),zc=new Float32Array(9),Bc=new Float32Array(4);function fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nc[s];if(r===void 0&&(r=new Float32Array(s),Nc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ae(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=Fc[t];e===void 0&&(e=new Int32Array(t),Fc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function t0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Bc.set(n),i.uniformMatrix2fv(this.addr,!1,Bc),Ee(e,n)}}function e0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;zc.set(n),i.uniformMatrix3fv(this.addr,!1,zc),Ee(e,n)}}function n0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Ae(e,n))return;Oc.set(n),i.uniformMatrix4fv(this.addr,!1,Oc),Ee(e,n)}}function i0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function r0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function o0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function a0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function u0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uc.compareFunction=fh,r=Uc):r=xh,e.setTexture2D(t||r,s)}function f0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yh,s)}function d0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mh,s)}function p0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vh,s)}function m0(i){switch(i){case 5126:return Jp;case 35664:return Kp;case 35665:return Qp;case 35666:return jp;case 35674:return t0;case 35675:return e0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return o0;case 5125:return a0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}function g0(i,t){i.uniform1fv(this.addr,t)}function _0(i,t){let e=fs(t,this.size,2);i.uniform2fv(this.addr,e)}function x0(i,t){let e=fs(t,this.size,3);i.uniform3fv(this.addr,e)}function v0(i,t){let e=fs(t,this.size,4);i.uniform4fv(this.addr,e)}function y0(i,t){let e=fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function M0(i,t){let e=fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b0(i,t){let e=fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function S0(i,t){i.uniform1iv(this.addr,t)}function w0(i,t){i.uniform2iv(this.addr,t)}function T0(i,t){i.uniform3iv(this.addr,t)}function A0(i,t){i.uniform4iv(this.addr,t)}function E0(i,t){i.uniform1uiv(this.addr,t)}function C0(i,t){i.uniform2uiv(this.addr,t)}function R0(i,t){i.uniform3uiv(this.addr,t)}function I0(i,t){i.uniform4uiv(this.addr,t)}function P0(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xh,r[o])}function L0(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yh,r[o])}function D0(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Mh,r[o])}function U0(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);Ae(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vh,r[o])}function N0(i){switch(i){case 5126:return g0;case 35664:return _0;case 35665:return x0;case 35666:return v0;case 35674:return y0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return S0;case 35667:case 35671:return w0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return E0;case 36294:return C0;case 36295:return R0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return U0}}var ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m0(e.type)}},tl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N0(e.type)}},el=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},oa=/(\w+)(\])?(\[|\.)?/g;function kc(i,t){i.seq.push(t),i.map[t.id]=t}function F0(i,t,e){let n=i.name,s=n.length;for(oa.lastIndex=0;;){let r=oa.exec(n),o=oa.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){kc(e,c===void 0?new ja(a,i,t):new tl(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new el(a),kc(e,f)),e=f}}}var Qi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);F0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Vc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var O0=37297,z0=0;function B0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hc=new Jt;function k0(i){oe._getMatrix(Hc,oe.workingColorSpace,i);let t=`mat3( ${Hc.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+B0(i.getShaderSource(t),o)}else return s}function V0(i,t){let e=k0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H0(i,t){let e;switch(t){case uu:e="Linear";break;case fu:e="Reinhard";break;case du:e="Cineon";break;case pu:e="ACESFilmic";break;case gu:e="AgX";break;case _u:e="Neutral";break;case mu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var br=new X;function G0(){oe.getLuminanceCoefficients(br);let i=br.x.toFixed(4),t=br.y.toFixed(4),e=br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function X0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rs(i){return i!==""}function Wc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y0=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(Y0,$0)}var Z0=new Map;function $0(i,t){let e=Kt[t];if(e===void 0){let n=Z0.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nl(e)}var J0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(i){return i.replace(J0,K0)}function K0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Q0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function j0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case io:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function em(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case cu:t="ENVMAP_BLENDING_MIX";break;case hu:t="ENVMAP_BLENDING_ADD";break}return t}function nm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function im(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q0(e),c=j0(e),h=tm(e),f=em(e),p=nm(e),_=W0(e),x=X0(r),g=s.createProgram(),d,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rs).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Rs).join(`
`),u.length>0&&(u+=`
`)):(d=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),u=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==En?"#define TONE_MAPPING":"",e.toneMapping!==En?Kt.tonemapping_pars_fragment:"",e.toneMapping!==En?H0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,V0("linearToOutputTexel",e.outputColorSpace),G0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),o=nl(o),o=Wc(o,e),o=Xc(o,e),a=nl(a),a=Wc(a,e),a=Xc(a,e),o=qc(o),a=qc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let w=M+d+o,b=M+u+a,D=Vc(s,s.VERTEX_SHADER,w),P=Vc(s,s.FRAGMENT_SHADER,b);s.attachShader(g,D),s.attachShader(g,P),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function L(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(D).trim(),O=s.getShaderInfoLog(P).trim(),W=!0,V=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,D,P);else{let q=Gc(s,D,"vertex"),k=Gc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+q+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(B===""||O==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:F,vertexShader:{log:B,prefix:d},fragmentShader:{log:O,prefix:u}})}s.deleteShader(D),s.deleteShader(P),E=new Qi(s,g),S=q0(s,g)}let E;this.getUniforms=function(){return E===void 0&&L(this),E};let S;this.getAttributes=function(){return S===void 0&&L(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,O0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=P,this}var sm=0,il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sl(t),e.set(t,n)),n}},sl=class{constructor(t){this.id=sm++,this.code=t,this.usedTimes=0}};function rm(i,t,e,n,s,r,o){let a=new Ur,l=new il,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,_=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function d(S,y,C,F,B){let O=F.fog,W=B.geometry,V=S.isMeshStandardMaterial?F.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),k=q&&q.mapping===io?q.image.height:null,tt=x[S.type];S.precision!==null&&(_=s.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));let nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,st=nt!==void 0?nt.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let Ht,K,lt,pt;if(tt){let ae=An[tt];Ht=ae.vertexShader,K=ae.fragmentShader}else Ht=S.vertexShader,K=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),pt=l.getFragmentShaderID(S);let ut=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),Gt=B.isInstancedMesh===!0,Zt=B.isBatchedMesh===!0,fe=!!S.map,te=!!S.matcap,ve=!!q,G=!!S.aoMap,Ze=!!S.lightMap,ie=!!S.bumpMap,ee=!!S.normalMap,zt=!!S.displacementMap,ue=!!S.emissiveMap,Bt=!!S.metalnessMap,N=!!S.roughnessMap,I=S.anisotropy>0,$=S.clearcoat>0,rt=S.dispersion>0,ht=S.iridescence>0,it=S.sheen>0,Lt=S.transmission>0,bt=I&&!!S.anisotropyMap,St=$&&!!S.clearcoatMap,jt=$&&!!S.clearcoatNormalMap,mt=$&&!!S.clearcoatRoughnessMap,wt=ht&&!!S.iridescenceMap,kt=ht&&!!S.iridescenceThicknessMap,Xt=it&&!!S.sheenColorMap,At=it&&!!S.sheenRoughnessMap,ne=!!S.specularMap,Wt=!!S.specularColorMap,Dt=!!S.specularIntensityMap,H=Lt&&!!S.transmissionMap,Mt=Lt&&!!S.thicknessMap,Q=!!S.gradientMap,et=!!S.alphaMap,ot=S.alphaTest>0,xt=!!S.alphaHash,qt=!!S.extensions,he=En;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(he=i.toneMapping);let de={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Ht,fragmentShader:K,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:pt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Zt,batchingColor:Zt&&B._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&B.instanceColor!==null,instancingMorph:Gt&&B.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ni,alphaToCoverage:!!S.alphaToCoverage,map:fe,matcap:te,envMap:ve,envMapMode:ve&&q.mapping,envMapCubeUVHeight:k,aoMap:G,lightMap:Ze,bumpMap:ie,normalMap:ee,displacementMap:p&&zt,emissiveMap:ue,normalMapObjectSpace:ee&&S.normalMapType===bu,normalMapTangentSpace:ee&&S.normalMapType===Mu,metalnessMap:Bt,roughnessMap:N,anisotropy:I,anisotropyMap:bt,clearcoat:$,clearcoatMap:St,clearcoatNormalMap:jt,clearcoatRoughnessMap:mt,dispersion:rt,iridescence:ht,iridescenceMap:wt,iridescenceThicknessMap:kt,sheen:it,sheenColorMap:Xt,sheenRoughnessMap:At,specularMap:ne,specularColorMap:Wt,specularIntensityMap:Dt,transmission:Lt,transmissionMap:H,thicknessMap:Mt,gradientMap:Q,opaque:S.transparent===!1&&S.blending===$i&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:ot,alphaHash:xt,combine:S.combine,mapUv:fe&&g(S.map.channel),aoMapUv:G&&g(S.aoMap.channel),lightMapUv:Ze&&g(S.lightMap.channel),bumpMapUv:ie&&g(S.bumpMap.channel),normalMapUv:ee&&g(S.normalMap.channel),displacementMapUv:zt&&g(S.displacementMap.channel),emissiveMapUv:ue&&g(S.emissiveMap.channel),metalnessMapUv:Bt&&g(S.metalnessMap.channel),roughnessMapUv:N&&g(S.roughnessMap.channel),anisotropyMapUv:bt&&g(S.anisotropyMap.channel),clearcoatMapUv:St&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:jt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&g(S.sheenRoughnessMap.channel),specularMapUv:ne&&g(S.specularMap.channel),specularColorMapUv:Wt&&g(S.specularColorMap.channel),specularIntensityMapUv:Dt&&g(S.specularIntensityMap.channel),transmissionMapUv:H&&g(S.transmissionMap.channel),thicknessMapUv:Mt&&g(S.thicknessMap.channel),alphaMapUv:et&&g(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ee||I),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(fe||et),fog:!!O,useFog:S.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ft,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Rt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:fe&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===He,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||Zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function u(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(M(y,S),w(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function M(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function w(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function b(S){let y=x[S.type],C;if(y){let F=An[y];C=Zu.clone(F.uniforms)}else C=S.uniforms;return C}function D(S,y){let C;for(let F=0,B=h.length;F<B;F++){let O=h[F];if(O.cacheKey===y){C=O,++C.usedTimes;break}}return C===void 0&&(C=new im(i,y,S,r),h.push(C)),C}function P(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function L(S){l.remove(S)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:L,programs:h,dispose:E}}function om(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function am(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $c(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,p,_,x,g,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:_,groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=_,u.groupOrder=x,u.renderOrder=f.renderOrder,u.z=g,u.group=d),t++,u}function a(f,p,_,x,g,d){let u=o(f,p,_,x,g,d);_.transmission>0?n.push(u):_.transparent===!0?s.push(u):e.push(u)}function l(f,p,_,x,g,d){let u=o(f,p,_,x,g,d);_.transmission>0?n.unshift(u):_.transparent===!0?s.unshift(u):e.unshift(u)}function c(f,p){e.length>1&&e.sort(f||am),n.length>1&&n.sort(p||Zc),s.length>1&&s.sort(p||Zc)}function h(){for(let f=t,p=i.length;f<p;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function lm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $c,i.set(n,[o])):s>=r.length?(o=new $c,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Ot};break;case"SpotLight":e={position:new X,direction:new X,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function hm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var um=0;function fm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dm(i){let t=new cm,e=hm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let s=new X,r=new _e,o=new _e;function a(c){let h=0,f=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let _=0,x=0,g=0,d=0,u=0,M=0,w=0,b=0,D=0,P=0,L=0;c.sort(fm);for(let S=0,y=c.length;S<y;S++){let C=c[S],F=C.color,B=C.intensity,O=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*B,f+=F.g*B,p+=F.b*B;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],B);L++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[_]=k,n.directionalShadowMap[_]=W,n.directionalShadowMatrix[_]=C.shadow.matrix,M++}n.directional[_]=V,_++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(F).multiplyScalar(B),V.distance=O,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[g]=V;let q=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,q.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[g]=q.matrix,C.castShadow){let k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=W,b++}g++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(F).multiplyScalar(B),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[d]=V,d++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let q=C.shadow,k=e.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=C.shadow.matrix,w++}n.point[x]=V,x++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(B),V.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[u]=V,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==_||E.pointLength!==x||E.spotLength!==g||E.rectAreaLength!==d||E.hemiLength!==u||E.numDirectionalShadows!==M||E.numPointShadows!==w||E.numSpotShadows!==b||E.numSpotMaps!==D||E.numLightProbes!==L)&&(n.directional.length=_,n.spot.length=g,n.rectArea.length=d,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=b+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=L,E.directionalLength=_,E.pointLength=x,E.spotLength=g,E.rectAreaLength=d,E.hemiLength=u,E.numDirectionalShadows=M,E.numPointShadows=w,E.numSpotShadows=b,E.numSpotMaps=D,E.numLightProbes=L,n.version=um++)}function l(c,h){let f=0,p=0,_=0,x=0,g=0,d=h.matrixWorldInverse;for(let u=0,M=c.length;u<M;u++){let w=c[u];if(w.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),f++}else if(w.isSpotLight){let b=n.spot[_];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(d),_++}else if(w.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),o.identity(),r.copy(w.matrixWorld),r.premultiply(d),o.extractRotation(r),b.halfWidth.set(w.width*.5,0,0),b.halfHeight.set(0,w.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(w.matrixWorld),b.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(w.matrixWorld),b.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function Jc(i){let t=new dm(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function pm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jc(i),t.set(s,[a])):r>=o.length?(a=new Jc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rl=class extends as{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends as{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _m(i,t,e){let n=new Br,s=new Pt,r=new Pt,o=new me,a=new rl({depthPacking:yu}),l=new ol,c={},h=e.maxTextureSize,f={[Qn]:He,[He]:Qn,[tn]:tn},p=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:mm,fragmentShader:gm}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let x=new we;x.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ce(x,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let u=this.type;this.render=function(P,L,E){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||P.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Kn),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=u!==Nn&&this.type===Nn,O=u===Nn&&this.type!==Nn;for(let W=0,V=P.length;W<V;W++){let q=P[W],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();if(s.multiply(tt),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y)),k.map===null||B===!0||O===!0){let st=this.type!==Nn?{minFilter:en,magFilter:en}:{};k.map!==null&&k.map.dispose(),k.map=new vn(s.x,s.y,st),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let nt=k.getViewportCount();for(let st=0;st<nt;st++){let Rt=k.getViewport(st);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),F.viewport(o),k.updateMatrices(q,st),n=k.getFrustum(),b(L,E,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===Nn&&M(k,E),k.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(S,y,C)};function M(P,L){let E=t.update(g);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,_.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new vn(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(L,null,E,p,g,null),_.uniforms.shadow_pass.value=P.mapPass.texture,_.uniforms.resolution.value=P.mapSize,_.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(L,null,E,_,g,null)}function w(P,L,E,S){let y=null,C=E.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(C!==void 0)y=C;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let F=y.uuid,B=L.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let W=O[B];W===void 0&&(W=y.clone(),O[B]=W,L.addEventListener("dispose",D)),y=W}if(y.visible=L.visible,y.wireframe=L.wireframe,S===Nn?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:f[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let F=i.properties.get(y);F.light=E}return y}function b(P,L,E,S,y){if(P.visible===!1)return;if(P.layers.test(L.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&y===Nn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,P.matrixWorld);let B=t.update(P),O=P.material;if(Array.isArray(O)){let W=B.groups;for(let V=0,q=W.length;V<q;V++){let k=W[V],tt=O[k.materialIndex];if(tt&&tt.visible){let nt=w(P,tt,S,y);P.onBeforeShadow(i,P,L,E,B,nt,k),i.renderBufferDirect(E,null,B,nt,P,k),P.onAfterShadow(i,P,L,E,B,nt,k)}}}else if(O.visible){let W=w(P,O,S,y);P.onBeforeShadow(i,P,L,E,B,W,null),i.renderBufferDirect(E,null,B,W,P,null),P.onAfterShadow(i,P,L,E,B,W,null)}}let F=P.children;for(let B=0,O=F.length;B<O;B++)b(F[B],L,E,S,y)}function D(P){P.target.removeEventListener("dispose",D);for(let E in c){let S=c[E],y=P.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var xm={[ua]:fa,[da]:ga,[pa]:_a,[ts]:ma,[fa]:ua,[ga]:da,[_a]:pa,[ma]:ts};function vm(i,t){function e(){let H=!1,Mt=new me,Q=null,et=new me(0,0,0,0);return{setMask:function(ot){Q!==ot&&!H&&(i.colorMask(ot,ot,ot,ot),Q=ot)},setLocked:function(ot){H=ot},setClear:function(ot,xt,qt,he,de){de===!0&&(ot*=he,xt*=he,qt*=he),Mt.set(ot,xt,qt,he),et.equals(Mt)===!1&&(i.clearColor(ot,xt,qt,he),et.copy(Mt))},reset:function(){H=!1,Q=null,et.set(-1,0,0,0)}}}function n(){let H=!1,Mt=!1,Q=null,et=null,ot=null;return{setReversed:function(xt){if(Mt!==xt){let qt=t.get("EXT_clip_control");Mt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let he=ot;ot=null,this.setClear(he)}Mt=xt},getReversed:function(){return Mt},setTest:function(xt){xt?ut(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(xt){Q!==xt&&!H&&(i.depthMask(xt),Q=xt)},setFunc:function(xt){if(Mt&&(xt=xm[xt]),et!==xt){switch(xt){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=xt}},setLocked:function(xt){H=xt},setClear:function(xt){ot!==xt&&(Mt&&(xt=1-xt),i.clearDepth(xt),ot=xt)},reset:function(){H=!1,Q=null,et=null,ot=null,Mt=!1}}}function s(){let H=!1,Mt=null,Q=null,et=null,ot=null,xt=null,qt=null,he=null,de=null;return{setTest:function(ae){H||(ae?ut(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(ae){Mt!==ae&&!H&&(i.stencilMask(ae),Mt=ae)},setFunc:function(ae,Ke,mn){(Q!==ae||et!==Ke||ot!==mn)&&(i.stencilFunc(ae,Ke,mn),Q=ae,et=Ke,ot=mn)},setOp:function(ae,Ke,mn){(xt!==ae||qt!==Ke||he!==mn)&&(i.stencilOp(ae,Ke,mn),xt=ae,qt=Ke,he=mn)},setLocked:function(ae){H=ae},setClear:function(ae){de!==ae&&(i.clearStencil(ae),de=ae)},reset:function(){H=!1,Mt=null,Q=null,et=null,ot=null,xt=null,qt=null,he=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,_=[],x=null,g=!1,d=null,u=null,M=null,w=null,b=null,D=null,P=null,L=new Ot(0,0,0),E=0,S=!1,y=null,C=null,F=null,B=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=q>=2);let tt=null,nt={},st=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Ht=new me().fromArray(st),K=new me().fromArray(Rt);function lt(H,Mt,Q,et){let ot=new Uint8Array(4),xt=i.createTexture();i.bindTexture(H,xt),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Q;qt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(Mt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return xt}let pt={};pt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ts),ie(!1),ee(Ql),ut(i.CULL_FACE),G(Kn);function ut(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function Ft(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Gt(H,Mt){return f[H]!==Mt?(i.bindFramebuffer(H,Mt),f[H]=Mt,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Mt),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function Zt(H,Mt){let Q=_,et=!1;if(H){Q=p.get(Mt),Q===void 0&&(Q=[],p.set(Mt,Q));let ot=H.textures;if(Q.length!==ot.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,qt=ot.length;xt<qt;xt++)Q[xt]=i.COLOR_ATTACHMENT0+xt;Q.length=ot.length,et=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,et=!0);et&&i.drawBuffers(Q)}function fe(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let te={[vi]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};te[$h]=i.MIN,te[Jh]=i.MAX;let ve={[Kh]:i.ZERO,[no]:i.ONE,[Qh]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[su]:i.SRC_ALPHA_SATURATE,[nu]:i.DST_COLOR,[tu]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[iu]:i.ONE_MINUS_DST_COLOR,[eu]:i.ONE_MINUS_DST_ALPHA,[ru]:i.CONSTANT_COLOR,[ou]:i.ONE_MINUS_CONSTANT_COLOR,[au]:i.CONSTANT_ALPHA,[lu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(H,Mt,Q,et,ot,xt,qt,he,de,ae){if(H===Kn){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),H!==eo){if(H!==d||ae!==S){if((u!==vi||b!==vi)&&(i.blendEquation(i.FUNC_ADD),u=vi,b=vi),ae)switch(H){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.ONE,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}M=null,w=null,D=null,P=null,L.set(0,0,0),E=0,d=H,S=ae}return}ot=ot||Mt,xt=xt||Q,qt=qt||et,(Mt!==u||ot!==b)&&(i.blendEquationSeparate(te[Mt],te[ot]),u=Mt,b=ot),(Q!==M||et!==w||xt!==D||qt!==P)&&(i.blendFuncSeparate(ve[Q],ve[et],ve[xt],ve[qt]),M=Q,w=et,D=xt,P=qt),(he.equals(L)===!1||de!==E)&&(i.blendColor(he.r,he.g,he.b,de),L.copy(he),E=de),d=H,S=!1}function Ze(H,Mt){H.side===tn?Ft(i.CULL_FACE):ut(i.CULL_FACE);let Q=H.side===He;Mt&&(Q=!Q),ie(Q),H.blending===$i&&H.transparent===!1?G(Kn):G(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let et=H.stencilWrite;a.setTest(et),et&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ue(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(H){y!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),y=H)}function ee(H){H!==Wh?(ut(i.CULL_FACE),H!==C&&(H===Ql?i.cullFace(i.BACK):H===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),C=H}function zt(H){H!==F&&(V&&i.lineWidth(H),F=H)}function ue(H,Mt,Q){H?(ut(i.POLYGON_OFFSET_FILL),(B!==Mt||O!==Q)&&(i.polygonOffset(Mt,Q),B=Mt,O=Q)):Ft(i.POLYGON_OFFSET_FILL)}function Bt(H){H?ut(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function N(H){H===void 0&&(H=i.TEXTURE0+W-1),tt!==H&&(i.activeTexture(H),tt=H)}function I(H,Mt,Q){Q===void 0&&(tt===null?Q=i.TEXTURE0+W-1:Q=tt);let et=nt[Q];et===void 0&&(et={type:void 0,texture:void 0},nt[Q]=et),(et.type!==H||et.texture!==Mt)&&(tt!==Q&&(i.activeTexture(Q),tt=Q),i.bindTexture(H,Mt||pt[H]),et.type=H,et.texture=Mt)}function $(){let H=nt[tt];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Xt(H){Ht.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Ht.copy(H))}function At(H){K.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),K.copy(H))}function ne(H,Mt){let Q=c.get(Mt);Q===void 0&&(Q=new WeakMap,c.set(Mt,Q));let et=Q.get(H);et===void 0&&(et=i.getUniformBlockIndex(Mt,H.name),Q.set(H,et))}function Wt(H,Mt){let et=c.get(Mt).get(H);l.get(Mt)!==et&&(i.uniformBlockBinding(Mt,et,H.__bindingPointIndex),l.set(Mt,et))}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,nt={},f={},p=new WeakMap,_=[],x=null,g=!1,d=null,u=null,M=null,w=null,b=null,D=null,P=null,L=new Ot(0,0,0),E=0,S=!1,y=null,C=null,F=null,B=null,O=null,Ht.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Ft,bindFramebuffer:Gt,drawBuffers:Zt,useProgram:fe,setBlending:G,setMaterial:Ze,setFlipSided:ie,setCullFace:ee,setLineWidth:zt,setPolygonOffset:ue,setScissorTest:Bt,activeTexture:N,bindTexture:I,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:ht,texImage2D:wt,texImage3D:kt,updateUBOMapping:ne,uniformBlockBinding:Wt,texStorage2D:jt,texStorage3D:mt,texSubImage2D:it,texSubImage3D:Lt,compressedTexSubImage2D:bt,compressedTexSubImage3D:St,scissor:Xt,viewport:At,reset:Dt}}function Kc(i,t,e,n){let s=ym(n);switch(e){case oh:return i*t;case ah:return i*t;case lh:return i*t*2;case ch:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case hh:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case so:return i*t*3/s.components*s.byteLength;case qe:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Er:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case wa:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rr:case Ha:case Ga:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case kn:case ih:return{byteLength:1,components:1};case Ds:case sh:case ei:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case Si:case Rl:case On:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Mm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pt,h=new WeakMap,f,p=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,I){return _?new OffscreenCanvas(N,I):Lr("canvas")}function g(N,I,$){let rt=1,ht=Bt(N);if((ht.width>$||ht.height>$)&&(rt=$/Math.max(ht.width,ht.height)),rt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let it=Math.floor(rt*ht.width),Lt=Math.floor(rt*ht.height);f===void 0&&(f=x(it,Lt));let bt=I?x(it,Lt):f;return bt.width=it,bt.height=Lt,bt.getContext("2d").drawImage(N,0,0,it,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+Lt+")."),bt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function d(N){return N.generateMipmaps}function u(N){i.generateMipmap(N)}function M(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,I,$,rt,ht=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let it=I;if(I===i.RED&&($===i.FLOAT&&(it=i.R32F),$===i.HALF_FLOAT&&(it=i.R16F),$===i.UNSIGNED_BYTE&&(it=i.R8)),I===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.R8UI),$===i.UNSIGNED_SHORT&&(it=i.R16UI),$===i.UNSIGNED_INT&&(it=i.R32UI),$===i.BYTE&&(it=i.R8I),$===i.SHORT&&(it=i.R16I),$===i.INT&&(it=i.R32I)),I===i.RG&&($===i.FLOAT&&(it=i.RG32F),$===i.HALF_FLOAT&&(it=i.RG16F),$===i.UNSIGNED_BYTE&&(it=i.RG8)),I===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RG8UI),$===i.UNSIGNED_SHORT&&(it=i.RG16UI),$===i.UNSIGNED_INT&&(it=i.RG32UI),$===i.BYTE&&(it=i.RG8I),$===i.SHORT&&(it=i.RG16I),$===i.INT&&(it=i.RG32I)),I===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGB8UI),$===i.UNSIGNED_SHORT&&(it=i.RGB16UI),$===i.UNSIGNED_INT&&(it=i.RGB32UI),$===i.BYTE&&(it=i.RGB8I),$===i.SHORT&&(it=i.RGB16I),$===i.INT&&(it=i.RGB32I)),I===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),$===i.UNSIGNED_INT&&(it=i.RGBA32UI),$===i.BYTE&&(it=i.RGBA8I),$===i.SHORT&&(it=i.RGBA16I),$===i.INT&&(it=i.RGBA32I)),I===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),I===i.RGBA){let Lt=ht?ro:oe.getTransfer(rt);$===i.FLOAT&&(it=i.RGBA32F),$===i.HALF_FLOAT&&(it=i.RGBA16F),$===i.UNSIGNED_BYTE&&(it=Lt===pe?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(N,I){let $;return N?I===null||I===Si||I===ss?$=i.DEPTH24_STENCIL8:I===On?$=i.DEPTH32F_STENCIL8:I===Ds&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Si||I===ss?$=i.DEPTH_COMPONENT24:I===On?$=i.DEPTH_COMPONENT32F:I===Ds&&($=i.DEPTH_COMPONENT16),$}function D(N,I){return d(N)===!0||N.isFramebufferTexture&&N.minFilter!==en&&N.minFilter!==Ve?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function P(N){let I=N.target;I.removeEventListener("dispose",P),E(I),I.isVideoTexture&&h.delete(I)}function L(N){let I=N.target;I.removeEventListener("dispose",L),y(I)}function E(N){let I=n.get(N);if(I.__webglInit===void 0)return;let $=N.source,rt=p.get($);if(rt){let ht=rt[I.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(N),Object.keys(rt).length===0&&p.delete($)}n.remove(N)}function S(N){let I=n.get(N);i.deleteTexture(I.__webglTexture);let $=N.source,rt=p.get($);delete rt[I.__cacheKey],o.memory.textures--}function y(N){let I=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(I.__webglFramebuffer[rt]))for(let ht=0;ht<I.__webglFramebuffer[rt].length;ht++)i.deleteFramebuffer(I.__webglFramebuffer[rt][ht]);else i.deleteFramebuffer(I.__webglFramebuffer[rt]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[rt])}else{if(Array.isArray(I.__webglFramebuffer))for(let rt=0;rt<I.__webglFramebuffer.length;rt++)i.deleteFramebuffer(I.__webglFramebuffer[rt]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let rt=0;rt<I.__webglColorRenderbuffer.length;rt++)I.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[rt]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let $=N.textures;for(let rt=0,ht=$.length;rt<ht;rt++){let it=n.get($[rt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove($[rt])}n.remove(N)}let C=0;function F(){C=0}function B(){let N=C;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),C+=1,N}function O(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function W(N,I){let $=n.get(N);if(N.isVideoTexture&&zt(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){let rt=N.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K($,N,I);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+I)}function V(N,I){let $=n.get(N);if(N.version>0&&$.__version!==N.version){K($,N,I);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+I)}function q(N,I){let $=n.get(N);if(N.version>0&&$.__version!==N.version){K($,N,I);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+I)}function k(N,I){let $=n.get(N);if(N.version>0&&$.__version!==N.version){lt($,N,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+I)}let tt={[is]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[ya]:i.MIRRORED_REPEAT},nt={[en]:i.NEAREST,[xu]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[an]:i.LINEAR_MIPMAP_LINEAR},st={[Su]:i.NEVER,[Ru]:i.ALWAYS,[wu]:i.LESS,[fh]:i.LEQUAL,[Tu]:i.EQUAL,[Cu]:i.GEQUAL,[Au]:i.GREATER,[Eu]:i.NOTEQUAL};function Rt(N,I){if(I.type===On&&t.has("OES_texture_float_linear")===!1&&(I.magFilter===Ve||I.magFilter===Po||I.magFilter===nr||I.magFilter===an||I.minFilter===Ve||I.minFilter===Po||I.minFilter===nr||I.minFilter===an)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,tt[I.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,tt[I.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,tt[I.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,nt[I.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,nt[I.minFilter]),I.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,st[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===en||I.minFilter!==nr&&I.minFilter!==an||I.type===On&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Ht(N,I){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",P));let rt=I.source,ht=p.get(rt);ht===void 0&&(ht={},p.set(rt,ht));let it=O(I);if(it!==N.__cacheKey){ht[it]===void 0&&(ht[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ht[it].usedTimes++;let Lt=ht[N.__cacheKey];Lt!==void 0&&(ht[N.__cacheKey].usedTimes--,Lt.usedTimes===0&&S(I)),N.__cacheKey=it,N.__webglTexture=ht[it].texture}return $}function K(N,I,$){let rt=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(rt=i.TEXTURE_3D);let ht=Ht(N,I),it=I.source;e.bindTexture(rt,N.__webglTexture,i.TEXTURE0+$);let Lt=n.get(it);if(it.version!==Lt.__version||ht===!0){e.activeTexture(i.TEXTURE0+$);let bt=oe.getPrimaries(oe.workingColorSpace),St=I.colorSpace===Jn?null:oe.getPrimaries(I.colorSpace),jt=I.colorSpace===Jn||bt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt);let mt=g(I.image,!1,s.maxTextureSize);mt=ue(I,mt);let wt=r.convert(I.format,I.colorSpace),kt=r.convert(I.type),Xt=w(I.internalFormat,wt,kt,I.colorSpace,I.isVideoTexture);Rt(rt,I);let At,ne=I.mipmaps,Wt=I.isVideoTexture!==!0,Dt=Lt.__version===void 0||ht===!0,H=it.dataReady,Mt=D(I,mt);if(I.isDepthTexture)Xt=b(I.format===rs,I.type),Dt&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Xt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,wt,kt,null));else if(I.isDataTexture)if(ne.length>0){Wt&&Dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Xt,ne[0].width,ne[0].height);for(let Q=0,et=ne.length;Q<et;Q++)At=ne[Q],Wt?H&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,kt,At.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,At.width,At.height,0,wt,kt,At.data);I.generateMipmaps=!1}else Wt?(Dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Xt,mt.width,mt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt.width,mt.height,wt,kt,mt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,mt.width,mt.height,0,wt,kt,mt.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Wt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Xt,ne[0].width,ne[0].height,mt.depth);for(let Q=0,et=ne.length;Q<et;Q++)if(At=ne[Q],I.format!==qe)if(wt!==null)if(Wt){if(H)if(I.layerUpdates.size>0){let ot=Kc(At.width,At.height,I.format,I.type);for(let xt of I.layerUpdates){let qt=At.data.subarray(xt*ot/At.data.BYTES_PER_ELEMENT,(xt+1)*ot/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,xt,At.width,At.height,1,wt,qt)}I.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,mt.depth,wt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,At.width,At.height,mt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,At.width,At.height,mt.depth,wt,kt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,At.width,At.height,mt.depth,0,wt,kt,At.data)}else{Wt&&Dt&&e.texStorage2D(i.TEXTURE_2D,Mt,Xt,ne[0].width,ne[0].height);for(let Q=0,et=ne.length;Q<et;Q++)At=ne[Q],I.format!==qe?wt!==null?Wt?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Xt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?H&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,At.width,At.height,wt,kt,At.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,At.width,At.height,0,wt,kt,At.data)}else if(I.isDataArrayTexture)if(Wt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Xt,mt.width,mt.height,mt.depth),H)if(I.layerUpdates.size>0){let Q=Kc(mt.width,mt.height,I.format,I.type);for(let et of I.layerUpdates){let ot=mt.data.subarray(et*Q/mt.data.BYTES_PER_ELEMENT,(et+1)*Q/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,mt.width,mt.height,1,wt,kt,ot)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,wt,kt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,mt.width,mt.height,mt.depth,0,wt,kt,mt.data);else if(I.isData3DTexture)Wt?(Dt&&e.texStorage3D(i.TEXTURE_3D,Mt,Xt,mt.width,mt.height,mt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,wt,kt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,mt.width,mt.height,mt.depth,0,wt,kt,mt.data);else if(I.isFramebufferTexture){if(Dt)if(Wt)e.texStorage2D(i.TEXTURE_2D,Mt,Xt,mt.width,mt.height);else{let Q=mt.width,et=mt.height;for(let ot=0;ot<Mt;ot++)e.texImage2D(i.TEXTURE_2D,ot,Xt,Q,et,0,wt,kt,null),Q>>=1,et>>=1}}else if(ne.length>0){if(Wt&&Dt){let Q=Bt(ne[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Xt,Q.width,Q.height)}for(let Q=0,et=ne.length;Q<et;Q++)At=ne[Q],Wt?H&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt,kt,At):e.texImage2D(i.TEXTURE_2D,Q,Xt,wt,kt,At);I.generateMipmaps=!1}else if(Wt){if(Dt){let Q=Bt(mt);e.texStorage2D(i.TEXTURE_2D,Mt,Xt,Q.width,Q.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,kt,mt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,wt,kt,mt);d(I)&&u(rt),Lt.__version=it.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function lt(N,I,$){if(I.image.length!==6)return;let rt=Ht(N,I),ht=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+$);let it=n.get(ht);if(ht.version!==it.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);let Lt=oe.getPrimaries(oe.workingColorSpace),bt=I.colorSpace===Jn?null:oe.getPrimaries(I.colorSpace),St=I.colorSpace===Jn||Lt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let jt=I.isCompressedTexture||I.image[0].isCompressedTexture,mt=I.image[0]&&I.image[0].isDataTexture,wt=[];for(let et=0;et<6;et++)!jt&&!mt?wt[et]=g(I.image[et],!0,s.maxCubemapSize):wt[et]=mt?I.image[et].image:I.image[et],wt[et]=ue(I,wt[et]);let kt=wt[0],Xt=r.convert(I.format,I.colorSpace),At=r.convert(I.type),ne=w(I.internalFormat,Xt,At,I.colorSpace),Wt=I.isVideoTexture!==!0,Dt=it.__version===void 0||rt===!0,H=ht.dataReady,Mt=D(I,kt);Rt(i.TEXTURE_CUBE_MAP,I);let Q;if(jt){Wt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ne,kt.width,kt.height);for(let et=0;et<6;et++){Q=wt[et].mipmaps;for(let ot=0;ot<Q.length;ot++){let xt=Q[ot];I.format!==qe?Xt!==null?Wt?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot,0,0,xt.width,xt.height,Xt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot,ne,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot,0,0,xt.width,xt.height,Xt,At,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot,ne,xt.width,xt.height,0,Xt,At,xt.data)}}}else{if(Q=I.mipmaps,Wt&&Dt){Q.length>0&&Mt++;let et=Bt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,ne,et.width,et.height)}for(let et=0;et<6;et++)if(mt){Wt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,wt[et].width,wt[et].height,Xt,At,wt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,wt[et].width,wt[et].height,0,Xt,At,wt[et].data);for(let ot=0;ot<Q.length;ot++){let qt=Q[ot].image[et].image;Wt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot+1,0,0,qt.width,qt.height,Xt,At,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot+1,ne,qt.width,qt.height,0,Xt,At,qt.data)}}else{Wt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Xt,At,wt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ne,Xt,At,wt[et]);for(let ot=0;ot<Q.length;ot++){let xt=Q[ot];Wt?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot+1,0,0,Xt,At,xt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ot+1,ne,Xt,At,xt.image[et])}}}d(I)&&u(i.TEXTURE_CUBE_MAP),it.__version=ht.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function pt(N,I,$,rt,ht,it){let Lt=r.convert($.format,$.colorSpace),bt=r.convert($.type),St=w($.internalFormat,Lt,bt,$.colorSpace),jt=n.get(I),mt=n.get($);if(mt.__renderTarget=I,!jt.__hasExternalTextures){let wt=Math.max(1,I.width>>it),kt=Math.max(1,I.height>>it);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,St,wt,kt,I.depth,0,Lt,bt,null):e.texImage2D(ht,it,St,wt,kt,0,Lt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),ee(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ht,mt.__webglTexture,0,ie(I)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ht,mt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(N,I,$){if(i.bindRenderbuffer(i.RENDERBUFFER,N),I.depthBuffer){let rt=I.depthTexture,ht=rt&&rt.isDepthTexture?rt.type:null,it=b(I.stencilBuffer,ht),Lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ie(I);ee(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,it,I.width,I.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,it,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,it,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,N)}else{let rt=I.textures;for(let ht=0;ht<rt.length;ht++){let it=rt[ht],Lt=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),St=w(it.internalFormat,Lt,bt,it.colorSpace),jt=ie(I);$&&ee(I)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt,St,I.width,I.height):ee(I)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt,St,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,St,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let rt=n.get(I.depthTexture);rt.__renderTarget=I,(!rt.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),W(I.depthTexture,0);let ht=rt.__webglTexture,it=ie(I);if(I.depthTexture.format===Ji)ee(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(I.depthTexture.format===rs)ee(I)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Gt(N){let I=n.get(N),$=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let rt=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),rt){let ht=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,rt.removeEventListener("dispose",ht)};rt.addEventListener("dispose",ht),I.__depthDisposeCallback=ht}I.__boundDepthTexture=rt}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Ft(I.__webglFramebuffer,N)}else if($){I.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[rt]),I.__webglDepthbuffer[rt]===void 0)I.__webglDepthbuffer[rt]=i.createRenderbuffer(),ut(I.__webglDepthbuffer[rt],N,!1);else{let ht=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=I.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),ut(I.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ht)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(N,I,$){let rt=n.get(N);I!==void 0&&pt(rt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Gt(N)}function fe(N){let I=N.texture,$=n.get(N),rt=n.get(I);N.addEventListener("dispose",L);let ht=N.textures,it=N.isWebGLCubeRenderTarget===!0,Lt=ht.length>1;if(Lt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=I.version,o.memory.textures++),it){$.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer[bt]=[];for(let St=0;St<I.mipmaps.length;St++)$.__webglFramebuffer[bt][St]=i.createFramebuffer()}else $.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){$.__webglFramebuffer=[];for(let bt=0;bt<I.mipmaps.length;bt++)$.__webglFramebuffer[bt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let bt=0,St=ht.length;bt<St;bt++){let jt=n.get(ht[bt]);jt.__webglTexture===void 0&&(jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&ee(N)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let bt=0;bt<ht.length;bt++){let St=ht[bt];$.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[bt]);let jt=r.convert(St.format,St.colorSpace),mt=r.convert(St.type),wt=w(St.internalFormat,jt,mt,St.colorSpace,N.isXRRenderTarget===!0),kt=ie(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,wt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,$.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ut($.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,I);for(let bt=0;bt<6;bt++)if(I.mipmaps&&I.mipmaps.length>0)for(let St=0;St<I.mipmaps.length;St++)pt($.__webglFramebuffer[bt][St],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,St);else pt($.__webglFramebuffer[bt],N,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);d(I)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let bt=0,St=ht.length;bt<St;bt++){let jt=ht[bt],mt=n.get(jt);e.bindTexture(i.TEXTURE_2D,mt.__webglTexture),Rt(i.TEXTURE_2D,jt),pt($.__webglFramebuffer,N,jt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),d(jt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(bt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,rt.__webglTexture),Rt(bt,I),I.mipmaps&&I.mipmaps.length>0)for(let St=0;St<I.mipmaps.length;St++)pt($.__webglFramebuffer[St],N,I,i.COLOR_ATTACHMENT0,bt,St);else pt($.__webglFramebuffer,N,I,i.COLOR_ATTACHMENT0,bt,0);d(I)&&u(bt),e.unbindTexture()}N.depthBuffer&&Gt(N)}function te(N){let I=N.textures;for(let $=0,rt=I.length;$<rt;$++){let ht=I[$];if(d(ht)){let it=M(N),Lt=n.get(ht).__webglTexture;e.bindTexture(it,Lt),u(it),e.unbindTexture()}}}let ve=[],G=[];function Ze(N){if(N.samples>0){if(ee(N)===!1){let I=N.textures,$=N.width,rt=N.height,ht=i.COLOR_BUFFER_BIT,it=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(N),bt=I.length>1;if(bt)for(let St=0;St<I.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let St=0;St<I.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);let jt=n.get(I[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,ht,i.NEAREST),l===!0&&(ve.length=0,G.length=0,ve.push(i.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ve.push(it),G.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let St=0;St<I.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[St]);let jt=n.get(I[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function ie(N){return Math.min(s.maxSamples,N.samples)}function ee(N){let I=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function zt(N){let I=o.render.frame;h.get(N)!==I&&(h.set(N,I),N.update())}function ue(N,I){let $=N.colorSpace,rt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==ni&&$!==Jn&&(oe.getTransfer($)===pe?(rt!==qe||ht!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),I}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=F,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Zt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ee}function bm(i,t){function e(n,s=Jn){let r,o=oe.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===so)return i.RGB;if(n===qe)return i.RGBA;if(n===ah)return i.LUMINANCE;if(n===lh)return i.LUMINANCE_ALPHA;if(n===Ji)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===hh)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Tr||n===Ar||n===Er||n===Cr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===ba||n===Sa||n===wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ta||n===Aa||n===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ta||n===Aa)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===Ra||n===Ia||n===Pa||n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===za||n===Ba||n===ka||n===Va)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Ha||n===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===Wa||n===Xa||n===qa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var al=class extends ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ln=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sm={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,n),u=this._getHandJoint(c,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),_=.02,x=.005;c.inputState.pinching&&p>_+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=_-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},wm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Te({vertexShader:wm,fragmentShader:Tm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cl=class extends jn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,_=null,x=null,g=new ll,d=e.getContextAttributes(),u=null,M=null,w=[],b=[],D=new Pt,P=null,L=new ke;L.viewport=new me;let E=new ke;E.viewport=new me;let S=[L,E],y=new al,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let lt=w[K];return lt===void 0&&(lt=new Is,w[K]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(K){let lt=w[K];return lt===void 0&&(lt=new Is,w[K]=lt),lt.getGripSpace()},this.getHand=function(K){let lt=w[K];return lt===void 0&&(lt=new Is,w[K]=lt),lt.getHandSpace()};function B(K){let lt=b.indexOf(K.inputSource);if(lt===-1)return;let pt=w[lt];pt!==void 0&&(pt.update(K.inputSource,K.frame,c||o),pt.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let K=0;K<w.length;K++){let lt=b[K];lt!==null&&(b[K]=null,w[K].disconnect(lt))}C=null,F=null,g.reset(),t.setRenderTarget(u),_=null,p=null,f=null,s=null,M=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),d.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let lt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),M=new vn(_.framebufferWidth,_.framebufferHeight,{format:qe,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let lt=null,pt=null,ut=null;d.depth&&(ut=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=d.stencil?rs:Ji,pt=d.stencil?ss:Si);let Ft={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),p=f.createProjectionLayer(Ft),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new vn(p.textureWidth,p.textureHeight,{format:qe,type:kn,depthTexture:new Vr(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(K){for(let lt=0;lt<K.removed.length;lt++){let pt=K.removed[lt],ut=b.indexOf(pt);ut>=0&&(b[ut]=null,w[ut].disconnect(pt))}for(let lt=0;lt<K.added.length;lt++){let pt=K.added[lt],ut=b.indexOf(pt);if(ut===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=b.length){b.push(pt),ut=Gt;break}else if(b[Gt]===null){b[Gt]=pt,ut=Gt;break}if(ut===-1)break}let Ft=w[ut];Ft&&Ft.connect(pt)}}let V=new X,q=new X;function k(K,lt,pt){V.setFromMatrixPosition(lt.matrixWorld),q.setFromMatrixPosition(pt.matrixWorld);let ut=V.distanceTo(q),Ft=lt.projectionMatrix.elements,Gt=pt.projectionMatrix.elements,Zt=Ft[14]/(Ft[10]-1),fe=Ft[14]/(Ft[10]+1),te=(Ft[9]+1)/Ft[5],ve=(Ft[9]-1)/Ft[5],G=(Ft[8]-1)/Ft[0],Ze=(Gt[8]+1)/Gt[0],ie=Zt*G,ee=Zt*Ze,zt=ut/(-G+Ze),ue=zt*-G;if(lt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ue),K.translateZ(zt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{let Bt=Zt+zt,N=fe+zt,I=ie-ue,$=ee+(ut-ue),rt=te*fe/N*Bt,ht=ve*fe/N*Bt;K.projectionMatrix.makePerspective(I,$,rt,ht,Bt,N),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function tt(K,lt){lt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(lt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let lt=K.near,pt=K.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),y.near=E.near=L.near=lt,y.far=E.far=L.far=pt,(C!==y.near||F!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,F=y.far),L.layers.mask=K.layers.mask|2,E.layers.mask=K.layers.mask|4,y.layers.mask=L.layers.mask|E.layers.mask;let ut=K.parent,Ft=y.cameras;tt(y,ut);for(let Gt=0;Gt<Ft.length;Gt++)tt(Ft[Gt],ut);Ft.length===2?k(y,L,E):y.projectionMatrix.copy(L.projectionMatrix),nt(K,y,ut)};function nt(K,lt,pt){pt===null?K.matrix.copy(lt.matrixWorld):(K.matrix.copy(pt.matrixWorld),K.matrix.invert(),K.matrix.multiply(lt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(lt.projectionMatrix),K.projectionMatrixInverse.copy(lt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Za*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let st=null;function Rt(K,lt){if(h=lt.getViewerPose(c||o),x=lt,h!==null){let pt=h.views;_!==null&&(t.setRenderTargetFramebuffer(M,_.framebuffer),t.setRenderTarget(M));let ut=!1;pt.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Gt=0;Gt<pt.length;Gt++){let Zt=pt[Gt],fe=null;if(_!==null)fe=_.getViewport(Zt);else{let ve=f.getViewSubImage(p,Zt);fe=ve.viewport,Gt===0&&(t.setRenderTargetTextures(M,ve.colorTexture,p.ignoreDepthValues?void 0:ve.depthStencilTexture),t.setRenderTarget(M))}let te=S[Gt];te===void 0&&(te=new ke,te.layers.enable(Gt),te.viewport=new me,S[Gt]=te),te.matrix.fromArray(Zt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Zt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(fe.x,fe.y,fe.width,fe.height),Gt===0&&(y.matrix.copy(te.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(te)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let Gt=f.getDepthInformation(pt[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(t,Gt,s.renderState)}}for(let pt=0;pt<w.length;pt++){let ut=b[pt],Ft=w[pt];ut!==null&&Ft!==void 0&&Ft.update(ut,lt,c||o)}st&&st(K,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),x=null}let Ht=new _h;Ht.setAnimationLoop(Rt),this.setAnimationLoop=function(K){st=K},this.dispose=function(){}}},_i=new Vn,Am=new _e;function Em(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,gh(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,M,w,b){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),h(d,u)):u.isMeshStandardMaterial?(r(d,u),p(d,u),u.isMeshPhysicalMaterial&&_(d,u,b)):u.isMeshMatcapMaterial?(r(d,u),x(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,M,w):u.isSpriteMaterial?c(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===He&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===He&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let M=t.get(u),w=M.envMap,b=M.envMapRotation;w&&(d.envMap.value=w,_i.copy(b),_i.x*=-1,_i.y*=-1,_i.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),d.envMapRotation.value.setFromMatrix4(Am.makeRotationFromEuler(_i)),d.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,M,w){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*M,d.scale.value=w*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function c(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function p(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function _(d,u,M){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===He&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function x(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){let M=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,w){let b=w.program;n.uniformBlockBinding(M,b)}function c(M,w){let b=s[M.id];b===void 0&&(x(M),b=h(M),s[M.id]=b,M.addEventListener("dispose",d));let D=w.program;n.updateUBOMapping(M,D);let P=t.render.frame;r[M.id]!==P&&(p(M),r[M.id]=P)}function h(M){let w=f();M.__bindingPointIndex=w;let b=i.createBuffer(),D=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,b),b}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){let w=s[M.id],b=M.uniforms,D=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let P=0,L=b.length;P<L;P++){let E=Array.isArray(b[P])?b[P]:[b[P]];for(let S=0,y=E.length;S<y;S++){let C=E[S];if(_(C,P,S,D)===!0){let F=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],O=0;for(let W=0;W<B.length;W++){let V=B[W],q=g(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,F+O,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,O),O+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(M,w,b,D){let P=M.value,L=w+"_"+b;if(D[L]===void 0)return typeof P=="number"||typeof P=="boolean"?D[L]=P:D[L]=P.clone(),!0;{let E=D[L];if(typeof P=="number"||typeof P=="boolean"){if(E!==P)return D[L]=P,!0}else if(E.equals(P)===!1)return E.copy(P),!0}return!1}function x(M){let w=M.uniforms,b=0,D=16;for(let L=0,E=w.length;L<E;L++){let S=Array.isArray(w[L])?w[L]:[w[L]];for(let y=0,C=S.length;y<C;y++){let F=S[y],B=Array.isArray(F.value)?F.value:[F.value];for(let O=0,W=B.length;O<W;O++){let V=B[O],q=g(V),k=b%D,tt=k%q.boundary,nt=k+tt;b+=tt,nt!==0&&D-nt<q.storage&&(b+=D-nt),F.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=q.storage}}}let P=b%D;return P>0&&(b+=D-P),M.__size=b,M.__cache={},this}function g(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function d(M){let w=M.target;w.removeEventListener("dispose",d);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var Hr=class{constructor(t={}){let{canvas:e=Pu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let x=new Uint32Array(4),g=new Int32Array(4),d=null,u=null,M=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=En,this.toneMappingExposure=1;let b=this,D=!1,P=0,L=0,E=null,S=-1,y=null,C=new me,F=new me,B=null,O=new Ot(0),W=0,V=e.width,q=e.height,k=1,tt=null,nt=null,st=new me(0,0,V,q),Rt=new me(0,0,V,q),Ht=!1,K=new Br,lt=!1,pt=!1,ut=new _e,Ft=new _e,Gt=new X,Zt=new me,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ve(){return E===null?k:1}let G=n;function Ze(m,v){return e.getContext(m,v)}try{let m={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",ot,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let v="webgl2";if(G=Ze(v,m),G===null)throw Ze(v)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(m){throw console.error("THREE.WebGLRenderer: "+m.message),m}let ie,ee,zt,ue,Bt,N,I,$,rt,ht,it,Lt,bt,St,jt,mt,wt,kt,Xt,At,ne,Wt,Dt,H;function Mt(){ie=new Wp(G),ie.init(),Wt=new bm(G,ie),ee=new zp(G,ie,t,Wt),zt=new vm(G,ie),ee.reverseDepthBuffer&&p&&zt.buffers.depth.setReversed(!0),ue=new Yp(G),Bt=new om,N=new Mm(G,ie,zt,Bt,ee,Wt,ue),I=new kp(b),$=new Gp(b),rt=new ju(G),Dt=new Fp(G,rt),ht=new Xp(G,rt,ue,Dt),it=new $p(G,ht,rt,ue),Xt=new Zp(G,ee,N),mt=new Bp(Bt),Lt=new rm(b,I,$,ie,ee,Dt,mt),bt=new Em(b,Bt),St=new lm,jt=new pm(ie),kt=new Np(b,I,$,zt,it,_,l),wt=new _m(b,it,ee),H=new Cm(G,ue,ee,zt),At=new Op(G,ie,ue),ne=new qp(G,ie,ue),ue.programs=Lt.programs,b.capabilities=ee,b.extensions=ie,b.properties=Bt,b.renderLists=St,b.shadowMap=wt,b.state=zt,b.info=ue}Mt();let Q=new cl(b,G);this.xr=Q,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let m=ie.get("WEBGL_lose_context");m&&m.loseContext()},this.forceContextRestore=function(){let m=ie.get("WEBGL_lose_context");m&&m.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(m){m!==void 0&&(k=m,this.setSize(V,q,!1))},this.getSize=function(m){return m.set(V,q)},this.setSize=function(m,v,A=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=m,q=v,e.width=Math.floor(m*k),e.height=Math.floor(v*k),A===!0&&(e.style.width=m+"px",e.style.height=v+"px"),this.setViewport(0,0,m,v)},this.getDrawingBufferSize=function(m){return m.set(V*k,q*k).floor()},this.setDrawingBufferSize=function(m,v,A){V=m,q=v,k=A,e.width=Math.floor(m*A),e.height=Math.floor(v*A),this.setViewport(0,0,m,v)},this.getCurrentViewport=function(m){return m.copy(C)},this.getViewport=function(m){return m.copy(st)},this.setViewport=function(m,v,A,U){m.isVector4?st.set(m.x,m.y,m.z,m.w):st.set(m,v,A,U),zt.viewport(C.copy(st).multiplyScalar(k).round())},this.getScissor=function(m){return m.copy(Rt)},this.setScissor=function(m,v,A,U){m.isVector4?Rt.set(m.x,m.y,m.z,m.w):Rt.set(m,v,A,U),zt.scissor(F.copy(Rt).multiplyScalar(k).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(m){zt.setScissorTest(Ht=m)},this.setOpaqueSort=function(m){tt=m},this.setTransparentSort=function(m){nt=m},this.getClearColor=function(m){return m.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(m=!0,v=!0,A=!0){let U=0;if(m){let T=!1;if(E!==null){let z=E.texture.format;T=z===Ul||z===Dl||z===Ll}if(T){let z=E.texture.type,Z=z===kn||z===Si||z===Ds||z===ss||z===Il||z===Pl,Y=kt.getClearColor(),j=kt.getClearAlpha(),at=Y.r,gt=Y.g,J=Y.b;Z?(x[0]=at,x[1]=gt,x[2]=J,x[3]=j,G.clearBufferuiv(G.COLOR,0,x)):(g[0]=at,g[1]=gt,g[2]=J,g[3]=j,G.clearBufferiv(G.COLOR,0,g))}else U|=G.COLOR_BUFFER_BIT}v&&(U|=G.DEPTH_BUFFER_BIT),A&&(U|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",ot,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),jt.dispose(),Bt.dispose(),I.dispose(),$.dispose(),it.dispose(),Dt.dispose(),H.dispose(),Lt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Qs),Q.removeEventListener("sessionend",ys),We.stop()};function et(m){m.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ot(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let m=ue.autoReset,v=wt.enabled,A=wt.autoUpdate,U=wt.needsUpdate,T=wt.type;Mt(),ue.autoReset=m,wt.enabled=v,wt.autoUpdate=A,wt.needsUpdate=U,wt.type=T}function xt(m){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",m.statusMessage)}function qt(m){let v=m.target;v.removeEventListener("dispose",qt),he(v)}function he(m){de(m),Bt.remove(m)}function de(m){let v=Bt.get(m).programs;v!==void 0&&(v.forEach(function(A){Lt.releaseProgram(A)}),m.isShaderMaterial&&Lt.releaseShaderCache(m))}this.renderBufferDirect=function(m,v,A,U,T,z){v===null&&(v=fe);let Z=T.isMesh&&T.matrixWorld.determinant()<0,Y=Io(m,v,A,U,T);zt.setMaterial(U,Z);let j=A.index,at=1;if(U.wireframe===!0){if(j=ht.getWireframeAttribute(A),j===void 0)return;at=2}let gt=A.drawRange,J=A.attributes.position,ct=gt.start*at,dt=(gt.start+gt.count)*at;z!==null&&(ct=Math.max(ct,z.start*at),dt=Math.min(dt,(z.start+z.count)*at)),j!==null?(ct=Math.max(ct,0),dt=Math.min(dt,j.count)):J!=null&&(ct=Math.max(ct,0),dt=Math.min(dt,J.count));let Et=dt-ct;if(Et<0||Et===1/0)return;Dt.setup(T,U,Y,A,j);let Nt,ft=At;if(j!==null&&(Nt=rt.get(j),ft=ne,ft.setIndex(Nt)),T.isMesh)U.wireframe===!0?(zt.setLineWidth(U.wireframeLinewidth*ve()),ft.setMode(G.LINES)):ft.setMode(G.TRIANGLES);else if(T.isLine){let vt=U.linewidth;vt===void 0&&(vt=1),zt.setLineWidth(vt*ve()),T.isLineSegments?ft.setMode(G.LINES):T.isLineLoop?ft.setMode(G.LINE_LOOP):ft.setMode(G.LINE_STRIP)}else T.isPoints?ft.setMode(G.POINTS):T.isSprite&&ft.setMode(G.TRIANGLES);if(T.isBatchedMesh)if(T._multiDrawInstances!==null)ft.renderMultiDrawInstances(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount,T._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))ft.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let vt=T._multiDrawStarts,$t=T._multiDrawCounts,_t=T._multiDrawCount,Ct=j?rt.get(j).bytesPerElement:1,se=Bt.get(U).currentProgram.getUniforms();for(let It=0;It<_t;It++)se.setValue(G,"_gl_DrawID",It),ft.render(vt[It]/Ct,$t[It])}else if(T.isInstancedMesh)ft.renderInstances(ct,Et,T.count);else if(A.isInstancedBufferGeometry){let vt=A._maxInstanceCount!==void 0?A._maxInstanceCount:1/0,$t=Math.min(A.instanceCount,vt);ft.renderInstances(ct,Et,$t)}else ft.render(ct,Et)};function ae(m,v,A){m.transparent===!0&&m.side===tn&&m.forceSinglePass===!1?(m.side=He,m.needsUpdate=!0,Di(m,v,A),m.side=Qn,m.needsUpdate=!0,Di(m,v,A),m.side=tn):Di(m,v,A)}this.compile=function(m,v,A=null){A===null&&(A=m),u=jt.get(A),u.init(v),w.push(u),A.traverseVisible(function(T){T.isLight&&T.layers.test(v.layers)&&(u.pushLight(T),T.castShadow&&u.pushShadow(T))}),m!==A&&m.traverseVisible(function(T){T.isLight&&T.layers.test(v.layers)&&(u.pushLight(T),T.castShadow&&u.pushShadow(T))}),u.setupLights();let U=new Set;return m.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let z=T.material;if(z)if(Array.isArray(z))for(let Z=0;Z<z.length;Z++){let Y=z[Z];ae(Y,A,T),U.add(Y)}else ae(z,A,T),U.add(z)}),w.pop(),u=null,U},this.compileAsync=function(m,v,A=null){let U=this.compile(m,v,A);return new Promise(T=>{function z(){if(U.forEach(function(Z){Bt.get(Z).currentProgram.isReady()&&U.delete(Z)}),U.size===0){T(m);return}setTimeout(z,10)}ie.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let Ke=null;function mn(m){Ke&&Ke(m)}function Qs(){We.stop()}function ys(){We.start()}let We=new _h;We.setAnimationLoop(mn),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(m){Ke=m,Q.setAnimationLoop(m),m===null?We.stop():We.start()},Q.addEventListener("sessionstart",Qs),Q.addEventListener("sessionend",ys),this.render=function(m,v){if(v!==void 0&&v.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(m.matrixWorldAutoUpdate===!0&&m.updateMatrixWorld(),v.parent===null&&v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(v),v=Q.getCamera()),m.isScene===!0&&m.onBeforeRender(b,m,v,E),u=jt.get(m,w.length),u.init(v),w.push(u),Ft.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),K.setFromProjectionMatrix(Ft),pt=this.localClippingEnabled,lt=mt.init(this.clippingPlanes,pt),d=St.get(m,M.length),d.init(),M.push(d),Q.enabled===!0&&Q.isPresenting===!0){let z=b.xr.getDepthSensingMesh();z!==null&&Tn(z,v,-1/0,b.sortObjects)}Tn(m,v,0,b.sortObjects),d.finish(),b.sortObjects===!0&&d.sort(tt,nt),te=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,te&&kt.addToRenderList(d,m),this.info.render.frame++,lt===!0&&mt.beginShadows();let A=u.state.shadowsArray;wt.render(A,m,v),lt===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let U=d.opaque,T=d.transmissive;if(u.setupLights(),v.isArrayCamera){let z=v.cameras;if(T.length>0)for(let Z=0,Y=z.length;Z<Y;Z++){let j=z[Z];js(U,T,m,j)}te&&kt.render(m);for(let Z=0,Y=z.length;Z<Y;Z++){let j=z[Z];Ms(d,m,j,j.viewport)}}else T.length>0&&js(U,T,m,v),te&&kt.render(m),Ms(d,m,v);E!==null&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),m.isScene===!0&&m.onAfterRender(b,m,v),Dt.resetDefaultState(),S=-1,y=null,w.pop(),w.length>0?(u=w[w.length-1],lt===!0&&mt.setGlobalState(b.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function Tn(m,v,A,U){if(m.visible===!1)return;if(m.layers.test(v.layers)){if(m.isGroup)A=m.renderOrder;else if(m.isLOD)m.autoUpdate===!0&&m.update(v);else if(m.isLight)u.pushLight(m),m.castShadow&&u.pushShadow(m);else if(m.isSprite){if(!m.frustumCulled||K.intersectsSprite(m)){U&&Zt.setFromMatrixPosition(m.matrixWorld).applyMatrix4(Ft);let Z=it.update(m),Y=m.material;Y.visible&&d.push(m,Z,Y,A,Zt.z,null)}}else if((m.isMesh||m.isLine||m.isPoints)&&(!m.frustumCulled||K.intersectsObject(m))){let Z=it.update(m),Y=m.material;if(U&&(m.boundingSphere!==void 0?(m.boundingSphere===null&&m.computeBoundingSphere(),Zt.copy(m.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),Zt.copy(Z.boundingSphere.center)),Zt.applyMatrix4(m.matrixWorld).applyMatrix4(Ft)),Array.isArray(Y)){let j=Z.groups;for(let at=0,gt=j.length;at<gt;at++){let J=j[at],ct=Y[J.materialIndex];ct&&ct.visible&&d.push(m,Z,ct,A,Zt.z,J)}}else Y.visible&&d.push(m,Z,Y,A,Zt.z,null)}}let z=m.children;for(let Z=0,Y=z.length;Z<Y;Z++)Tn(z[Z],v,A,U)}function Ms(m,v,A,U){let T=m.opaque,z=m.transmissive,Z=m.transparent;u.setupLightsView(A),lt===!0&&mt.setGlobalState(b.clippingPlanes,A),U&&zt.viewport(C.copy(U)),T.length>0&&hi(T,v,A),z.length>0&&hi(z,v,A),Z.length>0&&hi(Z,v,A),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function js(m,v,A,U){if((A.isScene===!0?A.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[U.id]===void 0&&(u.state.transmissionRenderTarget[U.id]=new vn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?ei:kn,minFilter:an,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let z=u.state.transmissionRenderTarget[U.id],Z=U.viewport||C;z.setSize(Z.z,Z.w);let Y=b.getRenderTarget();b.setRenderTarget(z),b.getClearColor(O),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),te&&kt.render(A);let j=b.toneMapping;b.toneMapping=En;let at=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),u.setupLightsView(U),lt===!0&&mt.setGlobalState(b.clippingPlanes,U),hi(m,A,U),N.updateMultisampleRenderTarget(z),N.updateRenderTargetMipmap(z),ie.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let J=0,ct=v.length;J<ct;J++){let dt=v[J],Et=dt.object,Nt=dt.geometry,ft=dt.material,vt=dt.group;if(ft.side===tn&&Et.layers.test(U.layers)){let $t=ft.side;ft.side=He,ft.needsUpdate=!0,tr(Et,A,U,Nt,ft,vt),ft.side=$t,ft.needsUpdate=!0,gt=!0}}gt===!0&&(N.updateMultisampleRenderTarget(z),N.updateRenderTargetMipmap(z))}b.setRenderTarget(Y),b.setClearColor(O,W),at!==void 0&&(U.viewport=at),b.toneMapping=j}function hi(m,v,A){let U=v.isScene===!0?v.overrideMaterial:null;for(let T=0,z=m.length;T<z;T++){let Z=m[T],Y=Z.object,j=Z.geometry,at=U===null?Z.material:U,gt=Z.group;Y.layers.test(A.layers)&&tr(Y,v,A,j,at,gt)}}function tr(m,v,A,U,T,z){m.onBeforeRender(b,v,A,U,T,z),m.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,m.matrixWorld),m.normalMatrix.getNormalMatrix(m.modelViewMatrix),T.onBeforeRender(b,v,A,U,m,z),T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=He,T.needsUpdate=!0,b.renderBufferDirect(A,v,U,T,m,z),T.side=Qn,T.needsUpdate=!0,b.renderBufferDirect(A,v,U,T,m,z),T.side=tn):b.renderBufferDirect(A,v,U,T,m,z),m.onAfterRender(b,v,A,U,T,z)}function Di(m,v,A){v.isScene!==!0&&(v=fe);let U=Bt.get(m),T=u.state.lights,z=u.state.shadowsArray,Z=T.state.version,Y=Lt.getParameters(m,T.state,z,v,A),j=Lt.getProgramCacheKey(Y),at=U.programs;U.environment=m.isMeshStandardMaterial?v.environment:null,U.fog=v.fog,U.envMap=(m.isMeshStandardMaterial?$:I).get(m.envMap||U.environment),U.envMapRotation=U.environment!==null&&m.envMap===null?v.environmentRotation:m.envMapRotation,at===void 0&&(m.addEventListener("dispose",qt),at=new Map,U.programs=at);let gt=at.get(j);if(gt!==void 0){if(U.currentProgram===gt&&U.lightsStateVersion===Z)return bs(m,Y),gt}else Y.uniforms=Lt.getUniforms(m),m.onBeforeCompile(Y,b),gt=Lt.acquireProgram(Y,j),at.set(j,gt),U.uniforms=Y.uniforms;let J=U.uniforms;return(!m.isShaderMaterial&&!m.isRawShaderMaterial||m.clipping===!0)&&(J.clippingPlanes=mt.uniform),bs(m,Y),U.needsLights=R(m),U.lightsStateVersion=Z,U.needsLights&&(J.ambientLightColor.value=T.state.ambient,J.lightProbe.value=T.state.probe,J.directionalLights.value=T.state.directional,J.directionalLightShadows.value=T.state.directionalShadow,J.spotLights.value=T.state.spot,J.spotLightShadows.value=T.state.spotShadow,J.rectAreaLights.value=T.state.rectArea,J.ltc_1.value=T.state.rectAreaLTC1,J.ltc_2.value=T.state.rectAreaLTC2,J.pointLights.value=T.state.point,J.pointLightShadows.value=T.state.pointShadow,J.hemisphereLights.value=T.state.hemi,J.directionalShadowMap.value=T.state.directionalShadowMap,J.directionalShadowMatrix.value=T.state.directionalShadowMatrix,J.spotShadowMap.value=T.state.spotShadowMap,J.spotLightMatrix.value=T.state.spotLightMatrix,J.spotLightMap.value=T.state.spotLightMap,J.pointShadowMap.value=T.state.pointShadowMap,J.pointShadowMatrix.value=T.state.pointShadowMatrix),U.currentProgram=gt,U.uniformsList=null,gt}function er(m){if(m.uniformsList===null){let v=m.currentProgram.getUniforms();m.uniformsList=Qi.seqWithValue(v.seq,m.uniforms)}return m.uniformsList}function bs(m,v){let A=Bt.get(m);A.outputColorSpace=v.outputColorSpace,A.batching=v.batching,A.batchingColor=v.batchingColor,A.instancing=v.instancing,A.instancingColor=v.instancingColor,A.instancingMorph=v.instancingMorph,A.skinning=v.skinning,A.morphTargets=v.morphTargets,A.morphNormals=v.morphNormals,A.morphColors=v.morphColors,A.morphTargetsCount=v.morphTargetsCount,A.numClippingPlanes=v.numClippingPlanes,A.numIntersection=v.numClipIntersection,A.vertexAlphas=v.vertexAlphas,A.vertexTangents=v.vertexTangents,A.toneMapping=v.toneMapping}function Io(m,v,A,U,T){v.isScene!==!0&&(v=fe),N.resetTextureUnits();let z=v.fog,Z=U.isMeshStandardMaterial?v.environment:null,Y=E===null?b.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ni,j=(U.isMeshStandardMaterial?$:I).get(U.envMap||Z),at=U.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,gt=!!A.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),J=!!A.morphAttributes.position,ct=!!A.morphAttributes.normal,dt=!!A.morphAttributes.color,Et=En;U.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Et=b.toneMapping);let Nt=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ft=Nt!==void 0?Nt.length:0,vt=Bt.get(U),$t=u.state.lights;if(lt===!0&&(pt===!0||m!==y)){let ye=m===y&&U.id===S;mt.setState(U,m,ye)}let _t=!1;U.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==$t.state.version||vt.outputColorSpace!==Y||T.isBatchedMesh&&vt.batching===!1||!T.isBatchedMesh&&vt.batching===!0||T.isBatchedMesh&&vt.batchingColor===!0&&T.colorTexture===null||T.isBatchedMesh&&vt.batchingColor===!1&&T.colorTexture!==null||T.isInstancedMesh&&vt.instancing===!1||!T.isInstancedMesh&&vt.instancing===!0||T.isSkinnedMesh&&vt.skinning===!1||!T.isSkinnedMesh&&vt.skinning===!0||T.isInstancedMesh&&vt.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&vt.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&vt.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&vt.instancingMorph===!1&&T.morphTexture!==null||vt.envMap!==j||U.fog===!0&&vt.fog!==z||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==mt.numPlanes||vt.numIntersection!==mt.numIntersection)||vt.vertexAlphas!==at||vt.vertexTangents!==gt||vt.morphTargets!==J||vt.morphNormals!==ct||vt.morphColors!==dt||vt.toneMapping!==Et||vt.morphTargetsCount!==ft)&&(_t=!0):(_t=!0,vt.__version=U.version);let Ct=vt.currentProgram;_t===!0&&(Ct=Di(U,v,T));let se=!1,It=!1,Vt=!1,Ut=Ct.getUniforms(),le=vt.uniforms;if(zt.useProgram(Ct.program)&&(se=!0,It=!0,Vt=!0),U.id!==S&&(S=U.id,It=!0),se||y!==m){zt.buffers.depth.getReversed()?(ut.copy(m.projectionMatrix),Du(ut),Uu(ut),Ut.setValue(G,"projectionMatrix",ut)):Ut.setValue(G,"projectionMatrix",m.projectionMatrix),Ut.setValue(G,"viewMatrix",m.matrixWorldInverse);let Ce=Ut.map.cameraPosition;Ce!==void 0&&Ce.setValue(G,Gt.setFromMatrixPosition(m.matrixWorld)),ee.logarithmicDepthBuffer&&Ut.setValue(G,"logDepthBufFC",2/(Math.log(m.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&Ut.setValue(G,"isOrthographic",m.isOrthographicCamera===!0),y!==m&&(y=m,It=!0,Vt=!0)}if(T.isSkinnedMesh){Ut.setOptional(G,T,"bindMatrix"),Ut.setOptional(G,T,"bindMatrixInverse");let ye=T.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),Ut.setValue(G,"boneTexture",ye.boneTexture,N))}T.isBatchedMesh&&(Ut.setOptional(G,T,"batchingTexture"),Ut.setValue(G,"batchingTexture",T._matricesTexture,N),Ut.setOptional(G,T,"batchingIdTexture"),Ut.setValue(G,"batchingIdTexture",T._indirectTexture,N),Ut.setOptional(G,T,"batchingColorTexture"),T._colorsTexture!==null&&Ut.setValue(G,"batchingColorTexture",T._colorsTexture,N));let be=A.morphAttributes;if((be.position!==void 0||be.normal!==void 0||be.color!==void 0)&&Xt.update(T,A,Ct),(It||vt.receiveShadow!==T.receiveShadow)&&(vt.receiveShadow=T.receiveShadow,Ut.setValue(G,"receiveShadow",T.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(le.envMap.value=j,le.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&v.environment!==null&&(le.envMapIntensity.value=v.environmentIntensity),It&&(Ut.setValue(G,"toneMappingExposure",b.toneMappingExposure),vt.needsLights&&Kl(le,Vt),z&&U.fog===!0&&bt.refreshFogUniforms(le,z),bt.refreshMaterialUniforms(le,U,k,q,u.state.transmissionRenderTarget[m.id]),Qi.upload(G,er(vt),le,N)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Qi.upload(G,er(vt),le,N),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&Ut.setValue(G,"center",T.center),Ut.setValue(G,"modelViewMatrix",T.modelViewMatrix),Ut.setValue(G,"normalMatrix",T.normalMatrix),Ut.setValue(G,"modelMatrix",T.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let ye=U.uniformsGroups;for(let Ce=0,Oe=ye.length;Ce<Oe;Ce++){let ui=ye[Ce];H.update(ui,Ct),H.bind(ui,Ct)}}return Ct}function Kl(m,v){m.ambientLightColor.needsUpdate=v,m.lightProbe.needsUpdate=v,m.directionalLights.needsUpdate=v,m.directionalLightShadows.needsUpdate=v,m.pointLights.needsUpdate=v,m.pointLightShadows.needsUpdate=v,m.spotLights.needsUpdate=v,m.spotLightShadows.needsUpdate=v,m.rectAreaLights.needsUpdate=v,m.hemisphereLights.needsUpdate=v}function R(m){return m.isMeshLambertMaterial||m.isMeshToonMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isShadowMaterial||m.isShaderMaterial&&m.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(m,v,A){Bt.get(m.texture).__webglTexture=v,Bt.get(m.depthTexture).__webglTexture=A;let U=Bt.get(m);U.__hasExternalTextures=!0,U.__autoAllocateDepthBuffer=A===void 0,U.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),U.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(m,v){let A=Bt.get(m);A.__webglFramebuffer=v,A.__useDefaultFramebuffer=v===void 0},this.setRenderTarget=function(m,v=0,A=0){E=m,P=v,L=A;let U=!0,T=null,z=!1,Z=!1;if(m){let j=Bt.get(m);if(j.__useDefaultFramebuffer!==void 0)zt.bindFramebuffer(G.FRAMEBUFFER,null),U=!1;else if(j.__webglFramebuffer===void 0)N.setupRenderTarget(m);else if(j.__hasExternalTextures)N.rebindTextures(m,Bt.get(m.texture).__webglTexture,Bt.get(m.depthTexture).__webglTexture);else if(m.depthBuffer){let J=m.depthTexture;if(j.__boundDepthTexture!==J){if(J!==null&&Bt.has(J)&&(m.width!==J.image.width||m.height!==J.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(m)}}let at=m.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Z=!0);let gt=Bt.get(m).__webglFramebuffer;m.isWebGLCubeRenderTarget?(Array.isArray(gt[v])?T=gt[v][A]:T=gt[v],z=!0):m.samples>0&&N.useMultisampledRTT(m)===!1?T=Bt.get(m).__webglMultisampledFramebuffer:Array.isArray(gt)?T=gt[A]:T=gt,C.copy(m.viewport),F.copy(m.scissor),B=m.scissorTest}else C.copy(st).multiplyScalar(k).floor(),F.copy(Rt).multiplyScalar(k).floor(),B=Ht;if(zt.bindFramebuffer(G.FRAMEBUFFER,T)&&U&&zt.drawBuffers(m,T),zt.viewport(C),zt.scissor(F),zt.setScissorTest(B),z){let j=Bt.get(m.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+v,j.__webglTexture,A)}else if(Z){let j=Bt.get(m.texture),at=v||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,j.__webglTexture,A||0,at)}S=-1},this.readRenderTargetPixels=function(m,v,A,U,T,z,Z){if(!(m&&m.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Y=Bt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Z!==void 0&&(Y=Y[Z]),Y){zt.bindFramebuffer(G.FRAMEBUFFER,Y);try{let j=m.texture,at=j.format,gt=j.type;if(!ee.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}v>=0&&v<=m.width-U&&A>=0&&A<=m.height-T&&G.readPixels(v,A,U,T,Wt.convert(at),Wt.convert(gt),z)}finally{let j=E!==null?Bt.get(E).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(m,v,A,U,T,z,Z){if(!(m&&m.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Y=Bt.get(m).__webglFramebuffer;if(m.isWebGLCubeRenderTarget&&Z!==void 0&&(Y=Y[Z]),Y){let j=m.texture,at=j.format,gt=j.type;if(!ee.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(v>=0&&v<=m.width-U&&A>=0&&A<=m.height-T){zt.bindFramebuffer(G.FRAMEBUFFER,Y);let J=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,J),G.bufferData(G.PIXEL_PACK_BUFFER,z.byteLength,G.STREAM_READ),G.readPixels(v,A,U,T,Wt.convert(at),Wt.convert(gt),0);let ct=E!==null?Bt.get(E).__webglFramebuffer:null;zt.bindFramebuffer(G.FRAMEBUFFER,ct);let dt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Lu(G,dt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,J),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,z),G.deleteBuffer(J),G.deleteSync(dt),z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(m,v=null,A=0){m.isTexture!==!0&&(Cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),v=arguments[0]||null,m=arguments[1]);let U=Math.pow(2,-A),T=Math.floor(m.image.width*U),z=Math.floor(m.image.height*U),Z=v!==null?v.x:0,Y=v!==null?v.y:0;N.setTexture2D(m,0),G.copyTexSubImage2D(G.TEXTURE_2D,A,0,0,Z,Y,T,z),zt.unbindTexture()},this.copyTextureToTexture=function(m,v,A=null,U=null,T=0){m.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture function signature has changed."),U=arguments[0]||null,m=arguments[1],v=arguments[2],T=arguments[3]||0,A=null);let z,Z,Y,j,at,gt,J,ct,dt,Et=m.isCompressedTexture?m.mipmaps[T]:m.image;A!==null?(z=A.max.x-A.min.x,Z=A.max.y-A.min.y,Y=A.isBox3?A.max.z-A.min.z:1,j=A.min.x,at=A.min.y,gt=A.isBox3?A.min.z:0):(z=Et.width,Z=Et.height,Y=Et.depth||1,j=0,at=0,gt=0),U!==null?(J=U.x,ct=U.y,dt=U.z):(J=0,ct=0,dt=0);let Nt=Wt.convert(v.format),ft=Wt.convert(v.type),vt;v.isData3DTexture?(N.setTexture3D(v,0),vt=G.TEXTURE_3D):v.isDataArrayTexture||v.isCompressedArrayTexture?(N.setTexture2DArray(v,0),vt=G.TEXTURE_2D_ARRAY):(N.setTexture2D(v,0),vt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,v.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,v.unpackAlignment);let $t=G.getParameter(G.UNPACK_ROW_LENGTH),_t=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Ct=G.getParameter(G.UNPACK_SKIP_PIXELS),se=G.getParameter(G.UNPACK_SKIP_ROWS),It=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,j),G.pixelStorei(G.UNPACK_SKIP_ROWS,at),G.pixelStorei(G.UNPACK_SKIP_IMAGES,gt);let Vt=m.isDataArrayTexture||m.isData3DTexture,Ut=v.isDataArrayTexture||v.isData3DTexture;if(m.isRenderTargetTexture||m.isDepthTexture){let le=Bt.get(m),be=Bt.get(v),ye=Bt.get(le.__renderTarget),Ce=Bt.get(be.__renderTarget);zt.bindFramebuffer(G.READ_FRAMEBUFFER,ye.__webglFramebuffer),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Oe=0;Oe<Y;Oe++)Vt&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(m).__webglTexture,T,gt+Oe),m.isDepthTexture?(Ut&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Bt.get(v).__webglTexture,T,dt+Oe),G.blitFramebuffer(j,at,z,Z,J,ct,z,Z,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ut?G.copyTexSubImage3D(vt,T,J,ct,dt+Oe,j,at,z,Z):G.copyTexSubImage2D(vt,T,J,ct,dt+Oe,j,at,z,Z);zt.bindFramebuffer(G.READ_FRAMEBUFFER,null),zt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ut?m.isDataTexture||m.isData3DTexture?G.texSubImage3D(vt,T,J,ct,dt,z,Z,Y,Nt,ft,Et.data):v.isCompressedArrayTexture?G.compressedTexSubImage3D(vt,T,J,ct,dt,z,Z,Y,Nt,Et.data):G.texSubImage3D(vt,T,J,ct,dt,z,Z,Y,Nt,ft,Et):m.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,T,J,ct,z,Z,Nt,ft,Et.data):m.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,T,J,ct,Et.width,Et.height,Nt,Et.data):G.texSubImage2D(G.TEXTURE_2D,T,J,ct,z,Z,Nt,ft,Et);G.pixelStorei(G.UNPACK_ROW_LENGTH,$t),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_t),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ct),G.pixelStorei(G.UNPACK_SKIP_ROWS,se),G.pixelStorei(G.UNPACK_SKIP_IMAGES,It),T===0&&v.generateMipmaps&&G.generateMipmap(vt),zt.unbindTexture()},this.copyTextureToTexture3D=function(m,v,A=null,U=null,T=0){return m.isTexture!==!0&&(Cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),A=arguments[0]||null,U=arguments[1]||null,m=arguments[2],v=arguments[3],T=arguments[4]||0),Cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(m,v,A,U,T)},this.initRenderTarget=function(m){Bt.get(m).__webglFramebuffer===void 0&&N.setupRenderTarget(m)},this.initTexture=function(m){m.isCubeTexture?N.setTextureCube(m,0):m.isData3DTexture?N.setTexture3D(m,0):m.isDataArrayTexture||m.isCompressedArrayTexture?N.setTexture2DArray(m,0):N.setTexture2D(m,0),zt.unbindTexture()},this.resetState=function(){P=0,L=0,E=null,zt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ti=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Gr=class extends Je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=en,h=en,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class extends Ie{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var hs=class extends Je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,_=(o-h)/p;return(s+_)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Pt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,l=new _e;for(let _=0;_<=t;_++){let x=_/t;s[_]=this.getTangentAt(x,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let _=1;_<=t;_++){if(r[_]=r[_-1].clone(),o[_]=o[_-1].clone(),a.crossVectors(s[_-1],s[_]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ue(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(l.makeRotationAxis(a,x))}o[_].crossVectors(s[_],r[_])}if(e===!0){let _=Math.acos(Ue(r[0].dot(r[t]),-1,1));_/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(_=-_);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],_*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},zs=class extends un{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,_=c-this.aY;l=p*h-_*f+this.aX,c=p*f+_*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,_=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,_*=h,s(o,a,p,_)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Sr=new X,aa=new Fl,la=new Fl,ca=new Fl,ul=class extends un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Sr.subVectors(s[0],s[1]).add(s[0]),c=Sr);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sr),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),_),g=Math.pow(f.distanceToSquared(p),_),d=Math.pow(p.distanceToSquared(h),_);g<1e-4&&(g=1),x<1e-4&&(x=g),d<1e-4&&(d=g),aa.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,x,g,d),la.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,x,g,d),ca.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,x,g,d)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),la.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),ca.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return n.set(aa.calc(l),la.calc(l),ca.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qc(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Rm(i,t){let e=1-i;return e*e*t}function Im(i,t){return 2*(1-i)*i*t}function Pm(i,t){return i*i*t}function Ps(i,t,e,n){return Rm(i,t)+Im(i,e)+Pm(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Dm(i,t){let e=1-i;return 3*e*e*i*t}function Um(i,t){return 3*(1-i)*i*i*t}function Nm(i,t){return i*i*i*t}function Ls(i,t,e,n,s){return Lm(i,t)+Dm(i,e)+Um(i,n)+Nm(i,s)}var Wr=class extends un{constructor(t=new Pt,e=new Pt,n=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends un{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ls(t,s.x,r.x,o.x,a.x),Ls(t,s.y,r.y,o.y,a.y),Ls(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends un{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends un{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends un{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends un{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ps(t,s.x,r.x,o.x),Ps(t,s.y,r.y,o.y),Ps(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Qc(a,l.x,c.x,h.x,f.x),Qc(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ul,CubicBezierCurve:Wr,CubicBezierCurve3:fl,EllipseCurve:zs,LineCurve:Xr,LineCurve3:dl,QuadraticBezierCurve:qr,QuadraticBezierCurve3:pl,SplineCurve:Yr}),ml=class extends un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new jc[s.type]().fromJSON(s))}return this}},gl=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new Pt(t,e),new Pt(n,s),new Pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},_l=class i extends we{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,p=new Pt,_=new X,x=new X,g=new X,d=0,u=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:d=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,_.x=u*1,_.y=-d,_.z=u*0,g.copy(_),_.normalize(),l.push(_.x,_.y,_.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:d=t[M+1].x-t[M].x,u=t[M+1].y-t[M].y,_.x=u*1,_.y=-d,_.z=u*0,x.copy(_),_.x+=g.x,_.y+=g.y,_.z+=g.z,_.normalize(),l.push(_.x,_.y,_.z),g.copy(x)}for(let M=0;M<=e;M++){let w=n+M*h*s,b=Math.sin(w),D=Math.cos(w);for(let P=0;P<=t.length-1;P++){f.x=t[P].x*b,f.y=t[P].y,f.z=t[P].x*D,o.push(f.x,f.y,f.z),p.x=M/e,p.y=P/(t.length-1),a.push(p.x,p.y);let L=l[3*P+0]*b,E=l[3*P+1],S=l[3*P+0]*D;c.push(L,E,S)}}for(let M=0;M<e;M++)for(let w=0;w<t.length-1;w++){let b=w+M*t.length,D=b,P=b+t.length,L=b+t.length+1,E=b+1;r.push(D,P,E),r.push(L,E,P)}this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("uv",new re(a,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Zr=class i extends _l{constructor(t=1,e=1,n=4,s=8){let r=new gl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},$r=class i extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new Pt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let _=n+f/e*s;c.x=t*Math.cos(_),c.y=t*Math.sin(_),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Jr=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,_=new X,x=new Pt;for(let g=0;g<=s;g++){for(let d=0;d<=n;d++){let u=r+d/n*o;_.x=f*Math.cos(u),_.y=f*Math.sin(u),l.push(_.x,_.y,_.z),c.push(0,0,1),x.x=(_.x/e+1)/2,x.y=(_.y/e+1)/2,h.push(x.x,x.y)}f+=p}for(let g=0;g<s;g++){let d=g*(n+1);for(let u=0;u<n;u++){let M=u+d,w=M,b=M+n+1,D=M+n+2,P=M+1;a.push(w,b,P),a.push(b,D,P)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Kr=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,p=new X,_=[],x=[],g=[],d=[];for(let u=0;u<=n;u++){let M=[],w=u/n,b=0;u===0&&o===0?b=.5/e:u===n&&l===Math.PI&&(b=-.5/e);for(let D=0;D<=e;D++){let P=D/e;f.x=-t*Math.cos(s+P*r)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(s+P*r)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),g.push(p.x,p.y,p.z),d.push(P+b,1-w),M.push(c++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let w=h[u][M+1],b=h[u][M],D=h[u+1][M],P=h[u+1][M+1];(u!==0||o>0)&&_.push(w,b,P),(u!==n-1||l<Math.PI)&&_.push(b,D,P)}this.setIndex(_),this.setAttribute("position",new re(x,3)),this.setAttribute("normal",new re(g,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qr=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new X,f=new X,p=new X;for(let _=0;_<=n;_++)for(let x=0;x<=s;x++){let g=x/s*r,d=_/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(g),f.y=(t+e*Math.cos(d))*Math.sin(g),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(x/s),c.push(_/n)}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let g=(s+1)*_+x-1,d=(s+1)*(_-1)+x-1,u=(s+1)*(_-1)+x,M=(s+1)*_+x;o.push(g,d,M),o.push(d,u,M)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};function wr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ic:r=t,a=2*e-n;break;case sc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:o=t,l=2*n-e;break;case sc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,_=this._weightNext,x=(n-e)/(s-e),g=x*x,d=g*x,u=-p*d+2*p*g-p*x,M=(1+p)*d+(-1.5-2*p)*g+(-.5+p)*x+1,w=(-1-_)*d+(1.5+_)*g+.5*x,b=_*d-_*g;for(let D=0;D!==a;++D)r[D]=u*o[h+D]+M*o[c+D]+w*o[l+D]+b*o[f+D];return r}},vl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},yl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=wr(e,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:wr(t.times,Array),values:wr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case Ya:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Fm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,p=f-n,_=f+n;for(let x=0;x!==n;++x){let g=e[f+x];if(g!==e[p+x]||g!==e[_+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let _=0;_!==n;++_)e[p+_]=e[f+_]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=Ya;var Ai=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ir;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Mn{};Ml.prototype.ValueTypeName="color";var bl=class extends Mn{};bl.prototype.ValueTypeName="number";var Sl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends Mn{InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Mn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=Ir;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Mn{};wl.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let _=c[f],x=c[f+1];if(_.global&&(_.lastIndex=0),_.test(h))return x}return null}}},Om=new Tl,Al=class{constructor(t){this.manager=t!==void 0?t:Om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Al.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ol="\\[\\]\\.:\\/",zm=new RegExp("["+Ol+"]","g"),zl="[^"+Ol+"]",Bm="[^"+Ol.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",zl),Vm=/(WCOD+)?/.source.replace("WCOD",Bm),Hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),Wm=new RegExp("^"+km+Vm+Hm+Gm+"$"),Xm=["material","materials","bones","map"],El=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=El;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var og=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);var lo=[{id:"city",name:"Neon-City",sub:"Nacht, Wolkenkratzer, Tunnel",theme:"city",hw:8,laps:3,P:[[0,0],[0,130],[0,260],[40,340],[130,372],[230,350],[290,280],[300,190],[360,120],[370,30],[320,-50],[225,-70],[170,-15],[160,90],[105,130],[62,60],[68,-40],[70,-140],[30,-200],[-10,-150]],tunnel:[.16,.27]},{id:"port",name:"Hafen-Sprint",sub:"Container, Kr\xE4ne, nasse Kais",theme:"port",hw:8.5,laps:3,P:[[0,0],[0,160],[0,320],[-40,400],[-120,420],[-180,370],[-185,290],[-240,230],[-330,220],[-390,160],[-380,70],[-300,20],[-215,30],[-150,75],[-90,50],[-80,-30],[-85,-110],[-45,-165],[-5,-120]]},{id:"coast",name:"K\xFCstenstra\xDFe",sub:"Sonnenuntergang, Palmen, Meer",theme:"coast",hw:8.5,laps:3,P:[[0,0],[0,150],[15,300],[80,400],[190,430],[290,380],[320,280],[390,200],[480,150],[500,50],[430,-30],[330,-40],[250,20],[180,30],[140,-50],[130,-150],[60,-200],[10,-130]]}],kl=[{id:"dcity",name:"Viertelmeile Nacht",sub:"Lichtb\xF6gen und volle Trib\xFCnen",theme:"city",hw:7,drag:1},{id:"dcoast",name:"Viertelmeile Abendrot",sub:"Gerade am Meer",theme:"coast",hw:7,drag:1}],nn=402,Bl=2,ao=class{constructor(t){this.d=t,this.hw=t.hw;let e=[];if(this.closed=!t.drag,t.drag)for(let o=-80;o<=nn+520;o+=Bl)e.push([0,o]);else{let o=t.P,a=o.length,l=[];for(let _=0;_<a;_++){let[x,g,d,u]=[o[(_+a-1)%a],o[_],o[(_+1)%a],o[(_+2)%a]],M=(P,L)=>Math.hypot(P[0]-L[0],P[1]-L[1])**.5,w=M(x,g),b=w+M(g,d),D=b+M(d,u);for(let P=0;P<40;P++){let L=w+(b-w)*P/40,E=(O,W,V,q)=>[0,1].map(k=>(O[k]*(q-L)+W[k]*(L-V))/(q-V)),S=E(x,g,0,w),y=E(g,d,w,b),C=E(d,u,b,D),F=E(S,y,0,b),B=E(y,C,w,D);l.push(E(F,B,w,b))}}let c=0,h=[0];for(let _=0;_<l.length;_++){let x=l[(_+1)%l.length];c+=Math.hypot(x[0]-l[_][0],x[1]-l[_][1]),h.push(c)}let f=Math.round(c/Bl),p=0;for(let _=0;_<f;_++){let x=_/f*c;for(;h[p+1]<x;)p++;let g=(x-h[p])/(h[p+1]-h[p]),d=l[p],u=l[(p+1)%l.length];e.push([d[0]+(u[0]-d[0])*g,d[1]+(u[1]-d[1])*g])}}let n=this.n=e.length;this.pts=e;let s=o=>e[this.closed?(o+n)%n:Math.max(0,Math.min(n-1,o))];this.tan=e.map((o,a)=>{let l=s(a-1),c=s(a+1),h=Math.hypot(c[0]-l[0],c[1]-l[1]);return[(c[0]-l[0])/h,(c[1]-l[1])/h]}),this.ds=t.drag?Bl:e.reduce((o,a,l)=>o+Math.hypot(s(l+1)[0]-a[0],s(l+1)[1]-a[1]),0)/n,this.len=n*this.ds,this.s0=t.drag?-80:0;let r=e.map((o,a)=>{let l=this.tan[this.closed?(a+n-1)%n:Math.max(0,a-1)],c=this.tan[this.closed?(a+1)%n:Math.min(n-1,a+1)];return(l[0]*c[1]-l[1]*c[0])/(2*this.ds)});this.k=r.map((o,a)=>{let l=0;for(let c=-4;c<=4;c++)l+=r[this.closed?(a+c+n)%n:Math.max(0,Math.min(n-1,a+c))];return l/9})}ix(t){return this.closed?(t%this.n+this.n)%this.n:Math.max(0,Math.min(this.n-1,t))}at(t,e=0){let n=(t-this.s0)/this.ds,s=Math.floor(n),r=n-s,o=this.pts[this.ix(s)],a=this.pts[this.ix(s+1)],l=this.tan[this.ix(s)],c=this.tan[this.ix(s+1)],h=l[0]+(c[0]-l[0])*r,f=l[1]+(c[1]-l[1])*r,p=Math.hypot(h,f);return h/=p,f/=p,{x:o[0]+(a[0]-o[0])*r-f*e,z:o[1]+(a[1]-o[1])*r+h*e,tx:h,tz:f,h:Math.atan2(h,f)}}curv(t){return this.k[this.ix(Math.round((t-this.s0)/this.ds))]}locate(t,e,n,s=8){let r=1e9,o=n;for(let f=-s;f<=s;f++){let p=this.ix(n+f),_=this.pts[p],x=(_[0]-t)**2+(_[1]-e)**2;x<r&&(r=x,o=p)}let a=this.pts[o],l=this.tan[o],c=t-a[0],h=e-a[1];return{i:o,s:this.s0+o*this.ds+c*l[0]+h*l[1],lat:-c*l[1]+h*l[0],tx:l[0],tz:l[1]}}dist(t,e){let n=1e9;for(let s=0;s<this.n;s+=2){let r=this.pts[s],o=(r[0]-t)**2+(r[1]-e)**2;o<n&&(n=o)}return Math.sqrt(n)}};var bn={fogC:{value:new Ot("#0a0c1c")},fogD:{value:.0022}},ii={rTex:{value:null},rMat:{value:new _e},rRect:{value:new me(0,0,1,1)},rOn:{value:1}},co={value:0},ho="uniform float fogD; varying float vF;",uo="vF = exp(-length(cameraPosition - w.xyz) * fogD);";function Vl(i){return new Te({uniforms:{env:i,map:{value:null},mat:{value:null},...bn,amb:{value:1},brake:{value:0},lights:{value:1},lamp:{value:new me(0,0,0,0)},lampC:{value:new Ot("#ffd9a0")},ax:{value:new X(0,0,1)},dim:{value:1}},vertexShader:`attribute vec3 color; attribute vec3 mat; varying vec3 vC, vM, vN, vP; varying vec2 vU; varying float vZ; ${ho}
      void main(){ vC = color; vM = mat; vU = uv; vZ = position.z; vec4 w = modelMatrix * vec4(position,1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; ${uo} gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform samplerCube env; uniform sampler2D map, mat; uniform vec3 fogC, lampC, ax; uniform vec4 lamp; uniform float amb, brake, lights, dim; varying vec3 vC, vM, vN, vP; varying vec2 vU; varying float vZ, vF;
      void main(){ vec3 c = vC, m = vM; if (vU.x > -.5) { c = texture2D(map, vU).rgb; m = texture2D(mat, vU).rgb; }
        vec3 N = normalize(vN), V = normalize(cameraPosition - vP), R = reflect(-V, N); float nv = max(dot(N, V), 0.), f = pow(1. - nv, 5.);
        vec3 irr = textureLod(env, N, 6.).rgb * amb + .01, rough = textureLod(env, R, 4.2).rgb * amb, sharp = textureLod(env, R, m.b > .5 ? .6 : 1.2).rgb * amb;
        irr = mix(vec3(dot(irr, vec3(.3, .5, .2))), irr, .3); rough = mix(vec3(dot(rough, vec3(.3, .5, .2))), rough, .4);
        float p = m.r * (1. - m.b), g = m.b;
        // Stra\xDFenlaternen ziehen als Lichtpunkte \xFCber den Lack
        float up = max(R.y, .02), sx = dot(R, ax), k = lamp.y / up; vec3 side = vec3(ax.z, 0., -ax.x); float al = sx * k + lamp.x, la = dot(R, side) * k; al = abs(fract(al / lamp.z + .5) - .5) * lamp.z; la = min(abs(la - lamp.w), abs(la + lamp.w)); float li = lamp.y > 0. && R.y > .02 ? exp(-(al * al * .35 + la * la * .22)) : 0.;
        vec3 col = c * irr * (1.1 - .5 * p) * (1. - g) + c * rough * p * .95 + sharp * (p * (.045 + .9 * f) + g * (.09 + .9 * f)) + rough * .05 * (1. - p);
        col += lampC * li * (p * (.35 * c + .16 + f) + g * (.3 + f)) * 3.;
        float rear = step(vZ, -.5); col = mix(col, c * mix(3.2 * lights, .9 + 4.5 * brake, rear), clamp(m.g, 0., 1.));
        gl_FragColor = vec4(mix(fogC, col * dim, vF), 1.); }`})}function bh(){return new Te({transparent:!0,depthWrite:!1,blending:eo,blendSrc:no,blendDst:ji,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{glow:{value:new Ot(0)},halfS:{value:new Pt(1,2.3)},lights:{value:1},brake:{value:0},...bn,sh:{value:.85}},vertexShader:`varying vec2 q; ${ho} void main(){ q = position.xz; vec4 w = modelMatrix * vec4(position,1.); ${uo} gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform vec3 glow; uniform vec2 half_; uniform float lights, brake, sh; varying vec2 q; varying float vF;
      void main(){ vec2 d = abs(q) - half_ + .25; float r = length(max(d, 0.)) + min(max(d.x, d.y), 0.); float s = sh * (1. - smoothstep(-.35, .45, r));
        vec3 c = glow * (exp(-max(r + .1, 0.) * 2.3) * .7) * (1. - smoothstep(1., 2.6, r));
        float z = q.y - half_.y; if (z > 0.) { float w = .5 + z * .16; float a = exp(-pow((q.x - .55) / w, 2.) * 1.6) + exp(-pow((q.x + .55) / w, 2.) * 1.6); c += vec3(1., .96, .86) * lights * a * smoothstep(0., 2.5, z) * exp(-z * .13) * .3 * (1. - smoothstep(14., 20., z)) * (1. - smoothstep(3., 4.4, abs(q.x))); }
        float b = -q.y - half_.y; if (b > 0.) c += vec3(1., .05, .03) * (.12 + brake * .5) * exp(-b * 1.1 - q.x * q.x * .8) * smoothstep(0., .9, b) * (1. - smoothstep(2., 3.8, b));
        gl_FragColor = vec4(c * vF, s * vF); }`.replaceAll("half_","halfS")})}function Hl(i){return new Te({uniforms:{map:{value:i},...bn,time:co},side:tn,vertexShader:`attribute vec3 color; attribute vec2 lay; varying vec3 vC, vT; varying float vG, vY; ${ho}
      void main(){ vC = color; vT = vec3(uv, lay.x); vG = lay.y; vec4 w = modelMatrix * vec4(position,1.); vY = w.y; ${uo} gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`precision highp sampler2DArray; uniform sampler2DArray map; uniform vec3 fogC; varying vec3 vC, vT; varying float vG, vF, vY;
      void main(){ vec4 t = texture(map, vT); vec3 c = t.rgb * vC; c = mix(c, t.rgb * vC * vG, t.a); gl_FragColor = vec4(mix(fogC, c, vF), 1.); }`})}function Vs(i){return new Te({uniforms:{nz:{value:i},...bn,...ii,hw:{value:8},lampS:{value:26},lampC:{value:new Ot("#ffb469")},base:{value:new Ot("#1b1d24")},wet:{value:1},sky:{value:new Ot("#141a33")},lanes:{value:3},line:{value:new Ot("#c9ccd6")},time:co,water:{value:0}},vertexShader:`attribute vec3 road; varying vec3 vR, vP; varying vec4 vQ; uniform mat4 rMat; ${ho} void main(){ vR = road; vec4 w = modelMatrix * vec4(position,1.); vP = w.xyz; vQ = rMat * w; ${uo} gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`uniform sampler2D nz, rTex; uniform vec3 fogC, lampC, base, sky, line; uniform vec4 rRect; uniform float hw, lampS, wet, rOn, lanes, time, water; varying vec3 vR, vP; varying vec4 vQ; varying float vF;
      void main(){ vec3 n = texture2D(nz, vP.xz * .31).rgb, b = texture2D(nz, vP.xz * .021).rgb; vec3 V = cameraPosition - vP; float d = length(V), nv = V.y / d;
        float isW = water * step(vR.z, .5); float road = vR.z; vec3 c = base * (.55 + .9 * n.r) * (.75 + .5 * b.g) * mix(.8, 1., road); float L = 0., w = fwidth(vR.x) * .7 + .015;
        if (road > .5) { float x = abs(vR.x); L = smoothstep(w, 0., abs(x - hw + .55) - .09); float lw = 2. * (hw - .55) / lanes, lx = abs(fract((vR.x + hw - .55) / lw + .5) - .5) * lw; if (x < hw - 1.2) L = max(L, smoothstep(w, 0., lx - .07) * step(fract(vR.y / 9.), .42)); L *= .55 + .5 * n.g; c = mix(c, line * .5, L * .85);
          float s = abs(fract(vR.y / lampS + .5) - .5) * lampS, e = hw + .6; vec3 pool = lampC * (exp(-s * s * .022 - (x - e) * (x - e) * .02) * 1.5 + .06); c *= 1. + 0. * d; c = c * (.6 + pool * 5.); }
        else c *= 1.25;
        float pud = smoothstep(.5, .68, b.b + (n.b - .5) * .12) * wet, W = mix(.32 * wet + .05, 1., max(pud, isW)); if (isW > .5) { c = vec3(.004, .012, .022); n = texture2D(nz, vP.xz * .05 + time * .012).rgb * .5 + texture2D(nz, vP.zx * .083 - time * .015).rgb * .5; }
        float fr = mix(.06, .85, pow(1. - nv, 3.)) * W; vec3 r = sky;
        if (rOn > .5) { vec2 u = vQ.xy / vQ.w * .5 + .5; float a = mix(.02, .003, pud) * (1. - L * .5) + isW * .03; vec2 o = (n.rg - .5) * a; vec2 q = u + o; vec2 s = vec2(0., mix(.022, .004, pud) / (1. + d * .03));
          #define G(p) texture2D(rTex, rRect.xy + clamp(p, .003, .997) * rRect.zw).rgb
          r = (G(q) * 2. + G(q + s) + G(q - s) + G(q + s * 2.2) ) * .2; }
        c = c * (1. - .5 * pud) + r * fr * 1.25; gl_FragColor = vec4(mix(fogC, c, vF), 1.); }`})}function Gl(){return new Te({side:He,depthWrite:!1,uniforms:{top:{value:new Ot},mid:{value:new Ot},hor:{value:new Ot},sun:{value:new X(0,.1,1)},sunC:{value:new Ot},sunR:{value:.03},stars:{value:1},nz:{value:null},cl:{value:.4}},vertexShader:"varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top, mid, hor, sun, sunC; uniform float sunR, stars, cl; uniform sampler2D nz; varying vec3 d;
      void main(){ vec3 v = normalize(d); float h = max(v.y, 0.); vec3 c = mix(mix(hor, mid, smoothstep(0., .16, h)), top, smoothstep(.1, .65, h)); float a = dot(v, sun), k = acos(clamp(a, -1., 1.));
        vec2 u = v.xz / (h + .18); float n = texture2D(nz, u * .06).b * .65 + texture2D(nz, u * .19).b * .35, m = smoothstep(.42, .75, n) * smoothstep(.02, .2, h) * cl;
        c += sunC * (smoothstep(sunR, sunR * .85, k) * 3. * (1. - m) + exp(-k * 7.) * .5 + exp(-k * 2.2) * .16); c = mix(c, hor * 1.1 + sunC * exp(-k * 3.) * .5, m * .7);
        vec3 g = floor(v * 190.); float s = fract(sin(dot(g, vec3(12.99, 78.23, 37.7))) * 43758.5); vec3 e = fract(v * 190.) - .5; c += stars * step(.9972, s) * smoothstep(.35, 0., length(e)) * smoothstep(.05, .3, h) * (1. - m) * 1.4;
        gl_FragColor = vec4(c, 1.); }`})}function Sh(){return new Te({transparent:!0,depthWrite:!1,blending:eo,blendSrc:no,blendDst:ji,uniforms:{...bn},vertexShader:"attribute vec4 iP; attribute vec4 iC; attribute vec2 iK; varying vec2 q; varying vec4 c; varying float k; uniform float fogD; void main(){ q = position.xy; c = iC; k = iK.y; vec4 v = viewMatrix * vec4(iP.xyz, 1.); float D = -v.z; float a = iK.x; vec2 p = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xy; v.xy += p * iP.w; v.z += min(.35, D * .1); c.rgb *= exp(-D * fogD) * smoothstep(.3, 2., D); c.a *= smoothstep(.6, 3., D); gl_Position = projectionMatrix * v; }",fragmentShader:"varying vec2 q; varying vec4 c; varying float k; void main(){ float r = length(q); if (r > 1.) discard; float g = k < .5 ? pow(1. - r, 3.) + .25 * pow(1. - r, 12.) * 4. : k < 1.5 ? (1. - r * r) * (1. - r * r) * (.75 + .25 * sin(q.x * 5. + c.a * 20.) * cos(q.y * 6.)) : pow(1. - r, 1.4); gl_FragColor = vec4(c.rgb * g, k < 1.5 && k > .5 ? c.a * g : 0.); }"})}var wh="varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 0., 1.); }",Th=`uniform sampler2D a, b; uniform vec2 px; uniform vec4 rect, fx; uniform float bloom, sharp, asp, fade; varying vec2 u;
  vec3 tm(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
  void main(){ vec2 q = (u - rect.xy) / rect.zw - .5 - fx.xy; vec2 s = q * vec2(asp, 1.); float r = dot(s, s) * 4. / (1. + asp * asp); vec3 c = texture2D(a, u).rgb;
    if (fx.z > .01) { vec2 d = q * rect.zw * fx.z * .07 * smoothstep(.03, .6, r); vec2 lo = rect.xy + px, hi = rect.xy + rect.zw - px; c = c * .3 + .7 * .25 * (texture2D(a, clamp(u - d * .5, lo, hi)).rgb + texture2D(a, clamp(u - d, lo, hi)).rgb + texture2D(a, clamp(u - d * 1.5, lo, hi)).rgb + texture2D(a, clamp(u - d * 2., lo, hi)).rgb); }
    else if (sharp > 0.) { vec3 n = texture2D(a, u + vec2(px.x, 0.)).rgb + texture2D(a, u - vec2(px.x, 0.)).rgb + texture2D(a, u + vec2(0., px.y)).rgb + texture2D(a, u - vec2(0., px.y)).rgb; c = max(vec3(0.), mix(c, clamp(c + (c - n * .25) * sharp, c * .6, c * 1.5 + .02), 1.)); }
    c += texture2D(b, u).rgb * bloom; c += vec3(.05, .22, .6) * fx.w * smoothstep(.25, 1.1, r) * .5; c *= 1. - .42 * smoothstep(.25, 1.25, r); c = tm(c * 1.08); float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, 1.12) * fade;
    gl_FragColor = vec4(pow(max(c, 0.), vec3(1. / 2.2)), 1.); }`;var ql=i=>()=>(i=i*16807%2147483647)/2147483647,Pe=(i,t,e)=>i+(t-i)*e,Me=i=>{let t=new Ot(i);return[t.r,t.g,t.b]},qm={city:{fog:"#141232",d:.0028,top:"#03040d",mid:"#0d0f2e",hor:"#4a1f5e",sun:[.4,.42,1],sunC:"#cdd8ff",sunR:.035,stars:1,cl:.5,lamp:"#ffb469",wet:1,base:"#1d1f27",rail:["#00e5ff","#ff2bd6"],amb:1.25,key:"#8ea2ff"},port:{fog:"#0c2030",d:.0024,top:"#02060d",mid:"#08202f",hor:"#1f5a66",sun:[-.8,.3,.6],sunC:"#ffe2b8",sunR:.045,stars:1,cl:.75,lamp:"#9fd8ff",wet:1,base:"#1c2127",rail:["#ffa31a","#ffa31a"],amb:1.25,key:"#7fc4d8"},coast:{fog:"#8f4f68",d:.0015,top:"#1b2050",mid:"#8a3a72",hor:"#ff8a4a",sun:[-.75,.13,.75],sunC:"#ffb060",sunR:.06,stars:.25,cl:.9,lamp:"#ffc890",wet:.4,base:"#3a3340",rail:["#ffffff","#ff5a3a"],amb:1.1,key:"#ffb080"}},Tt={plain:0,winA:1,winB:2,winC:3,shop:4,conc:5,cont:6,crowd:7,sign:8,sign2:9,leaf:10,chev:11,glass:12,crane:13,rock:14,tunnel:15},Wl=["TURBO","KINO","PIZZA","HOTEL","REIFEN","NITRO","JAZZ","24 H","RAMEN","ARCADE","TUNING","MOTEL","DINER","KARAOKE","TANKE","CLUB"],ds=["#ff2bd6","#00e5ff","#ffe14a","#ff5a2a","#39ff6a","#8a5bff","#ff3050","#ffffff"];function Ym(){let e=new Uint8Array(16777216),n=document.createElement("canvas"),s=document.createElement("canvas");n.width=n.height=s.width=s.height=512;let r=n.getContext("2d",{willReadFrequently:!0}),o=s.getContext("2d",{willReadFrequently:!0}),a=ql(4711),l=(g,d)=>{r.globalAlpha=1,r.fillStyle="#808080",r.fillRect(0,0,512,512),o.fillStyle="#000",o.fillRect(0,0,512,512),d();let u=r.getImageData(0,0,512,512).data,M=o.getImageData(0,0,512,512).data,w=g*512*512*4;for(let b=0;b<512;b++)for(let D=0;D<512;D++){let P=(b*512+D)*4,L=w+((511-b)*512+D)*4;e[L]=u[P],e[L+1]=u[P+1],e[L+2]=u[P+2],e[L+3]=M[P]}},c=(g,d,u,M,w,b="#000")=>{r.fillStyle=w,r.fillRect(g,d,u,M),o.fillStyle=b,o.fillRect(g,d,u,M)},h=(g,d)=>{for(let u=0;u<g;u++)r.fillStyle=`rgba(${a()>.5?"255,255,255":"0,0,0"},${d*a()})`,r.fillRect(a()*512,a()*512,1+a()*5,1+a()*5)};l(Tt.plain,()=>c(0,0,512,512,"#fff"));let f=["#ffd9a0","#ffe9c8","#ffc070","#cfe6ff","#fff3dc","#a8d4ff"],p=(g,d,u,M,w,b,D)=>l(g,()=>{c(0,0,512,512,D),h(1500,.08);let P=512/d,L=512/u;for(let E=0;E<u;E++){let S=a()<.12;for(let y=0;y<d;y++){let C=y*P+P*(1-M)/2,F=E*L+L*(1-w)/2,B=S||a()<b;if(c(C-2,F-2,P*M+4,L*w+4,"#0c0d12"),B){let O=f[Math.floor(a()*6)],W=r.createLinearGradient(0,F,0,F+L*w);W.addColorStop(0,O),W.addColorStop(1,"#7a5a3a"),c(C,F,P*M,L*w,W,`rgb(${Math.floor(90+a()*165)},0,0)`),a()<.5&&c(C,F+L*w*(.5+a()*.3),P*M*(.3+a()*.4),L*w*.3,"#1c1512","#100"),a()<.4&&(r.fillStyle="rgba(0,0,0,.35)",r.fillRect(C,F,P*M,L*w*.35))}else{let O=r.createLinearGradient(C,F,C+P*M,F+L*w);O.addColorStop(0,"#1b2438"),O.addColorStop(1,"#0a0e18"),c(C,F,P*M,L*w,O)}}}});p(Tt.winA,8,8,.62,.6,.38,"#5a5560"),p(Tt.winB,6,8,.9,.55,.45,"#4b5464"),p(Tt.winC,10,8,.45,.72,.3,"#6a5348"),l(Tt.glass,()=>{c(0,0,512,512,"#0f1a30");for(let g=0;g<8;g++)for(let d=0;d<8;d++){let u=a()<.35;c(d*64+2,g*64+3,60,58,u?["#6f9ed0","#a8c4dc","#d8b888"][Math.floor(a()*3)]:`rgb(${20+a()*20},${34+a()*26},${62+a()*40})`,u?`rgb(${40+a()*130|0},0,0)`:"#000")}}),l(Tt.shop,()=>{c(0,0,512,512,"#15151b");for(let g=0;g<4;g++){let d=g*128,u=ds[Math.floor(a()*7)],M=r.createLinearGradient(0,180,0,480);M.addColorStop(0,"#fff2d8"),M.addColorStop(1,["#c98a50","#6fa0c8","#c86f9a","#8ac070"][g]),c(d+6,150,116,330,M,"#a00");for(let b=0;b<7;b++)c(d+10+a()*96,330+a()*90,8+a()*16,60+a()*60,"#241a18","#200");c(d+62,150,4,330,"#101014"),c(d+4,20,120,100,"#0c0c12"),r.font="900 34px Arial",r.textAlign="center",r.textBaseline="middle",r.fillStyle=u,o.fillStyle="#fff",o.font=r.font,o.textAlign="center",o.textBaseline="middle";let w=Wl[(g*5+2)%16];r.fillText(w,d+64,72,108),o.fillText(w,d+64,72,108),c(d+4,122,120,7,u,"#fff")}}),l(Tt.conc,()=>{c(0,0,512,512,"#8a8a90"),h(6e3,.12);for(let g=0;g<4;g++)c(g*128,0,3,512,"#4a4a50")}),l(Tt.cont,()=>{c(0,0,512,512,"#d0d0d0");for(let g=0;g<32;g++)c(g*16,0,6,512,"#8c8c8c"),c(g*16+6,0,2,512,"#fff");c(0,0,512,14,"#777"),c(0,498,512,14,"#666"),h(2500,.12)}),l(Tt.crowd,()=>{c(0,0,512,512,"#0d0e16");for(let g=0;g<8;g++)for(let d=0;d<18;d++){let u=d*28.4+a()*10+7,M=g*64+20+a()*8;r.fillStyle=["#d0405a","#4070d8","#e0b040","#50b070","#c8c8d8","#8a50c8","#303848"][Math.floor(a()*7)],r.fillRect(u-9,M+9,18,34),a()<.35&&(r.fillRect(u-12,M-14,5,28),r.fillRect(u+7,M-14,5,28)),r.fillStyle=["#e8b48c","#b07850","#f0c8a0","#7a5034"][Math.floor(a()*4)],r.beginPath(),r.arc(u,M,8,0,7),r.fill(),a()<.12&&c(u+6,M-16,7,9,"#ffffff","#fff")}});let _=(g,d)=>l(g,()=>{c(0,0,512,512,"#07070c");for(let u=0;u<8;u++){let M=u*64,w=ds[(u*3+d)%8];r.strokeStyle=w,o.strokeStyle="#fff";for(let b of[r,o])b.lineWidth=4,b.strokeRect(8,M+7,496,50),b.font="900 italic 46px Arial",b.textAlign="center",b.textBaseline="middle";r.fillStyle=ds[(u*5+d+2)%8],o.fillStyle="#fff",r.fillText(Wl[u+d*8],256,M+34,440),o.fillText(Wl[u+d*8],256,M+34,440)}});_(Tt.sign,0),_(Tt.sign2,1),l(Tt.leaf,()=>{c(0,0,512,512,"#4a7a35");for(let g=0;g<64;g++)c(g*8,0,3,512,g%2?"#2a5020":"#76a848")}),l(Tt.chev,()=>{c(0,0,512,512,"#101018");for(let g=0;g<2;g++)for(let d of[r,o]){d.fillStyle=d===r?"#ffffff":"#fff";let u=g*256+40;d.beginPath(),d.moveTo(u,60),d.lineTo(u+80,60),d.lineTo(u+180,256),d.lineTo(u+80,452),d.lineTo(u,452),d.lineTo(u+100,256),d.fill()}}),l(Tt.crane,()=>{c(0,0,512,512,"#1a1206"),r.strokeStyle="#ffffff",r.lineWidth=26;for(let g=0;g<2;g++)r.beginPath(),r.moveTo(0,g*256),r.lineTo(512,g*256+256),r.moveTo(512,g*256),r.lineTo(0,g*256+256),r.stroke();c(0,0,40,512,"#fff"),c(472,0,40,512,"#fff")}),l(Tt.rock,()=>{c(0,0,512,512,"#a08070"),h(9e3,.22)}),l(Tt.tunnel,()=>{c(0,0,512,512,"#9a9488");for(let g=0;g<16;g++)for(let d=0;d<16;d++)c(d*32+1,g*32+1,30,30,["#b8b0a0","#aea696","#c2baa8","#b2aa9a"][Math.floor(a()*4)])});let x=new os(e,512,512,16);return x.format=qe,x.colorSpace=De,x.wrapS=x.wrapT=is,x.minFilter=an,x.magFilter=Ve,x.generateMipmaps=!0,x.anisotropy=4,x.needsUpdate=!0,x}function Zm(){let t=new Uint8Array(262144),e=ql(99),n=h=>{let f=Array.from({length:h*h},e);return(p,_)=>{let x=p/256*h,g=_/256*h,d=Math.floor(x),u=Math.floor(g),M=P=>P*P*(3-2*P),w=M(x-d),b=M(g-u),D=(P,L)=>f[L%h*h+P%h];return Pe(Pe(D(d,u),D(d+1,u),w),Pe(D(d,u+1),D(d+1,u+1),w),b)}},s=n(128),r=n(32),o=n(5),a=n(11),l=n(24);for(let h=0;h<256;h++)for(let f=0;f<256;f++){let p=(h*256+f)*4;t[p]=255*(s(f,h)*.6+e()*.4),t[p+1]=255*r(f,h),t[p+2]=255*(o(f,h)*.55+a(f,h)*.3+l(f,h)*.15),t[p+3]=255}let c=new Gr(t,256,256);return c.wrapS=c.wrapT=is,c.minFilter=an,c.magFilter=Ve,c.generateMipmaps=!0,c.anisotropy=8,c.needsUpdate=!0,c}var Xl=class{constructor(){this.B=new Map}b(t,e){let n=Math.floor(t/130)+","+Math.floor(e/130),s=this.B.get(n);return s||this.B.set(n,s={p:[],u:[],c:[],l:[],i:[]}),s}quad(t,e,n,s,r=1,o=s){let a=this.b(t[0][0],t[0][2]),l=a.p.length/3;t.forEach((c,h)=>{a.p.push(...c),a.u.push(...e[h]),a.c.push(...h<2?s:o),a.l.push(n,r)}),a.i.push(l,l+1,l+2,l,l+2,l+3)}box(t,e,n,s,r,o,a,l,c,h=1,f=1,p=1,_=!0,x=.55){let[g,d]=s,u=-d,M=g,w=[[-r,-a],[r,-a],[r,a],[-r,a]].map(([D,P])=>[t+g*D+u*P,n+d*D+M*P]),b=[1,.72,.85,.6];for(let D=0;D<4;D++){let P=w[D],L=w[(D+1)%4],E=(D%2?2*a:2*r)*h,S=c.map(y=>y*b[D]);this.quad([[P[0],e,P[1]],[L[0],e,L[1]],[L[0],e+o,L[1]],[P[0],e+o,P[1]]],[[E,0],[0,0],[0,o*f],[E,o*f]],l,S,p,S.map(y=>y*x))}_&&this.quad(w.map(D=>[D[0],e+o,D[1]]),[[0,0],[1,0],[1,1],[0,1]],Tt.conc,c.map(D=>D*.5))}add(t,e){for(let n of this.B.values()){let s=new we,r=(a,l,c)=>s.setAttribute(a,new re(l,c));r("position",n.p,3),r("uv",n.u,2),r("color",n.c,3),r("lay",n.l,2),s.setIndex(n.i),s.computeBoundingSphere();let o=new ce(s,e);o.matrixAutoUpdate=!1,t.add(o)}}},Hs=null,fo=()=>Hs||={arr:Ym(),nz:Zm()};function Ah(){Hs&&(Hs.arr.dispose(),Hs.nz.dispose(),Hs=null)}var po=class{constructor(t){let e=fo(),n=this.th=qm[t.d.theme],s=this.s=new Ti,r=ql(t.d.id.length*977+13),o=new Xl;this.tr=t,this.halo=[],this.city=Hl(e.arr),this.bake=o,this.road=Vs(e.nz);let a=this.road.uniforms;a.hw.value=t.hw,a.lampC.value.set(n.lamp),a.wet.value=n.wet,a.base.value.set(n.base),a.sky.value.set(n.hor),a.lanes.value=t.d.drag?2:3,a.water.value=0,this.lampS=26,this.sky=new ce(new Kr(10,48,24),Gl());let l=this.sky.material.uniforms;l.top.value.set(n.top),l.mid.value.set(n.mid),l.hor.value.set(n.hor),l.sun.value.set(...n.sun).normalize(),l.sunC.value.set(n.sunC),l.sunR.value=n.sunR,l.stars.value=n.stars,l.cl.value=n.cl,l.nz.value=e.nz,this.sky.frustumCulled=!1,this.sky.renderOrder=5,s.add(this.sky),this.ribbon(),this.rails(r),t.d.theme==="city"?this.cityScape(r):t.d.theme==="port"?this.port(r):this.coast(r),t.d.drag?this.strip(r):this.gate(0,["START","ZIEL"]),o.add(s,this.city),this.B=null,this.bake=null}fog(){bn.fogC.value.set(this.th.fog),bn.fogD.value=this.th.d}ribbon(){let t=this.tr,e=t.n,n=5,s=[],r=[],o=[],a=t.closed?e:e-1,l=t.hw+1.1;for(let M=0;M<=a;M++){let w=t.ix(M),[b,D]=t.pts[w],[P,L]=t.tan[w],E=M*t.ds+t.s0;for(let S=0;S<n;S++){let y=Pe(-l,l,S/(n-1));s.push(b-L*y,.012,D+P*y),r.push(y,E,1)}if(M<a)for(let S=0;S<n-1;S++){let y=M*n+S;o.push(y,y+1,y+n,y+1,y+n+1,y+n)}}let c=new we;c.setAttribute("position",new re(s,3)),c.setAttribute("road",new re(r,3)),c.setIndex(o);let h=this.roadM=new ce(c,this.road);this.road.side=tn,h.layers.set(1),h.frustumCulled=!1,this.s.add(h);let f=t.pts.map(M=>M[0]),p=t.pts.map(M=>M[1]),_=(Math.min(...f)+Math.max(...f))/2,x=(Math.min(...p)+Math.max(...p))/2;this.cx=_,this.cz=x,this.bb=[Math.min(...f),Math.max(...f),Math.min(...p),Math.max(...p)];let g=new hn(2600,2600,20,20);g.rotateX(-Math.PI/2),g.translate(_,-.03,x);let d=new Float32Array(g.attributes.position.count*3);g.setAttribute("road",new Ie(d,3));let u=this.groundM=new ce(g,this.road);u.layers.set(1),u.frustumCulled=!1,this.s.add(u)}rails(t){let e=this.tr,n=this.bake,s=this.th,r=e.hw+1,o=e.n,a=e.closed?o:o-1,l=(x,g,d)=>{let u=e.ix(x),[M,w]=e.pts[u],[b,D]=e.tan[u];return[M-D*g,d,w+b*g]},c=2,h=Me(e.d.theme==="coast"?"#c8b0a8":"#6a6c78");for(let x=0;x<a;x+=c){let g=Math.min(x+c,a),d=x*e.ds;for(let u of[1,-1]){let M=u*r,w=u*(r+.35),b=e.k[e.ix(x)],D=Math.abs(b)>.009,P=[[d/8,0],[(d+c*e.ds)/8,0],[(d+c*e.ds)/8,.12],[d/8,.12]],L=Me(D?Math.floor(x/4)%2?"#ffffff":"#ff2030":s.rail[u>0?0:1]);n.quad([l(x,M,0),l(g,M,0),l(g,M+u*.12,.85),l(x,M+u*.12,.85)],P,Tt.conc,h.map(E=>E*.35)),n.quad([l(x,M+u*.1,.62),l(g,M+u*.1,.62),l(g,M+u*.115,.74),l(x,M+u*.115,.74)].map((E,S)=>[E[0],E[1],E[2]]).map((E,S)=>{let y=e.tan[e.ix(S===1||S===2?g:x)];return[E[0]+y[1]*u*.03,E[1],E[2]-y[0]*u*.03]}),P,Tt.plain,L.map(E=>E*(e.d.theme==="coast"?.9:2.4)),1),n.quad([l(x,M+u*.12,.85),l(g,M+u*.12,.85),l(g,w,.85),l(x,w,.85)],P,Tt.conc,h.map(E=>E*.6)),n.quad([l(x,w,.85),l(g,w,.85),l(g,w+u*.1,0),l(x,w+u*.1,0)],P,Tt.conc,h.map(E=>E*.25))}}let f=Me(s.lamp),p=e.d.tunnel,_=x=>p&&x>p[0]-.01&&x<p[1]+.01;for(let x=0,g=0;x<e.len-10;x+=this.lampS,g++)if(!_(x/e.len))for(let d of[1,-1]){let u=e.at(x+(e.d.drag,0),d*(e.hw+1.7)),M=[u.tx,u.tz],w=Me(e.d.theme==="coast"?"#3a2c34":"#2a2d38");n.box(u.x,0,u.z,M,.08,7.4,.08,Tt.plain,w,1,1,1,!1,.8);let b=e.at(x,d*(e.hw-.4)),D=e.at(x,d*(e.hw+.65));n.box(D.x,7.3,D.z,M,.05,.1,1.1,Tt.plain,w),n.box(b.x,7.2,b.z,M,.14,.1,.45,Tt.plain,f.map(P=>P*7)),this.halo.push([b.x,7.15,b.z,1.7,...f.map(P=>P*.6)])}if(e.closed)for(let x=0;x<o;x+=7){let g=e.k[x];if(Math.abs(g)<.012)continue;let d=g>0?-1:1,u=e.at(x*e.ds,d*(e.hw+1.6)),M=1.7,w=1.1,b=[u.x-u.tx*M,w,u.z-u.tz*M],D=[u.x+u.tx*M,w,u.z+u.tz*M],P=L=>[L[0],w+1.25,L[2]];n.quad([b,D,P(D),P(b)],[[0,.02],[1,.02],[1,.98],[0,.98]],Tt.chev,Me("#ff3040").map(L=>L*1.2),2.2)}}building(t,e,n,s,r,o,a,l=1){let c=this.bake,h=[Tt.winA,Tt.winB,Tt.winC,Tt.glass][Math.floor(a()*4)],f=h===Tt.glass?1.7:1.15,p=[.55+a()*.45,.55+a()*.4,.6+a()*.45].map(g=>g*(this.tr.d.theme==="coast"?.95:.55)),_=f/21,x=f/25;if(c.box(t,4.6,e,n,s,o,r,h,p,_,x,(this.tr.d.theme==="coast"?.8:1.5)/.55,!0,.7),c.box(t,0,e,n,s+.15,4.6,r+.15,Tt.shop,[.75,.75,.75],1/18,1/4.6,2,!0,1),o>45&&a()<.7){let g=Me(ds[Math.floor(a()*7)]).map(d=>d*2.2);c.box(t,4.6+o,e,n,s+.1,.6,r+.1,Tt.plain,g),a()<.5&&c.box(t,5.2+o,e,n,s*.5,o*.18,r*.5,h,p,_,x,2,!0,1),c.box(t,5+o,e,n,.15,o*.3,.15,Tt.plain,Me("#333")),this.halo.push([t,5+o*1.3,e,3,1.2,.05,.05])}if(l&&a()<.85){let[g,d]=n,u=-d*l,M=g*l,w=Math.floor(a()*8),b=a()<.5?Tt.sign:Tt.sign2,D=1-(w+1)/8,P=1-w/8;if(a()<.5){let L=(a()<.5?-1:1)*(s-.6),E=9+a()*4,S=6+a()*4,y=B=>[t+g*L+u*(r+B),e+d*L+M*(r+B)],C=y(.4),F=y(2);for(let B of[-.12,.12]){let O=(W,V)=>[W[0]+g*B,V,W[1]+d*B];c.quad([O(F,S),O(F,S+E),O(C,S+E),O(C,S)],B*l>0?[[1,D],[0,D],[0,P],[1,P]]:[[1,P],[0,P],[0,D],[1,D]],b,[1,1,1],2.4)}}else{let L=Math.min(s*.9,7),E=7+a()*10,S=L*.27,y=(F,B)=>[t+g*F+u*(r+.3),B,e+d*F+M*(r+.3)],C=l>0?1:-1;c.quad([y(-L*-C,E),y(L*-C,E),y(L*-C,E+S),y(-L*-C,E+S)],[[1,D],[0,D],[0,P],[1,P]],b,[1,1,1],2.4)}}}cityScape(t){let e=this.tr,n=[],s=(h,f,p)=>e.dist(h,f)>e.hw+3.2+p&&!n.some(_=>Math.hypot(_[0]-h,_[1]-f)<_[2]+p*.85),r=e.d.drag;for(let h of[1,-1])for(let f=e.s0;f<e.s0+e.len;){let p=7+t()*7,_=7+t()*5;if(r&&f>-45&&f<nn+45){f+=20;continue}let x=e.at(f+p,h*(e.hw+5+_)),g=Math.max(p,_)*1;s(x.x,x.z,g*.95)&&(this.building(x.x,x.z,[x.tx,x.tz],p-.3,_,10+t()*t()*52,t,-h),n.push([x.x,x.z,g])),f+=p*2}let[o,a,l,c]=this.bb;for(let h=0;h<(r?200:300);h++){let f=Pe(o-200,a+200,t()),p=Pe(l-180,c+240,t()),_=10+t()*9;r&&Math.abs(f)<46||s(f,p,_*1.35)&&(this.building(f,p,[1,0],_,_*(.7+t()*.3),35+t()*t()*130,t,0),n.push([f,p,_*1.2]))}if(e.d.tunnel&&this.tunnel(...e.d.tunnel),!r)for(let h of[.08,.42,.63,.83])this.arch(h*e.len,ds[Math.floor(h*29)%7])}tunnel(t,e){let n=this.tr,s=this.bake,r=Math.floor(t*n.n),o=Math.floor(e*n.n),a=n.hw+1.3,l=[[-a,0],[-a,5],[-a+2.4,7],[a-2.4,7],[a,5],[a,0]],c=(h,f,p)=>{let _=n.at(h*n.ds,f);return[_.x,p,_.z]};for(let h=r;h<o;h+=3){let f=Math.min(h+3,o),p=(h-r)/4,_=(f-r)/4;for(let x=0;x<5;x++){let[g,d]=l[x],[u,M]=l[x+1],w=.25;s.quad([c(h,g,d),c(f,g,d),c(f,u,M),c(h,u,M)],[[p,0],[_,0],[_,1],[p,1]],Tt.tunnel,[w,w*.86,w*.62]),s.quad([c(h,g*1.12,d*1.12),c(f,g*1.12,d*1.12),c(f,u*1.12,M*1.12),c(h,u*1.12,M*1.12)],[[p,0],[_,0],[_,1],[p,1]],Tt.conc,[.12,.12,.15])}if((h-r)%6===0)for(let x of[1,-1])s.quad([c(h,x*(a-2.6),6.9),c(h+2,x*(a-2.6),6.9),c(h+2,x*(a-3.3),6.9),c(h,x*(a-3.3),6.9)],[[0,0],[1,0],[1,1],[0,1]],Tt.plain,[7,4.6,2]);for(let x of[1,-1])s.quad([c(h,x*(a-.06),3),c(f,x*(a-.06),3),c(f,x*(a-.06),3.14),c(h,x*(a-.06),3.14)],[[0,0],[1,0],[1,1],[0,1]],Tt.plain,Me(x>0?"#00e5ff":"#ff2bd6").map(g=>g*2))}for(let h of[r,o]){let f=h===r?-.1:.1,p=Me("#ffd040").map(_=>_*2.2);for(let _=0;_<5;_++){let[x,g]=l[_],[d,u]=l[_+1];s.quad([c(h+f,x,g),c(h+f,d,u),c(h+f,d*1.14,u*1.14),c(h+f,x*1.14,g*1.14)],[[0,0],[1,0],[1,1],[0,1]],Tt.plain,_%2?p:[.1,.1,.1],1,_%2?p:[.1,.1,.1])}}}arch(t,e,n=7.6){let s=this.tr,r=this.bake,o=s.at(t),a=[o.tx,o.tz],l=Me(e).map(p=>p*2.6),c=s.hw+1.5,h=s.at(t,c),f=s.at(t,-c);for(let p of[h,f])r.box(p.x,0,p.z,a,.25,n,.25,Tt.plain,Me("#15161c")),r.box(p.x,.3,p.z,a,.27,n,.08,Tt.plain,l);r.box(o.x,n,o.z,a,.25,.5,c+.25,Tt.plain,Me("#15161c")),r.box(o.x,n+.12,o.z,a,.28,.14,c+.25,Tt.plain,l)}text(t,e,n,s,r,o,a=!1){let l=document.createElement("canvas");l.width=1024,l.height=256;let c=l.getContext("2d");c.fillStyle="#06070c",c.fillRect(0,0,1024,256),c.fillStyle=o,c.font="900 italic 190px Arial",c.textAlign="center",c.textBaseline="middle",c.fillText(r,512,140,960);let h=new hs(l);h.colorSpace=De,h.anisotropy=4;let f=new ce(new hn(n,s),new cn({map:h,color:new Ot(1.8,1.8,1.8),fog:!1})),p=this.tr.at(t);return f.position.set(p.x,e,p.z),f.rotation.y=p.h+(a?0:Math.PI),this.s.add(f),f}gate(t,e){let n=this.tr,s=this.bake;this.arch(t+1,this.th.rail[0],8.4),this.text(t+.6,7.6,11,1.9,"NITRO-NACHT","#ffffff");for(let r=0;r<2;r++)for(let o=0;o<16;o++){let a=Pe(-n.hw+.6,n.hw-.6,o/16),l=Pe(-n.hw+.6,n.hw-.6,(o+1)/16),c=t+r*.7,h=[[c,a],[c,l],[c+.7,l],[c+.7,a]].map(([p,_])=>{let x=n.at(p,_);return[x.x,.025,x.z]}),f=(o+r)%2?.55:.02;s.quad(h,[[0,0],[1,0],[1,1],[0,1]],Tt.plain,[f,f,f])}}port(t){let e=this.tr,n=this.bake,s=["#c23b2a","#2a64b8","#d8882a","#2f8f5a","#8a8f98","#7a3a90","#d8c22a"].map(Me),r=[],o=(g,d,u)=>e.dist(g,d)>e.hw+3+u&&!r.some(M=>Math.hypot(M[0]-g,M[1]-d)<M[2]+u),a=(g,d,u,M,w,b)=>{for(let D=0;D<b;D++){let P=1+Math.floor(t()*w),L=(D-(b-1)/2)*2.7;for(let E=0;E<P;E++){let S=s[Math.floor(t()*7)];n.box(g-u[1]*L,E*2.65,d+u[0]*L,u,6.05,2.58,1.25,Tt.cont,S.map(y=>y*.8),1/6,1/2.6,1,!0,.75)}}};for(let g of[1,-1])for(let d=6;d<e.len-8;d+=13.5){if(t()<.14)continue;let u=1+Math.floor(t()*3),M=e.at(d,g*(e.hw+4.5+u*1.4));o(M.x,M.z,5.2)&&(a(M.x,M.z,[M.tx,M.tz],t,4,u),r.push([M.x,M.z,6]))}let[l,c,h,f]=this.bb;for(let g=0;g<170;g++){let d=Pe(l-90,c+90,t()),u=Pe(h-90,f+90,t());if(!o(d,u,10))continue;t()<.75?a(d,u,t()<.5?[1,0]:[0,1],t,6,4):n.box(d,0,u,[1,0],14,11,9,Tt.cont,[.35,.4,.45],1/20,1/11),r.push([d,u,11])}let p=Me("#e8a020"),_=(g,d,u,M)=>{let w=(D,P)=>[g+u[0]*D-u[1]*P,d+u[1]*D+u[0]*P];for(let D of[-8,8])for(let P of[-9,9]){let L=w(D,P);n.box(L[0],0,L[1],u,.7,34,.7,Tt.crane,p,.7,.3,1,!1,.7)}for(let D of[-8,8]){let P=w(D,14);n.box(P[0],34,P[1],u,.7,2.4,36,Tt.crane,p,.3,.4)}for(let D of[14,33])for(let P of[-9,9]){let L=w(0,P);n.box(L[0],D,L[1],u,8,1.2,.6,Tt.plain,p.map(E=>E*.5))}{let D=w(0,-4);n.box(D[0],36.4,D[1],u,5,5,8,Tt.cont,[.5,.52,.55],.2,.2)}for(let D of[-20,0,24,48]){let P=w(0,D);this.halo.push([P[0],37,P[1],3.4,1.4,1.2,.9])}let b=w(0,50);this.halo.push([b[0],38,b[1],2.5,1.6,.06,.04])},x=0;for(let g=0;g<400&&x<9;g++){let d=Pe(l-110,c+110,t()),u=Pe(h-110,f+110,t());e.dist(d,u)<26||r.some(M=>M[3]&&Math.hypot(M[0]-d,M[1]-u)<90)||(_(d,u,t()<.5?[1,0]:[0,1],1),r.push([d,u,14,1]),x++)}for(let g of[.2,.5,.75])this.arch(g*e.len,"#ffa31a");for(let g=0;g<60;g++){let d=t()*6.28,u=480+t()*160,M=this.cx+Math.cos(d)*u,w=this.cz+Math.sin(d)*u;n.box(M,0,w,[1,0],14+t()*18,20+t()*t()*90,14,Tt.winB,[.35,.4,.5],1/26,1/28,2.4)}}coast(t){let e=this.tr,n=this.bake,s=e.d.drag,r=Me("#c08a68"),o=(x,g,d)=>e.dist(x,g)>e.hw+3+d;{let x=new hn(2600,2600,2,2);x.rotateX(-Math.PI/2),x.translate(s?-1360:this.bb[0]-60-1300,0,this.cz),x.setAttribute("road",new Ie(new Float32Array(x.attributes.position.count*3),3));let g=Vs(fo().nz);for(let u of["lampC","base","sky"])g.uniforms[u].value.copy(this.road.uniforms[u].value);g.uniforms.wet.value=this.th.wet,g.uniforms.water.value=1,this.waterMat=g;let d=new ce(x,g);d.layers.set(1),d.frustumCulled=!1,this.s.add(d)}let a=(x,g,d)=>{let u=t()*6.28,M=t()*1.4,w=x,b=g;for(let P=0;P<5;P++){let L=((P+1)/5)**2*M,E=x+Math.cos(u)*L,S=g+Math.sin(u)*L,y=.2-P*.022,C=P/5*d,F=(P+1)/5*d;for(let[B,O]of[[1,0],[0,1]])n.quad([[w-B*y,C,b-O*y],[w+B*y,C,b+O*y],[E+B*y*.9,F,S+O*y*.9],[E-B*y*.9,F,S-O*y*.9]],[[0,0],[.1,0],[.1,.4],[0,.4]],Tt.rock,Me("#5a3a30"));w=E,b=S}let D=11;for(let P=0;P<D;P++){let L=P/D*6.28+t()*.3,E=2.6+t()*.9,S=Math.cos(L),y=Math.sin(L),C=-y*.34,F=S*.34,B=[w,d,b];for(let O=1;O<=4;O++){let W=O/4,V=d+Math.sin(W*2.2)*.8-W*W*1.9,q=[w+S*E*W,V,b+y*E*W],k=Math.sin((O-1)/4*2.6+.4),tt=O===4?.05:Math.sin(W*2.6+.4),nt=Me(t()<.5?"#3f5a30":"#2f4a34");n.quad([[B[0]-C*k,B[1]-.12*k,B[2]-F*k],[B[0]+C*k,B[1]-.12*k,B[2]+F*k],[q[0]+C*tt,q[1]-.12*tt,q[2]+F*tt],[q[0]-C*tt,q[1]-.12*tt,q[2]-F*tt]],[[0,0],[1,0],[1,1],[0,1]],Tt.leaf,nt.map(st=>st*1.6)),B=q}}};for(let x of[1,-1])for(let g=e.s0+13;g<e.s0+e.len;g+=26){if(s&&g>-30&&g<130)continue;let d=e.at(g,x*(e.hw+4.2));o(d.x,d.z,.5)&&a(d.x,d.z,7+t()*3)}let l=[],[c,h,f,p]=this.bb;for(let x=0;x<260;x++){let g=Pe(s?30:c+20,h+260,t()),d=Pe(f-160,p+260,t()),u=6+t()*7;if(!(!o(g,d,u*1.4+3)||l.some(M=>Math.hypot(M[0]-g,M[1]-d)<M[2]+u*1.3)))if(l.push([g,d,u*1.2]),t()<.62)this.building(g,d,t()<.5?[1,0]:[0,1],u,u*.8,5+t()*t()*38,t,1);else for(let M=0;M<4;M++)a(g+t()*12-6,d+t()*12-6,6+t()*5)}let _=(x,g,d)=>{let u=null;for(let M=0;M<=60;M++){let w=Pe(-1.75,1.75,M/60),b=this.cx+Math.cos(w)*x,D=this.cz+Math.sin(w)*x,P=g*(.35+.65*Math.abs(Math.sin(M*.7)*Math.cos(M*.31+x))+.12*t());u&&n.quad([[u[0],-1,u[1]],[b,-1,D],[b,P,D],[u[0],u[2],u[1]]],[[M/4,0],[(M+1)/4,0],[(M+1)/4,.6],[M/4,.6]],Tt.rock,Me(d),1,Me(d).map(L=>L*1.5)),u=[b,D,P]}};_(640,135,"#4a3058"),_(520,70,"#2e1c3a");for(let x=0;x<5;x++){let g=this.bb[0]-140-t()*300,d=Pe(f,p,t());n.box(g,.4,d,[.3,.95],5,1.4,1.6,Tt.plain,[.9,.85,.85]),n.quad([[g,2,d-3],[g,2,d+4],[g,12,d+.2],[g,12,d]],[[0,0],[1,0],[1,1],[0,1]],Tt.plain,[1.1,.8,.7])}if(!s)for(let x of[.25,.55,.8])this.arch(x*e.len,"#ff8a3a")}strip(t){let e=this.tr,n=this.bake,s=e.hw;for(let l of[1,-1])for(let c=-40;c<nn+30;c+=24){for(let d=0;d<7;d++){let u=s+6+d*1.3,M=1.2+d*.85,w=e.at(c,l*u),b=e.at(c+22,l*u),D=e.at(c+22,l*(u+.25)),P=e.at(c,l*(u+.25)),L=1-(Math.floor(t()*8)+1)/8,E=.7,S=t();n.quad([[w.x,M-.35,w.z],[b.x,M-.35,b.z],[D.x,M+1.25,D.z],[P.x,M+1.25,P.z]],[[S,L],[S+2.4,L],[S+2.4,L+.125],[S,L+.125]],Tt.crowd,[E,E,E],6);let y=e.at(c,l*(u+1.3)),C=e.at(c+22,l*(u+1.3));n.quad([[w.x,M-.35,w.z],[b.x,M-.35,b.z],[C.x,M-.35,C.z],[y.x,M-.35,y.z]],[[0,0],[2,0],[2,.2],[0,.2]],Tt.conc,[.12,.12,.14])}let h=e.at(c+11,l*(s+5.9));n.box(h.x,0,h.z,[0,1],11,1,.1,Tt.plain,Me(e.d.theme==="coast"?"#c03a20":"#1a1e60"));let f=e.at(c+11,l*(s+15.6));n.box(f.x,0,f.z,[0,1],11,10,.3,Tt.conc,[.15,.15,.2],.1,.1);let p=e.at(c+11,l*(s+12));n.box(p.x,10,p.z,[0,1],11,.3,4.2,Tt.plain,[.08,.08,.12]);let _=e.at(c+11,l*(s+7.9));n.box(_.x,9.8,_.z,[0,1],10,.2,.12,Tt.plain,Me(l>0?this.th.rail[0]:this.th.rail[1]).map(d=>d*2.6));let x=Math.floor(t()*8),g=t()<.5?Tt.sign:Tt.sign2;l&&n.quad([[h.x-l*0,.05,h.z-5],[h.x,.05,h.z+5],[h.x,.95,h.z+5],[h.x,.95,h.z-5]].map(d=>[d[0]+l*.14,d[1],d[2]]),l>0?[[1,1-(x+1)/8],[0,1-(x+1)/8],[0,1-x/8],[1,1-x/8]]:[[0,1-(x+1)/8],[1,1-(x+1)/8],[1,1-x/8],[0,1-x/8]],g,[1,1,1],1.6)}for(let l=1,c=40;c<nn;c+=40,l++)this.arch(c,ds[l%7],8.2);for(let l of[0,nn])for(let c=0;c<20;c++)for(let h=0;h<2;h++){let f=Pe(-s+.6,s-.6,c/20),p=Pe(-s+.6,s-.6,(c+1)/20),_=(c+h)%2?.6:.02;n.quad([[-f,.03,l+h*.6],[-p,.03,l+h*.6],[-p,.03,l+h*.6+.6],[-f,.03,l+h*.6+.6]],[[0,0],[1,0],[1,1],[0,1]],Tt.plain,[_,_,_])}this.arch(nn+1,"#ffffff",9),this.text(nn+.5,7.9,12,2.1,"ZIEL","#ffe14a"),this.text(-14,8.4,12,2,"NITRO-NACHT","#ffffff");let r=this.tree=new ln;r.position.set(0,0,7),this.s.add(r);let o=new ce(new Cn(.16,2.6,.12),new cn({color:"#101218"}));o.position.y=1.3,r.add(o),this.bulbs=[];let a=new $r(.15,20);for(let l=0;l<5;l++)for(let c of[1,-1]){let h=new cn({color:"#111"}),f=new ce(a,h);f.position.set(c*.25,2.5-l*.38,-.08),f.rotation.y=Math.PI,r.add(f);let p=new ce(new Cn(.36,.36,.08),o.material);p.position.set(c*.25,2.5-l*.38,-.02),r.add(p),this.bulbs.push({r:l,k:c,m:h})}}setTree(t,e){let n=["#ffb020","#ffb020","#ffb020","#20ff50","#ff2020"];for(let s of this.bulbs){let r=(s.k>0?t:e)&1<<s.r;s.m.color.set(n[s.r]).multiplyScalar(r?5:.05)}}dispose(){this.s.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.isCanvasTexture&&t.material.map.dispose(),t.material.dispose())})}};var mo=(i,t,e)=>Math.max(t,Math.min(e,i)),xe=(i,t,e)=>i+(t-i)*e,si=(i,t,e)=>{let n=mo((e-i)/(t-i),0,1);return n*n*(3-2*n)};function ai(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s===0?e[0]:s===t-1?e[t-2]:e[s-1]*e[s]<=0?0:2*e[s-1]*e[s]/(e[s-1]+e[s]));return s=>{if(s<=i[0][0])return i[0][1];if(s>=i[t-1][0])return i[t-1][1];let r=0;for(;s>i[r+1][0];)r++;let o=i[r+1][0]-i[r][0],a=(s-i[r][0])/o,l=a*a,c=l*a;return(2*c-3*l+1)*i[r][1]+(c-2*l+a)*o*n[r]+(3*l-2*c)*i[r+1][1]+(c-l)*o*n[r+1]}}var Ye=[{id:"kurogane",name:"Kurogane R",sub:"Tuner-Coup\xE9",L:4.5,W:.93,R:.335,zf:1.36,zr:-1.33,sill:.17,rcF:.42,rcR:.26,deck:[[-2.3,.93],[-1.75,.96],[-1,.95],[.6,.93],[1.3,.85],[1.95,.7],[2.3,.6]],belt:[[-2.3,.86],[-1.3,.9],[0,.84],[1.3,.78],[2,.65],[2.3,.56]],roof:[[-1.95,.9],[-1.5,1.03],[-.75,1.25],[-.2,1.3],[.15,1.27],[.95,.86]],gb:.8,gr:.57,gt:.68,nose:[[.1,.8],[.3,1],[.5,.85],[.72,.35]],tail:[[.1,.5],[.4,1],[.7,.9],[.95,.8]],head:[[.42,.55],[.82,.6],[.86,.5],[.52,.455]],drl:[[.45,.535],[.82,.578]],tl:"round",grille:[[0,.44],[.42,.42],[.5,.2],[0,.18]],doorA:.72,doorB:-.55,stat:{v:66,a:13.2,g:24},col:"#1557ff",rim:0,wing:2,kit:1,art:1,glow:0},{id:"taifun",name:"Taifun X",sub:"Rallye-Limousine",L:4.45,W:.92,R:.33,zf:1.36,zr:-1.29,sill:.18,rcF:.34,rcR:.22,deck:[[-2.25,.99],[-1.6,1],[-1,.98],[.7,.97],[1.4,.89],[1.95,.77],[2.25,.68]],belt:[[-2.25,.92],[-1.3,.93],[0,.89],[1.3,.83],[2,.71],[2.25,.62]],roof:[[-1.7,.94],[-1.3,1.17],[-.85,1.38],[-.2,1.44],[.2,1.4],[1.05,.9]],gb:.8,gr:.6,gt:.74,nose:[[.1,.85],[.3,1],[.55,.9],[.78,.5]],tail:[[.1,.6],[.4,1],[.7,.92],[1,.85]],head:[[.5,.67],[.84,.71],[.86,.57],[.55,.555]],drl:[[.53,.575],[.85,.592]],tl:"block",grille:[[0,.62],[.4,.6],[.56,.2],[0,.17]],doors4:1,doorA:.78,doorB:-.95,scoop:1,stat:{v:63,a:14,g:26},col:"#f2f5f8",rim:3,wing:3,kit:1,art:3,glow:3},{id:"donner",name:"Donner V8",sub:"Muscle-Car",L:4.85,W:.97,R:.355,zf:1.5,zr:-1.42,sill:.2,rcF:.2,rcR:.18,deck:[[-2.45,.93],[-1.8,.99],[-1.1,.97],[.3,.98],[1.4,.95],[2.1,.88],[2.45,.82]],belt:[[-2.45,.87],[-1.4,.96],[-.5,.88],[1.4,.88],[2.1,.83],[2.45,.77]],roof:[[-2,.93],[-1.5,1.09],[-.85,1.27],[-.35,1.32],[-.05,1.29],[.6,.92]],gb:.82,gr:.6,gt:.7,nose:[[.1,.5],[.3,.85],[.6,1],[.85,1]],tail:[[.1,.6],[.4,1],[.7,.9],[.95,.75]],head:[[.6,.72],[.8,.72],[.8,.56],[.6,.56]],ring:1,tl:"bars",grille:[[0,.75],[.86,.74],[.84,.54],[0,.52]],lip:1,doorA:.42,doorB:-.85,blower:1,stat:{v:67,a:14.6,g:21},col:"#c8102e",rim:1,wing:1,kit:0,art:2,glow:0},{id:"stilett",name:"Stilett S",sub:"Supersportler",L:4.55,W:1,R:.35,zf:1.42,zr:-1.3,sill:.14,rcF:.6,rcR:.24,deck:[[-2.3,.86],[-1.7,.93],[-1,.95],[.6,.84],[1.3,.73],[2,.54],[2.3,.45]],belt:[[-2.3,.82],[-1.4,.9],[-.5,.78],[.5,.74],[1.42,.76],[2,.53],[2.3,.42]],roof:[[-1.95,.88],[-1.2,1],[-.5,1.12],[0,1.15],[.35,1.1],[1.35,.7]],gb:.78,gr:.5,gt:.52,nose:[[.1,1],[.25,.98],[.42,.7],[.65,.2]],tail:[[.1,.4],[.4,.8],[.75,1],[.9,.95]],head:[[.5,.43],[.86,.56],[.88,.5],[.62,.4]],drl:[[.5,.41],[.88,.515]],tl:"strip",grille:[[.3,.33],[.78,.35],[.74,.17],[.36,.17]],doorA:.72,doorB:-.42,intake:1,stat:{v:72,a:14.4,g:27},col:"#ff7a00",rim:2,wing:4,kit:0,art:0,glow:5},{id:"hornisse",name:"Hornisse GT",sub:"Keil im Breitbau",L:4.35,W:.94,R:.33,zf:1.32,zr:-1.2,sill:.15,rcF:.5,rcR:.2,deck:[[-2.2,.9],[-1.6,.94],[-.8,.92],[.6,.86],[1.3,.76],[1.9,.6],[2.2,.52]],belt:[[-2.2,.84],[-1.2,.86],[0,.8],[1.3,.72],[1.9,.57],[2.2,.48]],roof:[[-2,.88],[-1.3,1.06],[-.65,1.2],[-.15,1.23],[.15,1.2],[.95,.8]],gb:.77,gr:.55,gt:.6,nose:[[.1,1],[.28,1],[.45,.75],[.65,.3]],tail:[[.1,.5],[.4,.9],[.7,1],[.92,.9]],head:[[.36,.46],[.8,.54],[.84,.47],[.44,.405]],drl:[[.36,.44],[.44,.405],[.84,.47]],tl:"strip",grille:[[0,.34],[.6,.34],[.72,.17],[0,.15]],doorA:.68,doorB:-.5,stat:{v:68,a:13.6,g:25.5},col:"#ffd400",rim:4,wing:3,kit:2,art:4,glow:1},{id:"kobold",name:"Kobold Turbo",sub:"Giftiger Kleiner",L:3.95,W:.89,R:.32,zf:1.25,zr:-1.2,sill:.18,rcF:.36,rcR:.2,deck:[[-2,.92],[-1.3,.95],[.6,.98],[1.2,.92],[1.7,.79],[2,.7]],belt:[[-2,.92],[-1.2,.95],[0,.9],[1.2,.84],[1.7,.72],[2,.64]],roof:[[-1.95,.9],[-1.8,1.12],[-1.55,1.36],[-.8,1.46],[-.1,1.47],[.3,1.42],[1.1,.92]],gb:.8,gr:.62,gt:.77,nose:[[.1,.85],[.3,1],[.55,.9],[.78,.45]],tail:[[.1,.6],[.4,1],[.75,.85],[1,.8]],head:[[.46,.7],[.8,.74],[.82,.58],[.54,.56]],ring:1,tl:"block",grille:[[0,.5],[.44,.48],[.6,.2],[0,.18]],doorA:.78,doorB:-.45,stat:{v:61,a:14.2,g:27.5},col:"#7ddc1f",rim:0,wing:1,kit:1,art:5,glow:2}];for(let i of Ye){let t=i.R*1.13+.03;i.rcF=Math.min(i.rcF,i.L/2-i.zf-t),i.rcR=Math.min(i.rcR,i.L/2+i.zr-t)}var Xs=["#c8102e","#ff5a00","#ffd400","#7ddc1f","#00a86b","#00c2d8","#1557ff","#5b21d6","#ff2f92","#f2f5f8","#8a929c","#15171c","#c89b3c","#7a4a2a"],Ih=["F\xFCnfstern","Klassik","Turbine","Rallye","Netz","Goldstern"],Ph=["Ohne","Lippe","B\xFCgel","Rennfl\xFCgel","Schwanenhals"],Lh=["Serie","Sport","Breitbau"],Dh=["Ohne","Rennstreifen","Doppelstreifen","Nummer","Flammen","Splash","Kanji-Welle"].slice(0,6),go=["#000000","#00e5ff","#ff2bd6","#39ff6a","#ff3030","#ffa31a","#8a5bff"];function _o(i,t=0){let e=ai(i.deck),n=ai(i.belt),s=ai(i.roof),r=i.R*1.13,o=i.roof[0][0],a=i.roof[i.roof.length-1][0],l=Math.max(...i.roof.map(L=>L[1])),c=[.025,.045,.1][t],h=i.sill-(t?.03:0),f=i.L/2-i.rcF,p=-i.L/2+i.rcR,_=L=>Math.max(...[i.zf,i.zr].map(E=>{let S=Math.abs(L-E)/(i.R*1.75);return S<1?(1-S*S)**1.5:0}))*c,x=L=>{let E=h;for(let S of[i.zf,i.zr]){let y=Math.abs(L-S);y<r&&(E=Math.max(E,i.R+Math.sqrt(r*r-y*y)))}return E},g=ai([[0,.93],[.14,.985],[.45,1],[.78,.988],[.93,.962],[1,.925]]),d=L=>1-.022*Math.exp(-((L+.05)**2)/.5),u=L=>1-.07*si(i.zf,i.L/2,L)-.05*si(-i.zr,i.L/2,-L),M=(L,E)=>{let S=mo((E-h)/(n(L)-h),0,1);return i.W*u(L)*g(S)*(S<.75?d(L):xe(d(L),1,(S-.75)*4))+_(L)*si(.02,.35,S)*(1-si(.86,1,S))},w=(L,E)=>{let S=i.W*u(L)*.925,y=mo(Math.abs(E)/S,0,1),C=n(L),F=e(L);return C+(F-C)*(1-y**2.6)+(L>a-.1?.018*Math.exp(-(((Math.abs(E)-.4)/.07)**2))*si(i.L/2-.2,1,L):0)},b=L=>xe(i.gt,i.gb,si(o,-.5,L))*(1-.06*si(.2,a,L)),D=L=>xe(i.gt*.8,i.gr,si(o,-.6,L));return{c:i,deck:e,belt:n,roof:s,bot:x,side:M,topY:w,gbw:b,grw:D,gx:(L,E)=>{let S=n(L);return xe(b(L),D(L),mo((E-S)/(l-S),0,1.1))},H:l,z0:o,z1:a,zF:f,zR:p,sill:h,Ra:r,fl:c,flare:_,taper:u}}var Ws=class{constructor(){this.fix=new Map,this.p=[],this.n=[],this.u=[],this.c=[],this.m=[],this.i=[]}v(t,e,n,s=-1,r=-1,o=[1,1,1],a=[1,0,0]){return this.p.push(t,e,n),this.n.push(0,0,0),this.u.push(s,r),this.c.push(...o),this.m.push(...a),this.p.length/3-1}vn(t,...e){let n=this.v(...e),s=Math.hypot(...t);return this.fix.set(n,t.map(r=>r/s)),n}t(t,e,n){this.i.push(t,e,n)}q(t,e,n,s){this.t(t,e,n),this.t(t,n,s)}grid(t,e){for(let n=0;n<t.length-1;n++)for(let s=0;s<t[n].length-1;s++)e?this.q(t[n][s],t[n][s+1],t[n+1][s+1],t[n+1][s]):this.q(t[n][s],t[n+1][s],t[n+1][s+1],t[n][s+1])}hull(t,e,n,s){let r=[[...t],[...e].reverse(),...[0,1,2,3].map(a=>[t[(a+1)%4],t[a],e[a],e[(a+1)%4]])],o=[0,1,2].map(a=>[...t,...e].reduce((l,c)=>l+c[a],0)/8);for(let a of r){let l=Eh(a[1],a[0]),c=Eh(a[2],a[0]),h=Ch(l,c),f=[0,1,2].map(x=>(a[0][x]+a[1][x]+a[2][x]+a[3][x])/4-o[x]),_=(h[0]*f[0]+h[1]*f[1]+h[2]*f[2]<0?[a[3],a[2],a[1],a[0]]:a).map(x=>this.v(...x,-1,-1,n,s));this.q(..._)}}box(t,e,n,s,r,o,a,l){let c=h=>[[t-s,e-r,n+h*o],[t+s,e-r,n+h*o],[t+s,e+r,n+h*o],[t-s,e+r,n+h*o]];this.hull(c(-1),c(1),a,l)}lathe(t,e,n,s,r,o,a){let l=[];for(let c=0;c<=e;c++){let h=c/e*Math.PI*2,f=Math.sin(h),p=Math.cos(h);l.push(t.map(([_,x,g,d])=>this.v(n+_,s+x*p,r+x*f,-1,-1,g||o,d||a)))}return this.grid(l),l}tube(t,e,n,s,r,o,a){let l=[];for(let c=0;c<=12;c++){let h=c/12*Math.PI*2,f=Math.sin(h),p=Math.cos(h);l.push([[s,r],[s,0],[s*.8,0],[s*.75,r*.8]].map(([_,x],g)=>this.v(t+_*p,e+_*f,n+x,-1,-1,g>1?[.02,.02,.02]:o,g>1?[0,0,0]:a)))}this.grid(l,!0)}geo(){let{p:t,n:e,i:n}=this,s=[0,0,0];for(let c=0;c<n.length;c+=3){let[h,f,p]=[n[c]*3,n[c+1]*3,n[c+2]*3],_=[t[f]-t[h],t[f+1]-t[h+1],t[f+2]-t[h+2]],x=[t[p]-t[h],t[p+1]-t[h+1],t[p+2]-t[h+2]],g=Ch(_,x);for(let d of[h,f,p])for(let u=0;u<3;u++)e[d+u]+=g[u]}let r=new Map;for(let c=0;c<t.length;c+=3){if(Math.hypot(e[c],e[c+1],e[c+2])<1e-9)continue;let f=`${Math.round(t[c]*2e3)},${Math.round(t[c+1]*2e3)},${Math.round(t[c+2]*2e3)}`;(r.get(f)||r.set(f,[]).get(f)).push(c)}let o=e.slice();for(let c of r.values())if(c.length>1)for(let h of c){s.fill(0);let f=Math.hypot(e[h],e[h+1],e[h+2]);for(let p of c){let _=Math.hypot(e[p],e[p+1],e[p+2]);if((e[h]*e[p]+e[h+1]*e[p+1]+e[h+2]*e[p+2])/f/_>.72)for(let x=0;x<3;x++)s[x]+=e[p+x]}for(let p=0;p<3;p++)o[h+p]=s[p]}for(let[c,h]of this.fix)for(let f=0;f<3;f++)o[c*3+f]=h[f];for(let c=0;c<o.length;c+=3){let h=Math.hypot(o[c],o[c+1],o[c+2])||1;o[c]/=h,o[c+1]/=h,o[c+2]/=h}let a=new we,l=(c,h,f)=>a.setAttribute(c,new re(h,f));return l("position",t,3),l("normal",o,3),l("uv",this.u,2),l("color",this.c,3),l("mat",this.m,3),a.setIndex(n),a.computeBoundingSphere(),a}},Eh=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ch=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ms=6,Gs=6;var ri={sideR:(i,t)=>[(2.5+i)/ms,1-(1.48-t)/Gs],sideL:(i,t)=>[(2.5-i)/ms,1-(1.5+1.48-t)/Gs],top:(i,t)=>[(2.5+i)/ms,1-(3+1.1+t)/Gs],front:(i,t)=>[(1.2+i)/ms,1-(5.2+.74-t*.7)/Gs],rear:(i,t)=>[(3.7+i)/ms,1-(5.2+.74-t*.7)/Gs]},Ci=[.025,.026,.03],Rn=[0,0,0],fn=[.045,.047,.055],sn=[.35,0,0],Rh=[.8,.82,.85],Ne=[1,0,0];function Uh(i,t){let e=_o(i,t.kit),n=new Ws,{zF:s,zR:r,Ra:o}=e,a=new Set,l=46;for(let E=0;E<=l;E++)a.add(+xe(r,s,E/l).toFixed(4));for(let E of[i.zf,i.zr]){for(let S=0;S<=16;S++)a.add(+(E-Math.cos(S/16*Math.PI)*o*.9999).toFixed(4));a.add(+(E-o-4e-4).toFixed(4)),a.add(+(E+o+4e-4).toFixed(4))}let c=[...a].filter(E=>E>r+.001&&E<s-.001).concat(r,s).sort((E,S)=>E-S),h=11,f=12,p=E=>{let S=e.bot(E),y=e.belt(E),C=[];for(let F=0;F<h;F++){let B=F/(h-1),O=xe(S,y,B<.5?B*1.1:xe(.55,1,(B-.5)*2));C.push([e.side(E,O),O])}return C},_=E=>{let S=e.side(E,e.belt(E)),y=[];for(let C=0;C<=f*2;C++){let F=xe(S,-S,C/(f*2));y.push([F,Math.abs(C-f)===f?e.belt(E):e.topY(E,F)])}return y},x=[],g=[],d=[],u=[],M=[],w=.012,b=(E,S)=>[1,-(e.side(E,S+w)-e.side(E,S-w))/(2*w),-(e.side(E+w,S)-e.side(E-w,S))/(2*w)],D=(E,S)=>[-(e.topY(E,S+w)-e.topY(E,S-w))/(2*w),1,-(e.topY(E+w,S)-e.topY(E-w,S))/(2*w)],P=E=>{let S=Math.hypot(...E);return E.map(y=>y/S)},L=E=>{let S=e.belt(E),y=P(b(E,S-.03)),C=P(D(E,e.side(E,S)*.93));return[y[0]+C[0],y[1]+C[1],y[2]+C[2]]};for(let E of c){let S=p(E),y=L(E),C=S.map(([,V],q)=>q===h-1?y:b(E,V)),F=_(E),B=F.map(([V],q)=>q===0?y:q===F.length-1?[-y[0],y[1],y[2]]:D(E,V));x.push(S.map(([V,q],k)=>n.vn(C[k],V,q,E,...ri.sideL(E,q)))),g.push(S.map(([V,q],k)=>n.vn([-C[k][0],C[k][1],C[k][2]],-V,q,E,...ri.sideR(E,q)))),d.push(F.map(([V,q],k)=>n.vn(B[k],V,q,E,...ri.top(E,V))));let[O,W]=S[0];for(let[V,q]of[[1,u],[-1,M]])q.push([n.v(V*O,W,E,-1,-1,Ci,Rn),n.v(V*(O-.03),W,E,-1,-1,Ci,Rn),n.v(V*.45,W,E,-1,-1,[0,0,0],Rn)])}n.grid(x,!0),n.grid(g),n.grid(d,!0),n.grid(u),n.grid(M,!0);for(let E of[1,-1]){let S=E>0?s:r,y=E>0?i.rcF:i.rcR,C=ai(E>0?i.nose:i.tail),F=p(S),B=_(S).slice(1,-1),O=[...F,...B,...F.map(([nt,st])=>[-nt,st]).reverse(),...[-.6,-.2,.2,.6,1].map(nt=>[F[0][0]*nt,F[0][1]])],W=(e.sill+e.deck(S))/2,V=[],q=[1,.985,.955,.9,.82,.7,.55,.35,.15,0];for(let nt of q)V.push(O.map(([st,Rt])=>{let Ht=st*nt,K=W+(Rt-W)*nt,lt=y*C(K)*Math.pow(1-Math.pow(nt,5),1/2.4)*(1-.16*(Ht/i.W)**2);return n.v(Ht,K,S+E*lt,...(E>0?ri.front:ri.rear)(Ht,K))}));n.grid(V,E>0);let k=V[0],tt=[n.v(i.W*.9,e.sill,S,-1,-1,Ci,Rn),n.v(-i.W*.9,e.sill,S,-1,-1,Ci,Rn),n.v(-i.W*.7,e.sill,S+E*y*.8,-1,-1,Ci,Rn),n.v(i.W*.7,e.sill,S+E*y*.8,-1,-1,Ci,Rn)];E>0?n.q(tt[0],tt[1],tt[2],tt[3]):n.q(tt[3],tt[2],tt[1],tt[0])}{let E=[],S=[],y=[];for(let F=0;F<=40;F++){let B=xe(e.z0,e.z1,F/40),O=Math.max(e.roof(B),e.belt(B)+.004),W=O-e.belt(B),V=Math.min(.09,W*.4),q=e.belt(B)-.03,k=[];for(let pt=0;pt<=6;pt++){let ut=xe(q,O-V,pt/6);k.push([e.gx(B,ut),ut])}let tt=k[6],nt=[tt],st=tt[0]-V*.9;for(let pt of[.4,.8,1.2])nt.push([st+V*.9*Math.cos(pt),O-V+V*Math.sin(pt)*.97]);let Rt=nt[3][0],Ht=nt[3][1],K=[];for(let pt=1;pt<14;pt++){let ut=xe(Rt,-Rt,pt/14);K.push([ut,Ht+(.012+.03*Math.min(1,W*3))*(1-(ut/Rt)**2)])}let lt=[...nt,...K,...nt.map(([pt,ut])=>[-pt,ut]).reverse()];E.push(k.map(([pt,ut])=>n.v(pt,ut,B,...ri.sideL(B,ut)))),S.push(k.map(([pt,ut])=>n.v(-pt,ut,B,...ri.sideR(B,ut)))),y.push(lt.map(([pt,ut])=>n.v(pt,ut,B,...ri.top(B,pt))))}n.grid(E,!0),n.grid(S),n.grid(y,!0)}return $m(n,i,e,t),n.geo()}function $m(i,t,e,n){let s=n.rgb,r=t.W,o=t.L/2,a=g=>e.zF+t.rcF*ai(t.nose)(g),l=g=>e.zR-t.rcR*ai(t.tail)(g);for(let g of[1,-1]){let d=t.doorA-.14,u=e.belt(d)+.09,M=e.gx(d,u);i.hull([[g*M,u-.05,d],[g*M,u-.03,d],[g*(M+.1),u-.01,d],[g*(M+.1),u-.03,d]],[[g*M,u-.05,d-.05],[g*M,u-.03,d-.05],[g*(M+.1),u-.01,d-.04],[g*(M+.1),u-.03,d-.04]],Ci,sn),i.hull([[g*(M+.08),u-.05,d-.07],[g*(M+.25),u-.03,d-.09],[g*(M+.25),u+.07,d-.09],[g*(M+.08),u+.08,d-.07]],[[g*(M+.1),u-.02,d+.05],[g*(M+.21),u-.01,d+.02],[g*(M+.21),u+.04,d+.02],[g*(M+.1),u+.05,d+.05]],s,Ne)}let c=[0,.05,.09][n.kit],h=e.sill;if(n.kit||t.lip){let d=[],u=[];for(let M=0;M<=14;M++){let w=xe(-1,1,M/14),b=w*r*.98,D=e.zF+t.rcF*ai(t.nose)(.2)*(1-Math.abs(w)**5)**(1/2.4)+.015+c*.6;d.push([b,h+.005,D]),u.push([b,h+.005,e.zF-.25])}for(let M=0;M<14;M++)i.hull([d[M],d[M+1],u[M+1],u[M]],[d[M],d[M+1],u[M+1],u[M]].map(([w,b,D])=>[w,b-.022,D]),fn,sn)}if(n.kit)for(let g of[1,-1]){let d=t.zr+e.Ra+.03,u=t.zf-e.Ra-.03,M=r*.93;i.hull([[g*(M-.1),h+.03,d],[g*(M+.05+c*.7),h-.02,d],[g*(M+.05+c*.7),h+.01,d],[g*(M-.1),h+.07,d]],[[g*(M-.1),h+.03,u],[g*(M+.02+c*.3),h-.02,u],[g*(M+.02+c*.3),h+.01,u],[g*(M-.1),h+.07,u]],fn,sn),n.kit===2&&i.hull([[g*r*.8,.36,a(.38)-.16],[g*(r+.03),.38,e.zF-.02],[g*(r+.03),.395,e.zF-.02],[g*r*.8,.375,a(.38)-.16]],[[g*r*.8,.4,e.zF-.1],[g*(r+.03),.44,e.zF-.16],[g*(r+.03),.455,e.zF-.16],[g*r*.8,.415,e.zF-.1]],fn,sn)}{let g=l(.25);for(let d=-2;d<=2;d++)i.hull([[d*.17-.008,h-.02,g-.04],[d*.17+.008,h-.02,g-.04],[d*.17+.008,h+.13,g+.02],[d*.17-.008,h+.13,g+.02]],[[d*.17-.008,h-.02,g+.3],[d*.17+.008,h-.02,g+.3],[d*.17+.008,h+.02,g+.3],[d*.17-.008,h+.02,g+.3]],fn,sn)}for(let g of Yl(t))i.tube(g,h+.13,l(.3)-.06,t.id==="kurogane"?.07:.05,.25,Rh,Ne);if(t.scoop){let d=e.topY(1.05,0);i.hull([[-.3,d-.03,1.05+.16],[.3,d-.03,1.05+.16],[.26,d+.07,1.05+.12],[-.26,d+.07,1.05+.12]],[[-.34,e.topY(1.05-.4,0)-.02,1.05-.4],[.34,e.topY(1.05-.4,0)-.02,1.05-.4],[.24,e.topY(1.05-.4,0)+.01,1.05-.4],[-.24,e.topY(1.05-.4,0)+.01,1.05-.4]],s,Ne),i.box(0,d+.028,1.05+.142,.235,.028,.012,[0,0,0],Rn)}if(t.blower){let d=e.topY(1.12,0);i.box(0,d+.06,1.12,.17,.09,.24,[.55,.57,.6],Ne);for(let u=-4;u<=4;u++)i.box(0,d+.155,1.12+u*.052,.16,.012,.012,[.5,.52,.55],Ne);i.hull([[-.2,d+.17,1.12+.2],[.2,d+.17,1.12+.2],[.2,d+.29,1.12+.17],[-.2,d+.29,1.12+.17]],[[-.17,d+.17,1.12-.2],[.17,d+.17,1.12-.2],[.17,d+.22,1.12-.2],[-.17,d+.22,1.12-.2]],Rh,Ne),i.box(0,d+.23,1.12+.19,.175,.042,.012,[.25,.01,.01],Rn)}if(t.intake)for(let g of[1,-1]){let u=e.side(-.62,.6);i.hull([[g*(u-.02),.35,-.62+.12],[g*(u+.035),.36,-.62+.06],[g*(u+.035),.72,-.62-.06],[g*(u-.02),.74,-.62]],[[g*(u-.04),.35,-.62-.2],[g*(u+.02),.36,-.62-.24],[g*(u+.03),.72,-.62-.28],[g*(u-.04),.74,-.62-.24]],fn,sn)}let f=-o+.16,p=e.topY(f,0),_=(g,d,u,M,w,b,D=.03)=>{for(let L=0;L<10;L++){let E=xe(-g,g,L/10),S=xe(-g,g,(L+1)/10),y=F=>.02*(1-(F/g)**2),C=F=>[[F,d+y(F),u+M/2],[F,d+y(F)+D,u+M*.2],[F,d+y(F)+D*1.9,u-M/2],[F,d+y(F)+D*1.2,u-M/2]];i.hull(C(E),C(S),w,b)}},x=t.id==="kobold";if(n.wing&&x){let d=e.roof(-1.5)-0;_(.6,d-.03,-1.62-.1-(n.wing>1?.06:0),.26+n.wing*.03,n.wing>2?fn:s,n.wing>2?sn:Ne);for(let u of[1,-1])i.box(u*.5,d-.03,-1.62+.06,.03,.05,.12,s,Ne);if(n.wing>2){_(.62,d+.12,-1.62-.12,.22,fn,sn,.02);for(let u of[1,-1])i.box(u*.62,d+.06,-1.62-.12,.01,.11,.17,s,Ne)}}else if(n.wing===1)_(r*.78,p-.01,f+.02,.2,s,Ne,.028);else if(n.wing===2){_(r*.86,p+.16,f,.25,s,Ne,.026);for(let g of[1,-1])i.hull([[g*r*.72,p-.06,f+.2],[g*r*.76,p-.06,f+.2],[g*r*.76,p-.06,f-.05],[g*r*.72,p-.06,f-.05]],[[g*r*.76,p+.18,f+.08],[g*r*.8,p+.18,f+.08],[g*r*.8,p+.18,f-.08],[g*r*.76,p+.18,f-.08]],s,Ne)}else if(n.wing>=3){let g=p+(n.wing===3?.3:.27),d=f-.06,u=r*.93;_(u,g,d,.3,fn,sn,.024);for(let M of[1,-1]){i.box(M*u,g+0,d,.008,.1,.19,n.wing===3?s:fn,n.wing===3?Ne:sn);let w=M*.42;n.wing===3?i.hull([[w-.01,p-.04,d+.22],[w+.01,p-.04,d+.22],[w+.01,p-.04,d+.05],[w-.01,p-.04,d+.05]],[[w-.01,g+.02,d+.08],[w+.01,g+.02,d+.08],[w+.01,g+.02,d-.06],[w-.01,g+.02,d-.06]],fn,sn):(i.hull([[w-.01,p-.04,d+.42],[w+.01,p-.04,d+.42],[w+.01,p-.04,d+.27],[w-.01,p-.04,d+.27]],[[w-.01,g+.13,d+.2],[w+.01,g+.13,d+.2],[w+.01,g+.09,d+.12],[w-.01,g+.09,d+.12]],fn,sn),i.hull([[w-.01,g+.13,d+.2],[w+.01,g+.13,d+.2],[w+.01,g+.09,d+.12],[w-.01,g+.09,d+.12]],[[w-.01,g+.05,d-.02],[w+.01,g+.05,d-.02],[w+.01,g+.03,d+.02],[w-.01,g+.03,d+.02]],fn,sn))}}}var Yl=i=>({kurogane:[-.52],taifun:[-.55,.55],donner:[-.58,-.46,.46,.58],stilett:[-.13,.13],hornisse:[-.5,.5],kobold:[-.12,.12]})[i.id];function Nh(i,t,e=[.62,.65,.7]){let n=new Ws,s=.125,r=[.016,.016,.018],o=i*.74,a=[.12,0,0];t===5&&(e=[.85,.56,.16]),t===3&&(e=[.92,.93,.95]),t===2&&(e=[.16,.17,.19]),n.lathe([[-s,o],[-s*1.02,i*.9],[-s*.85,i*.985],[0,i],[s*.85,i*.985],[s*1.02,i*.92],[s,i*.8],[s*.9,o]],36,0,0,0,r,a),n.lathe([[s*.9,o*1.01],[s*.98,o*.985],[s*.9,o*.94],[s*.55,o*.9],[-s,o*.92]],36,0,0,0,e,Ne),n.lathe([[s*.05,o*.66],[s*.05,o*.2]],28,0,0,0,[.3,.31,.33],[.6,0,0]),n.lathe([[-.02,o*.95],[-.02,.01]],24,0,0,0,[.006,.006,.007],Rn),n.lathe([[s*.62,o*.17],[s*.75,o*.13],[s*.78,0]],16,0,0,0,e,Ne);let l=(p,_,x,g,d,u,M,w=0)=>{let b=(P,L,E)=>{let S=p+L/P+w*(P-g)/(d-g);return[E,P*Math.cos(S),P*Math.sin(S)]},D=w?3:1;for(let P=0;P<D;P++){let L=xe(g,d,P/D),E=xe(g,d,(P+1)/D),S=xe(_,x,P/D),y=xe(_,x,(P+1)/D),C=xe(u,M,P/D),F=xe(u,M,(P+1)/D),B=(O,W,V)=>[b(O,-W,V-.03),b(O,W,V-.03),b(O,W*.7,V),b(O,-W*.7,V)];n.hull(B(L,S,C),B(E,y,F),e,Ne)}},c=Math.PI*2,h=s*.72,f=s*.86;if(t===0||t===5)for(let p=0;p<5;p++)l(p/5*c,.034,.024,o*.12,o*.95,h,f);if(t===1)for(let p=0;p<5;p++)l(p/5*c,.05,.05,o*.12,o*.93,h,h);if(t===2)for(let p=0;p<11;p++)l(p/11*c,.012,.016,o*.14,o*.95,h,f,.5);if(t===3)for(let p=0;p<6;p++)l(p/6*c-.13,.013,.011,o*.14,o*.95,h,f),l(p/6*c+.13,.013,.011,o*.14,o*.95,h,f);if(t===4)for(let p=0;p<9;p++)l(p/9*c,.009,.009,o*.14,o*.95,h,f,.55),l(p/9*c,.009,.009,o*.14,o*.95,h,f,-.55);return n.geo()}function Fh(i){let t=new Ws,e=i*.74;return t.hull([[0,e*.35,e*.42],[.07,e*.35,e*.42],[.07,e*.42,e*.78],[0,e*.42,e*.78]],[[0,-e*.35,e*.42],[.07,-e*.35,e*.42],[.07,-e*.42,e*.78],[0,-e*.42,e*.78]],[.85,.05,.03],Ne),t.geo()}var Hn="#ff0000",Gn="#0000ff",ps="#000000",Sn="#00ff00",Jm="#003000",oi="#600000";function Oh(i,t,e){let n=_o(i,t.kit),s=()=>{let E=document.createElement("canvas");return E.width=E.height=e,E},r=s(),o=s(),a=r.getContext("2d"),l=o.getContext("2d"),c=e/ms,h=t.col,f=new Ot(h).getHSL({}).l;a.fillStyle=h,a.fillRect(0,0,e,e),l.fillStyle=Hn,l.fillRect(0,0,e,e);let p=[a,l],_=E=>{E(a),E(l)},x=(E,S,y,C,F,B)=>{_(O=>{O.save(),O.beginPath(),O.rect(F[0]*c,F[1]*c,F[2]*c,F[3]*c),O.clip(),O.setTransform(y*c,0,0,C*c,E*c,S*c),O.lineJoin=O.lineCap="round"}),B(),_(O=>O.restore())},g=E=>S=>{S.beginPath(),E.forEach(([y,C],F)=>F?S.lineTo(y,C):S.moveTo(y,C)),S.closePath()},d=(E,S,y)=>{a.fillStyle=S,l.fillStyle=y,_(C=>{g(E)(C),C.fill()})},u=(E,S,y,C)=>{a.strokeStyle=y,C&&(l.strokeStyle=C);for(let F of C?[a,l]:[a])F.lineWidth=S,F.beginPath(),E.forEach(([B,O],W)=>W?F.lineTo(B,O):F.moveTo(B,O)),F.stroke()},M=(E,S,y,C,F)=>{a.fillStyle=C,l.fillStyle=F,_(B=>{B.beginPath(),B.arc(E,S,y,0,7),B.fill()})},w=E=>u(E,.009,"rgba(0,0,0,.75)",oi),b=t.art?f>.7?"#10131a":"#ffffff":h,D=(E,S,y,C)=>Array.from({length:C+1},(F,B)=>E(xe(S,y,B/C)));for(let E of[1,-1])x(2.5,E>0?1.48:2.98,E,-1,[0,E>0?0:1.5,6,1.5],()=>{L("side",E),d([[i.zr+n.Ra,0],[i.zf-n.Ra,0],[i.zf-n.Ra,n.sill+.055],[i.zr+n.Ra,n.sill+.055]],"#0b0c0f",oi);let S=k=>n.belt(k)-0,y=i.doorA,C=i.doorB;w([[y,S(y)],[y+.03,.55],[y-.04,n.sill+.08],[C+.1,n.sill+.08],[C-.04,.5],[C,S(C)]]),i.doors4&&w([[-.08,S(-.08)],[-.08,n.sill+.08]]);for(let k of i.doors4?[.05,C+.12]:[C+.13])d([[k,n.belt(k)-.125],[k+.17,n.belt(k)-.125],[k+.17,n.belt(k)-.1],[k,n.belt(k)-.1]],"#0a0a0c",oi);w([[n.zF-.02,n.belt(n.zF)-.02],[n.zF-.05,n.sill]]),w([[n.zR+.03,n.belt(n.zR)-.02],[n.zR+.05,n.sill]]),u(D(k=>[k,n.belt(k)-.165*(n.belt(k)-n.sill)],n.zR,n.zF,24),.012,"rgba(0,0,0,.22)");let F=k=>n.roof(k)-.075,B=Math.max(n.z0,i.id==="kobold"?-1.62:n.z0+.38),O=n.z1-.22,W=k=>n.belt(k)+.022,V=[...D(k=>[k,W(k)],B,O,20),...D(k=>[k,Math.max(W(k),F(k))],O,B,30)];d(V,"#05070a",Gn),u([...V,V[0]],.016,"#050506",ps);for(let k of i.doors4?[-.08,C+.04]:[C+.06])d([[k-.03,W(k)],[k+.035,W(k)],[k+.005,F(k)+.03],[k-.05,F(k)+.03]],"#08090b",oi);M(i.zr-.05,n.belt(i.zr)-.1,.07,"rgba(0,0,0,.001)",Hn),a.strokeStyle="rgba(0,0,0,.6)",a.lineWidth=.007,a.beginPath(),a.arc(i.zr-.05,n.belt(i.zr)-.095,.06,0,7),a.stroke();let q=i.L/2-i.rcF*.9;d([[q-.08,.5],[q+.02,.5],[q+.02,.525],[q-.08,.525]],"#ff8a00",Jm)});x(2.5,4.1,1,1,[0,3,6,2.2],()=>{L("top",1);let E=i.L/2,S=n.z1+.04;for(let q of[1,-1])w([[S,q*.72],[n.zF-.02,q*.68]]),i.id!=="kobold"&&w([[n.z0+.02,q*.62],[n.zR,q*.66]]);w([[S,-.72],[S,.72]]);for(let q of[1,-1])for(let k=0;k<3;k++)d([[1+k*.09,q*.36],[1.05+k*.09,q*.36],[1.02+k*.09,q*.56],[.97+k*.09,q*.56]],"#08090b",ps);let y=n.roof,C=i.roof[i.roof.length-2][0],F=(q,k)=>n.gx(q,y(q))-k,B=[...D(q=>[q,F(q,.05)],C+.03,n.z1-.02,12),...D(q=>[q,-F(q,.05)],n.z1-.02,C+.03,12)];d(B,"#05070a",Gn),u([...B,B[0]],.02,"#040405",ps);let O=i.roof[2][0]-(i.id==="kobold"?.3:.02),W=n.z0+(i.id==="stilett"?.08:.05),V=[...D(q=>[q,F(q,.07)],W,O,10),...D(q=>[q,-F(q,.07)],O,W,10)];if(d(V,"#05070a",Gn),u([...V,V[0]],.02,"#040405",ps),i.id==="stilett")for(let q=0;q<5;q++){let k=xe(W+.12,O-.1,q/4);d([[k,-.42],[k+.06,-.42],[k+.06,.42],[k,.42]],h,Hn)}d([[O+0,-.05],[O-.12,-.05],[O-.12,.05],[O,.05]],"#ff1010","#004000"),d([[1,-.001],[1,.001],[1.001,0]],h,Hn),E<0&&M(0,0,1,h,Hn)});let P=(E,S)=>{S(E),S(E.map(([y,C])=>[-y,C]))};x(1.2,5.94,1,-.7,[0,5.2,2.45,.8],()=>{L("front",1);let E=i.grille,S=n.sill;d([[-1.1,0],[1.1,0],[1.1,S+.05],[-1.1,S+.05]],"#0a0b0d",oi);let y=C=>{d(C,"#060708",ps);let F=C.map(O=>O[0]),B=C.map(O=>O[1]);a.save(),g(C)(a),a.clip(),a.strokeStyle="#2b2f36",a.lineWidth=.006;for(let O=Math.min(...B);O<Math.max(...B);O+=.035)a.beginPath(),a.moveTo(Math.min(...F),O),a.lineTo(Math.max(...F),O),a.stroke();a.restore(),u([...C,C[0]],.014,"#17191d",oi)};E[0][0]===0?y([...E,...E.slice(1,-1).reverse().map(([C,F])=>[-C,F])]):P(E,y),i.id==="donner"&&(y([[-.6,.42],[.6,.42],[.55,.24],[-.55,.24]]),u([[-.88,.47],[.88,.47]],.03,"#c9ced6",Hn)),i.id!=="donner"&&i.id!=="stilett"&&P([[.6,.36],[.82,.38],[.8,.22],[.66,.2]],y),i.id==="stilett"&&y([[-.26,.24],[.26,.24],[.22,.17],[-.22,.17]]),P(i.head,C=>{d(C,"#0b0d12",Gn);let F=C.reduce((W,V)=>W+V[0],0)/4,B=C.reduce((W,V)=>W+V[1],0)/4,O=Math.min(.055,Math.abs(C[0][1]-C[3][1])*.38);if(i.ring)M(F,B,.075,"#dfe8ff",Sn),M(F,B,.056,"#0b0d12",Gn),M(F,B,.036,"#fff",Sn);else for(let W of[-.12,.05])M(F+Math.sign(F)*W,B+.012+W*(C[1][1]-C[0][1])/.4,O,"#ffffff",Sn);u([...C,C[0]],.012,"#050505",ps)}),i.drl&&P(i.drl,C=>u(C,.02,"#cfe6ff",Sn)),d([[-.24,.33],[.24,.33],[.24,.445],[-.24,.445]],"#e9edf2","#200000"),a.save(),a.scale(1,-1/.7),a.fillStyle="#10131a",a.font="900 .085px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(t.tag||"NITRO",0,-.387*.7),a.restore()}),x(3.7,5.94,1,-.7,[2.5,5.2,2.45,.8],()=>{L("rear",1);let E=-i.L/2+.2,S=n.deck(E)-.09,y="#ff1414";if(d([[-.72,0],[.72,0],[.62,n.sill+.17],[-.62,n.sill+.17]],"#0a0b0d",oi),w([[-.7,S+.05],[-.64,.52],[.64,.52],[.7,S+.05]]),i.tl==="round"){d([[-.86,S+.02],[.86,S+.02],[.84,S-.17],[-.84,S-.17]],"#07080a",Gn);for(let C of[.72,.5])P([[C,S-.075]],([F])=>{M(F[0],F[1],.075,y,Sn),M(F[0],F[1],.045,"#300",Gn),M(F[0],F[1],.024,y,Sn)})}if(i.tl==="block"&&P([[.5,S+.02],[.86,S+.03],[.84,S-.16],[.56,S-.14]],C=>{d(C,"#3a0205",Gn),u([C[0],C[1],C[2]],.035,y,Sn),u([[C[0][0]*1.12,S-.07],[C[1][0]*.93,S-.07]],.03,y,Sn)}),i.tl==="bars"){d([[-.86,S+.03],[.86,S+.03],[.84,S-.17],[-.84,S-.17]],"#08090b",oi);for(let C of[.42,.57,.72])P([[C-.05,S+.01],[C+.05,S+.01],[C+.05,S-.145],[C-.05,S-.145]],F=>d(F,y,Sn))}i.tl==="strip"&&(d([[-.88,S+.01],[.88,S+.01],[.86,S-.13],[-.86,S-.13]],"#07080a",Gn),u([[-.84,S-.03],[.84,S-.03]],.028,y,Sn),P([[.52,S-.095],[.8,S-.095]],C=>u(C,.026,y,Sn))),d([[-.26,.44],[.26,.44],[.26,.56],[-.26,.56]],"#e9edf2","#200000"),a.save(),a.scale(-1,-1/.7),a.fillStyle="#10131a",a.font="900 .085px Arial",a.textAlign="center",a.textBaseline="middle",a.fillText(t.tag||"NITRO",0,-.5*.7),a.restore()});function L(E,S){let y=i.L/2,C=t.art,F=(O,W)=>d(O,W,Hn),B=(O,W,V,q=0)=>{M(O,W,V,f>.7?"#10131a":"#fff",Hn),a.save(),a.translate(O,W),E==="top"?a.rotate(Math.PI/2):a.scale(S,-1),a.fillStyle=f>.7?"#fff":"#10131a",a.font=`900 italic ${V*1.35}px Arial`,a.textAlign="center",a.textBaseline="middle",a.fillText(t.num||"7",0,V*.06),a.restore()};if(C===1){if(E==="side"){let O=W=>n.sill+.12;F([[i.zr,O()],[i.zf,O()],[i.zf,O()+.05],[i.zr,O()+.05]],b),F([[-y,.6],[.4,.5],[.2,.62],[-y,.74]],b),F([[.5,.495],[.75,.485],[.56,.6],[.32,.61]],b)}E==="top"&&(F([[-y,.2],[y,.26],[y,.36],[-y,.46]],b),F([[-y,.12],[y,.2],[y,.225],[-y,.16]],b))}if(C===2){if(E==="top")for(let O of[1,-1])F([[-y,O*.08],[y,O*.08],[y,O*.32],[-y,O*.32]],b),F([[-y,O*.35],[y,O*.35],[y,O*.37],[-y,O*.37]],b);if(E==="front"||E==="rear")for(let O of[1,-1])F([[O*.08,0],[O*.32,0],[O*.32,1.2],[O*.08,1.2]],b)}if(C===3){let O=f>.7?"#1040e0":"#ffffff",W="#e8112d";E==="side"&&(F([[-y,0],[-.9,0],[.1,1.3],[-y,1.3]],O),F([[-.8,0],[-.55,0],[.45,1.3],[.2,1.3]],W),B(.08,.56,.2)),E==="top"&&(F([[-y,-1],[-.6,-1],[-1.2,1],[-y,1]],O),F([[-.5,-1],[-.28,-1],[-.88,1],[-1.1,1]],W),B(1.3,0,.26)),E==="rear"&&F([[-1,0],[1,0],[1,1.2],[-1,1.2]],O)}if(C===4){let O=(E==="top"?[["#ff2a00",1],["#ff8a00",.8],["#ffe14a",.55]]:[["#ff2a00",1],["#ff8a00",.8],["#ffe14a",.55]]).map(([W,V])=>[new Ot(h).getHSL({}).h>.03&&new Ot(h).getHSL({}).h<.17&&f>.2?{"#ff2a00":"#141414","#ff8a00":"#2c2c30","#ffe14a":"#e01010"}[W]:W,V]);for(let[W,V]of O){if(E==="side"){let q=[[y,1.2],[y,0]],k=5;for(let tt=0;tt<k;tt++){let nt=xe(.2,.78,tt/(k-1)),st=y-V*(1.5+1.1*Math.abs(Math.sin(tt*2.3+1)));q.push([y-V*.9,nt-.07],[st,nt+.02],[y-V*1,nt+.03],[y-V*.75,nt+.065])}a.fillStyle=W,l.fillStyle=Hn,g(q)(a),a.fill()}if(E==="top"){let q=[[y,-1],[y,1]];for(let k=0;k<7;k++){let tt=xe(.85,-.85,k/6);q.push([y-V*.6,tt+.1],[y-V*(1.1+.55*Math.abs(Math.cos(k*1.9))),tt],[y-V*.65,tt-.06])}a.fillStyle=W,g(q)(a),a.fill()}E==="front"&&(a.fillStyle=O[Math.min(2,1)][0],a.fillRect(-1.2,0,2.4,1.2))}}if(C===5){let O=["#ff2bd6","#00e5ff","#10131a","#ffffff"],W=7,V=()=>(W=W*16807%2147483647)/2147483647;if(E==="side"||E==="top")for(let q=0;q<26;q++){let k=-y+V()**1.5*i.L*.75,tt=E==="side"?.2+V()*.75:-.9+V()*1.8,nt=.05+V()*.2;a.fillStyle=O[q%4],a.beginPath();for(let st=0;st<9;st++){let Rt=st/9*6.283,Ht=nt*(.55+V()*.7);a.lineTo(k+Math.cos(Rt)*Ht*1.7,tt+Math.sin(Rt)*Ht)}a.closePath(),a.fill()}E==="rear"&&(a.fillStyle=O[0],a.fillRect(-1.2,.3,2.4,.1))}}return[r,o]}var Mo=[{px:13e5,ms:2,rf:.3},{px:21e5,ms:4,rf:.35},{px:32e5,ms:4,rf:.35},{px:5e6,ms:4,rf:.35},{px:84e5,ms:4,rf:.35}],xo=1600,vo=class{constructor(t){let e=this.r=new Hr({canvas:t,antialias:!1,alpha:!1,stencil:!1,depth:!1,powerPreference:"high-performance"});e.autoClear=!1,e.toneMapping=En,e.outputColorSpace=ni,e.info.autoReset=!1,e.debug.checkShaderErrors=location.hostname==="localhost",this.q=2,this.env={value:null};let n=o=>new Te({vertexShader:wh,fragmentShader:o,depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},px:{value:new Pt},rect:{value:new me(0,0,1,1)},fx:{value:new me},bloom:{value:.55},sharp:{value:0},asp:{value:1},fade:{value:1}}});this.mB=n("uniform sampler2D a; uniform vec2 px; varying vec2 u; void main(){ vec3 c = texture2D(a, u + px * vec2(-1., -1.)).rgb + texture2D(a, u + px * vec2(1., -1.)).rgb + texture2D(a, u + px * vec2(-1., 1.)).rgb + texture2D(a, u + px).rgb; c = min(c * .25, vec3(12.)); float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(.55, 1.5, l), 1.); }"),this.mD=n("uniform sampler2D a; uniform vec2 px; varying vec2 u; void main(){ gl_FragColor = (texture2D(a, u) * 4. + texture2D(a, u + px) + texture2D(a, u - px) + texture2D(a, u + vec2(px.x, -px.y)) + texture2D(a, u + vec2(-px.x, px.y))) / 8.; }"),this.mU=n("uniform sampler2D a, b; uniform vec2 px; varying vec2 u; void main(){ vec4 c = texture2D(a, u + vec2(px.x, 0.) * 2.) + texture2D(a, u - vec2(px.x, 0.) * 2.) + texture2D(a, u + vec2(0., px.y) * 2.) + texture2D(a, u - vec2(0., px.y) * 2.) + 2. * (texture2D(a, u + px) + texture2D(a, u - px) + texture2D(a, u + vec2(px.x, -px.y)) + texture2D(a, u + vec2(-px.x, px.y))); gl_FragColor = c / 12. * .85 + texture2D(b, u); }"),this.mF=n(Th);let s=new we;s.setAttribute("position",new re([-1,-1,0,3,-1,0,-1,3,0],3)),s.setAttribute("uv",new re([0,0,2,0,0,2],2)),this.fs=new ce(s,this.mF),this.fs.frustumCulled=!1,this.fsS=new Ti,this.fsS.add(this.fs),this.oc=new Os(-1,1,1,-1,0,1);let r=new to;r.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.iP=new cs(new Float32Array(xo*4),4),this.iC=new cs(new Float32Array(xo*4),4),this.iK=new cs(new Float32Array(xo*2),2);for(let o of[this.iP,this.iC,this.iK])o.setUsage(dh);r.setAttribute("iP",this.iP),r.setAttribute("iC",this.iC),r.setAttribute("iK",this.iK),this.sprites=new ce(r,Sh()),this.sprites.frustumCulled=!1,this.sprites.renderOrder=20,this.geos=new Map,this.W=this.H=2,this.cam=new ke(50,1,.15,1500),this.vc=new ke,this.rotM=new _e}size(t,e){this.W=t,this.H=e;let n=Math.min(devicePixelRatio||1,3.2);this.pw=Math.max(2,Math.round(t*n)),this.ph=Math.max(2,Math.round(e*n)),this.r.setPixelRatio(1),this.r.setSize(this.pw,this.ph,!1),this.targets()}setQ(t){this.q=t,this.targets()}targets(){this.free();let t=Mo[this.q],e=Math.min(1,Math.sqrt(t.px/(this.pw*this.ph))),n=Math.round(this.pw*e),s=Math.round(this.ph*e);this.f=e,this.r.getContext().getExtension("EXT_color_buffer_float");let o=!/SwiftShader|llvmpipe/i.test("")&&this.packed!==!1,a=(f,p,_={})=>new vn(Math.max(1,f),Math.max(1,p),{type:ei,format:o?so:qe,internalFormat:o?"R11F_G11F_B10F":null,minFilter:Ve,magFilter:Ve,generateMipmaps:!1,depthBuffer:!1,..._});this.rt=a(n,s,{depthBuffer:!0,samples:t.ms}),this.rr=a(Math.round(n*t.rf),Math.round(s*t.rf),{depthBuffer:!0}),this.mip=[];let l=n>>1,c=s>>1,h=Math.max(4,Math.round(Math.log2(s/9))-1);for(let f=0;f<h;f++)l>>=1,c>>=1,this.mip.push([a(l,c),a(l,c)]);ii.rTex.value=this.rr.texture}free(){for(let t of[this.rt,this.rr,...(this.mip||[]).flat()])t&&t.dispose()}geo(t,e){return this.geos.has(t)||this.geos.set(t,e()),this.geos.get(t)}car(t,e,n=2048){let s=Ye[t],r=new ln,o=Vl(this.env),a=new Ot(e.col).toArray(),l=[t,e.kit,e.wing,e.col].join(),c=new ce(this.geo("b"+l,()=>Uh(s,{...e,rgb:a})),o),[h,f]=Oh(s,e,n),p=[h,f].map((C,F)=>{let B=new hs(C);return F||(B.colorSpace=De),B.anisotropy=8,B});o.uniforms.map.value=p[0],o.uniforms.mat.value=p[1];let _=new ln;_.add(c),r.add(_);let x=Vl(this.env),g=this.geo("w"+t+","+e.rim,()=>Nh(s.R,e.rim)),d=this.geo("c"+t,()=>Fh(s.R)),u=[],M=[0,.02,.07][e.kit];for(let[C,F]of[[s.zf,1],[s.zf,-1],[s.zr,1],[s.zr,-1]]){let B=new ln;B.position.set(F*(s.W-.115+M),s.R,C),F<0&&(B.rotation.y=Math.PI);let O=new ce(g,x),W=new ce(d,x);O.rotation.order="YXZ",B.add(O,W),F<0&&(W.rotation.x=Math.PI),r.add(B),u.push({h:B,w:O,k:F,f:C>0})}let w=bh(),b=new hn(9,30);b.rotateX(-Math.PI/2),b.translate(0,.035,8.5);let D=new ce(b,w);D.layers.set(1),D.renderOrder=3,w.uniforms.halfS.value.set(s.W+M,s.L/2),w.uniforms.glow.value.set(go[e.glow]).multiplyScalar(1.3),r.add(D);let P=_o(s,e.kit),L=s.head.reduce((C,F)=>[C[0]+F[0]/4,C[1]+F[1]/4],[0,0]),E=Yl(s),S={g:r,tilt:_,m:o,wm:x,gm:w,wheels:u,c:s,o:e,spin:0,head:[L[0],L[1],s.L/2-s.rcF*.25],tail:[.68,P.deck(-s.L/2+.2)-.16,-s.L/2-.02],ex:E.map(C=>[C,P.sill+.13,-s.L/2+.02]),dispose(){r.removeFromParent();for(let C of p)C.dispose();o.dispose(),x.dispose(),w.dispose(),b.dispose()},pose(C){r.position.set(C.x,0,C.z),r.rotation.y=C.h,_.rotation.set(-(C.pitch||0),0,C.roll||0,"YXZ"),_.position.y=(C.lift||0)+(C.pitch>.03?Math.sin(C.pitch)*-s.zr:0),S.spin=C.spin;for(let B of u)B.w.rotation.x=B.k*C.spin*(B.f,1)%6.283,B.h.rotation.y=(B.k<0?Math.PI:0)+(B.f&&C.steer||0),B.h.position.y=s.R+(B.f&&C.pitch>.03?Math.sin(C.pitch)*(s.zf-s.zr):0);let F=C.brake?1:0;o.uniforms.brake.value=w.uniforms.brake.value=F},lampAt(C,F,B,O){let W=o.uniforms.lamp.value;W.set(B?(F%C.lampS+C.lampS)%C.lampS:0,B?6.2:0,C.lampS,7.6);for(let V of[o,x])V.uniforms.lamp.value.copy(W),V.uniforms.amb.value=O,V.uniforms.ax.value.set(Math.sin(y),0,Math.cos(y)),V.uniforms.lampC.value.set(C.th.lamp)}},y=0;return S.dir=C=>{y=C},S}capture(t,e,n,s){let r=new Fs(256,{type:ei,generateMipmaps:!0,minFilter:an}),o=new Ns(.3,900,r);o.position.set(e,n,s),o.children.forEach(l=>l.layers.enable(1)),ii.rOn.value=0;let a=this.sprites.visible;this.sprites.visible=!1,o.update(this.r,t),this.sprites.visible=a,this.envT&&this.envT.dispose(),this.envT=r,this.env.value=r.texture}proj(t){let e=this.cam,n=this.W*t.rect[2],s=this.H*t.rect[3],r=t.ang%2,o=r?s:n,a=r?n:s;e.fov=t.fov,e.aspect=o/a,e.near=.15,e.far=1500,e.position.copy(t.pos),e.up.set(0,1,0),e.lookAt(t.look),t.rollZ&&e.rotateZ(t.rollZ),e.updateMatrixWorld(),e.updateProjectionMatrix();let l=-t.ang*Math.PI/2,c=Math.round(Math.cos(l)),h=Math.round(Math.sin(l));this.rotM.set(c,-h,0,0,h,c,0,0,0,0,1,0,0,0,0,1),e.projectionMatrix.premultiply(this.rotM),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.layers.enableAll();let f=this.vc;f.position.copy(t.pos),f.position.y*=-1;let p=t.look.clone();p.y*=-1,f.up.set(0,1,0),f.lookAt(p),t.rollZ&&f.rotateZ(-t.rollZ),f.updateMatrixWorld(),f.near=.15,f.far=1500,f.projectionMatrix.copy(e.projectionMatrix),f.projectionMatrixInverse.copy(e.projectionMatrixInverse),f.layers.set(0),f.matrixWorldInverse.copy(f.matrixWorld).invert(),t.lw=o,t.lh=a,ii.rMat.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),ii.rRect.value.set(...t.rect)}region(t,e){let n=Math.round(e.rect[0]*t.width),s=Math.round(e.rect[1]*t.height),r=Math.round((e.rect[0]+e.rect[2])*t.width)-n,o=Math.round((e.rect[1]+e.rect[3])*t.height)-s;t.viewport.set(n,s,r,o),t.scissor.set(n,s,r,o),t.scissorTest=!0}setSprites(t){let e=Math.min(t.length,xo),n=this.iP.array,s=this.iC.array,r=this.iK.array;for(let o=0;o<e;o++){let a=t[o];n[o*4]=a[0],n[o*4+1]=a[1],n[o*4+2]=a[2],n[o*4+3]=a[3],s[o*4]=a[4],s[o*4+1]=a[5],s[o*4+2]=a[6],s[o*4+3]=a[7]||0,r[o*2]=a[8]||0,r[o*2+1]=a[9]||0}this.iP.needsUpdate=this.iC.needsUpdate=this.iK.needsUpdate=!0,this.sprites.geometry.instanceCount=e}render(t,e){let n=this.r;co.value=e,n.info.reset(),ii.rOn.value=0,n.setRenderTarget(this.rr),this.rr.scissorTest=!1,this.rr.viewport.set(0,0,this.rr.width,this.rr.height),n.setRenderTarget(this.rr),n.clear();for(let o of t)o.before&&o.before(),o.scene.add(this.sprites),this.proj(o),this.region(this.rr,o),n.setRenderTarget(this.rr),n.render(o.scene,this.vc);ii.rOn.value=1,this.rt.scissorTest=!1,this.rt.viewport.set(0,0,this.rt.width,this.rt.height),n.setRenderTarget(this.rt),n.clear();for(let o of t)o.before&&o.before(),o.scene.add(this.sprites),this.proj(o),this.region(this.rt,o),n.setRenderTarget(this.rt),n.render(o.scene,this.cam);n.setRenderTarget(null),this.pass(this.mB,this.rt,null,this.mip[0][0]);for(let o=1;o<this.mip.length;o++)this.pass(this.mD,this.mip[o-1][0],null,this.mip[o][0]);let s=this.mip[this.mip.length-1][0];for(let o=this.mip.length-2;o>=0;o--)this.pass(this.mU,s,this.mip[o][0],this.mip[o][1]),s=this.mip[o][1];let r=this.mF.uniforms;r.a.value=this.rt.texture,r.b.value=s.texture,r.px.value.set(1/this.rt.width,1/this.rt.height),r.sharp.value=this.f<.98?.55:0,r.bloom.value=1.5/this.mip.length,this.fs.material=this.mF,n.setRenderTarget(null),n.setScissorTest(!0);for(let o of t){let a=Math.round(o.rect[0]*this.pw),l=Math.round(o.rect[1]*this.ph),c=Math.round((o.rect[0]+o.rect[2])*this.pw)-a,h=Math.round((o.rect[1]+o.rect[3])*this.ph)-l;n.setScissor(a,l,c,h),n.setViewport(0,0,this.pw,this.ph),r.rect.value.set(...o.rect),r.asp.value=o.rect[2]*this.W/(o.rect[3]*this.H),r.fx.value.set(0,0,o.blur||0,o.nos||0),r.fade.value=o.fade??1,n.render(this.fsS,this.oc)}n.setScissorTest(!1)}pass(t,e,n,s){t.uniforms.a.value=e.texture,t.uniforms.b.value=n&&n.texture,t.uniforms.px.value.set(1/e.width,1/e.height),this.fs.material=t,this.r.setRenderTarget(s),this.r.render(this.fsS,this.oc)}dispose(){this.free(),this.envT&&this.envT.dispose();for(let t of this.geos.values())t.dispose();Ah(),this.r.dispose(),this.r.forceContextLoss()}},yo=class{constructor(){let t=this.s=new Ti,e=fo(),n=(h,f,p=1,_=0,x=0,g=0)=>{let d=new ce(h,new cn({color:new Ot(f).multiplyScalar(p)}));return d.position.set(_,x,g),t.add(d),d},s=(h,f,p,_,x,g,d,u)=>n(new Cn(h,f,p),_,x,g,d,u);this.floor=Vs(e.nz);let r=this.floor.uniforms;r.base.value.set("#15161c"),r.wet.value=.55,r.sky.value.set("#0a0a14");let o=new hn(60,60);o.rotateX(-Math.PI/2),o.setAttribute("road",new Ie(new Float32Array(12),3));let a=new ce(o,this.floor);a.layers.set(1),t.add(a),t.background=new Ot("#07080d");for(let h=0;h<4;h++){let f=h*Math.PI/2,p=n(new hn(30,9),["#10111b","#0d0f18","#10111b","#0d0f18"][h],1,Math.sin(f)*13,4.5,Math.cos(f)*13);p.rotation.y=f+Math.PI}s(30,.2,30,"#050508",1,0,9,0);let l=(h,f,p,_,x,g,d,u)=>s(_,x,g,d,u,h,f,p);for(let h of[-4.6,-1.5,1.5,4.6])l(h,6.6,0,.35,.08,9,"#f4f7ff",5);for(let h of[-12.7,12.7])for(let f=0;f<5;f++){let p=-9+f*4.5;l(p-1.6,3,h,.09,4.4,.09,f%2?"#ff2bd6":"#00d8ff",2.4),l(p+1.6,3,h,.09,4.4,.09,f%2?"#ff2bd6":"#00d8ff",2.4),l(p,5.2,h,3.3,.09,.09,f%2?"#ff2bd6":"#00d8ff",2.4)}for(let h of[-12.7,12.7])for(let f=0;f<5;f++)l(h,1+f*1.3,0,.09,.09,22,["#ff7a1a","#ffb060"][f%2],f===4?2.4:1.4);for(let[h,f]of[[-9.5,-10.5],[-7.6,-10.8],[9.6,-10.4],[9.8,9.8],[-9.6,10]])for(let p=0;p<4;p++){let _=n(new Qr(.42,.19,10,24),"#191b22",1,h,.2+p*.37,f);_.rotation.x=Math.PI/2}for(let h=0;h<4;h++){s(2.2,1.9,.9,["#a01020","#1c2a70","#a01020","#303440"][h],.5,-4.5+h*3,.95,-12);for(let f=0;f<4;f++)s(2,.05,.05,"#c8ccd8",.6,-4.5+h*3,.45+f*.42,-11.52)}let c=n(new Jr(3.05,3.15,72),"#00d8ff",3.5,0,.03,0);c.rotation.x=-Math.PI/2,c.layers.set(1),this.ring=c}fog(){bn.fogC.value.set("#07080d"),bn.fogD.value=.004}dispose(){this.s.traverse(t=>{t.geometry&&t.material&&!t.isInstancedMesh&&t.geometry.type!=="InstancedBufferGeometry"&&(t.geometry.dispose(),t.material.dispose())})}};var rn=1/120,dn=(i,t,e)=>Math.max(t,Math.min(e,i)),Ri=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ii=(i,t)=>1-Math.exp(-i*t),zh=[{id:"motor",n:"Motor",d:"mehr H\xF6chsttempo"},{id:"turbo",n:"Turbo",d:"mehr Beschleunigung"},{id:"nitro",n:"NOS",d:"gr\xF6\xDFerer Tank, mehr Schub"},{id:"gear",n:"Getriebe",d:"schneller schalten"},{id:"tyre",n:"Reifen",d:"mehr Haftung"}],Bh=[400,900,1800,3500],qs=4;function Ys(i,t){let e=i.stat,n=s=>t&&t[s]||0;return{v:e.v*(1+.045*n(0)),a:e.a*(1+.075*n(1)+.02*n(0)),g:e.g*(1+.05*n(4)),nos:1+.25*n(2),nosP:1+.12*n(2),shift:.26-.045*n(3),tyre:n(4),gear:n(3)}}var _s=[.2,.33,.47,.63,.81,1.02],bo=class{constructor(t,e,n,s=()=>{}){this.tr=t,this.opt=n,this.emit=s,this.t=0,this.go=!1,this.over=0,this.total=t.len*n.laps,this.c=e.map((a,l)=>{let c=Math.floor(l/2),h=-9-c*9-l%2*3,f=t.at(h,l%2?3:-3);return{i:l,st:a.stat,human:a.human,x:f.x,z:f.z,h:f.h,vx:0,vz:0,v:0,vr:0,steer:0,nos:.35,nosOn:0,drift:0,slip:0,seg:t.ix(Math.round(h/t.ds)),prog:h,lat:l%2?3:-3,lap:0,best:0,lt:0,fin:0,place:l+1,brake:!1,gear:0,rpm:.2,hit:0,wrong:0,stuck:0,line:l*37%7-3,lineT:0,skill:1,top:0,dt:0,inp:{st:0,gas:1,brake:0,nos:0}}});let r=n.level,o=0;for(let a of this.c)a.human||(a.skill=[.8,.9,.985][r]-o++*[.025,.018,.012][r]);if(this.pick=[],t.closed)for(let a=70,l=0;a<t.len-40;a+=130,l++){let c=t.at(a,[-4,0,4,0][l%4]);this.pick.push({x:c.x,z:c.z,t:0})}}bot(t){let e=this.tr,n=t.v,s=t.inp,r=this.opt;t.lineT-=rn*4,t.lineT<0&&(t.lineT=6+(t.i*13+this.t*7)%9,t.line=Math.sin(this.t*1.7+t.i*2.4)*3.4);let o=e.curv(t.prog+14+n*.55),a=dn(t.line*.7+dn(o*170,-4.4,4.4),-e.hw+2,e.hw-2);for(let x of this.c)if(x!==t){let g=this.gap(x,t);g>0&&g<9+Math.max(0,n-x.v)*.9&&Math.abs(x.lat-t.lat)<2.4&&(a=x.lat+(x.lat>0?-3.4:3.4))}let l=e.at(t.prog+7+n*.38,a),c=Ri(Math.atan2(l.x-t.x,l.z-t.z)-t.h);s.st=dn(-c*3.2,-1,1);let h=999;for(let x=4;x<110;x+=7){let g=Math.abs(e.curv(t.prog+x)),d=Math.sqrt(t.st.g*1.05*t.skill/Math.max(g,1e-4));h=Math.min(h,Math.sqrt(d*d+2*20*x*.8))}let f=this.c.filter(x=>x.human&&!x.fin),p=1;if(f.length){let x=t.prog-Math.max(...f.map(g=>g.prog));p=dn(1-x*.0011,[.86,.9,.95][r.level],[1.03,1.06,1.08][r.level])}let _=t.st.v*t.skill*p;s.gas=n<Math.min(h,_)?1:0,s.brake=n>h*1.06?1:0,s.nos=t.nos>.45&&h>200&&Math.abs(o)<.004&&r.level>0||t.nosOn>0&&t.nos>.05?1:0}gap(t,e){return t.prog-e.prog}step(){let t=this.tr,e=rn;this.go&&(this.t+=e);for(let o of this.c){(!o.human||o.fin)&&this.bot(o);let a=o.inp,l=o.st,c=[Math.sin(o.h),Math.cos(o.h)],h=[-c[1],c[0]],f=o.vx*c[0]+o.vz*c[1],p=o.vx*h[0]+o.vz*h[1];if(!this.go){o.rpm+=((a.gas?.72+.2*Math.sin(Km(this,o)):.2)-o.rpm)*Ii(6,e),o.steer+=(a.st-o.steer)*Ii(9,e);continue}o.steer+=(a.st-o.steer)*Ii(o.human?11:9,e);let _=Math.max(f,0),x=a.brake&&Math.abs(o.steer)>.35&&_>14;x?o.drift=Math.min(1,o.drift+e*5):o.drift=Math.max(0,o.drift-e*(Math.abs(o.steer)>.3&&!a.brake?1.1:2.6));let g=l.g*(1+.35*o.drift),u=-(o.steer*Math.min(_/5.5,g/Math.max(_,7),2.3)*(1+.28*o.drift))*e;if(o.human&&this.opt.assist&&_>5){let nt=t.at(o.prog,0),st=Ri(nt.h-o.h),Rt=(1-Math.min(1,Math.abs(o.steer)*1.6))*.8;u+=dn(st,-.5,.5)*Rt*e;let Ht=t.hw-1.6-Math.abs(o.lat);Ht<1.6&&Math.sign(o.lat)*-Math.sin(Ri(o.h-nt.h))>-.02&&(u+=Math.sign(o.lat)*(1.6-Ht)*.2*e*Math.min(1,_/20))}o.h=Ri(o.h+u),p*=Math.exp(-e*(9.5-6.6*o.drift));let M=a.nos&&o.nos>.01&&!o.fin;M?(o.nosOn||this.emit("nos",o),o.nosOn=Math.min(1,o.nosOn+e*6),o.nos=Math.max(0,o.nos-e*.36/l.nos)):(o.nosOn=Math.max(0,o.nosOn-e*3),o.nos=Math.min(1,o.nos+e*.022));let w=l.v*(1+.2*o.nosOn*l.nosP),b=f/w,D=0;a.gas?D=b<1?l.a*(1.25-.25*b)*(1-b*b*b):-5*(b-1)*10:D=-2.6-f*.05,M&&(D+=9.5*l.nosP),a.brake&&(D-=x||o.drift>.3?7:26),o.slip>.3&&(D+=2.6*o.slip),D-=Math.abs(o.steer)*_*.022,f=Math.max(a.brake&&f<.5?0:-3,f+D*e),f<0&&a.gas&&(f+=6*e),o.drift>.5&&_>15&&!M&&(o.nos=Math.min(1,o.nos+e*.13));let P=[Math.sin(o.h),Math.cos(o.h)],L=[-P[1],P[0]],E=dn(1-0*e,0,1),S=o.vx,y=o.vz;if(o.vx=P[0]*f+L[0]*p,o.vz=P[1]*f+L[1]*p,o.drift>.02){let nt=.55*o.drift,st=S+c[0]*D*e,Rt=y+c[1]*D*e,Ht=Math.hypot(st,Rt)||1,K=Math.hypot(o.vx,o.vz),lt=o.vx*(1-nt)+st/Ht*K*nt,pt=o.vz*(1-nt)+Rt/Ht*K*nt,ut=Math.hypot(lt,pt)||1,Ft=Math.exp(-e*3.4);lt=o.vx+(lt-o.vx)*Ft,pt=o.vz+(pt-o.vz)*Ft;let Gt=K/(Math.hypot(lt,pt)||1);o.vx=lt*Gt*E,o.vz=pt*Gt}o.x+=o.vx*e,o.z+=o.vz*e,o.v=Math.hypot(o.vx,o.vz),o.vr=o.vx*L[0]+o.vz*L[1],o.brake=!!a.brake,o.top=Math.max(o.top,o.v);let C=t.locate(o.x,o.z,o.seg),F=o.seg;o.seg=C.i,o.lat=C.lat;let B=C.i-F;B>t.n/2&&(B-=t.n),B<-t.n/2&&(B+=t.n),o.base=(o.base??Math.round(o.prog/t.ds))+B,o.prog=o.base*t.ds+(C.s-C.i*t.ds),o.lt+=e;let O=Math.floor(o.prog/t.len);O>o.lap?(O>0&&((!o.best||o.lt<o.best)&&(o.best=o.lt),this.emit("lap",o,o.lt)),o.lap=O,o.lt=0,O>=this.opt.laps&&!o.fin&&(o.fin=this.t,this.emit("finish",o))):o.prog>0&&o.lap===0&&o.lt>this.t&&(o.lt=this.t);let W=t.hw-.35;if(Math.abs(o.lat)>W){let nt=Math.sign(o.lat),st=-C.tz*nt,Rt=C.tx*nt,Ht=Math.abs(o.lat)-W,K=o.vx*st+o.vz*Rt;if(o.x-=st*Ht,o.z-=Rt*Ht,o.lat=nt*W,K>0){o.vx-=st*K*1.25,o.vz-=Rt*K*1.25;let lt=Math.exp(-K*.05)*(1-.8*e);o.vx*=lt,o.vz*=lt,K>2.5?this.emit("wall",o,K,nt):o.v>10&&this.emit("scrape",o,K,nt);let pt=Math.atan2(C.tx,C.tz),ut=Ri(pt-o.h);Math.abs(ut)<1.5&&(o.h=Ri(o.h+ut*Math.min(1,.12+e*9)))}}let V=Math.abs(Ri(Math.atan2(C.tx,C.tz)-o.h))>1.9||o.v<2&&a.gas&&this.t>4;if(o.wrong=V?o.wrong+e:0,o.wrong>1.6){let nt=t.at(o.prog,dn(o.lat,-3,3));Object.assign(o,{x:nt.x,z:nt.z,h:nt.h,vx:nt.tx*12,vz:nt.tz*12,drift:0,wrong:0}),this.emit("reset",o)}let q=o.v/(l.v*1.05),k=0;for(;k<5&&q>_s[k]*.96;)k++;k!==o.gear&&(k>o.gear&&this.emit("gear",o),o.gear=k);let tt=k?_s[k-1]*.72:0;o.rpm+=(dn(.35+.62*((q-tt)/(_s[k]-tt)),.2,1)*(a.gas?1:.8)-o.rpm)*Ii(14,e);for(let nt of this.pick)nt.t<=0&&Math.hypot(nt.x-o.x,nt.z-o.z)<2.3&&(nt.t=6,o.nos=Math.min(1,o.nos+.34),this.emit("pick",o))}if(!this.go)return;for(let o of this.pick)o.t>0&&(o.t-=e);let n=this.c;for(let o=0;o<n.length;o++){let a=n[o],l=0;for(let c of n)if(c!==a){let h=this.gap(c,a);h>4&&h<26&&Math.abs(c.lat-a.lat)<1.6&&a.v>25&&(l=1)}l&&a.slip<.3&&a.slip+e*1.2>=.3&&this.emit("slip",a),a.slip=dn(a.slip+(l?e*1.2:-e*1.5),0,1);for(let c=o+1;c<n.length;c++){let h=n[c];if(!((a.x-h.x)**2+(a.z-h.z)**2>36))for(let f of[1.15,-1.15])for(let p of[1.15,-1.15]){let _=a.x+Math.sin(a.h)*f,x=a.z+Math.cos(a.h)*f,g=h.x+Math.sin(h.h)*p,d=h.z+Math.cos(h.h)*p,u=g-_,M=d-x,w=Math.hypot(u,M)||.01;if(w<1.95){let b=u/w,D=M/w,P=(1.95-w)/2;a.x-=b*P,a.z-=D*P,h.x+=b*P,h.z+=D*P;let L=(a.vx-h.vx)*b+(a.vz-h.vz)*D;if(L>0){let E=L*.6;a.vx-=b*E,a.vz-=D*E,h.vx+=b*E,h.vz+=D*E,L>1.5&&this.emit("bump",a,L,h,(_+g)/2,(x+d)/2)}}}}}let s=[...n].sort((o,a)=>o.fin&&a.fin?o.fin-a.fin:o.fin?-1:a.fin?1:a.prog-o.prog);s.forEach((o,a)=>o.place=a+1),n.filter(o=>o.human).every(o=>o.fin)&&(this.over+=e),this.rank=s}};function Km(i,t){return i.idle=(i.idle||0)+rn,i.idle*9+t.i*2}var wn=[.62,.86],gs=[.58,.8],Pi=[.86,.965],So=class{constructor(t,e,n=()=>{}){this.opt=e,this.emit=n,this.ph="burn",this.t=0,this.tree=0,this.clock=0,this.over=0,this.go=0,this.wait=1+Math.random()*.9,this.c=t.map((s,r)=>({i:r,st:s.stat,human:s.human,name:s.name,lane:r?1:-1,s:-16,v:0,a:0,rpm:.2,gear:0,gasOn:0,heat:.15,tyre:0,out:0,foul:0,react:0,lock:0,shiftT:0,boost:0,spinT:0,nos:1,nosOn:0,nosN:Math.min(3,1+Math.floor((s.stat.nos-1)/.5+.01)),et:0,trap:0,perf:0,msg:"",limT:0,wheel:0,smoke:0,ai:s.human?null:{r:[.55,.36,.2][e.level]+Math.random()*.16,q:[.55,.78,.94][e.level],at:0,n:0},inp:{gas:0}}))}tap(t,e){if(e==="nos"){t.out&&!t.et&&t.nosN>0&&t.nosOn<=0&&(t.nosN--,t.nosOn=1.7,t.gear===0?(t.spinT=.7,this.say(t,"Zu fr\xFCh! Reifen drehen durch",0)):this.say(t,"NOS!",2),this.emit("nos",t));return}if(this.ph==="burn")return;if(!t.out){if(this.ph!=="tree"&&this.ph!=="run")return;if(!this.go){t.foul||(t.foul=1,t.lock=.75,this.say(t,"Fehlstart! +0,75 s",0),this.emit("foul",t));return}if(t.lock>0)return;this.launch(t);return}if(t.et||t.gear>=5||t.shiftT>0)return;let n=t.rpm;n<.5||(t.gear++,t.shiftT=t.st.shift,t.rpm=Math.max(.4,t.v/(t.st.v*_s[t.gear])),n>=Pi[0]&&n<=Pi[1]?(t.boost=.75,t.perf++,t.shiftT*=.5,this.say(t,"PERFEKT!",2),this.emit("shift",t,2)):n>.76&&n<1?(t.boost=.25,this.say(t,"Gut",1),this.emit("shift",t,1)):(this.say(t,n>=1?"Zu sp\xE4t!":"Zu fr\xFCh!",0),this.emit("shift",t,0)))}launch(t){t.out=1,t.react=this.clock;let e=t.rpm;e>=gs[0]&&e<=gs[1]?(t.boost=1.1,t.perf++,this.say(t,"Perfekter Start!",2)):e>gs[1]?(t.spinT=.35+(e-gs[1])*3,this.say(t,"Durchgedrehte Reifen",0)):(t.bog=1,this.say(t,"Zu wenig Drehzahl",0)),this.emit("launch",t,e)}say(t,e,n){t.msg=e,t.msgK=n,t.msgT=1.3}step(){let t=rn;if(this.t+=t,this.ph==="burn"&&this.t>6){this.ph="stage",this.t=0;for(let e of this.c){let n=e.heat;e.tyre=n>=wn[0]&&n<=wn[1]?1:n>wn[1]?.45:dn(n/wn[0],0,1)*.8,e.human&&this.say(e,e.tyre===1?"Reifen perfekt warm!":n>wn[1]?"Reifen zu hei\xDF":"Reifen noch kalt",e.tyre===1?2:0)}this.emit("stage")}if(this.ph==="stage"&&this.t>2.4+this.wait&&(this.ph="tree",this.t=0,this.emit("amber",null,0),this.tree=1),this.ph==="tree"){let e=Math.min(4,1+Math.floor(this.t/.55));e!==this.tree&&(this.tree=e,this.emit(e===4?"green":"amber",null,e-1),e===4&&(this.go=1,this.ph="run"))}this.go&&(this.clock+=t);for(let e of this.c){let n=e.st;e.msgT>0&&(e.msgT-=t),e.ai&&this.ai(e);let s=e.inp.gas;if(e.smoke=0,e.lock>0&&(e.lock-=this.go?t:0),this.ph==="burn"){e.rpm+=((s?.93:.2)-e.rpm)*Ii(s?5:3,t),e.heat=dn(e.heat+(s?t*.24:-t*.05),0,1),e.smoke=s&&e.rpm>.55?1:0,e.wheel+=e.rpm*60*t*(s?1:0),e.s=-16+Math.min(6,this.t/6*3*(e.heat+.2)),e.v=0;continue}if(!e.out){if(e.s<0){let f=Math.min(-e.s,t*7.5*Math.min(1,.15-e.s));e.s+=f,e.wheel+=f/.34,e.s>-.02&&(e.s=0)}e.rpm+=((s?1.02:.2)-e.rpm)*Ii(s?1.15:1.5,t),e.rpm>1&&(e.rpm=.94),this.go&&this.clock>6&&e.human&&this.launch(e);continue}let r=n.v*1.12,o=n.v*_s[e.gear]*1.1;e.rpm=e.shiftT>0?e.rpm:dn(e.v/o,e.gear?.2:.35,1.01);let a=0;if(e.shiftT>0)e.shiftT-=t;else if(e.et)a=-9;else if(e.rpm>=1)e.limT+=t,a=0;else{let f=e.rpm,p=1-1.5*(f-.8)**2;a=n.a*.86*p/(1+2.1*_s[e.gear]**1.25)*(1-(e.v/r)**3*.6)}let l=7.6+2.8*e.tyre+.7*n.tyre+e.v*.16;e.spinT>0&&(e.spinT-=t,a*=.42,e.smoke=1),e.bog>0&&(e.bog-=t,a*=.6),a>l&&(a=l*.97,e.v<12&&(e.smoke=.5)),e.boost>0&&(e.boost-=t,e.et||(a+=2.6)),e.nosOn>0&&(e.nosOn-=t,e.et||(a+=6.5*n.nosP*(e.spinT>0?.2:1))),e.et&&(e.nosOn=0);let c=a;e.a+=(c-e.a)*Ii(9,t),e.v=Math.max(0,e.v+a*t);let h=e.s;if(e.s+=e.v*t,e.wheel+=(e.v+(e.smoke?14:0))*t/.34,this.opt.auto&&e.human&&e.rpm>.9&&e.gear<5&&e.shiftT<=0&&!e.et&&(e.gear++,e.shiftT=n.shift+.05,this.emit("shift",e,1)),!e.et&&e.s>=nn){let f=(nn-h)/(e.s-h);e.et=this.clock-(1-f)*t,e.trap=e.v,this.emit("finish",e)}e.et&&e.v<1&&(e.v=0)}if(this.c.every(e=>e.et))this.over+=t;else if(this.go&&this.clock>40)for(let e of this.c)e.et||(e.et=40)}ai(t){let e=t.ai,n=t.inp;if(this.ph==="burn"){n.gas=t.heat<.55+.16*e.q?1:0;return}if(!t.out){n.gas=t.rpm<.52+.2*e.q?1:0,this.go&&this.clock>e.r&&this.launch(t);return}t.et||(e.at||(e.at=.985-(e.q>Math.random()?.06+Math.random()*.04:.17*Math.random()-.013)),t.rpm>=Math.min(e.at,1)&&t.gear<5&&t.shiftT<=0&&(this.tap(t,"go"),e.at=0),t.nosN>0&&t.nosOn<=0&&t.gear>=2&&t.s>60+110*e.n&&Math.random()<Qm(e.q)&&(e.n++,this.tap(t,"nos")))}},Qm=i=>rn*3*i;var Yt=null,Zs,Js,vs,Ao,wo=0,xs=0,jm=0,kh=0,To=[],Eo=0,$s=i=>440*Math.pow(2,(i-69)/12);function Ge(i,t,e="sine",n=.2,s={}){if(!Yt)return;let r=s.t||Yt.currentTime+(s.at||0),o=Yt.createOscillator(),a=Yt.createGain();o.type=e,o.frequency.setValueAtTime(i,r),s.to&&o.frequency.exponentialRampToValueAtTime(s.to,r+t),s.det&&(o.detune.value=s.det),a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(n,r+(s.att||.004)),a.gain.exponentialRampToValueAtTime(2e-4,r+t);let l=o;if(s.lp){let c=Yt.createBiquadFilter();c.type="lowpass",c.frequency.setValueAtTime(s.lp,r),c.frequency.exponentialRampToValueAtTime(s.lpTo||s.lp,r+t),c.Q.value=s.q||1,o.connect(c),l=c}l.connect(a),a.connect(s.bus||Js),o.start(r),o.stop(r+t+.03)}function pn(i,t,e,n,s={}){if(!Yt)return;let r=s.t||Yt.currentTime+(s.at||0),o=Yt.createBufferSource(),a=Yt.createBiquadFilter(),l=Yt.createGain();o.buffer=Ao,a.type=s.type||"bandpass",a.frequency.setValueAtTime(t,r),s.to&&a.frequency.exponentialRampToValueAtTime(s.to,r+i),a.Q.value=e,l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(n,r+(s.att||.002)),l.gain.exponentialRampToValueAtTime(2e-4,r+i),o.connect(a),a.connect(l),l.connect(s.bus||Js),o.start(r,Math.random(),i+.05)}var tg=[[45,[57,60,64]],[41,[57,60,65]],[48,[55,60,64]],[43,[55,59,62]]],eg=[76,0,0,72,0,74,0,0,71,0,72,0,69,0,0,0,72,0,0,76,0,79,0,0,77,0,76,0,74,0,72,0];function ng(i,t){let e=60/(Eo?126:100)/4,n=t%16,s=Math.floor(t/16),[r,o]=tg[s%4],a={bus:vs,t:i},l=Math.floor(s/4)%4;if((Eo?n%4===0:n===0||n===10)&&Ge(140,.16,"sine",.75,{...a,to:42}),n%8===4&&(pn(.16,1700,.6,.4,a),Ge(210,.1,"triangle",.25,{...a,to:120})),pn(.035,8500,1,n%4===2?.2:.07,a),(Eo||n%2===0)&&Ge($s(r-12+(n%8===6?12:0)),e*1.5,"sawtooth",.3,{...a,lp:700+l*250,lpTo:160,q:5}),n===0)for(let c of o)for(let h of[-7,7])Ge($s(c),e*15,"sawtooth",.05,{...a,att:.12,det:h,lp:900,lpTo:1700});if(l%2===1){let c=eg[(t+s%2*16)%32];c&&Ge($s(c),e*3.4,"square",.055,{...a,lp:2600,lpTo:900})}else l===2&&Ge($s(o[n%3]+12),e*1.3,"triangle",.09,a);return e}var Fe={on:!0,start(){try{if(clearTimeout(kh),!Yt){Yt=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});let i=Yt.createDynamicsCompressor();i.threshold.value=-16,i.ratio.value=6,Zs=Yt.createGain(),Zs.gain.value=.8,Zs.connect(i),i.connect(Yt.destination),Js=Yt.createGain(),Js.connect(Zs),vs=Yt.createGain(),vs.connect(Zs),Ao=Yt.createBuffer(1,Yt.sampleRate*2,Yt.sampleRate);let t=Ao.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}vs.gain.value=this.on?.34:0,Yt.state==="suspended"&&Yt.resume(),wo||(xs=0,wo=setInterval(()=>{if(!Yt||Yt.state!=="running")return;let i=Yt.currentTime;for(xs<i&&(xs=i+.1);xs<i+.35;)xs+=ng(xs,jm++)},90))}catch{Yt=null}},music(i){this.on=i,Yt&&vs.gain.setTargetAtTime(i?.34:0,Yt.currentTime,.1)},mood(i){Eo=i},engines(i,t){if(this.off(),!!Yt)for(let e=0;e<i;e++){let n={o:[],g:Yt.createGain(),f:Yt.createBiquadFilter(),n:Yt.createGain(),sq:Yt.createGain(),w:Yt.createGain()};n.f.type="lowpass",n.f.frequency.value=400,n.f.Q.value=2.5,n.g.gain.value=0;let s=Yt.createStereoPanner();s.pan.value=t[e]||0;for(let[c,h,f]of[["sawtooth",1,.5],["square",.5,.34],["sawtooth",1.505,.16]]){let p=Yt.createOscillator(),_=Yt.createGain();p.type=c,_.gain.value=f,p.connect(_),_.connect(n.f),p.start(),n.o.push([p,h])}n.f.connect(n.g),n.g.connect(s);let r=Yt.createBufferSource();r.buffer=Ao,r.loop=!0;let o=Yt.createBiquadFilter();o.type="bandpass",o.frequency.value=900,o.Q.value=.5,n.nf=o,r.connect(o),o.connect(n.n),n.n.gain.value=0,n.n.connect(s);let a=Yt.createBiquadFilter();a.type="bandpass",a.frequency.value=1500,a.Q.value=6,r.connect(a),a.connect(n.sq),n.sq.gain.value=0,n.sq.connect(s);let l=Yt.createOscillator();l.type="sine",l.connect(n.w),n.w.gain.value=0,n.w.connect(s),l.start(),n.wh=l,s.connect(Js),r.start(),n.src=r,n.p=s,To.push(n)}},engine(i,t,e,n,s,r){let o=To[i];if(!o||!Yt)return;let a=Yt.currentTime,l=34+t*165,c=(h,f,p=.03)=>h.setTargetAtTime(f,a,p);for(let[h,f]of o.o)c(h.frequency,l*f);c(o.f.frequency,260+t*1500*(.45+e*.55)+r*900),c(o.g.gain,.05+.1*e+t*.05),c(o.n.gain,n*.16+r*.22,.06),c(o.nf.frequency,700+n*900+r*2600),c(o.sq.gain,s*.55,.05),c(o.wh.frequency,2200+t*4200),c(o.w.gain,e*t*t*.012)},off(){for(let i of To)try{i.o.forEach(t=>t[0].stop()),i.src.stop(),i.wh.stop(),i.p.disconnect()}catch{}To=[]},stop(){clearInterval(wo),wo=0,this.off(),Yt&&(vs.gain.value=0,kh=setTimeout(()=>Yt.suspend(),900))}},Li=(i,t,e="triangle",n=.16)=>i.forEach((s,r)=>Ge($s(s),t*2.4,e,n,{at:r*t})),Qt={tap(){Ge(900,.05,"triangle",.13)},bad(){Ge(180,.2,"square",.07)},buy(){pn(.12,3500,2,.25),Li([76,83,88],.06)},wrench(){for(let i=0;i<4;i++)pn(.04,2600+i*200,5,.4,{at:i*.06})},count(i){Ge(i?440:880,i?.2:.6,"square",.1),Ge(i?440:880,i?.2:.6,"sine",.2)},nos(){pn(.9,5200,.8,.5,{to:1400,att:.01}),Ge(90,.5,"sawtooth",.22,{to:240,lp:900})},blow(){pn(.28,3800,1.4,.26,{to:1500})},pop(){pn(.07,420,.8,.7),pn(.06,600,.8,.5,{at:.09})},crash(i){let t=Math.min(1,i/14);pn(.3,700,.6,.35+.5*t,{to:160}),pn(.12,3200,1,.25*t),Ge(90,.2,"sine",.4*t,{to:40})},pick(){Li([79,86,91],.045)},slip(){pn(.4,900,1,.16,{to:2400,att:.15})},lap(){Li([72,76,79],.07)},perfect(){Li([84,91],.05,"triangle",.2)},win(){Li([67,72,76,79,84,79,84,88],.1,"square",.07),Li([48,55,60,64],.2,"triangle",.25)},lose(){Li([64,62,60,57],.14,"triangle",.16)},amber(){Ge(520,.12,"square",.1)},green(){Ge(1040,.45,"square",.12)},cheer(){pn(1.8,1300,.5,.22,{att:.4,to:900})},foul(){Ge(150,.6,"sawtooth",.16)}};var Vh="spieltisch.nitro",Ks={get(){try{return JSON.parse(localStorage.getItem(Vh))||{}}catch{return{}}},set(i){try{localStorage.setItem(Vh,JSON.stringify({...this.get(),...i}))}catch{}}},Hh='"Segoe UI","Arial Rounded MT Bold",Arial,sans-serif',Zl=[0,Math.PI/2,Math.PI,-Math.PI/2],li=["#00d8ff","#ff3fb4"],Le=(i,t,e)=>Math.max(t,Math.min(e,i)),ci=(i,t,e)=>i+(t-i)*e,$l=i=>Math.atan2(Math.sin(i),Math.cos(i)),Co=i=>`${Math.floor(i/60)}:${String(Math.floor(i%60)).padStart(2,"0")},${Math.floor(i*10%10)}`,Ro=i=>Math.round(i).toLocaleString("de-DE")+" $",Jl=(i,t)=>i.toFixed(t).replace(".",","),Gh=i=>{let t=Ye[i];return{col:t.col,rim:t.rim,wing:t.wing,kit:t.kit,art:t.art,glow:t.glow,up:[0,0,0,0,0]}},ig=i=>({cash:800,car:i?4:0,cars:Ye.map((t,e)=>Gh(e))}),sg=["Rico","Mika","Juna","Tarek","Lotte","Kenzo"];function rg({ctx:i,seat:t=0,saved:e=null}){let n=document.createElement("canvas");n.style.cssText="position:fixed;inset:0;width:100vw;height:100vh;z-index:0;display:block;pointer-events:none;background:#05060d",document.body.append(n);let s;try{s=new vo(n)}catch(R){throw n.remove(),R}let r=Ks.get(),o=(R,m,v,A)=>Number.isInteger(R)&&R>=m&&R<=v?R:A;Fe.on=r.mus!==!1;let a=r.cfg||{},l={n:o(a.n,0,2,0),mode:o(a.mode,0,1,0),tr:o(a.tr,0,2,0),dr:o(a.dr,0,1,0),lv:o(a.lv,0,2,0),bots:o(a.bots,0,1,1),laps:o(a.laps,0,2,1),gas:o(a.gas,0,1,0),shift:o(a.shift,0,1,0),pic:o(a.pic,0,2,0)},c=[0,1].map(R=>{let m=ig(R),v=(r.prof||[])[R];return!v||!v.cars?m:{cash:v.cash|0,car:o(v.car,0,5,m.car),cars:m.cars.map((A,U)=>{let T=v.cars[U]||{};return{col:/^#[0-9a-f]{6}$/.test(T.col)?T.col:A.col,rim:o(T.rim,0,5,A.rim),wing:o(T.wing,0,4,A.wing),kit:o(T.kit,0,2,A.kit),art:o(T.art,0,5,A.art),glow:o(T.glow,0,6,A.glow),up:A.up.map((z,Z)=>o((T.up||[])[Z],0,qs,0))}})}}),h=()=>Ks.set({cfg:l,prof:c}),f=1,p=1,_=1,x="splash",g=0,d=!1,u=[],M=null,w=null,b=null,D=null,P=[],L=0,E=0,S=[],y=[],C=[0,0],F=1,B=0,O=null,W=[],V=0,q=null,k=()=>l.n?2:1,tt=()=>l.mode===1,nt=R=>({i:R,ptr:new Map,tab:0,ready:!1,st:0,gas:0,brk:0,nos:0,msg:"",msgT:0,msgC:"#fff",cam:null,shake:0,blur:0,orbit:.6,orbV:0,mesh:null,key:"",prize:0,btn:[]}),st=[nt(0),nt(1)];function Rt(){f=innerWidth,p=innerHeight,_=Math.min(f,p);let R=l.n&&x!=="menu"&&x!=="splash",m=(v,A,U,T,z,Z)=>{let Y=Z%2,j=Y?z:T,at=Y?T:z;return{p:v,x:A,y:U,w:T,h:z,s:Z,lw:j,lh:at,u:Math.min(j,at,_*.62),rect:[A/f,1-(U+z)/p,T/f,z/p],ang:Z,btn:[]}};R?l.n===1?u=f>=p?[m(st[0],0,p/2,f,p/2,0),m(st[1],0,0,f,p/2,2)]:[m(st[0],0,0,f/2,p,1),m(st[1],f/2,0,f/2,p,3)]:u=t%2?t===1?[m(st[0],0,0,f,p/2,1),m(st[1],0,p/2,f,p/2,1)]:[m(st[0],0,p/2,f,p/2,3),m(st[1],0,0,f,p/2,3)]:t===0?[m(st[0],0,0,f/2,p,0),m(st[1],f/2,0,f/2,p,0)]:[m(st[0],f/2,0,f/2,p,2),m(st[1],0,0,f/2,p,2)]:u=[m(st[0],0,0,f,p,t)];for(let v of u)v.opp=R&&l.n===1,v.inR=v.opp?_*.21:_*.03,v.top=v.opp?_*.02:_*.13}function Ht(){Rt(),s.size(f,p)}let K=(R,m)=>{let v=m.x-R.x-R.w/2,A=m.y-R.y-R.h/2,U=Math.cos(Zl[R.s]),T=Math.sin(Zl[R.s]);return{x:v*U+A*T+R.lw/2,y:-v*T+A*U+R.lh/2}},lt=(R,m,v="#fff",A=1.5)=>{R.msg=m,R.msgC=v,R.msgT=A},pt=R=>c[R.i].cars[c[R.i].car];function ut(R){let m=c[R.i],v=pt(R),A=JSON.stringify([m.car,v.col,v.rim,v.wing,v.kit,v.art,v.glow]);if(R.key===A&&R.mesh)return;R.key=A;let U=R.mesh;R.mesh=s.car(m.car,{...v,num:String(R.i?24:7)},2048),U&&U.dispose(),M&&M.s.add(R.mesh.g)}function Ft(){fe(),Fe.off(),Fe.mood(0),x="menu",g=0,Rt(),Gt(),ut(st[0])}function Gt(){M||(M=new yo),s.capture(M.s,0,1,0)}function Zt(){fe(),Fe.off(),Fe.mood(0),x="garage",g=0,Rt(),Gt();for(let R of u)R.p.ready=!1,R.p.tab=0,ut(R.p);h()}function fe(){for(let R of P)R.dispose();P=[],w&&(s.sprites.removeFromParent(),w.dispose(),w=null),b=D=null,y=[],W=[]}function te(R){x="load",g=0,Rt(),R||(C=[0,0],F=1),O={bots:null}}function ve(R){fe();for(let J of st)J.mesh&&J.mesh.dispose(),J.mesh=null,J.key="",J.ptr.clear(),J.st=J.gas=J.brk=J.nos=0,J.cam=null,J.msgT=0,J.shake=J.blur=0;M&&(s.sprites.removeFromParent(),M.dispose(),M=null);let m=tt()?kl[l.dr]:lo[l.tr],v=new ao(m);w=new po(v),w.fog();let A=k(),U=st.slice(0,A).map(J=>pt(J).up),T=[0,1,2,3,4].map(J=>Math.max(...U.map(ct=>ct[J]))),z=st.slice(0,A).map(J=>c[J.i].car),Z=st.slice(0,A).map(J=>{let ct=c[J.i].car,dt=pt(J);return{ci:ct,o:{...dt,num:J.i?"24":"7"},human:!0,name:A>1?"Spieler "+(J.i+1):"Du",stat:Ys(Ye[ct],dt.up)}}),Y=R&&R.bots;if(!Y){Y=[];let J=tt()?A>1?0:1:A>1&&!l.bots?0:6-A,ct=Ye.map((dt,Et)=>Et).filter(dt=>!z.includes(dt));for(let dt=0;dt<J;dt++){let Et=ct[(dt+F)%ct.length],Nt={...Gh(Et),up:T.map(ft=>Le(ft+(l.lv-1),0,qs))};(dt>=ct.length||Math.random()<.5)&&(Nt.col=Xs[Math.floor(Math.random()*Xs.length)]),Nt.num=String(11+dt*17),Y.push({ci:Et,o:Nt,name:sg[(dt+F)%6]})}}let j=tt()?[...Z,...Y.map(J=>({...J,human:!1,stat:Ys(Ye[J.ci],J.o.up)}))]:[...Y.map(J=>({...J,human:!1,stat:Ys(Ye[J.ci],J.o.up)})),...Z];O={bots:Y},tt()?D=new So(j,{auto:l.shift===1,level:l.lv},ie):(b=new bo(v,j,{laps:[2,3,5][l.laps],level:l.lv,assist:!0},Ze),R&&R.R&&(b.t=R.R.t,b.over=R.R.over,R.R.c.forEach((J,ct)=>{let dt=b.c[ct].st;Object.assign(b.c[ct],J,{st:dt})}),R.R.pick.forEach((J,ct)=>b.pick[ct]&&(b.pick[ct].t=J))));let at=tt()?-4:b.c[0].prog,gt=v.at(at,0);if(s.capture(w.s,gt.x,1.3,gt.z),j.forEach((J,ct)=>{let dt=s.car(J.ci,J.o,J.human?2048:1024);if(dt.info=J,dt.sim=(b||D).c[ct],w.s.add(dt.g),P.push(dt),J.human){let Et=st[Z.indexOf(J)];Et.car=dt,Et.sim=dt.sim}}),b){let J=new Zr(.2,.62,6,14),ct=new cn({color:new Ot(.05,.5,2.2)});W=b.pick.map(dt=>{let Et=new ce(J,ct);return Et.position.set(dt.x,.9,dt.z),Et.rotation.z=.4,w.s.add(Et),Et})}Fe.start(),Fe.mood(1),Fe.engines(A,A>1?[-.5,.5]:[0]),x=tt()?"drag":"race",L=4,g=0,E=0,V=9;for(let J of u)I(J,1);Dt.warm=1.2}let G=R=>st.find((m,v)=>v<k()&&m.sim===R);function Ze(R,m,v,A,U,T){let z=m&&G(m),Z=P.find(Y=>Y.sim===m);if(R==="nos"&&z&&(Qt.nos(),z.shake=.5),R==="gear"&&(z&&(Qt.blow(),Math.random()<.7&&Qt.pop()),ue(Z)),R==="wall"||R==="scrape"){let Y=A,j=R==="wall"?14:1;for(let at=0;at<j;at++)ee(m.x+Math.sin(m.h)*1.4-Math.cos(m.h)*Y*.95,.5,m.z+Math.cos(m.h)*1.4+Math.sin(m.h)*Y*.95,m);z&&R==="wall"&&(Qt.crash(v),z.shake=Math.min(1,v/10))}if(R==="bump"){for(let j=0;j<6;j++)ee(U,.5,T,m);let Y=G(A);(z||Y)&&Qt.crash(v),z&&(z.shake=.5),Y&&(Y.shake=.5)}if(z){if(R==="pick"&&(Qt.pick(),lt(z,"+ NOS","#5cd0ff",.9)),R==="slip"&&(Qt.slip(),lt(z,"Windschatten!","#bfe9ff",.9)),R==="lap"){Qt.lap();let Y=b.opt.laps-m.lap-1;(m.lap+1<b.opt.laps+0||Y>=0)&&lt(z,Y===0?"Letzte Runde!":"Runde "+Co(v),"#ffe14a",1.8)}if(R==="finish"){let Y=m.place;Qt.cheer(),Y===1?Qt.win():Qt.lap(),lt(z,Y+". Platz!","#ffe14a",9)}}}function ie(R,m,v){let A=m&&G(m),U=P.find(T=>T.sim===m);R==="amber"&&Qt.amber(),R==="green"&&Qt.green(),R==="stage"&&Qt.wrench(),R==="nos"&&(Qt.nos(),A&&(A.shake=.6)),R==="shift"&&(ue(U),A&&(Qt.blow(),v===2?Qt.perfect():v===0?Qt.bad():Qt.pop(),A.shake=.25)),R==="launch"&&A&&(Qt.pop(),A.shake=.5),R==="foul"&&A&&Qt.foul(),R==="finish"&&(Qt.cheer(),A&&ue(U))}let ee=(R,m,v,A)=>y.push({k:2,x:R,y:m,z:v,vx:A.vx*.6+(Math.random()-.5)*9,vy:1+Math.random()*4,vz:A.vz*.6+(Math.random()-.5)*9,s:.05+Math.random()*.06,l:.5,m:.5,c:[6,2.6,.7]}),zt=(R,m,v=0)=>{let A=R.g.rotation.y,U=m[0],T=m[2]-v;return[R.g.position.x+Math.cos(A)*U+Math.sin(A)*T,m[1],R.g.position.z-Math.sin(A)*U+Math.cos(A)*T]};function ue(R){if(R)for(let m of R.ex)for(let v=0;v<3;v++){let[A,U,T]=zt(R,m,v*.12),z=R.sim.v;y.push({k:0,x:A,y:U,z:T,vx:Math.sin(R.g.rotation.y)*z*.97,vy:0,vz:Math.cos(R.g.rotation.y)*z*.97,s:.4-v*.08,l:.1+v*.03,m:.14,c:[5,1.6,.35]})}}function Bt(R,m,v,A=.9){let U=Ye[R.info.ci],[T,,z]=zt(R,[v*U.W*.85,.1,U.zr-.3]);y.length<380&&y.push({k:1,x:T,y:.2,z,vx:(R.sim.vx||0)*.25+(Math.random()-.5)*1.6,vy:.5+Math.random()*.8,vz:(R.sim.vz??R.sim.v)*.25+(Math.random()-.5)*1.6-(R.sim.vz===void 0?2.5:0),s:.35,g:1.9,l:A,m:A,a:.1*m,r:Math.random()*6})}let N=(R,m,v)=>new X(R,m,v);function I(R,m){let v=R.p,A=v.sim,U=R.lw/R.lh,T=U>2.6?41:U>1.3?52:66;if(b){let J=A.v>4?Math.atan2(A.vx,A.vz):A.h,ct=A.h+$l(J-A.h)*.45;v.cam||(v.cam={h:ct,d:6.3,n:0});let dt=1-Math.exp(-m*7.5);v.cam.h=$l(v.cam.h+$l(ct-v.cam.h)*dt),v.cam.n+=(A.nosOn-v.cam.n)*(1-Math.exp(-m*5));let Et=v.cam,Nt=A.v/70,ft=5.7+Nt*.5+Et.n*.9,vt=v.shake*.06,$t=Math.sin(Et.h),_t=Math.cos(Et.h),Ct=0,se=ft,It=1.95;if(A.fin){let Vt=Et.h+.9+(b.t-A.fin)*.35;R.pos=N(A.x+Math.sin(Vt)*6.4,1.5,A.z+Math.cos(Vt)*6.4),R.look=N(A.x,.7,A.z),R.fov=T;return}R.pos=N(A.x-$t*se+(Math.random()-.5)*vt,It+(Math.random()-.5)*vt,A.z-_t*se),R.look=N(A.x+$t*7,.85,A.z+_t*7),R.fov=T+Nt*9+Et.n*9,R.rollZ=Le(A.steer*Nt*.035,-.04,.04),R.blur=Le((Nt-.62)*.8,0,.45)+Et.n*.65,R.nos=Et.n;return}let z=v.car,Z=-A.lane*3.3,Y=v.cam||(v.cam={n:0,s:A.s,z:0});Y.n+=((A.nosOn>0?1:0)-Y.n)*(1-Math.exp(-m*5));let j=A.v/70,at=(v.shake+A.smoke*.15+j*.12)*.06,gt=Le(A.a*.05,-.8,1.1);if(Y.z+=(gt-Y.z)*(1-Math.exp(-m*3)),R.rollZ=0,D.ph==="burn"){let J=.62+Math.sin(g*.3)*.12,ct=U>2.6?8.4:7.6,dt=A.s-2.6;R.pos=N(Z+A.lane*Math.sin(J)*ct*.85,1.25,dt-Math.cos(J)*ct),R.look=N(Z+A.lane*.6,.75,dt),R.fov=T,R.blur=R.nos=0;return}if(A.et){let J=D.clock-A.et,ct=ci(6.4,8.5,Math.min(1,J)),dt=Math.min(2.4,J*.8);R.pos=N(Z+A.lane*Math.sin(dt)*ct*.62,1.4,A.s-2.3-Math.cos(dt)*ct),R.look=N(Z,.8,A.s-1.3),R.fov=T+4,R.blur=0,R.nos=0;return}R.pos=N(Z*.66+(Math.random()-.5)*at,1.45+(Math.random()-.5)*at,A.s-8.3-Y.z-Y.n*.6),R.look=N(Z*.86,.95,A.s+9),R.fov=T+j*12+Y.n*9,R.blur=Le((j-.45)*.8,0,.5)+Y.n*.65,R.nos=Y.n}function $(){let R=S;if(R.length=0,!w)return R;for(let m of w.halo)R.push([...m,0,0,0]);for(let m of P){let v=m.sim,A=m.brk?.8:.3,U=v.nosOn>0&&!v.et?Math.min(1,v.nosOn):0;for(let T of[1,-1]){let[z,Z,Y]=zt(m,[T*m.tail[0],m.tail[1],m.tail[2]],.05);R.push([z,Z,Y,.32,1*A,.05*A,.03*A,0,0,0])}if(U)for(let T of m.ex)for(let z=0;z<7;z++){let Z=(.85+Math.random()*.3)*U,[Y,j,at]=zt(m,T,z*.17*Z+.05),gt=z/7;R.push([Y,j,at,(.24-gt*.15)*Z+.04,ci(1.4,1.6,gt)*(1-gt*.4),ci(2.6,.5,gt),ci(6,4,gt),0,0,2])}}b&&b.pick.forEach((m,v)=>{W[v].visible=m.t<=0,m.t<=0&&R.push([m.x,.9,m.z,1.5,.1,.55,1.5,0,0,0])});for(let m of y){let v=m.l/m.m;if(m.k===1){let A=m.a*Math.min(1,(1-v)*6)*v,U=w.tr.d.theme==="coast"?.75:.42;R.push([m.x,m.y,m.z,m.s+m.g*(1-v),U*A*1.05,U*A,U*A*1.1,A,m.r+g*.4,1])}else R.push([m.x,m.y,m.z,m.s,m.c[0]*v,m.c[1]*v,m.c[2]*v,0,0,m.k])}return R}function rt(R){for(let m of y)m.l-=R,m.x+=m.vx*R,m.y+=m.vy*R,m.z+=m.vz*R,m.k===2?(m.vy-=12*R,m.y<.03&&(m.y=.03,m.vy*=-.4)):m.k===1&&(m.vx*=1-R*1.5,m.vz*=1-R*1.5);y=y.filter(m=>m.l>0)}function ht(R){for(let m of P){let v=m.sim;if(b){m.sp=(m.sp||0)+Le(v.v/Ye[m.info.ci].R*R,-1.1,1.1);let A=(v.v-(m.pv??v.v))/Math.max(R,.001);m.pv=v.v,m.pit=ci(m.pit||0,Le(A*.0022,-.035,.03),.12),m.rol=ci(m.rol||0,Le(v.steer*v.v*.0011,-.05,.05),.15),m.brk=v.brake&&v.v>2,m.dir(v.h);let U=v.drift*Le(v.steer,-1,1)*-.16;m.pose({x:v.x,z:v.z,h:v.h+U,steer:-v.steer*.42+v.drift*v.steer*.7,spin:m.sp,pitch:m.pit,roll:m.rol,brake:m.brk});let T=(v.prog/w.tr.len%1+1)%1,z=w.tr.d.tunnel,Z=z&&T>z[0]&&T<z[1];m.lampAt(w,Z?v.prog*2.1:v.prog,!0,w.th.amb*(Z?.7:1));let Y=v.drift*(v.v>12?1:0);Y>.35&&Math.random()<R*55&&Bt(m,Y,Math.random()<.5?1:-1),!b.go&&v.inp.gas&&Math.random()<R*8&&Bt(m,.6,1)}else{m.sp=(m.sp||0)+Le(v.wheel-(m.pw??v.wheel),-1.1,1.1),m.pw=v.wheel;let A=m.info.ci===2?.085:.035;if(m.pit=ci(m.pit||0,v.out&&!v.et&&v.shiftT<=0?Le((v.a-5)*.012,0,1)*A*1.6*(v.gear<2?1:.35):v.et?-.02:v.smoke?.008:0,.09),m.brk=!!v.et&&v.v>1||D.ph==="burn"||!v.out,m.dir(0),m.pose({x:-v.lane*3.3+(v.smoke?Math.sin(g*31+v.i)*.012:0),z:v.s-Ye[m.info.ci].L/2,h:v.smoke&&D.ph==="burn"?Math.sin(g*5+v.i)*.025:0,steer:0,spin:m.sp,pitch:m.pit,roll:v.smoke?Math.sin(g*24)*.006:0,brake:m.brk}),m.lampAt(w,v.s,!0,w.th.amb),v.smoke)for(let U of[1,-1])Math.random()<R*32*v.smoke&&Bt(m,1.3,U,1.5)}}for(let m of W)m.rotation.y+=R*3}function it(R){Fe.start();for(let m of u)if(R.x>=m.x&&R.x<m.x+m.w&&R.y>=m.y&&R.y<m.y+m.h){let v=K(m,R);for(let A=m.btn.length-1;A>=0;A--){let U=m.btn[A];if(U.r?Math.hypot(v.x-U.x,v.y-U.y)<U.r*1.18:Math.abs(v.x-U.x)<U.w/2&&Math.abs(v.y-U.y)<U.h/2){U.hold&&m.p.ptr.set(R.id,{v:m,b:U,k:U.hold}),U.act&&U.act();return}}x==="race"&&v.x<m.lw*.46&&v.y>m.lh*.25?m.p.ptr.set(R.id,{v:m,k:"steer",x:v.x}):x==="garage"&&m.p.ptr.set(R.id,{v:m,k:"orb",x:v.x});return}}function Lt(R){for(let m of st){let v=m.ptr.get(R.id);if(!v)continue;let A=K(v.v,R);v.k==="orb"&&(m.orbV=0,m.orbit-=(A.x-v.x)/v.v.u*3.2,m.drag=2.5),v.x=A.x}}function bt(R){for(let m of st)m.ptr.delete(R.id)}let St={},jt=[{ArrowLeft:"l",ArrowRight:"r",ArrowUp:"g",ArrowDown:"b",Enter:"n",ShiftRight:"n"},{KeyA:"l",KeyD:"r",KeyW:"g",KeyS:"b",Space:"n",ShiftLeft:"n"}],mt=R=>{if(St[R.code]=!0,!(R.repeat||!D||x!=="drag"))for(let m=0;m<k();m++){let v=jt[m][R.code]||k()===1&&jt[1][R.code];v==="n"&&D.tap(st[m].sim,"nos"),(v==="r"||v==="b")&&D.tap(st[m].sim,"go")}},wt=R=>{St[R.code]=!1};addEventListener("keydown",mt),addEventListener("keyup",wt);let kt=R=>({x:R.u*.34+(R.opp?_*.03:0),y:R.lh-R.u*.2,r:R.u*.24});function Xt(){let R=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[];for(let m=0;m<k();m++){let v=st[m],A=u[m];if(!A)continue;let U=0,T=0,z=0,Z=0;for(let j of v.ptr.values()){if(j.k==="steer"){let at=kt(A),gt=Le((j.x-at.x)/(at.r*.85),-1,1),J=Math.abs(gt);U=Math.sign(gt)*(J<.06?0:Math.pow((J-.06)/.94,1.35))}j.k==="gas"&&(T=1),j.k==="brk"&&(z=1),j.k==="nos"&&(Z=1)}for(let[j,at]of[...Object.entries(jt[m]),...k()===1?Object.entries(jt[1]):[]])St[j]&&(at==="l"&&(U=-1),at==="r"&&(U=1),at==="g"&&(T=1),at==="b"&&(z=1),at==="n"&&(Z=1));let Y=R[m];if(Y){let j=Y.axes[0]||0;Math.abs(j)>.12&&(U=Math.sign(j)*((Math.abs(j)-.12)/.88)**1.3);let at=gt=>Y.buttons[gt]&&Y.buttons[gt].value>.3;if(at(7)&&(T=1),(at(6)||at(1))&&(z=1),(at(2)||at(5))&&(Z=1),D&&x==="drag"){let gt=at(0),J=at(2)||at(5);gt&&!v.pA&&D.tap(v.sim,"go"),J&&!v.pB&&D.tap(v.sim,"nos"),v.pA=gt,v.pB=J}}v.st=U,v.gas=T,v.brk=z,v.nos=Z,b&&v.sim&&Object.assign(v.sim.inp,{st:U,gas:l.gas===0?z?0:1:T,brake:z,nos:Z}),D&&v.sim&&(v.sim.inp.gas=T)}}function At(){for(let R=0;R<k();R++){let m=st[R],v=m.sim;if(b){let A=[1,1.25,1.5][l.lv]*[.75,1,1.5][l.laps];m.prize=Math.round([1200,800,600,450,350,250][v.place-1]*A/50)*50}else{let A=D.c.find(T=>T!==v),U=v.et<=A.et;m.won=U,U?C[D.c.indexOf(v)]++:k()===1&&C[1]++,m.prize=(U?[500,650,800][l.lv]:200)+v.perf*50}c[m.i].cash+=m.prize}h()}function ne(R){g+=R;for(let m of st)m.msgT>0&&(m.msgT-=R),m.shake=Math.max(0,m.shake-R*2.2);if(x==="splash"){if(g>.75)if(s.size(f,p),e){let m=e;e=null,Object.assign(l,m.cfg),C=m.score,F=m.round,O=m,x="load",g=0,Rt()}else Ft();return}if(x==="load"){g>.12&&ve(O);return}if(x==="menu"){st[0].orbit+=R*.25;return}if(x==="garage"){for(let m of u){let v=m.p;v.drag>0?v.drag-=R:v.orbit+=R*.22}u.every(m=>m.p.ready)&&!Wt&&(Wt=.6),Wt&&(Wt-=R,Wt<=0&&(Wt=0,te()));return}if(x==="race"||x==="drag"){if(Xt(),x==="race"&&!b.go){L-=R;let v=Math.ceil(L-.6);if(v!==V&&v<=3){if(V=v,v>0)Qt.count(1);else if(v===0){Qt.count(0),b.go=!0;for(let A=0;A<k();A++)lt(st[A],"LOS!","#39ff6a",1)}}}E+=R;let m=0;for(;E>=rn&&m++<12;)(b||D).step(),E-=rn;if(E>rn&&(E=0),b&&b.over>3.2||D&&D.over>2.6){At(),x="result",g=0,Fe.off();let v=b?st.slice(0,k()).some(A=>A.sim.place===1):st.slice(0,k()).some(A=>A.won);D&&(v?Qt.win():Qt.lose())}}else if(x==="result")if(b){E+=R;let m=0;for(let v=0;v<k();v++)st[v].sim.inp.nos=0;for(;E>=rn&&m++<12;)b.step(),E-=rn}else{E+=R;let m=0;for(;E>=rn&&m++<12;)D.step(),E-=rn}rt(R),ht(R);for(let m of u)I(m,R);if(x!=="result")for(let m=0;m<k();m++){let v=st[m].sim;Fe.engine(m,v.rpm,b?v.inp.gas:v.out?v.et?.2:1:v.inp.gas,Math.min(1,v.v/70),b?v.drift*(v.v>12?1:0):v.smoke?.8:0,v.nosOn>0&&!v.et?1:0)}if(D&&w.bulbs){let m=v=>{let A=D.c[v],U=0;return D.ph==="tree"&&(U=(1<<D.tree)-1),D.go&&(U=8),A&&A.foul&&(U=16),U};w.setTree(m(0),m(1))}}let Wt=0,Dt={warm:1.5,T:0,n:0,good:0,max:Mo.length-1,beat:1/60,L:[]},H=Ks.get().q;s.q=[Number.isInteger(H)&&H>=0&&H<5?H:2,4,1][l.pic];function Mt(R){if(x==="splash"){R>.004&&R<.06&&Dt.L.push(R);return}if(Dt.L.length>8&&(Dt.L.sort((U,T)=>U-T),Dt.beat=Le(Dt.L[Dt.L.length>>1],1/75,1/24),Dt.L=[]),l.pic||document.hidden||R>.4||x==="load"||x==="menu"){Dt.T=Dt.n=0;return}if(Dt.warm>0){Dt.warm-=R,Dt.T=Dt.n=0;return}if(Dt.T+=R,Dt.n++,Dt.T<1.6)return;let m=Dt.T/Dt.n;Dt.T=Dt.n=0;let v=s.q<=1?1/24:Math.max(1/42,Dt.beat*1.3),A=U=>{s.setQ(U),Dt.good=0,Dt.warm=.6,Ks.set({q:U})};m>v&&s.q>0?(Dt.max=Math.max(1,s.q-1),A(s.q-1)):m<Math.max(1/56,Dt.beat*1.12)?++Dt.good>=3&&s.q<Dt.max&&A(s.q+1):Dt.good=0}let Q=R=>{l.pic=R,Dt.max=Mo.length-1,s.setQ([2,4,1][R]),h()},et=(R,m,v,A,U)=>{U=Math.min(U,v/2,A/2),i.beginPath(),i.roundRect(R,m,v,A,U)},ot=(R,m,v,A,U="#fff",T="center",z=800,Z)=>{if(i.font=`${z} ${A}px ${Hh}`,i.textAlign=T,i.textBaseline="middle",i.fillStyle=U,Z){let Y=i.measureText(R).width;Y>Z&&(i.font=`${z} ${A*Z/Y}px ${Hh}`)}i.fillText(R,m,v)},xt=(R,m,v,A,U=12,T="rgba(8,10,22,.72)",z)=>{i.fillStyle=T,et(R,m,v,A,U),i.fill(),z&&(i.strokeStyle=z,i.lineWidth=Math.max(1.5,_*.0022),i.stroke())},qt=(R,m,v,A,U,T)=>{i.save(),i.shadowColor=U,i.shadowBlur=A*.35,ot(R,m,v,A,"#fff","center",900,T),i.restore()},he=(R,m,v,A,U,T)=>{i.save(),ot(R,m,v,A,U,"center",900,T),i.lineJoin="round",i.strokeStyle="rgba(4,6,18,.85)",i.lineWidth=A*.16,i.strokeText(R,m,v),i.fillText(R,m,v),i.restore()};function de(R,m,v,A,U,T,z,Z,Y="#00d8ff",j){xt(m-A/2,v-U/2,A,U,U*.24,z?Y:"rgba(20,24,46,.86)",z?"#fff":"rgba(255,255,255,.22)"),ot(T,m,v-(j?U*.13:0),U*(j?.32:.38),z?"#04121c":"#fff","center",800,A*.9),j&&ot(j,m,v+U*.24,U*.2,z?"rgba(4,18,28,.8)":"rgba(255,255,255,.65)","center",600,A*.92),R.btn.push({x:m,y:v,w:A,h:U,act:Z})}function ae(R,m){R.btn=[],i.save(),i.beginPath(),i.rect(R.x,R.y,R.w,R.h),i.clip(),i.translate(R.x+R.w/2,R.y+R.h/2),i.rotate(Zl[R.s]),i.translate(-R.lw/2,-R.lh/2),m(R),i.restore()}function Ke(R){let{lw:m,lh:v}=R,A=Math.min(m*.72,v),U=i.createLinearGradient(0,0,0,v);U.addColorStop(0,"rgba(4,5,14,.75)"),U.addColorStop(.3,"rgba(4,5,14,.1)"),U.addColorStop(.5,"rgba(4,5,14,.45)"),U.addColorStop(1,"rgba(4,5,14,.92)"),i.fillStyle=U,i.fillRect(0,0,m,v),i.save(),i.transform(1,0,-.14,1,0,0),qt("NITRO-NACHT",m/2+A*.02,A*.085,A*.105,"#ff2bd6"),i.restore(),ot("Stra\xDFenrennen \xB7 Drag Race \xB7 Tuning",m/2,A*.165,A*.026,"#9fdcff","center",700);let T=(Nt,ft)=>()=>{l[Nt]=ft,Nt==="pic"&&Q(ft),Qt.tap(),h()},z=lo[l.tr],Z=[["Spieler",[["1 Spieler"],["2 gegen\xFCber"],["2 nebeneinander"]],"n"],["Rennart",[["Stra\xDFenrennen"],["Drag Race"]],"mode"],tt()?["Strecke",kl.map(Nt=>[Nt.name,Nt.sub]),"dr"]:["Strecke",lo.map(Nt=>[Nt.name,Nt.sub]),"tr"],["Gegner",[["Leicht"],["Mittel"],["Schwer"]],"lv"]];tt()?Z.push(["Schalten",[["Selbst schalten"],["Automatik"]],"shift"]):Z.push(["Runden",[["2"],["3"],["5"]],"laps"],["Gas",[["Automatisch"],["Selbst dr\xFCcken"]],"gas"]),Z.push(["Bild",[["Automatisch"],["Extra scharf"],["Extra fl\xFCssig"]],"pic"]);let Y=A*.068,j=A*.0125,at=Z.length,gt=v-A*.135-at*(Y+j),J=Math.min(m*.94,A*1.22),ct=(m-J)/2,dt=J*.13;l.n&&!tt()&&(Z[3][1]=[...Z[3][1],["Ohne Computer"]]),xt(ct-A*.015,gt-A*.02,J+A*.03,at*(Y+j)+A*.028,A*.025,"rgba(6,8,20,.66)","rgba(0,216,255,.35)"),Z.forEach(([Nt,ft,vt],$t)=>{let _t=gt+$t*(Y+j)+Y/2;ot(Nt,ct+A*.01,_t,A*.026,"#9fb4d8","left",700,dt-A*.02);let Ct=(J-dt)/ft.length;ft.forEach(([se,It],Vt)=>{let Ut=vt==="lv"&&l.n&&!tt(),le=Ut?Vt===3?!l.bots:l.bots&&l.lv===Vt:l[vt]===Vt;de(R,ct+dt+Ct*(Vt+.5),_t,Ct-A*.012,Y,se,le,Ut?()=>{Vt===3?l.bots=0:(l.bots=1,l.lv=Vt),Qt.tap(),h()}:T(vt,Vt),["#00d8ff","#ff5ac8","#ffc93a","#7dff8a","#c9a2ff","#ffa066","#b8c4d8"][$t],It)})});let Et=v-A*.075;de(R,m/2,Et,A*.5,A*.09,"Zur Werkstatt \u25B6",!0,()=>{Qt.wrench(),Zt()},"#ffe14a"),de(R,m/2+A*.4,Et,A*.2,A*.065,Fe.on?"Musik an":"Musik aus",!1,()=>{Fe.music(!Fe.on),Ks.set({mus:Fe.on}),Qt.tap()})}let mn=["Auto","Farbe","Felgen","Spoiler","Bodykit","Folie","Neon","Leistung"];function Qs(R){let m=R.p,v=c[m.i],A=pt(m),{lw:U,lh:T,u:z}=R,Z=Ye[v.car],Y=li[m.i],j=U-R.inR,at=T-z*.36,gt=i.createLinearGradient(0,at-z*.12,0,T);gt.addColorStop(0,"rgba(4,5,14,0)"),gt.addColorStop(.35,"rgba(4,5,14,.82)"),gt.addColorStop(1,"rgba(4,5,14,.95)"),i.fillStyle=gt,i.fillRect(0,at-z*.12,U,T);let J=Ys(Z,A.up),ct=z*.04,dt=R.top+z*.05;if(xt(ct-z*.02,dt-z*.05,z*.44,z*.32,z*.025,"rgba(6,8,20,.62)"),ot(Z.name,ct,dt,z*.062,"#fff","left",900,z*.4),ot(Z.sub,ct,dt+z*.05,z*.03,Y,"left",700),[["Tempo",(J.v-50)/38],["Antritt",(J.a-10)/11],["Haftung",(J.g-18)/16],["NOS",J.nos/2.05]].forEach(([It,Vt],Ut)=>{let le=dt+z*(.105+Ut*.044);ot(It,ct,le,z*.026,"#c3cde6","left",700),i.fillStyle="rgba(255,255,255,.16)",et(ct+z*.12,le-z*.008,z*.24,z*.016,z*.008),i.fill(),i.fillStyle=Y,et(ct+z*.12,le-z*.008,z*.24*Le(Vt,.05,1),z*.016,z*.008),i.fill()}),xt(U-z*.3,dt-z*.05,z*.28,z*.125,z*.025,"rgba(6,8,20,.62)"),ot(Ro(v.cash),U-z*.04,dt,z*.056,"#7dff8a","right",900),ot("Preisgeld",U-z*.04,dt+z*.045,z*.026,"#c3cde6","right",700),k()>1&&ot("Spieler "+(m.i+1),U/2,R.top+z*.035,z*.036,Y,"center",900),m.ready){qt("Bereit!",U/2,at+z*.09,z*.09,Y),ot(u.length>1&&!u.every(It=>It.p.ready)?"Warte auf den anderen Spieler \u2026":"Los geht\u2019s",U/2,at+z*.17,z*.034,"#fff","center",700),de(R,U/2,at+z*.27,z*.34,z*.075,"Doch noch \xE4ndern",!1,()=>{m.ready=!1,Wt=0,Qt.tap()});return}let Et=(j-ct)/8;mn.forEach((It,Vt)=>de(R,ct+Et*(Vt+.5),at+z*.03,Et-z*.01,z*.065,It,m.tab===Vt,()=>{m.tab=Vt,Qt.tap()},Y));let Nt=at+z*.145,ft=z*.125,vt=z*.25,$t=j-ct-(R.opp||U>T*1.3?vt+z*.03:0),_t=(It,Vt)=>()=>{It==="car"?v.car=Vt:A[It]=Vt,Qt.wrench(),h(),ut(m)},Ct=(It,Vt,Ut,le)=>{let be=Math.min($t/It.length,z*.32);It.forEach((ye,Ce)=>{let Oe=ct+be*(Ce+.5);de(R,Oe,Nt,be-z*.012,ft,le?"":ye,Ut===Ce,_t(Vt,Ce),Y),le&&le(Oe,Nt,be-z*.012,ft,Ce,ye)})};if(m.tab===0){let It=$t/6;Ye.forEach((Vt,Ut)=>de(R,ct+It*(Ut+.5),Nt,It-z*.012,ft,Vt.name,v.car===Ut,_t("car",Ut),Y,Vt.sub))}if(m.tab===1){let It=$t/Xs.length,Vt=Math.min(It*.45,ft*.5);Xs.forEach((Ut,le)=>{let be=ct+It*(le+.5);i.fillStyle=Ut,i.beginPath(),i.arc(be,Nt,Vt,0,7),i.fill(),i.lineWidth=z*(A.col===Ut?.011:.003),i.strokeStyle=A.col===Ut?"#fff":"rgba(255,255,255,.4)",i.stroke(),R.btn.push({x:be,y:Nt,w:It,h:ft,act:_t("col",Ut)})})}if(m.tab===2&&Ct(Ih,"rim",A.rim),m.tab===3&&Ct(Ph,"wing",A.wing),m.tab===4&&Ct(Lh,"kit",A.kit),m.tab===5&&Ct(Dh,"art",A.art),m.tab===6&&Ct(go,"glow",A.glow,(It,Vt,Ut,le,be,ye)=>{be?(i.save(),i.shadowColor=ye,i.shadowBlur=le*.35,i.fillStyle=ye,et(It-Ut*.34,Vt-le*.12,Ut*.68,le*.24,le*.12),i.fill(),i.restore()):ot("Aus",It,Vt,le*.3,A.glow?"#fff":"#04121c")}),m.tab===7){let It=$t/5;zh.forEach((Vt,Ut)=>{let le=A.up[Ut],be=ct+It*(Ut+.5),ye=le>=qs,Ce=Bh[le],Oe=!ye&&v.cash>=Ce;xt(be-It/2+z*.006,Nt-ft/2,It-z*.012,ft,z*.02,Oe?"rgba(28,62,40,.92)":"rgba(20,24,46,.86)",Oe?"#7dff8a":"rgba(255,255,255,.22)"),ot(Vt.n,be,Nt-ft*.28,ft*.26,"#fff","center",800,It*.85);for(let ui=0;ui<qs;ui++)i.fillStyle=ui<le?Y:"rgba(255,255,255,.2)",et(be-ft*.44+ui*ft*.23,Nt-ft*.07,ft*.18,ft*.1,3),i.fill();ot(ye?"Maximum":Ro(Ce),be,Nt+ft*.28,ft*.24,ye?"#ffe14a":Oe?"#7dff8a":"#ff8a8a","center",800,It*.85),R.btn.push({x:be,y:Nt,w:It,h:ft,act:()=>{if(!ye){if(!Oe){Qt.bad(),lt(m,"Daf\xFCr fehlen noch "+Ro(Ce-v.cash)+". Fahre Rennen!","#ff9a9a",2);return}v.cash-=Ce,A.up[Ut]++,Qt.buy(),lt(m,Vt.n+" Stufe "+A.up[Ut]+": "+Vt.d,"#7dff8a",1.8),h()}}})})}R.opp||U>T*1.3?de(R,j-vt/2,Nt,vt,ft,"Fertig \u25B6",!0,()=>{m.ready=!0,Qt.wrench()},"#ffe14a"):de(R,j-vt/2,T-z*.065,vt,z*.09,"Fertig \u25B6",!0,()=>{m.ready=!0,Qt.wrench()},"#ffe14a"),de(R,ct+z*.1,T-z*.065,z*.2,z*.065,"\u25C0 Men\xFC",!1,()=>{Qt.tap(),h(),Ft()}),ot("Wischen dreht das Auto",ct+z*.42,T-z*.065,z*.026,"rgba(255,255,255,.6)","center",600),ys(R,T*.42)}function ys(R,m,v=.085){let A=R.p;A.msgT<=0||(i.globalAlpha=Math.min(1,A.msgT*3),he(A.msg,R.lw/2,m,R.u*v,A.msgC,R.lw*.9),i.globalAlpha=1)}function We(R,m,v,A,U,T,z,Z,Y,j){i.globalAlpha=j?.4:.92;let at=i.createRadialGradient(m,v-A*.4,A*.1,m,v,A);at.addColorStop(0,z?"#fff":"rgba(40,48,84,.9)"),at.addColorStop(1,z?T:"rgba(10,12,28,.82)"),i.fillStyle=at,i.beginPath(),i.arc(m,v,A,0,7),i.fill(),i.lineWidth=A*.07,i.strokeStyle=T,i.stroke(),ot(U,m,v,A*.42,z?"#04121c":"#fff","center",900,A*1.7),i.globalAlpha=1,R.btn.push({x:m,y:v,r:A,hold:Z,act:Y})}let Tn=(R,m)=>[...R.ptr.values()].some(v=>v.k===m);function Ms(R,m,v,A,U,T,z,Z){let at=ct=>ci(2.4,7,Le(ct,0,1.03));i.lineCap="butt",i.fillStyle="rgba(6,8,20,.66)",i.beginPath(),i.arc(R,m,v*1.1,0,7),i.fill();let gt=(ct,dt,Et,Nt)=>{i.strokeStyle=Nt,i.lineWidth=v*Et,i.beginPath(),i.arc(R,m,v*.92,at(ct),at(dt)),i.stroke()};gt(0,1,.13,"rgba(255,255,255,.14)"),gt(.97,1.03,.13,"#ff3040"),U&&gt(U[0],U[1],.2,"#39ff6a"),gt(0,Math.min(A.rpm,1.02),.07,Z);let J=at(A.rpm);i.strokeStyle="#fff",i.lineWidth=v*.05,i.lineCap="round",i.beginPath(),i.moveTo(R+Math.cos(J)*v*.55,m+Math.sin(J)*v*.55),i.lineTo(R+Math.cos(J)*v*1.02,m+Math.sin(J)*v*1.02),i.stroke(),ot(T,R,m-v*.02,v*.52,"#fff","center",900),ot(z,R,m+v*.36,v*.2,"#b8c4e0","center",700)}function js(R){let m=R.p,v=m.sim,{lw:A,lh:U,u:T}=R,z=li[m.i],Z=w.tr;if(!v)return;let Y=(R.opp,T*.075),j=T*.62;xt(A/2-j/2,Y-T*.06,j,T*.12,T*.04,"rgba(6,8,20,.7)",z),ot(v.place+".",A/2-j*.37,Y,T*.092,"#ffe14a","center",900),ot("/ "+b.c.length,A/2-j*.22,Y+T*.016,T*.036,"#fff","center",700),ot(`Runde ${Le(v.lap+1,1,b.opt.laps)} / ${b.opt.laps}`,A/2+j*.16,Y-T*.022,T*.038,"#fff"),ot(Co(v.fin||b.t),A/2+j*.16,Y+T*.026,T*.034,"#b8c4e0","center",700);let at=T*.13,gt=T*.19,J=R.top+T*.17,ct=w.bb,dt=at*1.8/Math.max(ct[1]-ct[0],ct[3]-ct[2]),Et=Ct=>gt-(Ct-w.cx)*dt,Nt=Ct=>J-(Ct-w.cz)*dt;i.beginPath();for(let Ct=0;Ct<Z.n;Ct+=6){let se=Z.pts[Ct];Ct?i.lineTo(Et(se[0]),Nt(se[1])):i.moveTo(Et(se[0]),Nt(se[1]))}i.closePath(),i.lineJoin="round",i.strokeStyle="rgba(4,6,16,.75)",i.lineWidth=T*.022,i.stroke(),i.strokeStyle="rgba(255,255,255,.85)",i.lineWidth=T*.008,i.stroke();for(let Ct of b.c){let se=G(Ct);i.fillStyle=se?li[se.i]:"#ffb03a",i.beginPath(),i.arc(Et(Ct.x),Nt(Ct.z),T*(se===m?.015:.009),0,7),i.fill(),se===m&&(i.strokeStyle="#fff",i.lineWidth=T*.004,i.stroke())}if(Ms(A-T*.19,R.top+T*.17,T*.135,v,null,String(Math.round(v.v*3.6)),`km/h \xB7 ${v.gear+1}. Gang`,z),x!=="race")return;let ft=kt(R),vt=Tn(m,"steer");i.globalAlpha=vt?1:.8,xt(ft.x-ft.r*1.15,ft.y-ft.r*.62,ft.r*2.3,ft.r*1.24,ft.r*.62,"rgba(8,10,26,.6)",z);for(let Ct of[-1,1])i.fillStyle=m.st*Ct>.05?z:"rgba(255,255,255,.55)",i.beginPath(),i.moveTo(ft.x+Ct*ft.r*1.02,ft.y),i.lineTo(ft.x+Ct*ft.r*.74,ft.y-ft.r*.22),i.lineTo(ft.x+Ct*ft.r*.74,ft.y+ft.r*.22),i.fill();let $t=ft.r*.46;i.save(),i.translate(ft.x+m.st*ft.r*.3,ft.y),i.rotate(m.st*1.7),i.strokeStyle="#12141f",i.lineWidth=$t*.3,i.beginPath(),i.arc(0,0,$t,0,7),i.stroke(),i.strokeStyle=z,i.lineWidth=$t*.07,i.beginPath(),i.arc(0,0,$t*1.14,0,7),i.stroke(),i.strokeStyle="#c8cede",i.lineWidth=$t*.2,i.beginPath(),i.moveTo(-$t*.85,0),i.lineTo($t*.85,0),i.moveTo(0,0),i.lineTo(0,$t*.85),i.stroke(),i.fillStyle=z,i.beginPath(),i.arc(0,0,$t*.22,0,7),i.fill(),i.restore(),i.globalAlpha=1;let _t=A-R.inR;if(l.gas?(We(R,_t-T*.13,U-T*.15,T*.125,"GAS","#39ff6a",Tn(m,"gas"),"gas"),We(R,_t-T*.38,U-T*.12,T*.095,"BREMSE","#ff4050",Tn(m,"brk"),"brk"),hi(R,_t-T*.3,U-T*.34,T*.1,v)):(hi(R,_t-T*.14,U-T*.17,T*.13,v),We(R,_t-T*.41,U-T*.13,T*.1,"BREMSE","#ff4050",Tn(m,"brk"),"brk")),!b.go){let Ct=Math.ceil(L-.6);Ct>0&&Ct<4&&he(String(Ct),A/2,U*.42,T*.3,"#ffe14a"),ot("Links lenken \xB7 NOS gibt Schub \xB7 Bremse in der Kurve = Drift",A/2,U*.42+T*.21,T*.034,"#fff","center",700,A*.9)}v.wrong>.7&&he("Falsche Richtung!",A/2,U*.32,T*.08,"#ff4050"),ys(R,U*(R.opp?.34:.3))}function hi(R,m,v,A,U){let T=Tn(R.p,"nos")&&U.nos>.02;We(R,m,v,A,"NOS","#3aa8ff",T,"nos",null,U.nos<.03),i.strokeStyle="rgba(255,255,255,.18)",i.lineCap="butt",i.lineWidth=A*.17,i.beginPath(),i.arc(m,v,A*1.14,0,7),i.stroke(),i.strokeStyle="#5cd0ff",i.beginPath(),i.arc(m,v,A*1.14,-Math.PI/2,-Math.PI/2+Math.PI*2*U.nos),i.stroke()}function tr(R){let m=R.p,v=m.sim,{lw:A,lh:U,u:T}=R,z=li[m.i];if(!v)return;let Z=T*.06,Y=Math.min(A*.62,T*1.3),j=A/2-Y/2;if(xt(j-T*.03,Z-T*.045,Y+T*.06,T*.1,T*.035,"rgba(6,8,20,.7)",z),D.c.forEach((_t,Ct)=>{let se=Z-T*.017+Ct*T*.034,It=G(_t),Vt=It?li[It.i]:"#ffb03a",Ut=Le(_t.s/nn,0,1);i.fillStyle="rgba(255,255,255,.16)",et(j,se-T*.007,Y,T*.014,T*.007),i.fill(),i.fillStyle=Vt,et(j,se-T*.007,Math.max(T*.014,Y*Ut),T*.014,T*.007),i.fill(),i.beginPath(),i.arc(j+Y*Ut,se,T*.014,0,7),i.fill()}),x!=="drag")return;let at=D.ph==="burn",gt=A-R.inR,J=A>T*2.2,ct=A/2,dt=J?gt-T*.53:ct,Et=U-T*.19,Nt=T*.165,ft=T*.17+(R.opp?_*.03:0);if(at){let _t=T*.62,Ct=U*.3+(R.opp?0:T*.05);xt(ct-_t*.6,Ct-T*.1,_t*1.2,T*.19,T*.04,"rgba(6,8,20,.75)",z),ot("Reifen warmfahren: GAS halten, im gr\xFCnen Bereich loslassen",ct,Ct-T*.055,T*.03,"#fff","center",800,_t*1.12),i.fillStyle="rgba(255,255,255,.16)",et(ct-_t/2,Ct,_t,T*.045,T*.02),i.fill(),i.fillStyle="#1f8f3e",i.fillRect(ct-_t/2+_t*wn[0],Ct,_t*(wn[1]-wn[0]),T*.045),i.fillStyle=v.heat>wn[1]?"#ff4040":v.heat>wn[0]?"#39ff6a":"#ff9a3a",et(ct-_t/2,Ct+T*.012,Math.max(T*.02,_t*v.heat),T*.021,T*.01),i.fill(),ot(Math.ceil(6-D.t)+"",ct+_t*.54,Ct+T*.022,T*.04,"#ffe14a")}let vt=v.gear>=5?null:v.out?Pi:at?null:gs;if(Ms(dt,Et,Nt,v,vt,v.out?String(Math.round(v.v*3.6)):at?"WARM":"START",v.out?`km/h \xB7 ${v.gear+1}. Gang`:at?"Reifen":"Nadel ins Gr\xFCne",z),v.out&&!v.et&&v.gear<5&&v.rpm>=Pi[0]){let _t=v.rpm<=Pi[1];he(_t?"JETZT!":"SCHALTEN!",dt,Et-Nt*1.45,T*.075,_t?"#39ff6a":"#ff3040")}if(!at&&!v.out){let _t=A/2,Ct=R.opp?T*.3:U*.33,se=D.ph==="tree"?D.tree:D.go?4:0,It=T*.05;xt(_t-It*5.2,Ct-It*1.35,It*10.4,It*2.7,It,"rgba(6,8,20,.72)","rgba(255,255,255,.3)");for(let Vt=0;Vt<4;Vt++){let Ut=Vt<3?se>Vt&&se<4:se>=4;i.fillStyle=Ut?Vt<3?"#ffb020":"#20ff50":"rgba(255,255,255,.12)",Ut&&(i.shadowColor=i.fillStyle,i.shadowBlur=It*1.2),i.beginPath(),i.arc(_t+(Vt-1.5)*It*2.4,Ct,It*.95,0,7),i.fill(),i.shadowBlur=0}D.go?he("START dr\xFCcken!",_t,Ct+It*2.4,T*.07,"#39ff6a"):ot("GAS halten, bei Gr\xFCn START dr\xFCcken",_t,Ct+It*2.1,T*.034,"#fff","center",800)}if(!v.out)We(R,ft,U-T*.18,T*.145,"GAS","#ff9a3a",Tn(m,"gas")||v.inp.gas,"gas");else{We(R,ft,U-T*.18,T*.145,"NOS","#3aa8ff",v.nosOn>0,null,()=>D.tap(v,"nos"),!v.nosN&&v.nosOn<=0);for(let _t=0;_t<v.nosN;_t++)i.fillStyle="#5cd0ff",et(ft-T*.035*v.nosN+_t*T*.07+T*.01,U-T*.415,T*.05,T*.065,T*.016),i.fill()}let $t=v.out&&v.rpm>=Pi[0]&&v.gear<5&&!v.et;!at&&!(v.out&&l.shift)&&We(R,gt-T*.16,U-T*.18,T*.145,v.out?"SCHALTEN":"START","#39ff6a",$t||!v.out&&!!D.go,null,()=>D.tap(v,"go"),v.gear>=5),v.msgT>0&&(i.globalAlpha=Math.min(1,v.msgT*3),he(v.msg,A/2,U*(R.opp?.46:.45),T*.08,["#ff5060","#ffe14a","#39ff6a"][v.msgK],A*.9),i.globalAlpha=1),v.et&&he(Jl(v.et,2)+" s",A/2,U*.38,T*.13,"#ffe14a")}function Di(R){let m=R.p,v=m.sim,{lw:A,lh:U,u:T}=R,z=li[m.i],Z=Math.min(A*.9,T*1.25),Y=A/2,j=tt()&&(C[0]>1||C[1]>1),at=b?v.place===1:m.won,gt=T*(b?.78:.74),J=Le(U/2-gt/2,T*.13,U),ct=R.opp?(U-gt)/2:J;xt(Y-Z/2,ct,Z,gt,T*.05,"rgba(6,8,20,.86)",z);let dt=ct+T*.085;if(he(b?at?"SIEG!":v.place+". Platz":j?C[m.i?1:0]>1?"DUELL GEWONNEN!":"Duell verloren":at?"Lauf gewonnen!":"Lauf verloren",Y,dt,T*.095,at?"#ffe14a":z,Z*.9),dt+=T*.095,b){let ft=b.rank||b.c,vt=Math.ceil(ft.length/2);ft.forEach(($t,_t)=>{let Ct=P.find(Ut=>Ut.sim===$t),se=G($t),It=_t<vt?Y-Z*.46:Y+Z*.02,Vt=dt+_t%vt*T*.052;ot(`${_t+1}. ${Ct.info.name}`,It,Vt,T*.034,se?li[se.i]:"#fff","left",se?900:600,Z*.27),ot($t.fin?Co($t.fin):"f\xE4hrt noch",It+Z*.44,Vt,T*.03,"#b8c4e0","right",600)}),dt+=vt*T*.052+T*.01,ot(`Beste Runde ${v.best?Co(v.best):"\u2013"} \xB7 Spitze ${Math.round(v.top*3.6)} km/h`,Y,dt,T*.032,"#cfe0ff","center",700,Z*.9),dt+=T*.06}else D.c.forEach((ft,vt)=>{let $t=P[vt],_t=G(ft),Ct=dt+vt*T*.075;ot($t.info.name,Y-Z*.46,Ct,T*.036,_t?li[_t.i]:"#ffb03a","left",900,Z*.24),ot(Jl(ft.et,2)+" s",Y-Z*.06,Ct,T*.05,"#fff","center",900),ot(`Reaktion ${Jl(ft.react,2)} s \xB7 ${Math.round(ft.trap*3.6)} km/h`,Y+Z*.46,Ct,T*.029,"#b8c4e0","right",600,Z*.4)}),dt+=T*.155,ot(`Stand ${C[0]} : ${C[1]} \xB7 ${j?"Endstand":"Wer zuerst 2 L\xE4ufe gewinnt"}`,Y,dt,T*.034,"#cfe0ff","center",700,Z*.9),dt+=T*.06;if(ot(`+ ${Ro(m.prize)}`,Y,dt+T*.015,T*.06,"#7dff8a","center",900),dt=ct+gt-T*.12,g<.7)return;let Et=(Z-T*.08)/3;[[tt()&&!j?"N\xE4chster Lauf":"Nochmal","#ffe14a",()=>{j?(C=[0,0],F=1):F++,te(!0)}],["Werkstatt",z,Zt],["Men\xFC","#b8c4d8",Ft]].forEach(([ft,vt,$t],_t)=>de(R,Y+(_t-1)*Et,dt,Et-T*.02,T*.11,ft,_t<2,()=>{Qt.tap(),$t()},vt))}function er(){if(i.clearRect(0,0,f,p),x==="splash"||x==="load"){i.fillStyle="#05060d",i.fillRect(0,0,f,p);for(let R of u)ae(R,()=>{i.save(),i.transform(1,0,-.14,1,R.lh*.07,0),qt("NITRO-NACHT",R.lw/2,R.lh/2,R.u*.14,"#ff2bd6",R.lw*.9),i.restore(),ot(x==="load"?"Strecke wird aufgebaut \u2026":"Motoren laufen warm \u2026",R.lw/2,R.lh/2+R.u*.13,R.u*.04,"#9fdcff","center",700)});return}if(x==="menu"||x==="garage"){M.fog(),s.setSprites([]);for(let R of u){let m=R.p,v=m.orbit,A=x==="menu",U=R.lw/R.lh,T=A?6.4:U>2.6?5.6:U>1.3?6.4:7.2,z=U>2.6?.05:.2;R.scene=M.s,R.pos=N(Math.sin(v)*T,1.35,Math.cos(v)*T),R.look=N(0,A?R.lh>R.lw?-.4:-.35:U>2.6?.02:U>1.3?.1:-.25,0),R.fov=A?42:U>2.6?32:U>1.3?36:50,R.blur=R.nos=R.rollZ=0,R.before=()=>{for(let Y of st)Y.mesh&&(Y.mesh.g.visible=Y===m)};let Z=m.mesh;Z&&(Z.pose({x:0,z:0,h:0,steer:.32,spin:.4}),Z.lampAt({lampS:26,th:{lamp:"#fff"}},0,!1,1.25),Z.gm.uniforms.lights.value=.2)}}else{w.fog(),s.setSprites($());for(let R of u)R.scene=w.s,R.before=()=>{for(let m of P)m.g.visible=m===R.p.car||(m.g.position.x-R.pos.x)**2+(m.g.position.z-R.pos.z)**2>13}}s.render(u,performance.now()/1e3);for(let R of u)ae(R,()=>{x==="menu"?Ke(R):x==="garage"?Qs(R):x==="result"?Di(R):b?js(R):tr(R)});if(u.length>1){i.fillStyle="#05060d";let R=u[0],m=u[1],v=_*.006;R.x===m.x?i.fillRect(0,p/2-v/2,f,v):i.fillRect(f/2-v/2,0,v,p)}}let bs=performance.now();if(Ht(),e)try{Rt()}catch{}let Io=[[0,1],[1,3],[2,3],[0,2]];return{resize:Ht,down:it,move:Lt,up:bt,draw:er,tick:ne,corners:()=>u.length>1&&l.n===1?f>=p?[0,3]:[1,2]:Io[t],running:()=>["race","drag","load"].includes(x)||!!e,save(){if(e)return e;let R={cfg:{...l},score:[...C],round:F,bots:O&&O.bots};return b&&(R.R={t:b.t,over:b.over,pick:b.pick.map(m=>m.t),c:b.c.map(({st:m,...v})=>({...v,inp:{st:0,gas:1,brake:0,nos:0}}))}),R},update(){let R=performance.now(),m=(R-bs)/1e3;bs=R,Mt(m),ne(Math.min(.066,m))},get dbg(){return{cfg:l,pl:st,prof:c,R:b,D,V:s,vs:u,state:x,pace:Dt,toGarage:Zt,startRun:te,toMenu:Ft,layout:Rt,persist:h}},destroy(){if(!d){d=!0,h(),removeEventListener("keydown",mt),removeEventListener("keyup",wt),Fe.stop(),fe();for(let R of st)R.mesh&&R.mesh.dispose();M&&M.dispose(),s.dispose(),n.remove()}}}}window.Nitro3D={create:rg};})();
