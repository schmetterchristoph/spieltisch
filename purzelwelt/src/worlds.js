// Alle Spielfelder: drei Hindernis-Strecken, Bröselboden, Farbalarm, Sterneninsel und Bauinsel
import { World, Grid } from './physics.js';
const FX = [0, 1, 0, -1], FZ = [-1, 0, 1, 0];
// Baukasten für Strecken: Der Zeiger steht immer an der Vorderkante der letzten Plattform
class Course {
  constructor(theme) { this.w = new World({ theme, way: [], cps: [] }); this.x = 0; this.y = 0; this.z = 0; this.d = 0; this.n = 0; }
  size(len, wid) { return this.d % 2 ? [len, wid] : [wid, len]; }
  add(len, wid, o = {}) {
    const w = this.w, f = this.d, [a, b] = this.size(len, wid), s = w.box(this.x + (FX[f] * len) / 2 - FZ[f] * (o.side || 0), this.y, this.z + (FZ[f] * len) / 2 + FX[f] * (o.side || 0), a, b, { c: this.n++ % 4, ...o });
    if (!o.skip) { s.wi = w.way.length; w.way.push({ s, d: f }); } this.last = s; this.x += FX[f] * len; this.z += FZ[f] * len; return this;
  }
  gap(g, up = 0) { this.x += FX[this.d] * g; this.z += FZ[this.d] * g; this.y += up; return this; }
  turn(t) { const s = this.last; this.d = (this.d + t + 4) % 4; this.x = s.x + FX[this.d] * s.hx; this.z = s.z + FZ[this.d] * s.hz; return this; }
  steps(n, len, up, g = 1.2, wid = 3) { for (let i = 0; i < n; i++) this.gap(g, up).add(len, wid); return this; }
  cp(len = 4.5, wid = 5) { this.add(len, wid, { cp: this.w.cps.length + 1, c: 4 }); this.w.cps.push(this.last); return this; }
  // Seitlich, vorwärts oder hoch/runter fahrende Plattform
  mover(kind, amp, per, len = 3, wid = 3, ph = 0) {
    const f = this.d, m = { amp, per, ph, x: 0, y: 0, z: 0 }; if (kind === 'r') { m.x = -FZ[f]; m.z = FX[f]; } else if (kind === 'f') { m.x = FX[f]; m.z = FZ[f]; this.gap(amp); } else m.y = 1;
    this.add(len, wid, { mv: m, c: 5 }); if (kind === 'f') this.gap(amp); return this;
  }
  spinner(size, w, arms = 2, r = 0.26, h = 0.42) { this.add(size, size); const s = this.last; this.w.spin.push({ x: s.x, y: this.y + h, z: s.z, len: size / 2 - 0.3, r, w, arms, a: 0, a0: this.n }); return this; }
  // Steg mit Pendeln, die quer schwingen
  hammers(len, wid, n, per) { const x = this.x, z = this.z, f = this.d; this.add(len, wid); for (let i = 0; i < n; i++) { const q = (len * (i + 1)) / (n + 1); this.w.ham.push({ x: x + FX[f] * q, z: z + FZ[f] * q, y: this.y + 6.1, ax: -FZ[f], az: FX[f], len: 5.2, amp: 0.95, per, ph: i * 0.27, r: 0.62 }); } return this; }
  // Heißes Feld mit sicheren Trittsteinen
  hot(n, len = 1.7, g = 1.5, zig = 0.9) { const x = this.x, z = this.z, y = this.y, f = this.d, L = n * (len + g) + g; for (let i = 0; i < n; i++) this.gap(g).add(len, len, { side: i % 2 ? zig : -zig, h: 1 }); this.gap(g); const [a, b] = this.size(L, 7); this.w.box(x + (FX[f] * L) / 2, y - 0.75, z + (FZ[f] * L) / 2, a, b, { k: 'lava', h: 0.5 }); return this; }
  bounce(up, len = 2.4) { this.gap(0.6).add(len, 3, { k: 'bounce', pow: Math.sqrt(2 * 25 * (up + 1.6)), h: 0.5 }); this.gap(1, up); return this; }
  fin() { this.add(7, 7, { fin: true, c: 4 }); return this; }
  done(name, killY) {
    const w = this.w; let a = 1e9, b = -1e9, c = 1e9, d = -1e9, lo = 1e9; for (const s of w.solids) { a = Math.min(a, s.x - s.hx); b = Math.max(b, s.x + s.hx); c = Math.min(c, s.z - s.hz); d = Math.max(d, s.z + s.hz); lo = Math.min(lo, s.y); }
    const mx = (a + b) / 2, mz = (c + d) / 2; for (const s of w.solids) { s.x -= mx; s.z -= mz; if (s.mv) { s.ox -= mx; s.oz -= mz; } } for (const s of [...w.spin, ...w.ham]) { s.x -= mx; s.z -= mz; }
    w.ext = Math.max(b - a, d - c) / 2; w.killY = lo - killY; w.name = name; w.kind = 'course'; const s = w.way[0].s; w.start = [-1.5, -0.5, 0.5, 1.5].map(q => ({ x: s.x + q * 1.1, y: s.y + s.hy, z: s.z + 1.5, face: Math.PI })); w.update(0.0001); return w;
  }
}
export const COURSES = [
  { name: 'Wiesenweg', sub: 'leicht', make: () => new Course('wiese').add(7, 7).gap(1.6).add(3, 4).gap(1.9).add(3, 3.4).steps(3, 2.6, 0.6).gap(1.5).cp()
    .gap(1.4).spinner(9, 0.95).gap(1.4).add(4, 4).turn(1).add(7, 1.5).gap(1.2).add(3, 4).mover('r', 1.8, 5, 3.2, 3.4).cp().bounce(2.6).add(4.5, 4.5).turn(1)
    .gap(1.8).add(2.2, 2.2, { side: 1 }).gap(1.8).add(2.2, 2.2, { side: -1 }).gap(1.8).add(2.2, 2.2, { side: 1 }).gap(1.5).cp().gap(0.8).mover('f', 2.4, 6, 3.2, 3.4).gap(0.8).add(3.5, 4).hammers(9, 3.6, 2, 3.6).gap(1.6).fin().done('Wiesenweg', 3.5) },
  { name: 'Lavaschlucht', sub: 'mittel', make: () => new Course('lava').add(7, 7).gap(1.8).add(2.4, 3).hot(4).add(3, 4).gap(1.8).cp().hammers(12, 3, 3, 3.2).gap(1.6).add(3.5, 4).turn(-1)
    .gap(2).add(2, 2, { k: 'crumble', wait: 0.9 }).gap(1.8).add(2, 2, { k: 'crumble', wait: 0.9 }).gap(1.8).add(2, 2, { k: 'crumble', wait: 0.9 }).gap(1.6).cp().gap(1).mover('u', 1.4, 4.6, 3, 3).gap(1, 1.2).add(4, 4).turn(-1)
    .gap(1.4).spinner(9, 1.35).gap(1.5).cp().hot(5, 1.6, 1.6, 1.1).add(3, 4).gap(1).mover('f', 2.6, 5, 2.8, 3).gap(1).add(8, 1.2).gap(1.8).fin().done('Lavaschlucht', 2.4) },
  { name: 'Wolkenburg', sub: 'schwer', make: () => new Course('wolken').add(7, 7).steps(4, 2, 0.95, 1.5, 2).gap(1.6).cp().mover('r', 2.2, 4.4, 2.6, 2.6).mover('r', 2.2, 4.4, 2.6, 2.6, 0.5).gap(1.2).add(3.5, 3.5).turn(1)
    .gap(1.5).spinner(9, 1.7).gap(1.6).cp().bounce(3.4).add(3, 3).gap(1.8).add(7, 0.9).gap(1.8).add(4, 4).turn(1).gap(2).add(1.8, 1.8, { k: 'crumble', wait: 0.7, side: 0.8 }).gap(1.9).add(1.8, 1.8, { k: 'crumble', wait: 0.7, side: -0.8 }).gap(1.9).add(1.8, 1.8, { k: 'crumble', wait: 0.7, side: 0.8 }).gap(1.7).cp()
    .add(9, 3, { k: 'ice' }).gap(1.8).add(4, 4).turn(1).gap(1).mover('u', 1.6, 4, 2.8, 2.8).gap(1, 1.4).hammers(10, 2.6, 3, 2.7).gap(1.8).cp().gap(1).mover('f', 2.6, 4.4, 2.6, 2.6).gap(1).steps(3, 2, 0.95, 1.6, 2).gap(1.7).fin().done('Wolkenburg', 5) },
];

