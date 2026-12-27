// Spielablauf, vier Plätze, Berührung und Anzeige. Wird von Spieltisch.html über window.Roulette3D gestartet.
import { Scene, QUAL, S, BOWL, CHIP_R, CHIP_H, RAIL_Z } from './scene.js';
import { Wheel } from './physics.js';
import { ORDER, RAIL, DENOMS, PLAQUE, PW, PH, TB, betAt, numRect, returns, toChips, colorOf, isRed } from './layout.js';
import { HEX, SERIF } from './art.js';
import { Snd, SFX, say } from './audio.js';
const COL = ['#ff4b4b', '#3b82f6', '#ffc928', '#22c55e'], NAME = ['Rot', 'Blau', 'Gelb', 'Grün'], ANG = [0, Math.PI / 2, Math.PI, -Math.PI / 2];
const SANS = '"Segoe UI",Arial,sans-serif', START = 10000, LOAN = 10000, WAIT = 30, LS = 'spieltisch.roulette3d';
const eur = v => Math.round(v).toLocaleString('de-DE') + ' €', ease = k => 1 - Math.pow(1 - k, 3), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = { get() { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) { return {}; } }, set(o) { try { localStorage.setItem(LS, JSON.stringify({ ...this.get(), ...o })); } catch (e) {} } };
// Echter Zufall vom Gerät für Abwurf und Kessel
const rand = () => { try { return crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296; } catch (e) { return Math.random(); } };
const PI = DENOMS.indexOf(PLAQUE), RACK = i => (i === PI ? 0.098 : -0.222 + i * 0.051), size = (i, sel) => (sel ? (i === PI ? 1.45 : 1.6) : 1.35), CY = 0.043;
const BTN = { undo: [0.1585, 0.044], clear: [0.2065, 0.044], again: [0.2545, 0.044], done: [0.341, 0.12] };

