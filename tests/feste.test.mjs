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
      if (a.art === 'rechnen' && !a.code) {
        const werte = a.probe?.() ?? {};
        for (const f of a.felder) if (f.typ === 'zahl') assert.ok(typeof werte[f.id] === 'number', `${wo}: Zahlenfeld ${f.id} wird in probe nicht nachgerechnet`);
      }
    }
  });
}

test('Übungsarten mit festen Aufgaben: ID nur einmal vergeben, Rechnen-Themen haben genau eine', () => {
  const alle = TRAINER.flatMap((t) => t.modi.map((m) => m.id));
  for (const modus of Object.keys(FESTE)) assert.equal(alle.filter((id) => id === modus).length, 1, modus);
  const rechnen = Object.values(daten.sp).filter((s) => s.id.startsWith('AP1-12-'));
  assert.deepEqual(TRAINER.find((t) => t.id === 'rechnen').modi.flatMap((m) => m.sp).sort(), rechnen.map((s) => s.id).sort());
  for (const s of rechnen) assert.ok(s.aufgabenWdh, s.id);
});
