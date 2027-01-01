"use strict";
/* L'interface : bibliothèque, parcours, lecture de notes, ajout de morceaux, commandes du lecteur. */

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = (n) => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const starsHtml = (n) => `<span class="stars" role="img" aria-label="${n} étoile${n > 1 ? "s" : ""} sur 3">${[1, 2, 3].map((i) => `<svg class="${i <= n ? "on" : ""}"><use href="#i-star"/></svg>`).join("")}</span>`;
const toast = (t) => { const e = $("toast"); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { e.hidden = true; }, 3600); };
const pressed = (seg, v) => seg.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));

/* ================= Données de l'élève ================= */
const starsAll = () => store.get("pianoLearnStars", {});
const dayKey = (d) => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
let lastTouch = 0;
function touchDay() { // compte le temps réellement joué (pauses de plus de 8 s exclues)
  const now = Date.now(), dt = now - lastTouch;
  lastTouch = now;
  const days = store.get("pianoLearnDays", {}), k = dayKey(new Date());
  days[k] = (days[k] || 0) + (dt < 8000 ? dt / 1000 : 1);
  store.set("pianoLearnDays", days);
}

let customRaw = () => store.get("pianoLearnCustom", []);
function customSongs() {
  const raw = customRaw();
  let dirty = false;
  raw.forEach((c, i) => { if (!c.id) { c.id = Date.now().toString(36) + i; dirty = true; } });
  if (dirty) store.set("pianoLearnCustom", raw);
  return raw.map((c, i) => { try { return customSong(c, i); } catch (e) { return null; } }).filter(Boolean);
}
function addCustom(c) {
  customSong(c, 0); // vérifie la partition avant d'enregistrer
  c.id = Date.now().toString(36);
  if (!store.set("pianoLearnCustom", [...customRaw(), c])) throw new Error("l’espace de stockage du navigateur est plein ou bloqué.");
  return "perso-" + c.id;
}
const findSong = (id) => SONGS.find((s) => s.id === id) || LESSONS.find((s) => s.id === id) || customSongs().find((s) => s.id === id);

/* ================= Accueil ================= */
const SHELF = ["--p0", "--p1", "--p2", "--p3"];
const INKS = { "--p0": ["#5f9478", "#b0796f"], "--p1": ["#5c83b5", "#b0796f"], "--p2": ["#7f74b8", "#b0796f"], "--p3": ["#5c83b5", "#b3695d"], "--p4": ["#8d7f4f", "#b0796f"] };

function cover(s, p) {
  const st = starsAll()[s.id] || 0;
  return `<a class="cover" style="--p:var(${p})" href="#/jouer/${s.id}"><span class="frame"></span><small>${esc(s.by)}</small><h3>${esc(s.title)}</h3><canvas data-roll="${s.id}" data-p="${p}"></canvas>${starsHtml(st)}${s.custom ? `<button class="ic edt" data-edit="${s.id}" aria-label="Modifier ${esc(s.title)}">${icon("pen")}</button><button class="ic del" data-del="${s.id}" aria-label="Supprimer ${esc(s.title)}">${icon("close")}</button>` : ""}</a>`;
}
function paintRolls(root) {
  root.querySelectorAll("[data-roll]").forEach((el) => {
    const s = findSong(el.dataset.roll), r = devicePixelRatio || 1, w = el.clientWidth, h = el.clientHeight;
    if (!s || !w) return;
    el.width = w * r; el.height = h * r;
    const c = el.getContext("2d"); c.scale(r, r);
    drawRoll(c, 2, 2, w - 4, h - 4, { ...s, coverBeats: s.bar * 8 }, INKS[el.dataset.p]);
  });
}

const HERO = { song: null, t: 0, last: 0 };
function renderHome() {
  const last = store.get("pianoLearnLast", null), s = (last && findSong(last)) || SONGS[0];
  HERO.song = s; HERO.t = -1;
  $("hero-kind").textContent = last ? "Ton dernier morceau" : "Pour commencer";
  $("hero-title").textContent = s.title; $("hero-by").textContent = s.by;
  $("hero-go").textContent = last ? "Reprendre" : "Jouer ce morceau"; $("hero-go").href = "#/jouer/" + s.id;

  const days = store.get("pianoLearnDays", {}), now = new Date(), mon = new Date(now);
  mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  let html = "", sec = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(mon); d.setDate(mon.getDate() + i);
    const v = days[dayKey(d)] || 0; sec += v;
    html += `<span class="day${v > 20 ? " on" : ""}${dayKey(d) === dayKey(now) ? " now" : ""}" title="${Math.round(v / 60)} min">${"LMMJVSD"[i]}</span>`;
  }
  const st = starsAll(), sum = Object.values(st).reduce((a, b) => a + b, 0);
  $("week").innerHTML = `<p><b>${Math.round(sec / 60)} min</b> de piano cette semaine</p><div class="days">${html}</div><p><b>${sum} étoile${sum > 1 ? "s" : ""}</b> gagnée${sum > 1 ? "s" : ""}</p>`;

  const mine = customSongs();
  $("shelves").innerHTML = LEVELS.map((l, i) => `<section class="shelf"><h2>${l}</h2><div class="row4">${SONGS.filter((x) => x.level === l).map((x) => cover(x, SHELF[i])).join("")}</div></section>`).join("") +
    (mine.length ? `<section class="shelf"><h2>Mes morceaux</h2><div class="row4">${mine.map((x) => cover(x, "--p4")).join("")}</div></section>` : "");
  paintRolls($("shelves"));
}
$("shelves").addEventListener("click", (e) => {
  const ed = e.target.closest("[data-edit]");
  if (ed) { e.preventDefault(); location.hash = "#/modifier/" + ed.dataset.edit; return; }
  const b = e.target.closest("[data-del]");
  if (!b) return;
  e.preventDefault();
  const id = b.dataset.del, raw = customRaw(), i = raw.findIndex((c) => "perso-" + c.id === id);
  if (b.dataset.sure) { raw.splice(i, 1); store.set("pianoLearnCustom", raw); renderHome(); toast("Morceau supprimé."); }
  else { b.dataset.sure = 1; b.style.background = "var(--bad)"; toast("Touche encore la croix pour supprimer « " + raw[i].title + " »."); setTimeout(() => { delete b.dataset.sure; b.style.background = ""; }, 3600); }
});

