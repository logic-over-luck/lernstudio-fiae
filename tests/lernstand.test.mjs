// Tests für Lernstand, Wiederholungen, Kartenplanung, Serie, Sicherung und Zuordnung.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ladeDaten } from '../tools/inhalt.mjs';
import { baueIndex } from '../src/daten/index.js';
import { blockWert, blockVergleich } from '../src/daten/wichtigkeit.js';
import { ableiten, blockZustand, kartenZustand, serieBerechnen, offeneKarten, istProblemkarte } from '../src/lernstand/ableiten.js';
import { tagPlus, tageZwischen, tagVon, datumAusTag } from '../src/lernstand/zeit.js';
import { naechsteStufe, rangFuer, RAENGE, KARTEN_ABSTAND, PROBLEM_AB, mitPruefungsrunde } from '../src/lernstand/regeln.js';
import { migriere, sicherungErstellen, sicherungLesen, zusammenfuehren, laden, speichern, defekteStaende, FORMAT, SicherungsFehler } from '../src/lernstand/speicher.js';
import { leseRoute } from '../src/router.js';
import { heuteImFokus, tempo } from '../src/lernstand/empfehlung.js';
import { TRAINER, trainerIn, uebungenFuer, modiIn } from '../src/bereiche/trainer/verzeichnis.js';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const index = baueIndex(ladeDaten(wurzel));
const T0 = new Date(2026, 9, 7, 10, 0).getTime(); // 7.10.2026 10:00 Ortszeit
const TAG = 86400000;
const heute = tagVon(T0);

test('Datumsrechnung auf Tagesebene, auch über die Zeitumstellung', () => {
  assert.equal(tagPlus('2026-10-24', 2), '2026-10-26');
  assert.equal(tageZwischen('2026-10-24', '2026-10-26'), 2);
  assert.equal(tageZwischen('2026-03-28', '2026-03-30'), 2);
  assert.equal(tagPlus('2026-12-31', 1), '2027-01-01');
  assert.equal(tagVon(datumAusTag('2026-02-28')), '2026-02-28');
});

test('Inhalt: 4 Räume, 74 Blöcke, 279 Stichpunkte, jede Karte gehört zu einem Stichpunkt', () => {
  assert.equal(index.raeume.size, 4);
  assert.equal(index.bloecke.size, 74);
  assert.equal(index.sp.size, 279);
  for (const k of index.karten.values()) assert.ok(index.sp.has(k.sp), k.id);
});

test('Stichpunkt abhaken, Block wird erst mit allen Stichpunkten erledigt', () => {
  const b = index.bloecke.get('AP1-1-2');
  const ev = b.sp.slice(0, -1).map((id, i) => ({ t: T0 + i, e: 'sp', id, an: true }));
  let s = ableiten(ev, index, heute);
  assert.equal(blockZustand(s, b).fertig, false);
  assert.equal(blockZustand(s, b).angefangen, true);
  ev.push({ t: T0 + 10, e: 'sp', id: b.sp.at(-1), an: true });
  s = ableiten(ev, index, heute);
  const z = blockZustand(s, b);
  assert.equal(z.fertig, true);
  assert.equal(z.erledigtAm, T0 + 10);
});

test('Offene Karten: Abhak-Reihenfolge, bewertete fallen heraus, Wieder-Öffnen behält den Stand', () => {
  const [a, b] = ['AP1-12-1-1', 'AP1-1-1-1'];
  const kA = index.kartenJeSp.get(a);
  const kB = index.kartenJeSp.get(b);
  assert.deepEqual(offeneKarten(ableiten([], index, heute), index, 'AP1'), []);
  // b vor a abgehakt → b zuerst, jeweils in Karten-Reihenfolge
  const ev = [
    { t: T0, e: 'sp', id: b, an: true },
    { t: T0 + 1, e: 'sp', id: a, an: true },
  ];
  let s = ableiten(ev, index, heute);
  assert.deepEqual(offeneKarten(s, index, 'AP1'), [...kB, ...kA]);
  assert.deepEqual(offeneKarten(s, index, 'PB1'), []);
  // eine Karte bewertet → nicht mehr offen
  ev.push({ t: T0 + 2, e: 'karte', id: kB[0], n: 2 });
  s = ableiten(ev, index, heute);
  assert.deepEqual(offeneKarten(s, index, 'AP1'), [...kB.slice(1), ...kA]);
  // Stichpunkt wieder geöffnet: seine unbewerteten Karten sind nicht mehr offen, die bewertete behält Stufe und Termin
  ev.push({ t: T0 + 3, e: 'sp', id: b, an: false });
  s = ableiten(ev, index, heute);
  assert.deepEqual(offeneKarten(s, index, 'AP1'), kA);
  assert.equal(s.karten.get(kB[0]).stufe, 2);
  // Karten eines nicht abgehakten Stichpunkts dürfen trotzdem bewertet werden und laufen normal weiter
  const fremd = index.kartenJeSp.get('AP1-11-2-1')[0];
  s = ableiten([...ev, { t: T0 + 4, e: 'karte', id: fremd, n: 2 }], index, heute);
  assert.equal(s.karten.get(fremd).stufe, 2);
});

