"use strict";
/* Doigtés : pour chaque main, on cherche la suite de doigts la plus confortable
   (programmation dynamique sur l'écart entre les doigts, les passages du pouce
   et les touches noires). Un doigt indiqué dans la partition est respecté. */

// Écart en demi-tons confortable [min, max] puis limite, pour chaque paire de doigts
const SPAN = {
  12: [1, 5, 9], 13: [3, 7, 11], 14: [5, 9, 12], 15: [7, 12, 15],
  23: [1, 2, 4], 24: [3, 5, 7], 25: [5, 8, 10],
  34: [1, 2, 4], 35: [3, 5, 7], 45: [1, 2, 4],
};
const isBlackKey = (m) => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12);

function spanCost(lo, hi, d) {
  const [a, b, max] = SPAN[lo * 10 + hi];
  if (d < 0) return 30;
  return (d < a ? (a - d) * 1.2 : 0) + (d > b ? (d - b) * 1.5 : 0) + (d > max ? 15 : 0);
}

// Coût pour passer de (doigt f1, note p1) à (f2, p2), vu d'une main droite
function moveCost(f1, p1, f2, p2, black1, black2) {
  const d = p2 - p1;
  if (d === 0) return f1 === f2 ? 0 : 3;
  if (f1 === f2) return 6 + Math.abs(d) * 0.4;
  const natural = f2 > f1 ? spanCost(f1, f2, d) : spanCost(f2, f1, -d);
  let cross = 99;
  if (d > 0 && d <= 5 && f2 === 1 && f1 >= 2 && f1 <= 4) cross = 2.5 + (black2 ? 4 : 0) + (f1 === 2 ? 1 : 0);
  if (d < 0 && d >= -5 && f1 === 1 && f2 >= 2 && f2 <= 4) cross = 2.5 + (black1 ? 4 : 0) + (f2 === 2 ? 1 : 0);
  return Math.min(natural, cross);
}

function chordFingers(n) {
  const out = [];
  (function go(start, acc) {
    if (acc.length === n) { out.push(acc); return; }
    for (let f = start; f <= 5; f++) go(f + 1, [...acc, f]);
  })(1, []);
  return out;
}

function assignFingers(notes) {
  for (const hand of ["R", "L"]) {
    const groups = [];
    for (const n of notes) {
      if (n.hand !== hand) continue;
      const last = groups[groups.length - 1];
      if (last && Math.abs(last[0].t - n.t) < 0.02) last.push(n);
      else groups.push([n]);
    }
    if (!groups.length) continue;
    const sign = hand === "R" ? 1 : -1; // la main gauche est le miroir de la droite
    const pos = (n) => n.midi * sign;
    let prev = null;
    const back = [];
    for (let i = 0; i < groups.length; i++) {
      const g = groups[i].sort((a, b) => pos(a) - pos(b));
      const states = chordFingers(Math.min(g.length, 5)).map((f) => {
        let c = 0;
        g.slice(0, 5).forEach((n, k) => {
          if (isBlackKey(n.midi)) c += f[k] === 1 ? 2.5 : f[k] === 5 ? 1.5 : 0;
          if (f[k] === 4) c += 0.4;
          if (f[k] === 5 && g.length === 1) c += 0.3;
          if (n.finger && n.finger !== f[k]) c += 50;
          if (k) c += spanCost(f[k - 1], f[k], pos(n) - pos(g[k - 1])) * 1.5;
        });
        return { f, c, from: -1 };
      });
      if (prev) {
        const p = groups[i - 1];
        const rest = g[0].t - (p[0].t + p[0].dur) >= 0.9 ? 0.25 : 1;
        for (const s of states) {
          let best = Infinity;
          prev.forEach((q, qi) => {
            let m = moveCost(q.f[0], pos(p[0]), s.f[0], pos(g[0]), isBlackKey(p[0].midi), isBlackKey(g[0].midi));
            if (p.length > 1 || g.length > 1) m *= 0.3;
            if (q.c + m * rest < best) { best = q.c + m * rest; s.from = qi; }
          });
          s.c += best;
        }
      }
      back.push(states);
      prev = states;
    }
    let k = prev.reduce((b, s, i) => (s.c < prev[b].c ? i : b), 0);
    for (let i = groups.length - 1; i >= 0; i--) {
      const s = back[i][k];
      groups[i].forEach((n, j) => { n.finger = s.f[Math.min(j, s.f.length - 1)]; });
      k = s.from;
    }
  }
}
