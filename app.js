"use strict";

/* ================= Audio ================= */
let audioCtx = null;
let masterGain = null;

function ensureAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.5;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === "suspended") audioCtx.resume();
}

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

function playTone(midi, when, durSec) {
  ensureAudio();
  const f = midiToFreq(midi);
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.0001, when);
  g.gain.exponentialRampToValueAtTime(0.9, when + 0.008);
  g.gain.exponentialRampToValueAtTime(0.001, when + Math.max(durSec * 1.4, 0.4) + 1.2);
  g.connect(masterGain);
  const partials = [[1, 1], [2, 0.35], [3, 0.15], [4, 0.06]];
  const stop = when + Math.max(durSec * 1.4, 0.4) + 1.4;
  for (const [mult, amp] of partials) {
    const o = audioCtx.createOscillator();
    o.type = "sine";
    o.frequency.value = f * mult;
    const og = audioCtx.createGain();
    og.gain.value = amp;
    o.connect(og).connect(g);
    o.start(when);
    o.stop(stop);
  }
}

function playClick(when, accent) {
  ensureAudio();
  const o = audioCtx.createOscillator();
  o.type = "square";
  o.frequency.value = accent ? 1600 : 1000;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(0.12, when);
  g.gain.exponentialRampToValueAtTime(0.001, when + 0.06);
  o.connect(g).connect(masterGain);
  o.start(when);
  o.stop(when + 0.08);
}

/* ================= Clavier ================= */
const MIDI_MIN = 36; // C2
const MIDI_MAX = 96; // C7
const keyRects = {}; // midi -> {x, w, h, black}
const keyEls = {};

const keyboardEl = document.getElementById("keyboard");
const canvas = document.getElementById("fall");
const ctx = canvas.getContext("2d");

function isBlack(midi) {
  return [1, 3, 6, 8, 10].includes(midi % 12);
}

function layoutKeyboard() {
  const width = keyboardEl.clientWidth;
  const height = keyboardEl.clientHeight;
  let whiteCount = 0;
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) if (!isBlack(m)) whiteCount++;
  const whiteW = width / whiteCount;
  const blackW = whiteW * 0.62;
  const blackH = height * 0.62;
  let wi = 0;
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) {
    if (!isBlack(m)) {
      keyRects[m] = { x: wi * whiteW, w: whiteW, h: height, black: false };
      wi++;
    }
  }
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) {
    if (isBlack(m)) {
      const leftWhite = m - 1;
      keyRects[m] = {
        x: keyRects[leftWhite].x + keyRects[leftWhite].w - blackW / 2,
        w: blackW,
        h: blackH,
        black: true,
      };
    }
  }
  for (const m in keyEls) {
    const r = keyRects[m];
    const el = keyEls[m];
    el.style.left = r.x + "px";
    el.style.width = r.w + "px";
    el.style.height = r.h + "px";
  }
  layoutCanvas();
}

function noteName(midi) {
  const names = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  return names[midi % 12] + (Math.floor(midi / 12) - 1);
}

function buildKeyboard() {
  keyboardEl.innerHTML = "";
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) {
    const el = document.createElement("div");
    el.className = "key " + (isBlack(m) ? "black" : "white");
    el.dataset.midi = m;
    if (!isBlack(m) && m % 12 === 0) {
      const lbl = document.createElement("span");
      lbl.className = "note-label";
      lbl.textContent = noteName(m);
      el.appendChild(lbl);
    }
    const finger = document.createElement("span");
    finger.className = "finger-label";
    el.appendChild(finger);
    keyboardEl.appendChild(el);
    keyEls[m] = el;

    el.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      pressKey(m, true);
    });
    el.addEventListener("pointerup", () => releaseKey(m));
    el.addEventListener("pointerleave", () => releaseKey(m));
  }
  layoutKeyboard();
}

