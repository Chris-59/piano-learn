"use strict";
/* Le lecteur : horloge, programmation du son, jugement du jeu, clavier et notes qui descendent. */

const $ = (id) => document.getElementById(id);
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
};
const SET = Object.assign({ naming: "fr", labels: "all", fingers: true, staffNames: false, volume: 80, accomp: true, metro: false, countin: true, ramp: true, ear: "4", view: "both", mode: "wait" }, store.get("pianoLearnSettings", {}), { transpose: 0 });
const saveSet = () => { const { transpose, ...s } = SET; store.set("pianoLearnSettings", s); };
AUDIO.volume = SET.volume / 100;

const FR = ["Do", "Do♯", "Ré", "Ré♯", "Mi", "Fa", "Fa♯", "Sol", "Sol♯", "La", "La♯", "Si"];
const EN = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];
const LET_FR = ["Do", "Ré", "Mi", "Fa", "Sol", "La", "Si"];
function nameOf(m, key) { // avec une armure, l'écriture suit la partition (Si♭ ou La♯)
  const p = ((m % 12) + 12) % 12, fr = SET.naming === "fr";
  if (key === undefined || key === null) return (fr ? FR : EN)[p];
  const s = spell(p + 60, key);
  return (fr ? LET_FR[s.dia % 7] : "CDEFGAB"[s.dia % 7]) + (s.alter > 0 ? "♯" : s.alter < 0 ? "♭" : "");
}
const octOf = (m) => Math.floor(m / 12) - (SET.naming === "en" ? 1 : 2);

const C = { ink: "#2f3b52", soft: "#5c6880", line: "#aab5c7", right: "#9dbbe0", rightD: "#3f6596", left: "#e6b3ab", leftD: "#93524a", good: "#a3cfb4", goodD: "#2f6b49", bad: "#e3a9b4", badD: "#93394e" };

const P = {
  song: null, notes: [], mine: [], eng: null, free: false,
  mode: "wait", hand: "both", tempo: 1,
  playing: false, pos: 0, aT: 0, aB: 0, sched: 0, voices: [], t0: 0,
  loop: null, hits: 0, slips: 0, missed: 0, combo: 0, full: true, waiting: false, dict: null,
  lo: 48, hi: 84, onFinish: null,
};
const bps = () => (P.song.bpm / 60) * P.tempo;

/* ================= Clavier à l'écran ================= */
const K = { el: {}, rect: {}, held: new Map() };

function buildKeys(lo, hi) {
  while (isBlackKey(lo)) lo--;
  while (isBlackKey(hi)) hi++;
  P.lo = lo; P.hi = hi; K.el = {};
  const box = $("keys");
  box.textContent = "";
  for (let m = lo; m <= hi; m++) {
    const d = document.createElement("div");
    d.className = "k " + (isBlackKey(m) ? "b" : "w");
    d.dataset.m = m;
    d.append(document.createElement("i"), document.createElement("span"));
    box.append(d);
    K.el[m] = d;
  }
  layoutKeys(); labelKeys();
}

function layoutKeys() {
  const W = $("keys").clientWidth;
  let whites = 0;
  for (let m = P.lo; m <= P.hi; m++) if (!isBlackKey(m)) whites++;
  const w = W / whites, bw = w * 0.6;
  let x = 0;
  for (let m = P.lo; m <= P.hi; m++) {
    if (isBlackKey(m)) K.rect[m] = { x: x - bw / 2 + ({ 1: -1, 3: 1, 6: -1.4, 8: 0, 10: 1.4 }[m % 12] * w) / 14, w: bw, b: true };
    else { K.rect[m] = { x, w, b: false }; x += w; }
    K.el[m].style.left = K.rect[m].x + "px";
    K.el[m].style.width = K.rect[m].w + "px";
  }
  K.w = w;
}

