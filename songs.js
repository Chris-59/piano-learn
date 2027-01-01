"use strict";
/* Bibliothèque de morceaux (domaine public) et format de partition.

   Deux écritures :
   - compacte, pour la bibliothèque : "C4 D4/2 C4+E4/0.5 r/1 | ..." (les barres | sont décoratives)
   - une note par ligne, pour les morceaux personnels : "C4:1:R", accord "C4+E4+G4:1:R",
     pause "R:2", temps absolu "@8 C3:2:L", doigt facultatif "C4:1:R:1". */

const NOTE_NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const STEPS = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 };

function pitchOf(name) {
  const m = /^([A-Ga-g])(#|b)?(-?\d)$/.exec(name.trim());
  if (!m) throw new Error("note inconnue « " + name.trim() + " »");
  const letter = m[1].toUpperCase();
  const alter = m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0;
  const oct = parseInt(m[3], 10);
  return { midi: (oct + 1) * 12 + NOTE_NAMES[letter] + alter, dia: oct * 7 + STEPS[letter], alter };
}

// Écriture compacte -> notes
function parseSeq(text, hand, def = 1) {
  const notes = [];
  let t = 0;
  for (const tok of text.split(/\s+/)) {
    if (!tok || tok === "|") continue;
    const [names, d] = tok.split("/");
    const dur = d === undefined ? def : parseFloat(d);
    if (names !== "r") for (const n of names.split("+")) notes.push({ t, dur, hand, ...pitchOf(n) });
    t += dur;
  }
  return notes;
}

// Écriture « une note par ligne » -> notes
function parseSong(text) {
  const notes = [];
  let t = 0;
  text.split("\n").forEach((rawLine, i) => {
    const line = rawLine.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) return;
    const fail = (why) => { throw new Error("ligne " + (i + 1) + " : " + why); };
    let at = null, body = line;
    if (line.startsWith("@")) {
      const sp = line.indexOf(" ");
      at = sp < 0 ? NaN : parseFloat(line.slice(1, sp));
      if (!isFinite(at) || at < 0) fail("temps invalide");
      body = line.slice(sp + 1).trim();
    }
    const p = body.split(":").map((x) => x.trim());
    const dur = parseFloat(p[1]);
    if (!isFinite(dur) || dur <= 0) fail("durée manquante ou invalide");
    if (p[0].toUpperCase() === "R") { if (at === null) t += dur; return; }
    const hand = (p[2] || "R").toUpperCase() === "L" ? "L" : "R";
    const finger = parseInt(p[3], 10) || 0;
    for (const n of p[0].split("+")) {
      let pitch;
      try { pitch = pitchOf(n); } catch (e) { fail(e.message); }
      if (pitch.midi < 21 || pitch.midi > 108) fail("« " + n + " » sort du clavier");
      notes.push({ t: at !== null ? at : t, dur, hand, finger, ...pitch });
    }
    if (at === null) t += dur;
  });
  if (!notes.length) throw new Error("aucune note trouvée");
  return notes;
}

function finishSong(meta, notes) {
  notes.sort((a, b) => a.t - b.t || a.midi - b.midi);
  assignFingers(notes);
  const sig = meta.sig || [4, 4];
  const bar = (sig[0] * 4) / sig[1];
  return {
    by: "", level: "", bpm: 100, key: 0, pedal: false, ...meta, sig, bar,
    group: sig[1] === 8 ? 1.5 : 1, // temps regroupés par une même ligature
    notes,
    duration: notes.reduce((m, n) => Math.max(m, n.t + n.dur), 0),
    hands: (notes.some((n) => n.hand === "R") ? "R" : "") + (notes.some((n) => n.hand === "L") ? "L" : ""),
  };
}

function customSong(c, i) {
  const notes = parseSong(c.text);
  if (c.key !== undefined) notes.forEach((n) => { delete n.dia; }); // l'armure décide de l'écriture
  return finishSong({ id: "perso-" + (c.id || i), title: c.title, by: c.by || "Mes morceaux", level: "Perso", bpm: c.bpm || 100, sig: c.sig, key: c.key || 0, custom: true }, notes);
}

const rep = (s, n) => Array(n).fill(s).join(" ");