// Le début du morceau descend en silence sur un petit clavier
const calm = matchMedia("(prefers-reduced-motion: reduce)");
function heroFrame(ts) {
  requestAnimationFrame(heroFrame);
  const s = HERO.song;
  if (!s || $("v-home").hidden || $("site").hidden) return;
  const dt = Math.min(0.05, (ts - HERO.last) / 1000 || 0); HERO.last = ts;
  if (!calm.matches) HERO.t += (dt * s.bpm) / 60 * 0.8; else HERO.t = 0.5;
  if (HERO.t > s.duration + 2) HERO.t = -2;
  const o = sizeCanvas("hero-cv");
  if (!o || $("hero-cv").getBoundingClientRect().bottom < 0) return;
  const { c, w, h } = o, kh = 72, fh = h - kh;
  const oct = w > 560 ? 4 : 2;
  const mid = s.notes.slice(0, 40).reduce((a, n) => a + n.midi, 0) / Math.min(40, s.notes.length);
  const lo = Math.max(24, Math.min(108 - 12 * oct, Math.round((mid - 6 * oct) / 12) * 12)), hi = lo + 12 * oct - 1, ww = w / (7 * oct);
  const X = (m) => { const o2 = Math.floor((m - lo) / 12), p = m % 12; return isBlackKey(m) ? [(o2 * 7 + { 1: 1, 3: 2, 6: 4, 8: 5, 10: 6 }[p]) * ww - ww * 0.3, ww * 0.6] : [(o2 * 7 + STEPS_W[p]) * ww, ww]; };
  c.clearRect(0, 0, w, h);
  const ppb = Math.min(46, fh / 3.4), on = new Map();
  for (const n of s.notes) {
    if (n.midi < lo || n.midi > hi) continue;
    const yb = fh - (n.t - HERO.t) * ppb, hh = n.dur * ppb - 3;
    if (n.t <= HERO.t && n.t + n.dur * 0.9 > HERO.t) on.set(n.midi, n.hand);
    if (yb < 0 || yb - hh > fh) continue;
    const [x, nw] = X(n.midi);
    c.fillStyle = n.hand === "L" ? C.left : C.right;
    c.beginPath(); c.roundRect(x + 2, yb - hh, nw - 4, hh, 5); c.fill();
  }
  const fd = c.createLinearGradient(0, 0, 0, 44); // les notes émergent du papier
  fd.addColorStop(0, "#fbfcfe"); fd.addColorStop(1, "#fbfcfe00");
  c.fillStyle = fd; c.fillRect(0, 0, w, 44);
  for (const b of [false, true]) for (let m = lo; m <= hi; m++) {
    if (isBlackKey(m) !== b) continue;
    const [x, nw] = X(m), hand = on.get(m);
    c.fillStyle = hand ? (hand === "L" ? C.left : C.right) : b ? "#46536d" : "#fff";
    c.beginPath(); c.roundRect(x + 0.5, fh, nw - 1, b ? kh * 0.6 : kh + 8, [0, 0, 4, 4]); c.fill();
    if (!b) { c.strokeStyle = "#cfd7e4"; c.stroke(); }
  }
}
const STEPS_W = { 0: 0, 2: 1, 4: 2, 5: 3, 7: 4, 9: 5, 11: 6 };
requestAnimationFrame(heroFrame);

/* ================= Parcours ================= */
function renderParcours() {
  const st = starsAll(), done = LESSONS.filter((l) => st[l.id]).length, next = LESSONS.find((l) => !st[l.id]);
  $("parcours-sum").textContent = done === 0 ? "Vingt leçons courtes, de la première note au premier récital. Joue pour gagner jusqu’à trois étoiles." : done === LESSONS.length ? "Toutes les leçons sont faites. Bravo !" : `${done} leçon${done > 1 ? "s" : ""} sur ${LESSONS.length} terminée${done > 1 ? "s" : ""}. Prochaine étape : ${next.title}.`;
  const pal = ["--p0", "--p1", "--p2", "--p3", "--p4"];
  $("chapters").innerHTML = CHAPTERS.map((ch, i) => `<section class="chap"><h2>${ch.title}</h2><p>${ch.goal}</p><div class="row4">${LESSONS.filter((l) => l.chapter === i).map((l) => `<a class="les${next === l ? " next" : ""}" style="--p:var(${pal[i]})" href="#/jouer/${l.id}"><h3>${esc(l.title)}</h3><canvas data-roll="${l.id}" data-p="${pal[i]}"></canvas>${starsHtml(st[l.id] || 0)}</a>`).join("")}</div></section>`).join("");
  paintRolls($("chapters"));
}

