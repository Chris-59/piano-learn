"use strict";
/* L'éditeur : les notes d'un morceau personnel sur une grille, comme sur un rouleau.
   Chaque changement est enregistré aussitôt et peut être annulé. */

const E = { c: null, notes: [], undo: [], redo: [], x: 0, y: 84, ppb: 60, row: 16, tool: "add", hand: "R", dur: 1, cur: 0, play: null, dirty: true };
const EG = 50, ER = 26; // marge des noms de touches, règle des mesures

function openEditor(id) {
  const raw = customRaw(), c = raw.find((x) => "perso-" + x.id === id);
  if (!c) return false;
  let s;
  try { s = customSong(c, 0); } catch (e) { return false; }
  pause();
  E.c = { ...c, sig: s.sig, key: s.key, bpm: s.bpm };
  E.notes = s.notes.map((n) => ({ t: n.t, dur: n.dur, midi: n.midi, hand: n.hand }));
  E.undo = []; E.redo = []; E.cur = 0; E.x = 0; E.tool = "add";
  $("editor").hidden = false; $("player").hidden = true; $("site").hidden = true; document.body.classList.add("playing-view");
  document.title = "Modifier " + c.title + " - Piano Learn";
  const el = $("e-cv");
  E.ppb = innerWidth < 620 ? 44 : 64;
  const ms = E.notes.map((n) => n.midi), hi = Math.max(...ms), lo = Math.min(...ms);
  E.row = Math.max(13, Math.min(22, (el.clientHeight - ER) / (hi - lo + 7)));
  E.y = Math.min(108, hi + 3);
  editUI(); E.dirty = true;
  return true;
}
function closeEditor() {
  if ($("editor").hidden) return;
  editStop();
  $("editor").hidden = true; $("site").hidden = false; document.body.classList.remove("playing-view");
  document.title = "Piano Learn, apprendre le piano";
}

const snap = () => JSON.stringify({ n: E.notes, bpm: E.c.bpm, sig: E.c.sig, key: E.c.key });
function mark() { E.undo.push(snap()); if (E.undo.length > 200) E.undo.shift(); E.redo = []; }
function editRestore(s) { const o = JSON.parse(s); E.notes = o.n; E.c.bpm = o.bpm; E.c.sig = o.sig; E.c.key = o.key; }
function editUndo(from, to) { if (!from.length) return; editStop(); to.push(snap()); editRestore(from.pop()); editSave(); }

function editSave() {
  E.dirty = true;
  E.notes.sort((a, b) => a.t - b.t || a.midi - b.midi);
  let ok = true;
  if (E.notes.length) { // un morceau vide ne remplace pas la dernière version
    const raw = customRaw(), i = raw.findIndex((x) => x.id === E.c.id);
    E.c.text = notesToText(E.notes);
    if (i >= 0) { raw[i] = { ...E.c }; ok = store.set("pianoLearnCustom", raw); }
  }
  editUI();
  $("e-state").textContent = !E.notes.length ? "Le morceau est vide : ajoute une note" : ok ? "Enregistré, " + E.notes.length + " note" + (E.notes.length > 1 ? "s" : "") : "Non enregistré : la mémoire du navigateur est pleine ou bloquée";
}

const sel = () => E.notes.filter((n) => n.sel);
function editUI() {
  const s = sel();
  $("e-title").textContent = E.c.title;
  if (!$("e-state").textContent || !E.undo.length) $("e-state").textContent = E.notes.length + " note" + (E.notes.length > 1 ? "s" : "");
  pressed($("e-tool"), E.tool);
  pressed($("e-hand"), s.length ? (s.every((n) => n.hand === s[0].hand) ? s[0].hand : "") : E.hand);
  const d = s.length ? s[0].dur : E.dur, o = [...$("e-dur").options].find((x) => Math.abs(x.value - d) < 0.01);
  $("e-dur").value = o ? o.value : "";
  $("e-undo").disabled = !E.undo.length; $("e-redo").disabled = !E.redo.length; $("e-del").disabled = !s.length;
  $("e-tip").textContent = s.length ? (s.length > 1 ? s.length + " notes sélectionnées" : nameOf(s[0].midi, E.c.key) + octOf(s[0].midi)) + ". Glisse pour déplacer, tire le bord droit pour allonger." : E.tool === "add" ? "Touche la grille pour ajouter une note. Touche une note pour la choisir. Glisse dans le vide pour avancer." : "Trace un cadre autour des notes à choisir, ou touche-les une par une.";
  E.dirty = true;
}