function song(meta, rh, lh, def) {
  return () => finishSong(meta, [...parseSeq(rh, "R", def), ...parseSeq(lh || "", "L", def)]);
}

/* ---------- Basses réutilisées ---------- */
const arp = { C: "C3 E3 G3", G: "B2 D3 G3", F: "A2 C3 F3" };
const wal = { C: "C3 E3+G3 E3+G3", G: "G2 D3+F3 D3+F3", F: "F2 A2+C3 A2+C3" };
const amz = { C: "C3 E3+G3/2", G: "G2 D3+G3/2", D: "D3 F#3+A3/2" };
const gre = { Am: "A2/0.5 E3/0.5 A3/0.5", G: "G2/0.5 D3/0.5 G3/0.5", E: "E2/0.5 B2/0.5 E3/0.5", C: "C3/0.5 G3/0.5 C4/0.5" };
const chordsOf = (map, s) => s.split(" ").map((c) => map[c]).join(" | ");

/* ---------- Prélude en Do : chaque mesure est un accord brisé joué deux fois ---------- */
function prelude() {
  const bars = `C4 E4 G4 C5 E5,C4 D4 A4 D5 F5,B3 D4 G4 D5 F5,C4 E4 G4 C5 E5,C4 E4 A4 E5 A5,C4 D4 F#4 A4 D5,
B3 D4 G4 D5 G5,B3 C4 E4 G4 C5,A3 C4 E4 G4 C5,D3 A3 D4 F#4 C5,G3 B3 D4 G4 B4,G3 Bb3 E4 G4 C#5,F3 A3 D4 A4 D5,
F3 Ab3 D4 F4 B4,E3 G3 C4 G4 C5,E3 F3 A3 C4 F4,D3 F3 A3 C4 F4,G2 D3 G3 B3 F4,C3 E3 G3 C4 E4,C3 G3 Bb3 C4 E4,
F2 F3 A3 C4 E4,F#2 C3 A3 C4 Eb4,Ab2 F3 B3 C4 D4,G2 F3 G3 B3 D4,G2 E3 G3 C4 E4,G2 D3 G3 C4 F4,G2 D3 G3 B3 F4,
G2 Eb3 A3 C4 F#4,G2 E3 G3 C4 G4,G2 D3 G3 C4 F4,G2 D3 G3 B3 F4,C2 C3 G3 Bb3 E4`.split(",").map((b) => b.trim().split(" "));
  const rh = bars.map(([, , c, d, e]) => rep(`r/0.5 ${c} ${d} ${e} ${c} ${d} ${e}`, 2));
  const lh = bars.map(([a, b]) => rep(`${a} ${b} r/1.5`, 2));
  rh.push("r/0.5 F3 A3 C4 F4 C4 A3 C4 A3 F3 A3 F3 D3 F3 D3", "r/0.5 G4 B4 D5 F5 D5 B4 D5 B4 G4 B4 D4 F4 E4 D4", "E4+G4+C5/4");
  lh.push("C2 C3 r/3.5", "C2 B2 r/3.5", "C2+C3/4");
  return [rh.join(" "), lh.join(" ")];
}

/* ---------- Lettre à Élise ---------- */
const ELISE_R = "E5 D#5 E5 B4 D5 C5 | A4/0.5 r C4 E4 A4 | B4/0.5 r E4 G#4 B4 | C5/0.5 r E4 E5 D#5 | E5 D#5 E5 B4 D5 C5 | A4/0.5 r C4 E4 A4 | B4/0.5 r E4 C5 B4 |";
const ELISE_L = "r/1.5 | A2 E3 A3 r/0.75 | E2 E3 G#3 r/0.75 | A2 E3 A3 r/0.75 | r/1.5 | A2 E3 A3 r/0.75 | E2 E3 G#3 r/0.75 | A2 E3 A3 r/0.75 |";