function layoutCanvas() {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/* ================= Entrées ================= */
const KEYMAP = {
  a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68,
  h: 69, u: 70, j: 71, k: 72, o: 73, l: 74, p: 75, ";": 76,
};
const heldKeys = new Set();

window.addEventListener("keydown", (e) => {
  if (e.repeat || e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
  const m = KEYMAP[e.key.toLowerCase()];
  if (m !== undefined) pressKey(m, true);
});
window.addEventListener("keyup", (e) => {
  const m = KEYMAP[e.key.toLowerCase()];
  if (m !== undefined) releaseKey(m);
});

function pressKey(midi, fromUser) {
  ensureAudio();
  if (heldKeys.has(midi)) return;
  heldKeys.add(midi);
  const el = keyEls[midi];
  if (el) el.classList.add("pressed");
  playTone(midi, audioCtx.currentTime, 1.2);
  if (fromUser && transport.playing) {
    if (transport.mode === "practice") handlePracticePress(midi);
    else if (transport.mode === "dictation" && transport.phase === "reproduce") handleDictationPress(midi);
  }
}

function releaseKey(midi) {
  heldKeys.delete(midi);
  const el = keyEls[midi];
  if (el) el.classList.remove("pressed");
}

/* ================= Transport ================= */
const transport = {
  playing: false,
  mode: "practice",
  phase: null, // "listen" puis "reproduce" en mode dictée
  song: null,
  bpm: 100,
  tempoPct: 100,
  startCtxTime: 0,
  startBeat: 0,
  notes: [], // notes filtrées avec état
  seq: [], // extrait à reproduire (mode dictée)
  dictIdx: 0,
  metronome: false,
  lastClickBeat: -1,
};

// Boucle A-B (inspiré d'Orfeo) : bornes en temps (beats), null = désactivé
let loopA = null;
let loopB = null;

function transpose() {
  return parseInt(document.getElementById("transpose").value, 10) || 0;
}

function withTranspose(notes) {
  const tr = transpose();
  return tr === 0 ? notes : notes.map((n) => ({ ...n, midi: n.midi + tr }));
}

// Programme le son des notes dont le temps est dans [fromBeat, toBeat)
function scheduleRange(fromBeat, toBeat) {
  for (const n of transport.notes) {
    if (n.t >= fromBeat && n.t < toBeat) {
      playTone(n.midi, transport.startCtxTime + (n.t - transport.startBeat) * spb(), Math.max(n.dur * spb() * 0.9, 0.15));
    }
  }
}

function spb() {
  return 60 / transport.bpm * (100 / transport.tempoPct);
}
function currentBeat() {
  if (!transport.playing) return 0;
  return transport.startBeat + (audioCtx.currentTime - transport.startCtxTime) / spb();
}

function filteredNotes() {
  const hand = document.getElementById("hand-select").value;
  return transport.song.notes.filter((n) => hand === "both" || n.hand === hand);
}

function dictationCount() {
  const v = document.getElementById("dictation-size").value;
  return v === "all" ? Infinity : parseInt(v, 10);
}

function startTransport() {
  ensureAudio();
  stopTransport(true);
  transport.playing = true;
  transport.mode = document.getElementById("mode-select").value;
  transport.tempoPct = parseInt(document.getElementById("tempo").value, 10);
  transport.metronome = document.getElementById("metronome").checked;
  transport.startCtxTime = audioCtx.currentTime + 0.1;
  // Count-in : 4 temps de métronome avant le début du morceau
  transport.startBeat = document.getElementById("countin").checked ? -4 : 0;
  transport.lastClickBeat = -1;
  const baseNotes = withTranspose(filteredNotes());
  if (transport.mode === "dictation") {
    transport.phase = "listen";
    transport.seq = baseNotes.slice(0, dictationCount());
    transport.dictIdx = 0;
    transport.notes = transport.seq.map((n) => ({ ...n, state: "pending" }));
  } else {
    transport.phase = null;
    transport.seq = [];
    transport.notes = baseNotes.map((n) => ({ ...n, state: "pending" }));
  }
  // En écoute et en dictée, l'application joue elle-même les notes
  if (transport.mode === "listen" || transport.mode === "dictation") {
    scheduleRange(transport.startBeat, Infinity);
  }
  // Auto-accompagnement (façon PianoL) : en pratique sur une seule main, l'autre main est jouée par l'app
  if (transport.mode === "practice") {
    const hand = document.getElementById("hand-select").value;
    if (hand !== "both") {
      for (const n of withTranspose(transport.song.notes)) {
        if (n.hand !== hand) {
          playTone(n.midi, transport.startCtxTime + (n.t - transport.startBeat) * spb(), Math.max(n.dur * spb() * 0.9, 0.15));
        }
      }
    }
  }
  score.hits = 0; score.misses = 0; score.combo = 0;
  updateScore();
  document.getElementById("score-bar").hidden = transport.mode !== "practice";
  const btn = document.getElementById("btn-play");
  btn.textContent = "⏸ Pause";
  btn.classList.add("playing");
}

function stopTransport(silent) {
  transport.playing = false;
  transport.phase = null;
  for (const m in keyEls) {
    keyEls[m].classList.remove("active", "hit-flash", "miss-flash");
    const fl = keyEls[m].querySelector(".finger-label");
    if (fl) fl.textContent = "";
  }
  if (!silent) {
    const btn = document.getElementById("btn-play");
    btn.textContent = "▶ Jouer";
    btn.classList.remove("playing");
  }
}

function togglePlay() {
  if (transport.playing) stopTransport();
  else startTransport();
}

/* ================= Pratique / score ================= */
const score = { hits: 0, misses: 0, combo: 0 };

function updateScore() {
  document.getElementById("score-hits").textContent = score.hits;
  document.getElementById("score-misses").textContent = score.misses;
  document.getElementById("score-combo").textContent = score.combo;
  const total = score.hits + score.misses;
  document.getElementById("score-accuracy").textContent =
    total === 0 ? "100%" : Math.round((score.hits / total) * 100) + "%";
}

function handlePracticePress(midi) {
  const cur = currentBeat();
  const pre = 0.25 / spb(); // fenêtre d'anticipation en temps
  const post = 0.35 / spb();
  let best = null;
  for (const n of transport.notes) {
    if (n.state !== "pending" || n.midi !== midi) continue;
    if (cur >= n.t - pre && cur <= n.t + n.dur + post) {
      if (!best || n.t < best.t) best = n;
    }
  }
  const el = keyEls[midi];
  if (best) {
    best.state = "hit";
    score.hits++;
    score.combo++;
    if (el) {
      el.classList.add("hit-flash");
      setTimeout(() => el.classList.remove("hit-flash"), 250);
    }
  } else {
    // touche jouée mais aucune note active correspondante
    let anyActive = false;
    for (const n of transport.notes) {
      if (n.state === "pending" && cur >= n.t - pre && cur <= n.t + n.dur + post) anyActive = true;
    }
    if (anyActive && el) {
      el.classList.add("miss-flash");
      setTimeout(() => el.classList.remove("miss-flash"), 200);
    }
  }
  updateScore();
}

function handleDictationPress(midi) {
  const seq = transport.seq;
  if (transport.dictIdx >= seq.length) return;
  const n = seq[transport.dictIdx];
  const el = keyEls[midi];
  if (midi === n.midi) {
    score.hits++;
    score.combo++;
    transport.dictIdx++;
    if (el) {
      el.classList.add("hit-flash");
      setTimeout(() => el.classList.remove("hit-flash"), 250);
    }
    if (transport.dictIdx >= seq.length) {
      updateScore();
      stopTransport();
      return;
    }
  } else {
    score.misses++;
    score.combo = 0;
    if (el) {
      el.classList.add("miss-flash");
      setTimeout(() => el.classList.remove("miss-flash"), 200);
    }
  }
  updateScore();
}

function updatePractice() {
  const cur = currentBeat();
  const post = 0.35 / spb();
  for (const n of transport.notes) {
    if (n.state === "pending" && cur > n.t + n.dur + post) {
      n.state = "miss";
      score.misses++;
      score.combo = 0;
      const el = keyEls[n.midi];
      if (el) {
        el.classList.add("miss-flash");
        setTimeout(() => el.classList.remove("miss-flash"), 300);
      }
      updateScore();
    }
  }
  if (transport.playing && transport.notes.length &&
      transport.notes.every((n) => n.state !== "pending")) {
    // Fin de leçon : étoiles selon la précision
    if (currentLesson) {
      const total = score.hits + score.misses;
      const acc = total ? score.hits / total : 0;
      const stars = acc >= 0.9 ? 3 : acc >= 0.75 ? 2 : acc >= 0.5 ? 1 : 0;
      if (stars > 0) saveStars(currentLesson.id, stars);
      document.getElementById("transcribe-status").textContent =
        stars > 0
          ? "⭐ Leçon « " + currentLesson.title + " » terminée : " + starsLabel(stars) + " — bravo !"
          : "Leçon « " + currentLesson.title + " » terminée sans étoile — réessaie !";
      currentLesson = null;
    }
    stopTransport();
  }
}

/* ================= Rendu des notes qui tombent ================= */
const PX_PER_SEC = 230;

function draw() {
  requestAnimationFrame(draw);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  ctx.clearRect(0, 0, w, h);

  // ligne d'arrivée
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(0, h - 2, w, 2);

  const cur = currentBeat();
  const s = spb() * PX_PER_SEC; // pixels par temps

  // Nom d'accord en direct (notes enfoncées + notes en cours de lecture)
  const activeMidis = new Set(heldKeys);
  if (transport.playing && transport.mode === "listen") {
    for (const n of transport.notes) {
      if (cur >= n.t && cur <= n.t + n.dur) activeMidis.add(n.midi);
    }
  }
  document.getElementById("chord-display").textContent = detectChord([...activeMidis]) || "—";

  // Barre de progression + marqueurs de boucle
  const fill = document.getElementById("progress-fill");
  const ma = document.getElementById("loop-marker-a");
  const mb = document.getElementById("loop-marker-b");
  if (transport.song && transport.song.duration > 0) {
    fill.style.width = Math.min(100, Math.max(0, (cur / transport.song.duration) * 100)) + "%";
    ma.hidden = loopA === null;
    mb.hidden = loopB === null;
    if (loopA !== null) ma.style.left = (loopA / transport.song.duration) * 100 + "%";
    if (loopB !== null) mb.style.left = (loopB / transport.song.duration) * 100 + "%";
  }

  if (!transport.playing || !transport.song) return;

  // Boucle A-B : retour au point A quand on dépasse B
  if (transport.playing && loopA !== null && loopB !== null && cur > loopB) {
    transport.startCtxTime = audioCtx.currentTime - (loopA - transport.startBeat) * spb();
    if (transport.mode === "listen" || transport.mode === "dictation") scheduleRange(loopA, loopB + 0.001);
    if (transport.mode === "practice") {
      for (const n of transport.notes) if (n.t >= loopA && n.t <= loopB) n.state = "pending";
    }
    transport.lastClickBeat = -1;
  }

  // Dictée : fin de la phase d'écoute -> début de la reproduction
  if (transport.mode === "dictation" && transport.phase === "listen" && transport.seq.length) {
    const end = transport.seq.reduce((m, n) => Math.max(m, n.t + n.dur), 0);
    if (cur > end + 0.3) {
      transport.phase = "reproduce";
      document.getElementById("score-bar").hidden = false;
      for (const m in keyEls) {
        keyEls[m].classList.remove("active");
        const fl = keyEls[m].querySelector(".finger-label");
        if (fl) fl.textContent = "";
      }
    }
  }

  // Dictée, phase reproduction : on fige les notes et on surligne la touche attendue
  if (transport.mode === "dictation" && transport.phase === "reproduce") {
    const n = transport.seq[transport.dictIdx];
    if (n) {
      const el = keyEls[n.midi];
      if (el) {
        el.classList.add("active");
        const fl = el.querySelector(".finger-label");
        if (fl) fl.textContent = n.finger;
      }
    }
    return;
  }

  // métronome
  if (transport.metronome) {
    const beat = Math.floor(cur);
    if (beat !== transport.lastClickBeat && cur >= 0) {
      transport.lastClickBeat = beat;
      playClick(audioCtx.currentTime, beat % 4 === 0);
    }
  }

  for (const n of transport.notes) {
    const yBottom = h - (n.t - cur) * s;
    const yTop = yBottom - n.dur * s;
    if (yBottom < -60 || yTop > h + 60) continue;
    const r = keyRects[n.midi];
    if (!r) continue;
    const color = n.hand === "L" ? "#ff9f43" : "#5b8cff";
    const dim = n.state === "hit" ? 0.35 : n.state === "miss" ? 0.2 : 1;
    ctx.globalAlpha = dim;
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    const grad = ctx.createLinearGradient(0, yTop, 0, yBottom);
    grad.addColorStop(0, shade(color, 0.35));
    grad.addColorStop(1, color);
    ctx.fillStyle = grad;
    roundRect(ctx, r.x + 1.5, yTop, r.w - 3, Math.max(yBottom - yTop, 6), 4);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
    // doigt
    ctx.fillStyle = "#0f1220";
    ctx.font = "bold " + Math.min(14, r.w * 0.4) + "px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(n.finger), r.x + r.w / 2, yTop + Math.min(12, (yBottom - yTop) / 2));

    // allumage de la touche pendant la note (mode écoute) ou note active
    const el = keyEls[n.midi];
    if (el && transport.mode === "listen" && cur >= n.t && cur <= n.t + n.dur) {
      el.classList.add("active");
    } else if (el && transport.mode === "listen") {
      el.classList.remove("active");
    }
    if (el && transport.mode === "practice" && n.state === "pending" && cur >= n.t - 0.25 / spb()) {
      el.classList.add("active");
      const fl = el.querySelector(".finger-label");
      if (fl) fl.textContent = n.finger;
    } else if (el && transport.mode === "practice" && n.state === "pending") {
      el.classList.remove("active");
    }
  }

  if (transport.mode === "practice") updatePractice();
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, (n >> 16) + 255 * amt);
  const g = Math.min(255, ((n >> 8) & 255) + 255 * amt);
  const b = Math.min(255, (n & 255) + 255 * amt);
  return "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")";
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}

