// Prüft ohne Grafik: jede Strecke ist schaffbar, Inseln und Arenen funktionieren, Gitter speichert verlustfrei.
import { DT, Char, crowd } from '../src/physics.js';
import { COURSES, crumbleWorld, colorWorld, starWorld, buildWorld, B } from '../src/worlds.js';
import { courseBot, crumbleBot, starBot } from '../src/bots.js';
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FEHLER ') + m); if (!c) bad++; };
for (const C of COURSES) {
  const w = C.make(), res = []; ok(w.ext < 40, `${C.name}: halbe Ausdehnung ${w.ext.toFixed(1)} m`);
  for (let i = 0; i < w.way.length; i++) for (let j = i + 2; j < w.way.length; j++) { const a = w.way[i].s, b = w.way[j].s; if (Math.abs(a.x - b.x) < a.hx + b.hx + 0.6 && Math.abs(a.z - b.z) < a.hz + b.hz + 0.6 && Math.abs(a.y - b.y) < 3) ok(false, `${C.name}: Plattform ${i} und ${j} stoßen zusammen`); }
  for (let run = 0; run < 6; run++) { const v = C.make(), c = new Char({ spawn: v.start[run % 4] }); c.respawn(); let t = 0, fin = false; const at = {};
    while (t < 400 && !fin) { v.t += run === 0 && t === 0 ? 0 : t === 0 ? run * 0.7 : 0; v.update(DT); courseBot(c, v, DT); const f = c.falls; c.step(v, DT); if (c.falls > f) at[c.wi + 1] = (at[c.wi + 1] || 0) + 1; c.ev.length = 0; const g = c.touch; c.touch = null; if (g && g.wi !== undefined) { c.wi = g.wi; if (g.cp) c.spawn = { x: g.x, y: g.y + g.hy, z: g.z, face: 0 }; fin = !!g.fin; } for (const s of v.solids) if (s.gone && s.fall > 3) { s.gone = false; s.fall = 0; } if (c.dead > 0) { const cp = c.spawn; c.wi = Math.max(0, v.way.findIndex(q => Math.abs(q.s.x - cp.x) <= q.s.hx && Math.abs(q.s.z - cp.z) <= q.s.hz && Math.abs(q.s.y + q.s.hy - cp.y) < 0.1)); } t += DT; }
    res.push(fin ? t.toFixed(0) + 's/' + c.falls : 'NIE bei ' + c.wi + ' ' + JSON.stringify(at)); }
  ok(res.every(r => !r.startsWith('NIE')), `${C.name}: ${w.way.length} Plattformen, Zeit/Stürze: ${res.join('  ')}`);
}
{ const w = crumbleWorld(), cs = w.start.map(s => new Char({ spawn: s, elim: true })); cs.forEach(c => { c.respawn(); c.light = 2; }); let t = 0; const T = []; while (t < 300 && cs.some(c => !c.out)) { w.update(DT); for (const c of cs) if (!c.out) { crumbleBot(c, w, DT); c.step(w, DT); if (c.out) T.push(t.toFixed(0)); } crowd(cs); t += DT; } ok(cs.every(c => c.out) && t > 12, `Bröselboden: ausgeschieden nach ${T.join(', ')} s`); }
{ const w = crumbleWorld(), c = new Char({ spawn: w.start[0], elim: true }); c.respawn(); c.light = 2; let t = 0; while (!c.out && t < 60) { w.update(DT); c.step(w, DT); t += DT; } ok(t > 7, `Bröselboden: Wer nur steht, hält ${t.toFixed(1)} s durch`); }
{ const w = colorWorld(); ok(w.tiles.length === 64, 'Farbalarm: 64 Platten'); }
for (let n = 0; n < 3; n++) { const w = starWorld(), g = w.grid, c = new Char({ spawn: w.start[n] }); c.respawn(); const stars = []; while (stars.length < 60) { const x = Math.floor(Math.random() * 24 - 12) + 0.5, z = Math.floor(Math.random() * 24 - 12) + 0.5, y = g.topAt(x, z); if (y > 1) stars.push({ x, y: y + 0.6, z }); } let got = 0; for (let t = 0; t < 90; t += DT) { w.update(DT); starBot(c, w, stars, DT, 1); c.step(w, DT); for (const s of stars) if (!s.got && Math.hypot(s.x - c.x, s.y - c.y - 0.5, s.z - c.z) < 1) { s.got = true; got++; } } ok(got > 12, `Sterneninsel: Computer findet ${got} Sterne in 90 s, ${c.falls} Mal im Wasser`); }
{ const a = buildWorld(), b = (a.grid.set(5, 6, 7, B.lamp), buildWorld(a.grid.save())); ok(b.grid.get(5, 6, 7) === B.lamp && b.grid.save() === a.grid.save(), 'Bauinsel: Speichern und Laden'); const h = a.ray([0.5, 9, 0.5], [0, -1, 0], 20); ok(h && h.cell[1] === 1 && h.n[1] === 1, 'Bauinsel: Antippen trifft den Boden'); }
process.exit(bad ? 1 : 0);