/* ================= Lire les notes ================= */
const R = { clef: store.get("pianoLearnClef", "sol"), note: null, streak: 0, ok: 0, lock: false };
function readerRange() {
  const g = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79], f = [41, 43, 45, 47, 48, 50, 52, 53, 55, 57, 59, 60];
  return R.clef === "sol" ? g.map((m) => [m, "R"]) : R.clef === "fa" ? f.map((m) => [m, "L"]) : [...g.map((m) => [m, "R"]), ...f.map((m) => [m, "L"])];
}
function readerNext() { // les notes souvent ratées reviennent plus souvent
  const miss = store.get("pianoLearnMissed", {}), pool = [];
  for (const [m, h] of readerRange()) if (!R.note || R.note.midi !== m) for (let i = 0; i < 2 + Math.min(6, (miss[h + m] || 0) * 2); i++) pool.push([m, h]);
  const [midi, hand] = pool[Math.floor(Math.random() * pool.length)];
  const n = { t: 0, dur: 4, midi, hand, finger: 0, ...spell(midi) };
  R.note = n; R.state = ""; R.lock = false;
  R.eng = engrave({ notes: [n], hands: hand, key: 0, bar: 4, sig: [4, 4], group: 1, duration: 4 });
  // cadre fixe, pour que la portée ne change pas de taille d'une note à l'autre
  R.eng.staves[0].hi = 14; R.eng.staves[0].lo = -5;
  $("reader-keys").querySelectorAll("button").forEach((b) => { b.className = ""; });
  drawReader();
}
function drawReader() {
  const o = sizeCanvas("reader-cv");
  if (!o || !R.eng) return;
  const { c, w, h } = o, vw = Math.min(w, 330);
  c.clearRect(0, 0, w, h);
  c.save(); c.translate((w - vw) / 2, 0);
  const cl = c.clearRect; c.clearRect = () => {};
  drawStaff(c, vw, h, R.eng, -0.35, { ...staffOpt, color: () => (R.state === "ok" ? C.goodD : R.state === "ko" ? C.badD : C.ink), noSig: true, maxSp: 16, cursor: "transparent", loop: null, names: false, hideRests: true });
  c.clearRect = cl; c.restore();
}
function readerAnswer(pc, btnPc) {
  if (R.lock || !R.note) return;
  const good = pc === R.note.midi % 12, k = R.note.hand + R.note.midi, miss = store.get("pianoLearnMissed", {});
  const btn = [...$("reader-keys").children].find((b) => +b.dataset.pc === btnPc);
  touchDay();
  if (good) {
    ensureAudio(); playNote(R.note.midi, 0, 0.7, 0.65);
    R.lock = true; R.state = "ok"; R.ok++; R.streak++;
    if (miss[k]) { miss[k] = Math.max(0, miss[k] - 0.5); store.set("pianoLearnMissed", miss); }
    if (R.streak > store.get("pianoLearnStreak", 0)) store.set("pianoLearnStreak", R.streak);
    $("reader-msg").textContent = "Oui, c’est " + nameOf(R.note.midi) + ".";
    if (btn) btn.className = "ok";
    setTimeout(readerNext, 650);
  } else {
    R.state = "ko"; R.streak = 0; miss[k] = (miss[k] || 0) + 1; store.set("pianoLearnMissed", miss);
    const line = R.note.dia - (R.note.hand === "L" ? 18 : 30);
    $("reader-msg").textContent = "Ce n’est pas " + nameOf(pc) + ". " + (R.note.hand === "L" ? "Repère : la clé de Fa entoure la ligne du Fa." : line < 0 ? "Repère : le Do central est juste sous la portée." : "Repère : la clé de Sol s’enroule sur la ligne du Sol.");
    if (btn) btn.className = "ko";
  }
  drawReader(); readerStats();
}
function readerStats() {
  $("rd-streak").textContent = R.streak; $("rd-ok").textContent = R.ok; $("rd-best").textContent = store.get("pianoLearnStreak", 0);
  const m = Object.entries(store.get("pianoLearnMissed", {})).filter((x) => x[1] >= 1).sort((a, b) => b[1] - a[1]).slice(0, 3);
  $("reader-weak").textContent = m.length ? "À revoir : " + m.map(([k]) => nameOf(+k.slice(1)) + (k[0] === "L" ? " en clé de Fa" : " en clé de Sol")).join(", ") + "." : "";
}
function renderReader() {
  $("reader-keys").innerHTML = [0, 2, 4, 5, 7, 9, 11].map((p) => `<button data-pc="${p}">${nameOf(p)}</button>`).join("");
  pressed($("clef-seg"), R.clef); $("reader-msg").textContent = "Quelle est cette note ?";
  readerNext(); readerStats();
}
$("reader-keys").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) readerAnswer(+b.dataset.pc, +b.dataset.pc); });
$("clef-seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; R.clef = b.dataset.v; store.set("pianoLearnClef", R.clef); pressed($("clef-seg"), R.clef); readerNext(); });

/* ================= Ajouter ================= */
const say = (t) => { $("add-status").textContent = t; $("add-status").scrollIntoView({ block: "nearest" }); };
const baseName = (f) => f.name.replace(/\.[^.]+$/, "").slice(0, 60);
const addBpm = () => { const v = parseInt($("add-bpm").value, 10); return v ? Math.min(240, Math.max(40, v)) : 0; }; // vide = automatique
const hearing = (p) => say(p ? "Écoute des notes : " + Math.round(p * 100) + " %" : "Préparation de l’analyse…");
function added(c, n) {
  const id = addCustom(c);
  $("add-status").innerHTML = `« ${esc(c.title)} » est ajouté (${n} note${n > 1 ? "s" : ""}). <a href="#/jouer/${id}">Jouer ce morceau</a> ou <a href="#/modifier/${id}">corriger les notes</a>`;
}
$("f-midi").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  try {
    const m = parseMidiFile(await f.arrayBuffer());
    if (!m.notes.length) throw new Error("ce fichier ne contient aucune note.");
    added({ title: baseName(f), bpm: m.bpm, sig: m.sig, key: m.key, text: notesToText(m.notes), by: "Import MIDI" }, m.notes.length);
  } catch (x) { say("Import impossible : " + (x instanceof RangeError ? "le fichier MIDI est incomplet ou abîmé." : x.message)); }
});
$("f-audio").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  try {
    hearing(0);
    const r = await transcribeAudioFile(f, addBpm(), hearing);
    added({ title: baseName(f), bpm: r.bpm, key: r.key, text: r.text, by: "Transcription audio" }, r.count);
  } catch (x) { say("Transcription impossible : " + (x.name === "EncodingError" ? "ce format audio n’est pas lisible par le navigateur." : x.message)); }
});
let rec = null;
const micWhy = (x) => (x.name === "NotAllowedError" ? "l’accès au micro est refusé. Autorise-le dans les réglages du navigateur." : x.name === "NotFoundError" ? "aucun micro n’est branché." : x instanceof TypeError ? "ce navigateur n’y donne pas accès ici." : x.message);
$("b-rec").addEventListener("click", async () => {
  const b = $("b-rec");
  if (rec) {
    const s = rec; rec = null; b.disabled = true;
    try {
      hearing(0);
      const r = await transcribeBuffer(await s.stop(), addBpm(), hearing);
      added({ title: "Enregistrement du " + new Date().toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }), bpm: r.bpm, key: r.key, text: r.text, by: "Micro" }, r.count);
    } catch (x) { say("Transcription impossible : " + x.message); }
    b.disabled = false; b.textContent = "Enregistrer";
    return;
  }
  try {
    say("Autorise le micro pour commencer.");
    let heard = 0;
    const t0 = Date.now(), box = $("add-status");
    rec = await recordFromMic((m, level) => {
      if (!rec) return;
      const s = Math.floor((Date.now() - t0) / 1000);
      heard = Math.max(heard, level);
      $("mic-t").textContent = heard < 0.002 && s > 3 ? "Je n’entends rien. Vérifie le micro choisi dans le navigateur." : level < 0.004 && heard < 0.01 && s > 3 ? "Le son est très faible : rapproche l’appareil." : `J’écoute… ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      $("mic-l").style.transform = `scaleX(${Math.min(1, Math.sqrt(level) * 2.2)})`;
      if (s >= MAX_SEC) b.click();
    });
    box.innerHTML = '<span id="mic-t">J’écoute… 0:00</span><span class="level"><i id="mic-l"></i></span>';
    b.textContent = "Arrêter et transcrire";
  } catch (x) { say("Micro indisponible : " + micWhy(x)); }
});
$("b-new").addEventListener("click", () => { // un premier Do sert de point de départ
  try { location.hash = "#/modifier/" + addCustom({ title: "Nouveau morceau", bpm: 100, sig: [4, 4], key: 0, text: "@0 C4:1:R" }); } catch (x) { say("Création impossible : " + x.message); }
});
$("b-write").addEventListener("click", () => { $("wr-err").textContent = ""; $("d-write").showModal(); });
$("wr-no").addEventListener("click", () => $("d-write").close());
let tryV = [];
$("d-write").addEventListener("close", () => { tryV.forEach((v) => v.cancel()); tryV = []; });
const wrData = () => ({ title: $("wr-title").value.trim(), bpm: Math.min(240, Math.max(30, +$("wr-bpm").value || 100)), text: $("wr-text").value });
$("wr-try").addEventListener("click", () => {
  try {
    const s = customSong(wrData(), 0);
    $("wr-err").textContent = ""; ensureAudio(); tryV.forEach((v) => v.cancel());
    tryV = s.notes.map((n) => playNote(n.midi, audioCtx.currentTime + 0.1 + (n.t * 60) / s.bpm, (n.dur * 60) / s.bpm, 0.65));
  } catch (x) { $("wr-err").textContent = "À corriger, " + x.message + "."; }
});
$("wr-ok").addEventListener("click", () => {
  const d = wrData();
  if (!d.title) { $("wr-err").textContent = "Donne un titre au morceau."; $("wr-title").focus(); return; }
  try { const id = addCustom(d); $("wr-title").value = $("wr-text").value = ""; $("d-write").close(); location.hash = "#/jouer/" + id; } catch (x) { $("wr-err").textContent = "À corriger, " + x.message + "."; }
});

/* ================= Lecteur : commandes ================= */
function openPlayer(song) {
  P.mode = SET.mode; P.hand = "both";
  $("player").hidden = false; $("site").hidden = true; document.body.classList.add("playing-view");
  $("p-title").textContent = song.title; $("p-by").textContent = song.by;
  document.title = song.title + " - Piano Learn";
  $("dock").hidden = $("timeline").hidden = false; $("dock-free").hidden = true;
  $("view-seg").hidden = false;
  applyView();
  loadSong(song);
  store.set("pianoLearnLast", song.id);
  uiPlay(); intro();
}
function openFree() {
  pause();
  P.free = true; P.song = null; lit = new Map();
  $("player").hidden = false; $("site").hidden = true; document.body.classList.add("playing-view");
  document.title = "Jeu libre - Piano Learn";
  $("p-title").textContent = "Jeu libre"; $("p-by").textContent = "Le nom des notes et des accords s’affiche ici";
  $("dock").hidden = $("timeline").hidden = true; $("dock-free").hidden = false;
  $("view-seg").hidden = true; $("player").className = "view-fall"; $("msg").hidden = true; $("p-score").textContent = ""; lastChord = "";
  freeKeys();
}
function freeKeys() {
  const lim = innerWidth < 620 ? 24 : 87;
  FREE.span = Math.max(12, Math.min(lim, FREE.span));
  const lo = FREE.span >= 80 ? 21 : Math.max(21, 60 - Math.floor(FREE.span / 24) * 12);
  pcBase = 60; buildKeys(lo, Math.min(108, lo + FREE.span)); sizeCanvases();
}
$("fr-more").addEventListener("click", () => { FREE.span += FREE.span >= 72 ? 15 : 12; freeKeys(); });
$("fr-less").addEventListener("click", () => { FREE.span = FREE.span > 72 ? 72 : FREE.span - 12; freeKeys(); });
$("fr-rec").addEventListener("click", () => {
  const b = $("fr-rec");
  if (!FREE.rec) { FREE.rec = { notes: [] }; b.textContent = "Arrêter et garder"; $("p-score").textContent = "Enregistrement en cours"; return; }
  const now = performance.now() / 1000, raw = FREE.rec.notes;
  FREE.rec = null; b.textContent = "Enregistrer"; $("p-score").textContent = "";
  if (!raw.length) { toast("Aucune note jouée : rien n’a été gardé."); return; }
  const t0 = raw[0].a; // noire = 120, calage léger sur la double croche
  const notes = raw.map((n) => ({ t: Math.round((n.a - t0) * 8) / 4, dur: Math.max(0.25, Math.round(((n.b || now) - n.a) * 8) / 4), midi: n.midi, hand: n.midi >= 60 ? "R" : "L" }));
  try {
    addCustom({ title: "Improvisation du " + new Date().toLocaleString("fr-FR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" }), bpm: 120, key: guessKey(notes), text: notesToText(notes), by: "Jeu libre" });
    toast("Gardé dans « Mes morceaux », sur la page Morceaux. Tu peux l’y corriger.");
  } catch (x) { toast("Enregistrement impossible : " + x.message); }
});

function closePlayer() {
  pause();
  if (FREE.rec) { FREE.rec = null; $("fr-rec").textContent = "Enregistrer"; }
  if (LISTEN.on) toggleMic();
  $("player").hidden = true; $("site").hidden = false; document.body.classList.remove("playing-view");
  document.title = "Piano Learn, apprendre le piano";
}
$("p-back").addEventListener("click", () => { location.hash = P.song && P.song.lesson ? "#/parcours" : "#/"; });

function applyView() { $("player").className = "view-" + SET.view; pressed($("view-seg"), SET.view); sizeCanvases(); labelKeysSafe(); }
const labelKeysSafe = () => { if (Object.keys(K.el).length) labelKeys(); };
$("view-seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; SET.view = b.dataset.v; saveSet(); applyView(); });

function uiPlay() {
  const b = $("b-play");
  b.innerHTML = icon(P.playing ? "pause" : "play"); b.setAttribute("aria-label", P.playing ? "Pause" : "Lecture");
  if (!P.song) return;
  pressed($("mode-seg"), P.mode); pressed($("hand-seg"), P.hand);
  $("hand-seg").querySelectorAll("button").forEach((x) => { x.disabled = P.song.hands.length < 2 && x.dataset.v !== "both"; });
  $("t-out").textContent = Math.round(P.tempo * 100) + " %"; $("t-out").title = Math.round(P.song.bpm * P.tempo) + " battements par minute";
  $("b-loop").setAttribute("aria-pressed", !!P.loop);
  for (const [id, i] of [["lh-a", 0], ["lh-b", 1]]) { $(id).hidden = !P.loop; if (P.loop) $(id).style.left = `calc(18px + (100% - 36px) * ${P.loop[i] / P.song.duration})`; }
  if (P.playing && P.mode !== "ear") $("msg").hidden = true;
  if (P.mode === "ear" && P.playing) showDict();
}
const HINT = {
  listen: "Écoute le morceau et suis la partition.",
  wait: "Joue les touches colorées : le morceau t’attend à chaque note.",
  rhythm: "Joue chaque note quand elle atteint le clavier.",
  ear: "L’application joue quelques notes. À toi de les retrouver, sans les voir.",
};
function intro() {
  $("msg").hidden = false; $("msg-dots").textContent = ""; $("msg-b").textContent = "";
  $("msg-t").textContent = P.song.lesson && P.pos === 0 ? P.song.tip : HINT[P.mode];
}
function showDict() {
  const d = P.dict;
  $("msg").hidden = false;
  $("msg-t").textContent = d.phase === "listen" ? "Écoute bien…" : d.phase === "won" ? "Bravo, c’est ça !" : d.errs >= 2 ? "La touche s’allume pour t’aider." : d.errs ? "Pas tout à fait. Essaie encore." : "À toi : rejoue ce que tu as entendu.";
  $("msg-dots").innerHTML = d.groups.map((g, i) => `<i class="${i < d.g ? "on" : ""}"></i>`).join("");
  $("msg-b").innerHTML = d.phase === "play" ? '<button class="btn" id="dict-again">Réécouter</button>' : "";
}
$("msg-b").addEventListener("click", (e) => { if (e.target.id === "dict-again") { P.dict.g = 0; dictListen(); } });

function showScore() {
  if (!P.song) return;
  const done = P.mine.filter((n) => n.st === "ok").length, tot = P.mine.length;
  $("p-score").innerHTML = P.mode === "listen" || !tot ? "" : P.mode === "wait" ? `<b>${done}</b> sur ${tot} notes${P.combo > 4 ? `, <b>${P.combo}</b> sans faute` : ""}` : P.mode === "ear" ? (P.dict ? `Phrase <b>${Math.min(P.dict.c + 1, P.dict.chunks.length)}</b> sur ${P.dict.chunks.length}` : "") : `<b>${P.hits}</b> justes, <b>${P.missed}</b> manquées${P.combo > 4 ? `, <b>${P.combo}</b> à la suite` : ""}`;
}
function showJudge(t, col) { const j = $("judge"); j.textContent = t; j.style.color = col; j.classList.remove("show"); void j.offsetWidth; j.classList.add("show"); }

$("mode-seg").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  pause(); const pos = P.pos >= P.song.duration - 0.01 ? 0 : P.pos;
  P.mode = SET.mode = b.dataset.v; saveSet(); prepare(barStart(pos)); uiPlay(); intro();
});
$("hand-seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; pause(); P.hand = b.dataset.v; prepare(barStart(P.pos)); uiPlay(); intro(); });
const barStart = (t) => Math.floor(t / P.song.bar + 1e-6) * P.song.bar;
$("b-play").addEventListener("click", () => (P.playing ? pause() : play()));
$("b-restart").addEventListener("click", () => seek(P.loop ? P.loop[0] : 0));
function setTempo(d) {
  const was = P.playing && P.mode !== "ear";
  if (was) { P.pos = Math.max(0, P.pos); cancelSound(); }
  P.tempo = Math.max(0.3, Math.min(1.5, Math.round(P.tempo * 20 + d) / 20));
  if (was) { P.aT = audioCtx.currentTime; P.aB = P.pos; P.sched = P.pos + 0.001; P.countEnd = -99; }
  uiPlay();
}
$("t-down").addEventListener("click", () => setTempo(-1)); $("t-up").addEventListener("click", () => setTempo(1));
$("b-loop").addEventListener("click", () => {
  if (P.loop) P.loop = null;
  else { const a = Math.min(barStart(P.pos), Math.max(0, (Math.ceil(P.song.duration / P.song.bar) - 1) * P.song.bar)); P.loop = [a, Math.min(a + 2 * P.song.bar, Math.ceil(P.song.duration / P.song.bar) * P.song.bar)]; toast("Ce passage de 2 mesures se répète. Déplace les deux poignées pour l’ajuster."); }
  if (P.loop && !P.playing) seek(P.loop[0]);
  uiPlay();
});
$("tl-range").addEventListener("input", (e) => { seek((e.target.value / 1000) * P.song.duration); });
$("tl-range").addEventListener("change", (e) => e.target.blur());
for (const [id, i] of [["lh-a", 0], ["lh-b", 1]]) {
  const el = $(id);
  const set = (t) => {
    const b = P.song.bar, max = Math.ceil(P.song.duration / b) * b;
    t = Math.round(t / b) * b;
    P.loop[i] = i ? Math.min(max, Math.max(P.loop[0] + b, t)) : Math.max(0, Math.min(P.loop[1] - b, t));
    uiPlay();
  };
  el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); el._d = 1; });
  el.addEventListener("pointermove", (e) => { if (!el._d) return; const r = $("tl").getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * P.song.duration); });
  el.addEventListener("lostpointercapture", () => { el._d = 0; if (P.loop && (P.pos < P.loop[0] || P.pos > P.loop[1])) seek(P.loop[0]); });
  el.addEventListener("keydown", (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); set(P.loop[i] + d * P.song.bar); } });
}

/* ---------- Fin de morceau ---------- */
P.onFinish = (r) => {
  if (r.mode === "listen") { seek(0); uiPlay(); return; }
  const acc = accuracy(r), pct = Math.round(acc * 100), s = P.song;
  let st = acc >= 0.9 ? 3 : acc >= 0.75 ? 2 : acc >= 0.5 ? 1 : 0;
  const one = s.hands.length > 1 && P.hand !== "both";
  if (one) st = Math.min(2, st);
  const old = starsAll()[s.id] || 0;
  if (r.full && st > old) store.set("pianoLearnStars", { ...starsAll(), [s.id]: st });
  $("end-h").textContent = st === 3 ? "Magnifique !" : st === 2 ? "Très bien !" : st === 1 ? "Bon début !" : "Continue, ça vient !";
  $("end-stars").innerHTML = starsHtml(st);
  $("end-txt").textContent = r.mode === "rhythm" ? `${r.hits} notes justes sur ${r.total}, soit ${pct} % de précision.` : `${pct} % des notes trouvées du premier coup.`;
  $("end-sub").textContent = !r.full ? "Joue le morceau en entier, depuis le début, pour garder tes étoiles." : one && acc >= 0.9 ? "Avec les deux mains, tu peux décrocher la troisième étoile." : P.tempo < 1 && r.mode === "rhythm" ? `Joué à ${Math.round(P.tempo * 100)} % du tempo.` : r.mode === "wait" && st >= 2 ? "Essaie maintenant « En rythme »." : "";
  const list = s.lesson ? LESSONS : null, nx = list && list[list.findIndex((l) => l.id === s.id) + 1];
  $("end-acts").innerHTML = `<button class="btn${nx ? "" : " main"}" data-a="again">Rejouer</button>` + (nx && st > 0 ? `<button class="btn main" data-a="next" data-id="${nx.id}">Leçon suivante</button>` : r.mode === "wait" && !s.lesson ? '<button class="btn" data-a="rhythm">Jouer en rythme</button>' : '<button class="btn" data-a="leave">Retour</button>');
  seek(0); uiPlay();
  $("d-end").showModal();
};
$("end-acts").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $("d-end").close();
  if (b.dataset.a === "next") location.hash = "#/jouer/" + b.dataset.id;
  else if (b.dataset.a === "leave") $("p-back").click();
  else { if (b.dataset.a === "rhythm") { P.mode = SET.mode = "rhythm"; saveSet(); prepare(0); } play(); }
});

/* ---------- Réglages ---------- */
document.querySelector('[data-set="transpose"]').innerHTML = Array.from({ length: 13 }, (_, i) => i - 6).map((v) => `<option value="${v}">${v === 0 ? "Tonalité d’origine" : (v > 0 ? "+" : "−") + Math.abs(v) + " demi-ton" + (Math.abs(v) > 1 ? "s" : "")}</option>`).join("");
document.querySelectorAll("[data-set]").forEach((el) => {
  const k = el.dataset.set;
  if (el.type === "checkbox") el.checked = SET[k]; else el.value = SET[k];
  el.addEventListener("input", () => {
    SET[k] = el.type === "checkbox" ? el.checked : k === "volume" || k === "transpose" ? +el.value : el.value;
    saveSet();
    if (k === "volume") setVolume(SET.volume / 100);
    if ((k === "transpose" || k === "ear") && P.song) { prepare(barStart(P.pos)); uiPlay(); }
    labelKeysSafe();
  });
});
$("p-set").addEventListener("click", () => { pause(); $("d-set").showModal(); });
const inSay = (t) => { $("in-status").textContent = t; };
let midiAccess = null;
function midiBind() {
  let names = [];
  midiAccess.inputs.forEach((inp) => {
    names.push(inp.name || "clavier");
    inp.onmidimessage = (e) => {
      const [s, n, v] = e.data, c = s & 0xf0;
      if (c === 0x90 && v > 0) input(n, 0.25 + (v / 127) * 0.75, "midi"); else if (c === 0x80 || c === 0x90) release(n);
      else if (c === 0xb0 && n === 64) pedal(v >= 64);
    };
  });
  $("b-midi").textContent = names.length ? "Connecté" : "Connecter";
  return names;
}
async function connectMidi(quiet) {
  if (!navigator.requestMIDIAccess) { if (!quiet) inSay("Ce navigateur ne gère pas les claviers MIDI. Utilise Chrome, Edge ou Firefox sur ordinateur."); return; }
  try {
    midiAccess = await navigator.requestMIDIAccess();
    const n = midiBind();
    midiAccess.onstatechange = () => { const l = midiBind(); inSay(l.length ? "Connecté : " + l.join(", ") + "." : "Le clavier est débranché."); };
    if (!quiet) inSay(n.length ? "Connecté : " + n.join(", ") + "." : "Aucun clavier trouvé. Branche-le en USB et allume-le : il sera reconnu tout seul.");
  } catch (e) { if (!quiet) inSay("L’accès au clavier MIDI est refusé. Autorise-le dans les réglages du navigateur."); }
}
$("b-midi").addEventListener("click", () => connectMidi(false));
if (navigator.permissions) navigator.permissions.query({ name: "midi" }).then((p) => { if (p.state === "granted") connectMidi(true); }).catch(() => {});

async function toggleMic() {
  if (LISTEN.on) { stopListening(); $("b-mic").textContent = "Écouter"; inSay("Le micro est coupé."); return; }
  try {
    await startListening(expectedNotes, (m) => { input(m, 0.7, "mic"); setTimeout(() => release(m), 180); }, () => {});
    $("b-mic").textContent = "Couper"; inSay("Le micro écoute ton piano. L’accompagnement se tait pour ne pas le gêner.");
  } catch (x) { inSay("Micro indisponible : " + micWhy(x)); }
}
$("b-mic").addEventListener("click", toggleMic);

/* ================= Entrées communes ================= */
function input(m, vel, src) { // clavier MIDI, micro ou ordinateur
  if (!$("editor").hidden) return;
  if (!$("v-lecture").hidden && !$("site").hidden) { readerAnswer(m % 12, m % 12); return; }
  if (!$("player").hidden && !document.querySelector("dialog[open]")) press(m, vel, src);
}
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== "range") return;
  const i = PC.indexOf(e.code);
  if (i >= 0) { if (!e.repeat) input(pcBase + i, 0.7, "pc"); return; }
  if ($("player").hidden) return;
  if (e.code === "Space") { e.preventDefault(); if (!P.free && !e.repeat) { P.playing ? pause() : play(); } }
  else if (e.key === "Escape") $("p-back").click();
  else if (!P.free && P.song && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); seek(barStart(P.pos) + (e.key === "ArrowRight" ? 1 : P.pos - barStart(P.pos) > 0.5 ? 0 : -1) * P.song.bar); }
  else if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); pcBase = Math.max(24, Math.min(96, pcBase + (e.key === "ArrowUp" ? 12 : -12))); labelKeys(); toast("Le clavier de l’ordinateur commence au " + nameOf(pcBase) + octOf(pcBase) + "."); }
});
addEventListener("keyup", (e) => { const i = PC.indexOf(e.code); if (i >= 0) { for (const b of [pcBase, pcBase - 12, pcBase + 12]) if (K.held.has(b + i) && ![...ptr.values()].includes(b + i)) release(b + i); } });
// Après un clic, la barre d'espace doit rester « lecture / pause »
$("player").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && e.detail > 0) b.blur(); });

/* ================= Navigation ================= */
const PAGES = { "": "v-home", parcours: "v-parcours", lecture: "v-lecture", ajouter: "v-ajouter" };
function route() {
  const [, page = "", id] = location.hash.replace(/^#/, "").split("/");
  document.querySelectorAll("dialog[open]").forEach((d) => d.close());
  if (rec && page !== "ajouter") { const s = rec; rec = null; s.stop(); $("b-rec").textContent = "Enregistrer"; say(""); }
  if (page === "jouer") { closeEditor(); const s = findSong(decodeURIComponent(id || "")); if (s) { openPlayer(s); return; } location.replace("#/"); return; }
  if (page === "modifier") { if (!$("player").hidden) closePlayer(); if (openEditor(decodeURIComponent(id || ""))) return; location.replace("#/"); return; }
  closeEditor();
  if (page === "libre") { openFree(); return; }
  if (!$("player").hidden) closePlayer();
  const v = PAGES[page] || "v-home";
  Object.values(PAGES).forEach((x) => { $(x).hidden = x !== v; });
  document.querySelectorAll("[data-nav]").forEach((a) => { if (PAGES[a.dataset.nav] === v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  if (v === "v-home") renderHome(); else if (v === "v-parcours") renderParcours(); else if (v === "v-lecture") renderReader();
  scrollTo(0, 0);
}
addEventListener("hashchange", route);
let rz;
addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => {
  if (!$("player").hidden) { if (P.free) freeKeys(); else { layoutKeys(); labelKeys(); sizeCanvases(); } }
  else { paintRolls(document); if (!$("v-lecture").hidden) drawReader(); }
}, 120); });
if (document.fonts) Promise.all(["40px Bravura", "20px Figtree", "20px 'Old Standard'"].map((f) => document.fonts.load(f, "\uE050a"))).then(() => { if (!$("v-lecture").hidden) drawReader(); }).catch(() => {});
/* ================= Le morceau : modifier, imprimer, exporter, sauvegarder ================= */
function saveFile(name, data, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name.replace(/[\\/:*?"<>|_]+/g, " ").trim();
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const exportMidi = (s) => { saveFile(s.title + ".mid", writeMidi(s), "audio/midi"); toast("Fichier MIDI téléchargé."); };

// Partition mise en page, système par système
function printScore(song) {
  const eng = engrave({ ...song, notes: song.notes }), W = 1000, sp = 9.2, k = 3;
  const base = { ...staffOpt, ink: "#111", soft: "#555", line: "#777", color: () => "#111", loop: null, names: SET.staffNames, nameOf: (m) => nameOf(m, song.key), hideRests: false, fing: SET.fingers };
  const probe = document.createElement("canvas").getContext("2d");
  const rows = drawStaff(probe, W, 0, eng, 0, { ...base, measure: true }) + (SET.fingers ? 5 : 0.6), h = rows * sp;
  const bars = Math.max(1, Math.ceil(song.duration / song.bar - 0.02));
  const leftAt = (first) => drawStaff(probe, W, h, eng, 0, { ...base, noSig: !first, measureLeft: true, print: { sp } });
  const need = Math.max(sp * 4.3, (sp * 2.35) / eng.minDur) * song.bar, per = Math.max(1, Math.floor((W - leftAt(false)) / need));
  let html = `<h1>${esc(song.title)}</h1><p>${esc(song.by)}</p><p class="pt">Noire = ${Math.round(song.bpm)}</p>`;
  for (let b = 0; b < bars; b += per) {
    const n = Math.min(per, bars - b), first = b === 0, x0 = leftAt(first);
    const full = (W - x0 - 3) / (per * song.bar), ppb = n === per ? full : Math.min(full, (need / song.bar) * 1.35);
    const c = document.createElement("canvas"); c.width = W * k; c.height = h * k;
    const g = c.getContext("2d"); g.scale(k, k);
    drawStaff(g, W, h, eng, b * song.bar, { ...base, noSig: !first, print: { sp, ppb, t0: b * song.bar, t1: (b + n) * song.bar, endX: Math.min(W - 3, x0 + n * song.bar * ppb) } });
    html += `<div class="sys"><span>${b + 1}</span><img alt="Mesures ${b + 1} à ${b + n}" src="${c.toDataURL("image/png")}"></div>`;
  }
  $("print").innerHTML = html;
  const t = document.title; document.title = song.title;
  Promise.all([...$("print").querySelectorAll("img")].map((i) => i.decode().catch(() => {}))).then(() => { print(); document.title = t; });
}
$("b-print").addEventListener("click", () => { $("d-set").close(); printScore(P.song); });
$("b-mid").addEventListener("click", () => exportMidi(P.song));
$("b-edit").addEventListener("click", () => {
  $("d-set").close();
  if (P.src.custom) { location.hash = "#/modifier/" + P.src.id; return; }
  try { // on ne touche pas au morceau d'origine : on travaille sur une copie
    const id = addCustom({ title: P.src.title + " (ma version)", by: P.src.by, bpm: P.src.bpm, sig: P.src.sig, key: P.src.key, text: notesToText(P.src.notes) });
    location.hash = "#/modifier/" + id;
  } catch (x) { toast("Copie impossible : " + x.message); }
});

// Sauvegarde de tout ce qui est propre à l'élève
const KEYS = ["pianoLearnCustom", "pianoLearnStars", "pianoLearnDays", "pianoLearnMissed", "pianoLearnStreak", "pianoLearnSettings"];
$("b-save").addEventListener("click", () => {
  const d = { app: "Piano Learn", date: new Date().toISOString() };
  customSongs(); KEYS.forEach((k) => { d[k] = store.get(k, null); });
  saveFile("Sauvegarde Piano Learn " + dayKey(new Date()) + ".json", JSON.stringify(d), "application/json");
  say("Sauvegarde téléchargée. Garde ce fichier : il permet de tout retrouver sur un autre appareil.");
});
$("f-load").addEventListener("change", async (e) => {
  const f = e.target.files[0]; e.target.value = "";
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== "Piano Learn") throw new Error("ce fichier n’est pas une sauvegarde de Piano Learn.");
    const mine = customRaw(), ids = new Set(mine.map((c) => c.id));
    let n = 0;
    for (const c of Array.isArray(d.pianoLearnCustom) ? d.pianoLearnCustom : []) { if (ids.has(c.id)) continue; customSong(c, 0); mine.push({ ...c, id: String(c.id).replace(/[^\w-]/g, "") || Date.now().toString(36) + n }); n++; }
    store.set("pianoLearnCustom", mine);
    for (const k of ["pianoLearnStars", "pianoLearnDays", "pianoLearnMissed"]) { const a = store.get(k, {}), b = d[k] || {}; for (const x in b) if (typeof b[x] === "number") a[x] = Math.max(a[x] || 0, b[x]); store.set(k, a); }
    store.set("pianoLearnStreak", Math.max(store.get("pianoLearnStreak", 0), +d.pianoLearnStreak || 0));
    say(`Sauvegarde restaurée : ${n} morceau${n > 1 ? "x ajoutés" : " ajouté"}, étoiles et temps de jeu remis à jour.`);
  } catch (x) { say("Restauration impossible : " + (x instanceof SyntaxError ? "le fichier est illisible." : x.message)); }
});

route();

/* ================= Installation ================= */
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
let askInstall = null; // proposé par Chrome, Edge et Android
function installUI() {
  const ok = location.protocol.startsWith("http") && !standalone() && window.top === window;
  $("inst-foot").hidden = !ok;
  $("inst-card").hidden = !ok || store.get("pianoLearnNoInstall", false);
}
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); askInstall = e; installUI(); });
addEventListener("appinstalled", () => { askInstall = null; store.set("pianoLearnNoInstall", true); installUI(); keepOffline(); toast("Piano Learn est installé."); });

function installSteps() {
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (ios) return [["Touche le bouton <b>Partager</b>, le carré avec une flèche vers le haut.", "Choisis <b>Sur l’écran d’accueil</b>.", "Touche <b>Ajouter</b>."], (Object.keys(starsAll()).length || customRaw().length ? "L’application installée démarre à zéro : télécharge d’abord ta sauvegarde dans « Ajouter », puis restaure-la dans l’application. " : "") + (/CriOS|FxiOS|EdgiOS/.test(ua) ? "Si tu ne vois pas ce choix, ouvre la page dans Safari." : "")];
  if (/Android/.test(ua)) return [["Ouvre le menu du navigateur, <b>⋮</b>.", "Choisis <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>."], ""];
  if (/Edg\//.test(ua)) return [["Ouvre le menu <b>…</b>, en haut à droite.", "Choisis <b>Applications</b> (parfois dans <b>Plus d’outils</b>).", "Clique sur <b>Installer ce site en tant qu’application</b>, puis confirme."], "Si Piano Learn figure déjà dans la liste des applications, il est installé."];
  if (/Chrome\//.test(ua)) return [["Ouvre le menu <b>⋮</b>, en haut à droite.", "Choisis <b>Caster, enregistrer et partager</b>.", "Clique sur <b>Installer la page en tant qu’application</b>."], "Si tu vois « Ouvrir dans Piano Learn », l’application est déjà installée."];
  if (/Firefox\//.test(ua)) return [["Ouvre cette page dans <b>Edge</b>, <b>Chrome</b> ou <b>Safari</b>.", "Clique à nouveau sur <b>Installer l’application</b>."], "Firefox sur ordinateur n’installe pas toujours les sites."];
  return [["Dans la barre des menus, ouvre <b>Fichier</b>.", "Choisis <b>Ajouter au Dock</b>, puis <b>Ajouter</b>."], ""];
}
async function install() {
  if (askInstall) { // le navigateur affiche sa propre fenêtre
    const p = askInstall; askInstall = null;
    p.prompt();
    await p.userChoice.catch(() => {});
    return;
  }
  const [steps, note] = installSteps();
  $("in-steps").innerHTML = steps.map((x) => `<li>${x}</li>`).join(""); $("in-note").innerHTML = note;
  $("d-inst").showModal();
}
document.querySelectorAll("[data-install]").forEach((b) => b.addEventListener("click", install));
$("in-ok").addEventListener("click", () => $("d-inst").close());
$("inst-no").addEventListener("click", () => { store.set("pianoLearnNoInstall", true); installUI(); });
installUI();

// Une fois installée, l'application garde tous les sons pour jouer sans connexion
async function keepOffline() {
  try {
    await navigator.serviceWorker.ready;
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    for (const [n] of SAMPLE_NAMES) await fetch("samples/" + n + ".mp3");
    for (const f of ["transcription.js?v=4", "model.json", "group1-shard1of1.bin"]) await fetch("ia/" + f);
  } catch (e) { /* on réessaiera à la prochaine ouverture */ }
}
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register("sw.js").then(() => { if (standalone()) setTimeout(keepOffline, 4000); }).catch(() => {});
}
