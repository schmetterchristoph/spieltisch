// Insel: Höhen, Wald und Felder, Straßen, Häuser und Bäume. Läuft ohne Grafik auch im Test.
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), lerp = (a, b, t) => a + (b - a) * t, sm = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const rng = s => () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
export const hash = (x, y, s) => { let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// Kachelbares Rauschen: Wert und Steigung (für Farbe und Relief)
export function noiseTile(n = 256, cells = 64) {
  const v = new Float32Array(n * n * 4), k = cells / n; const L = (i, j, s) => hash(((i % cells) + cells) % cells, ((j % cells) + cells) % cells, s);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = x * k, Y = y * k, i = Math.floor(X), j = Math.floor(Y), a = X - i, b = Y - j, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b), du = 6 * a * (1 - a), dw = 6 * b * (1 - b), p = L(i, j, 1), q = L(i + 1, j, 1), r = L(i, j + 1, 1), s = L(i + 1, j + 1, 1), o = (y * n + x) * 4; v[o] = lerp(lerp(p, q, u), lerp(r, s, u), w); v[o + 1] = du * lerp(q - p, s - r, w); v[o + 2] = dw * lerp(r - p, s - q, u); v[o + 3] = lerp(lerp(L(i, j, 2), L(i + 1, j, 2), u), lerp(L(i, j + 1, 2), L(i + 1, j + 1, 2), u), w); } return v;
}
const inflate = async b => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());

