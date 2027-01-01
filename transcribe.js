"use strict";

/* Transcription audio -> partition : détection de hauteur (autocorrélation)
   frame par frame, segmentation en notes, quantification en temps. */

const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

function midiToName(m) {
  return SHARP_NAMES[m % 12] + (Math.floor(m / 12) - 1);
}

function detectPitch(frame, sr) {
  const N = frame.length;
  let energy = 0;
  for (let i = 0; i < N; i++) energy += frame[i] * frame[i];
  const rms = energy / N;
  if (rms < 1e-5) return 0; // silence (seuil bas : le micro peut être faible)
  const minLag = Math.max(2, Math.floor(sr / 4200)); // couvre jusqu'à ~C8
  const maxLag = Math.min(Math.floor(sr / 27), Math.floor(N / 2) - 1); // couvre jusqu'à ~A0 (27 Hz)
  // Algorithme YIN : fonction de différence cumulativement normalisée
  const dn = new Float32Array(maxLag + 1);
  dn[0] = 1;
  let run = 0;
  for (let lag = 1; lag <= maxLag; lag++) {
    let sum = 0;
    for (let i = 0; i < N - lag; i++) {
      const diff = frame[i] - frame[i + lag];
      sum += diff * diff;
    }
    run += sum;
    dn[lag] = run > 0 ? (sum * lag) / run : 1;
  }
  // Premier minimum local sous le seuil = période fondamentale
  // 0.22 : robuste au bruit de fond du micro, sans fausses notes sur le bruit blanc (dn ≈ 1)
  const THRESH = 0.22;
  let lag = -1;
  for (let l = minLag; l <= maxLag; l++) {
    if (dn[l] < THRESH) {
      while (l + 1 <= maxLag && dn[l + 1] < dn[l]) l++;
      lag = l;
      break;
    }
  }
  if (lag < 1) return 0;
  // Interpolation parabolique pour affiner la fréquence
  let refined = lag;
  if (lag > 1 && lag < maxLag) {
    const a = dn[lag - 1], b = dn[lag], c = dn[lag + 1];
    const denom = a - 2 * b + c;
    if (denom !== 0) refined = lag + 0.5 * (a - c) / denom;
  }
  return sr / refined;
}

function freqToMidi(f) {
  return Math.round(69 + 12 * Math.log2(f / 440));
}

// Retourne une liste de segments {midi, startSec, durSec}
async function extractSegments(data, sr, onProgress) {
  const W = 1024;
  const HOP = 256;
  const nFrames = Math.floor((data.length - W) / HOP);
  const pitches = new Uint8Array(nFrames);
  for (let f = 0; f < nFrames; f++) {
    const frame = data.subarray(f * HOP, f * HOP + W);
    const freq = detectPitch(frame, sr);
    let midi = 0;
    if (freq > 0) {
      midi = freqToMidi(freq);
      if (midi < 21 || midi > 108) midi = 0;
    }
    pitches[f] = midi;
    if (f % 40 === 0) { // laisse l'écran se rafraîchir
      if (onProgress) onProgress(f / nFrames);
      await new Promise((r) => setTimeout(r));
    }
  }

  // Segmentation : une note = hauteur stable pendant >= MIN_FRAMES frames
  const MIN_FRAMES = 3;
  const raw = [];
  let cur = null;
  for (let f = 0; f < nFrames; f++) {
    const p = pitches[f];
    if (p === 0) {
      if (cur) { cur.end = f; raw.push(cur); cur = null; }
      continue;
    }
    if (!cur) cur = { midi: p, start: f, end: f + 1 };
    else if (p === cur.midi) cur.end = f + 1;
    else { raw.push(cur); cur = { midi: p, start: f, end: f + 1 }; }
  }
  if (cur) raw.push(cur);

  const segments = [];
  for (const s of raw) {
    const durFrames = s.end - s.start;
    if (durFrames < MIN_FRAMES) continue; // artefact trop court
    segments.push({
      midi: s.midi,
      startSec: (s.start * HOP) / sr,
      durSec: (durFrames * HOP) / sr,
    });
  }
  if (onProgress) onProgress(1);
  return segments;
}

const MAX_SEC = 180;

// Fichier ou micro -> { text, bpm, count }. bpm = 0 : tempo estimé automatiquement.
async function transcribeAudioFile(file, bpm, onProgress) {
  ensureAudio();
  return transcribeBuffer(await audioCtx.decodeAudioData(await file.arrayBuffer()), bpm, onProgress);
}