test('Alte Wiederholungs-Phasen: Ereignisse bleiben lesbar und behalten ihre Punkte', () => {
  const b = index.bloecke.get('AP1-2-1');
  const ev = b.sp.map((id) => ({ t: T0, e: 'sp', id, an: true }));
  const ohne = ableiten(ev, index, heute).xp;
  const s = ableiten([...ev, { t: T0 + TAG, e: 'wdh', id: b.id, p: 1 }], index, heute);
  assert.equal(s.xp, ohne + 15);
  assert.equal(Object.keys(blockZustand(s, b)).includes('faellig'), false);
});

test('Prüfungsrunde: jede Karte einmal in den letzten 6 Wochen, gleichmäßig verteilt', () => {
  const E = '2027-09-29';
  // ohne Termin oder rechtzeitig vor dem Fenster: unverändert
  assert.equal(mitPruefungsrunde('2027-10-20', '2027-08-06', null, 'x'), '2027-10-20');
  assert.equal(mitPruefungsrunde('2027-09-20', '2027-08-06', E, 'x'), '2027-09-20');
  // fiele nach Prüfung − 3: kommt im Fenster [E−41, E−3]
  const ids = [...index.karten.keys()].slice(0, 400);
  const tage = ids.map((id) => mitPruefungsrunde('2027-10-20', '2027-08-06', E, id));
  for (const t of tage) assert.ok(t >= tagPlus(E, -41) && t <= tagPlus(E, -3), t);
  assert.ok(new Set(tage).size > 30, 'verteilt über viele Tage');
  // schon im Fenster wiederholt: nichts mehr vor der Prüfung
  assert.equal(mitPruefungsrunde('2027-10-20', '2027-09-10', E, 'x'), '2027-10-20');
  // nach der Prüfung: unverändert
  assert.equal(mitPruefungsrunde('2027-12-20', '2027-10-01', E, 'x'), '2027-12-20');
  // in ableiten: eine Karte erreicht am 20.7.2027 Stufe 6 (75 Tage → 3.10., nach der Prüfung).
  // Ohne Termin bleibt es beim 3.10.; wird der Termin danach eingetragen, rückt sie ins Fenster.
  const id = ids[0];
  const ev = [];
  let tag = '2027-03-06';
  for (const abstand of [0, 3, 7, 16, 35, 75]) {
    tag = tagPlus(tag, abstand);
    ev.push({ t: datumAusTag(tag).getTime() + 10 * 3600000, e: 'karte', id, n: 2 });
  }
  assert.equal(tag, '2027-07-20');
  let s = ableiten(ev, index, tag);
  assert.equal(s.karten.get(id).stufe, 6);
  assert.equal(s.karten.get(id).faellig, '2027-10-03');
  s = ableiten([...ev, { t: datumAusTag('2027-07-21').getTime(), e: 'termin', r: 'AP1', d: E }], index, '2027-07-21');
  const f = s.karten.get(id).faellig;
  assert.ok(f >= tagPlus(E, -41) && f <= tagPlus(E, -3), f);
});

test('Problemkarten und gleiche Punkte für jede Kartenantwort', () => {
  const id = [...index.karten.keys()][0];
  const ev = Array.from({ length: PROBLEM_AB }, (_, i) => ({ t: T0 + i * TAG, e: 'karte', id, n: 0 }));
  let s = ableiten(ev.slice(0, -1), index, heute);
  assert.equal(istProblemkarte(s, id), false);
  s = ableiten(ev, index, heute);
  assert.equal(istProblemkarte(s, id), true);
  assert.equal(s.karten.get(id).fehl, PROBLEM_AB);
  assert.equal(kartenZustand(s, [id]).problem, 1);
  // Gewusst bringt nicht mehr Punkte als Nicht gewusst
  assert.equal(ableiten([{ t: T0, e: 'karte', id, n: 2 }], index, heute).xp, ableiten([{ t: T0, e: 'karte', id, n: 0 }], index, heute).xp);
});

