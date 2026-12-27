// Gemeinsame Prüfung fester Aufgaben (Trainer „Modellieren“ und src/bereiche/trainer/feste/).
import assert from 'node:assert/strict';
import { pruefeDiagramm, lueckenIn } from '../../src/bereiche/trainer/modellieren/geometrie.js';
import { pruefeFeld } from '../../src/bereiche/trainer/rahmen/pruefen.js';

const QUELLEN = /(Prüfung|Sommer|Winter|Herbst|Frühjahr)\s*(20\d\d|\d\d\/\d\d)|\b20\d\d[FH]\b|Podcast|Katalog|Belegsatz|Punkte\)/i;
export const ARTEN = ['ergaenzen', 'fehler', 'fragen', 'rechnen', 'zeichnen', 'schreiben'];

export function pruefeAufgabe(a, wo) {
  assert.ok(ARTEN.includes(a.art), `${wo}: art`);
  assert.ok(a.titel && a.text, `${wo}: titel/text`);
  assert.ok(Array.isArray(a.raum) && a.raum.length && a.raum.every((r) => r === 'AP1' || r === 'AP2'), `${wo}: raum`);
  if (a.k !== undefined) assert.ok(Array.isArray(a.k) && a.k.length && a.k.every((k) => /^K\d+$/.test(k)), `${wo}: k muss eine Liste wie ['K1', 'K3'] sein`);
  const texte = JSON.stringify([a.text, a.felder, a.loesung, a.pruefliste, a.hinweise, a.musterText]);
  assert.ok(!QUELLEN.test(texte), `${wo}: Quellen-/Prüfungsangabe im Text: ${texte.match(QUELLEN)?.[0]}`);
  for (const d of ['diagramm', 'muster', 'vorlage']) if (a[d]) assert.deepEqual(pruefeDiagramm(a[d]), [], `${wo}.${d}`);
  if (a.art === 'zeichnen' || a.art === 'schreiben') {
    assert.ok(a.muster || a.musterTabelle || a.musterText, `${wo}: Musterlösung fehlt`);
    assert.ok(a.pruefliste?.length >= 4, `${wo}: Prüfliste zu kurz`);
    return;
  }
  assert.ok(a.felder?.length >= 1, `${wo}: felder`);
  assert.ok(a.loesung?.length >= 1, `${wo}: Erklärung fehlt`);
  const feldIds = new Set();
  for (const f of a.felder) {
    assert.ok(!feldIds.has(f.id), `${wo}: Feld ${f.id} doppelt`);
    feldIds.add(f.id);
    assert.ok(f.label, `${wo}: Feld ${f.id} ohne label`);
    if (f.typ && f.typ !== 'auswahl') {
      assert.ok(['zahl', 'text'].includes(f.typ), `${wo}: Feld ${f.id}: typ ${f.typ}`);
      assert.equal(typeof f.erwartet, f.typ === 'zahl' ? 'number' : 'string', `${wo}: Feld ${f.id}: erwartet passt nicht zum typ`);
      assert.ok(pruefeFeld(f.typ === 'zahl' ? f.erwartet.toFixed(f.stellen ?? 0).replace('.', ',') : f.erwartet, f).ok, `${wo}: Feld ${f.id}: die erwartete Antwort wird nicht angenommen`);
      continue;
    }
    assert.ok(Array.isArray(f.optionen) && f.optionen.length >= 2, `${wo}: Feld ${f.id} braucht Optionen`);
    assert.equal(new Set(f.optionen).size, f.optionen.length, `${wo}: Feld ${f.id} doppelte Option`);
    assert.ok(f.optionen.includes(f.erwartet), `${wo}: Feld ${f.id}: erwartet steht nicht in optionen`);
  }
  // Rechenblatt: jede Lücke hat ihr Feld, und jedes Feld mit imBlatt steht genau einmal im Blatt
  const zellen = (a.rechenblatt?.zeilen ?? []).flatMap((z) => z.zellen ?? z).filter((c) => c?.feld).map((c) => c.feld);
  assert.deepEqual([...zellen].sort(), a.felder.filter((f) => f.imBlatt).map((f) => f.id).sort(), `${wo}: Lücken im Rechenblatt passen nicht zu den Feldern`);
  if (a.rechenblatt) {
    const breite = (z) => (z.zellen ?? z).reduce((n, c) => n + (c?.span ?? 1), 0);
    for (const z of a.rechenblatt.zeilen) assert.equal(breite(z), a.rechenblatt.kopf?.length ?? breite(a.rechenblatt.zeilen[0]), `${wo}: Rechenblatt, Zeile ${JSON.stringify(z)}`);
  }
  if (a.tabelle) for (const z of a.tabelle.zeilen) assert.equal(z.length, a.tabelle.kopf.length, `${wo}: Tabelle, Zeile ${JSON.stringify(z)}`);
  if (a.probe) {
    const werte = a.probe();
    for (const f of a.felder) if (f.id in werte) {
      const w = werte[f.id];
      const text = typeof w === 'number' ? (f.typ === 'zahl' ? w.toFixed(f.stellen ?? 0).replace('.', ',') : String(w)) : String(w);
      assert.ok(f.typ && f.typ !== 'auswahl' ? pruefeFeld(text, f).ok : text === f.erwartet, `${wo}: Feld ${f.id}: der nachgebaute Code liefert ${text}, erwartet ist ${f.erwartet}`);
    }
    for (const id of Object.keys(werte)) assert.ok(feldIds.has(id), `${wo}: probe nennt das Feld ${id}, das es nicht gibt`);
  }
  if (a.diagramm) {
    const luecken = lueckenIn(a.diagramm);
    const marken = [...JSON.stringify(a.diagramm).matchAll(/"marke":(\d+)/g)].map((m) => m[1]);
    for (const l of [...luecken, ...marken]) assert.ok(feldIds.has(l), `${wo}: Lücke/Marke ${l} ohne Feld`);
    for (const f of feldIds) if (/^\d+$/.test(f)) assert.ok(luecken.includes(f) || marken.includes(f), `${wo}: Feld ${f} ohne Lücke/Marke im Bild`);
    if (a.art === 'fehler') assert.ok(marken.length, `${wo}: Fehler-Aufgabe ohne Markierung`);
  }
}