async function transcribeBuffer(buf, bpm, onProgress) {
  const { data, peak } = await toMono(buf, 22050);
  if (peak < 0.0015) throw new Error("le son capté est presque nul. Vérifie que le bon micro est choisi dans les réglages du navigateur et que son volume n’est pas à zéro.");
  let notes;
  try {
    notes = cleanNotes(await hearNotes(data, onProgress));
  } catch (e) { // appareil trop ancien ou module indisponible : mélodie seule
    console.warn("Basic Pitch indisponible, analyse simple :", e);
    const low = new Float32Array(data.length >> 1);
    for (let i = 0; i < low.length; i++) low[i] = (data[2 * i] + data[2 * i + 1]) / 2;
    notes = (await extractSegments(low, 11025, onProgress)).map((s) => ({ t: s.startSec, d: s.durSec, midi: s.midi, a: 1 }));
  }
  if (!notes.length) throw new Error("aucune note reconnue. Rapproche l’appareil du piano ou du haut-parleur, monte un peu le son et évite les bruits autour.");
  const tempo = bpm || guessTempo(notes);
  const out = quantize(notes, tempo);
  return { text: notesToText(out), bpm: tempo, key: guessKey(out), count: out.length };
}

// Mono, 22 050 Hz, volume ramené au maximum : un micro faible devient exploitable
async function toMono(buf, sr) {
  const len = Math.max(1, Math.floor(Math.min(buf.duration, MAX_SEC) * sr));
  const ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, len, sr);
  const src = ctx.createBufferSource(), hp = ctx.createBiquadFilter();
  src.buffer = buf; hp.type = "highpass"; hp.frequency.value = 30;
  src.connect(hp).connect(ctx.destination); src.start();
  const data = (await ctx.startRendering()).getChannelData(0);
  const abs = new Float32Array(Math.ceil(len / 64));
  let peak = 0;
  for (let i = 0; i < len; i++) { const v = Math.abs(data[i]); if (v > abs[i >> 6]) abs[i >> 6] = v; if (v > peak) peak = v; }
  // un choc isolé (clic, porte) ne doit pas écraser le reste
  const ref = Math.max(peak * 0.2, abs.sort()[Math.floor(abs.length * 0.99)]) || 1;
  for (let i = 0; i < len; i++) data[i] = Math.max(-1, Math.min(1, (data[i] / ref) * 0.7));
  return { data, peak };
}

let hearer = null;
function hearNotes(audio, onProgress) {
  return new Promise((ok, no) => {
    if (!hearer) hearer = new Worker("ia/transcription.js?v=4");
    const w = hearer, fail = (m) => { w.terminate(); hearer = null; no(new Error(m)); };
    w.onerror = (e) => fail(e.message || "chargement impossible");
    w.onmessage = ({ data: d }) => {
      if (d.error) fail(d.error);
      else if (d.notes) ok(d.notes);
      else if (onProgress) onProgress(d.progress);
    };
    w.postMessage({ audio, onset: 0.5, frame: 0.3, min: 8 });
  });
}

// Retire les notes fantômes : harmoniques d'une note plus forte, résonances, sons trop faibles
function cleanNotes(raw) {
  const ns = raw.filter((n) => n.midi >= 21 && n.midi <= 108).sort((a, b) => a.t - b.t || a.midi - b.midi);
  const ghost = new Set([12, 19, 24, 28, 31, 36]);
  return ns.filter((n) => {
    if (n.a < 0.3) return false;
    for (const m of ns) {
      if (m === n || m.t > n.t + 0.06) continue;
      // harmonique : la note grave, plus forte, sonne encore
      if (ghost.has(n.midi - m.midi) && m.t + m.d > n.t + 0.03 && n.a < m.a * (n.t - m.t > 0.12 ? 0.6 : 0.66)) return false;
      // résonance : une note qui finit semble rejouée, brièvement, quand une autre est attaquée
      if (m.midi === n.midi && m.t < n.t - 0.05 && n.t - (m.t + m.d) < 0.14 && n.d < 0.24 && n.a < m.a * 0.97 &&
          ns.some((o) => o.midi !== n.midi && Math.abs(o.t - n.t) < 0.05 && o.a > n.a * 1.03)) return false;
    }
    return true;
  });
}