// Touches de l'ordinateur, repérées par leur position : marche en AZERTY comme en QWERTY
const PC = ["KeyA", "KeyW", "KeyS", "KeyE", "KeyD", "KeyF", "KeyT", "KeyG", "KeyY", "KeyH", "KeyU", "KeyJ", "KeyK", "KeyO", "KeyL", "KeyP", "Semicolon"];
const azerty = /^fr(?!-CA)/i.test(navigator.language || "");
const pcLabels = (azerty ? "QZSEDFTGYHUJKOLPM" : "AWSEDFTGYHUJKOLP;").split("");
let pcBase = 60;
if (navigator.keyboard && navigator.keyboard.getLayoutMap) navigator.keyboard.getLayoutMap().then((map) => {
  PC.forEach((c, i) => { if (map.get(c)) pcLabels[i] = map.get(c).toUpperCase(); });
  if (P.song || P.free) labelKeys();
}).catch(() => {});

function labelKeys() {
  for (const m in K.el) {
    const mid = +m, s = K.el[m].lastChild, white = !isBlackKey(mid);
    let t = "";
    if (SET.labels === "pc") t = pcLabels[mid - pcBase] || "";
    else if (SET.labels === "do") t = mid % 12 === 0 ? nameOf(mid) + (Math.floor(mid / 12) - 2 + (SET.naming === "en" ? 1 : 0)) : "";
    else if (SET.labels === "all" && white && K.w > 19) t = nameOf(mid);
    s.textContent = t;
  }
  $("player").classList.toggle("nofing", !SET.fingers);
}

// Souris et tactile, avec glissando
const ptr = new Map();
const keyAt = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); const k = el && el.closest && el.closest(".k"); return k ? +k.dataset.m : null; };
function ptrMove(e) {
  if (!ptr.has(e.pointerId)) return;
  const m = keyAt(e), old = ptr.get(e.pointerId);
  if (m === old) return;
  if (old !== null) release(old, "p" + e.pointerId);
  ptr.set(e.pointerId, m);
  if (m !== null) press(m, 0.7, "p" + e.pointerId);
}
$("keys").addEventListener("pointerdown", (e) => { e.preventDefault(); ptr.set(e.pointerId, null); ptrMove(e); });
addEventListener("pointermove", ptrMove);
for (const t of ["pointerup", "pointercancel"]) addEventListener(t, (e) => {
  const m = ptr.get(e.pointerId);
  if (m !== undefined && m !== null) release(m, "p" + e.pointerId);
  ptr.delete(e.pointerId);
});

function press(m, vel, src) {
  ensureAudio();
  const old = K.held.get(m);
  if (old) old.off();
  const mic = src === "mic";
  K.held.set(m, mic ? { off() {} } : playNote(m, 0, null, vel));
  const el = K.el[m];
  if (el) el.classList.add("down");
  touchDay();
  if (P.free) freeOn(m);
  else if (P.playing) judge(m);
}
function release(m) {
  const v = K.held.get(m);
  K.held.delete(m);
  if (K.el[m]) K.el[m].classList.remove("down");
  if (v) { if (AUDIO.pedal) AUDIO.sustained.add(v); else v.off(); }
  if (P.free) freeOff(m);
}
function pedal(on) {
  AUDIO.pedal = on;
  if (!on) { AUDIO.sustained.forEach((v) => v.off()); AUDIO.sustained.clear(); }
}
function flash(m, cls) {
  const el = K.el[m];
  if (!el) return;
  el.classList.add(cls);
  setTimeout(() => el.classList.remove(cls), cls === "ok" ? 200 : 320);
}

/* ================= Chargement ================= */
function transposed(song, tr) {
  if (!tr) return song;
  let key = (((song.key + 7 * tr) % 12) + 12) % 12;
  if (key > 6) key -= 12;
  return { ...song, key, tr, notes: song.notes.map((n) => ({ ...n, midi: n.midi + tr })) };
}

function loadSong(song) {
  pause();
  P.free = false; P.src = song; P.loop = null; P.tempo = 1;
  if (!song.hands.includes(P.hand)) P.hand = "both";
  prepare(0);
}

