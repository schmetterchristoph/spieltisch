// Die Purzel: knuffige Würfel-Tierchen mit großen Augen, Stummelfüßen und Hüten (eigener Entwurf)
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
export const KINDS = ['Hase', 'Drache', 'Katze', 'Frosch', 'Bär', 'Küken', 'Funki', 'Igel'], HATS = ['ohne Hut', 'Krone', 'Zylinder', 'Partyhut', 'Wichtelmütze', 'Blume', 'Kochmütze', 'Taucherbrille'];
// Teil mit fester Farbe; Farbe darf auch (x,y,z) => Farbe sein
export function part(g, col, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0]) {
  g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(...s)));
  const n = g.attributes.position.count, a = new Float32Array(n * 3), c = new T.Color(typeof col === 'function' ? '#fff' : col), q = g.attributes.position; for (let i = 0; i < n; i++) { if (typeof col === 'function') c.set(col(q.getX(i), q.getY(i), q.getZ(i))); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute('color', new T.BufferAttribute(a, 3)); return g;
}
export const merge = l => { const g = mergeGeometries(l); l.forEach(x => x.dispose()); return g; };
const ball = (r = 1, n = 14) => new T.SphereGeometry(r, n, Math.ceil(n * 0.7)), rb = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 3, r), cone = (r, h, n = 14) => new T.ConeGeometry(r, h, n), cyl = (a, b, h, n = 18) => new T.CylinderGeometry(a, b, h, n);
const mix = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();
function hat(i) {
  switch (i) {
    case 1: return [part(cyl(0.27, 0.23, 0.13, 20), '#ffc62e', [0, 0.06, 0]), ...[0, 1, 2, 3, 4, 5].map(k => part(cone(0.075, 0.2, 6), '#ffd85a', [Math.sin(k * 1.047) * 0.23, 0.2, Math.cos(k * 1.047) * 0.23])), ...[0, 1, 2, 3, 4, 5].map(k => part(ball(0.035, 8), k % 2 ? '#ff4f6d' : '#3fb8ff', [Math.sin(k * 1.047) * 0.255, 0.07, Math.cos(k * 1.047) * 0.255]))];
    case 2: return [part(cyl(0.38, 0.38, 0.04, 24), '#2b2540'), part(cyl(0.25, 0.22, 0.38, 24), '#2b2540', [0, 0.2, 0]), part(cyl(0.232, 0.228, 0.08, 24), '#ff5a7a', [0, 0.07, 0])];
    case 3: return [part(cone(0.24, 0.5, 20), (x, y) => (Math.floor(y * 9) % 2 ? '#ff6fb0' : '#5ad1ff'), [0, 0.24, 0]), part(ball(0.08, 10), '#fff2a8', [0, 0.51, 0])];
    case 4: return [part(cyl(0.31, 0.33, 0.12, 22), '#fff'), part(cone(0.28, 0.42, 20), '#d8343f', [0, 0.24, 0]), part(cone(0.13, 0.32, 14), '#d8343f', [0.13, 0.42, 0], [1, 1, 1], [0, 0, -1.3]), part(ball(0.09, 12), '#fff', [0.3, 0.44, 0])];
    case 5: return [part(cyl(0.02, 0.02, 0.2, 8), '#3f9e4d', [0, 0.1, 0]), part(ball(0.085, 12), '#ffcf3a', [0, 0.27, 0.02]), ...[0, 1, 2, 3, 4, 5].map(k => part(ball(0.1, 10), '#ff7ab8', [Math.sin(k * 1.047) * 0.15, 0.27 + Math.cos(k * 1.047) * 0.15, 0], [1, 1, 0.45]))];
    case 6: return [part(cyl(0.25, 0.25, 0.2, 22), '#fff', [0, 0.1, 0]), ...[0, 1, 2, 3, 4].map(k => part(ball(0.17, 12), '#fff', [Math.sin(k * 1.257) * 0.16, 0.28, Math.cos(k * 1.257) * 0.16])), part(ball(0.18, 12), '#fff', [0, 0.35, 0])];
    case 7: return [part(new T.TorusGeometry(0.36, 0.03, 6, 26), '#20435c', [0, -0.27, 0], [1.13, 1, 1.02], [Math.PI / 2, 0, 0]), part(rb(0.62, 0.3, 0.1, 0.05), '#ff8a2b', [0, -0.27, 0.36]), part(rb(0.52, 0.21, 0.04, 0.02), '#a8e8ff', [0, -0.27, 0.41])];
    default: return [];
  }
}
export class Figure {
  constructor(kind, hatI, col, mat) {
    this.o = new T.Group(); this.b = new T.Group(); this.o.add(this.b); this.t = Math.random() * 9; this.sq = 0; this.roll = 0; this.run = 0; this.blink = 2; const M = (l, p = this.b) => { const m = new T.Mesh(merge(l), mat); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };
    const dark = mix(col, '#1c1440', 0.28), light = mix(col, '#ffffff', 0.62), k = KINDS[kind], L = [part(rb(0.8, 0.78, 0.68, 0.21), col, [0, 0.55, 0]), part(ball(0.3, 16), light, [0, 0.42, 0.2], [0.95, 0.92, 0.6])];
    const two = f => [f(-1), f(1)]; let eyeY = 0.66, eyeX = 0.17, eyeZ = 0.315;
    if (k === 'Hase') L.push(...two(s => part(rb(0.17, 0.52, 0.11, 0.05), col, [s * 0.19, 1.13, -0.04], [1, 1, 1], [-0.12, 0, -s * 0.16])), ...two(s => part(rb(0.09, 0.38, 0.03, 0.014), '#ffb3c8', [s * 0.19, 1.13, 0.02], [1, 1, 1], [-0.12, 0, -s * 0.16])), part(ball(0.13, 12), '#fff', [0, 0.38, -0.36]), part(ball(0.05, 10), '#ff7f9f', [0, 0.54, 0.37]));
    if (k === 'Drache') L.push(...two(s => part(cone(0.08, 0.26, 10), '#fff0c4', [s * 0.22, 1.03, 0.02], [1, 1, 1], [-0.25, 0, -s * 0.3])), ...[0, 1, 2].map(i => part(cone(0.1, 0.22, 4), '#ffb02e', [0, 0.92 - i * 0.24, -0.33 - (i === 1 ? 0.07 : 0)], [0.6, 1, 1], [-0.7 - i * 0.45, 0, 0])), part(cone(0.14, 0.46, 10), dark, [0, 0.28, -0.48], [1, 1, 1], [-1.9, 0, 0]), ...two(s => part(ball(0.025, 6), dark, [s * 0.06, 0.53, 0.37])), ...two(s => part(cone(0.22, 0.4, 3), dark, [s * 0.47, 0.68, -0.22], [0.35, 1, 1], [0, 0, -s * 1.1])));
    if (k === 'Katze') L.push(...two(s => part(cone(0.15, 0.28, 4), col, [s * 0.24, 1.02, 0], [1, 1, 0.6], [0, 0, -s * 0.12])), ...two(s => part(cone(0.085, 0.17, 4), '#ffb3c8', [s * 0.24, 1.0, 0.065], [1, 1, 0.4], [0, 0, -s * 0.12])), part(ball(0.045, 8), '#ff7f9f', [0, 0.55, 0.37]), ...[0, 1, 2, 3].map(i => part(ball(0.085, 10), i > 2 ? '#fff' : col, [0.05 * i, 0.3 + i * 0.13, -0.38 - Math.sin(i) * 0.08])), ...two(s => part(rb(0.2, 0.02, 0.02, 0.009), dark, [s * 0.33, 0.5, 0.34], [1, 1, 1], [0, s * 0.5, s * 0.12])));
    if (k === 'Frosch') { eyeY = 0.98; eyeX = 0.21; eyeZ = 0.1; L.push(...two(s => part(ball(0.19, 14), col, [s * 0.21, 0.95, 0.02])), part(new T.TorusGeometry(0.2, 0.022, 6, 18, 2.4), dark, [0, 0.68, 0.335], [1, 0.75, 1], [0, 0, Math.PI + 0.37]), ...[[-0.2, 0.75], [0.12, 0.88]].map(p => part(ball(0.07, 8), dark, [p[0], p[1], -0.31], [1, 1, 0.4]))); }
    if (k === 'Bär') L.push(...two(s => part(ball(0.15, 12), col, [s * 0.29, 0.97, 0], [1, 1, 0.6])), ...two(s => part(ball(0.085, 10), light, [s * 0.29, 0.97, 0.06], [1, 1, 0.5])), part(ball(0.15, 12), light, [0, 0.52, 0.31], [1.1, 0.8, 0.6]), part(ball(0.055, 8), '#2b2540', [0, 0.57, 0.4], [1.3, 0.9, 0.8]), part(ball(0.1, 10), col, [0, 0.35, -0.36]));
    if (k === 'Küken') L.push(part(cone(0.1, 0.2, 4), '#ff9326', [0, 0.55, 0.42], [1.2, 1, 0.8], [Math.PI / 2, 0, 0]), ...[-1, 0, 1].map(s => part(cone(0.055, 0.24, 8), dark, [s * 0.07, 1.02, 0], [1, 1, 1], [0, 0, -s * 0.45])), ...[-1, 0, 1].map(s => part(rb(0.1, 0.06, 0.28, 0.025), dark, [s * 0.1, 0.42, -0.42], [1, 1, 1], [0.5, s * 0.3, 0])));
    if (k === 'Funki') L.push(part(cyl(0.02, 0.02, 0.26, 8), '#5a6478', [0, 1.05, 0]), part(ball(0.085, 12), '#ffe14d', [0, 1.22, 0]), ...two(s => part(cyl(0.13, 0.13, 0.08, 16), '#5a6478', [s * 0.42, 0.62, 0], [1, 1, 1], [0, 0, Math.PI / 2])), ...[0, 1, 2].map(i => part(rb(0.075, 0.075, 0.03, 0.012), ['#ff5a6a', '#ffd23a', '#4ade80'][i], [(i - 1) * 0.12, 0.36, 0.375])));
    if (k === 'Igel') { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) L.push(part(cone(0.085, 0.26, 5), (i + j) % 2 ? '#5b3b2a' : '#7a5238', [(j - 1.5) * 0.2, 0.34 + i * 0.2, -0.36 + (i === 3 ? 0.16 : 0)], [1, 1, 1], [-1.5 + (i > 1 ? (i - 1) * 0.45 : 0), 0, 0])); L.push(part(cone(0.1, 0.2, 10), light, [0, 0.54, 0.38], [1, 1, 0.9], [Math.PI / 2, 0, 0]), part(ball(0.05, 8), '#2b2540', [0, 0.54, 0.49])); }
    if (!['Küken', 'Frosch', 'Igel'].includes(k)) L.push(part(new T.TorusGeometry(0.085, 0.017, 6, 14, 2.2), '#43264a', [0, 0.49, 0.36], [1, 1, 1], [0.1, 0, Math.PI + 0.47]));
    M(L); const hy = k === 'Frosch' ? 0.93 : 0.93, H = hat(hatI); if (H.length) { const m = M(H); m.position.set(0, hatI === 7 && k === 'Frosch' ? 1.22 : hy, 0); if (k === 'Hase' || k === 'Drache' || k === 'Katze') m.scale.setScalar(hatI === 7 ? 1 : 0.86); }
    this.eye = M([...two(s => part(ball(0.115, 14), '#ffffff', [s * eyeX, 0, 0], [1, 1.18, 0.55])), ...two(s => part(ball(0.066, 12), '#251a3a', [s * (eyeX - 0.012), -0.005, 0.05], [1, 1.2, 0.5])), ...two(s => part(ball(0.024, 8), '#ffffff', [s * eyeX + 0.018, 0.04, 0.082]))]); this.eye.position.set(0, eyeY, eyeZ); this.eye.castShadow = false;
    this.feet = two(s => { const m = M([part(rb(0.25, 0.16, 0.34, 0.07), dark, [0, 0, 0.04])]); m.position.set(s * 0.2, 0.08, 0); return m; });
    this.arms = two(s => { const g = new T.Group(); g.position.set(s * 0.4, 0.58, 0.02); this.b.add(g); M([part(rb(0.15, 0.3, 0.17, 0.07), col, [s * 0.04, -0.11, 0]), part(ball(0.09, 10), light, [s * 0.04, -0.26, 0.01])], g); return g; });
  }
  // c: Figur aus der Physik; party: Jubel
  update(dt, c, party) {
    this.t += dt; const sp = c.ground ? Math.hypot(c.vx, c.vz) : 0, tum = c.tum > 0, air = !c.ground && !party; this.run += dt * (4 + sp * 2.3); const w = Math.min(1, sp / 4), a = Math.sin(this.run) * w;
    if (c.land) { this.sq = -c.land * 0.45; c.land = 0; } this.sq += ((air ? Math.max(-0.12, Math.min(0.2, Math.abs(c.vy) * 0.013)) : 0) - this.sq) * Math.min(1, dt * 11);
    let y = 1 + this.sq + Math.abs(Math.cos(this.run)) * 0.05 * w + Math.sin(this.t * 2.6) * 0.012; const hop = party ? Math.abs(Math.sin(this.t * 5)) : 0; y += hop * 0.08; this.b.scale.set(2 - y > 0 ? 1 + (1 - y) * 0.6 : 1, y, 1 + (1 - y) * 0.6);
    if (tum) this.roll += dt * 13; else this.roll += (Math.round(this.roll / (2 * Math.PI)) * 2 * Math.PI - this.roll) * Math.min(1, dt * 12); this.b.rotation.x = this.roll + w * 0.13; this.b.position.y = (tum ? 0.25 : 0) + hop * 0.4; this.b.rotation.z = Math.sin(this.run) * 0.05 * w;
    this.feet.forEach((f, i) => { const q = i ? -a : a; f.position.z = q * 0.24; f.position.y = 0.08 + Math.max(0, Math.cos(this.run + (i ? Math.PI : 0))) * 0.13 * w; f.rotation.x = air ? 0.5 : -q * 0.4; });
    this.arms.forEach((f, i) => { const s = i ? 1 : -1; f.rotation.x = air || tum ? 0 : (i ? a : -a) * 1.1; f.rotation.z = s * (air || tum ? 2.1 : party ? 2.3 + Math.sin(this.t * 12) * 0.4 : 0.12 + Math.sin(this.t * 2.6) * 0.05); });
    this.blink -= dt; if (this.blink < 0) this.blink = 1.5 + Math.random() * 3; this.eye.scale.y = this.blink < 0.12 || tum ? 0.15 : 1;
  }
  dispose() { this.o.traverse(m => m.geometry && m.geometry.dispose()); this.o.removeFromParent(); }
}
