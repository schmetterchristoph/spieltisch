// Alle Töne und die Musik entstehen live im Browser. Melodien und Akkordfolgen sind eigene.
let ac = null, out, sfx, mus, nb, tm = 0, next = 0, beat = 0, sleep = 0, theme = 'insel';
const rnd = (a, b) => a + Math.random() * (b - a), hz = n => 440 * Math.pow(2, (n - 69) / 12);
function tone(f, d, type = 'sine', v = 0.2, o = {}) { if (!ac) return; const t = o.t || ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = ac.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.004)); g.gain.exponentialRampToValueAtTime(0.0002, t + d); s.connect(g); g.connect(o.bus || sfx); s.start(t); s.stop(t + d + 0.03); }
function nz(d, f, q, v, o = {}) { if (!ac) return; const t = o.t || ac.currentTime + (o.at || 0), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = o.type || 'bandpass'; b.frequency.setValueAtTime(f, t); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + d); b.Q.value = q; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.002)); g.gain.exponentialRampToValueAtTime(0.0002, t + d); s.connect(b); b.connect(g); g.connect(o.bus || sfx); s.start(t, Math.random(), d + 0.05); }
// Je Welt: Tempo, Grundton, Akkorde (Halbtöne), Tonleiter und Klang der Melodie
const MAJ = [0, 2, 4, 7, 9, 12, 14, 16], MIN = [0, 3, 5, 7, 10, 12, 15, 17];
const MU = {
  insel: { bpm: 104, key: 60, ch: [[0, 4, 7], [5, 9, 12], [9, 12, 16], [7, 11, 14]], sc: MAJ, w: 'sine', mot: [0, 2, -1, 3, -1, 2, 4, -1, 3, -1, 1, 2, -1, 0, -1, -1] },
  wiese: { bpm: 118, key: 62, ch: [[0, 4, 7], [7, 11, 14], [5, 9, 12], [0, 4, 7]], sc: MAJ, w: 'triangle', mot: [4, -1, 3, 4, -1, 2, -1, 0, 1, -1, 2, 3, -1, 1, -1, -1] },
  lava: { bpm: 126, key: 57, ch: [[0, 3, 7], [0, 3, 7], [8, 12, 15], [10, 14, 17]], sc: MIN, w: 'square', mot: [0, 0, -1, 3, -1, 2, -1, 1, 0, -1, 4, -1, 3, 2, -1, -1] },
  wolken: { bpm: 96, key: 65, ch: [[0, 4, 7], [9, 12, 16], [2, 5, 9], [7, 11, 14]], sc: MAJ, w: 'sine', mot: [5, -1, -1, 4, -1, 2, -1, -1, 3, -1, 4, -1, 6, -1, -1, -1] },
  suess: { bpm: 132, key: 60, ch: [[0, 4, 7], [2, 5, 9], [7, 11, 14], [0, 4, 7]], sc: MAJ, w: 'triangle', mot: [0, 1, 2, -1, 4, -1, 2, -1, 3, 2, 1, -1, 3, -1, -1, 1] },
  abend: { bpm: 122, key: 58, ch: [[0, 3, 7], [5, 8, 12], [10, 14, 17], [3, 7, 10]], sc: MIN, w: 'triangle', mot: [2, -1, 2, 3, -1, 4, -1, 2, -1, 1, -1, 0, 1, -1, 2, -1] },
};
function step(t, b) {
  const m = MU[theme] || MU.insel, L = 60 / m.bpm / 2, i = b % 16, bar = Math.floor(b / 8), ch = m.ch[bar % 4], o = { bus: mus, t };
  if (i % 8 === 0 || i % 8 === 3 || i % 8 === 6) tone(hz(m.key - 24 + ch[0]), 0.3, 'triangle', 0.5, o); if (i % 4 === 2) for (const c of ch) tone(hz(m.key + c), 0.16, 'triangle', 0.1, o); if (i % 4 === 0) tone(130, 0.1, 'sine', 0.35, { ...o, to: 50 }); if (i % 8 === 4) nz(0.09, 1800, 0.7, 0.22, o); nz(0.03, 7500, 1, i % 2 ? 0.1 : 0.05, o);
  const part = Math.floor(b / 32) % 4; if (part === 3) { if (i % 2 === 0) tone(hz(m.key + 12 + ch[(i / 2) % 3]), 0.25, 'sine', 0.13, o); return L; }
  const q = m.mot[(i + (part === 1 ? 4 : 0)) % 16]; if (q >= 0) { const n = m.key + 12 + m.sc[Math.min(7, q + (part === 2 ? 1 : 0))]; tone(hz(n), 0.34, m.w, m.w === 'square' ? 0.05 : 0.2, o); tone(hz(n + 12), 0.1, 'sine', 0.06, o); } return L;
}
export const Snd = {
  on: true,
  start() {
    try { clearTimeout(sleep);
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); const cp = ac.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; out = ac.createGain(); out.gain.value = 0.85; out.connect(cp); cp.connect(ac.destination); sfx = ac.createGain(); sfx.connect(out); mus = ac.createGain(); mus.connect(out); nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      mus.gain.value = this.on ? 0.3 : 0; if (ac.state === 'suspended') ac.resume(); if (!tm) { next = 0; tm = setInterval(() => { if (!ac || ac.state !== 'running') return; const n = ac.currentTime; if (next < n) next = n + 0.1; while (next < n + 0.35) next += step(next, beat++); }, 90); }
    } catch (e) { ac = null; }
  },
  theme(t) { if (t !== theme) { theme = t; beat = 0; } }, music(on) { this.on = on; if (ac) mus.gain.setTargetAtTime(on ? 0.3 : 0, ac.currentTime, 0.1); },
  stop() { clearInterval(tm); tm = 0; if (ac) { mus.gain.value = 0; sleep = setTimeout(() => ac.suspend(), 900); } try { speechSynthesis.cancel(); } catch (e) {} },
};
export function say(t) { try { const s = window.speechSynthesis; if (!s) return; s.cancel(); const m = new SpeechSynthesisUtterance(t); m.lang = 'de-DE'; m.rate = 1.05; m.pitch = 1.15; const v = s.getVoices().find(x => x.lang.startsWith('de')); if (v) m.voice = v; s.speak(m); } catch (e) {} }
const arp = (n, st, type = 'triangle', v = 0.16) => n.forEach((q, i) => tone(hz(q), st * 2.4, type, v, { at: i * st }));
export const SFX = {
  tap() { tone(780, 0.06, 'triangle', 0.14); }, bad() { tone(190, 0.16, 'square', 0.06); }, join() { arp([67, 72, 76], 0.06); }, count(n) { tone(n ? 523 : 1046, n ? 0.16 : 0.5, 'triangle', 0.26); },
  jump() { tone(rnd(300, 340), 0.16, 'triangle', 0.2, { to: 720 }); }, land() { tone(150, 0.08, 'sine', 0.24, { to: 70 }); nz(0.05, 700, 1, 0.12); }, bounce() { tone(220, 0.36, 'sine', 0.3, { to: 1150 }); tone(330, 0.3, 'triangle', 0.1, { to: 1500, at: 0.03 }); },
  knock() { nz(0.09, 900, 1.2, 0.4); tone(620, 0.42, 'triangle', 0.18, { to: 130 }); }, splash() { nz(0.5, 1500, 0.7, 0.42, { to: 350, att: 0.02 }); [0, 0.09, 0.17].forEach(at => tone(rnd(420, 620), 0.1, 'sine', 0.12, { at, to: 900 })); }, burn() { nz(0.5, 3200, 0.8, 0.3, { to: 700 }); tone(420, 0.35, 'triangle', 0.16, { to: 140 }); },
  star(b) { arp(b ? [79, 83, 86, 91] : [84, 91], 0.055, 'triangle', 0.17); }, cp() { arp([72, 76, 79, 84], 0.08); }, crack() { nz(0.07, 1900, 2, 0.12); }, place() { tone(rnd(480, 540), 0.07, 'triangle', 0.24, { to: 330 }); nz(0.03, 2400, 2, 0.18); }, dig() { nz(0.1, 850, 1, 0.3); tone(240, 0.09, 'triangle', 0.15, { to: 120 }); },
  drop() { nz(0.35, 500, 0.8, 0.34, { to: 160 }); tone(180, 0.3, 'sine', 0.22, { to: 60 }); }, tick() { tone(1250, 0.04, 'square', 0.05); }, win() { arp([67, 72, 76, 79, 76, 79, 84], 0.11, 'triangle', 0.2); arp([48, 55, 60], 0.24, 'triangle', 0.24); }, out() { arp([67, 64, 60, 55], 0.12, 'triangle', 0.15); },
};
