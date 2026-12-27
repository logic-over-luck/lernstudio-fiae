// „Heute im Fokus": eine nachvollziehbare Regel statt Zufall.
//
// Räume mit fester Lernreihenfolge (Feld `rang`, AP1): das nächste offene Thema dieser Reihenfolge – genau das, was auf
// der Seite „Lernreihenfolge“ oben steht. Wer ein Thema überspringt, bekommt es wieder angeboten, bis es abgehakt ist.
// Räume ohne feste Reihenfolge (PB1, PB2, WiSo):
// 1. Angefangene Blöcke – die weiter fortgeschrittenen zuerst, damit etwas fertig wird.
// 2. Offene Blöcke – nach dem wichtigsten offenen Stichpunkt (Reihenfolge-Wert: Klasse bzw. wie oft geprüft, plus was
//    darauf aufbaut; src/daten/wichtigkeit.js), dann Reihenfolge im Lernplan.
// 3. Alles abgehakt – fällige Lernkarten.
// Wiederholt wird nur noch mit Lernkarten: offene und fällige Karten stehen daneben (`offen`, `karten`).
// Jede Empfehlung trägt einen Grund, der in der Oberfläche steht.

import { blockZustand, kartenZustand, offeneKarten, faelligeAufgaben } from './ableiten.js';
import { blockWert, blockVergleich, reihenfolgeWert, grundText, pruefungenText, punkteText } from '../daten/wichtigkeit.js';
import { tageZwischen, tagPlus } from './zeit.js';
import { KARTE_SICHER_AB } from './regeln.js';

// Grund für einen offenen Block: sein wichtigster offener Stichpunkt, mit Zahlen
function grundNeu(block, index, offen) {
  const s = block.sp
    .filter(offen)
    .map((id) => index.sp.get(id))
    .filter(Boolean)
    .sort((a, b) => reihenfolgeWert(b, index, offen) - reihenfolgeWert(a, index, offen))[0];
  if (!s) return 'Noch nicht begonnen – als Nächstes in deinem Lernplan.';
  const teile = [`„${s.titel}“: ${grundText(s.wichtig)}`];
  const fundament = (s.grundlageFuer ?? []).filter(offen).length;
  if (fundament) teile.push(`Grundlage für ${fundament} weitere${fundament === 1 ? 'n' : ''} Stichpunkt${fundament === 1 ? '' : 'e'}`);
  return `${teile.join('. ')}.`;
}

export function heuteImFokus(stand, index, raumId) {
  const raum = index.raeume.get(raumId);
  const offen = (id) => !stand.spErledigt.has(id);
  const liste = raum.bloeckeListe.map((b) => ({ block: b, z: blockZustand(stand, b), wert: blockWert(b, index, offen) }));

  const karten = kartenZustand(stand, index.kartenJeRaum.get(raumId) ?? []);
  const rest = { offen: offeneKarten(stand, index, raumId).length, karten, aufgaben: faelligeAufgaben(stand, index, raumId), allesErledigt: liste.every((x) => x.z.fertig) };
  if (raum.wichtig.system === 'klassen') {
    const themen = raum.bloeckeListe.flatMap((b) => b.sp.filter(offen).map((id) => ({ sp: index.sp.get(id), block: b })));
    themen.sort((a, b) => a.sp.wichtig.rang - b.sp.wichtig.rang);
    const vorschlaege = themen.map(({ sp, block }) => ({
      art: 'neu',
      sp,
      block,
      etikett: 'Nächstes Thema',
      grund: `Nummer ${sp.wichtig.rang} deiner Lernreihenfolge. ${pruefungenText(sp.wichtig)}${sp.wichtig.punkte ? `, ${punkteText(sp.wichtig)}${sp.punkteNeu ? `, davon ${sp.punkteNeu} seit 2025` : ''}` : ''}.`,
    }));
    return { haupt: vorschlaege[0] ?? null, weitere: vorschlaege.slice(1, 4), ...rest };
  }

  const angefangen = liste.filter((x) => x.z.angefangen).sort((a, b) => b.z.anteil - a.z.anteil || blockVergleich(a.wert, b.wert));
  const neu = liste.filter((x) => x.z.erledigt === 0).sort((a, b) => blockVergleich(a.wert, b.wert));

  const vorschlaege = [];
  for (const x of angefangen) {
    vorschlaege.push({
      art: 'weiter',
      block: x.block,
      zustand: x.z,
      etikett: 'Weitermachen',
      grund: `${x.z.erledigt} von ${x.z.gesamt} Stichpunkten sind schon erledigt – mach den Block fertig.`,
    });
  }
  for (const x of neu) {
    vorschlaege.push({ art: 'neu', block: x.block, zustand: x.z, etikett: 'Neues Thema', grund: grundNeu(x.block, index, offen) });
  }
  return { haupt: vorschlaege[0] ?? null, weitere: vorschlaege.slice(1, 4), ...rest };
}