/* ---------- Dessin ---------- */
const eX = (t) => EG + 14 + (t - E.x) * E.ppb, eY = (m) => ER + (E.y - m) * E.row;
const unX = (x) => (x - EG - 14) / E.ppb + E.x, unY = (y) => Math.floor(E.y - (y - ER) / E.row + 1);
const eBar = () => (E.c.sig[0] * 4) / E.c.sig[1];
function drawEditor() {
  const o = sizeCanvas("e-cv");
  if (!o) return;
  const { c, w, h } = o, bar = eBar(), unit = E.c.sig[1] === 8 ? 0.5 : 1;
  c.fillStyle = "#f3f5fa"; c.fillRect(0, 0, w, h);
  for (let m = Math.ceil(E.y); eY(m) < h; m--) {
    const y = eY(m);
    if (isBlackKey(m)) { c.fillStyle = "#e6ebf4"; c.fillRect(EG, y, w, E.row); }
    if (((m % 12) + 12) % 12 === 0) { c.fillStyle = "#c3cddd"; c.fillRect(EG, y + E.row - 1, w, 1); }
  }
  const step = E.ppb >= 70 ? 0.25 : E.ppb >= 34 ? 0.5 : unit;
  for (let t = Math.max(0, Math.floor(E.x / step) * step); eX(t) < w; t += step) {
    const b = Math.abs(t / bar - Math.round(t / bar)) < 0.001, u = Math.abs(t / unit - Math.round(t / unit)) < 0.001;
    c.fillStyle = b ? "#8b99b0" : u ? "#c9d2e0" : "#dfe5ef";
    c.fillRect(Math.round(eX(t)) - (b ? 1 : 0), ER, b ? 1.5 : 1, h);
  }
  c.textBaseline = "middle"; c.textAlign = "center";
  for (const n of [...E.notes].sort((a, b) => !!a.sel - !!b.sel)) {
    const x = eX(n.t), y = eY(n.midi), ww = Math.max(7, n.dur * E.ppb - 1.5);
    if (x > w || x + ww < EG || y > h || y + E.row < ER) continue;
    const on = E.play && E.cur >= n.t && E.cur < n.t + n.dur;
    c.fillStyle = on ? C.good : n.hand === "L" ? C.left : C.right;
    c.beginPath(); c.roundRect(x, y + 1, ww, E.row - 2, Math.min(5, E.row / 3)); c.fill();
    c.strokeStyle = n.sel ? C.ink : n.hand === "L" ? "#cd8d83" : "#7799c6"; c.lineWidth = n.sel ? 2.2 : 1; c.stroke();
    if (n.sel && ww > 16) { c.fillStyle = C.ink; c.fillRect(x + ww - 5, y + E.row * 0.28, 2, E.row * 0.44); }
    if (ww > 24 && E.row >= 13) { c.fillStyle = C.ink; c.font = `600 ${Math.min(12, E.row * 0.72)}px Figtree, sans-serif`; c.fillText(nameOf(n.midi, E.c.key), x + Math.min(ww / 2, 22), y + E.row / 2 + 0.5); }
  }
  if (E.box) { const [a, b, d, e] = E.box; c.fillStyle = "#3f659622"; c.strokeStyle = C.rightD; c.lineWidth = 1.5; c.beginPath(); c.rect(Math.min(a, d), Math.min(b, e), Math.abs(d - a), Math.abs(e - b)); c.fill(); c.stroke(); }
  // Règle
  c.fillStyle = "#dfe5ef"; c.fillRect(0, 0, w, ER);
  c.font = "600 12px Figtree, sans-serif"; c.textAlign = "left"; c.fillStyle = C.soft;
  const every = Math.max(1, Math.ceil(26 / (bar * E.ppb)));
  for (let b = Math.max(0, Math.floor(E.x / bar)); eX(b * bar) < w; b++) if (b % every === 0) c.fillText(b + 1, eX(b * bar) + 4, ER / 2 + 1);
  // Position de lecture
  const px = eX(E.cur);
  if (px >= EG) { c.fillStyle = C.ink; c.fillRect(px - 1, 0, 2, h); c.beginPath(); c.moveTo(px - 7, 0); c.lineTo(px + 7, 0); c.lineTo(px, 10); c.fill(); }
  // Touches
  c.fillStyle = "#fff"; c.fillRect(0, ER, EG, h);
  for (let m = Math.ceil(E.y); eY(m) < h; m--) {
    const y = eY(m), p = ((m % 12) + 12) % 12;
    if (isBlackKey(m)) { c.fillStyle = "#46536d"; c.beginPath(); c.roundRect(0, y + 0.5, EG * 0.55, E.row - 1, [0, 3, 3, 0]); c.fill(); }
    else { if (p === 0 || p === 5) { c.fillStyle = "#cfd7e4"; c.fillRect(0, y + E.row - 0.5, EG, 1); } c.fillStyle = p === 0 ? C.ink : C.soft; c.textAlign = "right"; c.font = `${p === 0 ? 700 : 500} ${Math.min(12, E.row * 0.75)}px Figtree, sans-serif`; c.fillText(nameOf(m) + (p === 0 ? octOf(m) : ""), EG - 5, y + E.row / 2 + 0.5); }
  }
  c.fillStyle = "#dfe5ef"; c.fillRect(0, 0, EG, ER);
}
function editFrame() {
  requestAnimationFrame(editFrame);
  if ($("editor").hidden) return;
  if (E.play) {
    E.cur = E.play.from + Math.max(0, audioCtx.currentTime - E.play.at) * (E.c.bpm / 60);
    if (E.cur > E.play.end) { const f = E.play.from; editStop(); E.cur = f; }
    const w = $("e-cv").clientWidth, x = eX(E.cur);
    if (x > w * 0.8 || x < EG) E.x = Math.max(0, E.cur - 0.5);
    E.dirty = true;
  }
  if (E.dirty) { E.dirty = false; drawEditor(); }
}
requestAnimationFrame(editFrame);