function prepare(pos) {
  P.song = transposed(P.src, SET.transpose);
  P.notes = P.song.notes.map((n) => ({ ...n, st: "" }));
  P.song = { ...P.song, notes: P.notes };
  P.mine = P.notes.filter((n) => P.mode !== "listen" && (P.hand === "both" || n.hand === P.hand));
  P.mineSet = new Set(P.mine);
  P.eng = engrave(P.song);
  const ms = P.notes.map((n) => n.midi);
  let lo = Math.min(...ms) - 2, hi = Math.max(...ms) + 2;
  const need = innerWidth < 620 ? 17 : 36;
  while (hi - lo < need) { if (lo > 21 && (hi + lo) / 2 > 60) lo--; else if (hi < 108) hi++; else lo--; if (hi - lo < need && lo > 21) lo--; }
  const own = P.mine.length ? P.mine : P.notes;
  pcBase = Math.floor(Math.min(...own.map((n) => n.midi)) / 12) * 12;
  buildKeys(Math.max(21, lo), Math.min(108, hi));
  sizeCanvases();
  P.dict = null;
  seek(pos);
}

function seek(pos) {
  cancelSound();
  P.pos = Math.max(0, Math.min(pos, P.song.duration));
  P.aT = audioCtx ? audioCtx.currentTime : 0; P.aB = P.pos; P.sched = P.pos;
  P.notes.forEach((n) => { n.st = n.t < P.pos - 0.01 ? "skip" : ""; });
  P.hits = P.slips = P.missed = P.combo = 0;
  P.full = P.pos < 0.01; P.waiting = false; P.passBad = 0; P.countEnd = -99; P.slipT = {};
  if (P.mode === "ear") startDict();
  if (P.playing) begin();
  showScore();
}

function cancelSound() {
  const now = audioCtx ? audioCtx.currentTime : 0;
  P.voices.forEach((v) => { if (!v.done || v.start > now) v.cancel(); });
  P.voices = [];
}

/* ================= Lecture ================= */
function play() {
  if (!P.song || P.playing) return;
  ensureAudio();
  if (P.pos >= P.song.duration - 0.01 || (!P.loop && P.mode !== "ear" && P.mode !== "listen" && !P.mine.some((n) => !n.st))) seek(P.loop ? P.loop[0] : 0);
  P.playing = true;
  begin();
  uiPlay();
}
function begin() {
  P.aT = audioCtx.currentTime + 0.06; P.aB = P.pos; P.sched = P.pos;
  if (P.mode === "ear") { dictListen(); return; }
  if (SET.countin && P.mode !== "wait") {
    const beats = P.song.sig[1] === 8 ? P.song.bar : Math.max(3, P.song.bar);
    P.countEnd = P.pos; P.aB = P.pos - beats; P.sched = P.aB - 0.001;
  }
}
function pause() {
  if (P.playing) { P.pos = Math.max(0, P.pos, P.countEnd || 0); P.playing = false; }
  P.waiting = false;
  cancelSound();
  if (P.dict) P.dict.timer = clearTimeout(P.dict.timer);
  uiPlay();
}

// Prochain groupe de notes attendu de l'élève
function nextGroup() {
  const end = P.loop ? P.loop[1] - 0.01 : Infinity;
  const f = P.mine.find((n) => !n.st && n.t < end);
  return f ? P.mine.filter((n) => !n.st && Math.abs(n.t - f.t) < 0.04) : null;
}
function expectedNotes() {
  if (!P.playing || !P.song) return [];
  if (P.mode === "ear") return P.dict && P.dict.phase === "play" ? P.dict.groups[P.dict.g].filter((n) => !n.st).map((n) => n.midi) : [];
  const g = nextGroup();
  return g ? g.map((n) => n.midi) : [];
}