/* ================= Bibliothèque de morceaux ================= */
const songSelect = document.getElementById("song-select");

function loadCustomSongs() {
  try {
    return JSON.parse(localStorage.getItem("pianoLearnCustom") || "[]");
  } catch {
    return [];
  }
}

function allSongs() {
  const custom = loadCustomSongs().map((s) => buildSong(s.title, "Perso", s.bpm || 100, s.text));
  return SONGS.concat(custom);
}

function refreshSongList(selectTitle) {
  const songs = allSongs();
  songSelect.innerHTML = "";
  songs.forEach((s, i) => {
    const opt = document.createElement("option");
    opt.value = i;
    opt.textContent = `${s.title} — ${s.difficulty} (${s.bpm} BPM)`;
    songSelect.appendChild(opt);
  });
  if (selectTitle) {
    const idx = songs.findIndex((s) => s.title === selectTitle);
    if (idx >= 0) songSelect.value = idx;
  }
}

function currentSong() {
  return allSongs()[parseInt(songSelect.value, 10)];
}

/* ================= Éditeur de morceau ================= */
const editor = document.getElementById("song-editor");
document.getElementById("btn-add-song").addEventListener("click", () => {
  editor.hidden = !editor.hidden;
});
document.getElementById("btn-cancel-song").addEventListener("click", () => {
  editor.hidden = true;
});
document.getElementById("btn-save-song").addEventListener("click", () => {
  const name = document.getElementById("new-song-name").value.trim();
  const text = document.getElementById("new-song-notes").value;
  if (!name) return alert("Donne un nom au morceau.");
  try {
    buildSong(name, "Perso", 100, text); // valide le format
  } catch (e) {
    return alert("Format invalide : " + e.message);
  }
  const custom = loadCustomSongs();
  custom.push({ title: name, bpm: 100, text });
  localStorage.setItem("pianoLearnCustom", JSON.stringify(custom));
  refreshSongList(name);
  editor.hidden = true;
  document.getElementById("new-song-name").value = "";
  document.getElementById("new-song-notes").value = "";
});