test('XP: Abwählen nimmt die Punkte wieder weg, auch den Block-Bonus', () => {
  const id = 'AP1-1-1-1';
  let s = ableiten([{ t: T0, e: 'sp', id, an: true }, { t: T0 + 1, e: 'sp', id, an: false }], index, heute);
  assert.equal(s.xp, 0);
  s = ableiten([{ t: T0, e: 'sp', id, an: true }, { t: T0 + 1, e: 'sp', id, an: false }, { t: T0 + 2, e: 'sp', id, an: true }], index, heute);
  assert.equal(s.xp, 10);
  // ganzer Block: 10 je Stichpunkt + 20 Bonus; einen abwählen → −10 und −20
  const block = index.bloecke.get(index.sp.get(id).block);
  const an = block.sp.map((x, i) => ({ t: T0 + i, e: 'sp', id: x, an: true }));
  s = ableiten(an, index, heute);
  assert.equal(s.xp, block.sp.length * 10 + 20);
  s = ableiten([...an, { t: T0 + 100, e: 'sp', id, an: false }], index, heute);
  assert.equal(s.xp, (block.sp.length - 1) * 10);
  // Abwählen ist keine Lernhandlung: der Tag zählt nicht doppelt
  assert.equal(s.tage.get(tagVon(T0)).n, block.sp.length);
  // wieder fertig → Bonus wieder da, erste Abschluss-Zeit bleibt
  s = ableiten([...an, { t: T0 + 100, e: 'sp', id, an: false }, { t: T0 + 200, e: 'sp', id, an: true }], index, heute);
  assert.equal(s.xp, block.sp.length * 10 + 20);
  assert.equal(s.blockErledigtAm.get(block.id), T0 + block.sp.length - 1);
});

test('Lernkarten: Stufen und Fälligkeit', () => {
  assert.equal(naechsteStufe(0, 2), 2);
  assert.equal(naechsteStufe(1, 2), 2);
  assert.equal(naechsteStufe(3, 2), 4);
  assert.equal(naechsteStufe(6, 2), 6);
  assert.equal(naechsteStufe(0, 1), 1);
  assert.equal(naechsteStufe(4, 1), 3);
  assert.equal(naechsteStufe(5, 0), 0);
  const id = [...index.karten.keys()][0];
  let s = ableiten([{ t: T0, e: 'karte', id, n: 2 }], index, heute);
  assert.equal(s.karten.get(id).stufe, 2);
  assert.equal(s.karten.get(id).faellig, tagPlus(heute, KARTEN_ABSTAND[2]));
  s = ableiten([{ t: T0, e: 'karte', id, n: 0 }], index, heute);
  assert.equal(s.karten.get(id).faellig, heute);
  assert.equal(kartenZustand(s, [id]).faellig, 1);
  // unbekannte Karte wird übersprungen
  s = ableiten([{ t: T0, e: 'karte', id: 'GIBT-ES-NICHT', n: 2 }], index, heute);
  assert.equal(s.karten.size, 0);
});

test('Lernkarten: vorzeitig „Gewusst“ steigt nicht auf, erst nach Ablauf des Abstands', () => {
  const id = [...index.karten.keys()][0];
  // Sechsmal am selben Tag gewusst: bleibt auf Stufe 2 (3 Tage), nicht „sicher“
  const gleicherTag = Array.from({ length: 6 }, (_, i) => ({ t: T0 + i * 60000, e: 'karte', id, n: 2 }));
  let s = ableiten(gleicherTag, index, heute);
  assert.equal(s.karten.get(id).stufe, 2);
  assert.equal(s.karten.get(id).faellig, tagPlus(heute, 3));
  assert.equal(s.karten.get(id).n, 6);
  // Nach drei Tagen fällig: jetzt eine Stufe höher
  s = ableiten([...gleicherTag, { t: T0 + 3 * TAG, e: 'karte', id, n: 2 }], index, heute);
  assert.equal(s.karten.get(id).stufe, 3);
  // Vorzeitig nicht gewusst oder unsicher zählt dagegen sofort
  s = ableiten([...gleicherTag, { t: T0 + TAG, e: 'karte', id, n: 0 }], index, heute);
  assert.equal(s.karten.get(id).stufe, 0);
  s = ableiten([...gleicherTag, { t: T0 + TAG, e: 'karte', id, n: 1 }], index, heute);
  assert.equal(s.karten.get(id).stufe, 1);
});