function tick() {
  if (!P.playing || P.mode === "ear") return;
  const now = audioCtx.currentTime, r = bps();
  let p = P.aB + (now - P.aT) * r, cap = Infinity;
  if (P.mode === "wait") {
    const g = nextGroup();
    P.waiting = false;
    if (g) {
      cap = g[0].t;
      if (p >= cap) { p = cap; P.aB = cap; P.aT = now; P.waiting = true; }
    }
  }
  if (P.loop && p >= P.loop[1]) {
    if (SET.ramp && P.mode === "rhythm") { // passage sans faute : on accélère un peu
      const bad = P.slips + P.missed + P.mine.filter((n) => !n.st && n.t >= P.loop[0] - 0.01 && n.t < P.loop[1] - 0.01).length;
      if (bad === (P.passBad || 0) && P.tempo < 1) { P.tempo = Math.min(1, Math.round(P.tempo * 20 + 1) / 20); toast("Sans faute ! Tempo : " + Math.round(P.tempo * 100) + " %"); uiPlay(); }
      P.passBad = P.slips + P.missed;
    }
    P.notes.forEach((n) => { if (n.t >= P.loop[0] - 0.01 && n.t < P.loop[1] - 0.01) n.st = ""; });
    cancelSound();
    P.full = false; p = P.loop[0]; P.aB = p; P.aT = now; P.sched = p; cap = P.mode === "wait" ? p : cap;
  }
  P.pos = p;
  if (P.mode === "rhythm") {
    const late = 0.24 * r;
    for (const n of P.mine) {
      if (n.t > p) break;
      if (!n.st && n.t < p - late && (!P.loop || n.t >= P.loop[0] - 0.01)) { n.st = "miss"; P.missed++; P.combo = 0; showScore(); }
    }
  }
  // Programmation du son un peu à l'avance
  const until = Math.min(p + 0.16 * r, cap - 0.005, P.loop ? P.loop[1] : Infinity);
  if (until > P.sched) {
    const at = (t) => P.aT + (t - P.aB) / r;
    const auto = P.mode === "listen" || (SET.accomp && !LISTEN.on);
    for (const n of P.notes) {
      if (n.t < P.sched || n.t >= until || (P.mineSet.has(n)) || !auto) continue;
      const solo = P.mode === "listen" && P.hand !== "both" && n.hand !== P.hand;
      if (solo) continue;
      let d = n.dur;
      if (P.song.pedal) d = Math.max(d, (Math.floor(n.t / P.song.bar + 1e-6) + 1) * P.song.bar - n.t);
      P.voices.push(playNote(n.midi, at(n.t), Math.max(0.12, d / r), P.mode === "listen" ? (n.hand === "L" ? 0.52 : 0.7) : 0.42));
    }
    const unit = P.song.sig[1] === 8 ? 0.5 : 1;
    for (let b = Math.ceil(P.sched / unit - 1e-6) * unit; b < until; b += unit) {
      const counting = b < P.countEnd - 0.01;
      if (counting || (SET.metro && P.mode !== "wait")) P.voices.push(playClick(Math.max(now, at(b)), Math.abs(((b % P.song.bar) + P.song.bar) % P.song.bar) < 0.01));
    }
    P.sched = until;
    if (P.voices.length > 200) P.voices = P.voices.slice(-100);
  }
  if (p >= P.song.duration + 0.25) finish();
}

function finish() {
  const r = { mode: P.mode, full: P.full, hits: P.hits, slips: P.slips, missed: P.missed, total: P.mine.length };
  pause();
  P.pos = P.song.duration;
  if (P.onFinish) P.onFinish(r);
}