/* ================= Transcription audio -> partition ================= */
document.getElementById("btn-transcribe").addEventListener("click", async () => {
  const fileInput = document.getElementById("audio-file");
  const status = document.getElementById("transcribe-status");
  const file = fileInput.files[0];
  if (!file) return alert("Choisis d'abord un fichier audio.");
  const bpm = Math.min(240, Math.max(40, parseInt(document.getElementById("audio-bpm").value, 10) || 100));
  const btn = document.getElementById("btn-transcribe");
  btn.disabled = true;
  try {
    status.textContent = "⏳ Décodage et analyse de la mélodie…";
    const text = await transcribeAudioFile(file, bpm, (p) => {
      status.textContent = "⏳ Analyse de la mélodie… " + Math.round(p * 100) + "%";
    });
    const title = file.name.replace(/\.[^.]+$/, "") + " (transcription)";
    buildSong(title, "Transcription", bpm, text); // valide
    const custom = loadCustomSongs();
    custom.push({ title, bpm, text });
    localStorage.setItem("pianoLearnCustom", JSON.stringify(custom));
    refreshSongList(title);
    transport.song = currentSong();
    transport.bpm = transport.song.bpm;
    const count = text.split("\n").filter((l) => l && !l.startsWith("R:")).length;
    status.textContent = "✅ Partition créée : " + count + " notes — « " + title + " » ajouté à la bibliothèque.";
  } catch (e) {
    status.textContent = "❌ " + e.message;
  } finally {
    btn.disabled = false;
  }
});