/* ---------- Écoute ---------- */
function editPlay() {
  ensureAudio();
  const end = Math.max(0, ...E.notes.map((n) => n.t + n.dur));
  if (E.cur >= end - 0.01) E.cur = 0;
  const at = audioCtx.currentTime + 0.12, k = 60 / E.c.bpm;
  E.play = { from: E.cur, at, end, next: 0, v: [], list: E.notes.filter((n) => n.t >= E.cur - 0.01).map((n) => ({ ...n })) };
  const pump = () => { // par petits paquets : un long morceau ne bloque pas
    const p = E.play;
    if (!p) return;
    while (p.next < p.list.length && at + (p.list[p.next].t - p.from) * k < audioCtx.currentTime + 0.6) { const n = p.list[p.next++]; p.v.push(playNote(n.midi, at + (n.t - p.from) * k, Math.max(0.1, n.dur * k), n.hand === "L" ? 0.52 : 0.68)); }
    p.timer = setTimeout(pump, 200);
  };
  pump(); editPlayUI();
}
function editStop() {
  if (!E.play) return;
  clearTimeout(E.play.timer); E.play.v.forEach((v) => v.cancel()); E.play = null; E.dirty = true; editPlayUI();
}
function editPlayUI() { $("e-play").innerHTML = icon(E.play ? "pause" : "play"); $("e-play").setAttribute("aria-label", E.play ? "Pause" : "Lecture"); }
const beep = (m) => { ensureAudio(); playNote(m, 0, 0.35, 0.6); };

