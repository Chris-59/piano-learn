// Bibliothèque de morceaux (domaine public).
// Chaque note : [midi, duree_en_temps, main ('R' ou 'L')]
// midi : C4 = 60, C#4 = 61, etc.

const NOTE_NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

function midiOf(name) {
  const m = /^([A-Ga-g])(#|b)?(-?\d)$/.exec(name.trim());
  if (!m) throw new Error("Note invalide : " + name);
  let semis = NOTE_NAMES[m[1].toUpperCase()];
  if (m[2] === "#") semis += 1;
  if (m[2] === "b") semis -= 1;
  const octave = parseInt(m[3], 10);
  return (octave + 1) * 12 + semis;
}

// Construit la liste de notes à partir de lignes "Note:duree:main" (accords : C4+E4+G4:1:R)
function parseSong(text) {
  const notes = [];
  let t = 0;
  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#") || line.startsWith("//")) continue;
    let at = null;
    let body = line;
    if (line.startsWith("@")) {
      const sp = line.indexOf(" ");
      if (sp === -1) throw new Error("Ligne invalide : " + line);
      at = parseFloat(line.slice(1, sp));
      if (!isFinite(at) || at < 0) throw new Error("Temps invalide : " + line);
      body = line.slice(sp + 1).trim();
    }
    const parts = body.split(":");
    if (parts.length < 2) throw new Error("Ligne invalide : " + line);
    if (parts[0].trim().toUpperCase() === "R") {
      // pause : avance le temps sans ajouter de note
      const restDur = parseFloat(parts[1]);
      if (!isFinite(restDur) || restDur <= 0) throw new Error("Durée invalide : " + line);
      if (at === null) t += restDur;
      continue;
    }
    const names = parts[0].split("+");
    const dur = parseFloat(parts[1]);
    const hand = (parts[2] || "R").toUpperCase() === "L" ? "L" : "R";
    if (!isFinite(dur) || dur <= 0) throw new Error("Durée invalide : " + line);
    const start = at !== null ? at : t;
    for (const n of names) notes.push([midiOf(n), dur, hand, start]);
    if (at === null) t += dur;
  }
  return notes;
}

// Doigt suggéré pour la main droite (position de do, gamme de C) selon la lettre de la note
function fingerFor(midi, hand) {
  if (hand === "L") {
    const table = { 0: 5, 2: 4, 4: 3, 5: 2, 7: 1, 9: 2, 11: 3 };
    return table[((midi % 12) + 12) % 12] || 3;
  }
  const table = { 0: 1, 2: 2, 4: 3, 5: 4, 7: 5, 9: 1, 11: 2 };
  return table[((midi % 12) + 12) % 12] || 3;
}

function buildSong(title, difficulty, bpm, text) {
  const raw = parseSong(text);
  const notes = raw.map(([midi, dur, hand, t]) => ({
    t, midi, dur, hand, finger: fingerFor(midi, hand),
  }));
  notes.sort((a, b) => a.t - b.t);
  const duration = notes.reduce((m, n) => Math.max(m, n.t + n.dur), 0);
  return { title, difficulty, bpm, notes, duration };
}

