// Purzelwelt: Auswahl, Steuerung für vier Plätze, fünf Spiele und Anzeige. Wird von Spieltisch.html über window.Purzelwelt gestartet.
import { DT, Char, crowd } from './physics.js';
import { COURSES, HUES, B, crumbleWorld, colorWorld, starWorld, buildWorld } from './worlds.js';
import { courseBot, crumbleBot, colorBot, starBot } from './bots.js';
import { KINDS, HATS } from './figures.js';
import { View, QUAL, symbol } from './view.js';
import { Snd, SFX, say } from './audio.js';
const COL = ['#ff5a5f', '#3f8cff', '#ffcb2e', '#34c26a'], NAME = ['Rot', 'Blau', 'Gelb', 'Grün'], ANG = [0, Math.PI / 2, Math.PI, -Math.PI / 2], SANS = '"Segoe UI","Arial Rounded MT Bold",Arial,sans-serif', LS = 'spieltisch.purzelwelt';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), store = { get() { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } }, set(o) { try { localStorage.setItem(LS, JSON.stringify({ ...this.get(), ...o })); return true; } catch (e) { return false; } } };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const GAMES = [
  { id: 'course', n: 'Hindernislauf', d: 'Hüpfe bis ins Ziel!', c: '#2f9e5b', opt: COURSES.map(c => [c.name, c.sub]) },
  { id: 'stars', n: 'Sternenjagd', d: 'Wer findet die meisten?', c: '#e08a00', opt: [['60 Sekunden', 'kurz'], ['90 Sekunden', 'normal'], ['3 Minuten', 'lang']] },
  { id: 'crumble', n: 'Bröselboden', d: 'Bleib nicht stehen!', c: '#d1478f', opt: [['1 Runde', 'kurz'], ['3 Runden', 'normal']] },
  { id: 'color', n: 'Farbalarm', d: 'Schnell auf die richtige Farbe!', c: '#6d4fd6', opt: [['Gemütlich', 'mehr Zeit'], ['Flott', 'wenig Zeit']] },
  { id: 'build', n: 'Bauinsel', d: 'Baut zusammen eure Welt', c: '#1f86c9', opt: [['Insel 1', ''], ['Insel 2', ''], ['Insel 3', '']] },
];
const PAL = [B.grass, B.dirt, B.stone, B.wood, B.brick, B.blue, B.yellow, B.white, B.glass, B.leaf, B.lamp, B.spring];

