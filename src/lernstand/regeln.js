// Alle Lernregeln an einer Stelle: Wiederholungs-Abstände, Kartenplanung, Punkte, Ränge.
// Die Hilfe-Seite liest dieselben Werte, damit Erklärung und Verhalten nie auseinanderlaufen.

import { tagPlus } from './zeit.js';

// Lernkarten: Abstand in Tagen je Stufe. Stufe 0 = neu oder vergessen.
// (Die früheren Wiederholungs-Phasen eines Blocks gibt es nicht mehr. Alte Ereignisse `wdh` bleiben lesbar,
// ihre Punkte bleiben gebucht; geplant wird nur noch über die Karten.)
export const KARTEN_ABSTAND = [0, 1, 3, 7, 16, 35, 75];
export const KARTEN_MAX_STUFE = KARTEN_ABSTAND.length - 1;
// Ab dieser Stufe gilt eine Karte als „sicher" (sie hat mindestens eine Woche Abstand gehalten).
export const KARTE_SICHER_AB = 3;

// Prüfungsrunde: Ist ein Prüfungstermin eingetragen, kommt jede Karte in den letzten PRUEFUNG_FENSTER Tagen
// vor der Prüfung einmal dran – spätestens PRUEFUNG_PUFFER Tage vorher, gleichmäßig über das Fenster verteilt.
export const PRUEFUNG_FENSTER = 42;
export const PRUEFUNG_PUFFER = 3;

// Nach einer Pause: Sind mehr Karten fällig als das, kommen die jüngsten (niedrigste Stufe) zuerst.
export const RUECKSTAU_AB = 150;

// So oft „nicht gewusst“, dann gilt eine Karte als Problemkarte.
export const PROBLEM_AB = 4;

// Aufgaben: Neu gebaute Themen (Feld `aufgabenWdh`) werden nach dem Abhaken nicht nur mit Karten, sondern auch mit
// Aufgaben wiederholt. Abstand in Tagen je Stufe; Stufe 0 = gerade gelernt oder zuletzt danebengegangen.
export const AUFGABEN_ABSTAND = [2, 8, 21, 45, 75];
// Solange einer Aussage noch der Nachweis für „Sitzt“ fehlt, wächst der Abstand höchstens bis zu dieser Stufe (21 Tage).
// Sonst käme ein Thema mit vielen Aussagen auch ohne einen einzigen Fehler erst nach über einem Jahr zum Sitzen.
export const STUFE_BIS_NACHWEIS = 2;
// Eine Aufgabe gilt ab diesem Anteil der Punkte als geschafft.
export const AUFGABE_GESCHAFFT_AB = 0.8;
// Abhaken heißt „gelernt“. „Sitzt“ gibt es erst, wenn jede Aussage des Themas in einer geschafften Aufgabe vorkam, die
// mindestens so viele Tage nach dem Abhaken liegt, und nichts mehr wackelt. Ging eine Aufgabe daneben, brauchen ihre
// Aussagen einen neuen Nachweis, wieder mit so vielen Tagen Abstand.
export const SITZT_NACH = 7;
// Meldet die KI-Sitzung „wackelt“: Karten der Aussage und die nächste Aufgabe kommen nach so vielen Tagen.
export const WACKELT_IN = 1;

export const NOTE = { NICHT: 0, UNSICHER: 1, GEWUSST: 2 };

export function naechsteStufe(stufe, note) {
  // Von Stufe 0 (neu oder zuletzt nicht gewusst) springt „Gewusst" auf Stufe 2 (3 Tage),
  // damit es sich von „Unsicher" (Stufe 1, morgen) unterscheidet.
  if (note === NOTE.GEWUSST) return Math.min(stufe === 0 ? 2 : stufe + 1, KARTEN_MAX_STUFE);
  if (note === NOTE.UNSICHER) return Math.max(1, stufe - 1);
  return 0;
}

// Schreibt den Aufgaben-Plan eines Themas nach einer Aufgabe fort.
// p: { stufe, roh, faellig, basis, sitzt, daneben, belegt, neuAb, n, ok, zuletzt }
//   basis = Tag des Abhakens · belegt: Können-ID → Tag des Nachweises · neuAb: Können-ID → Tag des letzten Fehlversuchs
// ks: Können-IDs, die diese Aufgabe prüft. Leer bei Zufallsaufgaben und Probeprüfungen: Sie zählen für den nächsten
// Termin, belegen aber keine Aussage. `sitzt` setzt der Aufrufer danach mit `sitztNachweis`.
export function nachAufgabe(p, tag, geschafft, ks = []) {
  p.n += 1;
  p.zuletzt = tag;
  p.daneben = !geschafft;
  if (!geschafft) {
    for (const k of ks) {
      p.belegt.delete(k);
      p.neuAb.set(k, tag);
    }
    return Object.assign(p, { stufe: 0, roh: tagPlus(tag, AUFGABEN_ABSTAND[0]) });
  }
  p.ok += 1;
  for (const k of ks) if (tag >= nachweisAb(p, k)) p.belegt.set(k, tag);
  if (tag >= p.faellig) aufstieg(p, tag);
  return p;
}

