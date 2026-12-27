// Prüft Auszahlungen und ob die Kugel fair fällt (Chi-Quadrat über alle 37 Fächer).
import assert from 'node:assert';
import { betAt, returns, TB, ORDER, NUMS, toChips } from '../src/layout.js';
import { Wheel } from '../src/physics.js';
assert.equal(new Set(ORDER).size, 37);
const PAY = { 1: 35, 2: 17, 3: 11, 4: 8, 6: 5, 12: 2, 18: 1 }, seen = new Map();
for (let x = TB.x0; x <= TB.x1; x += 0.0011) for (let y = TB.y0; y <= TB.top; y += 0.0011) {
  const b = betAt(x, y); if (!b) continue; seen.set(b.id, b);
  assert.equal(new Set(b.nums).size, b.nums.length); assert.equal(PAY[b.nums.length], b.pay, b.id);
}
const cnt = {}; for (const b of seen.values()) cnt[b.nums.length] = (cnt[b.nums.length] || 0) + 1;
console.log('Setzmöglichkeiten nach Anzahl Zahlen:', cnt);
assert.deepEqual(cnt, { 1: 37, 2: 60, 3: 14, 4: 23, 6: 11, 12: 6, 18: 6 });
for (const b of seen.values()) {
  let s = 0; for (const n of [0, ...NUMS]) s += returns(b, 10, n);
  assert.equal(s, b.pay === 1 ? 365 : 360, b.id); // Bankvorteil 1/37 bzw. 1/74
}
assert.deepEqual(toChips(12631), [10000, 1000, 1000, 500, 100, 25, 5, 1]);
const n = +process.argv[2] || 3700, c = Array(37).fill(0); let tMax = 0, tMin = 99, sum = 0, hits = {};
for (let i = 0; i < n; i++) { const w = new Wheel(); w.hit = k => (hits[k] = (hits[k] || 0) + 1); w.launch(); while (w.on) w.update(1 / 60); c[w.index]++; tMax = Math.max(tMax, w.t); tMin = Math.min(tMin, w.t); sum += w.t; }
const e = n / 37, chi = c.reduce((a, k) => a + (k - e) ** 2 / e, 0);
console.log(`${n} Würfe, Dauer ${tMin.toFixed(1)}–${tMax.toFixed(1)} s, im Schnitt ${(sum / n).toFixed(1)} s, Chi² ${chi.toFixed(1)} (unter 68 = fair)`);
console.log('Aufpraller je Wurf:', Object.fromEntries(Object.entries(hits).map(([k, v]) => [k, +(v / n).toFixed(1)])));
assert(chi < 68); assert(tMax < 29);
