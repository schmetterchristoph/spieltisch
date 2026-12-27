// Maße, Setzfelder und Auszahlungen. Alle Längen in "u" (kurze Bildschirmseite = 1).
// Platz-Koordinaten: x nach rechts, y vom Spieler weg, Nullpunkt = Mitte der Tischkante.
export const ORDER = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
const REDS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
export const isRed = n => REDS.has(n);
export const colorOf = n => (n === 0 ? 'green' : isRed(n) ? 'red' : 'black');
export const RAIL = 0.085;
export const PLAQUE = 10000, PW = 1.5, PH = 1.15; // eckige Goldplakette, halbe Maße in Jeton-Radien
export const DENOMS = [1, 5, 25, 100, 500, 1000, PLAQUE];
// Tableau: Null links, zwölf Spalten, rechts die Kolonnen; vorne Dutzende und einfache Chancen
export const TB = { x0: -0.4, zw: 0.055, cw: 0.0575, rw: 0.046, oh: 0.033, y0: 0.092 };
TB.gx = TB.x0 + TB.zw; TB.gy = TB.y0 + 2 * TB.oh; TB.top = TB.gy + 3 * TB.rw; TB.gr = TB.gx + 12 * TB.cw; TB.x1 = TB.gr + TB.zw;
export const NUMS = Array.from({ length: 36 }, (_, i) => i + 1);
export const at = (c, r) => c * 3 + r + 1; // Spalte 0–11, Reihe 0–2 (0 = beim Spieler)
const range = (a, b) => NUMS.filter(n => n >= a && n <= b);
export const EVEN = [
  { id: 'low', label: '1 – 18', nums: range(1, 18) },
  { id: 'even', label: 'GERADE', nums: NUMS.filter(n => n % 2 === 0) },
  { id: 'red', label: 'ROT', nums: NUMS.filter(isRed) },
  { id: 'black', label: 'SCHWARZ', nums: NUMS.filter(n => !isRed(n)) },
  { id: 'odd', label: 'UNGERADE', nums: NUMS.filter(n => n % 2) },
  { id: 'high', label: '19 – 36', nums: range(19, 36) },
];
export function numRect(n) {
  if (n === 0) return [TB.x0, TB.gy, TB.zw, 3 * TB.rw];
  const c = Math.floor((n - 1) / 3), r = (n - 1) % 3;
  return [TB.gx + c * TB.cw, TB.gy + r * TB.rw, TB.cw, TB.rw];
}
const mid = ([x, y, w, h]) => [x + w / 2, y + h / 2];
function mk(id, name, nums, pay, x, y, rect) { return { id, name, nums, pay, x, y, rect }; }
export const straight = n => mk('n' + n, n === 0 ? 'Zero' : `Zahl ${n}`, [n], 35, ...mid(numRect(n)));
// Welches Feld liegt unter dem Finger? Kanten und Kreuzungen ergeben Kombinationen.
export function betAt(x, y) {
  const T = TB;
  if (x < T.x0 || x > T.x1 || y < T.y0 || y > T.top + 0.012) return null;
  const gx = (x - T.gx) / T.cw, gy = (y - T.gy) / T.rw, EX = 0.2, EY = 0.22;
  if (gy < -EY * 0.8) {
    if (x < T.gx || x > T.gr) return null;
    if (y >= T.y0 + T.oh) {
      const i = Math.min(2, Math.floor(gx / 4)), rect = [T.gx + i * 4 * T.cw, T.y0 + T.oh, 4 * T.cw, T.oh];
      return mk('d' + i, `${i + 1}. Dutzend`, range(i * 12 + 1, i * 12 + 12), 2, ...mid(rect), rect);
    }
    const i = Math.min(5, Math.floor(gx / 2)), e = EVEN[i], rect = [T.gx + i * 2 * T.cw, T.y0, 2 * T.cw, T.oh];
    return mk('e' + e.id, e.label, e.nums, 1, ...mid(rect), rect);
  }
  const row = Math.max(0, Math.min(2, Math.floor(gy)));
  if (gx > 12) {
    const rect = [T.gr, T.gy + row * T.rw, T.zw, T.rw];
    return mk('k' + row, `Kolonne ${row + 1}`, NUMS.filter(n => (n - 1) % 3 === row), 2, ...mid(rect), rect);
  }
  const vl = Math.round(gx), nearV = Math.abs(gx - vl) < EX && vl < 12, hl = Math.round(gy), nearH = Math.abs(gy - hl) < EY;
  const lx = T.gx + vl * T.cw, ly = T.gy + hl * T.rw, inner = hl > 0 && hl < 3;
  if (nearV && vl === 0) {
    if (nearH && inner) return mk('t' + hl, `Drei Zahlen 0 · ${hl} · ${hl + 1}`, [0, hl, hl + 1], 11, lx, ly);
    if (nearH) return mk('v0', 'Die ersten vier 0 · 1 · 2 · 3', [0, 1, 2, 3], 8, lx, T.gy);
    return mk('s0-' + (row + 1), `Zwei Zahlen 0 · ${row + 1}`, [0, row + 1], 17, lx, T.gy + (row + 0.5) * T.rw);
  }
  if (gx < 0) return straight(0);
  if (nearV) {
    if (nearH && inner) {
      const a = at(vl - 1, hl - 1), n = [a, a + 1, a + 3, a + 4];
      return mk('c' + a, `Vier Zahlen ${n.join(' · ')}`, n, 8, lx, ly);
    }
    if (nearH) { const a = at(vl - 1, 0); return mk('x' + a, `Sechs Zahlen ${a} – ${a + 5}`, range(a, a + 5), 5, lx, T.gy); }
    const a = at(vl - 1, row);
    return mk(`s${a}-${a + 3}`, `Zwei Zahlen ${a} · ${a + 3}`, [a, a + 3], 17, lx, T.gy + (row + 0.5) * T.rw);
  }
  const c = Math.max(0, Math.min(11, Math.floor(gx))), cx = T.gx + (c + 0.5) * T.cw;
  if (nearH && inner) { const a = at(c, hl - 1); return mk(`s${a}-${a + 1}`, `Zwei Zahlen ${a} · ${a + 1}`, [a, a + 1], 17, cx, ly); }
  if (nearH && hl === 0) { const a = at(c, 0); return mk('q' + a, `Drei Zahlen ${a} · ${a + 1} · ${a + 2}`, [a, a + 1, a + 2], 11, cx, T.gy); }
  return straight(at(c, row));
}
// Was kommt zurück (Einsatz eingeschlossen)? Bei Zero gibt es auf einfache Chancen den halben Einsatz zurück.
export function returns(bet, stake, n) {
  if (bet.nums.includes(n)) return stake * (bet.pay + 1);
  return n === 0 && bet.pay === 1 ? Math.ceil(stake / 2) : 0;
}
export function toChips(v, max = 12) {
  const out = [];
  for (const d of [...DENOMS].reverse()) while (v >= d && out.length < max) { out.push(d); v -= d; }
  return out;
}