// Tempo : la pulsation dont les subdivisions tombent le mieux sur les attaques
function guessTempo(notes) {
  const on = [];
  for (const n of notes) if (!on.length || n.t - on[on.length - 1] > 0.05) on.push(n.t);
  if (on.length < 4) return 100;
  let best = [0, 100];
  for (let bpm = 56; bpm <= 168; bpm++) {
    let s = 0;
    // des notes proches les unes des autres sont comparées entre elles : tolère un jeu un peu souple
    for (const [div, k] of [[1, 1], [2, 0.8], [4, 0.35]]) {
      let sum = 0, c = 0;
      for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length && j <= i + 6; j++) { sum += Math.cos(2 * Math.PI * ((on[j] - on[i]) * bpm * div) / 60); c++; }
      s += (k * sum) / c;
    }
    s -= 0.6 * Math.pow(Math.log2(bpm / 92), 2);
    if (s > best[0]) best = [s, bpm];
  }
  return best[1];
}

// Tonalité la plus probable (profils de Krumhansl), rendue en nombre de dièses (+) ou de bémols (-)
function guessKey(notes) {
  const w = Array(12).fill(0);
  for (const n of notes) w[n.midi % 12] += Math.min(n.dur, 2);
  const MAJ = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88], MIN = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];
  const corr = (p, r) => {
    const mp = p.reduce((a, b) => a + b) / 12, mw = w.reduce((a, b) => a + b) / 12;
    let a = 0, b = 0, c = 0;
    for (let i = 0; i < 12; i++) { const x = p[i] - mp, y = w[(i + r) % 12] - mw; a += x * y; b += x * x; c += y * y; }
    return a / Math.sqrt(b * c || 1);
  };
  let best = [-2, 0];
  for (let r = 0; r < 12; r++) for (const [p, off] of [[MAJ, 0], [MIN, 3]]) {
    const s = corr(p, r);
    let k = (((r + off) % 12) * 7) % 12;
    if (k > 6) k -= 12;
    if (s > best[0]) best = [s, k];
  }
  return best[1];
}

// Calage sur la double croche, note après note pour absorber les petites dérives de tempo
function quantize(notes, bpm) {
  const k = bpm / 60, q = (x) => Math.round(x * 4) / 4;
  const groups = [];
  for (const n of notes) {
    const g = groups[groups.length - 1];
    if (g && n.t - g.t < 0.07) g.notes.push(n); else groups.push({ t: n.t, notes: [n] });
  }
  let prevT = groups[0].t, beat = 0, drift = 0;
  const out = new Map();
  groups.forEach((g, i) => {
    if (i) {
      const real = (g.t - prevT) * k + drift, step = q(real);
      drift = Math.max(-0.12, Math.min(0.12, (real - step) * 0.7));
      beat += step; prevT = g.t;
    }
    for (const n of g.notes) {
      const key = beat + "|" + n.midi, dur = Math.max(0.25, q(n.d * k)), old = out.get(key);
      if (!old || old.dur < dur) out.set(key, { t: beat, midi: n.midi, dur });
    }
  });
  const res = [...out.values()].sort((a, b) => a.t - b.t || a.midi - b.midi);
  splitHands(res);
  // une même touche ne peut pas être rejouée sans être relâchée
  for (const n of res) { const nx = res.find((m) => m.midi === n.midi && m.t > n.t); if (nx) n.dur = Math.min(n.dur, nx.t - n.t); }
  return res;
}