const SONGS = [
  buildSong("Au clair de la lune", "Débutant", 90, `
C4:1:R
C4:1:R
C4:1:R
D4:1:R
E4:2:R
D4:2:R
C4:1:R
E4:1:R
D4:2:R
D4:2:R
E4:1:R
D4:1:R
C4:1:R
D4:1:R
E4:2:R
E4:2:R
D4:1:R
D4:1:R
C4:4:R
`),
  buildSong("Twinkle Twinkle (Petite Étoile)", "Débutant", 100, `
C4:1:R
C4:1:R
G4:1:R
G4:1:R
A4:1:R
A4:1:R
G4:2:R
F4:1:R
F4:1:R
E4:1:R
E4:1:R
D4:1:R
D4:1:R
C4:2:R
G4:1:R
G4:1:R
F4:1:R
F4:1:R
E4:1:R
E4:1:R
D4:2:R
G4:1:R
G4:1:R
F4:1:R
F4:1:R
E4:1:R
E4:1:R
D4:2:R
C4:1:R
C4:1:R
G4:1:R
G4:1:R
A4:1:R
A4:1:R
G4:2:R
F4:1:R
F4:1:R
E4:1:R
E4:1:R
D4:1:R
D4:1:R
C4:4:R
`),
  buildSong("Frère Jacques", "Débutant", 100, `
C4:1:R
D4:1:R
E4:1:R
C4:1:R
C4:1:R
D4:1:R
E4:1:R
C4:1:R
E4:1:R
F4:1:R
G4:2:R
E4:1:R
F4:1:R
G4:2:R
G4:0.5:R
A4:0.5:R
G4:0.5:R
F4:0.5:R
E4:1:R
C4:1:R
G4:0.5:R
A4:0.5:R
G4:0.5:R
F4:0.5:R
E4:1:R
C4:1:R
C4:1:R
G3:1:R
C4:2:R
`),
  buildSong("Ode à la joie (2 mains)", "Facile", 110, `
E4:1:R
E4:1:R
F4:1:R
G4:1:R
G4:1:R
F4:1:R
E4:1:R
D4:1:R
C4:1:R
C4:1:R
D4:1:R
E4:1:R
E4:1.5:R
D4:0.5:R
D4:2:R
E4:1:R
E4:1:R
F4:1:R
G4:1:R
G4:1:R
F4:1:R
E4:1:R
D4:1:R
C4:1:R
C4:1:R
D4:1:R
E4:1:R
D4:1.5:R
C4:0.5:R
C4:2:R
D4:1:R
D4:1:R
E4:1:R
C4:1:R
D4:1:R
E4:0.5:R
F4:0.5:R
E4:1:R
C4:1:R
D4:1:R
E4:0.5:R
F4:0.5:R
E4:1:R
D4:1:R
C4:1:R
D4:1:R
G3:2:R
E4:1:R
E4:1:R
F4:1:R
G4:1:R
G4:1:R
F4:1:R
E4:1:R
D4:1:R
C4:1:R
C4:1:R
D4:1:R
E4:1:R
D4:1.5:R
C4:0.5:R
C4:2:R
@0 C3:4:L
@4 G2:4:L
@8 C3:4:L
@12 G2:4:L
@16 C3:4:L
@20 G2:4:L
@24 C3:4:L
@28 G2:4:L
@32 C3:4:L
@36 G2:4:L
@40 C3:4:L
@44 G2:4:L
@48 C3:4:L
@52 G2:4:L
@56 C3:4:L
@60 G2:4:L
`),
  buildSong("Menuet en Sol (J.-S. Bach)", "Intermédiaire", 120, `
D5:1:R
G4:1:R
A4:1:R
B4:1:R
C5:1:R
D5:1:R
G4:2:R
G4:2:R
E5:1:R
C5:1:R
D5:1:R
E5:1:R
F#5:1:R
G5:1:R
C5:2:R
C5:2:R
F#5:1:R
D5:1:R
E5:1:R
F#5:1:R
G5:1:R
A5:1:R
D5:2:R
D5:2:R
G4:1:R
A4:1:R
B4:1:R
C5:1:R
D5:1:R
G5:2:R
G5:2:R
`),
  buildSong("Greensleeves", "Intermédiaire", 100, `
A4:0.75:R
C5:0.25:R
D5:1:R
E5:1.5:R
F5:0.5:R
E5:0.5:R
D5:1:R
B4:0.75:R
G4:0.25:R
A4:0.5:R
B4:0.5:R
C5:1:R
A4:1:R
A4:1.5:R
G#4:0.5:R
A4:2:R
F#4:0.75:R
G#4:0.25:R
A4:1:R
B4:1.5:R
G#4:0.5:R
E4:2:R
`),
];
