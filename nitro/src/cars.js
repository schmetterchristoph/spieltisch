// Sechs eigene Autos: Karosserie als weiche Fläche aus Kurven, Lack und Details als gemalte Textur, dazu Felgen, Spoiler und Anbauteile.
import * as T from 'three';
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// Weiche Kurve durch Stützpunkte (monoton, ohne Überschwinger)
export function curve(P) {
  const n = P.length, d = [], m = []; for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
  return x => { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (x > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * P[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * P[i + 1][1] + (t3 - t2) * h * m[i + 1]; };
}
// Maße in Metern: z nach vorn, y nach oben. deck = Haube/Heck in der Mitte, belt = Schulterlinie, roof = Dachlinie
export const CARS = [
  { id: 'kurogane', name: 'Kurogane R', sub: 'Tuner-Coupé', L: 4.5, W: 0.93, R: 0.335, zf: 1.36, zr: -1.33, sill: 0.17, rcF: 0.42, rcR: 0.26,
    deck: [[-2.3, 0.93], [-1.75, 0.96], [-1, 0.95], [0.6, 0.93], [1.3, 0.85], [1.95, 0.7], [2.3, 0.6]], belt: [[-2.3, 0.86], [-1.3, 0.9], [0, 0.84], [1.3, 0.78], [2, 0.65], [2.3, 0.56]],
    roof: [[-1.95, 0.9], [-1.5, 1.03], [-0.75, 1.25], [-0.2, 1.3], [0.15, 1.27], [0.95, 0.86]], gb: 0.8, gr: 0.57, gt: 0.68, nose: [[0.1, 0.8], [0.3, 1], [0.5, 0.85], [0.72, 0.35]], tail: [[0.1, 0.5], [0.4, 1], [0.7, 0.9], [0.95, 0.8]],
    head: [[0.42, 0.55], [0.82, 0.6], [0.86, 0.5], [0.52, 0.455]], drl: [[0.45, 0.535], [0.82, 0.578]], tl: 'round', grille: [[0, 0.44], [0.42, 0.42], [0.5, 0.2], [0, 0.18]], doorA: 0.72, doorB: -0.55, stat: { v: 66, a: 13.2, g: 24 }, col: '#1557ff', rim: 0, wing: 2, kit: 1, art: 1, glow: 0 },
  { id: 'taifun', name: 'Taifun X', sub: 'Rallye-Limousine', L: 4.45, W: 0.92, R: 0.33, zf: 1.36, zr: -1.29, sill: 0.18, rcF: 0.34, rcR: 0.22,
    deck: [[-2.25, 0.99], [-1.6, 1.0], [-1, 0.98], [0.7, 0.97], [1.4, 0.89], [1.95, 0.77], [2.25, 0.68]], belt: [[-2.25, 0.92], [-1.3, 0.93], [0, 0.89], [1.3, 0.83], [2, 0.71], [2.25, 0.62]],
    roof: [[-1.7, 0.94], [-1.3, 1.17], [-0.85, 1.38], [-0.2, 1.44], [0.2, 1.4], [1.05, 0.9]], gb: 0.8, gr: 0.6, gt: 0.74, nose: [[0.1, 0.85], [0.3, 1], [0.55, 0.9], [0.78, 0.5]], tail: [[0.1, 0.6], [0.4, 1], [0.7, 0.92], [1, 0.85]],
    head: [[0.5, 0.67], [0.84, 0.71], [0.86, 0.57], [0.55, 0.555]], drl: [[0.53, 0.575], [0.85, 0.592]], tl: 'block', grille: [[0, 0.62], [0.4, 0.6], [0.56, 0.2], [0, 0.17]], doors4: 1, doorA: 0.78, doorB: -0.95, scoop: 1, stat: { v: 63, a: 14, g: 26 }, col: '#f2f5f8', rim: 3, wing: 3, kit: 1, art: 3, glow: 3 },
  { id: 'donner', name: 'Donner V8', sub: 'Muscle-Car', L: 4.85, W: 0.97, R: 0.355, zf: 1.5, zr: -1.42, sill: 0.2, rcF: 0.2, rcR: 0.18,
    deck: [[-2.45, 0.93], [-1.8, 0.99], [-1.1, 0.97], [0.3, 0.98], [1.4, 0.95], [2.1, 0.88], [2.45, 0.82]], belt: [[-2.45, 0.87], [-1.4, 0.96], [-0.5, 0.88], [1.4, 0.88], [2.1, 0.83], [2.45, 0.77]],
    roof: [[-2.0, 0.93], [-1.5, 1.09], [-0.85, 1.27], [-0.35, 1.32], [-0.05, 1.29], [0.6, 0.92]], gb: 0.82, gr: 0.6, gt: 0.7, nose: [[0.1, 0.5], [0.3, 0.85], [0.6, 1], [0.85, 1]], tail: [[0.1, 0.6], [0.4, 1], [0.7, 0.9], [0.95, 0.75]],
    head: [[0.6, 0.72], [0.8, 0.72], [0.8, 0.56], [0.6, 0.56]], ring: 1, tl: 'bars', grille: [[0, 0.75], [0.86, 0.74], [0.84, 0.54], [0, 0.52]], lip: 1, doorA: 0.42, doorB: -0.85, blower: 1, stat: { v: 67, a: 14.6, g: 21 }, col: '#c8102e', rim: 1, wing: 1, kit: 0, art: 2, glow: 0 },
  { id: 'stilett', name: 'Stilett S', sub: 'Supersportler', L: 4.55, W: 1.0, R: 0.35, zf: 1.42, zr: -1.3, sill: 0.14, rcF: 0.6, rcR: 0.24,
    deck: [[-2.3, 0.86], [-1.7, 0.93], [-1, 0.95], [0.6, 0.84], [1.3, 0.73], [2, 0.54], [2.3, 0.45]], belt: [[-2.3, 0.82], [-1.4, 0.9], [-0.5, 0.78], [0.5, 0.74], [1.42, 0.76], [2, 0.53], [2.3, 0.42]],
    roof: [[-1.95, 0.88], [-1.2, 1.0], [-0.5, 1.12], [0, 1.15], [0.35, 1.1], [1.35, 0.7]], gb: 0.78, gr: 0.5, gt: 0.52, nose: [[0.1, 1], [0.25, 0.98], [0.42, 0.7], [0.65, 0.2]], tail: [[0.1, 0.4], [0.4, 0.8], [0.75, 1], [0.9, 0.95]],
    head: [[0.5, 0.43], [0.86, 0.56], [0.88, 0.5], [0.62, 0.4]], drl: [[0.5, 0.41], [0.88, 0.515]], tl: 'strip', grille: [[0.3, 0.33], [0.78, 0.35], [0.74, 0.17], [0.36, 0.17]], doorA: 0.72, doorB: -0.42, intake: 1, stat: { v: 72, a: 14.4, g: 27 }, col: '#ff7a00', rim: 2, wing: 4, kit: 0, art: 0, glow: 5 },
  { id: 'hornisse', name: 'Hornisse GT', sub: 'Keil im Breitbau', L: 4.35, W: 0.94, R: 0.33, zf: 1.32, zr: -1.2, sill: 0.15, rcF: 0.5, rcR: 0.2,
    deck: [[-2.2, 0.9], [-1.6, 0.94], [-0.8, 0.92], [0.6, 0.86], [1.3, 0.76], [1.9, 0.6], [2.2, 0.52]], belt: [[-2.2, 0.84], [-1.2, 0.86], [0, 0.8], [1.3, 0.72], [1.9, 0.57], [2.2, 0.48]],
    roof: [[-2.0, 0.88], [-1.3, 1.06], [-0.65, 1.2], [-0.15, 1.23], [0.15, 1.2], [0.95, 0.8]], gb: 0.77, gr: 0.55, gt: 0.6, nose: [[0.1, 1], [0.28, 1], [0.45, 0.75], [0.65, 0.3]], tail: [[0.1, 0.5], [0.4, 0.9], [0.7, 1], [0.92, 0.9]],
    head: [[0.36, 0.46], [0.8, 0.54], [0.84, 0.47], [0.44, 0.405]], drl: [[0.36, 0.44], [0.44, 0.405], [0.84, 0.47]], tl: 'strip', grille: [[0, 0.34], [0.6, 0.34], [0.72, 0.17], [0, 0.15]], doorA: 0.68, doorB: -0.5, stat: { v: 68, a: 13.6, g: 25.5 }, col: '#ffd400', rim: 4, wing: 3, kit: 2, art: 4, glow: 1 },
  { id: 'kobold', name: 'Kobold Turbo', sub: 'Giftiger Kleiner', L: 3.95, W: 0.89, R: 0.32, zf: 1.25, zr: -1.2, sill: 0.18, rcF: 0.36, rcR: 0.2,
    deck: [[-2.0, 0.92], [-1.3, 0.95], [0.6, 0.98], [1.2, 0.92], [1.7, 0.79], [2.0, 0.7]], belt: [[-2.0, 0.92], [-1.2, 0.95], [0, 0.9], [1.2, 0.84], [1.7, 0.72], [2.0, 0.64]],
    roof: [[-1.95, 0.9], [-1.8, 1.12], [-1.55, 1.36], [-0.8, 1.46], [-0.1, 1.47], [0.3, 1.42], [1.1, 0.92]], gb: 0.8, gr: 0.62, gt: 0.77, nose: [[0.1, 0.85], [0.3, 1], [0.55, 0.9], [0.78, 0.45]], tail: [[0.1, 0.6], [0.4, 1], [0.75, 0.85], [1, 0.8]],
    head: [[0.46, 0.7], [0.8, 0.74], [0.82, 0.58], [0.54, 0.56]], ring: 1, tl: 'block', grille: [[0, 0.5], [0.44, 0.48], [0.6, 0.2], [0, 0.18]], doorA: 0.78, doorB: -0.45, stat: { v: 61, a: 14.2, g: 27.5 }, col: '#7ddc1f', rim: 0, wing: 1, kit: 1, art: 5, glow: 2 },
];
for (const c of CARS) { const m = c.R * 1.13 + 0.03; c.rcF = Math.min(c.rcF, c.L / 2 - c.zf - m); c.rcR = Math.min(c.rcR, c.L / 2 + c.zr - m); }
export const COLORS = ['#c8102e', '#ff5a00', '#ffd400', '#7ddc1f', '#00a86b', '#00c2d8', '#1557ff', '#5b21d6', '#ff2f92', '#f2f5f8', '#8a929c', '#15171c', '#c89b3c', '#7a4a2a'];
export const RIMS = ['Fünfstern', 'Klassik', 'Turbine', 'Rallye', 'Netz', 'Goldstern'], WINGS = ['Ohne', 'Lippe', 'Bügel', 'Rennflügel', 'Schwanenhals'], KITS = ['Serie', 'Sport', 'Breitbau'], ARTS = ['Ohne', 'Rennstreifen', 'Doppelstreifen', 'Nummer', 'Flammen', 'Splash', 'Kanji-Welle'].slice(0, 6), GLOWS = ['#000000', '#00e5ff', '#ff2bd6', '#39ff6a', '#ff3030', '#ffa31a', '#8a5bff'];

// ---------- Form ----------
export function shape(c, kit = 0) {
  const deck = curve(c.deck), belt = curve(c.belt), roof = curve(c.roof), Ra = c.R * 1.13, z0 = c.roof[0][0], z1 = c.roof[c.roof.length - 1][0], H = Math.max(...c.roof.map(p => p[1])), fl = [0.025, 0.045, 0.1][kit];
  const sill = c.sill - (kit ? 0.03 : 0), zF = c.L / 2 - c.rcF, zR = -c.L / 2 + c.rcR;
  const flare = z => Math.max(...[c.zf, c.zr].map(w => { const d = Math.abs(z - w) / (c.R * 1.75); return d < 1 ? (1 - d * d) ** 1.5 : 0; })) * fl;
  const bot = z => { let b = sill; for (const w of [c.zf, c.zr]) { const d = Math.abs(z - w); if (d < Ra) b = Math.max(b, c.R + Math.sqrt(Ra * Ra - d * d)); } return b; };
  const prof = curve([[0, 0.93], [0.14, 0.985], [0.45, 1], [0.78, 0.988], [0.93, 0.962], [1, 0.925]]), waist = z => 1 - 0.022 * Math.exp(-((z + 0.05) ** 2) / 0.5); // leichte Taille
  const taper = z => 1 - 0.07 * ss(c.zf, c.L / 2, z) - 0.05 * ss(-c.zr, c.L / 2, -z);
  const side = (z, y) => { const v = clamp((y - sill) / (belt(z) - sill), 0, 1); return c.W * taper(z) * prof(v) * (v < 0.75 ? waist(z) : lerp(waist(z), 1, (v - 0.75) * 4)) + flare(z) * ss(0.02, 0.35, v) * (1 - ss(0.86, 1, v)); };
  const topY = (z, x) => { const w = c.W * taper(z) * 0.925, q = clamp(Math.abs(x) / w, 0, 1), b = belt(z), d = deck(z); return b + (d - b) * (1 - q ** 2.6) + (z > z1 - 0.1 ? 0.018 * Math.exp(-(((Math.abs(x) - 0.4) / 0.07) ** 2)) * ss(c.L / 2 - 0.2, 1, z) : 0); };
  const gbw = z => lerp(c.gt, c.gb, ss(z0, -0.5, z)) * (1 - 0.06 * ss(0.2, z1, z)), grw = z => lerp(c.gt * 0.8, c.gr, ss(z0, -0.6, z));
  const gx = (z, y) => { const b = belt(z); return lerp(gbw(z), grw(z), clamp((y - b) / (H - b), 0, 1.1)); };
  return { c, deck, belt, roof, bot, side, topY, gbw, grw, gx, H, z0, z1, zF, zR, sill, Ra, fl, flare, taper };
}
// ---------- Netz-Baukasten: ein Zeichenaufruf je Auto ----------
export class Mesher {
  constructor() { this.fix = new Map(); this.p = []; this.n = []; this.u = []; this.c = []; this.m = []; this.i = []; }
  v(x, y, z, u = -1, w = -1, c = [1, 1, 1], m = [1, 0, 0]) { this.p.push(x, y, z); this.n.push(0, 0, 0); this.u.push(u, w); this.c.push(...c); this.m.push(...m); return this.p.length / 3 - 1; }
  // Eckpunkt mit genau berechneter Richtung (glatte Lichtkanten)
  vn(n, ...a) { const i = this.v(...a), l = Math.hypot(...n); this.fix.set(i, n.map(v => v / l)); return i; }
  t(a, b, c) { this.i.push(a, b, c); }
  q(a, b, c, d) { this.t(a, b, c); this.t(a, c, d); }
  // Gitter: rows[i][j] = Eckpunkt-Nummer
  grid(R, flip) { for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < R[i].length - 1; j++) flip ? this.q(R[i][j], R[i][j + 1], R[i + 1][j + 1], R[i + 1][j]) : this.q(R[i][j], R[i + 1][j], R[i + 1][j + 1], R[i][j + 1]); }
  // Verjüngter Kasten zwischen zwei Rechtecken (je 4 Punkte)
  hull(A, B, c, m) { const F = [[...A], [...B].reverse(), ...[0, 1, 2, 3].map(k => [A[(k + 1) % 4], A[k], B[k], B[(k + 1) % 4]])]; const mid = [0, 1, 2].map(k => [...A, ...B].reduce((s, p) => s + p[k], 0) / 8); for (const f of F) { const e1 = sub(f[1], f[0]), e2 = sub(f[2], f[0]), n = cross(e1, e2), ce = [0, 1, 2].map(k => (f[0][k] + f[1][k] + f[2][k] + f[3][k]) / 4 - mid[k]), g = n[0] * ce[0] + n[1] * ce[1] + n[2] * ce[2] < 0 ? [f[3], f[2], f[1], f[0]] : f; const k = g.map(p => this.v(...p, -1, -1, c, m)); this.q(...k); } }
  box(x, y, z, a, b, d, c, m) { const R = s => [[x - a, y - b, z + s * d], [x + a, y - b, z + s * d], [x + a, y + b, z + s * d], [x - a, y + b, z + s * d]]; this.hull(R(-1), R(1), c, m); }
  // Drehkörper um die x-Achse
  lathe(P, seg, cx, cy, cz, c, m) { const R = []; for (let i = 0; i <= seg; i++) { const a = (i / seg) * Math.PI * 2, s = Math.sin(a), k = Math.cos(a); R.push(P.map(([x, r, cc, mm]) => this.v(cx + x, cy + r * k, cz + r * s, -1, -1, cc || c, mm || m))); } this.grid(R); return R; }
  tube(x, y, z, r, len, c, m) { const R = []; for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI * 2, s = Math.sin(a), k = Math.cos(a); R.push([[r, len], [r, 0], [r * 0.8, 0], [r * 0.75, len * 0.8]].map(([q, d], j) => this.v(x + q * k, y + q * s, z + d, -1, -1, j > 1 ? [0.02, 0.02, 0.02] : c, j > 1 ? [0, 0, 0] : m))); } this.grid(R, true); }
  geo() {
    const { p, n, i } = this, a = [0, 0, 0]; for (let k = 0; k < i.length; k += 3) { const [A, B, C] = [i[k] * 3, i[k + 1] * 3, i[k + 2] * 3], e = [p[B] - p[A], p[B + 1] - p[A + 1], p[B + 2] - p[A + 2]], f = [p[C] - p[A], p[C + 1] - p[A + 1], p[C + 2] - p[A + 2]], q = cross(e, f); for (const V of [A, B, C]) for (let j = 0; j < 3; j++) n[V + j] += q[j]; }
    // Punkte an derselben Stelle mit ähnlicher Richtung zusammenfassen, damit Texturkanten nicht sichtbar werden
    const H = new Map(); for (let k = 0; k < p.length; k += 3) { const l = Math.hypot(n[k], n[k + 1], n[k + 2]); if (l < 1e-9) continue; const key = `${Math.round(p[k] * 2000)},${Math.round(p[k + 1] * 2000)},${Math.round(p[k + 2] * 2000)}`; (H.get(key) || H.set(key, []).get(key)).push(k); }
    const o = n.slice(); for (const L of H.values()) if (L.length > 1) for (const A of L) { a.fill(0); const la = Math.hypot(n[A], n[A + 1], n[A + 2]); for (const B of L) { const lb = Math.hypot(n[B], n[B + 1], n[B + 2]); if ((n[A] * n[B] + n[A + 1] * n[B + 1] + n[A + 2] * n[B + 2]) / la / lb > 0.72) for (let j = 0; j < 3; j++) a[j] += n[B + j]; } for (let j = 0; j < 3; j++) o[A + j] = a[j]; }
    for (const [k, v] of this.fix) for (let j = 0; j < 3; j++) o[k * 3 + j] = v[j];
    for (let k = 0; k < o.length; k += 3) { const l = Math.hypot(o[k], o[k + 1], o[k + 2]) || 1; o[k] /= l; o[k + 1] /= l; o[k + 2] /= l; }
    const g = new T.BufferGeometry(), F = (k, d, s) => g.setAttribute(k, new T.Float32BufferAttribute(d, s)); F('position', p, 3); F('normal', o, 3); F('uv', this.u, 2); F('color', this.c, 3); F('mat', this.m, 3); g.setIndex(i); g.computeBoundingSphere(); return g;
  }
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// ---------- Textur-Aufteilung (Meter → Texturkoordinate) ----------
const TW = 6, TH = 6, S1 = [3, 0.72], RG = { L: 0, Rr: 1.5, T: 3.0, F: 4.5 };
const UV = { sideR: (z, y) => [(2.5 + z) / TW, 1 - (1.48 - y) / TH], sideL: (z, y) => [(2.5 - z) / TW, 1 - (1.5 + 1.48 - y) / TH], top: (z, x) => [(2.5 + z) / TW, 1 - (3.0 + 1.1 + x) / TH], front: (x, y) => [(1.2 + x) / TW, 1 - (5.2 + 0.74 - y * 0.7) / TH], rear: (x, y) => [(3.7 + x) / TW, 1 - (5.2 + 0.74 - y * 0.7) / TH] };
const DARK = [0.025, 0.026, 0.03], BLK = [0, 0, 0], CARBON = [0.045, 0.047, 0.055], SATIN = [0.35, 0, 0], CHROME = [0.8, 0.82, 0.85], POL = [1, 0, 0];

export function bodyGeo(c, o) {
  const S = shape(c, o.kit), M = new Mesher(), { zF, zR, Ra } = S, st = new Set();
  const N = 46; for (let i = 0; i <= N; i++) st.add(+lerp(zR, zF, i / N).toFixed(4)); for (const w of [c.zf, c.zr]) { for (let k = 0; k <= 16; k++) st.add(+(w - Math.cos((k / 16) * Math.PI) * Ra * 0.9999).toFixed(4)); st.add(+(w - Ra - 0.0004).toFixed(4)); st.add(+(w + Ra + 0.0004).toFixed(4)); }
  const zs = [...st].filter(z => z > zR + 0.001 && z < zF - 0.001).concat(zR, zF).sort((a, b) => a - b), nS = 11, nT = 12;
  const sidePts = z => { const b = S.bot(z), t = S.belt(z), P = []; for (let j = 0; j < nS; j++) { const q = j / (nS - 1), y = lerp(b, t, q < 0.5 ? q * 1.1 : lerp(0.55, 1, (q - 0.5) * 2)); P.push([S.side(z, y), y]); } return P; };
  const topPts = z => { const w = S.side(z, S.belt(z)), P = []; for (let j = 0; j <= nT * 2; j++) { const x = lerp(w, -w, j / (nT * 2)); P.push([x, Math.abs(j - nT) === nT ? S.belt(z) : S.topY(z, x)]); } return P; };
  const RL = [], RR_ = [], RT = [], WL = [], WR = [], e = 0.012;
  const nS_ = (z, y) => [1, -(S.side(z, y + e) - S.side(z, y - e)) / (2 * e), -(S.side(z + e, y) - S.side(z - e, y)) / (2 * e)], nT_ = (z, x) => [-(S.topY(z, x + e) - S.topY(z, x - e)) / (2 * e), 1, -(S.topY(z + e, x) - S.topY(z - e, x)) / (2 * e)], unit = n => { const l = Math.hypot(...n); return n.map(v => v / l); };
  const edge = z => { const y = S.belt(z), a = unit(nS_(z, y - 0.03)), b = unit(nT_(z, S.side(z, y) * 0.93)); return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
  for (const z of zs) { const s = sidePts(z), E = edge(z), ns = s.map(([, y], j) => (j === nS - 1 ? E : nS_(z, y))), t = topPts(z), nt = t.map(([x], j) => (j === 0 ? E : j === t.length - 1 ? [-E[0], E[1], E[2]] : nT_(z, x))); RL.push(s.map(([x, y], j) => M.vn(ns[j], x, y, z, ...UV.sideL(z, y)))); RR_.push(s.map(([x, y], j) => M.vn([-ns[j][0], ns[j][1], ns[j][2]], -x, y, z, ...UV.sideR(z, y)))); RT.push(t.map(([x, y], j) => M.vn(nt[j], x, y, z, ...UV.top(z, x)))); const [x, y] = s[0]; for (const [k, W] of [[1, WL], [-1, WR]]) W.push([M.v(k * x, y, z, -1, -1, DARK, BLK), M.v(k * (x - 0.03), y, z, -1, -1, DARK, BLK), M.v(k * 0.45, y, z, -1, -1, [0, 0, 0], BLK)]); }
  M.grid(RL, true); M.grid(RR_); M.grid(RT, true); M.grid(WL); M.grid(WR, true);
  // Bug und Heck: Umriss läuft in Ringen rund zu
  for (const f of [1, -1]) {
    const z = f > 0 ? zF : zR, rc = f > 0 ? c.rcF : c.rcR, np = curve(f > 0 ? c.nose : c.tail), s = sidePts(z), t = topPts(z).slice(1, -1), out = [...s, ...t, ...s.map(([x, y]) => [-x, y]).reverse(), ...[-0.6, -0.2, 0.2, 0.6, 1].map(k => [s[0][0] * k, s[0][1]])], cy = (S.sill + S.deck(z)) / 2, rows = [];
    const A = [1, 0.985, 0.955, 0.9, 0.82, 0.7, 0.55, 0.35, 0.15, 0]; for (const a of A) rows.push(out.map(([x, y]) => { const X = x * a, Y = cy + (y - cy) * a, d = rc * np(Y) * Math.pow(1 - Math.pow(a, 5), 1 / 2.4) * (1 - 0.16 * (X / c.W) ** 2); return M.v(X, Y, z + f * d, ...(f > 0 ? UV.front : UV.rear)(X, Y)); }));
    M.grid(rows, f > 0); const R0 = rows[0]; const k = [M.v(c.W * 0.9, S.sill, z, -1, -1, DARK, BLK), M.v(-c.W * 0.9, S.sill, z, -1, -1, DARK, BLK), M.v(-c.W * 0.7, S.sill, z + f * rc * 0.8, -1, -1, DARK, BLK), M.v(c.W * 0.7, S.sill, z + f * rc * 0.8, -1, -1, DARK, BLK)]; f > 0 ? M.q(k[0], k[1], k[2], k[3]) : M.q(k[3], k[2], k[1], k[0]);
  }
  // Dachaufbau
  { const L = [], R = [], D = [], n = 40; for (let i = 0; i <= n; i++) { const z = lerp(S.z0, S.z1, i / n), y1 = Math.max(S.roof(z), S.belt(z) + 0.004), h = y1 - S.belt(z), rr = Math.min(0.09, h * 0.4), yb = S.belt(z) - 0.03, sd = []; for (let j = 0; j <= 6; j++) { const y = lerp(yb, y1 - rr, j / 6); sd.push([S.gx(z, y), y]); }
      const e = sd[6], tp = [e]; const cx = e[0] - rr * 0.9; for (const a of [0.4, 0.8, 1.2]) tp.push([cx + rr * 0.9 * Math.cos(a), y1 - rr + rr * Math.sin(a) * 0.97]); const w = tp[3][0], y3 = tp[3][1]; const mid = []; for (let j = 1; j < 14; j++) { const x = lerp(w, -w, j / 14); mid.push([x, y3 + (0.012 + 0.03 * Math.min(1, h * 3)) * (1 - (x / w) ** 2)]); }
      const T_ = [...tp, ...mid, ...tp.map(([x, y]) => [-x, y]).reverse()]; L.push(sd.map(([x, y]) => M.v(x, y, z, ...UV.sideL(z, y)))); R.push(sd.map(([x, y]) => M.v(-x, y, z, ...UV.sideR(z, y)))); D.push(T_.map(([x, y]) => M.v(x, y, z, ...UV.top(z, x)))); } M.grid(L, true); M.grid(R); M.grid(D, true); }
  parts(M, c, S, o); return M.geo();
}
function parts(M, c, S, o) {
  const P = o.rgb, W = c.W, L2 = c.L / 2, noseZ = y => S.zF + c.rcF * curve(c.nose)(y), tailZ = y => S.zR - c.rcR * curve(c.tail)(y);
  // Außenspiegel
  for (const k of [1, -1]) { const z = c.doorA - 0.14, y = S.belt(z) + 0.09, x = S.gx(z, y); M.hull([[k * x, y - 0.05, z], [k * x, y - 0.03, z], [k * (x + 0.1), y - 0.01, z], [k * (x + 0.1), y - 0.03, z]], [[k * x, y - 0.05, z - 0.05], [k * x, y - 0.03, z - 0.05], [k * (x + 0.1), y - 0.01, z - 0.04], [k * (x + 0.1), y - 0.03, z - 0.04]], DARK, SATIN);
    M.hull([[k * (x + 0.08), y - 0.05, z - 0.07], [k * (x + 0.25), y - 0.03, z - 0.09], [k * (x + 0.25), y + 0.07, z - 0.09], [k * (x + 0.08), y + 0.08, z - 0.07]], [[k * (x + 0.1), y - 0.02, z + 0.05], [k * (x + 0.21), y - 0.01, z + 0.02], [k * (x + 0.21), y + 0.04, z + 0.02], [k * (x + 0.1), y + 0.05, z + 0.05]], P, POL); }
  // Frontlippe, Schweller, Diffusor
  const wK = [0, 0.05, 0.09][o.kit], y0 = S.sill;
  if (o.kit || c.lip) { const n = 14, up = [], dn = []; for (let i = 0; i <= n; i++) { const x = lerp(-1, 1, i / n), X = x * W * 0.98, z = S.zF + c.rcF * curve(c.nose)(0.2) * (1 - Math.abs(x) ** 5) ** (1 / 2.4) + 0.015 + wK * 0.6; up.push([X, y0 + 0.005, z]); dn.push([X, y0 + 0.005, S.zF - 0.25]); } for (let i = 0; i < n; i++) M.hull([up[i], up[i + 1], dn[i + 1], dn[i]], [up[i], up[i + 1], dn[i + 1], dn[i]].map(([x, y, z]) => [x, y - 0.022, z]), CARBON, SATIN); }
  if (o.kit) for (const k of [1, -1]) { const a = c.zr + S.Ra + 0.03, b = c.zf - S.Ra - 0.03, x = W * 0.93; M.hull([[k * (x - 0.1), y0 + 0.03, a], [k * (x + 0.05 + wK * 0.7), y0 - 0.02, a], [k * (x + 0.05 + wK * 0.7), y0 + 0.01, a], [k * (x - 0.1), y0 + 0.07, a]], [[k * (x - 0.1), y0 + 0.03, b], [k * (x + 0.02 + wK * 0.3), y0 - 0.02, b], [k * (x + 0.02 + wK * 0.3), y0 + 0.01, b], [k * (x - 0.1), y0 + 0.07, b]], CARBON, SATIN);
    if (o.kit === 2) { M.hull([[k * W * 0.8, 0.36, noseZ(0.38) - 0.16], [k * (W + 0.03), 0.38, S.zF - 0.02], [k * (W + 0.03), 0.395, S.zF - 0.02], [k * W * 0.8, 0.375, noseZ(0.38) - 0.16]], [[k * W * 0.8, 0.4, S.zF - 0.1], [k * (W + 0.03), 0.44, S.zF - 0.16], [k * (W + 0.03), 0.455, S.zF - 0.16], [k * W * 0.8, 0.415, S.zF - 0.1]], CARBON, SATIN); } }
  { const z = tailZ(0.25); for (let i = -2; i <= 2; i++) M.hull([[i * 0.17 - 0.008, y0 - 0.02, z - 0.04], [i * 0.17 + 0.008, y0 - 0.02, z - 0.04], [i * 0.17 + 0.008, y0 + 0.13, z + 0.02], [i * 0.17 - 0.008, y0 + 0.13, z + 0.02]], [[i * 0.17 - 0.008, y0 - 0.02, z + 0.3], [i * 0.17 + 0.008, y0 - 0.02, z + 0.3], [i * 0.17 + 0.008, y0 + 0.02, z + 0.3], [i * 0.17 - 0.008, y0 + 0.02, z + 0.3]], CARBON, SATIN); }
  for (const x of exhaust(c)) M.tube(x, y0 + 0.13, tailZ(0.3) - 0.06, c.id === 'kurogane' ? 0.07 : 0.05, 0.25, CHROME, POL);
  // Hutzen und Motor
  if (c.scoop) { const z = 1.05, y = S.topY(z, 0); M.hull([[-0.3, y - 0.03, z + 0.16], [0.3, y - 0.03, z + 0.16], [0.26, y + 0.07, z + 0.12], [-0.26, y + 0.07, z + 0.12]], [[-0.34, S.topY(z - 0.4, 0) - 0.02, z - 0.4], [0.34, S.topY(z - 0.4, 0) - 0.02, z - 0.4], [0.24, S.topY(z - 0.4, 0) + 0.01, z - 0.4], [-0.24, S.topY(z - 0.4, 0) + 0.01, z - 0.4]], P, POL); M.box(0, y + 0.028, z + 0.142, 0.235, 0.028, 0.012, [0, 0, 0], BLK); }
  if (c.blower) { const z = 1.12, y = S.topY(z, 0); M.box(0, y + 0.06, z, 0.17, 0.09, 0.24, [0.55, 0.57, 0.6], POL); for (let i = -4; i <= 4; i++) M.box(0, y + 0.155, z + i * 0.052, 0.16, 0.012, 0.012, [0.5, 0.52, 0.55], POL); M.hull([[-0.2, y + 0.17, z + 0.2], [0.2, y + 0.17, z + 0.2], [0.2, y + 0.29, z + 0.17], [-0.2, y + 0.29, z + 0.17]], [[-0.17, y + 0.17, z - 0.2], [0.17, y + 0.17, z - 0.2], [0.17, y + 0.22, z - 0.2], [-0.17, y + 0.22, z - 0.2]], CHROME, POL); M.box(0, y + 0.23, z + 0.19, 0.175, 0.042, 0.012, [0.25, 0.01, 0.01], BLK); }
  if (c.intake) for (const k of [1, -1]) { const z = -0.62, x = S.side(z, 0.6); M.hull([[k * (x - 0.02), 0.35, z + 0.12], [k * (x + 0.035), 0.36, z + 0.06], [k * (x + 0.035), 0.72, z - 0.06], [k * (x - 0.02), 0.74, z]], [[k * (x - 0.04), 0.35, z - 0.2], [k * (x + 0.02), 0.36, z - 0.24], [k * (x + 0.03), 0.72, z - 0.28], [k * (x - 0.04), 0.74, z - 0.24]], CARBON, SATIN); }
  // Heckflügel
  const zt = -L2 + 0.16, yt = S.topY(zt, 0), foil = (w, y, z, ch, col, m, th = 0.03) => { const n = 10; for (let i = 0; i < n; i++) { const a = lerp(-w, w, i / n), b = lerp(-w, w, (i + 1) / n), bow = x => 0.02 * (1 - (x / w) ** 2); const q = x => [[x, y + bow(x), z + ch / 2], [x, y + bow(x) + th, z + ch * 0.2], [x, y + bow(x) + th * 1.9, z - ch / 2], [x, y + bow(x) + th * 1.2, z - ch / 2]]; M.hull(q(a), q(b), col, m); } };
  const hatch = c.id === 'kobold';
  if (o.wing && hatch) { const z = -1.62, y = S.roof(-1.5) - 0.0; foil(0.6, y - 0.03, z - 0.1 - (o.wing > 1 ? 0.06 : 0), 0.26 + o.wing * 0.03, o.wing > 2 ? CARBON : P, o.wing > 2 ? SATIN : POL); for (const k of [1, -1]) M.box(k * 0.5, y - 0.03, z + 0.06, 0.03, 0.05, 0.12, P, POL); if (o.wing > 2) { foil(0.62, y + 0.12, z - 0.12, 0.22, CARBON, SATIN, 0.02); for (const k of [1, -1]) M.box(k * 0.62, y + 0.06, z - 0.12, 0.01, 0.11, 0.17, P, POL); } }
  else if (o.wing === 1) foil(W * 0.78, yt - 0.01, zt + 0.02, 0.2, P, POL, 0.028);
  else if (o.wing === 2) { foil(W * 0.86, yt + 0.16, zt, 0.25, P, POL, 0.026); for (const k of [1, -1]) M.hull([[k * W * 0.72, yt - 0.06, zt + 0.2], [k * W * 0.76, yt - 0.06, zt + 0.2], [k * W * 0.76, yt - 0.06, zt - 0.05], [k * W * 0.72, yt - 0.06, zt - 0.05]], [[k * W * 0.76, yt + 0.18, zt + 0.08], [k * W * 0.8, yt + 0.18, zt + 0.08], [k * W * 0.8, yt + 0.18, zt - 0.08], [k * W * 0.76, yt + 0.18, zt - 0.08]], P, POL); }
  else if (o.wing >= 3) { const y = yt + (o.wing === 3 ? 0.3 : 0.27), z = zt - 0.06, w = W * 0.93; foil(w, y, z, 0.3, CARBON, SATIN, 0.024); for (const k of [1, -1]) { M.box(k * w, y + 0.0, z, 0.008, 0.1, 0.19, o.wing === 3 ? P : CARBON, o.wing === 3 ? POL : SATIN); const x = k * 0.42; if (o.wing === 3) M.hull([[x - 0.01, yt - 0.04, z + 0.22], [x + 0.01, yt - 0.04, z + 0.22], [x + 0.01, yt - 0.04, z + 0.05], [x - 0.01, yt - 0.04, z + 0.05]], [[x - 0.01, y + 0.02, z + 0.08], [x + 0.01, y + 0.02, z + 0.08], [x + 0.01, y + 0.02, z - 0.06], [x - 0.01, y + 0.02, z - 0.06]], CARBON, SATIN); else { M.hull([[x - 0.01, yt - 0.04, z + 0.42], [x + 0.01, yt - 0.04, z + 0.42], [x + 0.01, yt - 0.04, z + 0.27], [x - 0.01, yt - 0.04, z + 0.27]], [[x - 0.01, y + 0.13, z + 0.2], [x + 0.01, y + 0.13, z + 0.2], [x + 0.01, y + 0.09, z + 0.12], [x - 0.01, y + 0.09, z + 0.12]], CARBON, SATIN); M.hull([[x - 0.01, y + 0.13, z + 0.2], [x + 0.01, y + 0.13, z + 0.2], [x + 0.01, y + 0.09, z + 0.12], [x - 0.01, y + 0.09, z + 0.12]], [[x - 0.01, y + 0.05, z - 0.02], [x + 0.01, y + 0.05, z - 0.02], [x + 0.01, y + 0.03, z + 0.02], [x - 0.01, y + 0.03, z + 0.02]], CARBON, SATIN); } } }
}
export const exhaust = c => ({ kurogane: [-0.52], taifun: [-0.55, 0.55], donner: [-0.58, -0.46, 0.46, 0.58], stilett: [-0.13, 0.13], hornisse: [-0.5, 0.5], kobold: [-0.12, 0.12] })[c.id];

// ---------- Räder ----------
export function wheelGeo(R, type, rgb = [0.62, 0.65, 0.7]) {
  const M = new Mesher(), w = 0.125, tr = [0.016, 0.016, 0.018], r = R * 0.74, TY = [0.12, 0, 0]; if (type === 5) rgb = [0.85, 0.56, 0.16]; if (type === 3) rgb = [0.92, 0.93, 0.95]; if (type === 2) rgb = [0.16, 0.17, 0.19];
  // x zeigt nach außen
  M.lathe([[-w, r], [-w * 1.02, R * 0.9], [-w * 0.85, R * 0.985], [0, R], [w * 0.85, R * 0.985], [w * 1.02, R * 0.92], [w, R * 0.8], [w * 0.9, r]], 36, 0, 0, 0, tr, TY);
  M.lathe([[w * 0.9, r * 1.01], [w * 0.98, r * 0.985], [w * 0.9, r * 0.94], [w * 0.55, r * 0.9], [-w, r * 0.92]], 36, 0, 0, 0, rgb, POL);
  M.lathe([[w * 0.05, r * 0.66], [w * 0.05, r * 0.2]], 28, 0, 0, 0, [0.3, 0.31, 0.33], [0.6, 0, 0]); M.lathe([[-0.02, r * 0.95], [-0.02, 0.01]], 24, 0, 0, 0, [0.006, 0.006, 0.007], BLK);
  M.lathe([[w * 0.62, r * 0.17], [w * 0.75, r * 0.13], [w * 0.78, 0.0]], 16, 0, 0, 0, rgb, POL);
  const sp = (a, w0, w1, r0, r1, x0, x1, tw = 0) => { const pt = (rad, off, x) => { const q = a + off / rad + tw * (rad - r0) / (r1 - r0); return [x, rad * Math.cos(q), rad * Math.sin(q)]; }; const n = tw ? 3 : 1; for (let i = 0; i < n; i++) { const ra = lerp(r0, r1, i / n), rb = lerp(r0, r1, (i + 1) / n), wa = lerp(w0, w1, i / n), wb = lerp(w0, w1, (i + 1) / n), xa = lerp(x0, x1, i / n), xb = lerp(x0, x1, (i + 1) / n), q = (rad, ww, x) => [pt(rad, -ww, x - 0.03), pt(rad, ww, x - 0.03), pt(rad, ww * 0.7, x), pt(rad, -ww * 0.7, x)]; M.hull(q(ra, wa, xa), q(rb, wb, xb), rgb, POL); } };
  const A = Math.PI * 2, x0 = w * 0.72, x1 = w * 0.86;
  if (type === 0 || type === 5) for (let i = 0; i < 5; i++) sp((i / 5) * A, 0.034, 0.024, r * 0.12, r * 0.95, x0, x1); if (type === 1) for (let i = 0; i < 5; i++) sp((i / 5) * A, 0.05, 0.05, r * 0.12, r * 0.93, x0, x0); if (type === 2) for (let i = 0; i < 11; i++) sp((i / 11) * A, 0.012, 0.016, r * 0.14, r * 0.95, x0, x1, 0.5); if (type === 3) for (let i = 0; i < 6; i++) { sp((i / 6) * A - 0.13, 0.013, 0.011, r * 0.14, r * 0.95, x0, x1); sp((i / 6) * A + 0.13, 0.013, 0.011, r * 0.14, r * 0.95, x0, x1); } if (type === 4) for (let i = 0; i < 9; i++) { sp((i / 9) * A, 0.009, 0.009, r * 0.14, r * 0.95, x0, x1, 0.55); sp((i / 9) * A, 0.009, 0.009, r * 0.14, r * 0.95, x0, x1, -0.55); }
  return M.geo();
}
export function caliperGeo(R) { const M = new Mesher(), r = R * 0.74; M.hull([[0.0, r * 0.35, r * 0.42], [0.07, r * 0.35, r * 0.42], [0.07, r * 0.42, r * 0.78], [0.0, r * 0.42, r * 0.78]], [[0.0, -r * 0.35, r * 0.42], [0.07, -r * 0.35, r * 0.42], [0.07, -r * 0.42, r * 0.78], [0.0, -r * 0.42, r * 0.78]], [0.85, 0.05, 0.03], POL); return M.geo(); }

// ---------- Lack, Scheiben, Leuchten, Aufkleber ----------
const PAINT = '#ff0000', GLASS = '#0000ff', MATT = '#000000', GLOW = '#00ff00', DIM = '#003000', SAT = '#600000';
export function paint(c, o, size) {
  const S = shape(c, o.kit), mk = () => { const e = document.createElement('canvas'); e.width = e.height = size; return e; }, A = mk(), B = mk(), a = A.getContext('2d'), b = B.getContext('2d'), k = size / TW, col = o.col, lum = new T.Color(col).getHSL({}).l;
  a.fillStyle = col; a.fillRect(0, 0, size, size); b.fillStyle = PAINT; b.fillRect(0, 0, size, size); let cur = [a, b];
  const both = f => { f(a); f(b); };
  // Bereiche: ab hier in Metern malen
  const reg = (ox, oy, sx, sy, clip, f) => { both(g => { g.save(); g.beginPath(); g.rect(clip[0] * k, clip[1] * k, clip[2] * k, clip[3] * k); g.clip(); g.setTransform(sx * k, 0, 0, sy * k, ox * k, oy * k); g.lineJoin = g.lineCap = 'round'; }); f(); both(g => g.restore()); };
  const path = P => g => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const fill = (P, ca, cb) => { a.fillStyle = ca; b.fillStyle = cb; both(g => { path(P)(g); g.fill(); }); }, line = (P, w, ca, cb) => { a.strokeStyle = ca; if (cb) b.strokeStyle = cb; for (const g of cb ? [a, b] : [a]) { g.lineWidth = w; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } };
  const circ = (x, y, r, ca, cb) => { a.fillStyle = ca; b.fillStyle = cb; both(g => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }); }, gap = P => line(P, 0.009, 'rgba(0,0,0,.75)', SAT);
  const acc = o.art ? (lum > 0.7 ? '#10131a' : '#ffffff') : col, seq = (f, z0, z1, n) => Array.from({ length: n + 1 }, (_, i) => f(lerp(z0, z1, i / n)));
  // --- Seiten ---
  for (const sd of [1, -1]) reg(2.5, sd > 0 ? 1.48 : 2.98, sd, -1, [0, sd > 0 ? 0 : 1.5, 6, 1.5], () => {
    art('side', sd);
    fill([[c.zr + S.Ra, 0], [c.zf - S.Ra, 0], [c.zf - S.Ra, S.sill + 0.055], [c.zr + S.Ra, S.sill + 0.055]], '#0b0c0f', SAT);
    // Türen
    const bz = z => S.belt(z) - 0.0, dA = c.doorA, dB = c.doorB; gap([[dA, bz(dA)], [dA + 0.03, 0.55], [dA - 0.04, S.sill + 0.08], [dB + 0.1, S.sill + 0.08], [dB - 0.04, 0.5], [dB, bz(dB)]]); if (c.doors4) { const m = -0.08; gap([[m, bz(m)], [m, S.sill + 0.08]]); }
    for (const h of c.doors4 ? [0.05, dB + 0.12] : [dB + 0.13]) { fill([[h, S.belt(h) - 0.125], [h + 0.17, S.belt(h) - 0.125], [h + 0.17, S.belt(h) - 0.1], [h, S.belt(h) - 0.1]], '#0a0a0c', SAT); }
    gap([[S.zF - 0.02, S.belt(S.zF) - 0.02], [S.zF - 0.05, S.sill]]); gap([[S.zR + 0.03, S.belt(S.zR) - 0.02], [S.zR + 0.05, S.sill]]);
    line(seq(z => [z, S.belt(z) - 0.165 * (S.belt(z) - S.sill)], S.zR, S.zF, 24), 0.012, 'rgba(0,0,0,.22)');
    // Seitenscheiben folgen der Dachlinie
    const up = z => S.roof(z) - 0.075, w0 = Math.max(S.z0, c.id === 'kobold' ? -1.62 : S.z0 + 0.38), w1 = S.z1 - 0.22, lo = z => S.belt(z) + 0.022, P = [...seq(z => [z, lo(z)], w0, w1, 20), ...seq(z => [z, Math.max(lo(z), up(z))], w1, w0, 30)]; fill(P, '#05070a', GLASS); line([...P, P[0]], 0.016, '#050506', MATT);
    for (const p of c.doors4 ? [-0.08, dB + 0.04] : [dB + 0.06]) fill([[p - 0.03, lo(p)], [p + 0.035, lo(p)], [p + 0.005, up(p) + 0.03], [p - 0.05, up(p) + 0.03]], '#08090b', SAT);
    circ(c.zr - 0.05, S.belt(c.zr) - 0.1, 0.07, 'rgba(0,0,0,.001)', PAINT); a.strokeStyle = 'rgba(0,0,0,.6)'; a.lineWidth = 0.007; a.beginPath(); a.arc(c.zr - 0.05, S.belt(c.zr) - 0.095, 0.06, 0, 7); a.stroke();
    const e = c.L / 2 - c.rcF * 0.9; fill([[e - 0.08, 0.5], [e + 0.02, 0.5], [e + 0.02, 0.525], [e - 0.08, 0.525]], '#ff8a00', DIM);
  });
  // --- Von oben ---
  reg(2.5, 4.1, 1, 1, [0, 3, 6, 2.2], () => {
    art('top', 1); const L2 = c.L / 2;
    const y1 = S.z1 + 0.04; for (const q of [1, -1]) { gap([[y1, q * 0.72], [S.zF - 0.02, q * 0.68]]); if (c.id !== 'kobold') gap([[S.z0 + 0.02, q * 0.62], [S.zR, q * 0.66]]); } gap([[y1, -0.72], [y1, 0.72]]);
    for (const q of [1, -1]) for (let i = 0; i < 3; i++) fill([[1.0 + i * 0.09, q * 0.36], [1.05 + i * 0.09, q * 0.36], [1.02 + i * 0.09, q * 0.56], [0.97 + i * 0.09, q * 0.56]], '#08090b', MATT);
    // Frontscheibe, Heckscheibe, Dach
    const rz = S.roof, top = c.roof[c.roof.length - 2][0], wE = (z, d) => S.gx(z, rz(z)) - d, ws = [...seq(z => [z, wE(z, 0.05)], top + 0.03, S.z1 - 0.02, 12), ...seq(z => [z, -wE(z, 0.05)], S.z1 - 0.02, top + 0.03, 12)]; fill(ws, '#05070a', GLASS); line([...ws, ws[0]], 0.02, '#040405', MATT);
    const r1 = c.roof[2][0] - (c.id === 'kobold' ? 0.3 : 0.02), r0 = S.z0 + (c.id === 'stilett' ? 0.08 : 0.05), rs = [...seq(z => [z, wE(z, 0.07)], r0, r1, 10), ...seq(z => [z, -wE(z, 0.07)], r1, r0, 10)]; fill(rs, '#05070a', GLASS); line([...rs, rs[0]], 0.02, '#040405', MATT); if (c.id === 'stilett') for (let i = 0; i < 5; i++) { const z = lerp(r0 + 0.12, r1 - 0.1, i / 4); fill([[z, -0.42], [z + 0.06, -0.42], [z + 0.06, 0.42], [z, 0.42]], col, PAINT); }
    fill([[r1 + 0.0, -0.05], [r1 - 0.12, -0.05], [r1 - 0.12, 0.05], [r1, 0.05]], '#ff1010', '#004000');
    // Scheinwerfer laufen in die Haube
    fill([[1.0, -0.001], [1.0, 0.001], [1.001, 0]], col, PAINT); if (L2 < 0) circ(0, 0, 1, col, PAINT);
  });
  const mir = (P, f) => { f(P); f(P.map(([x, y]) => [-x, y])); };
  // --- Front ---
  reg(1.2, 5.94, 1, -0.7, [0, 5.2, 2.45, 0.8], () => {
    art('front', 1); const g = c.grille, y0 = S.sill; fill([[-1.1, 0], [1.1, 0], [1.1, y0 + 0.05], [-1.1, y0 + 0.05]], '#0a0b0d', SAT);
    const mesh = P => { fill(P, '#060708', MATT); const xs = P.map(p => p[0]), ys = P.map(p => p[1]); a.save(); path(P)(a); a.clip(); a.strokeStyle = '#2b2f36'; a.lineWidth = 0.006; for (let y = Math.min(...ys); y < Math.max(...ys); y += 0.035) { a.beginPath(); a.moveTo(Math.min(...xs), y); a.lineTo(Math.max(...xs), y); a.stroke(); } a.restore(); line([...P, P[0]], 0.014, '#17191d', SAT); };
    if (g[0][0] === 0) mesh([...g, ...g.slice(1, -1).reverse().map(([x, y]) => [-x, y])]); else mir(g, mesh); if (c.id === 'donner') { mesh([[-0.6, 0.42], [0.6, 0.42], [0.55, 0.24], [-0.55, 0.24]]); line([[-0.88, 0.47], [0.88, 0.47]], 0.03, '#c9ced6', PAINT); }
    if (c.id !== 'donner' && c.id !== 'stilett') mir([[0.6, 0.36], [0.82, 0.38], [0.8, 0.22], [0.66, 0.2]], mesh); if (c.id === 'stilett') mesh([[-0.26, 0.24], [0.26, 0.24], [0.22, 0.17], [-0.22, 0.17]]);
    mir(c.head, P => { fill(P, '#0b0d12', GLASS); const cx = P.reduce((s, p) => s + p[0], 0) / 4, cy = P.reduce((s, p) => s + p[1], 0) / 4, r = Math.min(0.055, Math.abs(P[0][1] - P[3][1]) * 0.38); if (c.ring) { circ(cx, cy, 0.075, '#dfe8ff', GLOW); circ(cx, cy, 0.056, '#0b0d12', GLASS); circ(cx, cy, 0.036, '#fff', GLOW); } else for (const d of [-0.12, 0.05]) circ(cx + Math.sign(cx) * d, cy + 0.012 + d * (P[1][1] - P[0][1]) / 0.4, r, '#ffffff', GLOW); line([...P, P[0]], 0.012, '#050505', MATT); });
    if (c.drl) mir(c.drl, P => line(P, 0.02, '#cfe6ff', GLOW));
    fill([[-0.24, 0.33], [0.24, 0.33], [0.24, 0.445], [-0.24, 0.445]], '#e9edf2', '#200000'); a.save(); a.scale(1, -1 / 0.7); a.fillStyle = '#10131a'; a.font = '900 .085px Arial'; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillText(o.tag || 'NITRO', 0, -0.387 * 0.7); a.restore();
  });
  // --- Heck ---
  reg(3.7, 5.94, 1, -0.7, [2.5, 5.2, 2.45, 0.8], () => {
    art('rear', 1); const zt = -c.L / 2 + 0.2, yT = S.deck(zt) - 0.09, r = '#ff1414'; fill([[-0.72, 0], [0.72, 0], [0.62, S.sill + 0.17], [-0.62, S.sill + 0.17]], '#0a0b0d', SAT); gap([[-0.7, yT + 0.05], [-0.64, 0.52], [0.64, 0.52], [0.7, yT + 0.05]]);
    if (c.tl === 'round') { fill([[-0.86, yT + 0.02], [0.86, yT + 0.02], [0.84, yT - 0.17], [-0.84, yT - 0.17]], '#07080a', GLASS); for (const x of [0.72, 0.5]) mir([[x, yT - 0.075]], ([p]) => { circ(p[0], p[1], 0.075, r, GLOW); circ(p[0], p[1], 0.045, '#300', GLASS); circ(p[0], p[1], 0.024, r, GLOW); }); }
    if (c.tl === 'block') mir([[0.5, yT + 0.02], [0.86, yT + 0.03], [0.84, yT - 0.16], [0.56, yT - 0.14]], P => { fill(P, '#3a0205', GLASS); line([P[0], P[1], P[2]], 0.035, r, GLOW); line([[P[0][0] * 1.12, yT - 0.07], [P[1][0] * 0.93, yT - 0.07]], 0.03, r, GLOW); });
    if (c.tl === 'bars') { fill([[-0.86, yT + 0.03], [0.86, yT + 0.03], [0.84, yT - 0.17], [-0.84, yT - 0.17]], '#08090b', SAT); for (const x of [0.42, 0.57, 0.72]) mir([[x - 0.05, yT + 0.01], [x + 0.05, yT + 0.01], [x + 0.05, yT - 0.145], [x - 0.05, yT - 0.145]], P => fill(P, r, GLOW)); }
    if (c.tl === 'strip') { fill([[-0.88, yT + 0.01], [0.88, yT + 0.01], [0.86, yT - 0.13], [-0.86, yT - 0.13]], '#07080a', GLASS); line([[-0.84, yT - 0.03], [0.84, yT - 0.03]], 0.028, r, GLOW); mir([[0.52, yT - 0.095], [0.8, yT - 0.095]], P => line(P, 0.026, r, GLOW)); }
    fill([[-0.26, 0.44], [0.26, 0.44], [0.26, 0.56], [-0.26, 0.56]], '#e9edf2', '#200000'); a.save(); a.scale(-1, -1 / 0.7); a.fillStyle = '#10131a'; a.font = '900 .085px Arial'; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillText(o.tag || 'NITRO', 0, -0.5 * 0.7); a.restore();
  });
  // --- Folierung ---
  function art(r, sd) {
    const L2 = c.L / 2, A2 = o.art, str = (P, f) => fill(P, f, PAINT), num = (x, y, s, rot = 0) => { circ(x, y, s, lum > 0.7 ? '#10131a' : '#fff', PAINT); a.save(); a.translate(x, y); r === 'top' ? a.rotate(Math.PI / 2) : a.scale(sd, -1); a.fillStyle = lum > 0.7 ? '#fff' : '#10131a'; a.font = `900 italic ${s * 1.35}px Arial`; a.textAlign = 'center'; a.textBaseline = 'middle'; a.fillText(o.num || '7', 0, s * 0.06); a.restore(); };
    if (A2 === 1) { if (r === 'side') { const y = z => S.sill + 0.12; str([[c.zr, y()], [c.zf, y()], [c.zf, y() + 0.05], [c.zr, y() + 0.05]], acc); str([[-L2, 0.6], [0.4, 0.5], [0.2, 0.62], [-L2, 0.74]], acc); str([[0.5, 0.495], [0.75, 0.485], [0.56, 0.6], [0.32, 0.61]], acc); } if (r === 'top') { str([[-L2, 0.2], [L2, 0.26], [L2, 0.36], [-L2, 0.46]], acc); str([[-L2, 0.12], [L2, 0.2], [L2, 0.225], [-L2, 0.16]], acc); } }
    if (A2 === 2) { if (r === 'top') for (const q of [1, -1]) { str([[-L2, q * 0.08], [L2, q * 0.08], [L2, q * 0.32], [-L2, q * 0.32]], acc); str([[-L2, q * 0.35], [L2, q * 0.35], [L2, q * 0.37], [-L2, q * 0.37]], acc); } if (r === 'front' || r === 'rear') for (const q of [1, -1]) str([[q * 0.08, 0], [q * 0.32, 0], [q * 0.32, 1.2], [q * 0.08, 1.2]], acc); }
    if (A2 === 3) { const h = lum > 0.7 ? '#1040e0' : '#ffffff', h2 = '#e8112d'; if (r === 'side') { str([[-L2, 0], [-0.9, 0], [0.1, 1.3], [-L2, 1.3]], h); str([[-0.8, 0], [-0.55, 0], [0.45, 1.3], [0.2, 1.3]], h2); num(0.08, 0.56, 0.2); } if (r === 'top') { str([[-L2, -1], [-0.6, -1], [-1.2, 1], [-L2, 1]], h); str([[-0.5, -1], [-0.28, -1], [-0.88, 1], [-1.1, 1]], h2); num(1.3, 0.0, 0.26); } if (r === 'rear') str([[-1, 0], [1, 0], [1, 1.2], [-1, 1.2]], h); }
    if (A2 === 4) { const F = (r === 'top' ? [['#ff2a00', 1], ['#ff8a00', 0.8], ['#ffe14a', 0.55]] : [['#ff2a00', 1], ['#ff8a00', 0.8], ['#ffe14a', 0.55]]).map(([f, s]) => [new T.Color(col).getHSL({}).h > 0.03 && new T.Color(col).getHSL({}).h < 0.17 && lum > 0.2 ? { '#ff2a00': '#141414', '#ff8a00': '#2c2c30', '#ffe14a': '#e01010' }[f] : f, s]);
      for (const [f, s] of F) { if (r === 'side') { const P = [[L2, 1.2], [L2, 0]]; const n = 5; for (let i = 0; i < n; i++) { const y = lerp(0.2, 0.78, i / (n - 1)), tip = L2 - s * (1.5 + 1.1 * Math.abs(Math.sin(i * 2.3 + 1))); P.push([L2 - s * 0.9, y - 0.07], [tip, y + 0.02], [L2 - s * 1.0, y + 0.03], [L2 - s * 0.75, y + 0.065]); } a.fillStyle = f; b.fillStyle = PAINT; path(P)(a); a.fill(); } if (r === 'top') { const P = [[L2, -1], [L2, 1]]; for (let i = 0; i < 7; i++) { const x = lerp(0.85, -0.85, i / 6); P.push([L2 - s * 0.6, x + 0.1], [L2 - s * (1.1 + 0.55 * Math.abs(Math.cos(i * 1.9))), x], [L2 - s * 0.65, x - 0.06]); } a.fillStyle = f; path(P)(a); a.fill(); } if (r === 'front') { a.fillStyle = F[Math.min(2, 1)][0]; a.fillRect(-1.2, 0, 2.4, 1.2); } } }
    if (A2 === 5) { const pal = ['#ff2bd6', '#00e5ff', '#10131a', '#ffffff']; let q = 7; const R = () => (q = (q * 16807) % 2147483647) / 2147483647; if (r === 'side' || r === 'top') for (let i = 0; i < 26; i++) { const x = -L2 + R() ** 1.5 * c.L * 0.75, y = r === 'side' ? 0.2 + R() * 0.75 : -0.9 + R() * 1.8, s = 0.05 + R() * 0.2; a.fillStyle = pal[i % 4]; a.beginPath(); for (let j = 0; j < 9; j++) { const w = (j / 9) * 6.283, u = s * (0.55 + R() * 0.7); a.lineTo(x + Math.cos(w) * u * 1.7, y + Math.sin(w) * u); } a.closePath(); a.fill(); } if (r === 'rear') { a.fillStyle = pal[0]; a.fillRect(-1.2, 0.3, 2.4, 0.1); } }
  }
  return [A, B];
}
