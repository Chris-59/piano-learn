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

// Segments -> texte de partition, calé sur la double croche
function segmentsToSongText(segments, bpm) {
  const q = (sec) => Math.round(((sec * bpm) / 60) * 4) / 4;
  const t0 = segments[0].startSec;
  const notes = [];
  for (const s of segments) {
    const t = q(s.startSec - t0), last = notes[notes.length - 1];
    if (last && last.t === t) continue;
    notes.push({ t, dur: Math.max(0.25, q(s.durSec)), midi: s.midi, hand: s.midi >= 57 ? "R" : "L" });
  }
  return notesToText(notes);
}

async function transcribeAudioFile(file, bpm, onProgress) {
  ensureAudio();
  onProgress && onProgress(0);
  const rawBuf = await file.arrayBuffer();
  const audioBuf = await audioCtx.decodeAudioData(rawBuf);
  return transcribeBuffer(audioBuf, bpm, onProgress);
}

// Transcrit n'importe quel AudioBuffer (fichier décodé ou capture micro)
async function transcribeBuffer(audioBuf, bpm, onProgress) {
  onProgress && onProgress(0);

  // Mixdown mono, limité aux 60 premières secondes
  const MAX_SEC = 60;
  const n = Math.min(audioBuf.length, Math.floor(audioBuf.sampleRate * MAX_SEC));
  let mono;
  if (audioBuf.numberOfChannels > 1) {
    const a = audioBuf.getChannelData(0);
    const b = audioBuf.getChannelData(1);
    mono = new Float32Array(n);
    for (let i = 0; i < n; i++) mono[i] = (a[i] + b[i]) / 2;
  } else {
    mono = audioBuf.getChannelData(0).subarray(0, n);
  }

  // Rééchantillonnage linéaire vers 11025 Hz (suffisant pour la détection de hauteur)
  const targetSr = 11025;
  const ratio = audioBuf.sampleRate / targetSr;
  const m = Math.floor(n / ratio);
  const data = new Float32Array(m);
  for (let i = 0; i < m; i++) {
    const pos = i * ratio;
    const i0 = Math.floor(pos);
    const i1 = Math.min(i0 + 1, n - 1);
    const frac = pos - i0;
    data[i] = mono[i0] * (1 - frac) + mono[i1] * frac;
  }

  const segments = await extractSegments(data, targetSr, onProgress);
  if (!segments.length) throw new Error("aucune mélodie détectée. Rapproche le micro et joue une note à la fois.");
  return segmentsToSongText(segments, bpm);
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
