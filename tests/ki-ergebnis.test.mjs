import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ladeDaten } from '../tools/inhalt.mjs';
import { baueIndex } from '../src/daten/index.js';
import { ableiten } from '../src/lernstand/ableiten.js';
import { leseKiZeilen, abschnittFuerApp } from '../src/bereiche/lernen/ki-ergebnis.js';
import { promptStichpunkt, promptBlock } from '../src/bereiche/lernen/lernprompt-neu.js';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = baueIndex(ladeDaten(wurzel));
const SP = 'AP1-11-3-1';
const sp = index.sp.get(SP);

test('KI-Zeilen lesen: Vorlage der App, Text drumherum, andere Striche, Aufzählungen', () => {
  assert.deepEqual(leseKiZeilen(`${SP}-K1 sitzt\n${SP}-K2 wackelt`, index).themen, [{ sp: SP, k: { K1: 1, K2: 0 } }]);
  const chat = `Stark gemacht! ✅ Kannst du abhaken: ER-Modell\n\n\`\`\`text\n- **AP1‑11‑3‑1‑K1** – sitzt ✅\n* ${SP}-K2: Wackelt 🔁\n\`\`\`\nBis morgen!`;
  assert.deepEqual(leseKiZeilen(chat, index).themen, [{ sp: SP, k: { K1: 1, K2: 0 } }]);
  assert.deepEqual(leseKiZeilen('K1: sitzt\nK3 wackelt', index, SP).themen, [{ sp: SP, k: { K1: 1, K3: 0 } }]);
  assert.deepEqual(leseKiZeilen(`Thema ${SP}\nK1 sitzt`, index).themen, [{ sp: SP, k: { K1: 1 } }]);
});

test('KI-Zeilen: Unlesbares wird gemeldet statt geraten', () => {
  assert.deepEqual(leseKiZeilen('Das sitzt schon ganz gut.', index, SP), { themen: [], unbekannt: [] });
  const r = leseKiZeilen(`${SP}-K1 sitzt / wackelt\n${SP}-K77 sitzt\nAP1-99-1-1-K1 sitzt\nK1 sitzt`, index);
  assert.equal(r.themen.length, 0);
  assert.equal(r.unbekannt.length, 4);
});

test('Der Auftrag an die KI steht im kopierten Prompt vor dem Stoff, die Datei bleibt unverändert', () => {
  const offen = ableiten([], index, '2027-01-04');
  const p = promptStichpunkt(sp, index, offen);
  assert.ok(p.includes(abschnittFuerApp([sp])));
  assert.ok(p.indexOf('Zeilen für meine App') < p.indexOf('## Stoff:'));
  assert.ok(!index.daten.lernprompts[SP].includes('Zeilen für meine App'));
  // die Vorlage nennt jede Aussage genau einmal, ist aber selbst kein Ergebnis (falls jemand den Prompt einfügt)
  assert.equal(leseKiZeilen(abschnittFuerApp([sp]), index).themen.length, 0);
  assert.equal(Object.keys(leseKiZeilen(abschnittFuerApp([sp]).replaceAll('?', 'sitzt'), index).themen[0].k).length, sp.koennen.length);
  // Wiederholung: Was gewackelt hat, wird genannt
  const t = new Date(2027, 0, 4, 10).getTime();
  const fertig = ableiten([{ t, e: 'sp', id: SP, an: true }, { t: t + 1, e: 'ki', sp: SP, k: { K1: 1, K2: 0 } }], index, '2027-01-04');
  const w = promptStichpunkt(sp, index, fertig);
  assert.ok(w.includes(`Zuletzt gewackelt hat: ${SP}-K2. Fang damit an.`));
  assert.ok(w.includes('Zeilen für meine App'));
  // andere Prüfungsteile unverändert
  const pb = [...index.sp.values()].find((s) => s.raum === 'PB1');
  assert.ok(!promptStichpunkt(pb, index, offen).includes('Zeilen für meine App'));
  // ganzer Block zur Wiederholung: Zeilen für alle Themen
  const block = index.bloecke.get('AP1-11-3');
  const alle = ableiten(block.sp.map((id, i) => ({ t: t + i, e: 'sp', id, an: true })), index, '2027-01-04');
  assert.equal(leseKiZeilen(promptBlock(block, index, alle).text.match(/```text\n([\s\S]*?)```/)[1].replaceAll('?', 'wackelt'), index).themen.length, 3);
});
