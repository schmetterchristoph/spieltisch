// 3D-Bild: Tisch, Kessel, Kugel, Jetons, Licht und Nachbearbeitung (three.js)
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { P, N, STEP, RB, DEFL, surface } from './physics.js';
import { RAIL, DENOMS, PLAQUE, PW, PH } from './layout.js';
import * as Art from './art.js';
export const S = 0.168, BOWL = S * 1.14, CHIP_R = 0.0165, CHIP_H = 0.0046, RAIL_Z = 0.012;
const FOV = 30, CAM = 0.5 / Math.tan((FOV * Math.PI) / 360), MAXC = 900;
const vsQuad = 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
// Auflösung der bewegten Nahaufnahme. Der ruhende Tisch wird immer in voller Bildschirmauflösung gezeichnet.
export const QUAL = [{ px: 1e6, ms: 2, bloom: 3 }, { px: 1.5e6, ms: 4, bloom: 4 }, { px: 2.1e6, ms: 4, bloom: 4 }, { px: 3.7e6, ms: 4, bloom: 5 }, { px: 8.4e6, ms: 4, bloom: 5 }];
const TILE = 1024, FULL = 8.5e6;
const V = (x, y, z) => new T.Vector3(x, y, z), smooth = k => k * k * (3 - 2 * k);
// Drehkörper um die z-Achse; u läuft im Uhrzeigersinn, v von innen (0) nach außen (1)
function lathe(pts, seg = 148, rep = 1) {
  const pos = [], uv = [], idx = [], len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = len[len.length - 1], m = pts.length;
  for (let s = 0; s <= seg; s++) { const a = (-s / seg) * 2 * Math.PI, c = Math.cos(a), d = Math.sin(a); pts.forEach(([r, z], i) => { pos.push(r * c, r * d, z); uv.push((s / seg) * rep, len[i] / L); }); }
  for (let s = 0; s < seg; s++) for (let i = 0; i < m - 1; i++) { const a = s * m + i, b = a + m; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal; for (let i = 0; i < m; i++) { const j = seg * m + i, x = n.getX(i) + n.getX(j), y = n.getY(i) + n.getY(j), z = n.getZ(i) + n.getZ(j), l = Math.hypot(x, y, z) || 1; n.setXYZ(i, x / l, y / l, z / l); n.setXYZ(j, x / l, y / l, z / l); }
  return g;
}
export class Scene {
  constructor(cv) {
    const r = (this.r = new T.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false }));
    r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.shadowMap.autoUpdate = false; r.info.autoReset = false;
    this.s = new T.Scene(); this.s.background = new T.Color('#050302'); this.cam = new T.PerspectiveCamera(FOV, 1, 0.05, 6); this.q = 2; this.t = 0; this.zoom = 0; this.todo = []; this.live = []; this.skip = 2; this.orbit = 0.6; this.tex = []; this.dirty = true; this.flash = 0;
    this.env(); this.materials(); this.wheel(); this.chipMeshes(); this.post();
  }
  ctex(c, o = {}) { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, this.r.capabilities.getMaxAnisotropy()); Object.assign(t, o); this.tex.push(t); return t; }
  // Spiegelungen: dunkler Saal mit warmen Lampen über dem Tisch
  env() {
    const e = new T.Scene(); e.background = new T.Color('#0c0705');
    const box = (x, y, z, a, b, c, col, k) => { const m = new T.Mesh(new T.BoxGeometry(a, b, c), new T.MeshBasicMaterial({ color: new T.Color(col).multiplyScalar(k) })); m.position.set(x, y, z); e.add(m); };
    box(3, 3, 8, 4, 1.4, 0.2, '#ffe0a8', 6); box(-4, 2, 8, 1.4, 4, 0.2, '#ffd9a0', 5); box(1, -5, 7, 5, 1, 0.2, '#ffcf90', 4); box(9, 0, 3, 0.2, 7, 1, '#ff9a40', 3); box(-9, 0, 3, 0.2, 7, 1, '#ffb060', 3); box(0, 9, 3, 9, 0.2, 1, '#ff7040', 2.5); box(0, -9, 3, 9, 0.2, 1, '#c060ff', 1.2); box(0, 0, -9, 20, 20, 0.2, '#0c3a22', 0.8);
    const p = new T.PMREMGenerator(this.r); this.s.environment = p.fromScene(e, 0.02).texture; this.s.environmentIntensity = 0.6; p.dispose(); e.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } });
    const k = (this.key = new T.DirectionalLight('#ffe9c6', 2.6)); k.position.set(-0.55, 0.75, 2.2); k.castShadow = true; k.shadow.mapSize.set(4096, 4096); Object.assign(k.shadow.camera, { near: 0.5, far: 4 }); k.shadow.radius = 5; k.shadow.bias = -0.0004; k.shadow.normalBias = 0.0012; this.s.add(k, k.target);
    this.s.add(new T.HemisphereLight('#fff0d8', '#2a4a34', 0.75));
    this.spot = new T.PointLight('#ffd890', 0.35, 2.2, 1.6); this.spot.position.set(0, 0, 0.75); this.s.add(this.spot);
  }
  materials() {
    const M = (c, o) => new T.MeshStandardMaterial({ color: c, roughness: 0.4, metalness: 0, ...o });
    const w = this.ctex(Art.wood(), { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }), w2 = this.ctex(Art.wood(1024, 256, '#6e3a1c', '#331508'), { wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping });
    this.m = { rail: M('#fff', { map: w, roughness: 0.5, envMapIntensity: 0.4 }), wood: M('#fff', { map: w, roughness: 0.32, side: T.DoubleSide }), cone: M('#fff', { map: w2, roughness: 0.42, envMapIntensity: 0.8, side: T.DoubleSide }), gold: M('#ffc65a', { metalness: 1, roughness: 0.2, envMapIntensity: 1.7, side: T.DoubleSide }), brass: M('#d9a445', { metalness: 1, roughness: 0.32, envMapIntensity: 1.3, side: T.DoubleSide }), track: M('#9a6a4a', { map: w2, roughness: 0.4, side: T.DoubleSide }), bright: M('#ffcf70', { metalness: 0.45, roughness: 0.3, envMapIntensity: 1.6, side: T.DoubleSide }), ivory: M('#fffaf0', { roughness: 0.12, envMapIntensity: 1.4 }), inlay: M('#c9973f', { metalness: 0.6, roughness: 0.6 }) };
  }
  mesh(g, m, p = this.s, cast = true) { const o = new T.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; p.add(o); return o; }
  // Tischrahmen und Filz hängen vom Bildformat ab
  table(w, h) {
    if (this.tab) { this.s.remove(this.tab); this.tab.traverse(o => o.geometry && o.geometry.dispose()); for (const x of [this.feltTex, this.feltMat, this.tabTex, this.tabMat]) x.dispose(); }
    const G = (this.tab = new T.Group()); this.s.add(G);
    const px = Math.min(4096 / w, Math.max(1100, this.nu)); this.feltTex = this.ctex(Art.felt(w, h, px, BOWL)); this.feltMat = new T.MeshStandardMaterial({ map: this.feltTex, roughness: 0.92, envMapIntensity: 0.35 });
    this.mesh(new T.PlaneGeometry(w, h), this.feltMat, G, false);
    // doppelte Bildschirmdichte: die erste Verkleinerungsstufe trifft genau ein Bildschirmpixel
    this.tabTex = this.ctex(Art.tableauTex(Math.min(4096 / Art.TAB.w, 2 * this.nu))); this.tabMat = new T.MeshStandardMaterial({ map: this.tabTex, transparent: true, roughness: 0.92, envMapIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 });
    for (let s = 0; s < 4; s++) { const a = (-s * Math.PI) / 2, d = Art.TAB.y - (s % 2 ? w : h) / 2, m = this.mesh(new T.PlaneGeometry(Art.TAB.w, Art.TAB.h), this.tabMat, G, false); m.rotation.z = a; m.position.set(-Math.sin(a) * d, Math.cos(a) * d, 0.0002); }
    const o = 0.08;
    for (let s = 0; s < 4; s++) {
      const len = (s % 2 ? h : w) / 2, dep = (s % 2 ? w : h) / 2, sh = new T.Shape([[-len - o, -o], [len + o, -o], [len - RAIL, RAIL], [-len + RAIL, RAIL]].map(p => new T.Vector2(...p)));
      const g = new T.ExtrudeGeometry(sh, { depth: RAIL_Z - 0.004, bevelEnabled: true, bevelSize: 0.004, bevelOffset: -0.004, bevelThickness: 0.004, bevelSegments: 3 }), uv = g.attributes.uv, ps = g.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, ps.getX(i) * 0.9 + s * 0.37, ps.getY(i) * 3.2 + ps.getZ(i) * 4 + s * 0.29);
      const q = this.mesh(g, this.m.rail, G); const b = this.mesh(new T.BoxGeometry(2 * (len - RAIL) + 0.002, 0.0035, RAIL_Z + 0.003), this.m.inlay, G); const c = this.mesh(new T.BoxGeometry(2 * (len - RAIL) + 0.03, 0.0014, 0.001), this.m.brass, G, false);
      const a = (-s * Math.PI) / 2; for (const [m, y, z] of [[q, 0, 0], [b, RAIL, RAIL_Z / 2], [c, RAIL - 0.008, RAIL_Z + 0.0003]]) { m.rotation.z = a; m.position.set(-Math.sin(a) * (y - dep), Math.cos(a) * (y - dep), z); }
    }
    const c = this.key.shadow.camera; c.left = -w / 2 - 0.1; c.right = w / 2 + 0.1; c.top = h / 2 + 0.15; c.bottom = -h / 2 - 0.15; c.updateProjectionMatrix(); this.dirty = true;
  }
  wheel() {
    const W = (this.bowl = new T.Group()), R = (this.rotor = new T.Group()); W.scale.setScalar(S); this.s.add(W); W.add(R); const m = this.m;
    this.mesh(lathe([[1.14, 0], [1.14, 0.27], [1.125, 0.3], [1.1, 0.315], [1.05, 0.32], [1.02, 0.315], [1.0, 0.295], [1.0, P.zTrack]], 148, 5), m.wood, W);
    this.mesh(lathe([[P.lip, P.zLip], [1, P.zTrack]], 148, 6), m.track, W);
    this.mesh(lathe([[P.ring, P.zCone - 0.03], [P.ring, P.zCone], [P.lip, P.zLip]], 148, 8), m.cone, W);
    const ringAt = (r, z, t, mat, p) => { const g = new T.TorusGeometry(r, t, 8, 148); g.translate(0, 0, z); return this.mesh(g, mat, p); };
    ringAt(1.075, 0.318, 0.011, m.gold, W); ringAt(P.lip, P.zLip + 0.001, 0.005, m.gold, W); ringAt(P.ring + 0.006, P.zCone + 0.002, 0.008, m.gold, W); ringAt(1.14, 0.03, 0.018, m.brass, W);
    const dia = []; for (const d of DEFL) { const g = new T.OctahedronGeometry(1, 0); g.scale(d.flat ? 0.022 : 0.06, d.flat ? 0.06 : 0.022, 0.02); g.rotateY(-Math.atan2(P.zLip - P.zCone, P.lip - P.ring)); g.translate(P.defR, 0, surface(P.defR) + 0.012); g.rotateZ(d.a); dia.push(g); } this.mesh(mergeGeometries(dia), m.bright, W);
    const T1 = o => new T.MeshStandardMaterial({ side: T.DoubleSide, envMapIntensity: 0.8, ...o });
    this.mesh(lathe([[P.pock, P.zPock], [P.ring - 0.004, P.zRing]]), T1({ map: this.ctex(Art.ring()), roughness: 0.55, envMapIntensity: 0.4 }), R, false);
    this.mesh(lathe([[P.inner, P.zPock], [P.inner, P.zFloor], [P.pock, P.zFloor], [P.pock, P.zPock]]), T1({ map: this.ctex(Art.pockets()), roughness: 0.5 }), R, false);
    ringAt(P.pock, P.zPock, 0.005, m.gold, R); ringAt(P.inner, P.zPock, 0.006, m.gold, R);
    const f = []; for (let i = 0; i < N; i++) { const g = new T.BoxGeometry(P.pock - P.inner, 0.008, P.zFret - P.zFloor); g.translate((P.pock + P.inner) / 2, 0, (P.zFret + P.zFloor) / 2); g.rotateZ(i * STEP); f.push(g); } this.mesh(mergeGeometries(f), m.gold, R);
    this.mesh(lathe([[0.1, 0.17], [0.2, 0.135], [0.32, 0.098], [P.inner, P.zPock]], 148, 6), m.cone, R); ringAt(0.27, 0.115, 0.005, m.gold, R);
    this.mesh(lathe([[0, 0.4], [0.02, 0.398], [0.035, 0.38], [0.035, 0.36], [0.018, 0.34], [0.025, 0.31], [0.055, 0.29], [0.06, 0.265], [0.03, 0.245], [0.035, 0.21], [0.075, 0.185], [0.11, 0.17], [0.115, 0.155]].reverse(), 48), m.gold, R);
    const arm = []; for (let i = 0; i < 4; i++) { const c = new T.CylinderGeometry(0.011, 0.014, 0.17, 12); c.rotateZ(-Math.PI / 2); c.translate(0.13, 0, 0.268); const b = new T.SphereGeometry(0.028, 20, 14); b.translate(0.225, 0, 0.268); for (const g of [c, b]) { g.rotateZ((i * Math.PI) / 2); arm.push(g); } } this.mesh(mergeGeometries(arm), m.gold, R);
    this.ball = this.mesh(new T.SphereGeometry(RB, 28, 20), m.ivory, W); this.ball.visible = false;
  }
  chipMeshes() {
    const g = new T.CylinderGeometry(1, 1, 1, 40); g.rotateX(Math.PI / 2); g.rotateZ(Math.PI / 2); g.translate(0, 0, 0.5); this.chips = {};
    // Goldplakette: abgerundete Platte mit Fase
    const b = 0.06, r = 0.2, w = PW - b, h = PH - b, sh = new T.Shape(); sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.quadraticCurveTo(w, -h, w, -h + r); sh.lineTo(w, h - r); sh.quadraticCurveTo(w, h, w - r, h); sh.lineTo(-w + r, h); sh.quadraticCurveTo(-w, h, -w, h - r); sh.lineTo(-w, -h + r); sh.quadraticCurveTo(-w, -h, -w + r, -h);
    const pg = new T.ExtrudeGeometry(sh, { depth: 0.64, bevelEnabled: true, bevelSize: b, bevelThickness: 0.18, bevelSegments: 2, curveSegments: 6 }); pg.translate(0, 0, 0.18); const pu = pg.attributes.uv, pp = pg.attributes.position; for (let i = 0; i < pu.count; i++) pu.setXY(i, (pp.getX(i) / PW + 1) / 2, (pp.getY(i) / PH + 1) / 2);
    const add = (d, geo, mats) => { const m = (this.chips[d] = new T.InstancedMesh(geo, mats, MAXC)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.count = 0; this.s.add(m); };
    add(PLAQUE, pg, [new T.MeshStandardMaterial({ map: this.ctex(Art.plaque()), roughness: 0.34, metalness: 0.35, envMapIntensity: 1.2 }), this.m.bright]);
    for (const d of DENOMS) { if (d === PLAQUE) continue; const top = new T.MeshStandardMaterial({ map: this.ctex(Art.chipTop(d)), roughness: 0.35 }), side = new T.MeshStandardMaterial({ map: this.ctex(Art.chipSide(d)), roughness: 0.4 }); add(d, g, [side, top, top]); }
    // Dolly: gläserner Marker auf der Gewinnzahl
    this.dolly = [0, 1, 2, 3].map(() => { const o = new T.Group(), a = this.mesh(lathe([[0, 0.034], [0.004, 0.033], [0.006, 0.029], [0.004, 0.024], [0.0045, 0.014], [0.012, 0.008], [0.015, 0.003], [0.015, 0]].reverse(), 32), this.m.bright, o); a.receiveShadow = false; o.visible = false; this.s.add(o); return o; });
    this._m = new T.Matrix4(); this._q = new T.Quaternion(); this._z = V(0, 0, 1);
  }
  // Liste {d,x,y,z,rot,s} in Tischkoordinaten
  setChips(list) {
    for (const d of DENOMS) this.chips[d].count = 0;
    for (const c of list) { const m = this.chips[c.d]; if (m.count >= MAXC) continue; const s = c.s || 1; this._m.compose(V(c.x, c.y, c.z), this._q.setFromAxisAngle(this._z, c.rot || 0), V(CHIP_R * s, CHIP_R * s, CHIP_H * s)); m.setMatrixAt(m.count++, this._m); }
    for (const d of DENOMS) this.chips[d].instanceMatrix.needsUpdate = true; this.dirty = true;
  }
  post() {
    this.mk = (w, h, o = {}) => new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, ...o }); const q = (f, un) => new T.ShaderMaterial({ vertexShader: vsQuad, fragmentShader: f, uniforms: un, depthTest: false, depthWrite: false });
    this.pq = new T.Mesh(new T.PlaneGeometry(2, 2)); this.pq.frustumCulled = false; this.ps = new T.Scene(); this.ps.add(this.pq); this.pc = new T.Camera();
    this.mDown = q('varying vec2 u;uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,u).rgb*4.;c+=texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb;c/=8.;if(th>0.){c=min(c,vec3(10.));float b=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,b);}gl_FragColor=vec4(c,1.);}', { t: { value: null }, px: { value: new T.Vector2() }, th: { value: 0 } });
    this.mUp = q('varying vec2 u;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);c+=texture2D(t,u+vec2(-px.x*2.,0.)).rgb+texture2D(t,u+vec2(px.x*2.,0.)).rgb+texture2D(t,u+vec2(0.,px.y*2.)).rgb+texture2D(t,u-vec2(0.,px.y*2.)).rgb;c+=2.*(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u-vec2(px.x,-px.y)).rgb);gl_FragColor=vec4(c/12.*.85,1.);}', { t: { value: null }, px: { value: new T.Vector2() } }); this.mUp.blending = T.AdditiveBlending; this.mUp.transparent = true;
    this.mOut = q('varying vec2 u;uniform sampler2D t,b;uniform float f,v,ti,k,a;uniform vec2 px;uniform vec4 r;uniform vec2 m;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec2 q=u*m;vec3 c=texture2D(t,q).rgb;if(a>0.){vec3 n=min(texture2D(t,q+vec2(px.x,0.)).rgb,vec3(1.5))+min(texture2D(t,q-vec2(px.x,0.)).rgb,vec3(1.5))+min(texture2D(t,q+vec2(0.,px.y)).rgb,vec3(1.5))+min(texture2D(t,q-vec2(0.,px.y)).rgb,vec3(1.5));c=max(c+(min(c,vec3(1.5))*4.-n)*a,vec3(0.));}if(k>0.)c+=texture2D(b,q).rgb*.32*k;c+=c*f*.5;vec2 s=r.xy+u*r.zw,d=s-.5;c*=1.-dot(d,d)*v;c=aces(c*.95);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));c+=(fract(sin(dot(u*913.7+ti,vec2(12.9898,78.233)))*43758.5)-.5)/170.;gl_FragColor=vec4(c,1.);}', { t: { value: null }, b: { value: null }, f: { value: 0 }, v: { value: 0.35 }, ti: { value: 0 }, k: { value: 1 }, a: { value: 0 }, px: { value: new T.Vector2() }, m: { value: new T.Vector2(1, 1) }, r: { value: new T.Vector4(0, 0, 1, 1) } });
    this.mCopy = q('varying vec2 u;uniform sampler2D t;void main(){gl_FragColor=vec4(texture2D(t,u).rgb,1.);}', { t: { value: null } });
  }
  // w,h in Pixeln, u = Pixel je Einheit. Die Leinwand hat immer die volle Bildschirmauflösung.
  size(w, h, u) {
    this.w = w; this.h = h; this.u = u; const dpr = Math.min(devicePixelRatio || 1, 3, Math.sqrt(FULL / (w * h))); this.pw = Math.max(2, Math.round(w * dpr)); this.ph = Math.max(2, Math.round(h * dpr)); this.nu = (u * this.ph) / h; this.r.setSize(this.pw, this.ph, false);
    if (this.cache) this.cache.dispose(); this.cache = new T.WebGLRenderTarget(this.pw, this.ph, { depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); if (!this.tile) this.tile = this.mk(TILE, TILE, { samples: 4, depthBuffer: true });
    this.targets(); this.cam.aspect = w / h; this.D = (CAM * h) / u; const k = `${w}|${h}|${this.ph}`; if (k !== this.tabKey) { this.tabKey = k; this.table(w / u, h / u); } this.redraw();
  }
  targets() { // Zwischenbilder für die bewegte Nahaufnahme
    for (const t of [this.rt, ...(this.mips || [])]) t && t.dispose(); const Q = QUAL[this.q], f = Math.min(1, Math.sqrt(Q.px / (this.pw * this.ph))), w = Math.round(this.pw * f), h = Math.round(this.ph * f);
    this.rt = this.mk(w, h, { samples: Q.ms, depthBuffer: true }); this.mips = []; let a = w, b = h; for (let i = 0; i < Q.bloom; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(this.mk(a, b)); }
  }
  setQ(q) { this.q = q; this.targets(); }
  redraw() { this.todo = [[0, 0, this.w, this.h]]; this.dirty = true; }
  // Bereich um einen Tischpunkt neu zeichnen (halbe Breite und Höhe in u); live = nur in diesem Bild
  touch(x, y, hw, hh, live) { const u = this.u, r = [this.w / 2 + (x - hw) * u, this.h / 2 - (y + hh) * u, 2 * hw * u, 2 * hh * u]; (live ? this.live : this.todo).push(r); this.dirty = true; }
  // zoom 0 = gerader Blick auf den Tisch, 1 = nah am Kessel, Kamera kreist langsam um alle vier Seiten
  frame(dt, ph) {
    this.t += dt; const k = smooth(this.zoom), tilt = k * 0.52, c = this.cam; if (this.zoom > 0) this.orbit += dt * 0.3; const near = CAM * 0.47, D = Math.exp(Math.log(this.D) * (1 - k) + Math.log(near) * k), a = this.orbit, z0 = 0.028 * k;
    c.position.set(D * Math.sin(tilt) * Math.cos(a), D * Math.sin(tilt) * Math.sin(a), z0 + D * Math.cos(tilt)); c.up.set(0, 1, 0); c.lookAt(0, 0, z0); c.updateProjectionMatrix();
    this.rotor.rotation.z = ph.a; const b = !!(ph.on || ph.rest); this.ball.visible = b; if (b) this.ball.position.set(ph.p.x, ph.p.y, ph.p.z); if (b && (ph.on || this.zoom > 0)) this.dirty = true; this.flash = Math.max(0, this.flash - dt * 1.6);
  }
  // Bildschirmpunkt (0..w, 0..h) eines Tischpunkts
  project(x, y, z = 0) { const v = V(x, y, z).project(this.cam); return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h }; }
  pass(m, t) { this.pq.material = m; this.r.setRenderTarget(t); this.r.render(this.ps, this.pc); }
  // Ein Rechteck des ruhenden Tischs in voller Schärfe berechnen, in Kacheln, damit kein riesiges Zwischenbild nötig ist
  area([x, y, w, h]) {
    const f = this.pw / this.w, x0 = Math.max(0, Math.floor(x * f)), y0 = Math.max(0, Math.floor(y * f)), x1 = Math.min(this.pw, Math.ceil((x + w) * f)), y1 = Math.min(this.ph, Math.ceil((y + h) * f)), o = this.mOut.uniforms;
    for (let ty = y0; ty < y1; ty += TILE) for (let tx = x0; tx < x1; tx += TILE) {
      const tw = Math.min(TILE, x1 - tx), th = Math.min(TILE, y1 - ty); this.cam.setViewOffset(this.pw, this.ph, tx, ty, tw, th); this.tile.viewport.set(0, 0, tw, th); this.tile.scissor.set(0, 0, tw, th); this.tile.scissorTest = true; this.r.autoClear = true; this.r.setRenderTarget(this.tile); this.r.render(this.s, this.cam);
      const by = this.ph - ty - th; o.t.value = this.tile.texture; o.k.value = o.a.value = o.f.value = 0; o.v.value = 0.3; o.ti.value = 0; o.m.value.set(tw / TILE, th / TILE); o.r.value.set(tx / this.pw, by / this.ph, tw / this.pw, th / this.ph); this.cache.viewport.set(tx, by, tw, th); this.r.autoClear = false; this.pass(this.mOut, this.cache);
    }
    this.cam.clearViewOffset();
  }
  render() {
    const r = this.r; this.n = (this.n || 0) + 1; if (this.dirty || (this.n & 3) === 0) { r.shadowMap.needsUpdate = true; this.dirty = false; }
    if (this.zoom === 0) {
      // Ruhender Tisch: gespeichertes Bild, neu berechnet wird nur, was sich geändert hat, und der drehende Kessel
      const q = this.todo.splice(0, 1), b = BOWL * 1.05 * this.u; for (const a of q) this.area(a); if (!q.length && this.n % this.skip === 0) this.area([this.w / 2 - b, this.h / 2 - b, 2 * b, 2 * b]); for (const a of this.live) this.area(a); this.live = [];
      this.mCopy.uniforms.t.value = this.cache.texture; r.autoClear = false; this.pass(this.mCopy, null); return;
    }
    r.autoClear = true; r.setRenderTarget(this.rt); r.render(this.s, this.cam); const M = this.mips; let src = this.rt;
    M.forEach((t, i) => { this.mDown.uniforms.t.value = src.texture; this.mDown.uniforms.px.value.set(1 / src.width, 1 / src.height); this.mDown.uniforms.th.value = i ? 0 : 1.25; this.pass(this.mDown, t); src = t; });
    r.autoClear = false; for (let i = M.length - 1; i > 0; i--) { this.mUp.uniforms.t.value = M[i].texture; this.mUp.uniforms.px.value.set(0.5 / M[i].width, 0.5 / M[i].height); this.pass(this.mUp, M[i - 1]); }
    const o = this.mOut.uniforms, k = smooth(this.zoom); o.t.value = this.rt.texture; o.b.value = M[0].texture; o.k.value = k; o.a.value = 0.16; o.px.value.set(1 / this.rt.width, 1 / this.rt.height); o.m.value.set(1, 1); o.r.value.set(0, 0, 1, 1); o.f.value = this.flash; o.v.value = 0.3 + 0.9 * k; o.ti.value = this.t % 7; this.pass(this.mOut, null);
  }
  dispose() { this.s.traverse(o => { o.geometry && o.geometry.dispose(); const m = o.material; m && (Array.isArray(m) ? m : [m]).forEach(x => x.dispose()); }); this.tex.forEach(t => t.dispose()); for (const t of [this.rt, this.tile, this.cache, ...(this.mips || [])]) t && t.dispose(); this.r.dispose(); this.r.forceContextLoss(); }
}
