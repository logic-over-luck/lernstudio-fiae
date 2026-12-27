// Wiederholung über Aufgaben: gelernt → sitzt, Termine, Fehler, KI-Zeilen, Prüfungsrunde, Auswahl der nächsten Aufgabe.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ladeDaten } from '../tools/inhalt.mjs';
import { baueIndex } from '../src/daten/index.js';
import { ableiten, themenZustand, faelligeAufgaben, offeneKarten } from '../src/lernstand/ableiten.js';
import { datumAusTag, tagPlus } from '../src/lernstand/zeit.js';
import { migriere, sicherungErstellen, sicherungLesen } from '../src/lernstand/speicher.js';
import { AUFGABEN_ABSTAND, SITZT_NACH } from '../src/lernstand/regeln.js';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = baueIndex(ladeDaten(wurzel));
const SP = 'AP1-11-3-1';
const D = '2027-01-04';
const am = (tage, std = 10) => datumAusTag(tagPlus(D, tage)).getTime() + std * 3600000;
const haken = { t: am(0), e: 'sp', id: SP, an: true };
const aufgabe = (tage, ok, extra = {}) => ({ t: am(tage, 12), e: 'aufgabe', tr: 'modellieren', m: 'er', sp: SP, a: 'x', ok, ...extra });
const stand = (ev, tage) => ableiten(ev, index, tagPlus(D, tage));

test('Abhaken heißt gelernt; „Sitzt“ erst für eine Aufgabe mindestens sieben Tage später', () => {
  assert.equal(themenZustand(stand([], 0), SP), 'offen');
  let s = stand([haken], 0);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, AUFGABEN_ABSTAND[0]));
  // erste Aufgabe nach zwei Tagen: geschafft, sitzt aber noch nicht
  s = stand([haken, aufgabe(2, true)], 2);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 2 + AUFGABEN_ABSTAND[1]));
  // die nächste nach ein bis zwei Wochen: sitzt
  const spaeter = 2 + AUFGABEN_ABSTAND[1];
  assert.ok(spaeter >= 7 && spaeter <= 14);
  s = stand([haken, aufgabe(2, true), aufgabe(spaeter, true)], spaeter);
  assert.equal(themenZustand(s, SP), 'sitzt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, spaeter + AUFGABEN_ABSTAND[2]));
});

test('Vor dem Abhaken und am selben Tag gibt es kein „Sitzt“, viel Üben an einem Tag schiebt nichts hinaus', () => {
  assert.equal(stand([aufgabe(-20, true)], 0).plan.size, 0);
  const s = stand([haken, aufgabe(0, true), aufgabe(0, true), aufgabe(1, true)], 1);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 2));
});

test('Danebengegangen: früher wieder dran, „Sitzt“ fällt weg und braucht wieder sieben Tage Abstand', () => {
  const sitzt = [haken, aufgabe(2, true), aufgabe(10, true)];
  let s = stand([...sitzt, aufgabe(31, false)], 31);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 33));
  s = stand([...sitzt, aufgabe(31, false), aufgabe(33, true)], 33);
  assert.equal(themenZustand(s, SP), 'gelernt');
  s = stand([...sitzt, aufgabe(31, false), aufgabe(33, true), aufgabe(41, true)], 41);
  assert.equal(themenZustand(s, SP), 'sitzt');
});

test('Geschafft ab 80 Prozent der Punkte', () => {
  assert.equal(themenZustand(stand([haken, aufgabe(9, false, { p: 8, max: 10 })], 9), SP), 'sitzt');
  assert.equal(themenZustand(stand([haken, aufgabe(9, false, { p: 7, max: 10 })], 9), SP), 'gelernt');
  assert.equal(themenZustand(stand([haken, { t: am(9), e: 'pruefung', teil: 'AP1', titel: 'x', p: 50, max: 100, sp: { [SP]: [8, 8] } }], 9), SP), 'sitzt');
});

test('Wieder öffnen löscht den Plan; Themen ohne neuen Zuschnitt bekommen keinen', () => {
  const s = stand([haken, { t: am(1), e: 'sp', id: SP, an: false }], 1);
  assert.equal(s.plan.size, 0);
  const alt = [...index.sp.values()].find((x) => x.raum === 'PB1').id;
  assert.equal(stand([{ t: am(0), e: 'sp', id: alt, an: true }], 0).plan.size, 0);
});

