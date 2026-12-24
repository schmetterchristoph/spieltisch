// Physik ohne Grafik: Klötze, bewegte Plattformen, Drehbalken, Pendel und die Purzel-Figuren. Läuft auch in Node (Test).
export const DT = 1 / 60, R = 0.34, TALL = 1.1, SPEED = 6, JUMP = 9.6, GRAV = 25, BOUNCE = 15.5;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Klötzchen-Gitter für Insel-Welten; Zelle (i,j,k) liegt bei x = i - N/2 .. +1, y = j .. j+1
export class Grid {
  constructor(N, H) { this.N = N; this.H = H; this.d = new Uint8Array(N * N * H); this.v = 0; }
  in(i, j, k) { return i >= 0 && k >= 0 && j >= 0 && i < this.N && k < this.N && j < this.H; }
  get(i, j, k) { return this.in(i, j, k) ? this.d[(j * this.N + k) * this.N + i] : 0; }
  set(i, j, k, t) { if (this.in(i, j, k)) { this.d[(j * this.N + k) * this.N + i] = t; this.v++; } }
  top(i, k) { for (let j = this.H - 1; j >= 0; j--) if (this.get(i, j, k)) return j + 1; return 0; }
  topAt(x, z) { return this.top(Math.floor(x + this.N / 2), Math.floor(z + this.N / 2)); }
  save() { let s = ''; for (const t of this.d) s += String.fromCharCode(48 + t); return s; }
  load(s, max) { if (typeof s !== 'string' || s.length !== this.d.length) return false; for (let i = 0; i < s.length; i++) { const t = s.charCodeAt(i) - 48; this.d[i] = t >= 0 && t <= max ? t : 0; } this.v++; return true; }
}

export class World {
  constructor(o = {}) { this.solids = []; this.spin = []; this.ham = []; this.grid = null; this.t = 0; this.killY = -4; this.autohop = false; this.bounceType = 0; Object.assign(this, o); }
  // Klotz: Mitte x,z, Oberkante y
  box(x, y, z, w, d, o = {}) { const h = o.h || 0.7, s = { x, y: y - h / 2, z, hx: w / 2, hy: h / 2, hz: d / 2, k: 'block', c: 0, gone: false, dx: 0, dy: 0, dz: 0, ...o }; if (s.mv) { s.ox = s.x; s.oy = s.y; s.oz = s.z; this.place(s); } this.solids.push(s); return s; }
  place(s) { const m = s.mv, v = m.amp * Math.sin((this.t / m.per + (m.ph || 0)) * 2 * Math.PI); s.x = s.ox + m.x * v; s.y = s.oy + m.y * v; s.z = s.oz + m.z * v; }
  update(dt) {
    this.t += dt;
    for (const s of this.solids) {
      if (s.mv) { const x = s.x, y = s.y, z = s.z; this.place(s); s.dx = s.x - x; s.dy = s.y - y; s.dz = s.z - z; }
      if (s.ct > 0 && (s.ct -= dt) <= 0) { s.gone = true; s.ct = 0; s.fall = 0.0001; this.onGone && this.onGone(s); }
      if (s.fall) s.fall += dt;
    }
    for (const b of this.spin) b.a = (b.a0 || 0) + this.t * b.w;
    for (const h of this.ham) { const a = Math.sin((this.t / h.per + (h.ph || 0)) * 2 * Math.PI) * h.amp, px = h.bx, pz = h.bz; h.a = a; const q = Math.sin(a) * h.len; h.bx = h.x + h.ax * q; h.bz = h.z + h.az * q; h.by = h.y - Math.cos(a) * h.len; h.vx = px === undefined ? 0 : (h.bx - px) / dt; h.vz = px === undefined ? 0 : (h.bz - pz) / dt; }
  }
  near(x, y, z, out) {
    out.length = 0;
    for (const s of this.solids) if (!s.gone && Math.abs(s.x - x) < s.hx + 1 && Math.abs(s.z - z) < s.hz + 1 && Math.abs(s.y - y) < s.hy + 2.4) out.push(s);
    const g = this.grid; if (g) { const h = g.N / 2, a = Math.floor(x + h), b = Math.floor(z + h), c = Math.floor(y); for (let j = c - 1; j <= c + 2; j++) for (let k = b - 1; k <= b + 1; k++) for (let i = a - 1; i <= a + 1; i++) { const t = g.get(i, j, k); if (t) out.push({ x: i - h + 0.5, y: j + 0.5, z: k - h + 0.5, hx: 0.5, hy: 0.5, hz: 0.5, k: t === this.bounceType ? 'bounce' : 'block', dx: 0, dy: 0, dz: 0, cell: 1 }); } }
    return out;
  }
  // Höchste Standfläche unter einem Punkt (für Schatten-Marke und Computer-Figuren)
  floor(x, y, z, r = 0) { let b = -1e9; for (const s of this.solids) { if (s.gone || Math.abs(s.x - x) > s.hx + r || Math.abs(s.z - z) > s.hz + r) continue; const t = s.y + s.hy; if (t <= y + 0.3 && t > b) b = t; }
    const g = this.grid; if (g) { const i = Math.floor(x + g.N / 2), k = Math.floor(z + g.N / 2); for (let j = Math.min(g.H - 1, Math.floor(y + 0.3) - 1); j >= 0; j--) if (g.get(i, j, k)) { b = Math.max(b, j + 1); break; } } return b; }
  // Strahl gegen Klötze: { t, n:[x,y,z], cell:[i,j,k] | null }
  ray(o, d, max) {
    let best = null;
    for (const s of this.solids) { if (s.gone) continue; let a = 0, b = best ? best.t : max, ax = -1; const c = [s.x, s.y, s.z], h = [s.hx, s.hy, s.hz]; let ok = true;
      for (let i = 0; i < 3 && ok; i++) { if (Math.abs(d[i]) < 1e-9) { if (Math.abs(o[i] - c[i]) > h[i]) ok = false; continue; } let p = (c[i] - h[i] - o[i]) / d[i], q = (c[i] + h[i] - o[i]) / d[i]; if (p > q) [p, q] = [q, p]; if (p > a) { a = p; ax = i; } b = Math.min(b, q); if (a > b) ok = false; }
      if (ok && ax >= 0) { const n = [0, 0, 0]; n[ax] = -Math.sign(d[ax]); best = { t: a, n, cell: null }; } }
    const g = this.grid; if (g) { const e = g.N / 2, p = [o[0] + e, o[1], o[2] + e], c = p.map(Math.floor), st = d.map(Math.sign), td = d.map(v => (v ? Math.abs(1 / v) : 1e9)), tm = p.map((v, i) => (d[i] > 0 ? c[i] + 1 - v : v - c[i]) * td[i]); let t = 0, ax = -1; const lim = best ? best.t : max;
      while (t < lim) { if (ax >= 0 && g.get(c[0], c[1], c[2])) { const n = [0, 0, 0]; n[ax] = -st[ax]; best = { t, n, cell: c.slice() }; break; } ax = tm[0] < tm[1] ? (tm[0] < tm[2] ? 0 : 2) : tm[1] < tm[2] ? 1 : 2; t = tm[ax]; tm[ax] += td[ax]; c[ax] += st[ax]; } }
    return best;
  }
}

