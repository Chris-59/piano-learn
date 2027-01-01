"use strict";
/* Gravure de la partition sur un canvas : portées, clés, armure, ligatures, liaisons,
   silences. Police musicale Bravura (Steinberg, SIL OFL). */

const G = { clefG: "\uE050", clefF: "\uE062", whole: "\uE0A2", half: "\uE0A3", black: "\uE0A4", flat: "\uE260", natural: "\uE261", sharp: "\uE262",
  flag8u: "\uE240", flag8d: "\uE241", flag16u: "\uE242", flag16d: "\uE243", r1: "\uE4E3", r2: "\uE4E4", r4: "\uE4E5", r8: "\uE4E6", r16: "\uE4E7" };
const DURS = [4, 3, 2, 1.5, 1, 0.75, 0.5, 0.25];
const SHARP_ORDER = [3, 0, 4, 1, 5, 2, 6]; // fa do sol ré la mi si
const FIFTH_STEP = [3, 0, 4, 1, 5, 2, 6]; // fa do sol ré la mi si

// Orthographe d'une note selon l'armure : la plus proche sur le cycle des quintes
function spell(midi, key = 0) {
  let f = (((midi * 7) % 12) + 12) % 12; // do = 0, sol = 1, ré = 2…
  while (f > key + 8) f -= 12;
  while (f < key - 3) f += 12;
  let alter = Math.floor((f + 1) / 7);
  if (Math.abs(alter) > 1) { f -= 12 * Math.sign(alter); alter = Math.floor((f + 1) / 7); }
  const nat = midi - alter;
  return { dia: (Math.floor(nat / 12) - 1) * 7 + FIFTH_STEP[(((f + 1) % 7) + 7) % 7], alter };
}

// Découpe une durée en valeurs écrites
function splitDur(d) {
  const out = [];
  while (d > 0.12) {
    const v = DURS.find((x) => x <= d + 0.04) || 0.25;
    out.push(v); d -= v;
  }
  return out.length ? out : [0.25];
}