test('KI-Zeilen: was wackelt, kommt früher wieder; „sitzt“ aus der KI ersetzt keine Aufgabe', () => {
  const [k1, k2] = index.sp.get(SP).koennen.map(([k]) => k.split('-').at(-1));
  const karten = index.kartenJeSp.get(SP);
  const kK1 = karten.find((k) => index.karten.get(k).k === `${SP}-${k1}`);
  const kK2 = karten.find((k) => index.karten.get(k).k === `${SP}-${k2}`);
  const ki = (tage, k) => ({ t: am(tage, 9), e: 'ki', sp: SP, k });
  // vor dem Abhaken gemeldet: erste Aufgabe schon morgen, Karten der wackelnden Aussage zuerst
  let s = stand([ki(0, { [k1]: 1, [k2]: 0 }), haken], 0);
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 1));
  assert.equal(offeneKarten(s, index, 'AP1')[0], kK2);
  // Karten weit in der Zukunft: nur die der wackelnden Aussage wird vorgezogen
  const oft = [kK1, kK2].flatMap((id) => [0, 3, 10].map((t) => ({ t: am(t), e: 'karte', id, n: 2 })));
  s = stand([haken, ...oft, ki(11, { [k1]: 1, [k2]: 0 })], 11);
  assert.equal(s.karten.get(kK2).faellig, tagPlus(D, 12));
  assert.equal(s.karten.get(kK1).faellig, tagPlus(D, 26));
  // alles sitzt laut KI nach zehn Tagen: Zustand bleibt „gelernt“
  s = stand([haken, ki(10, { [k1]: 1, [k2]: 1 })], 10);
  assert.equal(themenZustand(s, SP), 'gelernt');
  // „wackelt“ nimmt ein „Sitzt“ zurück und zieht die nächste Aufgabe vor
  s = stand([haken, aufgabe(2, true), aufgabe(10, true), ki(12, { [k2]: 0 })], 12);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 13));
  assert.deepEqual([...s.wackelt.keys()], [`${SP}-${k2}`]);
  // geschafft mit Abstand: nichts wackelt mehr
  s = stand([haken, ki(1, { [k2]: 0 }), aufgabe(2, true), aufgabe(10, true)], 10);
  assert.equal(s.wackelt.size, 0);
  // unbekannte Themen und Aussagen schaden nicht
  assert.doesNotThrow(() => stand([{ t: am(0), e: 'ki', sp: 'AP1-99-1-1', k: { K1: 0 } }, ki(0, { K99: 0 })], 0));
});

test('Fällige Aufgaben und Prüfungsrunde', () => {
  assert.deepEqual(faelligeAufgaben(stand([haken], 1), index, 'AP1'), []);
  assert.deepEqual(faelligeAufgaben(stand([haken], 2), index, 'AP1'), [SP]);
  assert.deepEqual(faelligeAufgaben(stand([haken], 2), index, 'PB1'), []);
  // letzte Aufgabe im Juli, nächste nach Leiter erst nach der Prüfung → kommt im Fenster davor
  const E = '2027-09-29';
  const ev = [haken, ...[2, 10, 31, 90, 210].map((t) => aufgabe(t, true)), { t: am(210, 13), e: 'termin', r: 'AP1', d: E }];
  const p = stand(ev, 211).plan.get(SP);
  assert.ok(p.roh > E, p.roh);
  assert.ok(p.faellig >= tagPlus(E, -41) && p.faellig <= tagPlus(E, -3), p.faellig);
});

test('KI-Zeilen überstehen Neuladen und Sicherung', () => {
  const ev = [{ t: am(0, 9), e: 'ki', sp: SP, k: { K1: 1, K2: 0 } }, haken, aufgabe(2, false, { p: 3, max: 8 })];
  assert.deepEqual(migriere({ format: 1, ereignisse: ev }).ereignisse, ev);
  assert.deepEqual(sicherungLesen(JSON.stringify(sicherungErstellen(ev))).ereignisse, ev);
});