const SATIE = "r F#5 A5 | G5 F#5 C#5 | B4 C#5 D5 | A4/3 | F#4/12";
const STAR_A = "C4 C4 G4 G4 | A4 A4 G4/2 | F4 F4 E4 E4 | D4 D4 C4/2";
const STAR_B = "G4 G4 F4 F4 | E4 E4 D4/2";
const STAR_AL = "C3/2 E3/2 | F3/2 C3/2 | D3/2 C3/2 | G2/2 C3/2";
const STAR_BL = "C3/2 D3/2 | C3/2 G2/2";
const ODE_A = "E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 |";
const ODE_AL = "C3/4 | G2/4 | C3/4 |";
const JB = "E4 E4 E4/2 | E4 E4 E4/2 | E4 G4 C4/1.5 D4/0.5 | E4/4 | F4 F4 F4/1.5 F4/0.5 | F4 E4 E4 E4/0.5 E4/0.5 |";
const GR = "C5 D5/0.5 E5/0.75 F5/0.25 E5/0.5 | D5 B4/0.5 G4/0.75 A4/0.25 B4/0.5 |";
const GR2 = "C5 A4/0.5 A4/0.75 G#4/0.25 A4/0.5 | B4 G#4/0.5";
const GR3 = "C5/0.75 B4/0.25 A4/0.5 G#4/0.75 F#4/0.25 G#4/0.5 | A4/3 |";
const GR4 = "G5/1.5 G5/0.75 F#5/0.25 E5/0.5 | D5 B4/0.5 G4/0.75 A4/0.25 B4/0.5 |";
const MEN_R = "D5 G4/0.5 A4/0.5 B4/0.5 C5/0.5 | D5 G4 G4 | E5 C5/0.5 D5/0.5 E5/0.5 F#5/0.5 | G5 G4 G4 | C5 D5/0.5 C5/0.5 B4/0.5 A4/0.5 | B4 C5/0.5 B4/0.5 A4/0.5 G4/0.5 |";

const LEVELS = ["Débutant", "Facile", "Intermédiaire", "Avancé"];