/* ================= Transcription depuis le micro ================= */
let micSession = null;

document.getElementById("btn-mic").addEventListener("click", async () => {
  const btn = document.getElementById("btn-mic");
  const status = document.getElementById("transcribe-status");
  if (micSession) {
    // Arrêt de l'enregistrement -> transcription
    btn.disabled = true;
    btn.textContent = "🎤 Enregistrement…";
    const buf = await micSession.stop();
    const maxLevel = micSession.maxLevel();
    micSession = null;
    const bpm = Math.min(240, Math.max(40, parseInt(document.getElementById("audio-bpm").value, 10) || 100));
    try {
      status.textContent = "⏳ Transcription de l'enregistrement micro…";
      const text = transcribeBuffer(buf, bpm, (p) => {
        status.textContent = "⏳ Transcription… " + Math.round(p * 100) + "%";
      });
      const title = "Enregistrement micro " + new Date().toLocaleTimeString("fr-FR");
      buildSong(title, "Transcription", bpm, text);
      const custom = loadCustomSongs();
      custom.push({ title, bpm, text });
      localStorage.setItem("pianoLearnCustom", JSON.stringify(custom));
      refreshSongList(title);
      transport.song = currentSong();
      transport.bpm = transport.song.bpm;
      const count = text.split("\n").filter((l) => l && !l.startsWith("R:")).length;
      status.textContent = "✅ Partition créée depuis le micro : " + count + " notes — « " + title + " » (niveau max capté : " + maxLevel.toFixed(4) + ")";
    } catch (e) {
      status.textContent = "❌ " + e.message;
    } finally {
      btn.disabled = false;
      btn.textContent = "🎤 Enregistrer depuis le micro";
    }
    return;
  }
  // Démarrage de l'enregistrement
  try {
    status.textContent = "🎤 Enregistrement… joue ou chante la mélodie, puis reclique pour transcrire.";
    btn.textContent = "⏹ Arrêter et transcrire";
    micSession = await recordFromMic((midi, level) => {
      const bars = Math.min(10, Math.round(level * 300));
      const meter = "▮".repeat(bars) + "▯".repeat(10 - bars);
      if (midi > 0) status.textContent = "🎤 " + meter + " Note : " + midiToName(midi);
      else status.textContent = "🎤 " + meter + " (attente de note…)";
    });
  } catch (e) {
    status.textContent = "❌ Micro inaccessible : " + e.message + " (vérifie les permissions du navigateur)";
    btn.textContent = "🎤 Enregistrer depuis le micro";
  }
});

