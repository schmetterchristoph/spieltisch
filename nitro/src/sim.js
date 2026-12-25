// Fahrphysik, Gegner und Regeln für Rundkurs und Drag Race. Ohne Grafik, feste Zeitschritte.
import { DRAG_LEN } from './track.js';
export const DT = 1 / 120;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), expk = (k, dt) => 1 - Math.exp(-k * dt);
export const PARTS = [{ id: 'motor', n: 'Motor', d: 'mehr Höchsttempo' }, { id: 'turbo', n: 'Turbo', d: 'mehr Beschleunigung' }, { id: 'nitro', n: 'NOS', d: 'größerer Tank, mehr Schub' }, { id: 'gear', n: 'Getriebe', d: 'schneller schalten' }, { id: 'tyre', n: 'Reifen', d: 'mehr Haftung' }], PRICE = [400, 900, 1800, 3500], MAXL = 4;
// Werte eines Autos samt Ausbaustufen
export function stats(car, up) { const s = car.stat, u = i => (up && up[i]) || 0; return { v: s.v * (1 + 0.045 * u(0)), a: s.a * (1 + 0.075 * u(1) + 0.02 * u(0)), g: s.g * (1 + 0.05 * u(4)), nos: 1 + 0.25 * u(2), nosP: 1 + 0.12 * u(2), shift: 0.26 - 0.045 * u(3), tyre: u(4), gear: u(3) }; }
export const GEARS = [0.2, 0.33, 0.47, 0.63, 0.81, 1.02];