export class Char {
  constructor(o = {}) { Object.assign(this, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, face: 0, ground: null, touch: null, coy: 0, buf: 0, tum: 0, inv: 0, dead: 0, out: false, falls: 0, wi: 0, spawn: { x: 0, y: 0, z: 0, face: 0 }, ev: [], tmp: [], ix: 0, iz: 0, land: 0, light: 0 }, o); }
  respawn() { const s = this.spawn; this.x = s.x; this.y = s.y + 0.05; this.z = s.z; this.vx = this.vy = this.vz = 0; this.face = s.face; this.tum = 0; this.dead = 0; this.inv = 1; this.ground = null; }
  knock(vx, vy, vz, t = 0.9) { this.vx = vx; this.vy = vy; this.vz = vz; this.tum = t; this.inv = t + 0.7; this.ground = null; this.coy = 0; this.ev.push('knock'); }
  step(w, dt) {
    if (this.out) return; if (this.dead > 0) { this.dead -= dt; if (this.dead <= 0) this.respawn(); return; }
    this.inv = Math.max(0, this.inv - dt); this.buf = Math.max(0, this.buf - dt); this.coy = Math.max(0, this.coy - dt); this.light = Math.max(0, this.light - dt);
    if (this.ground && this.ground.mv && !this.ground.gone) { this.x += this.ground.dx; this.y += this.ground.dy; this.z += this.ground.dz; }
    if (this.tum > 0) this.tum -= dt; const free = this.tum <= 0, ix = free ? this.ix : 0, iz = free ? this.iz : 0, il = Math.hypot(ix, iz);
    const ice = this.ground && this.ground.k === 'ice', acc = (this.ground ? (ice ? 7 : free ? 55 : 12) : free ? 30 : 2) * dt, tx = ix * SPEED, tz = iz * SPEED, ex = tx - this.vx, ez = tz - this.vz, e = Math.hypot(ex, ez);
    if (e > acc) { this.vx += (ex / e) * acc; this.vz += (ez / e) * acc; } else { this.vx = tx; this.vz = tz; }
    if (il > 0.15) { let d = Math.atan2(ix, iz) - this.face; d = Math.atan2(Math.sin(d), Math.cos(d)); this.face += d * Math.min(1, dt * 14); }
    if (this.buf > 0 && this.coy > 0 && free) { this.vy = JUMP; this.buf = this.coy = 0; this.ground = null; this.ev.push('jump'); }
    this.vy = Math.max(-22, this.vy - GRAV * dt);
    const L = w.near(this.x, this.y, this.z, this.tmp), was = this.ground, py = this.y; let wall = null;
    const hit = s => Math.abs(this.x - s.x) < s.hx + R && Math.abs(this.z - s.z) < s.hz + R && this.y < s.y + s.hy - 0.001 && this.y + TALL > s.y - s.hy;
    // Bewegte Klötze schieben die Figur
    for (const s of L) if (s.mv && s !== was && hit(s)) { const px = s.hx + R - Math.abs(this.x - s.x), pz = s.hz + R - Math.abs(this.z - s.z), pt = s.y + s.hy - this.y; if (pt < 0.35) this.y = s.y + s.hy; else if (px < pz) this.x += px * Math.sign(this.x - s.x || 1); else this.z += pz * Math.sign(this.z - s.z || 1); }
    for (const ax of ['x', 'z']) {
      const v = ax === 'x' ? 'vx' : 'vz', h = ax === 'x' ? 'hx' : 'hz'; this[ax] += this[v] * dt;
      for (const s of L) if (hit(s)) { const up = s.y + s.hy - this.y; if (up <= 0.42 && was && this.vy <= 0) { const y = this.y; this.y = s.y + s.hy; if (!L.some(q => q !== s && hit(q))) continue; this.y = y; } const sg = Math.sign(this[ax] - s[ax]) || 1; this[ax] = s[ax] + sg * (s[h] + R + 0.0005); if (this[v] * sg < 0) { wall = s; this[v] = 0; } }
    }
    this.y += this.vy * dt; this.ground = null;
    for (const s of L) if (hit(s)) { const top = s.y + s.hy; if (this.vy <= 0 && py >= top - 0.45) { this.y = top; const imp = -this.vy; this.vy = 0; this.ground = s; if (!was && imp > 12.5) this.light = 1.1; if (!was && imp > 4) { this.land = Math.min(1, imp / 16); this.ev.push('land'); } } else if (this.vy > 0) { this.y = s.y - s.hy - TALL - 0.001; this.vy = 0; } }
    const g = this.ground;
    if (g) { this.coy = 0.12; this.touch = g;
      if (g.k === 'bounce') { this.vy = g.pow || BOUNCE; this.ground = null; this.coy = 0; this.ev.push('bounce'); }
      else if (g.k === 'lava') { this.die('burn'); return; }
      else if (g.k === 'crumble' && !g.ct && this.light <= 0) g.ct = g.wait || 0.5;
      if (w.autohop && wall && il > 0.3 && free && wall.y + wall.hy - this.y <= 1.05) this.buf = 0.1; }
    if (this.inv <= 0) {
      for (const b of w.spin) { const dx = this.x - b.x, dz = this.z - b.z, d = Math.hypot(dx, dz); if (d > b.len + R || this.y > b.y + b.r - 0.06 || this.y + TALL < b.y - b.r) continue;
        for (let i = 0; i < b.arms; i++) { const a = b.a + (i * 2 * Math.PI) / b.arms, ux = Math.cos(a), uz = Math.sin(a), al = clamp(dx * ux + dz * uz, 0, b.len), qx = dx - ux * al, qz = dz - uz * al; if (Math.hypot(qx, qz) < b.r + R * 0.8) { const s = Math.sign(b.w); this.knock(-uz * s * 5 + ux * 3, 5.5, ux * s * 5 + uz * 3); break; } } }
      for (const h of w.ham) { if (h.bx === undefined) continue; const dx = this.x - h.bx, dy = this.y + 0.55 - h.by, dz = this.z - h.bz; if (Math.hypot(dx, dy, dz) < h.r + 0.42) { const l = Math.hypot(dx, dz) || 1, s = Math.sign(h.vx * h.ax + h.vz * h.az) || 1; this.knock(h.ax * s * 7 + (dx / l) * 2, 5, h.az * s * 7 + (dz / l) * 2); break; } }
    }
    if (this.y < w.killY) this.die('splash');
  }
  die(e) { this.falls++; this.ev.push(e); this.dead = 0.75; this.vx = this.vz = 0; this.ground = null; if (this.elim) { this.out = true; this.dead = 0; } }
}
// Figuren schubsen sich weich auseinander
export function crowd(cs) { for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) { const a = cs[i], b = cs[j]; if (a.out || b.out || a.dead > 0 || b.dead > 0) continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz); if (d < R * 2 && d > 0.001 && Math.abs(a.y - b.y) < 0.9) { const p = ((R * 2 - d) / 2) * 0.25; a.x -= (dx / d) * p; a.z -= (dz / d) * p; b.x += (dx / d) * p; b.z += (dz / d) * p; } } }