/* ================= Boucle A-B ================= */
function loopButtonLabel() {
  const btn = document.getElementById("btn-loop-toggle");
  btn.textContent = loopA !== null && loopB !== null ? "🔁 Boucle : on" : "🔁 Boucle : off";
}
document.getElementById("btn-loop-a").addEventListener("click", () => {
  loopA = transport.playing ? currentBeat() : 0;
  if (loopB !== null && loopB <= loopA) loopB = null;
  loopButtonLabel();
});
document.getElementById("btn-loop-b").addEventListener("click", () => {
  loopB = transport.playing ? currentBeat() : (transport.song ? transport.song.duration : 0);
  if (loopA !== null && loopB <= loopA) loopA = Math.max(0, loopB - 4);
  loopButtonLabel();
});
document.getElementById("btn-loop-toggle").addEventListener("click", () => {
  if (loopA !== null && loopB !== null) { loopA = null; loopB = null; }
  else if (transport.song) { loopA = 0; loopB = transport.song.duration; }
  loopButtonLabel();
});

/* ================= Import de fichier MIDI ================= */
document.getElementById("btn-import-midi").addEventListener("click", async () => {
  const status = document.getElementById("transcribe-status");
  const file = document.getElementById("midi-file").files[0];
  if (!file) return alert("Choisis d'abord un fichier .mid / .midi.");
  try {
    status.textContent = "⏳ Lecture du fichier MIDI…";
    const parsed = parseMidiFile(await file.arrayBuffer());
    if (!parsed.notes.length) throw new Error("Aucune note trouvée dans ce fichier.");
    const text = midiNotesToSongText(parsed.notes);
    const title = file.name.replace(/\.[^.]+$/, "") + " (MIDI)";
    buildSong(title, "MIDI", parsed.bpm, text); // valide
    const custom = loadCustomSongs();
    custom.push({ title, bpm: parsed.bpm, text });
    localStorage.setItem("pianoLearnCustom", JSON.stringify(custom));
    refreshSongList(title);
    transport.song = currentSong();
    transport.bpm = transport.song.bpm;
    status.textContent = "✅ " + parsed.notes.length + " notes importées — « " + title + " » ajouté à la bibliothèque.";
  } catch (e) {
    status.textContent = "❌ " + e.message;
  }
});

