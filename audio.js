"use strict";
/* Son : échantillons d'un vrai piano à queue (Salamander Grand Piano, A. Holm, CC BY 3.0).
   Un piano de synthèse prend le relais tant que les échantillons ne sont pas chargés. */

let audioCtx = null;
let masterGain = null;
const AUDIO = { volume: 0.8, buffers: new Map(), loading: null, pedal: false, sustained: new Set() };

const SAMPLE_NAMES = [];
for (let o = 0; o <= 8; o++) for (const [n, s] of [["C", 0], ["Ds", 3], ["Fs", 6], ["A", 9]]) {
  const midi = (o + 1) * 12 + s;
  if (midi >= 21 && midi <= 108) SAMPLE_NAMES.push([n + o, midi]);
}

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: "interactive" });
    masterGain = audioCtx.createGain();
    masterGain.gain.value = AUDIO.volume;
    const comp = audioCtx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    // Légère résonance de salle
    const len = audioCtx.sampleRate * 1.4, ir = audioCtx.createBuffer(2, len, audioCtx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = ir.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.5);
    }
    const rev = audioCtx.createConvolver(); rev.buffer = ir;
    const wet = audioCtx.createGain(); wet.gain.value = 0.1;
    masterGain.connect(comp);
    masterGain.connect(rev).connect(wet).connect(comp);
    comp.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
  loadSamples();
  return audioCtx;
}

function loadSamples() {
  if (AUDIO.loading) return AUDIO.loading;
  // Les octaves du milieu d'abord : ce sont les premières dont on a besoin
  const order = [...SAMPLE_NAMES].sort((a, b) => Math.abs(a[1] - 60) - Math.abs(b[1] - 60));
  const worker = async () => {
    for (let it; (it = order.shift());) {
      try {
        const r = await fetch("samples/" + it[0] + ".mp3");
        if (!r.ok) continue;
        const buf = await r.arrayBuffer();
        AUDIO.buffers.set(it[1], await new Promise((ok, no) => audioCtx.decodeAudioData(buf, ok, no)));
      } catch (e) { /* hors ligne ou fichier local : piano de synthèse */ }
    }
  };
  AUDIO.loading = Promise.all([worker(), worker(), worker(), worker()]);
  return AUDIO.loading;
}

function nearestSample(midi) {
  for (const d of [0, 1, -1, 2, -2, 3, -3, 4, -4]) {
    const b = AUDIO.buffers.get(midi + d);
    if (b) return [b, d];
  }
  return null;
}

// Joue une note. dur = null : la note tient jusqu'à voice.off().
function playNote(midi, when, dur, vel = 0.7) {
  const ctx = audioCtx, t = Math.max(when || 0, ctx.currentTime);
  const g = ctx.createGain();
  g.connect(masterGain);
  const nodes = [];
  const s = nearestSample(midi);
  if (s) {
    const src = ctx.createBufferSource();
    src.buffer = s[0];
    src.playbackRate.value = Math.pow(2, -s[1] / 12);
    const lp = ctx.createBiquadFilter(); // plus on joue doucement, plus le son est feutré
    lp.type = "lowpass"; lp.frequency.value = 1200 + 9000 * vel * vel;
    g.gain.setValueAtTime(0.25 + vel * 1.1, t);
    src.connect(lp).connect(g);
    nodes.push(src);
  } else {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35 * vel + 0.05, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0008, t + 4);
    [[1, 1], [2, 0.4], [3, 0.16], [4, 0.07], [6, 0.03]].forEach(([m, a]) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.frequency.value = f * m; og.gain.value = a;
      o.connect(og).connect(g); nodes.push(o);
    });
  }
  nodes.forEach((n) => n.start(t));
  const voice = {
    midi, start: t, done: false,
    off(at) {
      if (voice.done) return;
      voice.done = true;
      const e = Math.max(at || 0, ctx.currentTime, t + 0.03);
      g.gain.setTargetAtTime(0, e, midi > 88 ? 0.5 : 0.09);
      nodes.forEach((n) => { try { n.stop(e + 1.2); } catch (x) { /* déjà arrêté */ } });
      nodes[0].onended = () => g.disconnect();
    },
    cancel() {
      voice.done = true;
      g.gain.cancelScheduledValues(0);
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      nodes.forEach((n) => { try { n.stop(Math.max(ctx.currentTime + 0.25, t)); } catch (x) { /* idem */ } });
    },
  };
  if (dur !== null && dur !== undefined) voice.off(t + dur);
  return voice;
}