const LIBRARY = [
  song({ id: "clair-de-la-lune", title: "Au clair de la lune", by: "Chanson traditionnelle", level: "Débutant", bpm: 92 },
    rep("C4 C4 C4 D4 | E4/2 D4/2 | C4 E4 D4 D4 | C4/4 |", 2) + " D4 D4 D4 D4 | A3/2 A3/2 | D4 C4 B3 A3 | G3/4 | C4 C4 C4 D4 | E4/2 D4/2 | C4 E4 D4 D4 | C4/4",
    rep("C3/4 | C3/2 G2/2 | C3/2 G2/2 | C3/4 |", 2) + " D3/4 | D3/4 | D3/4 | G2/4 | C3/4 | C3/2 G2/2 | C3/2 G2/2 | C3/4"),
  song({ id: "frere-jacques", title: "Frère Jacques", by: "Chanson traditionnelle", level: "Débutant", bpm: 100 },
    rep("C4 D4 E4 C4 |", 2) + rep(" E4 F4 G4/2 |", 2) + rep(" G4/0.5 A4/0.5 G4/0.5 F4/0.5 E4 C4 |", 2) + rep(" C4 G3 C4/2 |", 2),
    rep("C3/2 G2/2 |", 7) + " C3/4"),
  song({ id: "petite-etoile", title: "Ah ! vous dirai‑je, maman", by: "Chanson traditionnelle", level: "Débutant", bpm: 100 },
    [STAR_A, STAR_B, STAR_B, STAR_A].join(" | "), [STAR_AL, STAR_BL, STAR_BL, STAR_AL].join(" | ")),
  song({ id: "pont-avignon", title: "Sur le pont d’Avignon", by: "Chanson traditionnelle", level: "Débutant", bpm: 112 },
    "C4 C4 C4/2 | D4 D4 D4/2 | E4 F4 G4 C4 | B3 C4 D4 G3 | C4 C4 C4/2 | D4 D4 D4/2 | E4 F4 G4 C4 | D4 B3 C4/2",
    "C3/4 | G2/4 | C3/4 | G2/4 | C3/4 | G2/4 | C3/4 | G2/2 C3/2"),
  song({ id: "jingle-bells", title: "Vive le vent", by: "James Pierpont", level: "Facile", bpm: 138 },
    JB + " E4 D4 D4 E4 | D4/2 G4/2 | " + JB + " G4 G4 F4 D4 | C4/4",
    "C3/4 | C3/4 | C3/4 | C3/4 | F2/4 | C3/4 | D3/4 | G2/4 | C3/4 | C3/4 | C3/4 | C3/4 | F2/4 | C3/4 | G2/4 | C3/4"),
  song({ id: "joyeux-anniversaire", title: "Joyeux anniversaire", by: "Patty et Mildred Hill", level: "Facile", bpm: 100, sig: [3, 4] },
    "r/2 G4/0.75 G4/0.25 | A4 G4 C5 | B4/2 G4/0.75 G4/0.25 | A4 G4 D5 | C5/2 G4/0.75 G4/0.25 | G5 E5 C5 | B4 A4 F5/0.75 F5/0.25 | E5 C5 D5 | C5/3",
    "r/3 | C3 E3+G3 E3+G3 | G2 D3+F3 D3+F3 | G2 D3+F3 D3+F3 | C3 E3+G3 E3+G3 | C3 E3+G3 E3+G3 | F2 A2+C3 A2+C3 | C3/2 G2 | C3/3"),
  song({ id: "ode-a-la-joie", title: "Ode à la joie", by: "Ludwig van Beethoven", level: "Facile", bpm: 112 },
    `${ODE_A} E4/1.5 D4/0.5 D4/2 | ${ODE_A} D4/1.5 C4/0.5 C4/2 | D4 D4 E4 C4 | D4 E4/0.5 F4/0.5 E4 C4 | D4 E4/0.5 F4/0.5 E4 D4 | C4 D4 G3/2 | ${ODE_A} D4/1.5 C4/0.5 C4/2`,
    `${ODE_AL} C3/2 G2/2 | ${ODE_AL} G2/2 C3/2 | G2/2 C3/2 | G2/2 C3/2 | G2/2 C3/2 | D3/2 G2/2 | ${ODE_AL} G2/2 C3/2`),
  song({ id: "douce-nuit", title: "Douce nuit", by: "Franz Xaver Gruber", level: "Facile", bpm: 92, sig: [3, 4], pedal: true },
    rep("G4/1.5 A4/0.5 G4 | E4/3 |", 2) + " D5/2 D5 | B4/3 | C5/2 C5 | G4/3 | " + rep("A4/2 A4 | C5/1.5 B4/0.5 A4 | G4/1.5 A4/0.5 G4 | E4/3 |", 2) + " D5/2 D5 | F5/1.5 D5/0.5 B4 | C5/3 | E5/3 | C5 G4 E4 | G4/1.5 F4/0.5 D4 | C4/6",
    chordsOf(arp, "C C C C G G C C F F C C F F C C G G C C C G C") + " | C3/3"),
  song({ id: "berceuse", title: "Berceuse", by: "Johannes Brahms", level: "Intermédiaire", bpm: 88, sig: [3, 4], pedal: true },
    "r/2 E4/0.5 E4/0.5 | G4/2 E4/0.5 E4/0.5 | G4/2 E4/0.5 G4/0.5 | C5 B4/1.5 A4/0.5 | A4 G4 D4/0.5 E4/0.5 | F4 D4 D4/0.5 E4/0.5 | F4/2 D4/0.5 F4/0.5 | B4/0.5 A4/0.5 G4 B4 | C5/2 C4/0.5 C4/0.5 | C5/2 A4/0.5 F4/0.5 | G4/2 E4/0.5 C4/0.5 | F4 G4 A4 | G4/2 C4/0.5 C4/0.5 | C5/2 A4/0.5 F4/0.5 | G4/2 E4/0.5 C4/0.5 | F4 E4 D4 | C4/3",
    "r/3 | " + chordsOf(wal, "C C C G G G G C F C G C F C G") + " | C3/3"),
  song({ id: "amazing-grace", title: "Amazing Grace", by: "Hymne traditionnel", level: "Intermédiaire", bpm: 84, sig: [3, 4], key: 1, pedal: true },
    "r/2 D4 | G4/2 B4/0.5 G4/0.5 | B4/2 A4 | G4/2 E4 | D4/2 D4 | G4/2 B4/0.5 G4/0.5 | B4/2 A4 | D5/5 B4 | D5/2 B4/0.5 G4/0.5 | B4/2 A4 | G4/2 E4 | D4/2 D4 | G4/2 B4/0.5 G4/0.5 | B4/2 A4 | G4/6",
    "r/3 | " + chordsOf(amz, "G G C G G D D D G G C G G D G G")),
  song({ id: "greensleeves", title: "Greensleeves", by: "Air anglais du XVIe siècle", level: "Intermédiaire", bpm: 84, sig: [6, 8], pedal: true },
    `r/2.5 A4/0.5 | ${GR} ${GR2} E4 A4/0.5 | ${GR} ${GR3} ${GR4} ${GR2} E4/1.5 | ${GR4} ${GR3}`,
    "r/3 | " + chordsOf(gre, "Am Am G G Am Am E E Am Am G G Am E Am") + " A2/1.5 | " + chordsOf(gre, "C C G G Am Am E E C C G G Am E") + " | A2/3"),
  song({ id: "canon", title: "Canon", by: "Johann Pachelbel, version en Do", level: "Intermédiaire", bpm: 84, pedal: true },
    "E5/2 D5/2 | C5/2 B4/2 | A4/2 G4/2 | A4/2 B4/2 | C5+E5/2 B4+D5/2 | A4+C5/2 G4+B4/2 | F4+A4/2 E4+G4/2 | F4+A4/2 G4+B4/2 | C5 E5 G5 F5 | E5 C5 E5 D5 | C5 A4 C5 G5 | F5 A5 G5 F5 | E5 C5 D5 B4 | C5 E5 G5 G4 | A4 F4 G4 E4 | C4 C5 C5/1.5 B4/0.5 | C5/4",
    rep("C3/2 G2/2 | A2/2 E2/2 | F2/2 C3/2 | F2/2 G2/2 |", 2) + " " + rep("C3 G3 G2 D3 | A2 E3 E2 B2 | F2 C3 C3 G3 | F2 C3 G2 D3 |", 2) + " C3/4"),
  song({ id: "menuet-sol", title: "Menuet en Sol", by: "Christian Petzold, cahier d’A. M. Bach", level: "Avancé", bpm: 112, sig: [3, 4], key: 1 },
    `${MEN_R} F#4 G4/0.5 A4/0.5 B4/0.5 G4/0.5 | A4/3 | ${MEN_R} A4 B4/0.5 A4/0.5 G4/0.5 F#4/0.5 | G4/3`,
    "G3+B3+D4/2 A3 | B3/3 | C4/3 | B3/3 | A3/3 | G3/3 | D4 B3 G3 | D4 D3/0.5 C4/0.5 B3/0.5 A3/0.5 | B3/2 A3 | G3 B3 G3 | C4/3 | B3 C4/0.5 B3/0.5 A3/0.5 G3/0.5 | A3/2 F#3 | G3/2 B3 | C4 D4 D3 | G3/2 G2"),
  song({ id: "gymnopedie", title: "Gymnopédie nº 1", by: "Erik Satie, thème", level: "Avancé", bpm: 76, sig: [3, 4], key: 2, pedal: true },
    `r/12 | ${SATIE} | ${SATIE}`, rep("G2 B3+D4+F#4/2 | D2 A3+C#4+F#4/2 |", 10)),
  song({ id: "lettre-a-elise", title: "La Lettre à Élise", by: "Ludwig van Beethoven, thème", level: "Avancé", bpm: 62, sig: [3, 8], pedal: false },
    `r/1 E5 D#5 | ${ELISE_R} A4/0.5 r/0.5 E5 D#5 | ${ELISE_R} A4/0.5 r B4 C5 D5 | E5/0.75 G4 F5 E5 | D5/0.75 F4 E5 D5 | C5/0.75 E4 D5 C5 | B4/0.5 r E4 E5 r | r E5 E6 r r D#5 | E5 r r D#5 E5 D#5 | ${ELISE_R} A4/1.5`,
    `r/1.5 | ${ELISE_L} ${ELISE_L} C3 G3 C4 r/0.75 | G2 G3 B3 r/0.75 | A2 E3 A3 r/0.75 | E2 E3 r/1 | r/1.5 | r/1.5 | ${ELISE_L.replace(/A2 E3 A3 r\/0.75 \|$/, "A2/1.5")}`, 0.25),
  song({ id: "prelude-do", title: "Prélude en Do majeur", by: "J. S. Bach, BWV 846", level: "Avancé", bpm: 66, pedal: true }, ...prelude(), 0.25),
];

const SONGS = LIBRARY.map((f) => f());