// Partage entre les mains : on suit la position de chacune, sans dépasser une neuvième
function splitHands(notes) {
  const ts = [...new Set(notes.map((n) => n.t))];
  let L = 50, R = 70;
  for (const t of ts) {
    const g = notes.filter((n) => n.t === t);
    let best = [Infinity, 0];
    for (let c = 0; c <= g.length; c++) { // c premières notes à gauche
      const l = g.slice(0, c), r = g.slice(c), mid = (a) => a.reduce((s, n) => s + n.midi, 0) / a.length;
      let cost = 0;
      for (const [a, pos] of [[l, L], [r, R]]) if (a.length) {
        const span = a[a.length - 1].midi - a[0].midi;
        cost += Math.abs(mid(a) - pos) * 0.5 * a.length / g.length + (span > 14 ? 30 + span : 0) + (a.length > 5 ? 40 : 0);
      }
      cost += l.filter((n) => n.midi > 64).length * 4 + r.filter((n) => n.midi < 53).length * 4;
      if (l.length && r.length && g[g.length - 1].midi - g[0].midi <= 12) cost += 4; // accord serré : une seule main
      if (cost < best[0]) best = [cost, c];
    }
    g.forEach((n, i) => { n.hand = i < best[1] ? "L" : "R"; });
    const l = g.filter((n) => n.hand === "L"), r = g.filter((n) => n.hand === "R");
    if (l.length) L = L * 0.6 + (l.reduce((s, n) => s + n.midi, 0) / l.length) * 0.4;
    if (r.length) R = R * 0.6 + (r.reduce((s, n) => s + n.midi, 0) / r.length) * 0.4;
  }
}

/* ================= Capture micro ================= */

// Enregistre depuis le micro. Résout une session dont stop() renvoie une promesse
// de l'AudioBuffer capturé (MediaRecorder en priorité, ScriptProcessor en secours).
// onLiveNote(midi, niveau) est appelé à chaque frame pour l'affichage en direct.
function recordFromMic(onLiveNote) {
  ensureAudio();
  // Contraintes "musique" : sans AGC/NS/echo, sinon iOS/Android écrasent la hauteur
  const constraints = {
    audio: {
      echoCancellation: false,
      noiseSuppression: false,
      autoGainControl: false,
      channelCount: 1,
    },
    video: false,
  };
  return navigator.mediaDevices.getUserMedia(constraints).then((stream) => {
    return new Promise((resolve) => {
      // Capture fiable : MediaRecorder (fiable sur Safari iOS) + ScriptProcessor pour le live
      let recorder = null;
      const recChunks = [];
      try {
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => { if (e.data && e.data.size) recChunks.push(e.data); };
        recorder.start(250);
      } catch (e) { recorder = null; }

      const source = audioCtx.createMediaStreamSource(stream);
      const proc = audioCtx.createScriptProcessor(4096, 1, 1); // gros buffer pour capter les graves
      const mute = audioCtx.createGain();
      mute.gain.value = 0; // évite le larsen : on n'entend pas le micro
      const chunks = [];
      let maxLevel = 0;
      proc.onaudioprocess = (e) => {
        const input = e.inputBuffer.getChannelData(0);
        chunks.push(new Float32Array(input));
        if (onLiveNote) {
          try {
            let energy = 0;
            for (let i = 0; i < input.length; i++) energy += input[i] * input[i];
            const level = Math.sqrt(energy / input.length);
            if (level > maxLevel) maxLevel = level;
            const f = detectPitch(input, audioCtx.sampleRate);
            const m = f > 0 ? freqToMidi(f) : 0;
            onLiveNote(m >= 21 && m <= 108 ? m : 0, level);
          } catch (err) { /* ignore */ }
        }
      };
      source.connect(proc);
      proc.connect(mute);
      mute.connect(audioCtx.destination);

      resolve({
        maxLevel: () => maxLevel,
        stop() {
          try { proc.disconnect(); source.disconnect(); mute.disconnect(); } catch (err) { /* ignore */ }
          stream.getTracks().forEach((t) => t.stop());
          const total = chunks.reduce((a, c) => a + c.length, 0);
          const data = new Float32Array(total);
          let off = 0;
          for (const c of chunks) { data.set(c, off); off += c.length; }
          const spBuffer = audioCtx.createBuffer(1, Math.max(total, 1), audioCtx.sampleRate);
          if (total > 0) spBuffer.getChannelData(0).set(data);

          return new Promise((resolveStop) => {
            if (recorder && recorder.state !== "inactive") {
              const timer = setTimeout(() => resolveStop(spBuffer), 4000); // sécurité
              recorder.onstop = async () => {
                clearTimeout(timer);
                try {
                  const blob = new Blob(recChunks, { type: recorder.mimeType || "audio/webm" });
                  if (blob.size > 2000) {
                    resolveStop(await audioCtx.decodeAudioData(await blob.arrayBuffer()));
                    return;
                  }
                } catch (e) { /* repli sur ScriptProcessor */ }
                resolveStop(spBuffer);
              };
              recorder.stop();
            } else {
              resolveStop(spBuffer);
            }
          });
        },
      });
    });
  });
}
