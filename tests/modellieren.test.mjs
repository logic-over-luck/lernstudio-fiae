import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ladeDaten } from '../tools/inhalt.mjs';
import { pruefeDiagramm } from '../src/bereiche/trainer/modellieren/geometrie.js';
import { pruefeAufgabe } from './hilfen/aufgabe-pruefen.mjs';
import { AUFGABEN, NOTATION, NOTATION_AP1 } from '../src/bereiche/trainer/modellieren/aufgaben/index.js';
import { FESTE } from '../src/bereiche/trainer/feste/index.js';
import { TRAINER } from '../src/bereiche/trainer/verzeichnis.js';

const daten = await ladeDaten('.');
const spRaum = new Map((Array.isArray(daten.sp) ? daten.sp : Object.values(daten.sp)).map((s) => [s.id, s.raum === 'PB1' || s.raum === 'PB2' ? 'AP2' : s.raum]));
const modi = new Map(TRAINER.find((t) => t.id === 'modellieren').modi.map((m) => [m.id, m]));

test('jeder Modus hat Aufgaben', () => {
  for (const [id] of modi) assert.ok((AUFGABEN[id] ?? FESTE[id])?.length >= 3, `${id}: zu wenige Aufgaben`);
});

for (const [modus, liste] of Object.entries(AUFGABEN)) {
  test(`Aufgaben „${modus}" sind vollständig und stimmig`, () => {
    const ids = new Set();
    for (const n of [NOTATION[modus], NOTATION_AP1[modus]]) for (const b of n?.bilder ?? (n?.diagramm ? [n] : [])) assert.deepEqual(pruefeDiagramm(b.diagramm), [], `${modus} Notation`);
    for (const a of liste) {
      const wo = `${modus}/${a.id}`;
      assert.ok(a.id && !ids.has(a.id), `${wo}: id fehlt oder doppelt`);
      ids.add(a.id);
      assert.ok(modi.get(modus).sp.includes(a.sp), `${wo}: sp ${a.sp} gehört nicht zum Modus`);
      // Offen: EPK/BPMN steht im Lernplan nur in AP1 (AP1-11-2-3); die PB-Übungen dieses Modus erscheinen deshalb nirgends.
      const epkOffen = modus === 'prozess' && a.raum.includes('AP2');
      if (!epkOffen) assert.ok(a.raum.includes(spRaum.get(a.sp)), `${wo}: sp ${a.sp} passt nicht zum Raum ${a.raum}`);
      if (!epkOffen)
        assert.ok(a.raum.every((r) => modi.get(modus).sp.some((s) => spRaum.get(s) === r)), `${wo}: Modus gibt es in ${a.raum} nicht`);
      pruefeAufgabe(a, wo);
    }
  });
}
