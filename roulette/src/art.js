// Gemalte Oberflächen: Holz, Filz mit Tableaus, Zahlenkranz, Jetons
import { ORDER, TB, EVEN, NUMS, numRect, isRed, colorOf, RAIL } from './layout.js';
export const SERIF = '"Times New Roman",Cambria,serif';
export const HEX = { red: '#b3131f', black: '#15130f', green: '#0c7a43' };
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); return [c, c.getContext('2d')]; };
export function wood(w = 1024, h = 512, a = '#4a2412', b = '#1f0d06') {
  const [c, g] = cv(w, h), gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(0.5, '#5b2f19'); gr.addColorStop(1, a); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    const y = Math.random() * h, amp = 4 + Math.random() * 14, ph = Math.random() * 6, f = 1 + Math.floor(Math.random() * 3);
    g.strokeStyle = Math.random() < 0.7 ? b : '#8a5230'; g.globalAlpha = 0.05 + Math.random() * 0.2; g.lineWidth = 0.6 + Math.random() * 3; g.beginPath();
    for (let x = 0; x <= w; x += 16) { const yy = y + Math.sin((x / w) * 6.2832 * f + ph) * amp; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke();
  }
  g.globalAlpha = 0.16; g.fillStyle = b; for (let i = 0; i < 2600; i++) g.fillRect(Math.random() * w, Math.random() * h, 5 + Math.random() * 22, 1);
  g.globalAlpha = 1; return c;
}
const noise = s => { const [c, g] = cv(s, s), d = g.createImageData(s, s); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 30; } g.putImageData(d, 0, 0); return c; };
function suit(g, k, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, -s); g.beginPath();
  if (k === 0) { g.moveTo(0, 1); g.bezierCurveTo(-1.6, -0.1, -0.8, -1.2, 0, -0.45); g.bezierCurveTo(0.8, -1.2, 1.6, -0.1, 0, 1); }
  else if (k === 1) { g.moveTo(0, -1); g.lineTo(0.72, 0); g.lineTo(0, 1); g.lineTo(-0.72, 0); }
  else if (k === 2) { g.moveTo(0, -1); g.bezierCurveTo(1.6, 0.1, 0.8, 1, 0.1, 0.4); g.lineTo(0.35, 1); g.lineTo(-0.35, 1); g.lineTo(-0.1, 0.4); g.bezierCurveTo(-0.8, 1, -1.6, 0.1, 0, -1); }
  else { g.arc(0, -0.5, 0.42, 0, 7); g.moveTo(0.9, 0.2); g.arc(0.48, 0.2, 0.42, 0, 7); g.moveTo(-0.06, 0.2); g.arc(-0.48, 0.2, 0.42, 0, 7); g.moveTo(0, 0); g.lineTo(0.35, 1); g.lineTo(-0.35, 1); }
  g.closePath(); g.fill(); g.restore();
}
// Ein Tableau in Platz-Koordinaten zeichnen (g ist so verschoben, dass 1 = u und y nach oben zeigt)
function tableau(g) {
  const line = '#e9dcae', box = (r, col, lw = 0.0016) => { if (col) { g.fillStyle = col; g.fillRect(...r); } g.strokeStyle = line; g.lineWidth = lw; g.strokeRect(...r); };
  const t = (s, x, y, size, col = '#fff8e2', rot = 0, font = SERIF) => { g.save(); g.translate(x, y); g.scale(1, -1); g.rotate(rot); g.scale(0.001, 0.001); g.font = `700 ${size * 1000}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(s, 0, size * 40); g.restore(); };
  for (const n of NUMS) { const r = numRect(n); box(r, HEX[colorOf(n)]); t(String(n), r[0] + r[2] / 2, r[1] + r[3] / 2, 0.029); }
  const [zx, zy, zw, zh] = numRect(0); g.beginPath(); g.moveTo(zx + zw, zy); g.lineTo(zx + zw * 0.45, zy); g.quadraticCurveTo(zx, zy, zx, zy + zh / 2); g.quadraticCurveTo(zx, zy + zh, zx + zw * 0.45, zy + zh); g.lineTo(zx + zw, zy + zh); g.closePath(); g.fillStyle = HEX.green; g.fill(); g.strokeStyle = line; g.lineWidth = 0.0016; g.stroke(); t('0', zx + zw / 2, zy + zh / 2, 0.036);
  for (let r = 0; r < 3; r++) { const y = TB.gy + r * TB.rw; box([TB.gr, y, TB.zw, TB.rw], 'rgba(0,30,18,.45)'); t('2 : 1', TB.gr + TB.zw / 2, y + TB.rw / 2, 0.0165); }
  for (let i = 0; i < 3; i++) { const x = TB.gx + i * 4 * TB.cw; box([x, TB.y0 + TB.oh, 4 * TB.cw, TB.oh], 'rgba(0,30,18,.45)'); t(`${i + 1}. DUTZEND`, x + 2 * TB.cw, TB.y0 + TB.oh * 1.5, 0.0165); }
  EVEN.forEach((e, i) => { const x = TB.gx + i * 2 * TB.cw, col = e.id === 'red' ? HEX.red : e.id === 'black' ? HEX.black : 'rgba(0,30,18,.45)'; box([x, TB.y0, 2 * TB.cw, TB.oh], col); t(e.label, x + TB.cw, TB.y0 + TB.oh / 2, 0.0155); });
  g.strokeStyle = '#d9b65a'; g.lineWidth = 0.003; g.strokeRect(TB.gx, TB.gy, 12 * TB.cw, 3 * TB.rw);
}
// Setzfeld als eigene, für alle vier Plätze gemeinsame Textur: bleibt auch in 4K und in der Nahaufnahme scharf
export const TAB = { w: 0.812, h: TB.top - TB.y0 + 0.008, y: (TB.y0 + TB.top) / 2 };
export function tableauTex(px) {
  const [c, g] = cv(TAB.w * px, TAB.h * px); g.setTransform(px, 0, 0, -px, c.width / 2, c.height / 2 + TAB.y * px); tableau(g); return c;
}
// Kompletter Filz für einen Tisch der Breite w (Höhe 1), px = Pixel je Einheit
export function felt(w, h, px, bowl) {
  const [c, g] = cv(w * px, h * px), n = noise(256); g.fillStyle = '#0b5a36'; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = g.createPattern(n, 'repeat'); g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = 0.05; g.strokeStyle = '#000'; for (let i = 0; i < 5000; i++) { const x = Math.random() * c.width, y = Math.random() * c.height, a = Math.random() * 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); g.stroke(); } g.globalAlpha = 1;
  g.setTransform(px, 0, 0, -px, c.width / 2, c.height / 2);
  // Goldornament rund um den Kessel und in den Ecken
  g.strokeStyle = 'rgba(222,184,92,.75)'; g.fillStyle = 'rgba(222,184,92,.75)';
  for (const [r, l] of [[bowl + 0.012, 0.0022], [bowl + 0.019, 0.001]]) { g.lineWidth = l; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke(); }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const x = sx * (0.4 + w / 2 - TB.top) / 2, y = sy * (h / 2 - RAIL - 0.105); if (w / 2 - TB.top - 0.4 < 0.15) continue; g.lineWidth = 0.0016; g.beginPath(); g.arc(x, y, 0.062, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, 0.068, 0, 7); g.stroke(); for (let k = 0; k < 4; k++) suit(g, k, x + (k % 2 ? 0.024 : -0.024), y + (k > 1 ? 0.024 : -0.024), 0.016); }
  // Lichtkegel der Lampe und weicher Schatten unter dem Kessel
  const sh = g.createRadialGradient(0, 0, bowl * 0.9, 0, 0, bowl * 1.22); sh.addColorStop(0, 'rgba(0,0,0,.75)'); sh.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = sh; g.fillRect(-w / 2, -h / 2, w, h);
  return c;
}
// Streifen im Uhrzeigersinn: Zahlenkranz und Taschen
export function ring() {
  const cw = 110, [c, g] = cv(cw * 37, 128);
  ORDER.forEach((n, i) => { g.fillStyle = HEX[colorOf(n)]; g.fillRect(i * cw, 0, cw, 128); g.fillStyle = '#e6c266'; g.fillRect(i * cw - 1.5, 0, 3, 128); g.save(); g.translate((i + 0.5) * cw, 66); g.scale(0.86, 1); g.font = `700 84px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff6dc'; g.fillText(n, 0, 4); g.restore(); });
  return c;
}
export function pockets() {
  const cw = 28, [c, g] = cv(cw * 37, 64);
  ORDER.forEach((n, i) => { g.fillStyle = HEX[colorOf(n)]; g.fillRect(i * cw, 0, cw, 64); });
  const s = g.createLinearGradient(0, 0, 0, 64); s.addColorStop(0, 'rgba(0,0,0,.6)'); s.addColorStop(0.35, 'rgba(0,0,0,.05)'); s.addColorStop(1, 'rgba(0,0,0,.45)'); g.fillStyle = s; g.fillRect(0, 0, c.width, 64); return c;
}
const CHIP = { 1: ['#e8e2d2', '#2b5fa8', '#26303c'], 5: ['#c3172a', '#fff3e0', '#fff'], 25: ['#0f8a4c', '#fff3e0', '#fff'], 100: ['#1b1b20', '#e8c25a', '#ffe08a'], 500: ['#6a249c', '#ffd8f4', '#fff'], 1000: ['#e08a10', '#fff1c4', '#2c1402'] };
export function chipTop(d) {
  const [a, b, t] = CHIP[d], [c, g] = cv(256, 256), R = 128; g.translate(R, R); g.fillStyle = a; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill();
  g.fillStyle = b; for (let i = 0; i < 8; i++) { g.save(); g.rotate((i * Math.PI) / 4); g.beginPath(); g.arc(0, 0, R, -0.17, 0.17); g.arc(0, 0, R * 0.79, 0.17, -0.17, true); g.fill(); g.restore(); }
  g.strokeStyle = b; g.lineWidth = 4; g.setLineDash([13, 8]); g.beginPath(); g.arc(0, 0, R * 0.7, 0, 7); g.stroke(); g.setLineDash([]); g.lineWidth = 3; g.beginPath(); g.arc(0, 0, R * 0.61, 0, 7); g.stroke();
  const s = g.createRadialGradient(-30, -35, 5, 0, 0, R * 0.6); s.addColorStop(0, 'rgba(255,255,255,.22)'); s.addColorStop(1, 'rgba(0,0,0,.12)'); g.fillStyle = s; g.beginPath(); g.arc(0, 0, R * 0.6, 0, 7); g.fill();
  g.font = `900 ${d > 999 ? 60 : d > 99 ? 74 : d > 9 ? 96 : 110}px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = t; g.fillText(d, 0, 6); return c;
}
export function plaque() {
  const W = 600, H = 460, [c, g] = cv(W, H), l = g.createLinearGradient(0, 0, W, H); for (const [k, a] of [[0, '#f7d774'], [0.3, '#e3ae34'], [0.5, '#fff0b0'], [0.7, '#dca22a'], [1, '#f3cc60']]) l.addColorStop(k, a); g.fillStyle = l; g.fillRect(0, 0, W, H);
  g.strokeStyle = '#7a4a08'; g.lineWidth = 9; g.beginPath(); g.roundRect(26, 26, W - 52, H - 52, 34); g.stroke(); g.lineWidth = 3; g.beginPath(); g.roundRect(42, 42, W - 84, H - 84, 24); g.stroke();
  g.strokeStyle = 'rgba(122,74,8,.22)'; g.lineWidth = 2; g.save(); g.beginPath(); g.roundRect(44, 44, W - 88, H - 88, 22); g.clip(); for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(W / 2, H / 2, 40 + i * 15, 300 - i * 9, 0, 0, 7); g.stroke(); } g.restore();
  g.fillStyle = '#5a3205'; [2, 0, 3, 1].forEach((k, i) => { g.save(); g.translate(W / 2 + (i < 2 ? -1 : 1) * (i % 3 ? 70 : 200), 98); g.scale(1, -1); suit(g, k, 0, 0, 24); g.restore(); g.save(); g.translate(W / 2 + (i < 2 ? -1 : 1) * (i % 3 ? 70 : 200), H - 98); g.scale(1, -1); suit(g, k, 0, 0, 24); g.restore(); });
  g.font = `900 176px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(255,250,215,.85)'; g.fillText('10.000', W / 2 + 3, H / 2 + 12, W - 110); g.fillStyle = '#3d2003'; g.fillText('10.000', W / 2, H / 2 + 8, W - 110); return c;
}
export function chipSide(d) { const [a, b] = CHIP[d], [c, g] = cv(256, 16); g.fillStyle = a; g.fillRect(0, 0, 256, 16); g.fillStyle = b; for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 11, 0, 11, 16); g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(0, 0, 256, 2); g.fillRect(0, 14, 256, 2); return c; }
