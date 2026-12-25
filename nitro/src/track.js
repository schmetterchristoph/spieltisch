// Strecken: geschlossene Rundkurse und die Viertelmeile. Reine Rechnung ohne Grafik, damit der Test sie auch ohne Browser prüfen kann.
export const TRACKS = [
  { id: 'city', name: 'Neon-City', sub: 'Nacht, Wolkenkratzer, Tunnel', theme: 'city', hw: 8, laps: 3, P: [[0, 0], [0, 130], [0, 260], [40, 340], [130, 372], [230, 350], [290, 280], [300, 190], [360, 120], [370, 30], [320, -50], [225, -70], [170, -15], [160, 90], [105, 130], [62, 60], [68, -40], [70, -140], [30, -200], [-10, -150]], tunnel: [0.16, 0.27] },
  { id: 'port', name: 'Hafen-Sprint', sub: 'Container, Kräne, nasse Kais', theme: 'port', hw: 8.5, laps: 3, P: [[0, 0], [0, 160], [0, 320], [-40, 400], [-120, 420], [-180, 370], [-185, 290], [-240, 230], [-330, 220], [-390, 160], [-380, 70], [-300, 20], [-215, 30], [-150, 75], [-90, 50], [-80, -30], [-85, -110], [-45, -165], [-5, -120]] },
  { id: 'coast', name: 'Küstenstraße', sub: 'Sonnenuntergang, Palmen, Meer', theme: 'coast', hw: 8.5, laps: 3, P: [[0, 0], [0, 150], [15, 300], [80, 400], [190, 430], [290, 380], [320, 280], [390, 200], [480, 150], [500, 50], [430, -30], [330, -40], [250, 20], [180, 30], [140, -50], [130, -150], [60, -200], [10, -130]] },
];
export const DRAGS = [{ id: 'dcity', name: 'Viertelmeile Nacht', sub: 'Lichtbögen und volle Tribünen', theme: 'city', hw: 7, drag: 1 }, { id: 'dcoast', name: 'Viertelmeile Abendrot', sub: 'Gerade am Meer', theme: 'coast', hw: 7, drag: 1 }];
export const DRAG_LEN = 402, DS = 2;
export class Track {
  constructor(d) {
    this.d = d; this.hw = d.hw; const pts = []; this.closed = !d.drag;
    if (d.drag) for (let z = -80; z <= DRAG_LEN + 520; z += DS) pts.push([0, z]);
    else { // zentripetale Kurve durch die Punkte, danach in gleiche Schritte geteilt
      const P = d.P, n = P.length, R = []; for (let i = 0; i < n; i++) { const [a, b, c, e] = [P[(i + n - 1) % n], P[i], P[(i + 1) % n], P[(i + 2) % n]], k = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1]) ** 0.5, t1 = k(a, b), t2 = t1 + k(b, c), t3 = t2 + k(c, e); for (let j = 0; j < 40; j++) { const t = t1 + ((t2 - t1) * j) / 40, L = (u, v, x, y) => [0, 1].map(q => (u[q] * (y - t) + v[q] * (t - x)) / (y - x)), A1 = L(a, b, 0, t1), A2 = L(b, c, t1, t2), A3 = L(c, e, t2, t3), B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3); R.push(L(B1, B2, t1, t2)); } }
      let len = 0; const C = [0]; for (let i = 0; i < R.length; i++) { const q = R[(i + 1) % R.length]; len += Math.hypot(q[0] - R[i][0], q[1] - R[i][1]); C.push(len); } const N = Math.round(len / DS); let j = 0; for (let i = 0; i < N; i++) { const s = (i / N) * len; while (C[j + 1] < s) j++; const t = (s - C[j]) / (C[j + 1] - C[j]), a = R[j], b = R[(j + 1) % R.length]; pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    const n = (this.n = pts.length); this.pts = pts; const at = i => pts[this.closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
    this.tan = pts.map((_, i) => { const a = at(i - 1), b = at(i + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
    this.ds = d.drag ? DS : pts.reduce((s, p, i) => s + Math.hypot(at(i + 1)[0] - p[0], at(i + 1)[1] - p[1]), 0) / n; this.len = n * this.ds; this.s0 = d.drag ? -80 : 0;
    const raw = pts.map((_, i) => { const a = this.tan[this.closed ? (i + n - 1) % n : Math.max(0, i - 1)], b = this.tan[this.closed ? (i + 1) % n : Math.min(n - 1, i + 1)]; return (a[0] * b[1] - a[1] * b[0]) / (2 * this.ds); }); // > 0: Rechtskurve (x zeigt nach links)
    this.k = raw.map((_, i) => { let s = 0; for (let j = -4; j <= 4; j++) s += raw[this.closed ? (i + j + n) % n : Math.max(0, Math.min(n - 1, i + j))]; return s / 9; });
  }
  ix(i) { return this.closed ? ((i % this.n) + this.n) % this.n : Math.max(0, Math.min(this.n - 1, i)); }
  // Punkt auf der Strecke: Weg s, seitlicher Abstand lat (positiv = rechts)
  at(s, lat = 0) { const f = (s - this.s0) / this.ds, i = Math.floor(f), t = f - i, a = this.pts[this.ix(i)], b = this.pts[this.ix(i + 1)], u = this.tan[this.ix(i)], v = this.tan[this.ix(i + 1)]; let tx = u[0] + (v[0] - u[0]) * t, tz = u[1] + (v[1] - u[1]) * t; const l = Math.hypot(tx, tz); tx /= l; tz /= l; return { x: a[0] + (b[0] - a[0]) * t - tz * lat, z: a[1] + (b[1] - a[1]) * t + tx * lat, tx, tz, h: Math.atan2(tx, tz) }; }
  curv(s) { return this.k[this.ix(Math.round((s - this.s0) / this.ds))]; }
  // Nächster Streckenpunkt in der Nähe des letzten
  locate(x, z, i0, span = 8) { let best = 1e9, bi = i0; for (let j = -span; j <= span; j++) { const i = this.ix(i0 + j), p = this.pts[i], d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < best) { best = d; bi = i; } } const p = this.pts[bi], t = this.tan[bi], dx = x - p[0], dz = z - p[1]; return { i: bi, s: this.s0 + bi * this.ds + dx * t[0] + dz * t[1], lat: -dx * t[1] + dz * t[0], tx: t[0], tz: t[1] }; }
  dist(x, z) { let b = 1e9; for (let i = 0; i < this.n; i += 2) { const p = this.pts[i], d = (p[0] - x) ** 2 + (p[1] - z) ** 2; if (d < b) b = d; } return Math.sqrt(b); }
}