// Stärken und Schwächen je Block aus Lernkarten und Trainer-Aufgaben.
export function staerkenUndSchwaechen(stand, index, raumId) {
  const raum = index.raeume.get(raumId);
  const werte = [];
  for (const block of raum.bloeckeListe) {
    let gut = 0;
    let schwach = 0;
    let beantwortet = 0;
    for (const id of index.kartenJeBlock.get(block.id) ?? []) {
      const k = stand.karten.get(id);
      if (!k) continue;
      beantwortet++;
      if (k.note === 0) schwach += 2;
      else if (k.note === 1) schwach += 1;
      if (k.stufe >= KARTE_SICHER_AB) gut++;
    }
    let aufgabenN = 0;
    let aufgabenOk = 0;
    for (const id of block.sp) {
      const a = stand.aufgaben.get(id);
      if (!a) continue;
      aufgabenN += a.n;
      aufgabenOk += a.ok;
    }
    const aufgabenFehler = aufgabenN - aufgabenOk;
    const z = blockZustand(stand, block);
    werte.push({
      block,
      schwach: schwach + Math.min(aufgabenFehler, 6),
      gut: gut + (aufgabenN >= 3 && aufgabenOk / aufgabenN >= 0.8 ? 2 : 0),
      beantwortet,
      fertig: z.fertig,
    });
  }
  const schwaechen = werte.filter((w) => w.schwach > 0).sort((a, b) => b.schwach - a.schwach).slice(0, 3);
  const schwachIds = new Set(schwaechen.map((w) => w.block.id));
  const staerken = werte
    .filter((w) => w.gut >= 3 && !schwachIds.has(w.block.id))
    .sort((a, b) => b.gut - a.gut)
    .slice(0, 3);
  return { staerken, schwaechen };
}

// Tempo bis zur Prüfung: wie viele Stichpunkte je Woche nötig sind.
export function tempo(stand, index, raumId) {
  const raum = index.raeume.get(raumId);
  const termin = stand.termine[raumId] ?? null;
  const offen = raum.bloeckeListe.reduce((n, b) => n + b.sp.filter((id) => !stand.spErledigt.has(id)).length, 0);
  const wocheStart = tagPlus(stand.heute, -6);
  let dieseWoche = 0;
  for (const [id, t] of stand.spErledigt) {
    if (index.raumVon(id) !== raumId) continue;
    const tag = new Date(t);
    const key = `${tag.getFullYear()}-${String(tag.getMonth() + 1).padStart(2, '0')}-${String(tag.getDate()).padStart(2, '0')}`;
    if (key >= wocheStart) dieseWoche++;
  }
  if (!termin) return { termin: null, offen, dieseWoche };
  const tage = tageZwischen(stand.heute, termin);
  const wochen = Math.max(tage / 7, 1 / 7);
  return { termin, tage, offen, dieseWoche, jeWoche: tage > 0 ? Math.ceil(offen / wochen) : offen };
}