// Drei Etagen aus Platten, die nach dem Betreten wegbrechen
export function crumbleWorld() {
  const w = new World({ theme: 'suess', kind: 'crumble', killY: -5, ext: 12 }), T = 1.75, n = 6;
  for (let l = 0; l < 3; l++) for (let i = -n; i <= n; i++) for (let k = -n; k <= n; k++) { if (Math.hypot(i, k) > n + 0.3 - (2 - l) * 0.9) continue; w.box(i * T, l * 4.2, k * T, T - 0.08, T - 0.08, { k: 'crumble', wait: 0.7, h: 0.45, c: l, l, i, j: k }); }
  w.start = [[0, 5], [-5, 0], [0, -5], [5, 0]].map(([x, z]) => ({ x: x * T * 0.7, y: 8.4, z: z * T * 0.7, face: Math.atan2(-x, -z) })); return w;
}
// Buntes Schachbrett; nur die genannte Farbe bleibt stehen
export const HUES = [['Rot', '#ff5252'], ['Blau', '#3f8cff'], ['Gelb', '#ffcf2e'], ['Grün', '#35c463'], ['Lila', '#a45cf0'], ['Orange', '#ff8f2b']];
export function colorWorld() {
  const w = new World({ theme: 'abend', kind: 'color', killY: -5, ext: 11 }), n = 8, T = 2.2; w.tiles = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) w.tiles.push(w.box((i - 3.5) * T, 0, (k - 3.5) * T, T - 0.06, T - 0.06, { k: 'tile', h: 0.5, c: 0, i, j: k }));
  w.start = [[0, 4], [-4, 0], [0, -4], [4, 0]].map(([x, z]) => ({ x, y: 0, z, face: Math.atan2(-x, -z) })); return w;
}