export class Island {
  constructor(J) { this.J = J; this.N = J.N; this.C = J.CELL; this.S = J.N * J.CELL; }
  async load(bin) {
    const n = this.N, d = await inflate(bin), M = n * n, h = (this.h = new Float32Array(M)), q = new Int32Array(M); this.lk = new Uint8Array(M);
    for (let i = 0, y = 0; y < n; y++) for (let x = 0; x < n; x++, i++) { const a = x ? q[i - 1] : 0, b = y ? q[i - n] : 0, c = x && y ? q[i - n - 1] : 0, p = c >= Math.max(a, b) ? Math.min(a, b) : c <= Math.min(a, b) ? Math.max(a, b) : a + b - c, e = d[i] | (d[M + i] << 8); q[i] = p + (e & 1 ? -((e + 1) >> 1) : e >> 1); h[i] = q[i] / 4; this.lk[i] = (d[2 * M + (i >> 3)] >> (i & 7)) & 1; }
    this.masks(); return this;
  }
  gx(x) { return (x / this.S + 0.5) * this.N - 0.5; }
  at(x, z) { const n = this.N, a = this.gx(x), b = this.gx(z); if (a < 0 || b < 0 || a >= n - 1 || b >= n - 1) return -90; const i = a | 0, j = b | 0, u = a - i, v = b - j, k = j * n + i, h = this.h; return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + n] * (1 - u) + h[k + n + 1] * u) * v; }
  ground(x, z) { return Math.max(0, this.at(x, z)); }
  water(x, z) { const i = Math.round(this.gx(x)), j = Math.round(this.gx(z)); if (i < 0 || j < 0 || i >= this.N || j >= this.N) return true; const k = j * this.N + i; return this.h[k] <= 0.2 || !!this.lk[k]; }
  slope(x, z, d = 22) { return Math.hypot(this.at(x + d, z) - this.at(x - d, z), this.at(x, z + d) - this.at(x, z - d)) / (2 * d); }
  mask(x, z, c) { const i = clamp(Math.round(this.gx(x)), 0, this.N - 1), j = clamp(Math.round(this.gx(z)), 0, this.N - 1); return this.m[(j * this.N + i) * 4 + c] / 255; }
  // Abstand zur Bahn in Bahnkoordinaten: [längs, quer]
  rel(a, x, z) { const s = Math.sin(a.hdg), c = -Math.cos(a.hdg), X = x - a.x, Z = z - a.z; return [X * s + Z * c, -X * c + Z * s]; }
  // Karte: R Wald, G Äcker, B Ort, A See
  masks() {
    const n = this.N, h = this.h, m = (this.m = new Uint8Array(n * n * 4)), T = noiseTile(256, 32), nz = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, q = (i, j) => T[(((j & 255) << 8) | (i & 255)) * 4]; return lerp(lerp(q(i, j), q(i + 1, j), a), lerp(q(i, j + 1), q(i + 1, j + 1), a), b); };
    const { towns, air } = this.J, D = 32, tw = new Float32Array(D * D * 4); void tw;
    for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x, e = h[i], o = i * 4; if (this.lk[i]) { m[o + 3] = 255; continue; } if (e <= 0.3) continue; const s = Math.hypot(h[i + 1] - h[i - 1], h[i + n] - h[i - n]) / 44, a = nz(x * 0.23, y * 0.23), b = nz(x * 0.9 + 70, y * 0.9 + 20), c = nz(x * 0.31 + 120, y * 0.31 + 60); const f = a * 0.6 + b * 0.4; let wood = sm(0.45, 0.6, f + sm(0.06, 0.25, s) * 0.24 - 0.06) * sm(1330 + b * 300, 1080 + b * 260, e) * sm(1.5, 1.0, s) * sm(2.5, 6, e); let farm = sm(0.17, 0.09, s) * sm(330, 220, e) * sm(3.5, 8, e) * sm(0.4, 0.5, c + 0.12); wood *= 1 - 0.75 * farm * (f < 0.56 ? 1 : 0); m[o] = wood * 255; m[o + 1] = farm * (1 - wood) * 255; }
    // Seeufer glätten, damit das Raster nicht zu sehen ist
    for (const l of this.J.lakes) for (let k = 0; k < 3; k++) { const c = []; this.each(l.x, l.z, 3200, i => { let q = 0; for (let y = -n; y <= n; y += n) q += m[(i + y - 1) * 4 + 3] + m[(i + y) * 4 + 3] + m[(i + y + 1) * 4 + 3]; if (q && q < 2295) c.push(i, q / 9); }); for (let j = 0; j < c.length; j += 2) m[c[j] * 4 + 3] = c[j + 1]; }
    for (const t of towns) this.each(t.x, t.z, t.R * 1.15, (i, x, z) => { const w = sm(1.12, 0.85, Math.hypot(x - t.x, z - t.z) / t.R + (nz(x / 60, z / 60) - 0.5) * 0.35); const o = i * 4; if (h[i] > 0.4 && !m[o + 3]) { m[o] *= 1 - w; m[o + 1] *= 1 - w; m[o + 2] = Math.max(m[o + 2], w * 255); } });
    for (const a of air) this.each(a.x, a.z, a.len / 2 + 900, (i, x, z) => { const [l, q] = this.rel(a, x, z), w = sm(260, 0, Math.max(0, Math.abs(l) - a.len / 2 - 620)) * sm(120, 0, Math.max(0, Math.abs(q) - (a.big ? 460 : 230))), o = i * 4; m[o] *= 1 - w; m[o + 1] *= 1 - w; });
  }
  each(x, z, r, f) { const n = this.N, a = Math.max(1, Math.floor(this.gx(x - r))), b = Math.min(n - 2, Math.ceil(this.gx(x + r))), c = Math.max(1, Math.floor(this.gx(z - r))), d = Math.min(n - 2, Math.ceil(this.gx(z + r))); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) f(j * n + i, ((i + 0.5) / n - 0.5) * this.S, ((j + 0.5) / n - 0.5) * this.S); }

  // ---------- Häuser, Straßen und Linien ----------
  // Gebäude: [x, y, z, Drehung, Breite, Höhe, Tiefe, Art, Farbzahl]. Art 0 Haus mit Satteldach, 1 Flachdach mit Fenstern, 2 Glasturm, 3 Halle, 4 glatter Körper
  build() {
    const J = this.J, R = rng(5), self = this; this.houses = []; this.lines = []; this.quads = []; this.lamps = []; const groups = this.houses; const line = (g, p, w, kind) => this.lines.push({ g, p, w, kind });
    // Belegungsraster, damit Häuser nicht auf Straßen, Flüssen oder Bahnen stehen
    const occ = new Set(), key = (x, z) => Math.floor(x / 12) * 8192 + Math.floor(z / 12); const mark = (p, r) => { for (let i = 2; i < p.length; i += 2) { const L = Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]), k = Math.max(1, Math.ceil(L / 8)); for (let q = 0; q <= k; q++) { const x = lerp(p[i - 2], p[i], q / k), z = lerp(p[i - 1], p[i + 1], q / k); for (let a = -r; a <= r; a += 8) for (let b = -r; b <= r; b += 8) occ.add(key(x + a, z + b)); } } };
    J.rivers.forEach((r, i) => { const p = [], w = []; for (let k = 0; k < r.length; k += 3) { p.push(r[k], r[k + 1]); w.push(r[k + 2]); } mark(p, 24); /* im See endet der Fluss */ const lake = k => k < 0 || k >= w.length || this.mask(p[k * 2], p[k * 2 + 1], 3) > 0.7; let a = 0; for (let k = 0; k <= w.length; k++) if (lake(k)) { const e = Math.min(k + 1, w.length); if (k - a > 1) line('f' + i, p.slice(a * 2, e * 2), w.slice(a, e), 0); a = k; } });
    J.roads.forEach((r, i) => { line('s' + i, r.p, r.w, 1); mark(r.p, 12); });
    const nearAir = (x, z, q = 0) => J.air.some(a => { const [l, c] = this.rel(a, x, z); return Math.abs(l) < a.len / 2 + 700 && Math.abs(c) < (a.big ? 700 : 340) + q; }); this.nearAir = nearAir;
    for (const t of J.towns) {
      const g = [], rot = R() * 1.5, c = Math.cos(rot), s = Math.sin(rot), bx = t.big ? 104 : 92, bz = t.big ? 74 : 78, W = (u, v) => { const w = 26 * Math.sin(v / 310 + t.x) + 18 * Math.sin(u / 230 + t.z), q = 22 * Math.sin(u / 280 + t.z * 2); return [t.x + (u + w) * c - (v + q) * s, t.z + (u + w) * s + (v + q) * c]; }; const ok = (x, z) => !this.water(x, z) && this.at(x, z) > 1.4 && Math.hypot(x - t.x, z - t.z) < t.R * (0.86 + 0.22 * Math.sin(Math.atan2(z - t.z, x - t.x) * 3 + t.x)) && this.slope(x, z) < 0.42 && !nearAir(x, z);
      const nu = Math.ceil(t.R / bx), nv = Math.ceil(t.R / bz), street = (fx, a, b, w) => { let p = []; const end = () => { if (p.length > 4) { line(t.name, p, w, 2); for (let k = 0; k < p.length; k += 4) this.lamps.push([p[k], p[k + 1], 0]); } p = []; }; for (let q = a; q <= b; q += 37) { const [x, z] = fx(q); if (ok(x, z)) p.push(x, z); else end(); } end(); };
      for (let i = -nu; i <= nu; i++) street(q => W(i * bx, q), -t.R, t.R, i % 4 ? 6 : 10); for (let j = -nv; j <= nv; j++) street(q => W(q, j * bz), -t.R, t.R, j % 4 ? 6 : 10);
      for (let i = -nu; i < nu; i++) for (let j = -nv; j < nv; j++) { const [mx, mz] = W((i + 0.5) * bx, (j + 0.5) * bz), d = Math.hypot(mx - t.x, mz - t.z) / t.R, e = R(); if (!ok(mx, mz)) continue; const an = rot; const put = (u, v, w, h, dd, k, r = 0) => { const [x, z] = W(i * bx + u, j * bz + v); if (!ok(x, z) || occ.has(key(x, z))) return; let y = 1e9; for (const [a, b] of [[-1, -1], [1, 1], [-1, 1], [1, -1]]) y = Math.min(y, this.at(x + (a * w) / 2, z + (b * dd) / 2)); g.push([x, y - 0.3, z, -an + r, w, h, dd, k, R()]); };
        if (t.big && d < 0.2 && e < 0.8) { const h = 55 + 125 * (1 - d / 0.2) * R() + 25 * R(); put(30, 37, 30 + R() * 8, h, 30, 2); put(75, 37, 26, 30 + R() * 60, 34, R() < 0.5 ? 2 : 1); }
        else if (t.big && d < 0.45) { for (const u of [28, 76]) for (const v of [20, 54]) if (R() < 0.85) put(u, v, 34 + R() * 6, 12 + ((R() * 6) | 0) * 3.2 * (1.3 - d), 17, 1); }
        else if (e < 0.06) put(52, 37, 46, 9, 26, 3); else if (e < 0.1) continue; else { const n = 4, st = bx / n; for (let k = 0; k < n; k++) for (const v of [17, bz - 17]) if (R() < 0.86 - d * 0.25) put(st * (k + 0.5), v, 9 + R() * 4, 5 + R() * 2.4, 8.5 + R() * 2.5, 0, R() < 0.2 ? Math.PI / 2 : 0); } }
      // Kirche
      if (!t.big) { const y = this.at(t.x + 20, t.z + 20); g.push([t.x + 20, y - 0.5, t.z + 20, -rot, 11, 9, 24, 0, 0.05], [t.x + 20 + 15 * s, y - 0.5, t.z + 20 - 15 * c, -rot, 6, 34, 6, 5, 0.05]); } groups.push({ x: t.x, z: t.z, R: t.R, big: t.big, list: g });
    }
    // Einzelhöfe
    { const g = new Map(); for (let k = 0; k < 2600; k++) { const x = (R() - 0.5) * 36000, z = (R() - 0.5) * 36000; if (this.mask(x, z, 1) < 0.6 || occ.has(key(x, z)) || nearAir(x, z) || this.slope(x, z) > 0.12) continue; const q = Math.floor(x / 9000) * 100 + Math.floor(z / 9000); if (!g.has(q)) g.set(q, []); const y = this.at(x, z) - 0.6, a = R() * 3; g.get(q).push([x, y, z, a, 11, 6, 15, 0, R()], [x + Math.cos(a) * 24, y, z - Math.sin(a) * 24, a + 1.57, 14, 6, 26, 3, R() * 0.4]); this.lamps.push([x + 6, z + 6, 0]); } for (const l of g.values()) { let x = 0, z = 0; for (const h of l) { x += h[0] / l.length; z += h[2] / l.length; } groups.push({ x, z, R: 7000, farm: 1, list: l }); } }
    // Flugplätze: Bahn, Rollwege, Vorfeld, Gebäude
    for (const a of J.air) {
      const s = Math.sin(a.hdg), c = -Math.cos(a.hdg), P = (l, q) => [a.x + s * l - c * q, a.z + c * l + s * q], sd = a.side, off = a.big ? 190 : 95, g = [], box = (l, q, w, h, d, k, col, r = 0) => { const [x, z] = P(l, q); g.push([x, a.y - 0.2, z, -a.hdg + r, w, h, d, k, col]); }; a.P = P;
      const quad = (l0, l1, q0, q1, kind) => this.quads.push({ g: a.id, p: [...P(l0, q0), ...P(l1, q0), ...P(l1, q1), ...P(l0, q1)], uv: [q0, l0, q0, l1, q1, l1, q1, l0], kind, a }); const H = a.len / 2, w = a.big ? 23 : 12;
      quad(-H - 60, H + 60, -a.w / 2 - 8, a.w / 2 + 8, 5); quad(-H + 25, H - 25, sd * off - w / 2, sd * off + w / 2, 4); for (const l of a.big ? [-H + 36, -H / 2, 0, H / 2, H - 36] : [-H + 31, 0, H - 31]) quad(l - w / 2, l + w / 2, sd * (a.w / 2 - 1), sd * off, 4);
      const ap = a.big ? 420 : 110, ad = a.big ? 170 : 75; quad(-ap, ap, sd * (off + w / 2 - 1), sd * (off + ad), 3); quad(-H, H, -a.w / 2, a.w / 2, 6); const fq = sd * (off + ad + (a.big ? 26 : 16));
      if (a.big) { box(0, fq, 44, 17, 330, 2, 0.62); box(120, fq - sd * 34, 10, 7, 46, 1, 0.9, Math.PI / 2); box(-20, fq - sd * 34, 10, 7, 46, 1, 0.9, Math.PI / 2); box(-150, fq - sd * 34, 10, 7, 46, 1, 0.9, Math.PI / 2); for (const l of [250, 330, 410]) box(l, fq + sd * 12, 60, 21, 66, 3, 0.2); box(-240, fq + sd * 14, 14, 44, 14, 6, 0.9); quad(-340, 420, fq + sd * 40, fq + sd * 130, 3); } else { box(0, fq, 16, 7, 40, 1, 0.8); box(-52, fq + sd * 4, 24, 9, 28, 3, 0.25); box(56, fq + sd * 4, 24, 9, 28, 3, 0.1); box(30, fq + sd * 2, 7, 18, 7, 6, 0.9); }
      groups.push({ x: a.x, z: a.z, R: 1600, air: 1, list: g }); mark([...P(-H, sd * off), ...P(H, sd * off)], 40);
    }
    // Windräder auf Hügeln, Boote auf dem Meer
    this.mills = []; for (let k = 0; k < 9000 && this.mills.length < 26; k++) { const x = (R() - 0.5) * 32000, z = (R() - 0.5) * 32000, y = this.at(x, z); if (y < 25 || y > 420 || this.slope(x, z) > 0.3 || nearAir(x, z, 2200) || J.towns.some(t => Math.hypot(t.x - x, t.z - z) < t.R + 700)) continue; if (this.mills.some(m => Math.hypot(m[0] - x, m[2] - z) < 380)) continue; if (this.mills.length % 6 && !this.mills.some(m => Math.hypot(m[0] - x, m[2] - z) < 1100)) continue; this.mills.push([x, y - 1, z, R() * 6]); }
    this.boats = []; for (let k = 0; k < 4000 && this.boats.length < 90; k++) { const t = J.towns[(R() * J.towns.length) | 0], a = R() * 6.283, d = t.R + R() * 4200, x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d; if (this.at(x, z) > -5 || this.at(x + 90, z) > -3 || this.at(x - 90, z) > -3) continue; this.boats.push([x, 0, z, R() * 6.283, R()]); }
    this.occ = occ; this.key = key; void self; return this;
  }
  // Bäume eines 192-m-Feldes: x, y, z, Größe (+100 = Nadelbaum)
  trees(cx, cz) {
    const o = [], G = 12, n = 16; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = cx * n + i, b = cz * n + j, x = (a + 0.15 + 0.7 * hash(a, b, 11)) * G, z = (b + 0.15 + 0.7 * hash(a, b, 12)) * G, r = hash(a, b, 13); const w = this.mask(x, z, 0); let p = w * 0.95; if (p < 0.12) p = Math.max(p, this.mask(x, z, 1) * 0.012 + this.mask(x, z, 2) * 0.16); if (r > p) continue; if (this.occ.has(this.key(x, z)) || this.nearAir(x, z, -120)) continue; const y = this.at(x, z); if (y < 2) continue; const con = hash(a, b, 14) < sm(80, 700, y) * 0.95 + 0.12; o.push(x, y - 0.4, z, (con ? 109 : 8) + hash(a, b, 15) * (con ? 9 : 6)); } return o;
  }
}
// ---------- Wetterkarte und Wolkenrauschen ----------
export function weather(n = 256) {
  const o = new Uint8Array(n * n * 4), W = (x, y, c, s) => { const X = x * c, Y = y * c, i = Math.floor(X), j = Math.floor(Y); let m = 9; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const I = (((i + a) % c) + c) % c, J = (((j + b) % c) + c) % c, dx = i + a + hash(I, J, s) - X, dy = j + b + hash(I, J, s + 1) - Y; m = Math.min(m, dx * dx + dy * dy); } return 1 - Math.min(1, Math.sqrt(m)); }, V = (x, y, c, s) => { const X = x * c, Y = y * c, i = Math.floor(X), j = Math.floor(Y), a = X - i, b = Y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), q = (i, j) => hash(((i % c) + c) % c, ((j % c) + c) % c, s); return lerp(lerp(q(i, j), q(i + 1, j), u), lerp(q(i, j + 1), q(i + 1, j + 1), u), v); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n, k = (y * n + x) * 4, big = V(u, v, 5, 31) * 0.6 + V(u, v, 11, 32) * 0.4, puff = W(u, v, 16, 33) * 0.62 + W(u, v, 35, 35) * 0.38; o[k] = clamp(puff * 0.72 + (big - 0.5) * 0.75 + 0.12) * 255; o[k + 1] = V(u, v, 13, 37) * 255; o[k + 2] = big * 255; o[k + 3] = 255; } return o;
}
export function cloudNoise(n = 64) {
  const o = new Uint8Array(n * n * n * 2), H = (x, y, z, s) => hash(x + z * 57, y - z * 131, s); const pts = {}; for (const c of [4, 8, 16]) { const p = (pts[c] = new Float32Array(c * c * c * 3)); for (let i = 0; i < c * c * c; i++) for (let k = 0; k < 3; k++) p[i * 3 + k] = hash(i, k, c + 3); }
  const W = (x, y, z, c) => { const p = pts[c], X = x * c, Y = y * c, Z = z * c, i = X | 0, j = Y | 0, k = Z | 0; let m = 9; for (let e = -1; e <= 1; e++) for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const q = ((((k + e + c) % c) * c + ((j + b + c) % c)) * c + ((i + a + c) % c)) * 3, dx = i + a + p[q] - X, dy = j + b + p[q + 1] - Y, dz = k + e + p[q + 2] - Z, d = dx * dx + dy * dy + dz * dz; if (d < m) m = d; } return 1 - Math.min(1, Math.sqrt(m)); };
  const V = (x, y, z, c, s) => { const X = x * c, Y = y * c, Z = z * c, i = X | 0, j = Y | 0, k = Z | 0, f = t => t * t * (3 - 2 * t), u = f(X - i), v = f(Y - j), w = f(Z - k), q = (a, b, e) => H((i + a) % c, (j + b) % c, (k + e) % c, s); return lerp(lerp(lerp(q(0, 0, 0), q(1, 0, 0), u), lerp(q(0, 1, 0), q(1, 1, 0), u), v), lerp(lerp(q(0, 0, 1), q(1, 0, 1), u), lerp(q(0, 1, 1), q(1, 1, 1), u), v), w); };
  for (let z = 0, i = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++, i += 2) { const a = x / n, b = y / n, c = z / n, w4 = W(a, b, c, 4), w8 = W(a, b, c, 8), w16 = W(a, b, c, 16), p = V(a, b, c, 4, 1) * 0.55 + V(a, b, c, 8, 2) * 0.3 + V(a, b, c, 16, 3) * 0.15, w = w4 * 0.6 + w8 * 0.28 + w16 * 0.12; o[i] = clamp((p * 0.45 + w * 0.75 - 0.15) * 1.15) * 255; o[i + 1] = clamp(w8 * 0.6 + w16 * 0.45) * 255; } return o;
}
