// Kugel im Kessel: echte Bewegung mit Schwerkraft, Reibung, Rauten und Stegen. Längen: Laufbahn-Radius = 1.
export const N = 37, STEP = (2 * Math.PI) / N, RB = 0.028, G = 24;
export const P = { track: 1, lip: 0.92, zTrack: 0.235, zLip: 0.215, ring: 0.7, zCone: 0.1, zRing: 0.095, pock: 0.585, zPock: 0.06, inner: 0.44, zFloor: 0.02, zFret: 0.056, defR: 0.81 };
const FT = 0.004;
const mix = (a, b, k) => a + (b - a) * k;
export function surface(r) {
  if (r >= P.lip) return mix(P.zLip, P.zTrack, (r - P.lip) / (P.track - P.lip));
  if (r >= P.ring) return mix(P.zCone, P.zLip, (r - P.ring) / (P.lip - P.ring));
  if (r >= P.pock) return mix(P.zPock, P.zRing, (r - P.pock) / (P.ring - P.pock));
  if (r >= P.inner) return P.zFloor;
  return P.zPock + (P.inner - r) * 0.3;
}
// Höhe der Kugelmitte über dem Boden, an den Taschenkanten abgerundet
function height(r) {
  if (r < P.pock && r > P.inner) {
    let z = P.zFloor + RB;
    for (const [d, e] of [[P.pock - r, P.zPock], [r - P.inner, P.zPock]]) if (d < RB) z = Math.max(z, e + Math.sqrt(RB * RB - d * d));
    return z;
  }
  return surface(r) + RB;
}
export const DEFL = Array.from({ length: 8 }, (_, i) => ({ a: ((i + 0.5) * Math.PI) / 4, flat: i % 2 }));
const wrap = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI));
export class Wheel {
  constructor(rand = Math.random) {
    this.rand = rand; this.a = rand() * 6.283; this.w = 0.25; this.on = false; this.rest = null; this.hit = () => {};
    this.p = { x: 0, y: 0, z: 0 }; this.v = { x: 0, y: 0, z: 0 };
  }
  launch() {
    const r = this.rand, a = r() * 2 * Math.PI, s = 12.5 + r() * 3.5, R = 1 - RB;
    this.w = -(1.5 + r() * 0.8); this.on = true; this.rest = null; this.t = 0; this.still = 0; this.phase = 'track';
    this.p = { x: R * Math.cos(a), y: R * Math.sin(a), z: height(R) }; this.v = { x: -s * Math.sin(a), y: s * Math.cos(a), z: 0 };
  }
  update(dt) {
    if (!this.on) {
      this.w += ((this.w < 0 ? -0.25 : 0.25) - this.w) * Math.min(1, dt * 0.5); this.a += this.w * dt;
      if (this.rest) this.place(dt); return;
    }
    const n = Math.max(1, Math.ceil(dt * 1200)), h = dt / n;
    for (let i = 0; i < n && this.on; i++) this.step(h);
  }
  place(dt) {
    const q = this.rest, k = Math.min(1, dt * 5); q.r += (P.inner + RB * 1.4 - q.r) * k; q.a += (q.c - q.a) * k; q.z += (P.zFloor + RB - q.z) * k;
    const a = q.a + this.a; this.p = { x: q.r * Math.cos(a), y: q.r * Math.sin(a), z: q.z };
  }
  step(h) {
    const p = this.p, v = this.v, rnd = this.rand; this.t += h; this.w *= 1 - 0.03 * h; this.a += this.w * h;
    v.z -= G * h; p.x += v.x * h; p.y += v.y * h; p.z += v.z * h;
    let r = Math.hypot(p.x, p.y) || 1e-6, ux = p.x / r, uy = p.y / r;
    if (r > 1 - RB) { const vr = v.x * ux + v.y * uy; if (vr > 0) { v.x -= vr * 1.25 * ux; v.y -= vr * 1.25 * uy; } r = 1 - RB; p.x = ux * r; p.y = uy * r; }
    const rot = r < P.ring, w = rot ? this.w : 0, sx = -w * p.y, sy = w * p.x;
    const H = height(r);
    if (p.z <= H) {
      let s = (height(r + 0.002) - height(r - 0.002)) / 0.004; s = Math.max(-5, Math.min(5, s));
      const l = Math.hypot(s, 1), nx = (-s * ux) / l, ny = (-s * uy) / l, nz = 1 / l; p.z = H;
      let rx = v.x - sx, ry = v.y - sy, rz = v.z; const vn = rx * nx + ry * ny + rz * nz;
      if (vn < 0) {
        const b = -vn > 0.35 ? 0.42 : 0; if (b) this.hit('floor', -vn, rot);
        rx -= (1 + b) * vn * nx; ry -= (1 + b) * vn * ny; rz -= (1 + b) * vn * nz; if (b) { rx *= 0.93; ry *= 0.93; }
      }
      const f = Math.exp(-(rot ? (r < P.pock ? 4 : 1.6) : 0.2 + 0.006 * Math.hypot(rx, ry)) * h);
      v.x = rx * f + sx; v.y = ry * f + sy; v.z = rz;
    }
    if (this.phase === 'track' && r < P.lip - 0.03) { this.phase = 'fall'; this.hit('drop', 1); }
    if (r < P.lip && r > P.ring) for (const d of DEFL) {
      const dx = p.x - P.defR * Math.cos(d.a), dy = p.y - P.defR * Math.sin(d.a), dz = p.z - surface(P.defR) - 0.008, q = Math.hypot(dx, dy, dz), R = RB + 0.034;
      if (q < R) {
        const nx = dx / q, ny = dy / q, nz = dz / q, vn = v.x * nx + v.y * ny + v.z * nz;
        p.x += nx * (R - q); p.y += ny * (R - q); p.z += nz * (R - q);
        if (vn < 0) { this.hit('diamond', -vn); const e = 1.35 + rnd() * 0.3; v.x -= e * vn * nx; v.y -= e * vn * ny; v.z -= e * vn * nz; }
      }
    }
    if (r < P.pock + RB && r > P.inner - RB) {
      const rel = Math.atan2(p.y, p.x) - this.a, k = Math.round(rel / STEP), da = wrap(rel - k * STEP), s = r * da, dz = Math.max(0, p.z - P.zFret), q = Math.hypot(s, dz), R = RB + FT;
      if (q < R && q > 1e-7) {
        const t = s / q, nz = dz / q, tx = -p.y / r, ty = p.x / r, push = R - q; p.x += tx * t * push; p.y += ty * t * push; p.z += nz * push;
        const vt = v.x * tx + v.y * ty - this.w * r, vn = vt * t + v.z * nz;
        if (vn < 0) { if (vn < -0.12) this.hit('fret', -vn); const e = 1.3 + rnd() * 0.25; v.x -= e * vn * t * tx; v.y -= e * vn * t * ty; v.z -= e * vn * nz; }
      }
      const slow = Math.hypot(v.x + this.w * p.y, v.y - this.w * p.x, v.z) < 0.25 && p.z < P.zFret + RB * 0.4 && r < P.pock && r > P.inner;
      this.still = slow ? this.still + h : 0;
      if (this.still > 0.3) this.settle(rel, r);
    }
    if (this.t > 30 && this.on) this.settle(Math.atan2(p.y, p.x) - this.a, r);
  }
  settle(rel, r) {
    const j = Math.floor(rel / STEP), k = (((-j - 1) % N) + N) % N; // im Uhrzeigersinn gezählt
    this.on = false; this.index = k; this.rest = { a: rel, c: (j + 0.5) * STEP, r, z: this.p.z }; this.hit('rest', 1);
  }
}
