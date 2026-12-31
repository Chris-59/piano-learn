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
          allEvents.push({ tick, type, note, vel, ch });
        } else {
          p += type === 0xc0 || type === 0xd0 ? 1 : 2;
        }
      }
    }
  }

  // Appairage note-on / note-off
  const open = new Map();
  const rawNotes = [];
  for (const e of allEvents) {
    if (e.type === 0x90 && e.vel > 0) {
      const key = e.ch * 128 + e.note;
      if (!open.has(key)) open.set(key, []);
      open.get(key).push(e.tick);
    } else if (e.type === 0x80 || (e.type === 0x90 && e.vel === 0)) {
      const key = e.ch * 128 + e.note;
      if (open.has(key) && open.get(key).length) {
        const start = open.get(key).shift();
        rawNotes.push({ start, dur: Math.max(e.tick - start, 1), midi: e.note });
      }
    }
  }

  const tempos = allEvents.filter((e) => e.tempo).sort((a, b) => a.tick - b.tick);
  const bpm = tempos.length ? Math.round(tempos[0].tempo) : 120;

  const notes = rawNotes.map((n) => ({
    t: n.start / division,
    midi: n.midi,
    dur: n.dur / division,
    hand: n.midi >= 60 ? "R" : "L", // répartition automatique des mains
  }));
  notes.sort((a, b) => a.t - b.t);
  return { bpm, notes };
}

// Convertit des notes en texte de partition (avec pauses R: entre les notes)
function midiNotesToSongText(notes) {
  const lines = [];
  let prevEnd = 0;
  for (const n of notes) {
    const gap = n.t - prevEnd;
    if (gap > 0.02) lines.push("R:" + gap.toFixed(2));
    lines.push(midiToName(n.midi) + ":" + Math.max(n.dur, 0.05).toFixed(2) + ":" + n.hand);
    prevEnd = n.t + n.dur;
  }
  return lines.join("\n");
}