// Prépare les événements à dessiner : accords, liaisons, silences, ligatures
function engrave(song) {
  const flats = song.key < 0, out = { staves: [], song };
  const hands = song.hands.length === 2 ? ["R", "L"] : [song.hands];
  for (const hand of hands) {
    const all = song.notes.filter((n) => n.hand === hand);
    const groups = [];
    for (const n of all) {
      const q = Math.round(n.t * 8) / 8, g = groups[groups.length - 1];
      if (g && Math.abs(g.t - q) < 0.06) { g.notes.push(n); g.dur = Math.max(g.dur, n.dur); } else groups.push({ t: q, dur: n.dur, notes: [n] });
    }
    const ev = [];
    const addRests = (a, b) => {
      while (a < b - 0.12) {
        const bar = Math.floor(a / song.bar + 1e-6) * song.bar, end = Math.min(b, bar + song.bar);
        if (a - bar < 0.01 && end - bar > song.bar - 0.01) ev.push({ t: a, dur: song.bar, rest: true, full: true });
        else { let x = a; for (const v of splitDur(end - a)) { ev.push({ t: x, dur: v, rest: true }); x += v; } }
        a = end;
      }
    };
    let cur = 0;
    groups.forEach((g, i) => {
      if (g.t > cur + 0.12) addRests(cur, g.t);
      let end = g.t + Math.max(0.25, Math.round(g.dur * 8) / 8);
      if (i + 1 < groups.length) { // une voix par main ; les petits écarts deviennent du legato
        const nx = groups[i + 1].t;
        if (end > nx || nx - end < 0.2) end = nx;
      }
      let x = g.t, prev = null;
      while (x < end - 0.06) {
        const barEnd = (Math.floor(x / song.bar + 1e-6) + 1) * song.bar;
        for (const v of splitDur(Math.min(end, barEnd) - x)) {
          const e = { t: x, dur: v, notes: g.notes, tie: !!prev };
          if (prev) prev.tieTo = e;
          ev.push(e); prev = e; x += v;
        }
      }
      cur = Math.max(end, g.t);
    });
    const total = Math.ceil(song.duration / song.bar - 0.02) * song.bar;
    addRests(cur, total);
    // Hauteurs et altérations
    const keyAlt = Array(7).fill(0);
    for (let k = 0; k < Math.abs(song.key); k++) keyAlt[flats ? SHARP_ORDER[6 - k] : SHARP_ORDER[k]] = flats ? -1 : 1;
    const base = hand === "L" ? 18 : 30; // ligne du bas : sol2 ou mi4
    let bar = -1, state = {};
    for (const e of ev) {
      const b = Math.floor(e.t / song.bar + 1e-6);
      if (b !== bar) { bar = b; state = {}; }
      if (e.rest) continue;
      e.heads = e.notes.map((n) => {
        const p = n.dia !== undefined && !song.tr ? { dia: n.dia, alter: n.alter } : spell(n.midi, song.key);
        const cur2 = state[p.dia] !== undefined ? state[p.dia] : keyAlt[p.dia % 7];
        const acc = !e.tie && cur2 !== p.alter ? (p.alter === 1 ? G.sharp : p.alter === -1 ? G.flat : G.natural) : null;
        state[p.dia] = p.alter;
        return { n, pos: p.dia - base, acc };
      }).sort((a, b2) => a.pos - b2.pos);
      const lo = e.heads[0].pos, hi = e.heads[e.heads.length - 1].pos;
      e.up = Math.abs(lo - 4) >= Math.abs(hi - 4) ? lo < 4 : hi < 4;
      if (lo === hi) e.up = lo < 4;
    }
    // Ligatures
    let grp = [];
    const flush = () => {
      if (grp.length > 1) {
        const m = grp.reduce((s, e) => s + (e.heads[0].pos + e.heads[e.heads.length - 1].pos) / 2 - 4, 0);
        const beam = { ev: grp, up: m < 0 };
        grp.forEach((e) => { e.beam = beam; e.up = beam.up; });
      }
      grp = [];
    };
    for (const e of ev) {
      if (e.rest || e.dur >= 1) { flush(); continue; }
      if (grp.length && (Math.floor(grp[0].t / song.group + 1e-6) !== Math.floor(e.t / song.group + 1e-6))) flush();
      grp.push(e);
    }
    flush();
    const ps = ev.filter((e) => e.heads).flatMap((e) => e.heads.map((h) => h.pos));
    out.staves.push({ hand, ev, hi: Math.max(8, ...ps), lo: Math.min(0, ...ps) });
  }
  let min = 1;
  out.staves.forEach((s) => s.ev.forEach((e) => { if (!e.rest) min = Math.min(min, e.dur); }));
  out.minDur = min;
  return out;
}

function staffText(c, ch, x, y, sp, align = "left") {
  c.font = 4 * sp + "px Bravura";
  c.textAlign = align; c.textBaseline = "alphabetic";
  c.fillText(ch, x, y);
}