export function create({ ctx, seat = 0, saved = null }) {
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:0;display:block;pointer-events:none;background:#1d3f6a'; document.body.append(cv);
  let view; try { view = new View(cv); } catch (e) { cv.remove(); throw e; }
  const sv = store.get(); if (sv.q >= 0 && sv.q < QUAL.length) view.q = sv.q; Snd.on = sv.mus !== false;
  let W = 1, H = 1, u = 1, state = 'lobby', t = 0, game = 0, opts = GAMES.map((g, i) => clamp((sv.opts || [])[i] ?? (i === 1 || i === 2 ? 1 : 0), 0, g.opt.length - 1)), w = null, left = 0, round = 1, rounds = 1, order = [], dead = false, bots = sv.bots !== false, msg = '', msgT = 0, F = {}, wipe = null, saveT = 0, orbit = 0;
  const pl = [0, 1, 2, 3].map(s => ({ s, on: false, bot: false, kind: clamp((sv.kinds || [0, 1, 5, 3])[s] | 0, 0, KINDS.length - 1), hat: clamp((sv.hats || [4, 0, 1, 5])[s] | 0, 0, HATS.length - 1), col: COL[s], cup: 0, ptr: new Map() }));
  const all = () => pl.filter(p => p.on || p.bot), hum = () => pl.filter(p => p.on), G = () => GAMES[game];
  function note(m, d = 1.6) { msg = m; msgT = d; }

  // ---------- Bildaufteilung: Jedes Kind bekommt ein eigenes, zu ihm gedrehtes Bild ----------
  function layout() {
    const L = pl[1].on, R = pl[3].on, T = pl[2].on, D = pl[0].on, mid = T || D, k = !mid ? (L && R ? 0.5 : 1) : L && R ? (T && D ? 0.27 : 0.3) : T && D ? 0.36 : 0.44, a = L ? W * k : 0, b = R ? W * k : 0, m = W - a - b;
    const reg = (p, x, y, ww, h) => { const sd = p.s % 2, lw = sd ? h : ww, lh = sd ? ww : h, q = Math.min(lw / 1.62, lh, u * 0.64); p.g = { x, y, w: ww, h, ang: ANG[p.s], cx: x + ww / 2, cy: y + h / 2, lw, lh, k: q }; const X = Math.min(lw / 2 - 0.29 * q, 0.6 * q), edge = Math.min(lh / 2 - 0.24 * q, lh / 2); p.st = { x: -X, y: edge, r: 0.15 * q }; p.jb = { x: X, y: edge, r: 0.13 * q }; };
    if (L) reg(pl[1], 0, 0, a, H); if (R) reg(pl[3], W - b, 0, b, H); if (D) reg(pl[0], a, T ? H / 2 : 0, m, T ? H / 2 : H); if (T) reg(pl[2], a, 0, m, D ? H / 2 : H);
  }
  function resize() { W = innerWidth; H = innerHeight; u = Math.min(W, H); view.size(W, H); layout(); }
  const inG = (g, p) => { const dx = p.x - g.cx, dy = p.y - g.cy, c = Math.cos(g.ang), s = Math.sin(g.ang); return { x: dx * c + dy * s, y: -dx * s + dy * c }; }, at = p => pl.find(q => q.on && q.g && p.x >= q.g.x && p.x < q.g.x + q.g.w && p.y >= q.g.y && p.y < q.g.y + q.g.h);
  const palAt = (p, i) => { const k = p.g.k, z = 0.098 * k; return { x: (i % 7 - 3) * z, y: p.g.lh / 2 - 0.17 * k + Math.floor(i / 7) * z, z }; }; // 13 Felder: Hammer und 12 Klötze

  // ---------- Spielstart ----------
  function start() {
    if (!hum().length) { SFX.bad(); return; } for (const p of pl) p.bot = !p.on && bots && G().id !== 'build'; store.set({ opts, bots, kinds: pl.map(p => p.kind), hats: pl.map(p => p.hat) }); round = 1; rounds = G().id === 'crumble' ? [1, 3][opts[2]] : 1; for (const p of pl) p.pts = 0; layout(); begin();
  }
  function begin() {
    const id = G().id, o = opts[game]; F = {}; order = []; wipe = null;
    w = id === 'course' ? COURSES[o].make() : id === 'stars' ? starWorld() : id === 'crumble' ? crumbleWorld() : id === 'color' ? colorWorld() : buildWorld((store.get().isl || [])[o]);
    if (id === 'color') { shuffleTiles(); F = { ph: 'walk', t: 3, want: -1, n: 0 }; }
    view.setWorld(w); Snd.theme(w.theme); left = id === 'stars' ? [60, 90, 180][o] : 0; if (id === 'stars') { w.stars = []; for (let i = 0; i < 22; i++) w.stars.push(newStar({})); view.setStars(22); }
    for (const p of pl) { p.ptr.clear(); p.stick = p.drag = null; p.sx = p.sy = 0; p.ask = false; p.score = 0; p.fin = 0; p.place = 0; if (!p.on && !p.bot) { p.c = null; continue; } p.c = new Char({ spawn: w.start[p.s], elim: id === 'crumble' || id === 'color' }); p.c.respawn(); p.c.inv = 0; p.c.light = 5.6; p.skill = 0.72 + Math.random() * 0.14; p.tool ??= 1; view.addFig(p); p.cam = { yaw: id === 'course' ? Math.PI : w.start[p.s].face, off: 0, pit: 0.42, y: p.c.y, d: 6.5 }; camera(p, 1); }
    state = id === 'build' ? 'play' : 'count'; t = 0; F.c = 4; if (id === 'build') note('Tippe in die Welt, um zu bauen', 4);
  }
  function newStar(s) { const e = w.grid.N / 2; for (let q = 0; q < 60; q++) { const x = Math.floor(Math.random() * 27 - 13) + 0.5, z = Math.floor(Math.random() * 27 - 13) + 0.5, y = w.grid.topAt(x, z); if (y < 2 || w.grid.get(Math.floor(x + e), y - 1, Math.floor(z + e)) === B.spring) continue; if (w.stars.some(o => o !== s && !o.got && Math.hypot(o.x - x, o.z - z) < 1.5)) continue; const leaf = w.grid.get(Math.floor(x + e), y - 1, Math.floor(z + e)) === B.leaf; if (leaf && Math.random() < 0.6) continue; return Object.assign(s, { x, z, y: y + 0.65, got: false, big: Math.random() < (y > 6 ? 0.4 : 0.05) }); } return Object.assign(s, { got: true, t: 1 }); }
  function shuffleTiles() { const n = 6, a = w.tiles.map((_, i) => i % n); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } w.tiles.forEach((s, i) => { s.c = a[i]; s.gone = false; s.fall = 0; }); w.tileV = (w.tileV || 0) + 1; }
  function toLobby() { if (G().id === 'build' && w) saveIsle(); if (w) view.clear(); w = null; state = 'lobby'; t = 0; for (const p of pl) { p.bot = false; p.ptr.clear(); } lobbyWorld(); }
  function lobbyWorld() { w = starWorld(); w.grid.v++; view.setWorld(w); Snd.theme('insel'); }
  function saveIsle() { const isl = store.get().isl || []; isl[opts[4]] = w.grid.save(); if (!store.set({ isl })) note('Speichern klappt gerade nicht', 3); saveT = 0; F.dirty = false; }

  // ---------- Ablauf ----------
  function finish() {
    const A = all(), id = G().id; if (id === 'course') order = A.sort((a, b) => (a.fin || 1e6 - a.c.wi) - (b.fin || 1e6 - b.c.wi)); else order = A.sort((a, b) => b.score - a.score);
    order.forEach((p, i) => { const q = order[i - 1]; p.place = i && (id === 'course' ? p.fin === q.fin && p.c.wi === q.c.wi : p.score === q.score) ? q.place : i + 1; p.pts += [3, 2, 1, 0][p.place - 1]; });
    if (id === 'crumble' && round < rounds) { round++; state = 'pause'; t = 0; SFX.cp(); return; }
    if (rounds > 1) { order.sort((a, b) => b.pts - a.pts); order.forEach((p, i) => { p.place = i && p.pts === order[i - 1].pts ? order[i - 1].place : i + 1; }); }
    order.forEach(p => { p.cup += [3, 2, 1, 0][p.place - 1]; p.rec = false; }); if (id === 'course') { const best = store.get().best || {}, n = COURSES[opts[0]].name, f = hum().filter(p => p.fin).sort((a, b) => a.fin - b.fin)[0]; if (f && !(best[n] <= f.fin)) { best[n] = f.fin; store.set({ best }); f.rec = true; } }
    state = 'end'; t = 0; SFX.win(); for (const p of A) { const c = p.c; if (c.out || c.dead > 0) { c.out = false; c.dead = 0; c.elim = false; } c.spawn = w.start[p.s]; c.respawn(); c.inv = 0; c.tum = 0; p.stick = p.drag = null; p.cam.off = 0; } for (const s of w.solids) { s.gone = false; s.fall = s.ct = 0; }
    // Siegerbild: Blickrichtung mit freier Sicht suchen
    for (const p of A) { let b = -1; for (let i = 0; i < 16; i++) { const a = w.start[p.s].face + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.39, r = [-0.35, 0, 0.35].map(q => w.ray([p.c.x, p.c.y + 1.15, p.c.z], [Math.sin(a + q), 0.16, Math.cos(a + q)], 7)), f = Math.min(...r.map(h => (h ? h.t : 7))); if (f > b + 0.3) { b = f; p.c.face = a; } } }
  }
  function events(p) {
    const c = p.c, vol = p.on; for (const e of c.ev) {
      if (e === 'jump' && vol) SFX.jump(); if (e === 'land' && vol) { SFX.land(); view.burst(c.x, c.y + 0.1, c.z, 5, ['#fff', '#f3e7cf'], 2, 2); } if (e === 'bounce') { SFX.bounce(); view.burst(c.x, c.y + 0.2, c.z, 8, ['#ffd23a', '#ff5f8f'], 3, 4); } if (e === 'knock') { SFX.knock(); view.burst(c.x, c.y + 0.7, c.z, 12, ['#ffd23a', '#fff', p.col], 4, 4); }
      if (e === 'splash' || e === 'burn') { SFX[e](); view.burst(c.x, Math.max(c.y, view.seaY) + 0.3, c.z, 18, e === 'burn' || w.theme === 'lava' ? ['#ff8a2a', '#ffd23a', '#e83a1a'] : ['#d8f6ff', '#8fe0f8', '#fff'], 3.5, 7); if (c.out) { SFX.out(); p.score = t; } }
    } c.ev.length = 0;
  }
  function camYaw(p) { const n = w.way && w.way[Math.min(p.c.wi + 1, w.way.length - 1)]; return n ? [Math.PI, Math.PI / 2, 0, -Math.PI / 2][n.d] : p.cam.yaw; }
  function control(p, dt) { const c = p.c, k = p.cam; if (w.way) { k.yaw += wrap(camYaw(p) - k.yaw) * Math.min(1, dt * 3.2); if (p.sy > 0.5 && !p.drag) k.off += -k.off * Math.min(1, dt * 1.2); } else if (!p.drag) k.yaw -= p.sx * 1.15 * dt; const y = k.yaw + k.off, lx = Math.sin(y), lz = Math.cos(y); c.ix = lx * p.sy - lz * p.sx; c.iz = lz * p.sy + lx * p.sx; }
  function step(dt) {
    const id = G().id, play = state === 'play'; w.update(dt); const A = all();
    for (const p of A) {
      const c = p.c; c.ix = c.iz = 0; if (p.on && (play || state === 'count')) control(p, dt); if (!play) { c.ix = c.iz = 0; c.buf = 0; }
      if (p.bot && play && !c.out) { if (id === 'course') { if (!p.fin) courseBot(c, w, dt, p.skill); } else if (id === 'stars') starBot(c, w, w.stars, dt, p.skill * 0.72); else if (id === 'crumble') crumbleBot(c, w, dt, p.skill); else colorBot(c, w, F.want, F.t, dt, p.skill); }
      c.step(w, dt); const g = c.touch; c.touch = null;
      if (play && id === 'course' && g && g.wi !== undefined && !p.fin) { if (g.wi > c.wi) c.wi = g.wi; if (g.cp && c.spawn.cp !== g.cp && g.cp > (c.spawn.cp || 0)) { const d = w.way[Math.min(g.wi + 1, w.way.length - 1)].d; c.spawn = { x: g.x, y: g.y + g.hy, z: g.z, face: [Math.PI, Math.PI / 2, 0, -Math.PI / 2][d], cp: g.cp, wi: g.wi }; view.burst(g.x, g.y + 2.6, g.z, 22, [p.col, '#fff', '#ffd23a'], 4, 5); if (p.on) SFX.cp(); } if (g.fin) { p.fin = t; view.burst(g.x, g.y + 3, g.z, 60, COL, 6, 8); if (p.on) { SFX.star(1); F.end ??= t + 60; } } }
      if (c.dead > 0 && id === 'course') c.wi = c.spawn.wi || 0; events(p);
    }
    crowd(A.filter(p => p.c).map(p => p.c));
    if (id === 'course') for (const s of w.solids) if (s.gone && s.fall > 2.6) { s.gone = false; s.fall = 0; } if (!play) return;
    if (id === 'course') { if (hum().every(p => p.fin) || t > (F.end ?? 420)) return finish(); }
    if (id === 'stars') {
      for (const s of w.stars) { if (s.got) { s.t -= dt; if (s.t <= 0) newStar(s); continue; } for (const p of A) { const c = p.c; if (!(c.dead > 0) && Math.hypot(s.x - c.x, s.y - c.y - 0.55, s.z - c.z) < 1) { s.got = true; s.t = 0.8; const v = s.big ? 3 : 1; p.score += v; view.burst(s.x, s.y, s.z, s.big ? 22 : 10, s.big ? ['#ff7ac0', '#fff', '#ffd23a'] : ['#ffd23a', '#fff'], 3, 4); if (p.on) SFX.star(s.big); break; } } }
      const a = Math.ceil(left); left -= dt; if (Math.ceil(left) !== a && left < 5) SFX.tick(); if (left <= 0) return finish();
    }
    if (id === 'crumble' || id === 'color') { const live = A.filter(p => !p.c.out); if (!hum().some(p => !p.c.out) && live.length) F.spec = (F.spec || 0) + dt; if (live.length <= (A.length > 1 ? 1 : 0) || F.spec > 6) { live.forEach(p => (p.score = t + 1)); return finish(); } }
    if (id === 'color') {
      F.t -= dt; const slow = opts[3] === 0; if (F.ph === 'walk' && F.t <= 0) { F.want = Math.floor(Math.random() * 6); F.ph = 'run'; F.n++; F.len = F.t = Math.max(slow ? 2.2 : 1.5, (slow ? 6 : 4.4) - F.n * (slow ? 0.25 : 0.3)); say(HUES[F.want][0] + '!'); SFX.cp(); }
      else if (F.ph === 'run') { if (Math.ceil(F.t) !== F.tk) { F.tk = Math.ceil(F.t); SFX.tick(); } if (F.t <= 0) { F.ph = 'drop'; F.t = 2.1; for (const s of w.tiles) if (s.c !== F.want) { s.gone = true; s.fall = 0.0001; } SFX.drop(); } }
      else if (F.ph === 'drop' && F.t <= 0) { F.want = -1; F.ph = 'walk'; F.t = 1.4; shuffleTiles(); }
    }
    if (id === 'build' && F.dirty && (saveT += dt) > 4) saveIsle();
  }
  function camera(p, dt) {
    let c = p.c; const k = p.cam; if (c.out && state === 'play') { const q = all().find(q => !q.c.out); if (q) c = q.c; }
    if (state === 'end') { k.yaw = c.face + Math.PI + Math.sin(t * 0.7) * 0.25; k.pit = 0.16; } const sm = Math.min(1, dt * (c.vy < -12 ? 14 : 7)); k.y += (c.y - k.y) * sm; if (dt >= 1) k.y = c.y; k.x = k.x === undefined ? c.x : k.x + (c.x - k.x) * Math.min(1, dt * 16); k.z = k.z === undefined ? c.z : k.z + (c.z - k.z) * Math.min(1, dt * 16);
    const y = k.yaw + k.off, want = state === 'end' ? 4.6 : p.g && p.g.lh > p.g.lw ? 8.5 : 6.8, tx = k.x, ty = k.y + 1.15, tz = k.z, d = [-Math.sin(y) * Math.cos(k.pit), Math.sin(k.pit), -Math.cos(y) * Math.cos(k.pit)], h = w.ray([tx, ty, tz], d, want + 0.4), lim = h ? Math.max(1.5, h.t - 0.35) : want; k.d += (Math.min(want, lim) - k.d) * Math.min(1, dt * (lim < k.d ? 18 : 3));
    const E = state === 'end', wide = p.g && p.g.lw > p.g.lh * 1.25, sh = E && wide ? 1.8 : 0, lift = E ? (wide ? -0.5 : -1.5) : 0.55; // im Siegerbild steht die Figur neben oder über der Tafel
    k.v = { x: tx + d[0] * k.d, y: Math.max(view.seaY + 0.4, ty + d[1] * k.d), z: tz + d[2] * k.d, tx: tx - d[0] * 1.2 - Math.cos(y) * sh, ty: ty + lift - d[1] * 0.4, tz: tz - d[2] * 1.2 + Math.sin(y) * sh };
  }

  // ---------- Berührung ----------
  function mid(p) { const c = Math.cos(ANG[seat]), s = Math.sin(ANG[seat]), dx = (p.x - W / 2) / u, dy = (p.y - H / 2) / u; return { x: dx * c + dy * s, y: -dx * s + dy * c }; }
  // Auswahl in der Tischmitte: Karten, Unterwahl und Start (x, y, Breite, Höhe)
  function lobbyBoxes() {
    const o = G().opt, R = []; if (seat % 2 === 0) { GAMES.forEach((g, i) => R.push({ k: 'g', i, x: (i - 2) * 0.206, y: -0.055, w: 0.196, h: 0.2 })); o.forEach((q, i) => R.push({ k: 'o', i, x: (i - (o.length - 1) / 2) * 0.206, y: 0.098, w: 0.196, h: 0.072 })); R.push({ k: 'go', x: 0.12, y: 0.187, w: 0.36, h: 0.08 }, { k: 'bot', x: -0.21, y: 0.187, w: 0.26, h: 0.064 }); }
    else { GAMES.forEach((g, i) => R.push({ k: 'g', i, x: i < 3 ? (i - 1) * 0.16 : (i - 3.5) * 0.16, y: i < 3 ? -0.235 : -0.065, w: 0.152, h: 0.16 })); o.forEach((q, i) => R.push({ k: 'o', i, x: (i - (o.length - 1) / 2) * 0.16, y: 0.07, w: 0.152, h: 0.068 })); R.push({ k: 'go', x: 0, y: 0.245, w: 0.36, h: 0.085 }, { k: 'bot', x: 0, y: 0.155, w: 0.3, h: 0.06 }); }
    if (G().id === 'build') { const b = R.find(r => r.k === 'bot'); b.k = 'wipe'; } return R;
  }
  const seatL = (s, p) => { const a = ANG[s], c = Math.cos(a), d = Math.sin(a), D = (s % 2 ? W : H) / 2, dx = p.x - (W / 2 - Math.sin(a) * D), dy = p.y - (H / 2 + Math.cos(a) * D); return { x: (dx * c + dy * d) / u, y: (-dx * d + dy * c) / u }; }, inB = (q, x, y, ww, h) => Math.abs(q.x - x) < ww / 2 && Math.abs(q.y - y) < h / 2;
  const endAt = g => (g.lw > g.lh * 1.25 ? { x: 0.32 * g.k, y: -0.1 * g.k } : { x: 0, y: 0.2 * g.k });
  const muteAt = () => ({ x: W - 0.155 * u, y: 0.057 * u });
  function down(p) {
    Snd.start(); if (state === 'lobby') {
      const m = muteAt(); if (Math.hypot(p.x - m.x, p.y - m.y) < 0.045 * u) { Snd.music(!Snd.on); store.set({ mus: Snd.on }); return; }
      const q = mid(p); for (const b of lobbyBoxes()) if (inB(q, b.x, b.y, b.w, b.h)) { if (b.k === 'g') { game = b.i; SFX.tap(); } else if (b.k === 'o') { opts[game] = b.i; SFX.tap(); } else if (b.k === 'go') start(); else if (b.k === 'bot') { bots = !bots; SFX.tap(); } else if (b.k === 'wipe') { wipe = { id: p.id, t: 0 }; } return; }
      for (const a of pl) { const q = seatL(a.s, p); if (!inB(q, 0, -0.112, 0.6, 0.215)) continue; if (!a.on) { a.on = true; SFX.join(); return; } for (const [d, x] of [[-1, 0.03], [1, 0.255]]) { if (inB(q, x, -0.152, 0.062, 0.07)) { a.kind = (a.kind + d + KINDS.length) % KINDS.length; SFX.tap(); return; } if (inB(q, x, -0.075, 0.062, 0.07)) { a.hat = (a.hat + d + HATS.length) % HATS.length; SFX.tap(); return; } } if (q.x < -0.03) { a.on = false; SFX.tap(); } return; } return;
    }
    const a = at(p); if (!a) return; const q = inG(a.g, p), k = a.g.k;
    if (state === 'end') { if (t < 1.2) return; const e = endAt(a.g); q.x -= e.x; q.y -= e.y; if (inB(q, -0.2 * k, 0.33 * k, 0.37 * k, 0.12 * k)) { SFX.tap(); round = 1; for (const o of pl) o.pts = 0; begin(); } else if (inB(q, 0.2 * k, 0.33 * k, 0.37 * k, 0.12 * k)) { SFX.tap(); toLobby(); } return; }
    if (a.ask) { if (inB(q, -0.17 * k, 0.04 * k, 0.3 * k, 0.12 * k)) { SFX.tap(); toLobby(); } else if (inB(q, 0.17 * k, 0.04 * k, 0.3 * k, 0.12 * k)) { a.ask = false; SFX.tap(); } return; }
    const x = exitAt(a); if (Math.hypot(q.x - x.x, q.y - x.y) < 0.065 * k) { a.ask = true; SFX.tap(); return; }
    if (G().id === 'build') for (let i = 0; i < 13; i++) { const b = palAt(a, i); if (inB(q, b.x, b.y, b.z, b.z)) { a.tool = i; SFX.tap(); return; } }
    if (Math.hypot(q.x - a.jb.x, q.y - a.jb.y) < a.jb.r * 1.45) { if (state === 'play') a.c.buf = 0.14; a.jt = 0.12; a.ptr.set(p.id, 'jump'); return; }
    if (!a.stick && Math.hypot(q.x - a.st.x, q.y - a.st.y) < 0.3 * k) { a.stick = { id: p.id, x: q.x, y: q.y }; if (Math.hypot(q.x - a.st.x, q.y - a.st.y) < a.st.r) { a.stick.x = a.st.x; a.stick.y = a.st.y; } a.ptr.set(p.id, 'stick'); move(p); return; }
    if (!a.drag) { a.drag = { id: p.id, x: q.x, y: q.y, x0: p.x, y0: p.y, t, m: 0 }; a.ptr.set(p.id, 'drag'); }
  }
  function exitAt(a) { const k = a.g.k; return { x: -Math.min(a.g.lw / 2 - 0.2 * k, 0.7 * k), y: -a.g.lh / 2 + 0.075 * k }; }
  function move(p) {
    for (const a of hum()) { const m = a.ptr.get(p.id); if (!m || !a.g) continue; const q = inG(a.g, p), k = a.g.k;
      if (m === 'stick' && a.stick) { let x = (q.x - a.stick.x) / a.st.r, y = -(q.y - a.stick.y) / a.st.r; const l = Math.hypot(x, y), f = l < 0.14 ? 0 : Math.min(1, (l - 0.14) / 0.7) / l; a.sx = x * f; a.sy = y * f; a.kx = l > 1 ? x / l : x; a.ky = l > 1 ? y / l : y; }
      if (m === 'drag' && a.drag) { const dx = (q.x - a.drag.x) / k, dy = (q.y - a.drag.y) / k; a.drag.m += Math.hypot(dx, dy); a.drag.x = q.x; a.drag.y = q.y; if (a.drag.m > 0.035 && a.cam) { a.cam[w.way ? 'off' : 'yaw'] -= dx * 3.4; a.cam.pit = clamp(a.cam.pit + dy * 1.8, -0.1, 1.25); } } return; }
  }
  function up(p) {
    if (wipe && wipe.id === p.id) wipe = null; for (const a of pl) { const m = a.ptr.get(p.id); if (!m) continue; a.ptr.delete(p.id); if (m === 'stick') { a.stick = null; a.sx = a.sy = 0; } if (m === 'drag' && a.drag) { const d = a.drag; a.drag = null; if (state === 'play' && G().id === 'build' && d.m < 0.035 && t - d.t < 0.6) tapBuild(a, d.x0, d.y0); } }
  }
  function tapBuild(a, x, y) {
    const r = view.rayOf(a.g, a.cam.v, x, y), h = w.ray(r.o, r.d, 26), g = w.grid; if (!h || !h.cell) return SFX.bad(); const [i, j, k] = h.cell, e = g.N / 2;
    if (a.tool === 0) { if (j === 0) return SFX.bad(); const c = view.atlasCol(g.get(i, j, k)); g.set(i, j, k, 0); view.burst(i - e + 0.5, j + 0.5, k - e + 0.5, 10, [c, '#fff'], 2.5, 3.5); SFX.dig(); }
    else { const p = [i + h.n[0], j + h.n[1], k + h.n[2]]; if (!g.in(...p) || g.get(...p) || p[1] > g.H - 3) return SFX.bad(); const X = p[0] - e + 0.5, Z = p[2] - e + 0.5; if (all().some(q => Math.abs(q.c.x - X) < 0.83 && Math.abs(q.c.z - Z) < 0.83 && q.c.y < p[1] + 0.98 && q.c.y + 1.1 > p[1])) { a.nt = 1.6; a.nm = 'Da steht gerade jemand'; return SFX.bad(); } g.set(...p, PAL[a.tool - 1]); SFX.place(); }
    F.dirty = true;
  }

  // ---------- 2D-Anzeige ----------
  const text = (s, x, y, z, col = '#fff', o = {}) => { ctx.font = `${o.w || 800} ${z}px ${SANS}`; if (o.max) { const m = ctx.measureText(s).width; if (m > o.max) ctx.font = `${o.w || 800} ${(z * o.max) / m}px ${SANS}`; } ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; if (o.line) { ctx.strokeStyle = o.line; ctx.lineWidth = z * 0.17; ctx.lineJoin = 'round'; ctx.strokeText(s, x, y); } ctx.fillStyle = col; ctx.fillText(s, x, y); };
  const box = (x, y, ww, h, r, fill, line, lw = 2) => { ctx.beginPath(); ctx.roundRect(x - ww / 2, y - h / 2, ww, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (line) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.stroke(); } };
  const btn = (x, y, ww, h, label, fill = '#fff', col = '#2a2146', z = h * 0.42) => { box(x, y + h * 0.07, ww, h, h * 0.3, 'rgba(20,10,50,.4)'); box(x, y, ww, h, h * 0.3, fill); box(x, y - h * 0.22, ww * 0.94, h * 0.42, h * 0.2, 'rgba(255,255,255,.16)'); if (label) text(label, x, y + h * 0.03, z, col, { max: ww * 0.88 }); };
  const pill = (s, x, y, z, col = '#fff', fill = 'rgba(28,18,64,.72)') => { ctx.font = `800 ${z}px ${SANS}`; const m = ctx.measureText(s).width; box(x, y, m + z * 1.3, z * 1.75, z * 0.87, fill); text(s, x, y + z * 0.05, z, col); };
  function pic(id, x, y, s) { // kleine Bilder der Spiele
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const R = (a, b, c, d, f, r = 0.08) => { ctx.beginPath(); ctx.roundRect(a, b, c, d, r); ctx.fillStyle = f; ctx.fill(); };
    if (id === 'course') { R(-1, 0.45, 0.6, 0.3, '#8fe36a'); R(-0.25, 0.1, 0.55, 0.3, '#ffd257'); R(0.5, -0.25, 0.55, 0.3, '#ff8f9f'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.08; ctx.setLineDash([0.12, 0.12]); ctx.beginPath(); ctx.arc(-0.35, 0.3, 0.38, -2.7, -0.7); ctx.stroke(); ctx.setLineDash([]); R(0.72, -0.85, 0.06, 0.6, '#fff', 0.02); R(0.78, -0.85, 0.32, 0.24, '#ff4f5e', 0.02); }
    if (id === 'stars') { symbol(ctx, 2, 0, 0, 0.72, '#ffe04a'); symbol(ctx, 2, -0.85, 0.35, 0.3, '#fff3b0'); symbol(ctx, 2, 0.85, -0.4, 0.28, '#ff9ed0'); }
    if (id === 'crumble') { for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-0.75 + i * 0.5, i === 2 ? 0.45 : 0); ctx.rotate(i === 2 ? 0.5 : 0); R(-0.22, -0.12, 0.44, 0.26, i % 2 ? '#ffe08a' : '#ffb3d6'); ctx.restore(); } R(-0.5, -0.72, 0.46, 0.46, '#fff', 0.14); R(-0.4, -0.58, 0.09, 0.14, '#2a2146', 0.04); R(-0.22, -0.58, 0.09, 0.14, '#2a2146', 0.04); }
    if (id === 'color') for (let i = 0; i < 6; i++) { const a = (i % 3) * 0.56 - 0.8, b = Math.floor(i / 3) * 0.56 - 0.55; R(a, b, 0.5, 0.5, HUES[i][1]); symbol(ctx, i, a + 0.25, b + 0.25, 0.15, 'rgba(255,255,255,.9)'); }
    if (id === 'build') { R(-0.75, 0.2, 0.5, 0.5, '#79cc4c'); R(-0.23, 0.2, 0.5, 0.5, '#e2604c'); R(0.29, 0.2, 0.5, 0.5, '#d79c5c'); R(-0.49, -0.32, 0.5, 0.5, '#ffd348'); R(0.03, -0.32, 0.5, 0.5, '#8fd8ff'); R(-0.23, -0.84, 0.5, 0.5, '#a45cf0'); } ctx.restore();
  }
  const seatT = (s, f) => { const a = ANG[s], D = (s % 2 ? W : H) / 2; ctx.save(); ctx.translate(W / 2 - Math.sin(a) * D, H / 2 + Math.cos(a) * D); ctx.rotate(a); f(); ctx.restore(); };
  // Fenster für die Figuren-Vorschau in Bildschirmpunkten
  const stageRect = s => { const x = -0.165 * u, y = -0.112 * u, h = 0.19 * u, a = ANG[s], D = (s % 2 ? W : H) / 2, cx = W / 2 - Math.sin(a) * D + Math.cos(a) * x - Math.sin(a) * y, cy = H / 2 + Math.cos(a) * D + Math.sin(a) * x + Math.cos(a) * y; return { x: Math.round(cx - h / 2), y: Math.round(cy - h / 2), w: Math.round(h), h: Math.round(h), ang: a }; };
  function drawLobby() {
    for (const p of pl) seatT(p.s, () => {
      if (!p.on) { btn(0, -0.085 * u, 0.42 * u, 0.1 * u, 'Mitspielen', p.col, p.s === 2 ? '#3a2a00' : '#fff', 0.046 * u); return; } const z = 0.215 * u, y = -0.112 * u; ctx.beginPath(); ctx.roundRect(-0.3 * u, y - z / 2, 0.6 * u, z, 0.022 * u); ctx.roundRect(-0.26 * u, y - 0.095 * u, 0.19 * u, 0.19 * u, 0.014 * u); ctx.fillStyle = 'rgba(34,22,74,.92)'; ctx.fill('evenodd'); box(0, y, 0.6 * u, z, 0.022 * u, null, p.col, 0.007 * u);
      for (const [l, i, yy] of [[KINDS[p.kind], 0, -0.152], [HATS[p.hat], 1, -0.075]]) { for (const [a, x] of [['◀', 0.03], ['▶', 0.255]]) btn(x * u, yy * u, 0.054 * u, 0.056 * u, a, p.col, p.s === 2 ? '#3a2a00' : '#fff', 0.026 * u); text(l, 0.1425 * u, yy * u, 0.027 * u, '#fff', { max: 0.15 * u }); }
      if (p.cup) pill(`${p.cup} Punkte`, -0.165 * u, y + 0.082 * u, 0.017 * u, '#ffe28a');
    });
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(ANG[seat]); const sd = seat % 2, B0 = lobbyBoxes(), best0 = store.get().best || {}; box(0, sd ? -0.035 * u : 0, (sd ? 0.52 : 1.06) * u, (sd ? 0.75 : 0.485) * u, 0.03 * u, 'rgba(34,22,74,.86)', 'rgba(255,255,255,.25)', 0.003 * u); text('Purzelwelt', 0, (sd ? -0.362 : -0.2) * u, 0.05 * u, '#ffd84a', { w: 900, line: '#3a1f6e' });
    for (const b of B0) {
      const x = b.x * u, y = b.y * u, bw = b.w * u, h = b.h * u;
      if (b.k === 'g') { const g = GAMES[b.i], on = b.i === game; box(x, y, bw, h, 0.018 * u, g.c, on ? '#ffd84a' : 'rgba(255,255,255,.18)', on ? 0.008 * u : 0.002 * u); pic(g.id, x, y - h * 0.16, h * 0.23); text(g.n, x, y + h * 0.24, h * 0.13, '#fff', { max: bw * 0.92 }); text(g.d, x, y + h * 0.39, h * 0.082, 'rgba(255,255,255,.9)', { w: 600, max: bw * 0.92 }); }
      if (b.k === 'o') { const [n, d] = G().opt[b.i], on = opts[game] === b.i, best = G().id === 'course' && best0[n]; box(x, y, bw, h, 0.014 * u, on ? '#ffd84a' : 'rgba(255,255,255,.14)'); const c = on ? '#2a2146' : '#fff', sub = best ? `${d} · Rekord ${mmss(best)}` : d; text(n, x, y - (sub ? h * 0.15 : 0), h * 0.32, c, { max: bw * 0.9 }); if (sub) text(sub, x, y + h * 0.24, h * 0.23, c, { w: 600, max: bw * 0.9 }); }
      if (b.k === 'go') { const n = hum().length; btn(x, y, bw, h, n ? `Los geht’s (${n})` : 'Erst am Rand mitspielen', n ? '#34c26a' : 'rgba(255,255,255,.2)', '#fff', h * (n ? 0.46 : 0.32)); }
      if (b.k === 'bot') btn(x, y, bw, h, `Computer-Purzel: ${bots ? 'an' : 'aus'}`, bots ? '#7a5cd8' : 'rgba(255,255,255,.2)', '#fff', h * 0.36);
      if (b.k === 'wipe') { btn(x, y, bw, h, '', 'rgba(255,255,255,.2)'); if (wipe) { ctx.save(); ctx.beginPath(); ctx.roundRect(x - bw / 2, y - h / 2, bw, h, h * 0.3); ctx.clip(); ctx.fillStyle = '#ff5a5f'; ctx.fillRect(x - bw / 2, y - h / 2, (bw * Math.min(2, wipe.t)) / 2, h); ctx.restore(); } text(wipe && wipe.t >= 2 ? 'Insel ist leer' : 'Insel leeren (2 s halten)', x, y, h * 0.32, '#fff', { max: bw * 0.9 }); }
    } ctx.restore();
    const m = muteAt(); ctx.save(); ctx.globalAlpha = Snd.on ? 0.95 : 0.55; box(m.x, m.y, 0.056 * u, 0.056 * u, 0.028 * u, 'rgba(34,22,74,.85)'); text('♪', m.x, m.y, 0.036 * u, '#ffd84a'); if (!Snd.on) { ctx.strokeStyle = '#ff6a6f'; ctx.lineWidth = 0.005 * u; ctx.beginPath(); ctx.moveTo(m.x - 0.017 * u, m.y + 0.017 * u); ctx.lineTo(m.x + 0.017 * u, m.y - 0.017 * u); ctx.stroke(); } ctx.restore();
  }
  function drawSeat(p) {
    const g = p.g, k = g.k, id = G().id, top = -g.lh / 2 + 0.075 * k, c = p.c; ctx.save(); ctx.beginPath(); ctx.rect(g.x, g.y, g.w, g.h); ctx.clip(); ctx.translate(g.cx, g.cy); ctx.rotate(g.ang); box(0, 0, g.lw - 4, g.lh - 4, 0, null, p.col, 8);
    if (state === 'end') {
      const e0 = endAt(g); ctx.translate(e0.x, e0.y); box(0, 0.12 * k, 0.9 * k, 0.6 * k, 0.04 * k, 'rgba(34,22,74,.88)', p.col, 0.01 * k); const solo = order.length === 1; text(solo ? (id === 'course' ? (p.fin ? 'Geschafft!' : 'Zeit ist um!') : 'Super gemacht!') : p.place === 1 ? 'Gewonnen!' : `${p.place}. Platz`, 0, -0.1 * k, 0.085 * k, p.place === 1 ? '#ffd84a' : '#fff', { w: 900 });
      order.forEach((q, i) => { const y = (-0.005 + i * 0.058) * k, v = rounds > 1 ? `${q.pts} Punkte` : id === 'course' ? (q.fin ? mmss(q.fin) + (q.rec ? '  Rekord!' : '') : 'nicht im Ziel') : id === 'stars' ? `${q.score} Sterne` : `${Math.round(q.score)} s`; if (q === p) box(0, y, 0.82 * k, 0.054 * k, 0.015 * k, 'rgba(255,255,255,.16)'); ctx.beginPath(); ctx.arc(-0.36 * k, y, 0.018 * k, 0, 7); ctx.fillStyle = q.col; ctx.fill(); text(`${q.place}.  ${KINDS[q.kind]}${q.bot ? ' (Computer)' : ''}`, -0.32 * k, y, 0.036 * k, '#fff', { al: 'left', max: 0.42 * k }); text(v, 0.39 * k, y, 0.036 * k, '#ffe9a8', { al: 'right', max: 0.32 * k }); });
      ctx.globalAlpha = clamp((t - 1) * 3, 0.3, 1); btn(-0.2 * k, 0.33 * k, 0.37 * k, 0.12 * k, 'Nochmal', '#34c26a', '#fff', 0.05 * k); btn(0.2 * k, 0.33 * k, 0.37 * k, 0.12 * k, 'Andere Spiele', '#7a5cd8', '#fff', 0.044 * k); ctx.restore(); return;
    }
    if (!c.out) { const s = p.stick || p.st, on = !!p.stick; ctx.globalAlpha = on ? 0.9 : 0.62; ctx.beginPath(); ctx.arc(s.x, s.y, p.st.r, 0, 7); ctx.fillStyle = 'rgba(28,18,64,.5)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 0.008 * k; ctx.stroke(); const x = s.x + (on ? p.kx || 0 : 0) * p.st.r * 0.7, y = s.y - (on ? p.ky || 0 : 0) * p.st.r * 0.7; ctx.beginPath(); ctx.arc(x, y, p.st.r * 0.5, 0, 7); ctx.fillStyle = p.col; ctx.fill(); ctx.stroke();
      const j = p.jb, dn = p.jt > 0 ? 0.92 : 1; ctx.beginPath(); ctx.arc(j.x, j.y, j.r * dn, 0, 7); ctx.fillStyle = p.col; ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(j.x, j.y - j.r * 0.55); ctx.lineTo(j.x + j.r * 0.45, j.y - j.r * 0.02); ctx.lineTo(j.x - j.r * 0.45, j.y - j.r * 0.02); ctx.fillStyle = '#fff'; ctx.fill(); text('Sprung', j.x, j.y + j.r * 0.33, j.r * 0.36, '#fff'); }
    if (id === 'build') for (let i = 0; i < 13; i++) { const b = palAt(p, i), z = b.z * 0.88, on = p.tool === i; box(b.x, b.y, z, z, z * 0.18, 'rgba(28,18,64,.7)', on ? '#ffd84a' : null, 0.012 * k); if (i) { const n = (PAL[i - 1] - 1) * 2; ctx.drawImage(view.atlasCv, (n % 4) * 128, Math.floor(n / 4) * 128, 128, 128, b.x - z * 0.38, b.y - z * 0.38, z * 0.76, z * 0.76); } else { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(0.7); box(0, z * 0.1, z * 0.13, z * 0.62, z * 0.04, '#d79c5c'); box(0, -z * 0.24, z * 0.5, z * 0.24, z * 0.05, '#cfd4e2'); ctx.restore(); } }
    const e = exitAt(p); ctx.beginPath(); ctx.arc(e.x, e.y, 0.042 * k, 0, 7); ctx.fillStyle = 'rgba(28,18,64,.7)'; ctx.fill(); text('✕', e.x, e.y + 0.003 * k, 0.042 * k);
    const z = 0.043 * k; if (id === 'course') { const A = all().slice().sort((a, b) => (a.fin || 1e6 - prog(a)) - (b.fin || 1e6 - prog(b))), v = q => q.fin || 1e6 - prog(q), n = A.filter(q => v(q) < v(p)).length + 1; pill(p.fin ? `Im Ziel: ${mmss(p.fin)}` : `${A.length > 1 ? n + '. Platz  ·  ' : ''}${mmss(state === 'play' ? t : 0)}`, 0, top, z); const B1 = 0.7 * k, y = top + 0.062 * k; box(0, y, B1, 0.012 * k, 0.006 * k, 'rgba(28,18,64,.6)'); for (const q of A.reverse()) { ctx.beginPath(); ctx.arc(-B1 / 2 + (B1 * (q.fin ? w.way.length - 1 : q.c.wi)) / (w.way.length - 1), y, (q === p ? 0.02 : 0.013) * k, 0, 7); ctx.fillStyle = q.col; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 0.004 * k; ctx.stroke(); } if (F.end && !p.fin) pill(`Noch ${Math.max(0, Math.ceil(F.end - t))} s`, 0, y + 0.06 * k, z * 0.8, '#ffd84a'); }
    if (id === 'stars') { const A = all(), b = 0.17 * k; pill(mmss(Math.max(0, Math.ceil(left))), 0, top, z * 1.1, left < 10 ? '#ff9a9a' : '#fff'); A.forEach((q, i) => { const x = (i - (A.length - 1) / 2) * b, y = top + 0.085 * k; box(x, y, b * 0.9, 0.06 * k, 0.03 * k, q === p ? q.col : 'rgba(28,18,64,.7)', q.col, 0.004 * k); symbol(ctx, 2, x - 0.035 * k, y, 0.018 * k, '#ffe04a'); text(String(q.score), x + 0.02 * k, y, 0.038 * k, '#fff', { line: 'rgba(28,18,64,.6)' }); }); }
    if (id === 'crumble') pill(`${rounds > 1 ? `Runde ${round} von ${rounds}  ·  ` : ''}Noch ${all().filter(q => !q.c.out).length} dabei`, 0, top, z);
    if (id === 'color') { pill(`Noch ${all().filter(q => !q.c.out).length} dabei`, 0, top, z * 0.85); if (F.want >= 0) { const [n, col] = HUES[F.want], y = top + 0.115 * k; box(0, y, 0.44 * k, 0.13 * k, 0.03 * k, col, '#fff', 0.008 * k); symbol(ctx, F.want, -0.14 * k, y, 0.035 * k, '#fff'); text(n, 0.045 * k, y - 0.005 * k, 0.07 * k, '#fff', { w: 900, max: 0.26 * k, line: 'rgba(28,18,64,.45)' }); if (F.ph === 'run') box(-0.2 * k * (1 - F.t / F.len), y + 0.05 * k, (0.4 * k * F.t) / F.len, 0.012 * k, 0.006 * k, '#fff'); } }
    if (c.out) pill(F.spec ? 'Nur noch Computer im Spiel' : 'Ausgeschieden, schau zu!', 0, 0.12 * k, 0.05 * k, '#ffd84a'); if (p.fin && !hum().every(q => q.fin)) pill('Geschafft! Warte auf die anderen', 0, -0.05 * k, 0.05 * k, '#ffd84a');
    if (state === 'count') { const n = Math.ceil(F.c) - 1, q = F.c % 1; text(n ? String(n) : 'Los!', 0, -0.05 * k, (0.2 + q * 0.08) * k, '#ffd84a', { w: 900, line: '#3a1f6e' }); if (n) pill({ course: 'Hüpfe bis zum Zieltor', stars: 'Sammle Sterne, rosa zählt dreifach', crumble: 'Lauf weiter, der Boden bricht weg', color: 'Merk dir: Farbe hören, hinlaufen!' }[id], 0, 0.12 * k, 0.045 * k); }
    if (state === 'pause') pill(`Runde ${round} kommt gleich`, 0, 0, 0.06 * k, '#ffd84a'); if (p.nt > 0) pill(p.nm, 0, -0.1 * k, 0.04 * k); else if (msgT > 0) pill(msg, 0, -0.1 * k, 0.045 * k, '#ffd84a');
    if (p.ask) { box(0, -0.03 * k, 0.8 * k, 0.3 * k, 0.04 * k, 'rgba(34,22,74,.95)', p.col, 0.01 * k); text('Spiel für alle beenden?', 0, -0.11 * k, 0.05 * k); btn(-0.17 * k, 0.04 * k, 0.3 * k, 0.12 * k, 'Ja', '#ff5a5f', '#fff', 0.05 * k); btn(0.17 * k, 0.04 * k, 0.3 * k, 0.12 * k, 'Weiter', '#34c26a', '#fff', 0.05 * k); } ctx.restore();
  }
  const prog = p => p.c.wi;
  function draw() {
    view.begin(); ctx.clearRect(0, 0, W, H);
    if (state === 'lobby') { const a = orbit * 0.06; view.render({ x: 0, y: 0, w: W, h: H, ang: ANG[seat] }, { x: Math.sin(a) * 30, y: 21, z: Math.cos(a) * 30, tx: 0, ty: 1, tz: 0 }, 48); for (const p of pl) if (p.on) { view.setStage(p.s, p.kind, p.hat, p.col); view.renderStage(p.s, stageRect(p.s), fdt, true, ['#ffd3cf', '#cfe2ff', '#fff0c2', '#cdf3d8'][p.s]); } drawLobby(); return; }
    for (const p of hum()) view.render(p.g, p.cam.v); for (const p of hum()) drawSeat(p);
  }
  let fT = 0, fN = 0, good = 0, warm = 3, maxQ = QUAL.length - 1, prev = performance.now(), acc = 0, fdt = 0.016;
  function perf(dt) { // Bildqualität passt sich an die Grafikleistung an
    if (document.hidden || dt > 0.4) { fT = fN = 0; return; } if (warm > 0) { warm -= dt; return; } fT += dt; fN++; if (fT < 2) return; const ms = (fT / fN) * 1000; fT = fN = 0;
    if (ms > 21.5 && view.q > 0) { maxQ = view.q - 1; view.setQ(ms > 34 ? Math.max(0, view.q - 2) : view.q - 1); good = 0; warm = 1; store.set({ q: view.q }); } else if (ms < 18.2) { if (++good >= 4 && view.q < maxQ) { view.setQ(view.q + 1); good = 0; warm = 1; store.set({ q: view.q }); } } else good = 0;
  }
  function tick(dt) {
    fdt = dt; orbit += dt; msgT = Math.max(0, msgT - dt); for (const p of pl) { p.jt = Math.max(0, (p.jt || 0) - dt); p.nt = Math.max(0, (p.nt || 0) - dt); }
    if (state === 'lobby') { if (wipe) { const a = wipe.t; wipe.t += dt; if (a < 2 && wipe.t >= 2) { const isl = store.get().isl || []; isl[opts[4]] = null; store.set({ isl }); SFX.drop(); } } view.sync(dt); return; }
    t += dt; if (state === 'count') { const a = Math.ceil(F.c); F.c -= dt * 1.25; if (Math.ceil(F.c) !== a) SFX.count(Math.ceil(F.c) - 1); if (F.c <= 0.35) { state = 'play'; t = F.t0 || 0; } } if (state === 'pause' && t > 2.4) { begin(); return; }
    acc += Math.abs(dt - DT) < 0.003 ? DT : dt; let n = 0; while (acc >= DT - 1e-6 && n++ < 4) { acc -= DT; if (state !== 'pause') step(DT); } if (n >= 4) acc = 0; for (const p of hum()) camera(p, dt); view.sync(dt, { party: state === 'end' });
    if (state === 'end' && Math.random() < dt * 5) { const p = order[0]; view.burst(p.c.x, p.c.y + 2.6, p.c.z, 8, COL, 3, 4); }
  }
  // Spielstand: Mitspieler, Punkte, Zeit und der letzte Kontrollpunkt. Bröselboden und Farbalarm beginnen die laufende Runde neu.
  const running = () => state !== 'lobby' && state !== 'end';
  function save() {
    if (G().id === 'build' && F.dirty) saveIsle();
    return { game, opt: opts[game], round, rounds, t: state === 'play' ? t : F.t0 || 0, left, end: F.end, pl: pl.map(p => ({ on: p.on, bot: p.bot, kind: p.kind, hat: p.hat, cup: p.cup, pts: p.pts, score: p.score, fin: p.fin, tool: p.tool, wi: p.c ? p.c.spawn.wi || 0 : 0, sp: p.c && { ...p.c.spawn }, at: p.c && { x: p.c.x, y: p.c.y, z: p.c.z, face: p.c.face } })) };
  }
  function load(o) {
    game = o.game; opts[game] = o.opt; round = o.round; rounds = o.rounds; pl.forEach((p, i) => { const q = o.pl[i]; for (const k of ['on', 'bot', 'kind', 'hat', 'cup', 'pts', 'tool']) p[k] = q[k]; }); layout(); begin(); const id = G().id; if (id === 'crumble' || id === 'color') return;
    F.t0 = o.t; if (id === 'stars') left = o.left; if (id === 'course' && o.end) F.end = o.end;
    pl.forEach((p, i) => { const q = o.pl[i], c = p.c; if (!c) return; p.score = q.score; p.fin = q.fin; if (id === 'course') c.spawn = q.sp; else if (id === 'build' && q.at.y > view.seaY) { const s = c.spawn; c.spawn = { ...q.at, y: q.at.y + 0.05 }; c.respawn(); c.spawn = s; } if (id === 'course') { c.respawn(); c.wi = q.wi; p.cam.yaw = camYaw(p); } c.inv = 0; p.cam.x = p.cam.z = undefined; p.cam.y = c.y; camera(p, 1); });
  }
  lobbyWorld(); resize(); if (saved) load(saved); Snd.start();
  return { running, save, resize, down, move, up, draw, tick, view, pl, start, get state() { return state; }, get w() { return w; }, get F() { return F; }, pick(g, o) { game = g; opts[g] = o; }, finish, muteAt,
    update() { const n = performance.now(), d = (n - prev) / 1000; prev = n; perf(d); tick(Math.min(0.066, d)); }, destroy() { if (dead) return; if (state !== 'lobby' && G().id === 'build') saveIsle(); dead = true; Snd.stop(); view.dispose(); cv.remove(); } };
}
window.Purzelwelt = { create };
