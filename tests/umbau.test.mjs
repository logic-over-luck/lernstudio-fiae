// Neubau der AP1: Verweise alter IDs, Nachschlagewerk, Übungen je Thema.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ladeDaten } from '../tools/inhalt.mjs';
import { baueIndex } from '../src/daten/index.js';
import { ableiten, themenZustand } from '../src/lernstand/ableiten.js';
import { tagVon } from '../src/lernstand/zeit.js';
import { poolFuer, waehleAufgabe } from '../src/bereiche/trainer/wiederholung.js';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const daten = ladeDaten(wurzel);
const { umleitung } = daten;
const index = baueIndex(daten);
const neue = [...index.sp.values()].filter((s) => s.aufgabenWdh);
const lies = (r) => JSON.parse(fs.readFileSync(path.join(wurzel, 'inhalt', `${r}.json`), 'utf8'));

test('Jeder Verweis aus PB1, PB2, WiSo und Glossar auf ein AP1-Thema führt zu einem Thema, das es gibt', () => {
  let alt = 0;
  for (const r of ['PB1', 'PB2', 'WISO'])
    for (const [id, s] of Object.entries(lies(r).stichpunkte))
      for (const ziel of [...(s.gegen ?? []), ...(s.neu.bautAuf ?? []), ...s.neu.koennen.flatMap((k) => k.neu?.gegenueber ?? [])]) {
        if (umleitung[ziel]) alt++;
        const neu = umleitung[ziel] ?? ziel;
        assert.ok(index.sp.has(neu), `${id} → ${ziel}`);
      }
  assert.ok(alt > 20, 'es gibt solche Verweise');
  // in der geladenen App steht überall schon die neue ID, ohne Doppelte
  for (const s of index.sp.values())
    for (const liste of [s.gegen, s.neu.bautAuf]) {
      if (!liste) continue;
      assert.equal(new Set(liste).size, liste.length, s.id);
      for (const id of liste) assert.ok(index.sp.has(id), `${s.id} → ${id}`);
    }
  for (const g of index.glossar) for (const id of g.sp) assert.ok(index.sp.has(id), `Glossar ${g.b} → ${id}`);
  // auch IDs, die im Text stehen
  for (const s of index.sp.values()) {
    const text = JSON.stringify([s.neu, s.koennen, index.daten.lernprompts[s.id]]);
    for (const altId of Object.keys(umleitung)) assert.ok(!new RegExp(`(?<![\\w-])${altId}(?![\\w-])`).test(text), `${s.id}: Text nennt noch ${altId}`);
  }
});

test('Nachschlagewerk: hängt an einem Thema, hat keine Karten und zählt nicht zum Fortschritt', () => {
  assert.ok(index.nachschlagen.length > 0);
  const kartenK = new Set([...index.karten.values()].map((k) => k.k));
  for (const e of index.nachschlagen) {
    assert.ok(index.sp.has(e.thema), e.id);
    assert.ok(!index.sp.has(e.id) && !kartenK.has(e.id), e.id);
  }
  const alle = ableiten(neue.map((s, i) => ({ t: i, e: 'sp', id: s.id, an: true })), index, '2027-01-04');
  assert.equal(alle.spErledigt.size, neue.length);
});

test('Jedes neu gebaute Thema hat mindestens sechs Aufgaben für die Wiederholung, die alle Aussagen abdecken', () => {
  for (const s of neue) {
    const pool = poolFuer(s.id);
    assert.ok(pool.length >= 6, `${s.id} ${s.titel}: nur ${pool.length} Aufgaben`);
    const da = new Set(s.koennen.map(([k]) => k.slice(s.id.length + 1)));
    const geprueft = new Set();
    for (const { tr, a } of pool) {
      assert.ok(tr, a.id);
      for (const k of a.k) {
        assert.ok(da.has(k), `${a.id}: Aussage ${k} gibt es in ${s.id} nicht`);
        geprueft.add(k);
      }
    }
    assert.deepEqual([...da].filter((k) => !geprueft.has(k)), [], `${s.id}: ohne Aufgabe`);
    assert.ok(pool.some(({ a }) => ['zeichnen', 'schreiben', 'rechnen'].includes(a.art)), `${s.id}: keine Aufgabe wie in der Prüfung`);
  }
});