// color(note) -> couleur de la tête ; null = note masquée
function drawStaff(c, w, h, eng, pos, opt) {
  const song = eng.song, st = eng.staves;
  if (!opt.measure) c.clearRect(0, 0, w, h);
  // Hauteur nécessaire, en interlignes
  const top = Math.max(2, (st[0].hi - 8) / 2 + 1.6), bot = Math.max(1.8, -st[st.length - 1].lo / 2 + 1.4);
  const gap = st.length > 1 ? Math.max(3.4, -st[0].lo / 2 + (st[1].hi - 8) / 2 + 2.4) : 0;
  const rows = top + bot + 4 * st.length + gap;
  const pr = opt.print; // un système de la page imprimée : { sp, ppb, t0, t1, endX }
  if (opt.measure) return rows;
  const sp = pr ? pr.sp : Math.min(h / rows, opt.maxSp || 12);
  const y0 = (h - rows * sp) / 2 + top * sp;
  st.forEach((s, i) => { s.bottom = y0 + (4 + i * (4 + gap)) * sp; });
  const pad = pr ? 2 : 14, nk = Math.abs(song.key);
  const left = pad + sp * (5.9 + nk * 0.95 + (nk ? 0.6 : 0) - (pr && opt.noSig ? 2 : 0));
  const play = pr ? left + sp * 1.5 : left + Math.min(w * 0.16, 150);
  if (opt.measureLeft) return play;
  const ppb = pr ? pr.ppb : Math.max(sp * 5.2, (sp * 2.9) / eng.minDur) * (opt.zoom || 1);
  const X = (t) => play + (t - pos) * ppb;
  const t0 = pr ? pr.t0 - 0.01 : pos - (play - left) / ppb - 1, t1 = pr ? pr.t1 - 0.01 : pos + (w - play) / ppb + 1;
  const xEnd = pr ? pr.endX : w - pad;

  c.lineWidth = Math.max(1, sp * 0.11);
  c.strokeStyle = opt.line;
  const yTop = st[0].bottom - 4 * sp, yBot = st[st.length - 1].bottom;
  for (const s of st) for (let i = 0; i < 5; i++) {
    c.beginPath(); c.moveTo(pad, s.bottom - i * sp); c.lineTo(xEnd, s.bottom - i * sp); c.stroke();
  }
  c.save();
  c.beginPath(); c.rect(left - 2, 0, xEnd - left + 2 + (pr ? 2 : 0), h); c.clip();
  // Barres de mesure
  const nBars = Math.ceil(song.duration / song.bar - 0.02);
  for (let b = Math.max(1, Math.floor(t0 / song.bar)); b <= nBars && b * song.bar < t1 + (pr ? 0.1 : 0); b++) {
    if (pr && b * song.bar < pr.t0 + 0.01) continue;
    const last = pr && b * song.bar > pr.t1 - 0.01, x = last ? xEnd - (b === nBars ? sp * 0.85 : 0) : X(b * song.bar) - sp * 1.1;
    c.beginPath(); c.moveTo(x, yTop); c.lineTo(x, yBot); c.stroke();
    if (b === nBars) { c.fillStyle = opt.line; c.fillRect(x + sp * 0.4, yTop, sp * 0.45, yBot - yTop); }
  }
  if (opt.loop) {
    c.fillStyle = opt.loopFill;
    c.fillRect(X(opt.loop[0]) - sp * 1.1, yTop - sp, (opt.loop[1] - opt.loop[0]) * ppb, yBot - yTop + 2 * sp);
  }
  // Tête de lecture
  c.fillStyle = pr ? "transparent" : opt.cursor;
  c.beginPath(); c.roundRect(play - sp * 0.95, yTop - sp * 1.2, sp * 1.9, yBot - yTop + sp * 2.4, sp * 0.95); c.fill();

  const stemW = Math.max(1, sp * 0.13), headW = sp * 1.18;
  for (const s of st) {
    const Y = (p) => s.bottom - (p * sp) / 2;
    const beams = new Set();
    for (const e of s.ev) {
      if (e.t < (pr ? t0 : t0 - 4) || e.t > t1) continue;
      const x = X(e.t);
      if (e.rest) {
        if (opt.hideRests) continue;
        c.fillStyle = opt.soft;
        const ch = e.full || e.dur >= 4 ? G.r1 : e.dur >= 2 ? G.r2 : e.dur >= 1 ? G.r4 : e.dur >= 0.5 ? G.r8 : G.r16;
        staffText(c, ch, e.full ? x + (song.bar * ppb) / 2 - sp * 1.2 : x, Y(ch === G.r1 ? 6 : 4), sp, "center");
        if ([3, 1.5, 0.75].includes(e.dur) && !e.full) dot(x + sp * 0.9, Y(5));
        continue;
      }
      const cols = e.heads.map((k) => opt.color(k.n));
      const stemCol = cols.find((k) => k) || null;
      if (!stemCol) continue;
      const ch = e.dur >= 4 ? G.whole : e.dur >= 2 ? G.half : G.black;
      let prevPos = -99, prevShift = false;
      e.heads.forEach((k, i) => {
        if (!cols[i]) return;
        // lignes supplémentaires
        c.strokeStyle = opt.line; c.lineWidth = Math.max(1, sp * 0.13);
        for (let p = 10; p <= k.pos; p += 2) ledger(x, Y(p));
        for (let p = -2; p >= k.pos; p -= 2) ledger(x, Y(p));
        const shift = k.pos - prevPos === 1 && !prevShift; // seconde : tête décalée
        prevPos = k.pos; prevShift = shift;
        const hx = x + (shift ? headW * 0.95 : 0);
        c.fillStyle = cols[i];
        staffText(c, ch, hx, Y(k.pos), sp, "center");
        if (k.acc) staffText(c, k.acc, x - headW * 0.62 - sp * (0.25 + (i % 2) * 0.9), Y(k.pos), sp, "right");
        if ([3, 1.5, 0.75].includes(e.dur)) dot(hx + sp, Y(k.pos + (k.pos % 2 === 0 ? 1 : 0)));
        if (e.tieTo) {
          const x2 = X(e.tieTo.t), dir = e.up ? 1 : -1, yy = Y(k.pos) + dir * sp * 0.7;
          c.strokeStyle = cols[i]; c.lineWidth = sp * 0.16;
          c.beginPath(); c.moveTo(x + sp * 0.5, yy); c.quadraticCurveTo((x + x2) / 2, yy + dir * sp * 0.9, x2 - sp * 0.5, yy); c.stroke();
        }
      });
      if (opt.names && !e.tie) {
        c.fillStyle = opt.soft; c.textAlign = "center"; c.textBaseline = "alphabetic";
        c.font = "600 " + Math.max(10, sp * 1.05) + "px Figtree, sans-serif";
        const hd = e.heads[0];
        if (e.up) c.fillText(opt.nameOf(hd.n.midi), x, Math.max(Y(hd.pos) + sp * 1.9, Y(0) + sp * 1.4));
      }
      if (opt.fing && !e.tie) { // doigtés : au-dessus à droite, au-dessous à gauche
        c.fillStyle = opt.ink; c.textAlign = "center"; c.textBaseline = "middle";
        c.font = "600 " + sp * 1.15 + "px Figtree, sans-serif";
        const up = s.hand === "R", stem = e.dur < 4 && e.up === up ? 3.9 : 1.5;
        const g = e.beam && e.up === up ? e.beam.ev : [e], ps = g.flatMap((q) => q.heads.map((k) => k.pos)); // au-delà de la ligature
        const edge = up ? Math.min(Y(Math.max(...ps)) - stem * sp, Y(8) - sp * 0.9) : Math.max(Y(Math.min(...ps)) + stem * sp, Y(0) + sp * 1.1);
        const fs = e.heads.map((k) => k.n.finger).filter(Boolean);
        (up ? fs.reverse() : fs).slice(0, 5).reverse().forEach((f, i, a) => c.fillText(up ? f : a[i], x, edge + (up ? -i : i) * sp * 1.15));
      }
      if (e.dur >= 4) continue;
      const lo = Y(e.heads[0].pos), hi = Y(e.heads[e.heads.length - 1].pos);
      const sx = e.up ? x + headW / 2 - stemW / 2 : x - headW / 2 + stemW / 2;
      c.strokeStyle = stemCol; c.lineWidth = stemW;
      if (e.beam) { beams.add(e.beam); e._x = sx; e._from = e.up ? lo : hi; e._tip = e.up ? hi : lo; e._col = stemCol; continue; }
      const end = e.up ? Math.min(hi - 3.4 * sp, Y(4)) : Math.max(lo + 3.4 * sp, Y(4));
      line(sx, e.up ? lo : hi, sx, end);
      if (e.dur < 1) {
        c.fillStyle = stemCol;
        const f16 = e.dur < 0.5;
        staffText(c, e.up ? (f16 ? G.flag16u : G.flag8u) : (f16 ? G.flag16d : G.flag8d), sx - stemW / 2, end, sp);
      }
    }
    for (const b of beams) {
      const ev = b.ev, dir = b.up ? -1 : 1;
      const A = ev[0], Z = ev[ev.length - 1];
      const ax = X(A.t) + (A._x === undefined ? 0 : 0), dx = (b.up ? headW / 2 : -headW / 2);
      const tip = (e) => { const p = b.up ? e.heads[e.heads.length - 1].pos : e.heads[0].pos; return Y(p); };
      let ya = tip(A), yz = tip(Z);
      const slope = Math.max(-sp, Math.min(sp, (yz - ya) * 0.5));
      const xa = ax + dx, xz = X(Z.t) + dx;
      const at = (x) => (slope * (x - xa)) / (xz - xa || 1);
      let off = b.up ? Infinity : -Infinity; // hauteur de la ligature à gauche
      for (const e of ev) {
        const need = tip(e) + dir * 2.9 * sp - at(X(e.t) + dx);
        off = b.up ? Math.min(off, need) : Math.max(off, need);
      }
      const cols = ev.map((e) => opt.color(e.heads[0].n));
      if (cols.some((k) => !k)) { // dictée : notes encore cachées, on ne montre que les hampes connues
        ev.forEach((e, i) => { if (cols[i]) { c.strokeStyle = cols[i]; const x = X(e.t) + dx; line(x, Y(b.up ? e.heads[0].pos : e.heads[e.heads.length - 1].pos), x, off + at(x)); } });
        continue;
      }
      ev.forEach((e, i) => {
        const x = X(e.t) + dx;
        c.strokeStyle = cols[i]; c.lineWidth = stemW;
        line(x, Y(b.up ? e.heads[0].pos : e.heads[e.heads.length - 1].pos), x, off + at(x));
      });
      const bar = (x1, x2, lvl) => {
        const d = -dir * lvl * sp * 0.75, th = -dir * sp * 0.5;
        c.fillStyle = opt.ink;
        c.beginPath();
        c.moveTo(x1 - stemW / 2, off + at(x1) + d); c.lineTo(x2 + stemW / 2, off + at(x2) + d);
        c.lineTo(x2 + stemW / 2, off + at(x2) + d + th); c.lineTo(x1 - stemW / 2, off + at(x1) + d + th);
        c.fill();
      };
      bar(xa, xz, 0);
      ev.forEach((e, i) => {
        if (e.dur >= 0.5) return;
        const x = X(e.t) + dx, nx = ev[i + 1], pv = ev[i - 1];
        if (nx && nx.dur < 0.5) bar(x, X(nx.t) + dx, 1);
        else if (!(pv && pv.dur < 0.5)) { const k = sp * 1.1; if (pv) bar(x - k, x, 1); else bar(x, x + k, 1); }
      });
    }
  }
  // Les notes jouées s'effacent avant d'atteindre la clé
  if (!opt.noSig && !pr) {
  const fade = c.createLinearGradient(left - 2, 0, left + sp * 2.6, 0);
  fade.addColorStop(0, opt.paper); fade.addColorStop(1, opt.paper + "00");
  c.fillStyle = fade; c.fillRect(left - 2, 0, sp * 2.6 + 2, h);
  const ln = c.createLinearGradient(left - 2, 0, left + sp * 2.6, 0);
  ln.addColorStop(0, opt.line); ln.addColorStop(1, opt.line + "00");
  c.strokeStyle = ln; c.lineWidth = Math.max(1, sp * 0.11);
  for (const s of st) for (let i = 0; i < 5; i++) line(left - 2, s.bottom - i * sp, left + sp * 2.6, s.bottom - i * sp);
  }
  c.restore();
  // Partie fixe : clés, armure, mesure
  c.strokeStyle = opt.line; c.fillStyle = opt.line; c.lineWidth = Math.max(1, sp * 0.14);
  line(pad, yTop, pad, yBot);
  c.fillStyle = opt.ink;
  for (const s of st) {
    const bass = s.hand === "L";
    staffText(c, bass ? G.clefF : G.clefG, pad + sp * 0.6, s.bottom - (bass ? 3 : 1) * sp, sp);
    for (let k = 0; k < nk; k++) {
      const p = (song.key > 0 ? [8, 5, 9, 6, 3, 7, 4] : [4, 7, 3, 6, 2, 5, 1])[k] - (bass ? 2 : 0);
      staffText(c, song.key > 0 ? G.sharp : G.flat, pad + sp * (3.7 + k * 0.95), s.bottom - (p * sp) / 2, sp);
    }
    if (!opt.noSig) {
      const tx = pad + sp * (4.6 + nk * 0.95 + (nk ? 0.6 : 0)), num = (v) => String(v).split("").map((d) => String.fromCharCode(0xe080 + +d)).join("");
      staffText(c, num(song.sig[0]), tx, s.bottom - 3 * sp, sp, "center");
      staffText(c, num(song.sig[1]), tx, s.bottom - sp, sp, "center");
    }
  }
  function dot(x, y) { c.beginPath(); c.arc(x, y, sp * 0.2, 0, 7); c.fill(); }
  function ledger(x, y) { line(x - headW * 0.85, y, x + headW * 0.85, y); }
  function line(a, b, d, e) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
}
