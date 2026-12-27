import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ladeDaten } from '../tools/inhalt.mjs';
import { FESTE } from '../src/bereiche/trainer/feste/index.js';
import { TRAINER } from '../src/bereiche/trainer/verzeichnis.js';
import { pruefeAufgabe } from './hilfen/aufgabe-pruefen.mjs';

const daten = ladeDaten('.');
const modi = new Map(TRAINER.flatMap((t) => t.modi.map((m) => [m.id, m])));

for (const [modus, liste] of Object.entries(FESTE)) {
  test(`feste Aufgaben „${modus}“ sind vollständig und stimmig`, () => {
    const ids = new Set();
    for (const a of liste) {
      const wo = `${modus}/${a.id}`;
      assert.ok(a.id && !ids.has(a.id), `${wo}: id fehlt oder doppelt`);
      ids.add(a.id);
      assert.ok(modi.get(modus)?.sp.includes(a.sp), `${wo}: sp ${a.sp} gehört nicht zum Modus`);
      assert.ok(daten.sp[a.sp], `${wo}: Stichpunkt ${a.sp} gibt es nicht`);
      pruefeAufgabe(a, wo);
      // Ergebnisse von Code werden nachgerechnet, nicht geglaubt
      if (a.code && a.felder?.some((f) => f.typ === 'zahl')) assert.ok(a.probe, `${wo}: Code mit Zahlenergebnis braucht probe`);
    }
  });
}