/* ================= Leçons (parcours guidé, façon PianoL) ================= */
let currentLesson = null;
const lessonsPanel = document.getElementById("lessons-panel");

function renderLessons() {
  const stars = loadStars();
  const list = document.getElementById("lessons-list");
  list.innerHTML = "";
  LESSONS.forEach((l, i) => {
    const item = document.createElement("div");
    item.className = "lesson-item" + (stars[l.id] ? " done" : "");
    const num = document.createElement("div");
    num.className = "num";
    num.textContent = stars[l.id] ? "✓" : i + 1;
    const info = document.createElement("div");
    info.className = "info";
    const title = document.createElement("div");
    title.className = "title";
    title.textContent = l.title;
    const desc = document.createElement("div");
    desc.className = "desc";
    desc.textContent = l.desc;
    info.appendChild(title);
    info.appendChild(desc);
    const st = document.createElement("div");
    st.className = "stars";
    st.textContent = starsLabel(stars[l.id] || 0);
    item.appendChild(num);
    item.appendChild(info);
    item.appendChild(st);
    item.addEventListener("click", () => loadLesson(l));
    list.appendChild(item);
  });
}

function loadLesson(l) {
  currentLesson = l;
  transport.song = buildSong(l.title, "Leçon", l.bpm, l.text);
  transport.bpm = l.bpm;
  document.getElementById("mode-select").value = "practice";
  document.getElementById("hand-select").value = "both";
  lessonsPanel.hidden = true;
  document.getElementById("transcribe-status").textContent =
    "📚 Leçon « " + l.title + " » chargée — lance la lecture et joue avec !";
}