export function create({ ctx, seat = 0, saved: st0 = null }) {
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:0;display:block;pointer-events:none;background:#050302'; document.body.append(cv);
  let sc; try { sc = new Scene(cv); } catch (e) { cv.remove(); throw e; }
  const saved = store.get(); if (saved.q2 >= 0 && saved.q2 < QUAL.length) sc.q = saved.q2; Snd.musicOn = saved.mus !== false;
  let W = 1, H = 1, u = 1, w = 1, dead = false, state = 'lobby', t = 0, rounds = saved.rounds ?? 10, round = 1, hist = [], result = null, timer = 0, flights = [], sent = 0, dirty = true, rolled = 0, sprites = null;
  const wheel = new Wheel(rand), ptr = new Map();
  const pl = [0, 1, 2, 3].map(s => ({ s, on: false, bank: 0, loan: 0, chip: 1, bets: new Map(), order: [], last: null, ready: false, idle: 0, pause: false, shown: 0, win: 0, stake: 0, note: '', noteT: 0, best: 0 }));
  wheel.hit = (k, v) => { SFX.hit(k, v); if (k === 'rest') landed(); };

  // ---------- Koordinaten ----------
  function resize() { W = innerWidth; H = innerHeight; u = Math.min(W / 1.42, H); w = W / u; sc.size(W, H, u); sprites = null; dirty = true; }
  const dep = s => (s % 2 ? W : H) / u / 2;
  function world(s, x, y, z = 0) { const a = -ANG[s], c = Math.cos(a), d = Math.sin(a), q = y - dep(s), k = 1 - z / sc.D; return { x: (x * c - q * d) * k, y: (x * d + q * c) * k, z, rot: a }; } // k gleicht die Perspektive aus
  function local(s, p) { const X = (p.x - W / 2) / u, Y = (H / 2 - p.y) / u, a = -ANG[s], c = Math.cos(a), d = Math.sin(a); return { x: X * c + Y * d, y: -X * d + Y * c + dep(s) }; }
  const seatOf = p => { for (let s = 0; s < 4; s++) { const q = local(s, p); if (Math.abs(q.x) < 0.42 && q.y < 0.306 && q.y > -0.01) return { s, q }; } return null; };

  // ---------- Spielregeln ----------
  const active = () => pl.filter(p => p.on), stakeOf = p => [...p.bets.values()].reduce((a, b) => a + b.sum, 0);
  function note(p, s, d = 2.2) { p.note = s; p.noteT = d; }
  function put(p, bet, v, quiet) {
    if (p.bank < v) { if (!quiet) { note(p, p.bank ? 'So viel hast du nicht mehr' : 'Dein Geld ist gesetzt'); SFX.bad(); } return false; }
    const b = p.bets.get(bet.id) || { bet, sum: 0 }; b.sum += v; p.bets.set(bet.id, b); p.order.push([bet.id, v]); p.bank -= v; dirty = true; return true;
  }
  function undo(p) { const o = p.order.pop(); if (!o) return SFX.bad(); const b = p.bets.get(o[0]); b.sum -= o[1]; if (b.sum <= 0) p.bets.delete(o[0]); p.bank += o[1]; dirty = true; SFX.lift(); }
  function clear(p) { p.bank += stakeOf(p); p.bets.clear(); p.order = []; dirty = true; SFX.rake(3); }
  function again(p) {
    if (p.bets.size) { const s = stakeOf(p); if (s > p.bank) { note(p, 'Zum Verdoppeln fehlt Geld'); return SFX.bad(); } for (const b of [...p.bets.values()]) put(p, b.bet, b.sum); note(p, 'Einsatz verdoppelt'); return SFX.pay(4); }
    if (!p.last) { note(p, 'Noch kein Einsatz zum Wiederholen'); return SFX.bad(); }
    if (p.last.reduce((a, b) => a + b.sum, 0) > p.bank) { note(p, 'Dafür fehlt Geld'); return SFX.bad(); }
    for (const b of p.last) put(p, b.bet, b.sum); note(p, 'Wie eben gesetzt'); SFX.pay(4);
  }
  function done(p) {
    p.ready = !p.ready; if (!p.ready) return SFX.lift(); SFX.ready();
    if (!timer && active().some(q => !q.ready && !q.pause)) timer = WAIT; check();
  }
  function check() { const a = active(); if (a.length && a.every(p => p.ready || p.pause)) { if (a.some(p => p.bets.size)) spin(); else { a.forEach(p => { p.ready = false; note(p, 'Mindestens einer muss setzen', 3); }); timer = 0; SFX.bad(); } } }
  function join(p) { Object.assign(p, { on: true, bank: START, loan: 0, ready: false, idle: 0, pause: false, shown: START, last: null, best: 0 }); p.bets.clear(); p.order = []; dirty = true; SFX.pay(8); }
  function begin() { state = 'bet'; round = 1; hist = []; timer = 0; result = null; store.set({ rounds }); wheel.rest = null; SFX.bell(); say('Bitte das Spiel zu machen.'); }
  function spin() {
    state = 'spin'; t = 0; sent = 0; timer = 0; result = null; ptr.clear(); SFX.bell(); say('Nichts geht mehr.'); Snd.duck(true); wheel.rest = null;
    for (const p of active()) { p.stake = stakeOf(p); p.win = 0; if (p.stake) { p.last = [...p.bets.values()].map(b => ({ bet: b.bet, sum: b.sum })); p.idle = 0; p.pause = false; } else if (++p.idle >= 2) p.pause = true; }
  }
  function landed() {
    const n = ORDER[wheel.index]; result = n; hist.unshift(n); hist.length = Math.min(hist.length, 12); state = 'show'; t = 0; Snd.roll(0); sc.flash = 0.5;
    for (const p of active()) { p.win = 0; for (const b of p.bets.values()) p.win += returns(b.bet, b.sum, n); p.best = Math.max(p.best, p.win - p.stake); }
    say(n === 0 ? 'Zero.' : `${n}. ${isRed(n) ? 'Rot' : 'Schwarz'}, ${n % 2 ? 'ungerade' : 'gerade'}.`);
  }
  // Jetons fliegen: Verlorenes zur Bank, Gewinne von der Bank und dann zum Spieler
  function fly(d, a, b, t0, dur, s0 = 1, s1 = 1, keep = false) { flights.push({ d, a, b, t0, dur, s0, s1, keep }); }
  const stackAt = (s, bet, i) => { const q = world(s, bet.x, bet.y, 0); return { x: q.x, y: q.y, z: i * CHIP_H, rot: q.rot }; };
  function payout() {
    state = 'pay'; t = 0; flights = []; const bank = { x: 0, y: 0, z: 0.09, rot: 0 }; let lost = 0, won = 0;
    for (const p of active()) for (const b of p.bets.values()) {
      const r = returns(b.bet, b.sum, result), chips = toChips(b.sum).slice(0, 12), home = i => { const q = world(p.s, -0.32 + (i % 3) * 0.004, CY, RAIL_Z + 0.01); return q; };
      if (!r) { chips.forEach((d, i) => { lost++; fly(d, stackAt(p.s, b.bet, i), bank, 0.7 + i * 0.02, 0.55, 1, 0.5); }); continue; }
      const half = r < b.sum; chips.forEach((d, i) => { if (half && i >= chips.length / 2) { lost++; fly(d, stackAt(p.s, b.bet, i), bank, 0.7, 0.55, 1, 0.5); } else fly(d, stackAt(p.s, b.bet, i), home(i), 2.7 + i * 0.03, 0.6, 1, 1.3); });
      if (r > b.sum) toChips(r - b.sum).slice(0, 12).forEach((d, i) => { won++; const q = world(p.s, b.bet.x + CHIP_R * 1.5, b.bet.y + CHIP_R * 1.5), m = { x: q.x, y: q.y, z: i * CHIP_H, rot: q.rot }, t0 = 1.35 + i * 0.05; fly(d, bank, m, t0, 0.55, 0.5, 1, 2.75 + i * 0.03); fly(d, m, home(i), 2.75 + i * 0.03, 0.6, 1, 1.3); });
    }
    if (lost) setTimeout(() => !dead && SFX.rake(lost), 700); if (won) setTimeout(() => !dead && SFX.pay(won), 1500);
    for (const p of active()) { p.bets.clear(); p.order = []; } dirty = true;
    const best = Math.max(0, ...active().map(p => p.win - p.stake)); setTimeout(() => { if (dead) return; if (best > 0) SFX.win(best >= 300); else if (active().some(p => p.stake)) SFX.lose(); }, 900);
  }
  function credit() { for (const p of active()) p.bank += p.win; }
  function nextRound() {
    flights = []; dirty = true; Snd.duck(false); for (const p of pl) { p.ready = false; p.stake = p.win = 0; }
    if (rounds && round >= rounds) { state = 'end'; t = 0; SFX.win(true); say('Das Spiel ist aus. Die Kasse wird gezählt.'); return; } round++; state = 'bet'; timer = 0; say('Bitte das Spiel zu machen.');
  }
  // Spielstand: Geld, Einsätze und Runde. Ist die Zahl schon gefallen, wird sie vorher abgerechnet; rollt die Kugel noch, liegen die Einsätze wieder auf dem Tisch.
  const running = () => state !== 'lobby' && state !== 'end';
  function save() {
    const open = state === 'bet' || state === 'spin', paid = state === 'pay' && rolled, over = !open && rounds && round >= rounds;
    return { rounds, round: open || over ? round : round + 1, hist, over, pl: pl.map(p => ({ on: p.on, bank: p.bank + (open || paid ? 0 : p.win), loan: p.loan, chip: p.chip, bets: open ? p.bets : new Map(), order: open ? p.order : [], last: p.last, best: p.best, idle: p.idle, pause: p.pause })) };
  }
  function load(o) { rounds = o.rounds; round = o.round; hist = o.hist; result = null; timer = 0; pl.forEach((p, i) => { Object.assign(p, o.pl[i], { ready: false, win: 0, stake: 0 }); p.shown = p.bank; }); state = o.over ? 'end' : 'bet'; t = 0; dirty = true; }
  const worth = p => p.bank - p.loan;

  // ---------- Berührung ----------
  const btnIn = (q, b, y = CY, hh = 0.034) => Math.abs(q.x - b[0]) < b[1] / 2 + 0.003 && Math.abs(q.y - y) < hh;
  const muteAt = () => ({ x: W - 0.155 * u, y: CY * u }), side = k => ({ x: W / 2 + k * ((dep(1) - 0.3 + BOWL) / 2 + 0.004) * u, y: H / 2 });
  function boxHit(p, c, bx) { const a = ANG[seat], dx = (p.x - c.x) / u, dy = (p.y - c.y) / u, x = dx * Math.cos(a) + dy * Math.sin(a), y = -dx * Math.sin(a) + dy * Math.cos(a); return Math.abs(x - bx[0]) < bx[2] / 2 && Math.abs(y - bx[1]) < bx[3] / 2; }
  const OPT = [[10, '10 Runden'], [20, '20 Runden'], [0, 'Ohne Ende']], optBox = i => [0, -0.05 + i * 0.066, 0.23, 0.056], GO = [0, 0.072, 0.24, 0.09];
  function down(p) {
    Snd.start(); const m = muteAt(); if (Math.hypot(p.x - m.x, p.y - m.y) < 0.045 * u) { Snd.music(!Snd.musicOn); store.set({ mus: Snd.musicOn }); return; }
    if (state === 'end') { if (t > 1.5) { state = 'lobby'; for (const q of pl) q.on = false; dirty = true; SFX.tap(); } return; }
    if (state === 'lobby') {
      for (let i = 0; i < 3; i++) if (boxHit(p, side(-1), optBox(i))) { rounds = OPT[i][0]; SFX.tap(); return; }
      if (boxHit(p, side(1), GO)) { if (active().length) begin(); else SFX.bad(); return; }
    }
    const h = seatOf(p); if (!h) return; const a = pl[h.s], q = h.q;
    if (state === 'lobby') { if (a.on) { a.on = false; dirty = true; SFX.lift(); } else join(a); return; }
    if (state !== 'bet') return; if (!a.on) { join(a); return; } if (a.pause) { a.pause = false; a.idle = 0; SFX.tap(); return; }
    if (q.y < RAIL) {
      if (btnIn(q, BTN.done)) { if (!a.bank && !a.bets.size) { a.bank += LOAN; a.loan += LOAN; note(a, `Kredit von der Bank: ${eur(LOAN)}`, 3); SFX.pay(6); return; } return done(a); }
      if (a.ready) { note(a, 'Tippe auf „Bereit“, um noch zu ändern'); return SFX.bad(); }
      if (btnIn(q, BTN.undo)) return undo(a); if (btnIn(q, BTN.clear)) return clear(a); if (btnIn(q, BTN.again)) return again(a);
      for (let i = 0; i < DENOMS.length; i++) if (Math.abs(q.x - RACK(i)) < (i === PI ? 0.034 : 0.0255)) { a.chip = i; dirty = true; SFX.lift(); return; } return;
    }
    if (a.ready) { note(a, 'Tippe auf „Bereit“, um noch zu ändern'); return SFX.bad(); }
    ptr.set(p.id, { s: h.s, bet: betAt(q.x, q.y) });
  }
  function move(p) { const k = ptr.get(p.id); if (!k) return; const q = local(k.s, p); k.bet = betAt(q.x, q.y); }
  function up(p) { const k = ptr.get(p.id); ptr.delete(p.id); if (!k || !k.bet || state !== 'bet' || pl[k.s].ready) return; if (put(pl[k.s], k.bet, DENOMS[pl[k.s].chip])) SFX.chip(); }

  // ---------- Ablauf ----------
  // Schärfe der Nahaufnahme passt sich an die Grafikleistung an. Maßstab ist der Bildtakt am ruhenden Tisch: Ein 4K-Bildschirm mit 30 Bildern je Sekunde ist kein Zeichen für zu wenig Leistung.
  let fT = 0, fN = 0, good = 0, warm = 1, maxQ = QUAL.length - 1, prev = performance.now(), beat = 1 / 30, near = false;
  function perf(dt) {
    const z = sc.zoom === 1; if (z !== near) { near = z; fT = fN = 0; warm = 0.4; } if (document.hidden || dt > 0.4) { fT = fN = 0; return; } if (warm > 0) { warm -= dt; return; } fT += dt; fN++; if (fT < 1.2) return; const d = fT / fN; fT = fN = 0;
    if (!z) { beat = clamp(Math.min(beat, d), 1 / 144, 1 / 30); sc.skip = beat > 0.03 ? 1 : 2; return; }
    if (d > Math.max(0.0215, beat * 1.3) && sc.q > 0) { maxQ = sc.q - 1; sc.setQ(d > beat * 2.2 ? Math.max(0, sc.q - 2) : sc.q - 1); good = 0; warm = 0.4; store.set({ q2: sc.q }); } else if (d < Math.max(0.0182, beat * 1.1)) { if (++good >= 3 && sc.q < maxQ) { sc.setQ(sc.q + 1); good = 0; warm = 0.4; store.set({ q2: sc.q }); } } else good = 0;
  }
  function tick(dt) {
    t += dt; for (const p of pl) { p.noteT = Math.max(0, p.noteT - dt); p.shown += (p.bank - p.shown) * Math.min(1, dt * 9); if (Math.abs(p.bank - p.shown) < 0.6) p.shown = p.bank; }
    if (state === 'bet' && timer) { const a = Math.ceil(timer); timer = Math.max(0, timer - dt); if (Math.ceil(timer) !== a && timer < 6) SFX.tick(); if (!timer) { ptr.clear(); if (active().some(p => p.bets.size)) spin(); else check(); } }
    if (state === 'spin') { sc.zoom = Math.min(1, sc.zoom + dt / 1.5); if (!sent && t > 0.9) { sent = 1; SFX.throw(); wheel.launch(); } if (wheel.on) Snd.roll(wheel.phase === 'track' ? Math.hypot(wheel.v.x, wheel.v.y) : 0); }
    wheel.update(dt);
    if (state === 'show' && t > 2.8) { sc.zoom = Math.max(0, sc.zoom - dt / 1.1); if (sc.zoom === 0) { rolled = 0; payout(); } }
    if (state === 'pay') { if (!rolled && t > 2.9) { rolled = 1; credit(); } if (t > 4.4) nextRound(); }
    if (dirty) { chips(); dirty = false; }
    sc.dolly.forEach((o, s) => { const on = pl[s].on && result !== null && state === 'pay'; if (o.visible && !on) strip(s); const fresh = on && !o.visible; o.visible = on; if (on && (t < 0.7 || fresh || o.position.z > 0)) { const r = numRect(result), z = 0.2 * (1 - ease(clamp(t / 0.5, 0, 1))), c = [r[0] + r[2] / 2, r[1] + r[3] / 2], q = world(s, ...c, z), g = world(s, ...c); if (!z) strip(s); o.position.set(q.x, q.y, z); sc.touch(g.x, g.y, 0.07, 0.07, true); } });
    sc.frame(dt, wheel);
  }
  function strip(s) { const q = world(s, 0, 0.155), a = 0.43, b = 0.165; sc.touch(q.x, q.y, s % 2 ? b : a, s % 2 ? a : b); } // Platz neu zeichnen
  const sigs = ['', '', '', ''];
  function chips() {
    const all = [];
    for (const p of pl) {
      const L = []; if (p.on) {
        DENOMS.forEach((d, i) => { const sel = i === p.chip, y = CY + (sel ? 0.006 : 0); for (let k = 0; k < 3; k++) { const q = world(p.s, RACK(i), y, RAIL_Z + k * CHIP_H * 1.2 + (sel ? 0.006 : 0)); L.push({ d, x: q.x, y: q.y, z: q.z, rot: q.rot, s: size(i, sel) }); } });
        for (const b of p.bets.values()) toChips(b.sum).forEach((d, i) => { const q = stackAt(p.s, b.bet, i), j = Math.sin(i * 7.3 + b.bet.x * 90) * 0.0007; L.push({ d, x: q.x + j, y: q.y - j, z: q.z, rot: q.rot + (i ? j * 200 : 0) }); });
      }
      const g = L.map(c => [c.d, c.x.toFixed(4), c.y.toFixed(4), c.z.toFixed(4)].join()).join(';'); if (g !== sigs[p.s]) { sigs[p.s] = g; strip(p.s); } all.push(...L);
    }
    sc.setChips(all);
  }
  // Fliegende Jetons kommen gestochen scharf aus der 2D-Anzeige; ihr Bild wird vom 3D-Jeton auf dem Rand abgenommen
  function grab() {
    const p = active()[0]; if (!p) return; sprites = {}; const f = sc.pw / W;
    DENOMS.forEach((d, i) => { const sel = i === p.chip, z = RAIL_Z + 2 * CHIP_H * 1.2 + (sel ? 0.006 : 0) + CHIP_H * size(i, sel), q = world(p.s, RACK(i), CY + (sel ? 0.006 : 0), z - CHIP_H * size(i, sel)), c = sc.project(q.x, q.y, z), r = ((CHIP_R * size(i, sel) * u * sc.D) / (sc.D - z)) * f, n = Math.ceil(r * 2 * (d === PLAQUE ? PW : 1)), k = document.createElement('canvas'); k.width = k.height = n; const g = k.getContext('2d'); g.beginPath(); if (d === PLAQUE) g.roundRect(n / 2 - r * PW + 0.7, n / 2 - r * PH + 0.7, 2 * r * PW - 1.4, 2 * r * PH - 1.4, r * 0.24); else g.arc(n / 2, n / 2, r - 0.7, 0, 7); g.clip(); g.translate(n / 2, n / 2); g.rotate(-ANG[p.s]); g.drawImage(cv, -c.x * f, -c.y * f); sprites[d] = k; });
  }
  function sprite(f, x, y, z, s, rot) { const c = sc.project(x, y, z), g = sc.project(x + z * 0.25, y - z * 0.34, 0), r = (CHIP_R * s * u * sc.D) / (sc.D - z); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.save(); ctx.translate(g.x + r * 0.06, g.y + r * 0.08); ctx.rotate(-rot); ctx.beginPath(); if (f.d === PLAQUE) ctx.roundRect(-r * PW, -r * PH, 2 * r * PW, 2 * r * PH, r * 0.24); else ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(-rot); const R = f.d === PLAQUE ? r * PW : r; ctx.drawImage(sprites[f.d], -R, -R, 2 * R, 2 * R); ctx.restore(); }
  function fliers() {
    if (!flights.length) return; if (!sprites) grab(); if (!sprites) return;
    for (const f of flights) {
      const k = (t - f.t0) / f.dur; if (k < 0) { if ((f.t0 < 2.7 && f.s0 === 1) || (f.t0 >= 2.7 && t < 2.7 && !flights.some(g => g.keep === f.t0 && g.b === f.a)) || (f.t0 >= 2.7 && t >= 2.7)) sprite(f, f.a.x, f.a.y, f.a.z, 1, f.a.rot); continue; }
      if (k >= 1) { if (f.keep && t < Math.min(f.keep, 2.7)) sprite(f, f.b.x, f.b.y, f.b.z, 1, f.b.rot); continue; }
      const e = k * k * (3 - 2 * k); sprite(f, f.a.x + (f.b.x - f.a.x) * e, f.a.y + (f.b.y - f.a.y) * e, f.a.z + (f.b.z - f.a.z) * e + Math.sin(k * Math.PI) * 0.09, f.s0 + (f.s1 - f.s0) * e, f.b.rot + (1 - k) * -3 * (f.s0 < 1 ? 1 : 0));
    }
  }
  // Leuchtende Felder (in Platz-Koordinaten, wird in atSeat gezeichnet)
  function glow(s) {
    const rect = (r, k) => { ctx.fillStyle = `rgba(255,226,130,${k})`; ctx.fillRect(r[0] * u, -(r[1] + r[3]) * u, r[2] * u, r[3] * u); };
    for (const k of ptr.values()) if (k.s === s && k.bet) { for (const n of k.bet.nums) rect(numRect(n), 0.5); if (k.bet.rect) rect(k.bet.rect, 0.5); }
    if (state === 'pay' && result !== null && pl[s].on) { const r = numRect(result), f = 0.5 + 0.5 * Math.sin(t * 9); ctx.strokeStyle = `rgba(255,216,96,${0.45 + 0.55 * f})`; ctx.lineWidth = 0.0045 * u; ctx.strokeRect(r[0] * u, -(r[1] + r[3]) * u, r[2] * u, r[3] * u); }
  }

  // ---------- 2D-Anzeige über dem 3D-Bild ----------
  function text(s, x, y, size, col = '#fff', o = {}) { ctx.font = `${o.w || 800} ${size * u}px ${o.f || SANS}`; if (o.max) { const m = ctx.measureText(s).width / u; if (m > o.max) ctx.font = `${o.w || 800} ${(size * u * o.max) / m}px ${o.f || SANS}`; } ctx.textAlign = o.al || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x * u, y * u); }
  function pill(x, y, W0, H0, r, fill, line) { ctx.beginPath(); ctx.roundRect((x - W0 / 2) * u, (y - H0 / 2) * u, W0 * u, H0 * u, r * u); ctx.fillStyle = fill; ctx.fill(); if (line) { ctx.strokeStyle = line; ctx.lineWidth = 0.002 * u; ctx.stroke(); } }
  function button(x, y, W0, H0, label, on = true, a = '#f6d88a', b = '#c08a2c', tc = '#2a1505', size = 0.024) { ctx.save(); if (!on) ctx.globalAlpha *= 0.38; pill(x, y + 0.003, W0, H0, 0.012, 'rgba(0,0,0,.45)'); const g = ctx.createLinearGradient(0, (y - H0 / 2) * u, 0, (y + H0 / 2) * u); g.addColorStop(0, a); g.addColorStop(1, b); pill(x, y, W0, H0, 0.012, g, 'rgba(255,240,200,.55)'); text(label, x, y + 0.001, size, tc, { max: W0 * 0.88 }); ctx.restore(); }
  function atSeat(s, f) { ctx.save(); const a = ANG[s], d = dep(s) * u; ctx.translate(W / 2 - Math.sin(a) * d, H / 2 + Math.cos(a) * d); ctx.rotate(a); f(); ctx.restore(); }
  function num(n, x, y, r) { ctx.beginPath(); ctx.arc(x * u, y * u, r * u, 0, 7); ctx.fillStyle = HEX[colorOf(n)]; ctx.fill(); ctx.strokeStyle = '#e6c266'; ctx.lineWidth = r * 0.09 * u; ctx.stroke(); text(String(n), x, y + r * 0.06, r * 1.15, '#fff6dc', { f: SERIF }); }
  function seatUI(p) {
    const s = p.s;
    if (!p.on) { if (state === 'pay') return; pill(0, -(TB.y0 + TB.top) / 2, 0.82, TB.top - TB.y0 + 0.01, 0.012, 'rgba(0,0,0,.5)'); button(0, -0.19, 0.32, 0.085, 'Mitspielen', true, '#fff', '#d8d8d8', '#14202a', 0.036); text(`Startgeld ${eur(START)} (Spielgeld)`, 0, -0.125, 0.021, '#ffe9b8', { w: 700 }); return; }
    pill(-0.327, -CY, 0.14, 0.066, 0.012, 'rgba(12,6,3,.78)', COL[s]); text(eur(p.shown), -0.327, -CY - 0.0085, 0.03, '#ffe9a8', { max: 0.128, f: SERIF }); const st = state === 'pay' ? p.stake : stakeOf(p);
    text(p.loan ? `Kredit ${eur(p.loan)}` : st ? `Einsatz ${eur(st)}` : NAME[s], -0.327, -CY + 0.0185, 0.0165, p.loan ? '#ff9d8a' : COL[s], { max: 0.128, w: 700 });
    if (state === 'lobby') { pill(0, -(TB.y0 + TB.top) / 2, 0.82, TB.top - TB.y0 + 0.01, 0.012, 'rgba(0,0,0,.35)'); button(0, -0.19, 0.32, 0.085, 'Dabei ✓', true, COL[s], COL[s], '#fff', 0.036); return; }
    ctx.beginPath(); if (p.chip === PI) ctx.roundRect((RACK(PI) - 0.0375) * u, -(CY + 0.006 + 0.029) * u, 0.075 * u, 0.058 * u, 0.008 * u); else ctx.arc(RACK(p.chip) * u, -(CY + 0.006) * u, 0.0283 * u, 0, 7); ctx.strokeStyle = '#ffe28a'; ctx.lineWidth = 0.0035 * u; ctx.stroke();
    if (state === 'bet') {
      if (p.pause) { pill(0, -(TB.y0 + TB.top) / 2, 0.82, TB.top - TB.y0 + 0.01, 0.012, 'rgba(0,0,0,.6)'); text('Pause', 0, -0.21, 0.04, '#fff'); text('Zum Weiterspielen antippen', 0, -0.165, 0.024, '#ffe9b8', { w: 700 }); return; }
      const e = !p.ready, has = p.bets.size > 0; button(BTN.undo[0], -CY, BTN.undo[1], 0.056, '↶', e && has, '#6a5a4a', '#2c221a', '#fff', 0.034); button(BTN.clear[0], -CY, BTN.clear[1], 0.056, '✕', e && has, '#6a5a4a', '#2c221a', '#fff', 0.028); button(BTN.again[0], -CY, BTN.again[1], 0.056, has ? '×2' : '↻', e && (has || !!p.last), '#6a5a4a', '#2c221a', '#fff', has ? 0.026 : 0.034);
      if (!p.bank && !has) button(BTN.done[0], -CY, BTN.done[1], 0.062, 'Neuer Kredit', true, '#ff9d8a', '#c23a28', '#fff'); else if (p.ready) button(BTN.done[0], -CY, BTN.done[1], 0.062, 'Bereit ✓', true, '#4ade80', '#15803d', '#fff', 0.028); else button(BTN.done[0], -CY, BTN.done[1], 0.062, (has ? 'Fertig' : 'Aussetzen') + (timer ? ` ${Math.ceil(timer)}` : ''), true, timer && timer < 10 ? '#ffb46a' : undefined, timer && timer < 10 ? '#d8541c' : undefined, undefined, 0.028);
      for (const b of p.bets.values()) if (toChips(b.sum).length > 1) { ctx.save(); ctx.font = `800 ${0.0125 * u}px ${SANS}`; const m = ctx.measureText(b.sum.toLocaleString('de-DE')).width / u + 0.01, lo = b.sum >= PLAQUE ? CHIP_R * PH : CHIP_R; pill(b.bet.x, -b.bet.y + lo + 0.003, m, 0.0165, 0.006, 'rgba(0,0,0,.82)'); text(b.sum.toLocaleString('de-DE'), b.bet.x, -b.bet.y + lo + 0.0035, 0.0125, '#ffe9a8'); ctx.restore(); }
      for (const k of ptr.values()) if (k.s === s && k.bet) { const m = `${k.bet.name}   ${k.bet.pay} : 1`; ctx.font = `800 ${0.026 * u}px ${SANS}`; const l = ctx.measureText(m).width / u + 0.04; pill(0, -TB.top - 0.028, l, 0.046, 0.023, 'rgba(10,5,2,.9)', '#e6c266'); text(m, 0, -TB.top - 0.028, 0.026, '#ffe9a8'); }
    }
    if (state === 'pay' && t > 0.5) {
      const d = p.win - p.stake, k = clamp((t - 0.5) * 4, 0, 1), tx = !p.stake ? 'Ausgesetzt' : d > 0 ? `Gewonnen  +${eur(d)}` : d === 0 ? 'Einsatz zurück' : p.win && result === 0 ? `Zero: halber Einsatz zurück  −${eur(-d)}` : `Verloren  −${eur(-d)}`; ctx.globalAlpha *= k;
      ctx.font = `800 ${0.034 * u}px ${SANS}`; const l = ctx.measureText(tx).width / u + 0.06; pill(0, -TB.top - 0.03, l, 0.058, 0.029, d > 0 ? 'rgba(8,90,45,.95)' : 'rgba(20,10,6,.9)', d > 0 ? '#ffe28a' : '#8a7350'); text(tx, 0, -TB.top - 0.03, 0.034, d > 0 ? '#fff3c0' : '#e8dcc8');
    } else if (p.noteT > 0) { ctx.globalAlpha *= clamp(p.noteT * 2, 0, 1); ctx.font = `700 ${0.024 * u}px ${SANS}`; const l = ctx.measureText(p.note).width / u + 0.04; pill(0, -TB.top - 0.028, l, 0.044, 0.022, 'rgba(10,5,2,.9)', COL[s]); text(p.note, 0, -TB.top - 0.028, 0.024, '#fff', { w: 700 }); }
  }
  function sides() {
    if (state === 'lobby') {
      for (const k of [-1, 1]) {
        const c = side(k); ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(ANG[seat]); pill(0, 0, 0.29, 0.29, 0.02, 'rgba(10,6,3,.82)', '#e6c266');
        if (k < 0) { text('Wie lange?', 0, -0.112, 0.028, '#ffe9a8', { f: SERIF }); OPT.forEach(([n, l], i) => { const b = optBox(i), on = rounds === n; button(b[0], b[1], b[2], b[3], l, true, on ? '#f6d88a' : '#5a4a3c', on ? '#c08a2c' : '#2c221a', on ? '#2a1505' : '#fff', 0.026); }); }
        else { const n = active().length; text('Roulette', 0, -0.104, 0.04, '#ffe9a8', { f: SERIF }); text(n ? `${n} ${n > 1 ? 'Spieler sind' : 'Spieler ist'} dabei` : 'Wer spielt mit?', 0, -0.055, 0.022, '#fff', { w: 700 }); text('Nur Spielgeld, kein echtes Geld', 0, -0.022, 0.016, '#cbb98a', { w: 600 }); button(GO[0], GO[1], GO[2], GO[3], 'Spiel starten', n > 0, '#4ade80', '#15803d', '#fff', 0.034); }
        ctx.restore();
      } return;
    }
    // Letzte Zahlen für jede Tischseite lesbar
    for (const k of [-1, 1]) {
      const c = side(k), a = k < 0 ? 0 : Math.PI; ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(a); pill(0, 0, 0.27, 0.27, 0.018, 'rgba(8,6,4,.78)', '#b8924a');
      for (let j = 0; j < 2; j++) { ctx.save(); ctx.rotate((j * Math.PI) / 2); text(rounds ? `Runde ${round} / ${rounds}` : `Runde ${round}`, 0.02 - j * 0.04, 0.062, 0.0165, '#d8c08a', { w: 700 }); const h = hist.slice(0, 6); if (!h.length) text('Letzte Zahlen', 0.02 - j * 0.04, 0.102, 0.02, 'rgba(255,240,200,.45)', { w: 700 }); h.forEach((n, i) => { const x = (j ? -0.106 : -0.07) + i * 0.0365; num(n, x, 0.102, i ? 0.0155 : 0.018); }); ctx.restore(); }
      if (hist.length) { ctx.save(); ctx.translate(0.045 * u, -0.045 * u); ctx.rotate(Math.PI / 4); num(hist[0], 0, 0, 0.055); ctx.restore(); } ctx.restore();
    }
  }
  function draw() {
    sc.render(); ctx.clearRect(0, 0, W, H); const k = clamp(1 - sc.zoom * 6, 0, 1); if (state === 'pay') fliers();
    if (k > 0 && state !== 'end') { ctx.save(); ctx.globalAlpha = k; for (const p of pl) { ctx.save(); atSeat(p.s, () => { glow(p.s); seatUI(p); }); ctx.restore(); } sides(); ctx.restore(); }
    const z = clamp(sc.zoom * 3 - 1.4, 0, 1);
    if (z > 0) for (const p of pl) atSeat(p.s, () => {
      ctx.globalAlpha = z;
      if (state === 'spin') { const s = t < 3.5 ? 'Nichts geht mehr' : p.on ? (p.stake ? `Dein Einsatz ${eur(p.stake)}` : 'Du setzt aus') : ''; if (s) { ctx.font = `800 ${0.034 * u}px ${SERIF}`; const l = ctx.measureText(s).width / u + 0.07; pill(0, -0.05, l, 0.06, 0.03, 'rgba(10,5,2,.8)', p.on ? COL[p.s] : '#8a7350'); text(s, 0, -0.049, 0.034, '#ffe9a8', { f: SERIF }); } }
      else if (result !== null) {
        const n = result, k2 = ease(clamp(t / 0.35, 0, 1)); ctx.globalAlpha = z * k2; pill(0, -0.078, 0.52, 0.116, 0.02, 'rgba(10,5,2,.9)', '#e6c266'); num(n, -0.19, -0.078, 0.046 * (0.6 + 0.4 * k2)); text(n === 0 ? 'Zero' : isRed(n) ? 'Rot' : 'Schwarz', 0.05, -0.1, 0.04, '#ffe9a8', { f: SERIF });
        const d = p.win - p.stake; text(n === 0 ? 'Die Bank gewinnt' : `${n % 2 ? 'Ungerade' : 'Gerade'} · ${n < 19 ? '1 – 18' : '19 – 36'}${p.on && p.stake ? ` · ${d > 0 ? '+' : d < 0 ? '−' : '±'}${eur(Math.abs(d))}` : ''}`, 0.05, -0.052, 0.024, p.on && p.stake && d > 0 ? '#7df0a4' : '#fff', { w: 700, max: 0.37 });
      }
    });
    if (state === 'end') {
      const L = active().sort((a, b) => worth(b) - worth(a)); ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(0, 0, W, H); const top = L.filter(p => worth(p) === worth(L[0]));
      for (const p of L) atSeat(p.s, () => { pill(0, -0.16, 0.6, 0.27, 0.02, 'rgba(12,6,3,.94)', COL[p.s]); const f = top.includes(p); text(L.length === 1 ? 'Kasse!' : f ? (top.length > 1 ? 'Gleichstand!' : 'Gewonnen!') : `${L.indexOf(p) + 1}. Platz`, 0, -0.262, 0.042, f ? '#ffe28a' : '#fff', { f: SERIF }); L.forEach((q, i) => { const y = -0.212 + i * 0.036; text(`${i + 1}. ${NAME[q.s]}${q.s === p.s ? ' (du)' : ''}`, -0.26, y, 0.026, COL[q.s], { al: 'left' }); text(eur(worth(q)), 0.26, y, 0.026, '#fff', { al: 'right' }); }); text(p.best > 0 ? `Dein bester Gewinn: ${eur(p.best)}   ·   Antippen: neues Spiel` : 'Antippen: neues Spiel', 0, -0.05, 0.018, '#cbb98a', { w: 700, max: 0.55 }); });
    }
    const m = muteAt(); ctx.save(); ctx.globalAlpha = Snd.musicOn ? 0.95 : 0.45; ctx.beginPath(); ctx.arc(m.x, m.y, 0.026 * u, 0, 7); ctx.fillStyle = 'rgba(0,0,0,.5)'; ctx.fill(); ctx.translate(m.x, m.y); text('♪', 0, 0.001, 0.034, '#ffe9a8'); if (!Snd.musicOn) { ctx.strokeStyle = '#ff8a70'; ctx.lineWidth = 0.004 * u; ctx.beginPath(); ctx.moveTo(-0.016 * u, 0.016 * u); ctx.lineTo(0.016 * u, -0.016 * u); ctx.stroke(); } ctx.restore();
  }
  resize(); if (st0) load(st0); Snd.start();
  return {
    running, save,
    resize, down, move, up, draw, tick, sc, wheel, pl, get state() { return state; }, get result() { return result; },
    set rounds(v) { rounds = v; }, world,
    update() { const n = performance.now(), d = (n - prev) / 1000; prev = n; perf(d); tick(Math.min(0.05, d)); },
    destroy() { if (dead) return; dead = true; Snd.stop(); sc.dispose(); cv.remove(); },
  };
}
window.Roulette3D = { create };
