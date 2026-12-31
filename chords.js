"use strict";

/* Détection d'accords : à partir des notes jouées, trouve le nom d'accord
   le plus probable (C, Am7, Gsus4…), comme le « Chord Prompter » d'Orfeo. */

const CHORD_TEMPLATES = [
  ["5", [0, 7]],
  ["", [0, 4, 7]],
  ["m", [0, 3, 7]],
  ["dim", [0, 3, 6]],
  ["aug", [0, 4, 8]],
  ["sus2", [0, 2, 7]],
  ["sus4", [0, 5, 7]],
  ["6", [0, 4, 7, 9]],
  ["m6", [0, 3, 7, 9]],
  ["7", [0, 4, 7, 10]],
  ["maj7", [0, 4, 7, 11]],
  ["m7", [0, 3, 7, 10]],
  ["m7b5", [0, 3, 6, 10]],
  ["dim7", [0, 3, 6, 9]],
  ["add9", [0, 2, 4, 7]],
  ["m(add9)", [0, 2, 3, 7]],
  ["9", [0, 2, 4, 7, 10]],
  ["maj9", [0, 2, 4, 7, 11]],
  ["m9", [0, 2, 3, 7, 10]],
];

function detectChord(midis) {
  const pcs = [...new Set(midis.map((m) => ((m % 12) + 12) % 12))];
  if (!pcs.length) return "";
  let best = null;
  for (const root of pcs) {
    const rel = new Set(pcs.map((p) => (p - root + 12) % 12));
    for (const [suffix, intervals] of CHORD_TEMPLATES) {
      const exact = intervals.every((i) => rel.has(i)) && [...rel].every((r) => intervals.includes(r));
      if (exact) {
        if (!best || intervals.length > best.intervals) {
          best = { name: SHARP_NAMES[root] + suffix, intervals: intervals.length };
        }
      }
    }
  }
  return best ? best.name : "";
}
