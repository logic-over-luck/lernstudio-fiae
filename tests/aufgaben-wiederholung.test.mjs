// Wiederholung über Aufgaben: gelernt → sitzt je Aussage, wackelt, Termine, Fehler, KI-Zeilen, Prüfungsrunde.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ladeDaten } from '../tools/inhalt.mjs';
import { baueIndex } from '../src/daten/index.js';
import { ableiten, themenZustand, faelligeAufgaben, offeneKarten, sitztStand } from '../src/lernstand/ableiten.js';
import { datumAusTag, tagPlus } from '../src/lernstand/zeit.js';
import { migriere, sicherungErstellen, sicherungLesen } from '../src/lernstand/speicher.js';
import { AUFGABEN_ABSTAND, SITZT_NACH } from '../src/lernstand/regeln.js';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = baueIndex(ladeDaten(wurzel));
const SP = 'AP1-11-3-1';
const D = '2027-01-04';
const am = (tage, std = 10) => datumAusTag(tagPlus(D, tage)).getTime() + std * 3600000;
const haken = { t: am(0), e: 'sp', id: SP, an: true };
const ALLE = index.sp.get(SP).koennen.map(([k]) => k.split('-').at(-1));
const [erste, ...uebrige] = ALLE;
// ohne `k` in extra prüft die Aufgabe alle Aussagen des Themas
const aufgabe = (tage, ok, extra = {}) => ({ t: am(tage, 12), e: 'aufgabe', tr: 'modellieren', m: 'er', sp: SP, a: 'x', k: ALLE, ok, ...extra });
const ki = (tage, k) => ({ t: am(tage, 9), e: 'ki', sp: SP, k });
const stand = (ev, tage) => ableiten(ev, index, tagPlus(D, tage));

test('Abhaken heißt gelernt; „Sitzt“ erst mit Nachweis mindestens sieben Tage später', () => {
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

test('Solange Nachweise fehlen, liegen höchstens 21 Tage zwischen zwei Aufgaben; mit „Sitzt“ geht die Leiter weiter', () => {
  const nur = (tage, k) => aufgabe(tage, true, { k });
  const ev = [haken, aufgabe(2, true), nur(10, [erste]), nur(31, [erste])];
  let s = stand(ev, 31);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 31 + AUFGABEN_ABSTAND[2]));
  s = stand([...ev, nur(52, [erste])], 52);
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 52 + AUFGABEN_ABSTAND[2]));
  s = stand([...ev, nur(52, uebrige)], 52);
  assert.equal(themenZustand(s, SP), 'sitzt');
  assert.equal(s.plan.get(SP).faellig, tagPlus(D, 52 + AUFGABEN_ABSTAND[3]));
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
});

test('„Sitzt“ gibt es erst, wenn jede Aussage in einer geschafften Aufgabe vorkam, nicht schon nach einer Aufgabe', () => {
  assert.ok(ALLE.length >= 3);
  // eine Aufgabe zu einer einzigen Aussage: nur diese ist nachgewiesen
  let s = stand([haken, aufgabe(10, true, { k: [erste] })], 10);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.deepEqual(sitztStand(s, index, SP).offen, uebrige.map((k) => `${SP}-${k}`));
  // auch viele Aufgaben zu derselben Aussage helfen nicht
  s = stand([haken, ...[10, 11, 20, 31, 80].map((t) => aufgabe(t, true, { k: [erste] }))], 80);
  assert.equal(themenZustand(s, SP), 'gelernt');
  // der Rest kommt später dazu, verteilt auf mehrere Aufgaben
  const teile = [haken, aufgabe(10, true, { k: [erste] }), ...uebrige.map((k, i) => aufgabe(12 + i, true, { k: [k] }))];
  const letzter = 12 + uebrige.length - 1;
  assert.equal(themenZustand(stand(teile.slice(0, -1), letzter), SP), 'gelernt');
  s = stand(teile, letzter);
  assert.equal(themenZustand(s, SP), 'sitzt');
  assert.deepEqual(sitztStand(s, index, SP).offen, []);
});

test('Der Nachweis zählt erst ab sieben Tagen nach dem Abhaken – für jede Aussage einzeln', () => {
  assert.equal(themenZustand(stand([haken, aufgabe(SITZT_NACH - 1, true)], 6), SP), 'gelernt');
  assert.equal(themenZustand(stand([haken, aufgabe(SITZT_NACH, true)], 7), SP), 'sitzt');
  // zu früh geschafft: Die erste Aussage bleibt offen, obwohl sie schon dran war
  let s = stand([haken, aufgabe(3, true, { k: [erste] }), aufgabe(9, true, { k: uebrige })], 9);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.deepEqual(sitztStand(s, index, SP).offen, [`${SP}-${erste}`]);
  // wieder geöffnet und neu abgehakt: Der Abstand zählt ab dem neuen Haken
  s = stand([haken, { t: am(1), e: 'sp', id: SP, an: false }, { ...haken, t: am(5) }, aufgabe(8, true)], 8);
  assert.equal(themenZustand(s, SP), 'gelernt');
});