/* ================= Jugement ================= */
function judge(m) {
  if (P.mode === "listen") return;
  if (P.mode === "ear") { judgeDict(m); return; }
  const r = bps(), now = P.aB + (audioCtx.currentTime - P.aT) * r;
  if (now < P.countEnd - 0.3 * r) return;
  if (P.mode === "wait") {
    const g = nextGroup();
    if (!g) return;
    const n = g.find((x) => x.midi === m);
    if (n) {
      n.st = "ok"; flash(m, "ok");
      // L'élève va plus vite que le tempo : le morceau le rattrape
      if (g.length === 1 && g[0].t > now) { P.sched = Math.max(P.sched, n.t - 0.02); P.aB = n.t; P.aT = audioCtx.currentTime; }
      if (!P.slipT[n.t]) P.hits++;
      P.combo++;
    } else if (g[0].t - now < 0.5 * r) {
      flash(m, "ko"); P.slipT[g[0].t] = true; P.combo = 0;
    }
    showScore();
    return;
  }
  // En rythme
  let best = null;
  for (const n of P.mine) {
    if (n.t > now + 0.3 * r) break;
    if (n.midi !== m || n.st) continue;
    const d = Math.abs(n.t - now) / r;
    if (d < 0.24 && (!best || d < best[1])) best = [n, d, now - n.t];
  }
  if (best) {
    best[0].st = "ok"; P.hits++; P.combo++;
    flash(m, "ok");
    showJudge(best[1] < 0.07 ? "Parfait" : best[1] < 0.13 ? "Bien" : best[2] < 0 ? "Un peu tôt" : "Un peu tard", best[1] < 0.13 ? C.goodD : C.soft);
  } else { P.slips++; P.combo = 0; flash(m, "ko"); }
  showScore();
}

function accuracy(r) {
  return r.mode === "wait" ? r.hits / Math.max(1, r.total) : r.hits / Math.max(1, r.total + r.slips * 0.5);
}

/* ================= À l'oreille ================= */
function startDict() {
  if (P.dict) clearTimeout(P.dict.timer);
  const size = SET.ear === "all" ? Infinity : +SET.ear, groups = [];
  for (const n of P.mine.filter((x) => !x.st)) {
    const g = groups[groups.length - 1];
    if (g && Math.abs(g[0].t - n.t) < 0.04) g.push(n); else groups.push([n]);
  }
  const chunks = [];
  for (let i = 0; i < groups.length; i += size) { chunks.push(groups.slice(i, i + size)); if (size === Infinity) break; }
  P.dict = { chunks, c: 0, groups: chunks[0] || [], g: 0, phase: "idle", errs: 0, timer: 0 };
}
function dictListen() {
  const d = P.dict;
  clearTimeout(d.timer); cancelSound();
  if (!d.groups.length) { finish(); return; }
  const r = bps(), t0 = audioCtx.currentTime + 0.35, a = d.groups[0][0].t;
  let end = 0;
  d.groups.flat().forEach((n) => { if (d.g === 0) n.st = ""; P.voices.push(playNote(n.midi, t0 + (n.t - a) / r, n.dur / r, 0.65)); end = Math.max(end, (n.t + n.dur - a) / r); });
  d.phase = "listen"; P.pos = a; showScore();
  d.timer = setTimeout(() => { d.phase = "play"; d.errs = 0; showDict(); }, (end + 0.45) * 1000);
  showDict();
}
function judgeDict(m) {
  const d = P.dict;
  if (d.phase !== "play") return;
  const g = d.groups[d.g], n = g.find((x) => !x.st && x.midi === m);
  if (n) {
    n.st = "ok"; flash(m, "ok"); P.pos = n.t;
    if (!d.errs) P.hits++;
    if (g.every((x) => x.st)) { d.g++; d.errs = 0; }
    if (d.g >= d.groups.length) {
      d.phase = "won";
      d.timer = setTimeout(() => {
        d.c++; d.g = 0; d.groups = d.chunks[d.c] || [];
        if (d.groups.length) dictListen(); else finish();
      }, 900);
    }
  } else if (!g.some((x) => x.midi === m)) { d.errs++; flash(m, "ko"); }
  showDict(); showScore();
}