// ---------- Rundkurs ----------
export class Race {
  // cars: [{stat, human, name}], opt: {laps, level 0..2, assist}
  constructor(tr, cars, opt, emit = () => {}) {
    this.tr = tr; this.opt = opt; this.emit = emit; this.t = 0; this.go = false; this.over = 0; this.total = tr.len * opt.laps;
    this.c = cars.map((q, i) => { const row = Math.floor(i / 2), s = -9 - row * 9 - (i % 2) * 3, p = tr.at(s, i % 2 ? 3 : -3); return { i, st: q.stat, human: q.human, x: p.x, z: p.z, h: p.h, vx: 0, vz: 0, v: 0, vr: 0, steer: 0, nos: 0.35, nosOn: 0, drift: 0, slip: 0, seg: tr.ix(Math.round(s / tr.ds)), prog: s, lat: i % 2 ? 3 : -3, lap: 0, best: 0, lt: 0, fin: 0, place: i + 1, brake: false, gear: 0, rpm: 0.2, hit: 0, wrong: 0, stuck: 0, line: (i * 37) % 7 - 3, lineT: 0, skill: 1, top: 0, dt: 0, inp: { st: 0, gas: 1, brake: 0, nos: 0 } }; });
    const lv = opt.level; let k = 0; for (const c of this.c) if (!c.human) { c.skill = [0.8, 0.9, 0.985][lv] - (k++) * [0.025, 0.018, 0.012][lv]; }
    this.pick = []; if (tr.closed) for (let s = 70, n = 0; s < tr.len - 40; s += 130, n++) { const q = tr.at(s, [-4, 0, 4, 0][n % 4]); this.pick.push({ x: q.x, z: q.z, t: 0 }); }
  }
  bot(c) {
    const tr = this.tr, v = c.v, I = c.inp, opt = this.opt; c.lineT -= DT * 4; if (c.lineT < 0) { c.lineT = 6 + ((c.i * 13 + this.t * 7) % 9); c.line = Math.sin(this.t * 1.7 + c.i * 2.4) * 3.4; }
    // Kurven innen anfahren, Vorausfahrenden ausweichen
    const kA = tr.curv(c.prog + 14 + v * 0.55); let L = clamp(c.line * 0.7 + clamp(kA * 170, -4.4, 4.4), -tr.hw + 2, tr.hw - 2); for (const o of this.c) if (o !== c) { const d = this.gap(o, c); if (d > 0 && d < 9 + Math.max(0, v - o.v) * 0.9 && Math.abs(o.lat - c.lat) < 2.4) L = o.lat + (o.lat > 0 ? -3.4 : 3.4); }
    const q = tr.at(c.prog + 7 + v * 0.38, L), a = wrap(Math.atan2(q.x - c.x, q.z - c.z) - c.h); I.st = clamp(-a * 3.2, -1, 1);
    let lim = 999; for (let d = 4; d < 110; d += 7) { const k = Math.abs(tr.curv(c.prog + d)), vc = Math.sqrt((c.st.g * 1.05 * c.skill) / Math.max(k, 1e-4)); lim = Math.min(lim, Math.sqrt(vc * vc + 2 * 20 * d * 0.8)); }
    const H = this.c.filter(o => o.human && !o.fin); let rb = 1; if (H.length) { const d = c.prog - Math.max(...H.map(o => o.prog)); rb = clamp(1 - d * 0.0011, [0.86, 0.9, 0.95][opt.level], [1.03, 1.06, 1.08][opt.level]); } const top = c.st.v * c.skill * rb; I.gas = v < Math.min(lim, top) ? 1 : 0; I.brake = v > lim * 1.06 ? 1 : 0; I.nos = c.nos > 0.45 && lim > 200 && Math.abs(kA) < 0.004 && opt.level > 0 ? 1 : c.nosOn > 0 && c.nos > 0.05 ? 1 : 0;
  }
  gap(a, b) { return a.prog - b.prog; }
  step() {
    const tr = this.tr, dt = DT; if (this.go) this.t += dt;
    for (const c of this.c) {
      if (!c.human || c.fin) this.bot(c); const I = c.inp, S = c.st, f = [Math.sin(c.h), Math.cos(c.h)], r = [-f[1], f[0]]; let vf = c.vx * f[0] + c.vz * f[1], vr = c.vx * r[0] + c.vz * r[1];
      if (!this.go) { c.rpm += ((I.gas ? 0.72 + 0.2 * Math.sin(performance_t(this, c)) : 0.2) - c.rpm) * expk(6, dt); c.steer += (I.st - c.steer) * expk(9, dt); continue; }
      c.steer += (I.st - c.steer) * expk(c.human ? 11 : 9, dt); const sp = Math.max(vf, 0);
      // Lenken: im Stand sanft, bei Tempo durch Haftung begrenzt
      const wantDrift = I.brake && Math.abs(c.steer) > 0.35 && sp > 14; if (wantDrift) c.drift = Math.min(1, c.drift + dt * 5); else c.drift = Math.max(0, c.drift - dt * (Math.abs(c.steer) > 0.3 && !I.brake ? 1.1 : 2.6));
      const ay = S.g * (1 + 0.35 * c.drift), w = c.steer * Math.min(sp / 5.5, ay / Math.max(sp, 7), 2.3) * (1 + 0.28 * c.drift);
      let dh = -w * dt; if (c.human && this.opt.assist && sp > 5) { const t = tr.at(c.prog, 0), e = wrap(t.h - c.h), k = (1 - Math.min(1, Math.abs(c.steer) * 1.6)) * 0.8; dh += clamp(e, -0.5, 0.5) * k * dt; const n = tr.hw - 1.6 - Math.abs(c.lat); if (n < 1.6 && Math.sign(c.lat) * -Math.sin(wrap(c.h - t.h)) > -0.02) dh += Math.sign(c.lat) * (1.6 - n) * 0.2 * dt * Math.min(1, sp / 20); } c.h = wrap(c.h + dh);
      // Seitliche Haftung: beim Driften rutscht das Heck
      vr *= Math.exp(-dt * (9.5 - 6.6 * c.drift)); let nos = I.nos && c.nos > 0.01 && !c.fin; if (nos) { if (!c.nosOn) this.emit('nos', c); c.nosOn = Math.min(1, c.nosOn + dt * 6); c.nos = Math.max(0, c.nos - (dt * 0.36) / S.nos); } else { c.nosOn = Math.max(0, c.nosOn - dt * 3); c.nos = Math.min(1, c.nos + dt * 0.022); }
      const vm = S.v * (1 + 0.2 * c.nosOn * S.nosP), x = vf / vm; let a = 0; if (I.gas) a = x < 1 ? S.a * (1.25 - 0.25 * x) * (1 - x * x * x) : -5 * (x - 1) * 10; else a = -2.6 - vf * 0.05; if (nos) a += 9.5 * S.nosP; if (I.brake) a -= wantDrift || c.drift > 0.3 ? 7 : 26; if (c.slip > 0.3) a += 2.6 * c.slip; a -= Math.abs(c.steer) * sp * 0.022; vf = Math.max(I.brake && vf < 0.5 ? 0 : -3, vf + a * dt); if (vf < 0 && I.gas) vf += 6 * dt; if (c.drift > 0.5 && sp > 15 && !nos) c.nos = Math.min(1, c.nos + dt * 0.13);
      const f2 = [Math.sin(c.h), Math.cos(c.h)], r2 = [-f2[1], f2[0]]; const keep = clamp(1 - 0.0 * dt, 0, 1); const ox = c.vx, oz = c.vz; c.vx = f2[0] * vf + r2[0] * vr; c.vz = f2[1] * vf + r2[1] * vr; if (c.drift > 0.02) { const m = 0.55 * c.drift; const nx = ox + f[0] * a * dt, nz = oz + f[1] * a * dt, l = Math.hypot(nx, nz) || 1, cur = Math.hypot(c.vx, c.vz); let bx = c.vx * (1 - m) + (nx / l) * cur * m, bz = c.vz * (1 - m) + (nz / l) * cur * m; const bl = Math.hypot(bx, bz) || 1; const lim = Math.exp(-dt * 3.4); bx = c.vx + (bx - c.vx) * lim; bz = c.vz + (bz - c.vz) * lim; const q = cur / (Math.hypot(bx, bz) || 1); c.vx = bx * q * keep; c.vz = bz * q; void bl; }
      c.x += c.vx * dt; c.z += c.vz * dt; c.v = Math.hypot(c.vx, c.vz); c.vr = c.vx * r2[0] + c.vz * r2[1]; c.brake = !!I.brake; c.top = Math.max(c.top, c.v);
      // Ort auf der Strecke, Runde
      const o = tr.locate(c.x, c.z, c.seg), old = c.seg; c.seg = o.i; c.lat = o.lat; let ds = o.i - old; if (ds > tr.n / 2) ds -= tr.n; if (ds < -tr.n / 2) ds += tr.n; c.base = (c.base ?? Math.round(c.prog / tr.ds)) + ds; c.prog = c.base * tr.ds + (o.s - o.i * tr.ds); c.lt += dt;
      const lap = Math.floor(c.prog / tr.len); if (lap > c.lap) { if (lap > 0) { if (!c.best || c.lt < c.best) c.best = c.lt; this.emit('lap', c, c.lt); } c.lap = lap; c.lt = 0; if (lap >= this.opt.laps && !c.fin) { c.fin = this.t; this.emit('finish', c); } } else if (c.prog > 0 && c.lap === 0 && c.lt > this.t) c.lt = this.t;
      // Leitplanke: gleitet ab statt hängen zu bleiben
      const lim = tr.hw - 0.35; if (Math.abs(c.lat) > lim) { const k = Math.sign(c.lat), nx = -o.tz * k, nz = o.tx * k, d = Math.abs(c.lat) - lim, vn = c.vx * nx + c.vz * nz; c.x -= nx * d; c.z -= nz * d; c.lat = k * lim; if (vn > 0) { c.vx -= nx * vn * 1.25; c.vz -= nz * vn * 1.25; const loss = Math.exp(-vn * 0.05) * (1 - 0.8 * dt); c.vx *= loss; c.vz *= loss; if (vn > 2.5) this.emit('wall', c, vn, k); else if (c.v > 10) this.emit('scrape', c, vn, k); const th = Math.atan2(o.tx, o.tz), e = wrap(th - c.h); if (Math.abs(e) < 1.5) c.h = wrap(c.h + e * Math.min(1, 0.12 + dt * 9)); } }
      // Falsch herum oder festgefahren: zurück auf die Strecke
      const bad = Math.abs(wrap(Math.atan2(o.tx, o.tz) - c.h)) > 1.9 || (c.v < 2 && I.gas && this.t > 4); c.wrong = bad ? c.wrong + dt : 0; if (c.wrong > 1.6) { const p = tr.at(c.prog, clamp(c.lat, -3, 3)); Object.assign(c, { x: p.x, z: p.z, h: p.h, vx: p.tx * 12, vz: p.tz * 12, drift: 0, wrong: 0 }); this.emit('reset', c); }
      let gv = c.v / (S.v * 1.05), g = 0; while (g < 5 && gv > GEARS[g] * 0.96) g++; if (g !== c.gear) { if (g > c.gear) this.emit('gear', c); c.gear = g; } const lo = g ? GEARS[g - 1] * 0.72 : 0; c.rpm += (clamp(0.35 + 0.62 * ((gv - lo) / (GEARS[g] - lo)), 0.2, 1) * (I.gas ? 1 : 0.8) - c.rpm) * expk(14, dt);
      for (const p of this.pick) if (p.t <= 0 && Math.hypot(p.x - c.x, p.z - c.z) < 2.3) { p.t = 6; c.nos = Math.min(1, c.nos + 0.34); this.emit('pick', c); }
    }
    if (!this.go) return; for (const p of this.pick) if (p.t > 0) p.t -= dt;
    // Autos untereinander: zwei Kreise je Auto
    const C = this.c; for (let i = 0; i < C.length; i++) { const a = C[i]; let sl = 0; for (const o of C) if (o !== a) { const d = this.gap(o, a); if (d > 4 && d < 26 && Math.abs(o.lat - a.lat) < 1.6 && a.v > 25) sl = 1; } if (sl && a.slip < 0.3 && a.slip + dt * 1.2 >= 0.3) this.emit('slip', a); a.slip = clamp(a.slip + (sl ? dt * 1.2 : -dt * 1.5), 0, 1);
      for (let j = i + 1; j < C.length; j++) { const b = C[j]; if ((a.x - b.x) ** 2 + (a.z - b.z) ** 2 > 36) continue; for (const p of [1.15, -1.15]) for (const q of [1.15, -1.15]) { const ax = a.x + Math.sin(a.h) * p, az = a.z + Math.cos(a.h) * p, bx = b.x + Math.sin(b.h) * q, bz = b.z + Math.cos(b.h) * q, dx = bx - ax, dz = bz - az, d = Math.hypot(dx, dz) || 0.01; if (d < 1.95) { const nx = dx / d, nz = dz / d, o = (1.95 - d) / 2; a.x -= nx * o; a.z -= nz * o; b.x += nx * o; b.z += nz * o; const rv = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz; if (rv > 0) { const J = rv * 0.6; a.vx -= nx * J; a.vz -= nz * J; b.vx += nx * J; b.vz += nz * J; if (rv > 1.5) this.emit('bump', a, rv, b, (ax + bx) / 2, (az + bz) / 2); } } } } }
    const R = [...C].sort((a, b) => (a.fin && b.fin ? a.fin - b.fin : a.fin ? -1 : b.fin ? 1 : b.prog - a.prog)); R.forEach((c, i) => (c.place = i + 1)); const H = C.filter(c => c.human); if (H.every(c => c.fin)) this.over += dt; this.rank = R;
  }
}
function performance_t(r, c) { r.idle = (r.idle || 0) + DT; return r.idle * 9 + c.i * 2; }