test('Zufallsaufgaben und Probeprüfungen (ohne Aussagen) zählen für den Termin, belegen aber nichts', () => {
  const ohne = aufgabe(10, true);
  delete ohne.k;
  const pruefung = (tage, p) => ({ t: am(tage), e: 'pruefung', teil: 'AP1', titel: 'x', p: 50, max: 100, sp: { [SP]: [p, 8] } });
  for (const ev of [ohne, pruefung(10, 8)]) {
    const s = stand([haken, ki(0, { [erste]: 0 }), ev], 10);
    assert.equal(themenZustand(s, SP), 'gelernt');
    assert.equal(sitztStand(s, index, SP).offen.length, ALLE.length);
    assert.deepEqual([...s.wackelt.keys()], [`${SP}-${erste}`]);
    assert.equal(s.plan.get(SP).faellig, tagPlus(D, 10 + AUFGABEN_ABSTAND[1]));
  }
  // geht so etwas daneben, sitzt das Thema nicht mehr, bis die nächste Aufgabe klappt; die Nachweise bleiben
  const sitzt = [haken, aufgabe(10, true), pruefung(12, 2)];
  assert.equal(themenZustand(stand(sitzt, 12), SP), 'gelernt');
  assert.equal(themenZustand(stand([...sitzt, aufgabe(14, true, { k: [erste] })], 14), SP), 'sitzt');
  // Kennungen, die es im Thema nicht gibt, belegen nichts
  assert.equal(sitztStand(stand([haken, aufgabe(9, true, { k: ['K99'] })], 9), index, SP).offen.length, ALLE.length);
});

test('„Wackelt“ verschwindet nur für Aussagen, die in einer geschafften Aufgabe dran waren', () => {
  const [a, b, c] = ALLE;
  const wackelt = (ev, tage) => [...stand(ev, tage).wackelt.keys()].map((k) => k.split('-').at(-1));
  const start = [haken, ki(1, { [a]: 0, [b]: 0, [c]: 1 })];
  assert.deepEqual(wackelt(start, 1), [a, b]);
  // geschafft, aber nur zu a (und c): b wackelt weiter – auch nach mehr als sieben Tagen
  assert.deepEqual(wackelt([...start, aufgabe(2, true, { k: [a, c] })], 2), [b]);
  assert.deepEqual(wackelt([...start, aufgabe(10, true, { k: [a, c] })], 10), [b]);
  assert.deepEqual(wackelt([...start, aufgabe(10, true, { k: [c] })], 10), [a, b]);
  // danebengegangen: nichts verschwindet; ab 80 Prozent gilt sie als geschafft
  assert.deepEqual(wackelt([...start, aufgabe(10, false, { p: 7, max: 10 })], 10), [a, b]);
  assert.deepEqual(wackelt([...start, aufgabe(10, false, { p: 8, max: 10 })], 10), []);
  // auch wenn das Thema noch gar nicht abgehakt ist
  assert.deepEqual(wackelt([ki(1, { [a]: 0, [b]: 0 }), aufgabe(2, true, { k: [a] })], 2), [b]);
  // eine spätere KI-Sitzung meldet „sitzt“ – nur für das, was sie nennt
  assert.deepEqual(wackelt([...start, ki(4, { [b]: 1 })], 4), [a]);
  assert.deepEqual(wackelt([...start, ki(4, { [b]: 1 }), ki(5, { [b]: 0 })], 5), [a, b]);
});

test('Solange etwas wackelt, sitzt das Thema nicht', () => {
  const [a, b] = ALLE;
  const sitzt = [haken, aufgabe(10, true)];
  assert.equal(themenZustand(stand(sitzt, 10), SP), 'sitzt');
  // alles nachgewiesen, dann wackelt b: eine Aufgabe nur zu a reicht nicht, eine zu b schon
  assert.equal(themenZustand(stand([...sitzt, ki(12, { [b]: 0 })], 12), SP), 'gelernt');
  assert.equal(themenZustand(stand([...sitzt, ki(12, { [b]: 0 }), aufgabe(13, true, { k: [a] })], 13), SP), 'gelernt');
  assert.equal(themenZustand(stand([...sitzt, ki(12, { [b]: 0 }), aufgabe(13, true, { k: [b] })], 13), SP), 'sitzt');
  // oder die KI nimmt es später selbst zurück
  assert.equal(themenZustand(stand([...sitzt, ki(12, { [b]: 0 }), ki(20, { [b]: 1 })], 20), SP), 'sitzt');
  // „sitzt“ aus der KI ohne Aufgabe reicht nie
  const alles = Object.fromEntries(ALLE.map((k) => [k, 1]));
  assert.equal(themenZustand(stand([haken, ki(10, alles)], 10), SP), 'gelernt');
});

test('Danebengegangen: Nur die Aussagen dieser Aufgabe brauchen einen neuen Nachweis', () => {
  const ev = [haken, aufgabe(10, true), aufgabe(31, false, { k: [erste] })];
  let s = stand(ev, 31);
  assert.equal(themenZustand(s, SP), 'gelernt');
  assert.deepEqual(sitztStand(s, index, SP), { gesamt: ALLE.length, offen: [`${SP}-${erste}`], wackelt: 0, ab: tagPlus(D, 31 + SITZT_NACH) });
  // nach zwei Tagen geschafft ist zu früh, nach sieben sitzt es wieder – auch mit einer Aufgabe nur zu dieser Aussage
  assert.equal(themenZustand(stand([...ev, aufgabe(33, true, { k: [erste] })], 33), SP), 'gelernt');
  assert.equal(themenZustand(stand([...ev, aufgabe(38, true, { k: [erste] })], 38), SP), 'sitzt');
  assert.equal(themenZustand(stand([...ev, aufgabe(38, true, { k: uebrige })], 38), SP), 'gelernt');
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