/* ================= Jeu libre ================= */
const FREE = { trail: [], rec: null, span: 48 };
function freeOn(m) {
  const t = performance.now() / 1000;
  FREE.trail.push({ midi: m, a: t, b: null });
  if (FREE.rec) FREE.rec.notes.push({ midi: m, a: t, b: null });
}
function freeOff(m) {
  const t = performance.now() / 1000;
  for (const l of [FREE.trail, FREE.rec ? FREE.rec.notes : []]) for (const n of l) if (n.midi === m && n.b === null) n.b = t;
}

/* ================= Dessin ================= */
const cv = {};
function sizeCanvas(id) {
  const el = $(id), r = devicePixelRatio || 1;
  const w = el.clientWidth, h = el.clientHeight;
  if (!w || !h) return null;
  if (el.width !== Math.round(w * r) || el.height !== Math.round(h * r)) { el.width = Math.round(w * r); el.height = Math.round(h * r); }
  const c = el.getContext("2d");
  c.setTransform(r, 0, 0, r, 0, 0);
  return { c, w, h };
}
function sizeCanvases() {
  for (const id of ["staff", "fall", "tl"]) cv[id] = sizeCanvas(id);
  if (P.song && !P.free) drawTimelineBase();
}

const noteFill = (n) => (n.st === "ok" ? C.good : n.st === "miss" ? C.bad : n.hand === "L" ? C.left : C.right);

function drawFall() {
  const o = cv.fall;
  if (!o) return;
  const { c, w, h } = o;
  c.fillStyle = "#f3f5fa"; c.fillRect(0, 0, w, h);
  for (let m = P.lo; m <= P.hi; m++) {
    const r = K.rect[m];
    if (r.b) { c.fillStyle = "#e9edf5"; c.fillRect(r.x, 0, r.w, h); }
    else if (m % 12 === 0 || m % 12 === 5) { c.fillStyle = m % 12 === 0 ? "#cdd6e4" : "#e0e6f0"; c.fillRect(r.x - 0.5, 0, 1, h); }
  }
  if (P.free) { drawTrail(c, w, h); return; }
  const song = P.song, pps = Math.max(95, h / 3.2), ppb = Math.min(pps / (song.bpm / 60), h / 2.6) * (song.minRow || 1);
  const Y = (t) => h - (t - P.pos) * ppb;
  c.textAlign = "center"; c.textBaseline = "middle";
  // Mesures
  for (let b = Math.ceil(P.pos / song.bar); Y(b * song.bar) > 0; b++) {
    if (b * song.bar > song.duration + 0.01) break;
    c.fillStyle = "#cdd6e4"; c.fillRect(0, Y(b * song.bar) - 0.5, w, 1);
    c.fillStyle = "#7c889e"; c.font = "600 11px Figtree, sans-serif"; c.fillText(b + 1, 13, Y(b * song.bar) - 9);
  }
  if (P.loop) { c.fillStyle = "#2f3b520d"; const a = Y(P.loop[1]), b = Y(P.loop[0]); c.fillRect(0, a, w, b - a); }
  for (const pass of [0, 1]) for (const n of P.notes) { // les touches noires par-dessus
    const r = K.rect[n.midi];
    if (!r || +r.b !== pass) continue;
    const yb = Y(n.t), yt = Y(n.t + n.dur);
    if (yb < 0 || yt > h) continue;
    if (P.mode === "ear" && P.mineSet.has(n) && n.st !== "ok") continue;
    const other = P.mode !== "listen" ? !P.mineSet.has(n) : P.hand !== "both" && n.hand !== P.hand;
    c.globalAlpha = other ? 0.35 : 1;
    const x = r.x + (r.b ? 0 : r.w * 0.07), ww = r.w - (r.b ? 0 : r.w * 0.14), hh = Math.max(10, yb - yt - 3);
    c.fillStyle = noteFill(n);
    c.beginPath(); c.roundRect(x, yb - hh - 1.5, ww, hh, Math.min(7, ww / 3, hh / 2)); c.fill();
    c.strokeStyle = n.st === "ok" ? "#7db393" : n.st === "miss" ? "#cb8391" : n.hand === "L" ? "#cd8d83" : "#7799c6"; c.lineWidth = 1; c.stroke();
    if (!other && ww > 12) {
      const both = ww > 24 && hh > 42, fs = Math.min(15, ww * 0.55);
      c.fillStyle = C.ink;
      if (SET.fingers && n.finger) { c.font = `700 ${fs}px Figtree, sans-serif`; c.fillText(n.finger, x + ww / 2, yb - Math.min(hh / 2, fs) - 1.5); }
      if (both || !SET.fingers) { c.font = `600 ${Math.min(12, ww * 0.38)}px Figtree, sans-serif`; c.fillText(nameOf(n.midi, song.key), x + ww / 2, SET.fingers ? yb - fs * 2.2 : yb - Math.min(hh / 2, 12)); }
    }
    c.globalAlpha = 1;
  }
}