// ---------- Drag Race: warmfahren, Ampel, schalten, NOS ----------
export const HEAT = [0.62, 0.86], REV = [0.58, 0.8], SHIFT = [0.86, 0.965];
export class Drag {
  // cars: [{stat, human, skill}], links zuerst; opt: {auto, level}
  constructor(cars, opt, emit = () => {}) {
    this.opt = opt; this.emit = emit; this.ph = 'burn'; this.t = 0; this.tree = 0; this.clock = 0; this.over = 0; this.go = 0; this.wait = 1 + Math.random() * 0.9;
    this.c = cars.map((q, i) => ({ i, st: q.stat, human: q.human, name: q.name, lane: i ? 1 : -1, s: -16, v: 0, a: 0, rpm: 0.2, gear: 0, gasOn: 0, heat: 0.15, tyre: 0, out: 0, foul: 0, react: 0, lock: 0, shiftT: 0, boost: 0, spinT: 0, nos: 1, nosOn: 0, nosN: Math.min(3, 1 + Math.floor((q.stat.nos - 1) / 0.5 + 0.01)), et: 0, trap: 0, perf: 0, msg: '', limT: 0, wheel: 0, smoke: 0, ai: q.human ? null : { r: [0.55, 0.36, 0.2][opt.level] + Math.random() * 0.16, q: [0.55, 0.78, 0.94][opt.level], at: 0, n: 0 }, inp: { gas: 0 } }));
  }
  tap(c, what) { // Tastendruck: 'go' = Kuppeln/Schalten, 'nos'
    if (what === 'nos') { if (c.out && !c.et && c.nosN > 0 && c.nosOn <= 0) { c.nosN--; c.nosOn = 1.7; if (c.gear === 0) { c.spinT = 0.7; this.say(c, 'Zu früh! Reifen drehen durch', 0); } else this.say(c, 'NOS!', 2); this.emit('nos', c); } return; }
    if (this.ph === 'burn') return; if (!c.out) { if (this.ph !== 'tree' && this.ph !== 'run') return; if (!this.go) { if (!c.foul) { c.foul = 1; c.lock = 0.75; this.say(c, 'Fehlstart! +0,75 s', 0); this.emit('foul', c); } return; } if (c.lock > 0) return; this.launch(c); return; }
    if (c.et || c.gear >= 5 || c.shiftT > 0) return; const r = c.rpm; if (r < 0.5) return; c.gear++; c.shiftT = c.st.shift; c.rpm = Math.max(0.4, (c.v / (c.st.v * GEARS[c.gear])));
    if (r >= SHIFT[0] && r <= SHIFT[1]) { c.boost = 0.75; c.perf++; c.shiftT *= 0.5; this.say(c, 'PERFEKT!', 2); this.emit('shift', c, 2); } else if (r > 0.76 && r < 1) { c.boost = 0.25; this.say(c, 'Gut', 1); this.emit('shift', c, 1); } else { this.say(c, r >= 1 ? 'Zu spät!' : 'Zu früh!', 0); this.emit('shift', c, 0); }
  }
  launch(c) { c.out = 1; c.react = this.clock; const r = c.rpm; if (r >= REV[0] && r <= REV[1]) { c.boost = 1.1; c.perf++; this.say(c, 'Perfekter Start!', 2); } else if (r > REV[1]) { c.spinT = 0.35 + (r - REV[1]) * 3; this.say(c, 'Durchgedrehte Reifen', 0); } else { c.bog = 1; this.say(c, 'Zu wenig Drehzahl', 0); } this.emit('launch', c, r); }
  say(c, m, k) { c.msg = m; c.msgK = k; c.msgT = 1.3; }
  step() {
    const dt = DT; this.t += dt; if (this.ph === 'burn' && this.t > 6) { this.ph = 'stage'; this.t = 0; for (const c of this.c) { const h = c.heat; c.tyre = h >= HEAT[0] && h <= HEAT[1] ? 1 : h > HEAT[1] ? 0.45 : clamp(h / HEAT[0], 0, 1) * 0.8; if (c.human) this.say(c, c.tyre === 1 ? 'Reifen perfekt warm!' : h > HEAT[1] ? 'Reifen zu heiß' : 'Reifen noch kalt', c.tyre === 1 ? 2 : 0); } this.emit('stage'); }
    if (this.ph === 'stage' && this.t > 2.4 + this.wait) { this.ph = 'tree'; this.t = 0; this.emit('amber', null, 0); this.tree = 1; } if (this.ph === 'tree') { const n = Math.min(4, 1 + Math.floor(this.t / 0.55)); if (n !== this.tree) { this.tree = n; this.emit(n === 4 ? 'green' : 'amber', null, n - 1); if (n === 4) { this.go = 1; this.ph = 'run'; } } } if (this.go) this.clock += dt;
    for (const c of this.c) {
      const S = c.st; if (c.msgT > 0) c.msgT -= dt; if (c.ai) this.ai(c); const gas = c.inp.gas; c.smoke = 0; if (c.lock > 0) c.lock -= this.go ? dt : 0;
      if (this.ph === 'burn') { c.rpm += ((gas ? 0.93 : 0.2) - c.rpm) * expk(gas ? 5 : 3, dt); c.heat = clamp(c.heat + (gas ? dt * 0.24 : -dt * 0.05), 0, 1); c.smoke = gas && c.rpm > 0.55 ? 1 : 0; c.wheel += c.rpm * 60 * dt * (gas ? 1 : 0); c.s = -16 + Math.min(6, (this.t / 6) * 3 * (c.heat + 0.2)); c.v = 0; continue; }
      if (!c.out) { if (c.s < 0) { const d = Math.min(-c.s, dt * 7.5 * Math.min(1, 0.15 - c.s)); c.s += d; c.wheel += d / 0.34; if (c.s > -0.02) c.s = 0; } c.rpm += ((gas ? 1.02 : 0.2) - c.rpm) * expk(gas ? 1.15 : 1.5, dt); if (c.rpm > 1) c.rpm = 0.94; if (this.go && this.clock > 6 && c.human) this.launch(c); continue; }
      const top = S.v * 1.12, vg = S.v * GEARS[c.gear] * 1.1; c.rpm = c.shiftT > 0 ? c.rpm : clamp(c.v / vg, c.gear ? 0.2 : 0.35, 1.01); let a = 0; if (c.shiftT > 0) c.shiftT -= dt; else if (c.et) a = -9; else if (c.rpm >= 1) { c.limT += dt; a = 0; } else { const r = c.rpm, T = 1 - 1.5 * (r - 0.8) ** 2; a = (S.a * 0.86 * T) / (1 + 2.1 * GEARS[c.gear] ** 1.25) * (1 - (c.v / top) ** 3 * 0.6); }
      const grip = 7.6 + 2.8 * c.tyre + 0.7 * S.tyre + c.v * 0.16; if (c.spinT > 0) { c.spinT -= dt; a *= 0.42; c.smoke = 1; } if (c.bog > 0) { c.bog -= dt; a *= 0.6; } if (a > grip) { a = grip * 0.97; if (c.v < 12) c.smoke = 0.5; } if (c.boost > 0) { c.boost -= dt; if (!c.et) a += 2.6; } if (c.nosOn > 0) { c.nosOn -= dt; if (!c.et) a += 6.5 * S.nosP * (c.spinT > 0 ? 0.2 : 1); } if (c.et) c.nosOn = 0;
      const a0 = a; c.a += (a0 - c.a) * expk(9, dt); c.v = Math.max(0, c.v + a * dt); const s0 = c.s; c.s += c.v * dt; c.wheel += ((c.v + (c.smoke ? 14 : 0)) * dt) / 0.34; if (this.opt.auto && c.human && c.rpm > 0.9 && c.gear < 5 && c.shiftT <= 0 && !c.et) { c.gear++; c.shiftT = S.shift + 0.05; this.emit('shift', c, 1); }
      if (!c.et && c.s >= DRAG_LEN) { const f = (DRAG_LEN - s0) / (c.s - s0); c.et = this.clock - (1 - f) * dt; c.trap = c.v; this.emit('finish', c); } if (c.et && c.v < 1) c.v = 0;
    }
    if (this.c.every(c => c.et)) this.over += dt; else if (this.go && this.clock > 40) for (const c of this.c) if (!c.et) { c.et = 40; }
  }
  ai(c) { const A = c.ai, I = c.inp; if (this.ph === 'burn') { I.gas = c.heat < 0.55 + 0.16 * A.q ? 1 : 0; return; } if (!c.out) { I.gas = c.rpm < 0.52 + 0.2 * A.q ? 1 : 0; if (this.go && this.clock > A.r) this.launch(c); return; } if (c.et) return; if (!A.at) A.at = 0.985 - (A.q > Math.random() ? 0.06 + Math.random() * 0.04 : 0.17 * Math.random() - 0.013); if (c.rpm >= Math.min(A.at, 1) && c.gear < 5 && c.shiftT <= 0) { this.tap(c, 'go'); A.at = 0; } if (c.nosN > 0 && c.nosOn <= 0 && c.gear >= 2 && c.s > 60 + 110 * A.n && Math.random() < dt2(A.q)) { A.n++; this.tap(c, 'nos'); } }
}
const dt2 = q => DT * 3 * q;