// ---------- Klötzchen-Inseln ----------
export const B = { grass: 1, dirt: 2, stone: 3, wood: 4, brick: 5, blue: 6, yellow: 7, white: 8, glass: 9, leaf: 10, lamp: 11, spring: 12 }, BMAX = 12;
const flat = (g, r, y0 = 1) => { const c = (g.N - 1) / 2; for (let i = 0; i < g.N; i++) for (let k = 0; k < g.N; k++) if (Math.hypot(i - c, k - c) < r + Math.sin(Math.atan2(i - c, k - c) * 5) * 0.9) { g.set(i, 0, k, B.dirt); g.set(i, y0, k, B.grass); } };
function tree(g, i, k, h = 3) { const y = g.top(i, k); for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = 0; c < 3; c++) if (Math.abs(a) + Math.abs(b) + (c === 2 ? 1 : 0) < 3 && !g.get(i + a, y + h - 1 + c, k + b)) g.set(i + a, y + h - 1 + c, k + b, B.leaf); for (let j = 0; j < h; j++) g.set(i, y + j, k, B.wood); }
export function starWorld(rnd = Math.random) {
  const N = 32, g = new Grid(N, 18), w = new World({ theme: 'insel', kind: 'stars', grid: g, autohop: true, killY: -0.2, ext: 17, bounceType: B.spring }), c = (N - 1) / 2, hills = Array.from({ length: 6 }, (_, i) => { const a = i + rnd() * 0.7, r = 4 + rnd() * 6; return [c + Math.cos(a) * r, c + Math.sin(a) * r, 2.5 + rnd() * 4, 2.6 + rnd() * 1.8]; });
  for (let i = 0; i < N; i++) for (let k = 0; k < N; k++) { const d = Math.hypot(i - c, k - c); if (d > 14.6 + Math.sin(Math.atan2(i - c, k - c) * 4 + hills[0][2]) * 1.1) continue; let h = 1.4 + (d < 12 ? 0.6 : 0); for (const [x, z, a, s] of hills) h += a * Math.exp(-((i - x) ** 2 + (k - z) ** 2) / (s * s)); h = Math.min(9, Math.floor(h)); for (let j = 0; j <= h; j++) g.set(i, j, k, j === h ? (h < 2 ? B.yellow : h > 6 ? B.stone : B.grass) : j > h - 2 ? B.dirt : B.stone); }
  for (let n = 0, q = 0; n < 9 && q < 200; q++) { const i = 4 + Math.floor(rnd() * (N - 8)), k = 4 + Math.floor(rnd() * (N - 8)), t = g.top(i, k); if (g.get(i, t - 1, k) !== B.grass || Math.hypot(i - c, k - c) > 12) continue; n++; if (n < 6) tree(g, i, k, 3 + Math.floor(rnd() * 2)); else g.set(i, t - 1, k, B.spring); }
  w.start = [[0, 9], [-9, 0], [0, -9], [9, 0]].map(([x, z]) => ({ x, y: g.topAt(x, z), z, face: Math.atan2(-x, -z) })); return w;
}
export function buildWorld(data) {
  const N = 30, g = new Grid(N, 18), w = new World({ theme: 'insel', kind: 'build', grid: g, autohop: true, killY: -0.2, ext: 16, bounceType: B.spring });
  if (!g.load(data, BMAX)) { flat(g, 14); tree(g, 6, 8); tree(g, 23, 21, 4); }
  w.start = [[0, 5], [-5, 0], [0, -5], [5, 0]].map(([x, z]) => ({ x, y: g.topAt(x, z), z, face: Math.atan2(-x, -z) })); return w;
}