/* ---------- Souris et doigts ---------- */
const eptr = new Map();
let drag = null;
const grid = (t) => Math.round(t * 4) / 4;
function hit(x, y, touch) {
  const pad = touch ? 6 : 1;
  return [...E.notes].reverse().filter((n) => { const a = eX(n.t), w = Math.max(7, n.dur * E.ppb); return x >= a - pad && x <= a + w + pad && y >= eY(n.midi) - (touch ? 3 : 0) && y <= eY(n.midi) + E.row + (touch ? 3 : 0); })
    .sort((a, b) => !!b.sel - !!a.sel || Math.abs(y - eY(a.midi) - E.row / 2) - Math.abs(y - eY(b.midi) - E.row / 2))[0];
}
$("e-cv").addEventListener("pointerdown", (e) => {
  const el = e.currentTarget, r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, touch = e.pointerType === "touch";
  el.setPointerCapture(e.pointerId); el.style.outline = "none"; el.focus({ preventScroll: true });
  eptr.set(e.pointerId, [x, y]);
  if (eptr.size === 2) { // deux doigts : avancer et zoomer
    if (drag && drag.moved && (drag.kind === "move" || drag.kind === "size")) editRestore(E.undo.pop());
    const [a, b] = [...eptr.values()];
    drag = { kind: "pinch", d: Math.hypot(a[0] - b[0], a[1] - b[1]), ppb: E.ppb, t: unX((a[0] + b[0]) / 2), my: (a[1] + b[1]) / 2, y0: E.y }; E.box = null;
    return;
  }
  if (eptr.size > 2) return;
  if (y < ER) { editStop(); E.cur = Math.max(0, grid(unX(x))); drag = { kind: "ruler" }; E.dirty = true; return; }
  if (x < EG) { const m = unY(y); beep(m); drag = { kind: "none" }; return; }
  const n = hit(x, y, touch);
  if (n) {
    if (e.shiftKey || (E.tool === "pick" && !n.sel)) { n.sel = !n.sel || E.tool === "pick"; }
    else if (!n.sel) { E.notes.forEach((m) => { m.sel = m === n; }); }
    const w = n.dur * E.ppb, edge = x > eX(n.t) + w - Math.min(touch ? 16 : 9, w * 0.35);
    drag = { kind: edge ? "size" : "move", n, x, y, start: E.notes.filter((m) => m.sel).map((m) => ({ m, t: m.t, dur: m.dur, midi: m.midi })), last: n.midi };
    beep(n.midi); editUI();
  } else if (E.tool === "pick" || e.shiftKey) { drag = { kind: "box", x, y, keep: e.shiftKey ? sel() : [] }; E.box = [x, y, x, y]; }
  else drag = { kind: "pan", x, y, x0: E.x, y0: E.y };
});
$("e-cv").addEventListener("pointermove", (e) => {
  const el = e.currentTarget, r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (!eptr.has(e.pointerId)) {
    const n = x > EG && y > ER && hit(x, y, false), w = n && n.dur * E.ppb;
    el.style.cursor = n ? (x > eX(n.t) + w - Math.min(9, w * 0.35) ? "ew-resize" : "move") : E.tool === "add" && x > EG && y > ER ? "cell" : "default";
    return;
  }
  eptr.set(e.pointerId, [x, y]);
  const d = drag;
  if (!d) return;
  E.dirty = true;
  if (d.kind === "pinch" && eptr.size === 2) {
    const [a, b] = [...eptr.values()];
    E.ppb = Math.max(14, Math.min(220, (d.ppb * Math.hypot(a[0] - b[0], a[1] - b[1])) / Math.max(20, d.d)));
    E.x = Math.max(0, d.t - ((a[0] + b[0]) / 2 - EG - 14) / E.ppb); editY(d.y0 + ((a[1] + b[1]) / 2 - d.my) / E.row);
    return;
  }
  if (d.kind === "ruler") { E.cur = Math.max(0, grid(unX(x))); return; }
  if (!d.moved && Math.hypot(x - d.x, y - d.y) < 5) return;
  if (d.kind === "pan") { d.moved = true; E.x = Math.max(0, d.x0 - (x - d.x) / E.ppb); editY(d.y0 + (y - d.y) / E.row); }
  else if (d.kind === "box") {
    d.moved = true; E.box = [d.x, d.y, x, y];
    const a = unX(Math.min(d.x, x)), b = unX(Math.max(d.x, x)), hi = unY(Math.min(d.y, y)), lo = unY(Math.max(d.y, y));
    E.notes.forEach((n) => { n.sel = d.keep.includes(n) || (n.t < b && n.t + n.dur > a && n.midi <= hi && n.midi >= lo); });
  } else if (d.kind === "move" || d.kind === "size") {
    if (!d.moved) { d.moved = true; mark(); editStop(); }
    const dt = grid((x - d.x) / E.ppb), dm = -Math.round((y - d.y) / E.row);
    if (d.kind === "size") d.start.forEach((s) => { s.m.dur = Math.max(0.25, grid(s.dur + (x - d.x) / E.ppb)); });
    else {
      const minT = Math.min(...d.start.map((s) => s.t)), lo = Math.min(...d.start.map((s) => s.midi)), hi = Math.max(...d.start.map((s) => s.midi));
      const a = Math.max(-minT, dt), b = Math.max(21 - lo, Math.min(108 - hi, dm));
      d.start.forEach((s) => { s.m.t = s.t + a; s.m.midi = s.midi + b; });
      if (d.n.midi !== d.last) { d.last = d.n.midi; beep(d.last); }
    }
  }
});
for (const type of ["pointerup", "pointercancel"]) $("e-cv").addEventListener(type, (e) => {
  if (!eptr.has(e.pointerId)) return;
  const [x, y] = eptr.get(e.pointerId);
  eptr.delete(e.pointerId);
  const d = drag;
  if (!d) return;
  if (d.kind === "pinch") { if (!eptr.size) drag = null; return; }
  drag = null; E.box = null;
  if (type === "pointercancel") { E.dirty = true; return; }
  if (d.kind === "pan" && !d.moved) {
    if (sel().length) E.notes.forEach((n) => { n.sel = false; }); // toucher le vide retire d'abord la sélection
    else {
      const t = Math.max(0, Math.floor(unX(x) / Math.min(E.dur, 1) + 0.15) * Math.min(E.dur, 1)), m = Math.max(21, Math.min(108, unY(y)));
      mark(); editStop();
      E.notes.push({ t: grid(t), dur: E.dur, midi: m, hand: E.hand }); beep(m); editSave(); return;
    }
  } else if (d.kind === "box" && !d.moved) E.notes.forEach((n) => { n.sel = false; });
  else if ((d.kind === "move" || d.kind === "size") && d.moved) { editSave(); return; }
  editUI();
});
function editY(v) { const rows = ($("e-cv").clientHeight - ER) / E.row; E.y = Math.max(Math.min(108, 21 + rows - 1), Math.min(108, v)); E.dirty = true; }
$("e-cv").addEventListener("wheel", (e) => {
  e.preventDefault();
  if (e.ctrlKey || e.metaKey) { zoom(Math.exp(-e.deltaY * 0.004), e.offsetX); return; }
  const k = e.deltaMode ? 20 : 1, h = e.shiftKey && !e.deltaX;
  E.x = Math.max(0, E.x + ((h ? e.deltaY : e.deltaX) * k) / E.ppb); if (!h) editY(E.y - (e.deltaY * k) / E.row);
  E.dirty = true;
}, { passive: false });
function zoom(f, at) { const t = unX(at); E.ppb = Math.max(14, Math.min(220, E.ppb * f)); E.x = Math.max(0, t - (at - EG - 14) / E.ppb); E.dirty = true; }

