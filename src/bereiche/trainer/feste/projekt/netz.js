// Bausteine für Netzplan- und Gantt-Aufgaben (P3, P4). Format der Aufgaben: ../../modellieren/README.md.
//
// Vorgangsliste: V('A', 'Kickoff', 2), V('B', 'Anforderungen aufnehmen', 5, 'A'), V('E', 'Testen', 3, 'C', 'D')
// Felder für `netzplan`: gegeben (Knoten komplett vorgegeben), werte (einzelne vorgegebene Werte wie 'C.faz'),
// falsch (absichtlich falscher Wert, z. B. { 'D.saz': 7 }), leer (Knoten ohne Namen und Dauer: { G: '1' } zeigt [1]).

import { berechne } from '../../netzplan/plan.js';

export const V = (id, name, dauer, ...vorgaenger) => ({ id, name, dauer, vorgaenger });
export const WERTE = ['faz', 'fez', 'gp', 'fp', 'saz', 'sez'];
const NAME = { faz: 'FAZ', fez: 'FEZ', saz: 'SAZ', sez: 'SEZ', gp: 'GP', fp: 'FP' };

export const plan = berechne;

// Alle Werte eines Plans: { 'C.faz': 6, … }, dazu dauer und weg
export function werteVon(vorgaenge) {
  const p = berechne(vorgaenge);
  const w = { dauer: p.dauer, weg: p.kritisch.map((x) => x.join('-')).join(' / ') };
  for (const v of p.vorgaenge) for (const x of WERTE) w[`${v.id}.${x}`] = v[x];
  return w;
}

// Eingabefelder direkt im Netzplan. welche: ['C.faz', 'D'] – ein Buchstabe allein steht für alle sechs Werte des Knotens.
export function imNetz(vorgaenge, welche) {
  const w = werteVon(vorgaenge);
  return welche
    .flatMap((x) => (x.includes('.') ? [x] : WERTE.map((y) => `${x}.${y}`)))
    .map((id) => ({ id, label: `${id.split('.')[0]} ${NAME[id.split('.')[1]]}`, typ: 'zahl', erwartet: w[id], stellen: 0, imBild: true }));
}

// Vorgangsliste als Tabelle
export const liste = (vorgaenge, einheit = 'Tagen') => ({
  kopf: ['Vorgang', 'Beschreibung', `Dauer in ${einheit}`, 'Vorgänger'],
  zeilen: vorgaenge.map((v) => [v.id, v.name, String(v.dauer), v.vorgaenger.join(', ') || '–']),
});

// Kritischer Weg als Textfeld: „A-B-D“, „A – B – D“, „ABD“ und „A, B, D“ zählen
export function wegFeld(vorgaenge, id = 'weg', label = 'Kritischer Weg (z. B. A-C-F)') {
  const wege = berechne(vorgaenge).kritisch;
  if (wege.length !== 1) throw new Error('wegFeld braucht genau einen kritischen Weg');
  const w = wege[0];
  return { id, label, typ: 'text', erwartet: w.join('-'), erlaubt: ['-', ' - ', '–', ' – ', '', ' ', ', ', ',', ' → ', '→', ' -> ', '->'].map((t) => w.join(t)) };
}
