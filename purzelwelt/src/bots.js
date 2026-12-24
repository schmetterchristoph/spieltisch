// Computer-Purzel. Sie benutzen dieselbe Steuerung wie die Kinder (Richtung und Sprung).
import { SPEED } from './physics.js';
const go = (c, x, z, k = 1) => { const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz) || 1, m = Math.min(1, d * 1.6) * k; c.ix = (dx / d) * m; c.iz = (dz / d) * m; return d; }, stop = c => { c.ix = c.iz = 0; };
export function courseBot(c, w, dt, skill = 1) {
  const b = (c.bot ||= { i: 1, wait: 0, look: 0 }); if (c.dead > 0 || c.tum > 0) { b.i = c.wi + 1; return; } b.i = c.wi + 1; const n = w.way[b.i]; if (!n) return stop(c);
  const s = n.s, on = c.ground && c.ground.wi !== undefined ? c.ground : null; if (b.wait > 0 && c.ground) { b.wait -= dt; return stop(c); }
  // Drehbalken: rechtzeitig hüpfen
  for (const q of w.spin) { const dx = c.x - q.x, dz = c.z - q.z, d = Math.hypot(dx, dz); if (d < q.len + 0.4 && c.ground) for (let i = 0; i < q.arms; i++) { let a = Math.atan2(dz, dx) - (q.a + (i * 2 * Math.PI) / q.arms); a = Math.atan2(Math.sin(a), Math.cos(a)) * Math.sign(q.w); if (a > 0 && a / Math.abs(q.w) < 0.3 / skill + 0.45 / Math.max(1, d * Math.abs(q.w))) c.buf = 0.1; } }
  let tx = s.x, tz = s.z; const f = n.d;
  // Vor Pendeln warten, bis die Kugel vorbei ist
  for (const h of w.ham) { const dx = h.x - c.x, dz = h.z - c.z, al = f % 2 ? dx * Math.sign(s.x - c.x) : dz * Math.sign(s.z - c.z), sd = f % 2 ? dz : dx; if (al > 0.9 && al < 1.9 && Math.abs(sd) < 3 && c.ground && Math.abs(h.y - c.y) < 8) { const p = Math.sin(((w.t + 0.28) / h.per + (h.ph || 0)) * 2 * Math.PI) * h.amp; if (Math.abs(Math.sin(p) * h.len) < 1.9) return stop(c); } }
  if (on && on.mv) { tx = s.x; tz = s.z; }
  go(c, tx, tz, skill); const m = Math.hypot(c.ix, c.iz) || 1, ux = c.ix / m, uz = c.iz / m;
  if (!c.ground) return; const nx = Math.max(s.x - s.hx, Math.min(s.x + s.hx, c.x)), nz = Math.max(s.z - s.hz, Math.min(s.z + s.hz, c.z)), dist = Math.hypot(nx - c.x, nz - c.z), up = s.y + s.hy - c.y;
  const edge = w.floor(c.x + ux * 0.5, c.y, c.z + uz * 0.5) < c.y - 0.5 || (up > 0.42 && dist < 1.3);
  if (edge && dist > 0.05) { if (dist < 3.4 && up < 1.45 && (!s.mv || dist < 2.9)) { c.buf = 0.1; if (skill < 1 && Math.random() < 0.6) b.wait = 0.3 + Math.random() * 1.3; } else stop(c); }
}
export function starBot(c, w, stars, dt, skill = 0.8) {
  const b = (c.bot ||= { t: 0, s: null, px: 0, pz: 0 }); b.t -= dt;
  if (!b.s || b.s.got || b.t <= 0) { let q = null, m = 1e9; for (const s of stars) if (!s.got) { const d = Math.hypot(s.x - c.x, s.z - c.z) + Math.max(0, s.y - c.y) * 3 + Math.random() * 7; if (d < m) { m = d; q = s; } } b.s = q; b.t = 5 + Math.random() * 2; if (skill < 1) b.rest = 0.5 + Math.random() * 1.2; } if (!b.s) return stop(c); if (b.rest > 0) { b.rest -= dt; return stop(c); }
  go(c, b.s.x, b.s.z, skill); if (c.ground && Math.hypot(c.x - b.px, c.z - b.pz) < SPEED * dt * 0.15 && Math.random() < 0.05) c.buf = 0.1; if (c.ground && b.s.y - c.y > 1.2 && Math.hypot(b.s.x - c.x, b.s.z - c.z) < 1.2) c.buf = 0.1; b.px = c.x; b.pz = c.z;
}
export function crumbleBot(c, w, dt, skill = 0.8) {
  const b = (c.bot ||= { t: 0, s: null }); b.t -= dt; const l = c.ground;
  if (!b.s || b.s.gone || b.s.ct || b.t <= 0) { let q = null, m = 1e9; for (const s of w.solids) { if (s.gone || s.ct || Math.abs(s.y + s.hy - c.y) > 0.8) continue; const d = Math.hypot(s.x - c.x, s.z - c.z); if (d < 0.9 || d > 5) continue; let free = 0; for (const o of w.solids) if (o.l === s.l && !o.gone && !o.ct && Math.abs(o.i - s.i) < 2 && Math.abs(o.j - s.j) < 2) free++; const v = d * 1.2 - free * 0.5 + Math.random() * 3; if (v < m) { m = v; q = s; } } b.s = q; b.t = 0.5 + Math.random() * 0.5; }
  if (!b.s) return stop(c); go(c, b.s.x, b.s.z, skill); const m = Math.hypot(c.ix, c.iz) || 1; if (l && w.floor(c.x + (c.ix / m) * 0.7, c.y, c.z + (c.iz / m) * 0.7) < c.y - 0.5) c.buf = 0.1;
}
export function colorBot(c, w, want, left, dt, skill = 0.8) {
  const b = (c.bot ||= { t: 0, s: null, w: -1 }); if (want < 0) { b.w = -1; b.t -= dt; if (b.t <= 0) { b.s = w.tiles[Math.floor(Math.random() * w.tiles.length)]; b.t = 1 + Math.random(); } return b.s && !b.s.gone ? go(c, b.s.x, b.s.z, 0.5) : stop(c); }
  if (b.w !== want) { b.w = want; b.t = 0.35 + Math.random() * 0.8; b.s = null; } b.t -= dt; if (b.t > 0) return;
  if (!b.s) { let m = 1e9; for (const s of w.tiles) if (s.c === want) { const d = Math.hypot(s.x - c.x, s.z - c.z) + Math.random() * 2; if (d < m) { m = d; b.s = s; } } if (!b.s) return stop(c); b.ox = Math.random() - 0.5; b.oz = Math.random() - 0.5; } go(c, b.s.x + b.ox, b.s.z + b.oz, skill);
}