test('Auswahl der nächsten Aufgabe: nichts doppelt hintereinander, Wackelndes zuerst, zum Nachweis prüfungsnah', () => {
  const s = neue.find((x) => x.id === 'AP1-11-3-1');
  const T = new Date(2027, 0, 4, 10).getTime();
  const TAG = 86400000;
  const ev = [{ t: T, e: 'sp', id: s.id, an: true }];
  const gesehen = [];
  for (let i = 1; i <= poolFuer(s.id).length; i++) {
    const { tr, a } = waehleAufgabe(s.id, ableiten(ev, index, '2027-01-04'), T + i * TAG);
    gesehen.push(a.id);
    ev.push({ t: T + i * TAG, e: 'aufgabe', tr, m: 'er', sp: s.id, a: a.id, ok: false, p: 0, max: 5 });
  }
  assert.equal(new Set(gesehen).size, gesehen.length, 'erst alle einmal');
  const k = s.koennen.at(-2)[0];
  const st = ableiten([{ t: T, e: 'sp', id: s.id, an: true }, { t: T, e: 'ki', sp: s.id, k: { [k.split('-').at(-1)]: 0 } }], index, '2027-01-04');
  assert.ok(waehleAufgabe(s.id, st, T).a.k.includes(k.split('-').at(-1)));
  const nach = ableiten([{ t: T, e: 'sp', id: s.id, an: true }, { t: T + 2 * TAG, e: 'aufgabe', tr: 'modellieren', m: 'er', sp: s.id, a: 'weg', ok: true }], index, '2027-01-06');
  assert.ok(['zeichnen', 'schreiben', 'rechnen'].includes(waehleAufgabe(s.id, nach, T + 10 * TAG).a.art));
});

test('Wer die vorgeschlagenen Aufgaben schafft, bringt jedes Thema zum „Sitzen“', () => {
  const T = new Date(2027, 0, 4, 10).getTime();
  const TAG = 86400000;
  for (const s of neue) {
    const ev = [{ t: T, e: 'sp', id: s.id, an: true }];
    let n = 0;
    let stand;
    // eine Aufgabe zum ersten Termin, danach ab dem achten Tag jeden Tag eine
    for (const tag of [2, ...Array.from({ length: 12 }, (_, i) => 8 + i)]) {
      const jetzt = T + tag * TAG;
      stand = ableiten(ev, index, tagVon(jetzt));
      if (themenZustand(stand, s.id) === 'sitzt') break;
      const { tr, modus, a } = waehleAufgabe(s.id, stand, jetzt);
      ev.push({ t: jetzt, e: 'aufgabe', tr, m: modus, sp: s.id, a: a.id, k: a.k, ok: true, p: 1, max: 1 });
      n++;
    }
    assert.equal(themenZustand(stand, s.id), 'sitzt', `${s.id}: nach ${n} Aufgaben noch nicht`);
    assert.ok(n >= 2 && n <= 8, `${s.id}: ${n} Aufgaben bis „Sitzt“`);
  }
});

test('Wer nur die fälligen Aufgaben macht und alle schafft, hat jedes Thema nach spätestens fünf Monaten sitzen', () => {
  const T = new Date(2027, 0, 4, 10).getTime();
  const TAG = 86400000;
  for (const s of neue) {
    const ev = [{ t: T, e: 'sp', id: s.id, an: true }];
    let tag = 0;
    let stand;
    do {
      tag++;
      const jetzt = T + tag * TAG;
      stand = ableiten(ev, index, tagVon(jetzt));
      if (stand.plan.get(s.id).faellig > tagVon(jetzt)) continue;
      const { tr, modus, a } = waehleAufgabe(s.id, stand, jetzt);
      ev.push({ t: jetzt, e: 'aufgabe', tr, m: modus, sp: s.id, a: a.id, k: a.k, ok: true, p: 1, max: 1 });
      stand = ableiten(ev, index, tagVon(jetzt));
    } while (themenZustand(stand, s.id) !== 'sitzt' && tag < 150);
    assert.equal(themenZustand(stand, s.id), 'sitzt', `${s.id} ${s.titel}: nach ${tag} Tagen noch nicht`);
  }
});