test('Ein kaputtes Ereignis wird übersprungen, statt die Auswertung abzubrechen', () => {
  const id = [...index.karten.keys()][0];
  const sp = [...index.sp.keys()][0];
  const s = ableiten(
    [
      { t: T0, e: 'pruefung', teil: 'AP1', max: 10, p: 5, sp: { [sp]: 1 } },
      { t: T0 + 1, e: 'pruefung', teil: 'AP1', max: 10, p: 5, sp: null },
      { t: T0 + 2, e: 'karte', id, n: 2 },
    ],
    index,
    heute,
  );
  assert.equal(s.pruefungen.length, 2);
  assert.equal(s.karten.get(id).stufe, 2);
});

test('Lernserie zählt bis gestern weiter, bricht bei Lücke ab', () => {
  const tage = new Map([
    [tagPlus(heute, -1), { xp: 5, n: 1 }],
    [tagPlus(heute, -2), { xp: 5, n: 1 }],
    [tagPlus(heute, -4), { xp: 5, n: 1 }],
  ]);
  assert.deepEqual(serieBerechnen(tage, heute), { aktuell: 2, beste: 2, heuteAktiv: false });
  tage.set(heute, { xp: 1, n: 1 });
  assert.equal(serieBerechnen(tage, heute).aktuell, 3);
  assert.equal(serieBerechnen(tage, tagPlus(heute, 2)).aktuell, 0);
});

test('Ränge: erster Rang Hello World, aufsteigend', () => {
  assert.equal(RAENGE[0].name, 'Hello World');
  assert.equal(rangFuer(0).name, 'Hello World');
  for (let i = 1; i < RAENGE.length; i++) assert.ok(RAENGE[i].ab > RAENGE[i - 1].ab);
  assert.equal(rangFuer(RAENGE[3].ab).index, 3);
  assert.equal(rangFuer(999999).naechster, null);
});

test('Heute im Fokus: PB1 – angefangener Block vor offenem Thema; offene Karten werden gezählt', () => {
  const [fertig, angefangen] = index.raeume.get('PB1').bloeckeListe.filter((b) => b.sp.length > 1);
  const ev = [...fertig.sp.map((id) => ({ t: T0 - 3 * TAG, e: 'sp', id, an: true })), { t: T0, e: 'sp', id: angefangen.sp[0], an: true }];
  let f = heuteImFokus(ableiten(ev, index, heute), index, 'PB1');
  assert.equal(f.haupt.art, 'weiter');
  assert.equal(f.haupt.block.id, angefangen.id);
  assert.ok(!f.weitere.some((v) => v.block.id === fertig.id));
  const erwartet = [...fertig.sp, angefangen.sp[0]].reduce((n, id) => n + (index.kartenJeSp.get(id) ?? []).length, 0);
  assert.equal(f.offen, erwartet);
  f = heuteImFokus(ableiten([], index, heute), index, 'PB1');
  assert.equal(f.haupt.art, 'neu');
  // Ohne Lernstand: der Block mit dem wichtigsten Stichpunkt (Reihenfolge-Wert), dann der mit der größeren Summe
  const wichtigste = [...index.raeume.get('PB1').bloeckeListe].sort((a, b) => blockVergleich(blockWert(a, index), blockWert(b, index)))[0];
  assert.equal(f.haupt.block.id, wichtigste.id);
});

test('Heute im Fokus: AP1 folgt genau der Lernreihenfolge, auch wenn Blöcke angefangen sind', () => {
  const reihe = [...index.sp.values()].filter((s) => s.raum === 'AP1').sort((a, b) => a.rang - b.rang);
  let f = heuteImFokus(ableiten([], index, heute), index, 'AP1');
  assert.deepEqual([f.haupt, ...f.weitere].map((v) => v.sp.id), reihe.slice(0, 4).map((s) => s.id));
  // Thema 1 und 3 abgehakt, dazu eins weit hinten: als Nächstes 2, dann 4, 5, 6
  const ev = [0, 2, 60].map((i, n) => ({ t: T0 + n, e: 'sp', id: reihe[i].id, an: true }));
  f = heuteImFokus(ableiten(ev, index, heute), index, 'AP1');
  assert.deepEqual([f.haupt, ...f.weitere].map((v) => v.sp.id), [1, 3, 4, 5].map((i) => reihe[i].id));
});