// Vorzeitig geschafft: kein Aufstieg (wie bei den Karten), außer das Thema sitzt mit dieser Aufgabe zum ersten Mal.
export function aufstieg(p, tag) {
  p.stufe = Math.min(p.stufe + 1, AUFGABEN_ABSTAND.length - 1);
  p.roh = tagPlus(tag, AUFGABEN_ABSTAND[p.stufe]);
}

// Noch kein „Sitzt“: Der Abstand bleibt bei höchstens STUFE_BIS_NACHWEIS
export function deckeln(p, tag) {
  if (p.sitzt || p.stufe <= STUFE_BIS_NACHWEIS) return;
  const roh = tagPlus(tag, AUFGABEN_ABSTAND[STUFE_BIS_NACHWEIS]);
  Object.assign(p, { stufe: STUFE_BIS_NACHWEIS, roh: roh < p.roh ? roh : p.roh });
}

// Ab diesem Tag zählt eine geschaffte Aufgabe als Nachweis für die Aussage
export const nachweisAb = (p, k) => tagPlus(p.neuAb.get(k) ?? p.basis, SITZT_NACH);

// Welche Aussagen fehlen noch für „Sitzt“? aussagen: alle Können-IDs des Themas · wackelt: Map oder Set
export const offeneNachweise = (p, aussagen, wackelt) => aussagen.filter((k) => !p.belegt.has(k) || wackelt.has(k));

// Fester, gleichmäßig verteilter Wert je Karte (für die Verteilung im Prüfungsfenster)
function streuwert(id, n) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return h % n;
}

// Wendet die Prüfungsrunde auf einen geplanten Termin an. Tage als 'JJJJ-MM-TT'.
// roh: Termin nach der Leiter · zuletzt: Tag der letzten Antwort · pruefung: Prüfungstag oder null.
// Fiele die Karte erst nach „Prüfung − Puffer“ und war sie im Fenster noch nicht dran, kommt sie
// stattdessen an einem festen Tag im Fenster (aber frühestens am Tag nach der letzten Antwort).
export function mitPruefungsrunde(roh, zuletzt, pruefung, id) {
  if (!pruefung || zuletzt >= pruefung) return roh;
  const spaetestens = tagPlus(pruefung, -PRUEFUNG_PUFFER);
  if (roh <= spaetestens) return roh;
  if (zuletzt >= tagPlus(pruefung, -PRUEFUNG_FENSTER)) return roh; // im Fenster schon dran gewesen
  const tag = tagPlus(spaetestens, -streuwert(id, PRUEFUNG_FENSTER - PRUEFUNG_PUFFER));
  const morgen = tagPlus(zuletzt, 1);
  return tag > morgen ? tag : morgen;
}

// Erfahrungspunkte je Lernhandlung
export const XP = {
  stichpunkt: 10,
  blockGeschafft: 20,
  wiederholung: 15, // nur noch für alte Ereignisse der früheren Wiederholungs-Phasen
  // Jede Kartenantwort zählt gleich – die Bewertung soll ehrlich sein, nicht lohnend.
  karte: [1, 1, 1],
  aufgabeRichtig: 5,
  aufgabeVersucht: 1,
  fokusJeMinuten: 2, // 1 Punkt je 2 Minuten
  pruefung: 40, // abgeschlossene Probeprüfung
};

export const RAENGE = [
  { name: 'Hello World', ab: 0, text: 'Der erste Schritt ist gemacht.' },
  { name: 'Bit-Schubser', ab: 150, text: 'Die ersten Bits sitzen an ihrem Platz.' },
  { name: 'Byte-Bändiger', ab: 400, text: 'Acht Bits, ein Gedanke.' },
  { name: 'Bug-Jäger', ab: 800, text: 'Fehler haben bei dir keine Chance mehr.' },
  { name: 'Script-Schreiber', ab: 1400, text: 'Wiederkehrendes erledigst du automatisch.' },
  { name: 'Junior Developer', ab: 2200, text: 'Du lieferst – Stück für Stück.' },
  { name: 'Code-Reviewer', ab: 3200, text: 'Du siehst, was anderen entgeht.' },
  { name: 'Full Stack', ab: 4500, text: 'Von der Datenbank bis zur Oberfläche.' },
  { name: 'Sysadmin', ab: 6000, text: 'Netz, Server, Sicherheit – alles im Griff.' },
  { name: 'Senior Developer', ab: 8000, text: 'Erfahrung, die man merkt.' },
  { name: 'Software-Architekt', ab: 10500, text: 'Du denkst in Systemen.' },
  { name: 'Root User', ab: 13500, text: 'Voller Zugriff. Auf alles.' },
  { name: 'Kernel-Hacker', ab: 17000, text: 'Tiefer geht es nicht.' },
];

export function rangFuer(xp) {
  let index = 0;
  for (let i = 0; i < RAENGE.length; i++) if (xp >= RAENGE[i].ab) index = i;
  const rang = RAENGE[index];
  const naechster = RAENGE[index + 1] ?? null;
  const anteil = naechster ? (xp - rang.ab) / (naechster.ab - rang.ab) : 1;
  return { index, ...rang, naechster, anteil };
}