function drawTrail(c, w, h) {
  const t = performance.now() / 1000, v = h / 4;
  FREE.trail = FREE.trail.filter((n) => n.b === null || t - n.b < 4.2);
  for (const n of FREE.trail) {
    const r = K.rect[n.midi];
    if (!r) continue;
    const y1 = h - (t - n.a) * v, y2 = n.b === null ? h : h - (t - n.b) * v;
    c.fillStyle = n.midi < 60 ? C.left : C.right;
    c.globalAlpha = Math.max(0, Math.min(1, y2 / h + 0.15));
    c.beginPath(); c.roundRect(r.x + 1.5, y1, r.w - 3, Math.max(6, y2 - y1), 5); c.fill();
  }
  c.globalAlpha = 1;
}

const staffOpt = {
  paper: "#fbfcfe", ink: C.ink, soft: "#8592a8", line: C.line, cursor: "#9dbbe04d", loopFill: "#2f3b520f", nameOf: (m) => nameOf(m, P.song ? P.song.key : 0),
  color(n) {
    if (P.mode === "ear" && P.mineSet.has(n) && n.st !== "ok") return null;
    if (n.st === "ok") return C.goodD;
    if (n.st === "miss") return C.badD;
    const sel = P.mode === "listen" ? P.hand === "both" || n.hand === P.hand : P.mineSet.has(n);
    return sel ? (n.t <= P.pos + 0.02 && n.t + n.dur > P.pos && n.st !== "skip" ? (n.hand === "L" ? C.leftD : C.rightD) : C.ink) : "#a3aec1";
  },
};
function drawScore() {
  const o = cv.staff;
  if (!o) return;
  staffOpt.names = SET.staffNames; staffOpt.loop = P.loop; staffOpt.noSig = false; staffOpt.hideRests = P.mode === "ear";
  drawStaff(o.c, o.w, o.h, P.eng, P.pos, staffOpt);
}