function playClick(when, accent) {
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = "triangle";
  o.frequency.value = accent ? 1760 : 1175;
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(accent ? 0.5 : 0.3, when + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0005, when + 0.07);
  o.connect(g).connect(masterGain);
  o.start(when); o.stop(when + 0.1);
  return { start: when, cancel() { try { o.stop(); } catch (e) { /* déjà arrêté */ } } };
}

function setVolume(v) {
  AUDIO.volume = v;
  if (masterGain) masterGain.gain.setTargetAtTime(v, audioCtx.currentTime, 0.02);
}

/* ---------- Jouer sur un vrai piano : écoute par le micro ---------- */
const LISTEN = { on: false, stream: null, timer: null };

// getExpected() -> midis attendus ; onNote(midi) ; onLevel(0..1)
async function startListening(getExpected, onNote, onLevel) {
  ensureAudio();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  const src = audioCtx.createMediaStreamSource(stream);
  const an = audioCtx.createAnalyser();
  an.fftSize = 4096;
  src.connect(an);
  const buf = new Float32Array(an.fftSize);
  let slow = 0, onsetAt = 0, lastNote = 0, cand = 0, candN = 0, lastFire = 0;
  const magnitude = (f) => { // Goertzel
    const w = (2 * Math.PI * f) / audioCtx.sampleRate, c = 2 * Math.cos(w);
    let a = 0, b = 0;
    for (let i = 0; i < buf.length; i++) {
      const win = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / buf.length);
      const s = buf[i] * win + c * a - b; b = a; a = s;
    }
    return Math.sqrt(Math.max(0, a * a + b * b - c * a * b));
  };
  const fire = (m) => { lastNote = m; lastFire = performance.now(); onNote(m); };
  LISTEN.timer = setInterval(() => {
    an.getFloatTimeDomainData(buf);
    const tail = buf.subarray(buf.length - 1024);
    let e = 0;
    for (const x of tail) e += x * x;
    const rms = Math.sqrt(e / tail.length), now = performance.now();
    onLevel(Math.min(1, rms * 8));
    if (rms > 0.006 && rms > slow * 1.5 && now - onsetAt > 130) onsetAt = now;
    slow = slow * 0.75 + rms * 0.25;
    if (rms < 0.004) { lastNote = 0; cand = 0; return; }
    const since = now - onsetAt;
    const fresh = onsetAt > lastFire && since > 75 && since < 400; // l'attaque est passée, la hauteur est stable
    const expected = getExpected();
    if (expected.length > 1 && fresh) {
      const mags = expected.map((m) => {
        const f = 440 * Math.pow(2, (m - 69) / 12), st = Math.pow(2, 1 / 12);
        return [m, magnitude(f) + 0.6 * magnitude(2 * f), magnitude(f * st) + magnitude(f / st)];
      });
      const top = Math.max(...mags.map((x) => x[1]));
      const ok = mags.filter(([, a, side]) => a > top * 0.12 && a > side * 0.7).map((x) => x[0]);
      if (ok.length) { ok.forEach(fire); return; }
    }
    const f = detectPitch(buf, audioCtx.sampleRate);
    let m = f > 0 ? freqToMidi(f) : 0;
    if (m < 21 || m > 108) m = 0;
    if (!m) return;
    const exp = expected.find((x) => Math.abs(x - m) % 12 === 0); // tolère une erreur d'octave du micro
    if (exp) m = exp;
    candN = m === cand ? candN + 1 : 1; cand = m;
    if ((fresh && candN >= 1) || (m !== lastNote && candN >= 3)) fire(m);
  }, 35);
  LISTEN.on = true; LISTEN.stream = stream;
}

function stopListening() {
  clearInterval(LISTEN.timer);
  if (LISTEN.stream) LISTEN.stream.getTracks().forEach((t) => t.stop());
  LISTEN.on = false; LISTEN.stream = null;
}
