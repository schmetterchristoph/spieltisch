// Alle Geräusche werden live erzeugt: Kugel, Stege, Rauten, Jetons, Ansagen und leise Bar-Musik.
let ac = null, out, sfx, mus, rev, nb, roll, rollF, tm = 0, next = 0, beat = 0, sleep = 0;
const rnd = (a, b) => a + Math.random() * (b - a), hz = n => 440 * Math.pow(2, (n - 69) / 12);
function dest(wet, bus) { const g = ac.createGain(); g.connect(bus || sfx); if (wet) { const w = ac.createGain(); w.gain.value = wet; g.connect(w); w.connect(rev); } return g; }
function tone(f, d, type = 'sine', v = 0.2, o = {}) {
  if (!ac) return; const t = o.t || ac.currentTime + (o.at || 0), s = ac.createOscillator(), g = ac.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.003)); g.gain.exponentialRampToValueAtTime(0.0002, t + d); s.connect(g); g.connect(dest(o.wet, o.bus)); s.start(t); s.stop(t + d + 0.03);
}
function nz(d, f, q, v, o = {}) {
  if (!ac) return; const t = o.t || ac.currentTime + (o.at || 0), s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = o.type || 'bandpass'; b.frequency.setValueAtTime(f, t); if (o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + d); b.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.att || 0.001)); g.gain.exponentialRampToValueAtTime(0.0002, t + d); s.connect(b); b.connect(g); g.connect(dest(o.wet, o.bus)); s.start(t, Math.random() * 1.5, d + 0.05);
}
// Kleines Bar-Trio: Kontrabass, Besen, E-Piano und Vibraphon über eine II-V-I-Folge
const CH = [[50, [53, 57, 60, 64]], [43, [53, 57, 59, 64]], [48, [52, 55, 59, 62]], [45, [55, 59, 61, 64]], [50, [53, 57, 60, 64]], [43, [53, 57, 59, 64]], [52, [55, 59, 62, 66]], [45, [55, 58, 61, 64]]];
const SC = [0, 2, 4, 7, 9]; let mel = 9;
function bar(t, b) {
  const [root, ch] = CH[(b >> 2) % 8], nx = CH[((b >> 2) + 1) % 8][0], i = b % 4, L = 0.52, o = { bus: mus };
  const n = [root, root + (ch[0] - root) % 12, root + 7, nx + (Math.random() < 0.5 ? 1 : -1)][i]; tone(hz(n - 12), 0.5, 'triangle', 0.5, { ...o, t }); tone(hz(n), 0.18, 'sine', 0.16, { ...o, t });
  nz(0.16, 6500, 0.6, 0.05, { ...o, t, att: 0.03 }); if (i % 2) { nz(0.05, 8500, 0.8, 0.09, { ...o, t }); nz(0.04, 8000, 0.8, 0.05, { ...o, t: t + L * 0.66 }); }
  if (i === 0 || (i === 2 && Math.random() < 0.5)) { const d = i ? L * 0.66 : 0; for (const c of ch) { tone(hz(c), 1.5, 'sine', 0.075, { ...o, t: t + d, att: 0.012, wet: 0.2 }); tone(hz(c) * 2, 0.7, 'sine', 0.02, { ...o, t: t + d }); } }
  if ((b >> 3) % 2 === 0) for (const d of [0, L * 0.66]) if (Math.random() < 0.42) { mel = Math.max(4, Math.min(14, mel + Math.round(rnd(-2.4, 2.4)))); const f = hz(60 + SC[mel % 5] + 12 * Math.floor(mel / 5)); tone(f, 1.3, 'sine', 0.11, { ...o, t: t + d, wet: 0.4 }); tone(f * 4, 0.25, 'sine', 0.03, { ...o, t: t + d }); }
  return L;
}
export const Snd = {
  musicOn: true,
  start() {
    try {
      clearTimeout(sleep);
      if (!ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); const cp = ac.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; out = ac.createGain(); out.gain.value = 0.9; out.connect(cp); cp.connect(ac.destination);
        sfx = ac.createGain(); sfx.connect(out); mus = ac.createGain(); mus.gain.value = this.musicOn ? 0.3 : 0; mus.connect(out);
        nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const L = (ac.sampleRate * 1.4) | 0, ir = ac.createBuffer(2, L, ac.sampleRate); for (let c = 0; c < 2; c++) { const q = ir.getChannelData(c); let lp = 0; for (let i = 0; i < L; i++) { lp += (Math.random() * 2 - 1 - lp) * 0.4; q[i] = lp * Math.pow(1 - i / L, 3); } }
        rev = ac.createConvolver(); rev.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.5; rev.connect(rg); rg.connect(out);
        const s = ac.createBufferSource(); rollF = ac.createBiquadFilter(); roll = ac.createGain(); s.buffer = nb; s.loop = true; rollF.type = 'bandpass'; rollF.Q.value = 2.2; roll.gain.value = 0; s.connect(rollF); rollF.connect(roll); roll.connect(sfx); s.start();
      }
      if (ac.state === 'suspended') ac.resume();
      if (!tm) { next = 0; tm = setInterval(() => { if (!ac || ac.state !== 'running') return; const n = ac.currentTime; if (next < n) next = n + 0.1; while (next < n + 0.35) next += bar(next, beat++); }, 90); }
    } catch (e) { ac = null; }
  },
  stop() { clearInterval(tm); tm = 0; this.roll(0); if (ac) { mus.gain.value = 0; sleep = setTimeout(() => ac.suspend(), 900); } try { speechSynthesis.cancel(); } catch (e) {} },
  music(on) { this.musicOn = on; if (ac) mus.gain.setTargetAtTime(on ? 0.3 : 0, ac.currentTime, 0.1); },
  duck(k) { if (ac && this.musicOn) mus.gain.setTargetAtTime(k ? 0.13 : 0.3, ac.currentTime, 0.4); },
  roll(v) { if (!ac || !roll) return; const t = ac.currentTime; roll.gain.setTargetAtTime(v ? Math.min(0.34, 0.05 + v * 0.02) : 0, t, 0.05); rollF.frequency.setTargetAtTime(420 + v * 75, t, 0.06); },
};
export function say(t) { try { const s = window.speechSynthesis; if (!s) return; s.cancel(); const m = new SpeechSynthesisUtterance(t); m.lang = 'de-DE'; m.rate = 0.95; m.pitch = 0.9; const v = s.getVoices().find(x => x.lang.startsWith('de')); if (v) m.voice = v; s.speak(m); } catch (e) {} }
const clay = (v, at = 0) => { const f = rnd(2700, 3500); nz(0.03, f, 5, v * 1.5, { at }); tone(f * 0.93, 0.045, 'sine', v * 0.35, { at }); tone(rnd(900, 1100), 0.03, 'triangle', v * 0.4, { at }); };
export const SFX = {
  tap() { tone(900, 0.04, 'sine', 0.08); }, bad() { tone(170, 0.16, 'square', 0.06); },
  chip() { clay(0.3); clay(0.12, 0.045); }, lift() { clay(0.14); },
  rake(n = 6) { for (let i = 0; i < Math.min(14, n + 3); i++) clay(rnd(0.08, 0.2), i * rnd(0.03, 0.05)); nz(0.5, 900, 0.8, 0.1, { att: 0.1, to: 500 }); },
  pay(n = 6) { for (let i = 0; i < Math.min(26, n + 4); i++) clay(rnd(0.14, 0.3), i * 0.055 + rnd(0, 0.02)); },
  ready() { tone(660, 0.12, 'sine', 0.12); tone(990, 0.25, 'sine', 0.1, { at: 0.08, wet: 0.3 }); },
  bell() { for (const at of [0, 0.22]) { tone(2093, 0.9, 'sine', 0.13, { at, wet: 0.5 }); tone(5650, 0.3, 'sine', 0.03, { at }); } },
  throw() { nz(0.25, 700, 1, 0.3, { to: 1800, att: 0.05 }); },
  hit(k, v) {
    if (k === 'fret') { const a = Math.min(1, v / 5); nz(0.02, rnd(3600, 4600), 3, 0.75 * a + 0.1); tone(rnd(2500, 2900), 0.07, 'sine', 0.12 * a + 0.02, { wet: 0.2 }); tone(rnd(700, 820), 0.035, 'triangle', 0.28 * a); }
    else if (k === 'diamond') { const a = Math.min(1, v / 5); nz(0.02, 2600, 2, 0.7 * a); tone(1850, 0.22, 'sine', 0.16 * a, { wet: 0.4 }); tone(4970, 0.12, 'sine', 0.05 * a, { wet: 0.3 }); }
    else if (k === 'floor') { const a = Math.min(1, v / 3); nz(0.025, 1500, 1.5, 0.4 * a); tone(420, 0.05, 'triangle', 0.24 * a, { to: 260 }); }
    else if (k === 'rest') { nz(0.03, 2200, 2, 0.2); tone(560, 0.06, 'triangle', 0.12); }
  },
  win(big) { const n = big ? [60, 64, 67, 72, 76, 79, 84, 88, 91] : [67, 72, 76, 79]; n.forEach((k, i) => { tone(hz(k), 0.9, 'sine', 0.13, { at: i * 0.075, wet: 0.5 }); tone(hz(k) * 2, 0.4, 'triangle', 0.06, { at: i * 0.075, wet: 0.3 }); }); if (big) for (let i = 0; i < 18; i++) tone(hz(84 + [0, 4, 7, 12][i % 4]), 0.5, 'sine', 0.05, { at: 0.7 + i * 0.06, wet: 0.5 }); },
  lose() { tone(294, 0.35, 'triangle', 0.09, { to: 262, wet: 0.3 }); tone(220, 0.6, 'triangle', 0.09, { at: 0.28, to: 196, wet: 0.3 }); },
  tick() { tone(1500, 0.03, 'square', 0.03); },
};