// Miniature du morceau : sert de couverture et de barre de progression
function drawRoll(c, x, y, w, h, song, cols) {
  const ms = song.notes.map((n) => n.midi), lo = Math.min(...ms), hi = Math.max(...ms), span = Math.max(12, hi - lo);
  const nh = Math.max(2, Math.min(5, h / span)), off = (span - (hi - lo)) / 2;
  const end = Math.min(song.duration, song.coverBeats || Infinity);
  for (const n of song.notes) {
    if (n.t >= end) continue;
    c.fillStyle = n.hand === "L" ? cols[1] : cols[0];
    c.beginPath();
    c.roundRect(x + (n.t / end) * w, y + h - nh - ((n.midi - lo + off) / span) * (h - nh), Math.max(1.5, (Math.min(n.dur, end - n.t) / end) * w - 1), nh, nh / 2);
    c.fill();
  }
}
let tlBase = null;
function drawTimelineBase() {
  const o = cv.tl;
  if (!o) return;
  const mk = (cols) => {
    const b = document.createElement("canvas"), r = devicePixelRatio || 1;
    b.width = o.w * r; b.height = o.h * r;
    const c = b.getContext("2d"); c.scale(r, r);
    drawRoll(c, 0, 3, o.w, o.h - 6, P.song, cols);
    return b;
  };
  tlBase = [mk(["#aebfd6", "#d9bdb9"]), mk([C.rightD, C.leftD])];
}
function drawTimeline() {
  const o = cv.tl;
  if (!o || !tlBase) return;
  const { c, w, h } = o, x = Math.max(0, Math.min(1, P.pos / P.song.duration)) * w;
  c.clearRect(0, 0, w, h);
  if (P.loop) { c.fillStyle = "#ffffffb0"; const a = (P.loop[0] / P.song.duration) * w, b = (P.loop[1] / P.song.duration) * w; c.fillRect(a, 0, b - a, h); }
  c.drawImage(tlBase[0], 0, 0, w, h);
  c.save(); c.beginPath(); c.rect(0, 0, x, h); c.clip(); c.drawImage(tlBase[1], 0, 0, w, h); c.restore();
  c.fillStyle = C.ink; c.beginPath(); c.roundRect(Math.min(w - 3, x - 1.5), 0, 3, h, 1.5); c.fill();
}

// Touches allumées : ce que l'élève doit jouer, ou ce que l'application joue
let lit = new Map();
function lightKeys() {
  const want = new Map();
  if (!P.free && P.song) {
    if (P.mode === "ear") {
      const d = P.dict;
      if (P.playing && d && d.phase === "play" && d.errs >= 2) d.groups[d.g].forEach((n) => { if (!n.st) want.set(n.midi, n); });
    } else if (P.mode === "wait") {
      const g = nextGroup();
      if (g && g[0].t - P.pos < 1.01) g.forEach((n) => want.set(n.midi, n));
    } else if (P.playing) {
      const lead = P.mode === "rhythm" ? 0.25 * bps() : 0;
      for (const n of P.notes) {
        if (n.t > P.pos + lead) break;
        if (n.t + n.dur * 0.92 < P.pos || n.st === "skip") continue;
        if (P.mode === "rhythm" ? !P.mineSet.has(n) || n.st : P.hand !== "both" && n.hand !== P.hand) continue;
        want.set(n.midi, n);
      }
    }
  }
  for (const [m] of lit) if (!want.has(m) && K.el[m]) K.el[m].classList.remove("R", "L");
  for (const [m, n] of want) {
    const el = K.el[m];
    if (!el || lit.get(m) === n) continue;
    el.classList.remove("R", "L"); el.classList.add(n.hand);
    el.firstChild.textContent = n.finger || "";
  }
  lit = want;
}

let lastChord = "";
function frame() {
  requestAnimationFrame(frame);
  if ($("player").hidden) return;
  tick();
  lightKeys();
  drawFall();
  if (P.free) {
    const raw = detectChord([...K.held.keys()]), root = raw.match(/^[A-G]#?/);
    const t = root ? nameOf(SHARP_NAMES.indexOf(root[0])) + raw.slice(root[0].length).replace("maj7", "maj7").replace(/^m(?!aj)/, " m") : [...K.held.keys()].sort((a, b) => a - b).map((m) => nameOf(m)).join("  ");
    if (t && t !== lastChord) { lastChord = t; $("p-title").textContent = t; }
    return;
  }
  drawScore(); drawTimeline();
  if (P.mode === "listen") {
    const b = Math.ceil(P.song.duration / P.song.bar - 0.02), t = `Mesure ${Math.min(b, Math.floor(P.pos / P.song.bar + 1e-6) + 1)} sur ${b}`;
    if ($("p-score").textContent !== t) $("p-score").textContent = t;
  }
  if (document.activeElement !== $("tl-range")) $("tl-range").value = (P.pos / P.song.duration) * 1000;
}
requestAnimationFrame(frame);
document.addEventListener("visibilitychange", () => { if (document.hidden && P.playing) pause(); });
