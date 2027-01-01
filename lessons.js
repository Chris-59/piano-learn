"use strict";
/* Parcours : cinq chapitres de quatre leçons. Les identifiants d'origine sont
   conservés pour que les étoiles déjà gagnées restent acquises. */

const CHAPTERS = [
  { title: "Premiers pas", goal: "La main droite, autour du Do central", lessons: [
    { id: "do-re-mi", title: "Do, Ré, Mi", bpm: 76, tip: "Pose le pouce sur le Do central, la touche blanche juste à gauche du groupe de deux touches noires.",
      r: "C4 D4 E4/2 | D4 D4 C4/2 | C4 D4 E4 D4 | C4/4" },
    { id: "cinq-doigts", title: "Cinq doigts", bpm: 84, tip: "Un doigt par touche : la main ne bouge pas, seuls les doigts travaillent.",
      r: "C4 D4 E4 F4 | G4/2 G4/2 | G4 F4 E4 D4 | C4/4" },
    { id: "petits-sauts", title: "Petits sauts", bpm: 84, tip: "Garde les doigts au contact des touches pour viser sans regarder.",
      r: "C4 E4 D4 F4 | E4 G4 G4/2 | G4 E4 F4 D4 | E4 C4 C4/2" },
    { id: "clair-de-lune", title: "Au clair de la lune", bpm: 88, tip: "Ton premier vrai morceau. Chante-le d’abord : tes doigts suivront.",
      r: "C4 C4 C4 D4 | E4/2 D4/2 | C4 E4 D4 D4 | C4/4 | C4 C4 C4 D4 | E4/2 D4/2 | C4 E4 D4 D4 | C4/4" } ] },
  { title: "La main gauche", goal: "La clé de Fa et les notes graves", lessons: [
    { id: "main-gauche", title: "Cinq doigts à gauche", bpm: 80, tip: "À gauche, c’est l’auriculaire qui joue le Do. Le pouce arrive sur le Sol.",
      l: "C3 D3 E3 F3 | G3/2 G3/2 | G3 F3 E3 D3 | C3/4" },
    { id: "gauche-sauts", title: "Sauts à gauche", bpm: 80, tip: "Détends le poignet entre deux notes éloignées.",
      l: "C3 E3 G3 E3 | C3 E3 G3/2 | G3 E3 D3 F3 | E3 D3 C3/2" },
    { id: "gauche-basses", title: "Les basses", bpm: 84, tip: "Ces trois notes suffisent pour accompagner des centaines de chansons.",
      l: "C3/2 G3/2 | C3/2 G3/2 | F3/2 C3/2 | G3/2 C3/2" },
    { id: "gauche-melodie", title: "La gauche chante", bpm: 88, tip: "Fais sonner la mélodie comme si la main droite jouait.",
      l: "E3 E3 F3 G3 | G3 F3 E3 D3 | C3 C3 D3 E3 | D3 C3 C3/2" } ] },
  { title: "Les deux mains", goal: "D’abord l’une après l’autre, puis ensemble", lessons: [
    { id: "deux-mains", title: "Chacune son tour", bpm: 80, tip: "Prépare la main qui attend : elle est déjà posée quand vient son tour.",
      r: "C4 D4 E4 r | r/4 | E4 D4 C4 r | r/4", l: "r/4 | C3 D3 E3 r | r/4 | E3 D3 C3 r" },
    { id: "bourdon", title: "Une basse qui tient", bpm: 76, tip: "Garde la touche de gauche enfoncée pendant que la droite avance.",
      r: "C4 D4 E4 F4 | G4 F4 E4 D4 | E4 F4 G4 E4 | D4/2 C4/2", l: "C3/4 | G3/4 | C3/4 | G3/2 C3/2" },
    { id: "miroir", title: "En miroir", bpm: 72, tip: "Les deux mains utilisent les mêmes doigts en même temps, en sens opposé.",
      r: "C4 D4 E4 F4 | G4 F4 E4 D4 | C4 E4 D4 F4 | E4/2 C4/2", l: "G3 F3 E3 D3 | C3 D3 E3 F3 | G3 E3 F3 D3 | E3/2 G3/2" },
    { id: "ode-extrait", title: "Ode à la joie", bpm: 88, tip: "Travaille d’abord chaque main seule, puis réunis-les lentement.",
      r: "E4 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4/1.5 C4/0.5 C4/2", l: "C3/4 | G3/4 | C3/4 | G3/2 C3/2" } ] },
  { title: "Gammes et touches noires", goal: "Passer le pouce, jouer les dièses", lessons: [
    { id: "octave", title: "La gamme de Do", bpm: 84, tip: "Après le Mi, le pouce passe sous la main pour attraper le Fa.",
      r: "C4:1 D4:2 E4:3 F4:1 | G4:2 A4:3 B4:4 C5:5 | C5:5 B4:4 A4:3 G4:2 | F4:1 E4:3 D4:2 C4:1" },
    { id: "touches-noires", title: "Touches noires", bpm: 80, tip: "Ces cinq notes sonnent toujours bien ensemble. Avance un peu la main vers le fond des touches.",
      r: "F#4 G#4 A#4 G#4 | F#4/2 F#4/2 | A#4 C#5 D#5 C#5 | A#4 G#4 F#4/2" },
    { id: "gamme-sol", title: "La gamme de Sol", bpm: 84, key: 1, tip: "Même passage du pouce que pour Do, avec un Fa dièse juste avant l’arrivée.",
      r: "G4:1 A4:2 B4:3 C5:1 | D5:2 E5:3 F#5:4 G5:5 | G5:5 F#5:4 E5:3 D5:2 | C5:1 B4:3 A4:2 G4:1" },
    { id: "menuet", title: "Menuet en Sol", bpm: 100, key: 1, sig: [3, 4], tip: "Les croches doivent rester régulières : compte « un et deux et trois et ».",
      r: "D5 G4/0.5 A4/0.5 B4/0.5 C5/0.5 | D5 G4 G4 | E5 C5/0.5 D5/0.5 E5/0.5 F#5/0.5 | G5 G4 G4" } ] },
  { title: "Accords et accompagnement", goal: "Jouer plusieurs notes, soutenir une mélodie", lessons: [
    { id: "accords", title: "Trois accords", bpm: 72, tip: "Laisse tomber le poids du bras : les trois notes doivent sonner exactement ensemble.",
      r: "C4+E4+G4/2 C4+E4+G4/2 | C4+F4+A4/2 C4+F4+A4/2 | B3+D4+G4/2 B3+D4+G4/2 | C4+E4+G4/4" },
    { id: "arpeges", title: "Accords brisés", bpm: 84, tip: "Les mêmes accords, une note à la fois. Relie-les bien.",
      r: "C4 E4 G4 E4 | C4 F4 A4 F4 | B3 D4 G4 D4 | C4 E4 C4/2" },
    { id: "alberti", title: "La basse de Mozart", bpm: 72, tip: "Ordre des notes : grave, aigu, milieu, aigu. Joue la main gauche plus doucement.",
      r: "E4/2 G4/2 | F4/2 D4/2 | E4/2 C4/2 | D4/2 C4/2", l: "C3/0.5 G3/0.5 E3/0.5 G3/0.5 C3/0.5 G3/0.5 E3/0.5 G3/0.5 | D3/0.5 G3/0.5 F3/0.5 G3/0.5 D3/0.5 G3/0.5 F3/0.5 G3/0.5 | C3/0.5 G3/0.5 E3/0.5 G3/0.5 C3/0.5 G3/0.5 E3/0.5 G3/0.5 | D3/0.5 G3/0.5 F3/0.5 G3/0.5 C3/2" },
    { id: "defi", title: "Le récital", bpm: 100, tip: "Un morceau complet à deux mains. Commence à 60 % du tempo.",
      r: [STAR_A, STAR_B, STAR_B, STAR_A].join(" | "), l: [STAR_AL, STAR_BL, STAR_BL, STAR_AL].join(" | ") } ] },
];

const LESSONS = [];
CHAPTERS.forEach((ch, ci) => ch.lessons.forEach((l) => {
  // "C4:1" = doigt imposé
  const read = (txt, hand) => {
    const fingers = [];
    const clean = (txt || "").replace(/([A-G][#b]?\d):(\d)/g, (_, n, f) => { fingers.push(+f); return n; });
    const notes = parseSeq(clean, hand);
    if (fingers.length === notes.length) notes.forEach((n, i) => { n.finger = fingers[i]; });
    return notes;
  };
  LESSONS.push(finishSong({ id: l.id, title: l.title, by: ch.title, level: "Leçon", lesson: true, chapter: ci, tip: l.tip, bpm: l.bpm, sig: l.sig, key: l.key || 0 }, [...read(l.r, "R"), ...read(l.l, "L")]));
}));