/* ---------- Commandes ---------- */
function editChange(fn) { mark(); editStop(); fn(); editSave(); }
function editDelete() { if (sel().length) editChange(() => { E.notes = E.notes.filter((n) => !n.sel); }); }
$("e-back").addEventListener("click", () => { location.hash = "#/"; });
$("e-test").addEventListener("click", () => { if (E.notes.length) location.hash = "#/jouer/perso-" + E.c.id; });
$("e-tool").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { E.tool = b.dataset.v; editUI(); } });
$("e-hand").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; E.hand = b.dataset.v; if (sel().length) editChange(() => sel().forEach((n) => { n.hand = E.hand; })); else editUI(); });
$("e-dur").addEventListener("change", (e) => { E.dur = +e.target.value; if (sel().length) editChange(() => sel().forEach((n) => { n.dur = E.dur; })); else editUI(); e.target.blur(); });
$("e-undo").addEventListener("click", () => editUndo(E.undo, E.redo));
$("e-redo").addEventListener("click", () => editUndo(E.redo, E.undo));
$("e-del").addEventListener("click", editDelete);
$("e-play").addEventListener("click", () => (E.play ? editStop() : editPlay()));
$("e-start").addEventListener("click", () => { editStop(); E.cur = 0; E.x = 0; E.dirty = true; });
$("e-zin").addEventListener("click", () => zoom(1.25, $("e-cv").clientWidth / 2));
$("e-zout").addEventListener("click", () => zoom(0.8, $("e-cv").clientWidth / 2));
$("e-cv").addEventListener("blur", (e) => { e.target.style.outline = ""; });
addEventListener("resize", () => { E.dirty = true; });