test('Tempo bis zur Prüfung', () => {
  const s = ableiten([{ t: T0, e: 'termin', r: 'AP1', d: tagPlus(heute, 70) }], index, heute);
  const t = tempo(s, index, 'AP1');
  assert.equal(t.offen, 110);
  assert.equal(t.jeWoche, 11);
});

test('Sicherung: erstellen, lesen, Versionsprüfung, Zusammenführen', () => {
  const ev = [
    { t: T0, e: 'sp', id: 'AP1-1-1-1', an: true },
    { t: T0 + 1, e: 'karte', id: 'x', n: 2 },
  ];
  const text = JSON.stringify(sicherungErstellen(ev, new Date(T0)));
  assert.deepEqual(sicherungLesen(text).ereignisse, ev);
  assert.throws(() => sicherungLesen('kein json'), SicherungsFehler);
  assert.throws(() => sicherungLesen(JSON.stringify({ format: FORMAT + 1, ereignisse: [] })), /neueren Version/);
  assert.throws(() => sicherungLesen(JSON.stringify({ app: 'Fremd', format: 1, ereignisse: [] })), SicherungsFehler);
  // kaputte Einträge werden entfernt
  assert.equal(migriere({ format: 1, ereignisse: [{ t: 'x', e: 'sp' }, { t: 1, e: 'unbekannt' }, ...ev] }).ereignisse.length, 2);
  // Zusammenführen ohne Doppel
  assert.equal(zusammenfuehren(ev, [...ev, { t: T0 + 5, e: 'fokus', min: 25 }]).length, 3);
});

test('Speicher: beschädigter Stand wird beiseitegelegt statt überschrieben', () => {
  const daten = new Map();
  const speicher = { getItem: (k) => daten.get(k) ?? null, setItem: (k, v) => daten.set(k, v) };
  speichern([{ t: 1, e: 'sp', id: 'A', an: true }], speicher);
  assert.equal(laden(speicher).ereignisse.length, 1);
  daten.set('lernstudio.lernstand', '{kaputt');
  const r = laden(speicher);
  assert.equal(r.ereignisse.length, 0);
  assert.ok(r.fehler);
  assert.ok([...daten.keys()].some((k) => k.includes('defekt')));
  // und lässt sich zum Retten wieder abrufen
  const mitListe = { ...speicher, get length() { return daten.size; }, key: (i) => [...daten.keys()][i] };
  const defekt = defekteStaende(mitListe);
  assert.equal(defekt.length, 1);
  assert.equal(defekt[0].text, '{kaputt');
});

test('Router: kaputte Prozent-Kodierung im Link verhindert den Start nicht', () => {
  assert.deepEqual(leseRoute('#/ap1/trainer/%E0'), { raum: 'AP1', bereich: 'trainer', unter: '%E0', params: {} });
  assert.equal(leseRoute('#/pb2/trainer/sql%20labor').unter, 'sql labor');
});

// Offen: Diese Rechen- und Schreib-Stichpunkte haben noch keinen Trainer, der auf sie verweist.
const OHNE_TRAINER = new Set(['AP1-2-3-3', 'AP1-6-1-5', 'PB1-7-1-2', 'PB2-1-1-3', 'PB2-2-1-4', 'PB2-5-1-5']);

test('Trainer-Zuordnung: jeder Stichpunkt außer „Wissen" wird geübt; SQL nur in PB2', () => {
  for (const sp of index.sp.values()) {
    if (sp.art === 'Wissen' || OHNE_TRAINER.has(sp.id)) continue;
    assert.ok(uebungenFuer(sp.id).length > 0, `${sp.id} ${sp.titel} hat keinen Trainer`);
  }
  for (const t of TRAINER) for (const m of t.modi) for (const id of m.sp) assert.ok(index.sp.has(id), `${t.id}/${m.id}: ${id} unbekannt`);
  assert.ok(!trainerIn('AP1').some((t) => t.id === 'sql'));
  assert.ok(trainerIn('PB2').some((t) => t.id === 'sql'));
  assert.ok(!trainerIn('PB1').some((t) => t.id === 'subnetz'));
  assert.ok(!trainerIn('PB2').some((t) => t.id === 'subnetz'));
  assert.deepEqual(
    trainerIn('WISO').map((t) => t.id),
    ['kaufmaennisch'],
  );
  assert.deepEqual(
    modiIn(TRAINER.find((t) => t.id === 'kaufmaennisch'), 'WISO').map((m) => m.id),
    ['sv', 'gewinn', 'kennzahlen'],
  );
});

