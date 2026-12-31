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
  if (rms < 0.0005) return 0; // silence
  const minLag = Math.floor(sr / 1500);
  const maxLag = Math.min(Math.floor(sr / 55), Math.floor(N / 2) - 1);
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
  const THRESH = 0.15;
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
function extractSegments(data, sr, onProgress) {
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
    if (f % 50 === 0 && onProgress) onProgress(f / nFrames);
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

// Segments -> texte de partition (avec pauses "R:durée" entre les notes)
function segmentsToSongText(segments, bpm) {
  const lines = [];
  let prevEnd = 0;
  for (const s of segments) {
    const gapBeats = ((s.startSec - prevEnd) * bpm) / 60;
    if (gapBeats > 0.05) lines.push("R:" + gapBeats.toFixed(2));
    const durBeats = (s.durSec * bpm) / 60;
    lines.push(midiToName(s.midi) + ":" + Math.max(durBeats, 0.1).toFixed(2) + ":R");
    prevEnd = s.startSec + s.durSec;
  }
  return lines.join("\n");
}

async function transcribeAudioFile(file, bpm, onProgress) {
  ensureAudio();
  onProgress && onProgress(0);
  const rawBuf = await file.arrayBuffer();
  const audioBuf = await audioCtx.decodeAudioData(rawBuf);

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

  const segments = extractSegments(data, targetSr, onProgress);
  if (!segments.length) throw new Error("Aucune note détectée (audio trop faible ou non mélodique).");
  return segmentsToSongText(segments, bpm);
}
