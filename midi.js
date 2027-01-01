"use strict";

/* Parseur MIDI minimal (SMF format 0/1) : transforme un fichier .mid
   en liste de notes {t, midi, dur, hand} exprimées en temps (beats). */

function parseMidiFile(arrayBuffer) {
  const dv = new DataView(arrayBuffer);
  const tag = String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3));
  if (tag !== "MThd") throw new Error("Ce n'est pas un fichier MIDI valide.");
  const headerLen = dv.getUint32(4);
  const nTracks = dv.getUint16(10);
  const division = dv.getUint16(12);
  if (division & 0x8000) throw new Error("Format de division non supporté (SMPTE).");
  let pos = 8 + headerLen;

  const allEvents = [];
  for (let t = 0; t < nTracks && pos + 8 <= arrayBuffer.byteLength; t++) {
    const tlen = dv.getUint32(pos + 4);
    const data = new DataView(arrayBuffer, pos + 8, tlen);
    pos += 8 + tlen;

    let tick = 0;
    let p = 0;
    let running = 0;
    const len = data.byteLength;
    const readVar = () => {
      let v = 0, b;
      do { b = data.getUint8(p++); v = (v << 7) | (b & 0x7f); } while (b & 0x80);
      return v;
    };
    while (p < len) {
      tick += readVar();
      let status = data.getUint8(p);
      if (status < 0x80) status = running;
      else { p++; if (status < 0xf0) running = status; }
      if (status === 0xff) {
        const meta = data.getUint8(p++);
        const mlen = readVar();
        if (meta === 0x51 && mlen === 3) {
          const us = (data.getUint8(p) << 16) | (data.getUint8(p + 1) << 8) | data.getUint8(p + 2);
          allEvents.push({ tick, tempo: 60000000 / us });
        }
        if (meta === 0x59 && mlen === 2) allEvents.push({ tick, key: data.getInt8(p) });
        if (meta === 0x58 && mlen >= 2) allEvents.push({ tick, sig: [data.getUint8(p), 1 << data.getUint8(p + 1)] });
        p += mlen;
        if (meta === 0x2f) break;
      } else if (status === 0xf0 || status === 0xf7) {
        p += readVar();
      } else {
        const type = status & 0xf0;
        const ch = status & 0x0f;
        if (type === 0x90 || type === 0x80) {
          const note = data.getUint8(p);
          const vel = data.getUint8(p + 1);
          p += 2;
          allEvents.push({ tick, type, note, vel, ch, track: t });
        } else {
          p += type === 0xc0 || type === 0xd0 ? 1 : 2;
        }
      }
    }
  }

  // Appairage note-on / note-off (la percussion, canal 10, est ignorée)
  const open = new Map();
  const rawNotes = [];
  allEvents.sort((a, b) => a.tick - b.tick || (a.type === 0x80 ? 0 : 1) - (b.type === 0x80 ? 0 : 1));
  for (const e of allEvents) {
    if (!e.type || e.ch === 9) continue;
    const key = e.track * 4096 + e.ch * 128 + e.note;
    if (e.type === 0x90 && e.vel > 0) {
      if (!open.has(key)) open.set(key, []);
      open.get(key).push(e.tick);
    } else if (open.has(key) && open.get(key).length) {
      const start = open.get(key).shift();
      rawNotes.push({ start, dur: Math.max(e.tick - start, 1), midi: e.note, voice: e.track * 16 + e.ch });
    }
  }

  const tempo = allEvents.find((e) => e.tempo);
  const meter = allEvents.find((e) => e.sig);

  // Deux pistes = deux mains ; sinon on partage autour du Do central
  const voices = new Map();
  for (const n of rawNotes) {
    const v = voices.get(n.voice) || { sum: 0, n: 0 };
    v.sum += n.midi; v.n++; voices.set(n.voice, v);
  }
  let right = null;
  if (voices.size === 2) {
    const [a, b] = [...voices].map(([id, v]) => [id, v.sum / v.n]);
    if (Math.abs(a[1] - b[1]) > 3) right = a[1] > b[1] ? a[0] : b[0];
  }
  const notes = rawNotes.filter((n) => n.midi >= 21 && n.midi <= 108).map((n) => ({
    t: n.start / division, midi: n.midi, dur: n.dur / division,
    hand: (right === null ? n.midi >= 60 : n.voice === right) ? "R" : "L",
  }));
  notes.sort((a, b) => a.t - b.t || a.midi - b.midi);
  // On retire le silence du début, sans casser les mesures
  const sig = meter ? meter.sig : [4, 4], bar = (sig[0] * 4) / sig[1];
  const skip = notes.length ? Math.floor(notes[0].t / bar) * bar : 0;
  notes.forEach((n) => { n.t -= skip; });
  const armure = allEvents.find((e) => e.key); // 0 est souvent mis par défaut : on vérifie alors à l'oreille
  return { bpm: tempo ? Math.round(tempo.tempo) : 120, sig, key: armure ? Math.max(-6, Math.min(6, armure.key)) : guessKey(notes), notes };
}

// Notes -> texte de partition. Les temps absolus conservent les accords et les deux mains.
function notesToText(notes) {
  return notes.map((n) => "@" + +n.t.toFixed(3) + " " + midiToName(n.midi) + ":" + +Math.max(n.dur, 0.1).toFixed(3) + ":" + n.hand).join("\n");
}

// Écrit un fichier .mid : une piste par main
function writeMidi(song) {
  const D = 480, str = (s) => [...new TextEncoder().encode(s)], be = (v, n) => Array.from({ length: n }, (_, i) => (v >>> (8 * (n - 1 - i))) & 255);
  const vlq = (v) => { const o = [v & 127]; while ((v >>= 7)) o.unshift((v & 127) | 128); return o; };
  const track = (ev) => {
    ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    let last = 0;
    const out = [];
    for (const [t, , bytes] of ev) { out.push(...vlq(t - last), ...bytes); last = t; }
    out.push(0, 255, 47, 0);
    return [...str("MTrk"), ...be(out.length, 4), ...out];
  };
  const meta = (type, data) => [255, type, ...vlq(data.length), ...data], tk = (t) => Math.round(t * D);
  const head = track([[0, 0, meta(3, str(song.title))], [0, 0, meta(81, be(Math.round(6e7 / song.bpm), 3))], [0, 0, meta(88, [song.sig[0], Math.log2(song.sig[1]), 24, 8])], [0, 0, meta(89, [song.key & 255, 0])]]);
  const hands = ["R", "L"].map((h) => track(song.notes.filter((n) => n.hand === h).flatMap((n) => [[tk(n.t), 1, [144, n.midi, h === "R" ? 84 : 68]], [Math.max(tk(n.t) + 1, tk(n.t + n.dur) - 8), 0, [128, n.midi, 0]]]).concat([[0, 0, meta(3, str(h === "R" ? "Main droite" : "Main gauche"))]])));
  return new Uint8Array([...str("MThd"), ...be(6, 4), 0, 1, 0, 3, ...be(D, 2), ...head, ...hands[0], ...hands[1]]);
}