document.getElementById("btn-lessons").addEventListener("click", () => {
  lessonsPanel.hidden = !lessonsPanel.hidden;
  if (!lessonsPanel.hidden) renderLessons();
});

/* ================= Volume, noms de notes, clavier MIDI, progression ================= */
document.getElementById("volume").addEventListener("input", (e) => {
  if (masterGain) masterGain.gain.value = (e.target.value / 100) * 0.5;
});

document.getElementById("note-names").addEventListener("change", (e) => {
  const show = e.target.checked;
  for (let m = MIDI_MIN; m <= MIDI_MAX; m++) {
    if (isBlack(m)) continue;
    const el = keyEls[m];
    let lbl = el.querySelector(".note-label");
    if (!lbl) {
      lbl = document.createElement("span");
      lbl.className = "note-label";
      el.insertBefore(lbl, el.querySelector(".finger-label"));
    }
    lbl.textContent = show || m % 12 === 0 ? noteName(m) : "";
  }
});

document.getElementById("btn-midi").addEventListener("click", async () => {
  const status = document.getElementById("transcribe-status");
  if (!navigator.requestMIDIAccess) {
    status.textContent = "❌ Web MIDI non supporté par ce navigateur (Chrome/Edge récente OK).";
    return;
  }
  try {
    const access = await navigator.requestMIDIAccess();
    let count = 0;
    access.inputs.forEach((input) => {
      count++;
      input.onmidimessage = (msg) => {
        const cmd = msg.data[0], note = msg.data[1], vel = msg.data[2];
        if (cmd === 0x90 && vel > 0) pressKey(note, true);
        else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) releaseKey(note);
      };
    });
    status.textContent = count
      ? "🎹 Clavier MIDI connecté (" + count + " entrée(s)) — joue dessus !"
      : "🎹 Aucun clavier MIDI détecté. Branche-le puis reclique.";
  } catch (e) {
    status.textContent = "❌ MIDI : " + e.message;
  }
});

document.getElementById("progress").addEventListener("click", (e) => {
  if (!transport.song || !transport.playing || !transport.song.duration || !audioCtx) return;
  const rect = e.currentTarget.getBoundingClientRect();
  const beat = ((e.clientX - rect.left) / rect.width) * transport.song.duration;
  transport.startCtxTime = audioCtx.currentTime - (beat - transport.startBeat) * spb();
  if (transport.mode === "listen" || transport.mode === "dictation") scheduleRange(beat, Infinity);
  if (transport.mode === "practice") {
    for (const n of transport.notes) n.state = n.t + n.dur < beat ? "miss" : "pending";
    score.hits = 0; score.misses = 0; score.combo = 0;
    updateScore();
  }
});

/* ================= Contrôles ================= */
document.getElementById("btn-play").addEventListener("click", togglePlay);
document.getElementById("btn-stop").addEventListener("click", () => stopTransport());
document.getElementById("tempo").addEventListener("input", (e) => {
  document.getElementById("tempo-value").textContent = e.target.value + "%";
});
songSelect.addEventListener("change", () => {
  currentLesson = null;
  transport.song = currentSong();
  transport.bpm = transport.song.bpm;
});

window.addEventListener("resize", layoutKeyboard);

/* ================= Init ================= */
buildKeyboard();
refreshSongList();
transport.song = currentSong();
transport.bpm = transport.song.bpm;
requestAnimationFrame(draw);
