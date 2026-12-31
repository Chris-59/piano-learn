"use strict";

/* Parcours de leçons guidé (inspiré de PianoL) : exercices progressifs,
   étoiles gagnées selon la précision en mode « Joue avec moi ». */

const LESSONS = [
  { id: "do-re-mi", title: "Do, Ré, Mi", desc: "Main droite, les trois premières notes", bpm: 80, text: `
C4:1:R
D4:1:R
E4:2:R
D4:1:R
C4:2:R
` },
  { id: "cinq-doigts", title: "Cinq doigts", desc: "La main s'étend jusqu'au Sol", bpm: 90, text: `
C4:1:R
D4:1:R
E4:1:R
F4:1:R
G4:1:R
F4:1:R
E4:1:R
D4:1:R
C4:2:R
` },
  { id: "octave", title: "L'octave", desc: "Huit notes sous les doigts", bpm: 90, text: `
C4:1:R
D4:1:R
E4:1:R
F4:1:R
G4:1:R
A4:1:R
B4:1:R
C5:2:R
B4:1:R
A4:1:R
G4:1:R
F4:1:R
E4:1:R
D4:1:R
C4:2:R
` },
  { id: "main-gauche", title: "Main gauche", desc: "La clé de Fa et les notes graves", bpm: 90, text: `
C3:1:L
D3:1:L
E3:1:L
F3:1:L
G3:2:L
F3:1:L
E3:1:L
D3:1:L
C3:2:L
` },
  { id: "deux-mains", title: "Deux mains", desc: "Les deux mains ensemble", bpm: 80, text: `
C4:2:R
@0 C3:2:L
E4:2:R
@2 G3:2:L
G4:2:R
@4 C3:2:L
C4:2:R
@6 C3:2:L
` },
  { id: "accords", title: "Accords", desc: "Plusieurs notes à la fois", bpm: 80, text: `
C4+E4+G4:2:R
G3+B3+D4:2:R
F3+A3+C4:2:R
C4+E4+G4:2:R
` },
  { id: "touches-noires", title: "Touches noires", desc: "Dièses et demi-tons", bpm: 90, text: `
C#4:1:R
D#4:1:R
F#4:1:R
G#4:1:R
A#4:1:R
G#4:1:R
F#4:1:R
D#4:1:R
C#4:1:R
C4:2:R
` },
  { id: "clair-de-lune", title: "Au clair de la lune", desc: "Un vrai morceau, main droite", bpm: 90, text: `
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
` },
  { id: "menuet", title: "Menuet en Sol (extrait)", desc: "Un classique de Bach", bpm: 110, text: `
D5:1:R
G4:1:R
A4:1:R
B4:1:R
C5:1:R
D5:1:R
G4:2:R
E5:1:R
C5:1:R
D5:1:R
E5:1:R
F#5:1:R
G5:2:R
` },
  { id: "defi", title: "Le défi — Twinkle Twinkle", desc: "Le morceau complet, à plein tempo", bpm: 110, text: `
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
` },
];

function loadStars() {
  try { return JSON.parse(localStorage.getItem("pianoLearnStars") || "{}"); }
  catch { return {}; }
}

function saveStars(id, stars) {
  const all = loadStars();
  if (!all[id] || stars > all[id]) {
    all[id] = stars;
    localStorage.setItem("pianoLearnStars", JSON.stringify(all));
  }
}

function starsLabel(n) {
  return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n);
}