$("e-set").addEventListener("click", () => {
  editStop();
  $("ed-title").value = E.c.title; $("ed-by").value = E.c.by || ""; $("ed-bpm").value = E.c.bpm; $("ed-key").value = E.c.key;
  const s = E.c.sig.join("/"), o = $("ed-sig");
  if (![...o.options].some((x) => x.value === s)) o.add(new Option(s, s));
  o.value = s;
  $("d-edit").showModal();
});
$("ed-title").addEventListener("change", (e) => { const t = e.target.value.trim(); if (t) { E.c.title = t; editSave(); } else e.target.value = E.c.title; });
$("ed-by").addEventListener("change", (e) => { E.c.by = e.target.value.trim(); editSave(); });
$("ed-bpm").addEventListener("change", (e) => { const v = Math.max(20, Math.min(300, +e.target.value || E.c.bpm)); e.target.value = v; editChange(() => { E.c.bpm = v; }); });
$("ed-key").addEventListener("change", (e) => editChange(() => { E.c.key = +e.target.value; }));
$("ed-sig").addEventListener("change", (e) => editChange(() => { E.c.sig = e.target.value.split("/").map(Number); }));
const scaleNotes = (k) => { E.c.bpm = Math.max(20, Math.min(300, Math.round(E.c.bpm * k))); E.notes.forEach((n) => { n.t *= k; n.dur = Math.max(0.125, n.dur * k); }); E.cur *= k; $("ed-bpm").value = E.c.bpm; };
const OPS = {
  half: () => scaleNotes(0.5), dbl: () => scaleNotes(2),
  left: () => { const d = Math.min(1, Math.min(...E.notes.map((n) => n.t))); E.notes.forEach((n) => { n.t -= d; }); },
  right: () => E.notes.forEach((n) => { n.t += 1; }),
  grid: () => { const seen = new Set(); E.notes.forEach((n) => { n.t = Math.round(n.t * 2) / 2; n.dur = Math.max(0.5, Math.round(n.dur * 2) / 2); }); E.notes = E.notes.filter((n) => { const k = n.t + "|" + n.midi; if (seen.has(k)) return false; seen.add(k); return true; }); },
  hands: () => { E.notes.sort((a, b) => a.t - b.t || a.midi - b.midi); splitHands(E.notes); },
};
const SAID = { half: "Valeurs divisées par deux, même vitesse à l’oreille.", dbl: "Valeurs doublées, même vitesse à l’oreille.", left: "Notes avancées.", right: "Notes reculées d’un temps.", grid: "Notes calées sur les croches.", hands: "Mains réparties." };
$("d-edit").addEventListener("click", (e) => {
  const op = e.target.dataset && e.target.dataset.op;
  if (!op || !E.notes.length) return;
  if (op === "print" || op === "midi") { const s = customSong({ ...E.c, text: notesToText(E.notes) }, 0); $("d-edit").close(); op === "midi" ? exportMidi(s) : printScore(s); return; }
  editChange(OPS[op]); $("ed-h").textContent = SAID[op]; clearTimeout(OPS.t); OPS.t = setTimeout(() => { $("ed-h").textContent = "Réglages du morceau"; }, 2200);
});

addEventListener("keydown", (e) => {
  if ($("editor").hidden || document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const cmd = e.ctrlKey || e.metaKey, k = e.key.toLowerCase(), s = sel();
  const done = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (cmd && k === "z") { done(); e.shiftKey ? editUndo(E.redo, E.undo) : editUndo(E.undo, E.redo); }
  else if (cmd && k === "y") { done(); editUndo(E.redo, E.undo); }
  else if (cmd && k === "a") { done(); E.notes.forEach((n) => { n.sel = true; }); editUI(); }
  else if (cmd && (k === "c" || k === "x")) { done(); E.clip = s.map(({ t, dur, midi, hand }) => ({ t, dur, midi, hand })); if (k === "x") editDelete(); }
  else if (cmd && k === "v" && E.clip && E.clip.length) { // à la position de lecture
    done(); const t0 = Math.min(...E.clip.map((n) => n.t));
    editChange(() => { E.notes.forEach((n) => { n.sel = false; }); E.notes.push(...E.clip.map((n) => ({ ...n, t: n.t - t0 + E.cur, sel: true }))); });
  } else if (cmd) return;
  else if (e.key === "Delete" || e.key === "Backspace") { done(); editDelete(); }
  else if (e.code === "Space") { done(); E.play ? editStop() : editPlay(); }
  else if (e.key === "Escape") { done(); if (s.length) { s.forEach((n) => { n.sel = false; }); editUI(); } else $("e-back").click(); }
  else if (e.key.startsWith("Arrow") && s.length) {
    done();
    const dx = { ArrowLeft: -0.25, ArrowRight: 0.25 }[e.key] || 0, dy = ({ ArrowUp: 1, ArrowDown: -1 }[e.key] || 0) * (e.shiftKey ? 12 : 1);
    if (s.some((n) => n.t + dx < 0 || n.midi + dy < 21 || n.midi + dy > 108)) return;
    editChange(() => s.forEach((n) => { n.t += dx; n.midi += dy; })); if (dy) beep(s[0].midi);
  }
}, true);
$("editor").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && e.detail > 0) b.blur(); });
