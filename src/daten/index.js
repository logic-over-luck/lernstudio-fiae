// Baut Nachschlagetabellen über die Inhaltsdaten. Rein, ohne Browser-Abhängigkeit,
// damit die Tests sie mit Node laden können.

import { leiteUm } from './umleitung.js';
import { wichtigkeitRaum, stufenVerteilung, terminVergleich, terminText } from './wichtigkeit.js';

export const RAEUME = ['AP1', 'PB1', 'PB2', 'WISO'];

export function baueIndex(daten) {
  leiteUm(daten);
  const raeume = new Map();
  const ordner = new Map();
  const bloecke = new Map();
  const sp = new Map(Object.entries(daten.sp));
  const karten = new Map();
  const kartenJeSp = new Map();
  const kartenJeBlock = new Map();
  const kartenJeOrdner = new Map();
  const kartenJeRaum = new Map();

  for (const r of daten.raeume) {
    const raum = { ...r, spAnzahl: 0, bloeckeListe: [] };
    raeume.set(r.id, raum);
    for (const o of r.ordner) {
      const ord = { ...o, raum: r.id, spIds: [] };
      ordner.set(o.id, ord);
      for (const b of o.bloecke) {
        const spListe = b.sp.map((id) => sp.get(id)).filter(Boolean);
        const block = {
          ...b,
          raum: r.id,
          ordner: o.id,
          wichtig: null, // unten, wenn die Wichtigkeit der Stichpunkte feststeht
          arten: [...new Set(spListe.map((s) => s.art))],
        };
        bloecke.set(b.id, block);
        raum.bloeckeListe.push(block);
        ord.spIds.push(...b.sp);
        raum.spAnzahl += b.sp.length;
      }
    }
    // Wichtigkeit je Stichpunkt (src/daten/wichtigkeit.js), zusammengefasst je Block und Themenbereich
    const raumSp = raum.bloeckeListe.flatMap((b) => b.sp.map((id) => sp.get(id)).filter(Boolean));
    const w = wichtigkeitRaum(raumSp);
    raum.wichtig = w.raum;
    for (const s of raumSp) s.wichtig = w.je.get(s.id);
    // Teilaufgaben des Raums: wie viele Stichpunkte teilen sich eine Teilaufgabe (für den Anteil je Themenbereich, je 1/m)
    const teiler = new Map();
    for (const s of raumSp) for (const t of s.ta ?? []) teiler.set(t, (teiler.get(t) ?? 0) + 1);
    const aufgabenAnteil = (liste) =>
      teiler.size
        ? liste.reduce((a, s) => a + (s.ta ?? []).reduce((x, t) => x + 1 / teiler.get(t), 0), 0) / teiler.size
        : liste.reduce((a, s) => a + s.wichtig.quote, 0) / Math.max(1e-9, raumSp.reduce((a, s) => a + s.wichtig.quote, 0));
    for (const b of raum.bloeckeListe) {
      const liste = b.sp.map((id) => sp.get(id)).filter(Boolean);
      const termine = new Set(liste.flatMap((s) => s.wichtig.termine));
      b.wichtig = { ...stufenVerteilung(liste, w.raum.system), x: termine.size, n: w.raum.n, punkte: liste.reduce((a, s) => a + (s.wichtig.punkte ?? 0), 0) };
    }
    for (const o of r.ordner) {
      const ord = ordner.get(o.id);
      const liste = ord.spIds.map((id) => sp.get(id)).filter(Boolean);
      ord.wichtig = { ...stufenVerteilung(liste, w.raum.system), anteil: aufgabenAnteil(liste), aufgaben: teiler.size };
    }
  }

  // Belege aus einem anderen Prüfungsteil (UMBAU.md P74): nur Anzeige – „auch in 4 von 10 PB2-Prüfungen“
  for (const s of new Set(sp.values()))
    if (s.wichtig)
      s.wichtig.quer = Object.entries(s.quer ?? {})
        .filter(([r]) => raeume.has(r))
        .map(([r, termine]) => ({ raum: r, name: raeume.get(r).name, x: Object.keys(termine).length, n: raeume.get(r).wichtig?.n ?? 0, termine: Object.keys(termine).sort(terminVergleich) }));

  // Fundament: welche Stichpunkte (auch in späteren Räumen) auf einem Stichpunkt aufbauen (Feld „Baut auf“, E2)
  for (const s of new Set(sp.values())) s.grundlageFuer = [];
  for (const s of new Set(sp.values()))
    for (const id of s.neu?.bautAuf ?? []) {
      const ziel = sp.get(id);
      if (ziel && ziel !== s && !ziel.grundlageFuer.includes(s.id)) ziel.grundlageFuer.push(s.id);
    }

  // Prüfungskürzel in allen angezeigten Texten ausschreiben („2024F“ → „Frühjahr 2024“); die Dateien in inhalt/ behalten die Kürzel
  for (const s of new Set(sp.values())) {
    if (s.prioHinweis) s.prioHinweis = terminText(s.prioHinweis);
    for (const paar of s.koennen ?? []) paar[1] = terminText(paar[1]);
    if (!s.neu) continue;
    for (const f of ['ziel', 'kurz', 'hinweis']) s.neu[f] = terminText(s.neu[f]);
    for (const k of s.neu.koennen ?? []) {
      k.erklaerung = terminText(k.erklaerung);
      k.vorgegeben = terminText(k.vorgegeben);
    }
    for (const k of s.neu.kuer ?? []) k.text = terminText(k.text);
  }
  for (const k of daten.karten) {
    k.v = terminText(k.v);
    k.h = terminText(k.h);
  }
  for (const id of Object.keys(daten.lernprompts ?? {})) daten.lernprompts[id] = terminText(daten.lernprompts[id]);

  // Nachschlagewerk: gestrichener Stoff, findbar über die Suche, ohne Karten und ohne Einfluss auf den Fortschritt
  const nachschlagen = daten.nachschlagen ?? [];
  for (const e of nachschlagen) {
    e.text = terminText(e.text);
    e.grund = terminText(e.grund);
  }

  const push = (map, key, wert) => {
    let liste = map.get(key);
    if (!liste) map.set(key, (liste = []));
    liste.push(wert);
  };
  for (const k of daten.karten) {
    const s = sp.get(k.sp);
    if (!s) continue;
    karten.set(k.id, k);
    push(kartenJeSp, s.id, k.id);
    push(kartenJeBlock, s.block, k.id);
    push(kartenJeOrdner, s.ordner, k.id);
    push(kartenJeRaum, s.raum, k.id);
  }

  const nachschlagenJeSp = new Map();
  for (const e of nachschlagen) push(nachschlagenJeSp, e.thema, e);

  return {
    daten,
    nachschlagen,
    nachschlagenJeSp,
    raeume,
    ordner,
    bloecke,
    sp,
    karten,
    kartenJeSp,
    kartenJeBlock,
    kartenJeOrdner,
    kartenJeRaum,
    glossar: daten.glossar,
    trainer: daten.trainer ?? {},
    // Raum zu einer Stichpunkt-, Karten-, Block- oder Ordner-ID
    raumVon: (id) =>
      sp.get(id)?.raum ?? sp.get(karten.get(id)?.sp)?.raum ?? bloecke.get(id)?.raum ?? ordner.get(id)?.raum ?? (id.startsWith('WISO') ? 'WISO' : id.slice(0, 3)),
  };
}
