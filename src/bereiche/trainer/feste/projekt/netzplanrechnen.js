// Feste Aufgaben zu P3 Netzplan (AP1-15-2-1). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
//
// Netzpläne zeichnet die App aus dem Feld `netzplan`, Bausteine in ./netz.js. `erwartet` kommt von dort (vorwärts und rückwärts
// gerechnet), `probe` rechnet auf einem anderen Weg: Sie zählt alle Wege durch den Plan auf und vergleicht ihre Längen.

import { V, imNetz, liste, werteVon, wegFeld } from './netz.js';
import { f, imBlatt, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-15-2-1';
const RAUM = ['AP1'];

const FORMELN = '**Hinweis:** GP = SAZ − FAZ oder SEZ − FEZ. FP = FAZ des Nachfolgers − FEZ des Vorgangs.';

// ---------- Probe: alle Wege vom Start zum Ende ----------

const folgt = (vs, id) => vs.filter((v) => v.vorgaenger.includes(id)).map((v) => v.id);
function alleWege(vs) {
  const weiter = (weg) => {
    const n = folgt(vs, weg.at(-1));
    return n.length ? n.flatMap((id) => weiter([...weg, id])) : [weg];
  };
  return vs.filter((v) => !v.vorgaenger.length).flatMap((v) => weiter([v.id]));
}
function ausWegen(vs) {
  const dauer = Object.fromEntries(vs.map((v) => [v.id, v.dauer]));
  const summe = (ids) => ids.reduce((n, id) => n + dauer[id], 0);
  const wege = alleWege(vs);
  const ende = Math.max(...wege.map(summe));
  const laengste = wege.filter((w) => summe(w) === ende);
  if (laengste.length !== 1) throw new Error('mehr als ein kritischer Weg');
  const durch = (id) => wege.filter((w) => w.includes(id));
  const davor = (id) => Math.max(...durch(id).map((w) => summe(w.slice(0, w.indexOf(id)))));
  const danach = (id) => Math.max(...durch(id).map((w) => summe(w.slice(w.indexOf(id) + 1))));
  const w = { dauer: ende, weg: laengste[0].join('-') };
  for (const { id } of vs) {
    w[`${id}.faz`] = davor(id);
    w[`${id}.fez`] = davor(id) + dauer[id];
    w[`${id}.sez`] = ende - danach(id);
    w[`${id}.saz`] = ende - danach(id) - dauer[id];
    w[`${id}.gp`] = ende - Math.max(...durch(id).map(summe));
    w[`${id}.fp`] = (folgt(vs, id).length ? Math.min(...folgt(vs, id).map(davor)) : ende) - davor(id) - dauer[id];
  }
  return w;
}
// Nur die Werte, die als Feld im Netzplan stehen
const nurFelder = (vs, felder) => {
  const w = ausWegen(vs);
  return Object.fromEntries(felder.map((x) => [x.id, w[x.id]]));
};
const mitDauer = (vs, neu) => vs.map((v) => (v.id in neu ? { ...v, dauer: neu[v.id] } : v));

// ---------- Rechenweg für die Lösung ----------

const mitWert = (ids, w, x) => ids.map((id) => `${id} (${w[`${id}.${x}`]})`).join(', ').replace(/, (?=[^,]*$)/, ' und ');
function vorwaerts(vs) {
  const w = werteVon(vs);
  return [
    '**Vorwärts**, FEZ = FAZ + Dauer:',
    ...vs.map((v) => `${v.id}: ${v.vorgaenger.length > 1 ? `Vorgänger ${mitWert(v.vorgaenger, w, 'fez')}, der größte FEZ zählt. ` : ''}FAZ ${w[`${v.id}.faz`]}, FEZ ${w[`${v.id}.faz`]} + ${v.dauer} = ${w[`${v.id}.fez`]}`),
  ];
}
function rueckwaerts(vs) {
  const w = werteVon(vs);
  return [
    `**Rückwärts**, SAZ = SEZ − Dauer. Beim letzten Vorgang ist SEZ = FEZ = ${w.dauer}:`,
    ...[...vs].reverse().map((v) => {
      const n = folgt(vs, v.id);
      return `${v.id}: ${n.length > 1 ? `Nachfolger ${mitWert(n, w, 'saz')}, der kleinste SAZ zählt. ` : ''}SEZ ${w[`${v.id}.sez`]}, SAZ ${w[`${v.id}.sez`]} − ${v.dauer} = ${w[`${v.id}.saz`]}`;
    }),
  ];
}
function puffer(vs, ids = vs.map((v) => v.id)) {
  const w = werteVon(vs);
  return [
    '**Puffer:**',
    ...ids.filter((id) => w[`${id}.gp`]).map((id) => {
      const n = folgt(vs, id);
      const x = Math.min(...n.map((m) => w[`${m}.faz`]));
      return `${id}: GP = ${w[`${id}.saz`]} − ${w[`${id}.faz`]} = ${w[`${id}.gp`]}. ${n.length > 1 ? `Nachfolger ${mitWert(n, w, 'faz')}, der kleinste FAZ zählt. ` : ''}FP = ${x} − ${w[`${id}.fez`]} = ${w[`${id}.fp`]}`;
    }),
    'Alle anderen Vorgänge haben GP 0 und FP 0.',
  ];
}
const kritisch = (vs) => {
  const w = werteVon(vs);
  const d = w.weg.split('-').map((id) => vs.find((v) => v.id === id).dauer);
  return `**Kritischer Weg** (überall GP 0): **${w.weg}**. Kontrolle: ${d.join(' + ')} = ${w.dauer}, das ist die Projektdauer.`;
};

// ---------- Pläne ----------

const FREIBAD = [
  V('A', 'Bedarf klären', 3),
  V('B', 'Kassen liefern lassen', 8, 'A'),
  V('C', 'Strom und Netzwerk legen', 5, 'A'),
  V('D', 'Tarife festlegen', 2, 'A'),
  V('E', 'Kassen aufstellen', 2, 'B', 'C'),
  V('F', 'Preistafel drucken lassen', 5, 'D'),
  V('G', 'Tarife einprogrammieren', 3, 'D', 'E'),
  V('H', 'Personal informieren', 1, 'D'),
  V('I', 'Probebetrieb', 2, 'F', 'G', 'H'),
];
const MUSEUM = [
  V('A', 'Auftaktgespräch', 2),
  V('B', 'Standorte festlegen', 6, 'A'),
  V('C', 'Texte und Bilder sammeln', 18, 'A'),
  V('D', 'Halterungen bauen', 4, 'B'),
  V('E', 'Seitenvorlagen gestalten', 14, 'B'),
  V('F', 'Halterungen montieren', 7, 'D'),
  V('G', 'Inhalte einpflegen', 10, 'C', 'E'),
  V('H', 'Zeitsteuerung einrichten', 5, 'E'),
  V('I', 'Bildschirme anschließen', 3, 'F'),
  V('J', 'Test und Übergabe', 4, 'G', 'H', 'I'),
];
const KLETTERHALLE = [
  V('A', 'Anforderungen aufnehmen', 2),
  V('B', 'Anbieter vergleichen', 4, 'A'),
  V('C', 'Kursdaten bereinigen', 6, 'A'),
  V('D', 'System bestellen', 1, 'B'),
  V('E', 'Testzugang einrichten', 2, 'D'),
  V('F', 'Kasse anbinden', 7, 'D'),
  V('G', 'Kursdaten übernehmen', 3, 'C', 'E'),
  V('H', 'Kundeninfo schreiben', 2, 'E'),
  V('I', 'Gesamttest', 3, 'F', 'G'),
  V('J', 'Team schulen', 2, 'G'),
  V('K', 'Freischaltung', 1, 'H', 'I', 'J'),
];
const GAERTNEREI = [
  V('A', 'Begehung', 2),
  V('B', 'Messpunkte festlegen', 3, 'A'),
  V('C', 'Sensoren vorbereiten', 9, 'B'),
  V('D', 'Funkstrecke testen', 4, 'B'),
  V('E', 'Datenbank anlegen', 5, 'A'),
  V('F', 'Empfänger montieren', 6, 'D'),
  V('G', 'Sensoren anbringen', 4, 'C', 'F'),
  V('H', 'Anzeige programmieren', 8, 'E'),
  V('I', 'Messwerte einlesen', 3, 'E', 'G'),
  V('J', 'Abnahme', 2, 'H', 'I'),
];
const RATHAUS = [
  V('A', 'Bestand aufnehmen', 3),
  V('B', 'Rufnummernplan erstellen', 2, 'A'),
  V('C', 'Telefone liefern lassen', 10, 'A'),
  V('D', 'Netzwerkdosen prüfen', 5, 'A'),
  V('E', 'Anlage konfigurieren', 5, 'B'),
  V('F', 'Telefone anschließen', 3, 'C', 'D'),
  V('G', 'Ansagen aufspielen', 1, 'E'),
  V('H', 'Testanrufe', 2, 'E', 'F'),
  V('I', 'Umschaltung', 1, 'G', 'H'),
];
const LERNLABOR = [
  V('A', 'Raumplan zeichnen', 2),
  V('B', 'Kabel verlegen', 6, 'A'),
  V('C', 'Tische aufbauen', 5, 'A'),
  V('D', 'Switch einbauen', 2, 'B'),
  V('E', 'Rechner aufstellen', 4, 'B', 'C'),
  V('F', 'Beamer montieren', 3, 'B'),
  V('G', 'Netzwerk testen', 2, 'D', 'E'),
  V('H', 'Software verteilen', 7, 'G'),
  V('I', 'Anleitung schreiben', 5, 'D'),
  V('J', 'Übergabe', 1, 'F', 'H', 'I'),
];
const PARKHAUS = [
  V('A', 'Planung', 2),
  V('B', 'Kartenmotiv entwerfen', 3, 'A'),
  V('C', 'Kartenleser liefern lassen', 7, 'A'),
  V('D', 'Kundendaten prüfen', 4, 'A'),
  V('E', 'Karten drucken', 5, 'B'),
  V('F', 'Hinweisschilder herstellen', 3, 'B'),
  V('G', 'Kartenleser einbauen', 4, 'C'),
  V('H', 'Karten zuordnen', 2, 'D', 'E'),
  V('I', 'Schranken anbinden', 3, 'G'),
  V('J', 'Probelauf', 2, 'F', 'H', 'I'),
];
const PFLEGEDIENST = [
  V('A', 'Auftrag besprechen', 2),
  V('B', 'Geräteverwaltung einrichten', 6, 'A'),
  V('C', 'Kurzanleitung schreiben', 3, 'A'),
  V('D', 'Tablets auspacken', 3, 'A'),
  V('E', 'SIM-Karten freischalten', 4, 'A'),
  V('F', 'Tablets registrieren', 5, 'B', 'D'),
  V('G', 'SIM-Karten einsetzen', 2, 'D', 'E'),
  V('H', 'Pflege-App verteilen', 4, 'F'),
  V('I', 'Hüllen anbringen', 1, 'G'),
  V('J', 'Ausgabe mit Einweisung', 3, 'C', 'H', 'I'),
];
const HOFLADEN = [
  V('A', 'Konzept', 1),
  V('B', 'Kasse liefern lassen', 9, 'A'),
  V('C', 'Artikelliste erfassen', 4, 'A'),
  V('D', 'Barcodes drucken', 2, 'C'),
  V('E', 'Regale beschriften', 3, 'D'),
  V('F', 'Kasse einrichten', 2, 'B', 'C'),
  V('G', 'Kamera montieren', 2, 'A'),
  V('H', 'Testeinkauf', 1, 'E', 'F', 'G'),
];
const MUSIKSCHULE = [
  V('A', 'Kursangebot klären', 3),
  V('B', 'Plattform auswählen', 4, 'A'),
  V('C', 'Lehrvideos drehen', 9, 'A'),
  V('D', 'Plattform einrichten', 3, 'B'),
  V('E', 'Videos schneiden', 4, 'C'),
  V('F', 'Noten einscannen', 5, 'A'),
  V('G', 'Kurse anlegen', 4, 'D'),
  V('H', 'Videos hochladen', 2, 'D', 'E'),
  V('I', 'Noten verlinken', 1, 'F', 'G'),
  V('J', 'Probeunterricht', 2, 'H', 'I'),
];
const FEUERWEHR = [
  V('A', 'Einweisung vor Ort', 1),
  V('B', 'Montageort festlegen', 2, 'A'),
  V('C', 'Kabel ziehen', 6, 'B'),
  V('D', 'Monitore vorbereiten', 3, 'B'),
  V('E', 'Zugang zur Leitstelle klären', 5, 'A'),
  V('F', 'Monitore aufhängen', 4, 'C', 'D'),
  V('G', 'Rechner aufsetzen', 4, 'D'),
  V('H', 'Schnittstelle einrichten', 2, 'E', 'G'),
  V('I', 'Anzeige gestalten', 1, 'G'),
  V('J', 'Probealarm', 2, 'F', 'H', 'I'),
  V('K', 'Protokoll übergeben', 1, 'J'),
];

const alle = (vs, werte, ohne = []) => vs.filter((v) => !ohne.includes(v.id)).flatMap((v) => werte.map((w) => `${v.id}.${w}`));
const knoten = (nr, optionen, erwartet) => wahl(`k${nr}`, `Welcher Vorgang gehört in den Knoten [${nr}]?`, optionen, erwartet);

// Felder, die im Netzplan stehen
const F_FREIBAD = imNetz(FREIBAD, ['C.gp', 'C.fp', 'C.saz', 'C.sez', 'D.gp', 'D.fp', 'D.saz', 'D.sez', 'E', 'F', 'G', 'H', 'I']);
const F_MUSEUM = imNetz(MUSEUM, ['D.fez', 'D.gp', 'D.fp', 'D.saz', 'D.sez', 'F', 'G', 'H', 'I', 'J']);
const F_KLETTERHALLE = imNetz(KLETTERHALLE, alle(KLETTERHALLE, ['gp', 'fp', 'saz', 'sez'], ['A']));
const F_GAERTNEREI = imNetz(GAERTNEREI, alle(GAERTNEREI, ['faz', 'fez'], ['A']));
const F_RATHAUS = imNetz(RATHAUS, alle(RATHAUS, ['gp', 'fp'], ['A', 'C', 'F', 'H', 'I']));
const F_MUSIKSCHULE = imNetz(MUSIKSCHULE, alle(MUSIKSCHULE, ['gp', 'fp'], ['A', 'J']));
const F_FEUERWEHR = imNetz(FEUERWEHR, alle(FEUERWEHR, ['saz', 'sez'], ['A']));

const FEHLER_KOPF = ['Vorgang', 'Fehler bei', 'Korrektur'];
const stelle = (id, label, erwartet) => imBlatt({ id, label, typ: 'text', erwartet, erlaubt: [erwartet] });
const wert = (id, label, erwartet) => imBlatt(zahl(id, label, erwartet));

export default [
  {
    id: 'p3-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K3', 'K4', 'K5'],
    titel: 'Kassensystem im Freibad',
    text: `Ein Freibad bekommt ein neues Kassensystem. Dein Kollege hat den Netzplan angefangen. Trag die fehlenden Werte ein und gib danach den kritischen Weg an.\n${FORMELN}`,
    tabelle: liste(FREIBAD),
    netzplan: { vorgaenge: FREIBAD, gegeben: ['A', 'B'], werte: ['C.faz', 'C.fez', 'D.faz', 'D.fez'] },
    felder: [...F_FREIBAD, wegFeld(FREIBAD)],
    loesung: [...vorwaerts(FREIBAD), ...rueckwaerts(FREIBAD), ...puffer(FREIBAD), kritisch(FREIBAD)],
    probe: () => ({ ...nurFelder(FREIBAD, F_FREIBAD), weg: ausWegen(FREIBAD).weg }),
  },
  {
    id: 'p3-2',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3', 'K4'],
    titel: 'Infobildschirme im Museum',
    text: `Ein Museum stellt Infobildschirme auf. Im Entwurf des Netzplans sind fünf Knoten noch leer und nur nummeriert. Ordne ihnen zuerst die Vorgänge aus der Liste zu. Trag dann alle fehlenden Werte ein.\n${FORMELN}`,
    tabelle: liste(MUSEUM, 'Stunden'),
    netzplan: { vorgaenge: MUSEUM, gegeben: ['A', 'B', 'C', 'E'], werte: ['D.faz'], leer: { F: '1', H: '2', G: '3', I: '4', J: '5' } },
    felder: [knoten(1, ['F', 'G', 'H', 'I', 'J'], 'F'), knoten(2, ['F', 'G', 'H', 'I', 'J'], 'H'), knoten(3, ['F', 'G', 'H', 'I', 'J'], 'G'), knoten(4, ['F', 'G', 'H', 'I', 'J'], 'I'), knoten(5, ['F', 'G', 'H', 'I', 'J'], 'J'), ...F_MUSEUM],
    loesung: [
      'Knoten [1] hat nur den Vorgänger D: **F**. Knoten [2] hat nur den Vorgänger E: **H**. In Knoten [3] führen Pfeile aus C und E: **G**.',
      'Knoten [4] folgt auf F: **I**. In Knoten [5] laufen alle Wege zusammen: **J**.',
      ...vorwaerts(MUSEUM),
      ...rueckwaerts(MUSEUM),
      ...puffer(MUSEUM),
      'D, F und I hängen direkt hintereinander und teilen sich dieselben 10 Stunden. Freien Puffer hat nur I, der letzte von ihnen.',
    ],
    probe: () => nurFelder(MUSEUM, F_MUSEUM),
  },
  {
    id: 'p3-3',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4', 'K5'],
    titel: 'Online-Buchung für die Kletterhalle',
    text: `Eine Kletterhalle führt Online-Buchungen ein. Vorwärts ist der Netzplan schon gerechnet, und das ist richtig. Rechne ihn **rückwärts**, bestimme die Puffer und gib den kritischen Weg an.\n${FORMELN}`,
    tabelle: liste(KLETTERHALLE),
    netzplan: { vorgaenge: KLETTERHALLE, gegeben: ['A'], werte: alle(KLETTERHALLE, ['faz', 'fez'], ['A']) },
    felder: [...F_KLETTERHALLE, wegFeld(KLETTERHALLE)],
    loesung: [...rueckwaerts(KLETTERHALLE), ...puffer(KLETTERHALLE), kritisch(KLETTERHALLE)],
    probe: () => ({ ...nurFelder(KLETTERHALLE, F_KLETTERHALLE), weg: ausWegen(KLETTERHALLE).weg }),
  },
  {
    id: 'p3-4',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Funksensoren in der Gärtnerei',
    text: 'Eine Gärtnerei misst Temperatur und Feuchte künftig mit Funksensoren. Fünf Knoten im Netzplan sind noch leer. Ordne ihnen die Vorgänge zu. Rechne den Plan dann **nur vorwärts**: Trag überall FAZ und FEZ ein. Die übrigen Felder bleiben frei.',
    tabelle: liste(GAERTNEREI, 'Stunden'),
    netzplan: { vorgaenge: GAERTNEREI, werte: ['A.faz', 'A.fez'], leer: { C: '1', D: '2', F: '3', G: '4', I: '5' } },
    felder: [
      knoten(1, ['C', 'D', 'F', 'G', 'I'], 'C'),
      knoten(2, ['C', 'D', 'F', 'G', 'I'], 'D'),
      knoten(3, ['C', 'D', 'F', 'G', 'I'], 'F'),
      knoten(4, ['C', 'D', 'F', 'G', 'I'], 'G'),
      knoten(5, ['C', 'D', 'F', 'G', 'I'], 'I'),
      ...F_GAERTNEREI,
      zahl('dauer', 'Wie lange dauert das Projekt mindestens?', 24, 0, 'Stunden'),
    ],
    loesung: [
      'Die Knoten [1] und [2] folgen beide auf B, also C und D. Von [2] geht der Pfeil zu [3], und [3] hat keinen weiteren Vorgänger. In der Liste hat nur F den einzigen Vorgänger D. Also ist [2] = **D**, [3] = **F** und [1] = **C**.',
      'Knoten [4] hat die Vorgänger C und F: **G**. Knoten [5] hat die Vorgänger E und G: **I**.',
      ...vorwaerts(GAERTNEREI),
      'Der FEZ des letzten Vorgangs ist die Projektdauer: **24 Stunden**.',
    ],
    probe: () => ({ ...nurFelder(GAERTNEREI, F_GAERTNEREI), dauer: ausWegen(GAERTNEREI).dauer }),
  },
  {
    id: 'p3-5',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K6'],
    titel: 'Neue Telefonanlage im Rathaus',
    text: `Ein Rathaus bekommt eine neue Telefonanlage. Trag im Netzplan zuerst die fehlenden Puffer ein.\nBeantworte dann die Fragen darunter. Jede Frage gilt für sich: Alles andere läuft wie geplant.\n${FORMELN}`,
    tabelle: liste(RATHAUS),
    netzplan: { vorgaenge: RATHAUS, gegeben: ['A', 'C', 'F', 'H', 'I'], werte: alle(RATHAUS, ['faz', 'fez', 'saz', 'sez'], ['A', 'C', 'F', 'H', 'I']) },
    felder: [
      ...F_RATHAUS,
      zahl('a', 'E dauert 4 Tage länger. Nach wie vielen Tagen ist das Projekt fertig?', 19, 0, 'Tage'),
      zahl('b', 'D dauert 7 Tage länger. Nach wie vielen Tagen ist das Projekt fertig?', 21, 0, 'Tage'),
      zahl('c', 'B dauert 3 Tage länger. Welchen FAZ hat dann E?', 8),
      zahl('d', 'Und nach wie vielen Tagen ist das Projekt fertig, wenn B 3 Tage länger dauert?', 19, 0, 'Tage'),
      zahl('e', 'H dauert 1 Tag länger. Nach wie vielen Tagen ist das Projekt fertig?', 20, 0, 'Tage'),
    ],
    loesung: [
      ...puffer(RATHAUS),
      'E: 4 Tage sind weniger als der GP von 6. Das Projektende bleibt bei **19 Tagen**.',
      'D: 7 Tage sind mehr als der GP von 5. Das Projekt endet um 7 − 5 = 2 Tage später, nach 19 + 2 = **21 Tagen**.',
      'B hat FP 0. B wird erst bei 5 + 3 = 8 fertig, also beginnt auch E erst bei **8**.',
      'Das Projektende bleibt trotzdem bei **19 Tagen**, denn der GP von B ist 6.',
      'H liegt auf dem kritischen Weg und hat keinen Puffer. Das Projekt endet nach 19 + 1 = **20 Tagen**.',
    ],
    probe: () => {
      const nach = (neu) => ausWegen(mitDauer(RATHAUS, neu));
      return { ...nurFelder(RATHAUS, F_RATHAUS), a: nach({ E: 5 + 4 }).dauer, b: nach({ D: 5 + 7 }).dauer, c: nach({ B: 2 + 3 })['E.faz'], d: nach({ B: 2 + 3 }).dauer, e: nach({ H: 2 + 1 }).dauer };
    },
  },
  {
    id: 'p3-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Lernlabor in der Berufsschule',
    text: 'Eine Berufsschule richtet ein Lernlabor ein. Der Netzplan ist fertig gerechnet, die Dauern sind in Stunden angegeben.\na) Nennen Sie die Vorgänge des kritischen Wegs und erläutern Sie, was der kritische Weg für die Termine des Projekts bedeutet.\nb) Der Vorgang I, das Schreiben der Anleitung, dauert vier Stunden länger. Beschreiben Sie die Auswirkung auf das Projektende und begründen Sie Ihre Antwort.\nc) Stattdessen dauert der Vorgang C, das Aufbauen der Tische, drei Stunden länger. Beschreiben Sie auch hier die Auswirkung auf das Projektende und begründen Sie Ihre Antwort.',
    netzplan: { vorgaenge: LERNLABOR, gegeben: LERNLABOR.map((v) => v.id) },
    musterText: 'a) Der kritische Weg ist A-B-E-G-H-J. Die Vorgänge auf diesem Weg haben keinen Puffer. Verzögert sich einer von ihnen, verschiebt sich das Projektende.\nb) Das Projektende verschiebt sich nicht. Der Gesamtpuffer von I beträgt 6 Stunden und fängt die Verzögerung von 4 Stunden auf.\nc) Das Projekt endet zwei Stunden später, also nach 24 statt nach 22 Stunden. Der Gesamtpuffer von C beträgt nur 1 Stunde. Von den 3 Stunden Verzögerung bleiben 3 − 1 = 2 Stunden übrig.',
    pruefliste: [
      'a) Vollständiger Weg **A-B-E-G-H-J**, auch mit dem ersten und dem letzten Vorgang',
      'a) Bedeutung: **kein Puffer**, jede Verzögerung verschiebt das Projektende. Auch richtig: Er ist der längste Weg und bestimmt, wann das Projekt frühestens fertig ist',
      'b) Urteil: **keine Auswirkung** auf das Projektende',
      'b) Grund mit Zahlen: Gesamtpuffer **6 Stunden**, Verzögerung 4 Stunden',
      'c) Urteil: Das Projektende verschiebt sich um **2 Stunden** (24 statt 22)',
      'c) Grund mit Zahlen: Gesamtpuffer nur **1 Stunde**, Verzögerung 3 Stunden',
    ],
    hinweise: 'Bei c) darf auch stehen: Nach der Verzögerung läuft der kritische Weg über C statt über B.',
  },
  {
    id: 'p3-7',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4', 'K7'],
    titel: 'Zutrittskarten im Parkhaus',
    text: `Ein Parkhaus stellt auf Zutrittskarten um. Der fertige Netzplan wurde nach der Vorgangsliste gezeichnet. Die Liste, die Pfeile und die Dauern stimmen, aber **genau drei Zahlen** im Plan sind falsch.\nFinde sie und trag sie in die Tabelle ein. Ordne die Zeilen nach dem Buchstaben des Vorgangs. Sind bei einem Vorgang mehrere Zahlen falsch, gilt diese Reihenfolge: FAZ, FEZ, SAZ, SEZ, GP, FP.\n${FORMELN}`,
    tabelle: liste(PARKHAUS),
    netzplan: { vorgaenge: PARKHAUS, gegeben: PARKHAUS.map((v) => v.id), falsch: { 'B.saz': 10, 'B.sez': 13, 'D.fp': 8 } },
    rechenblatt: { kopf: FEHLER_KOPF, zeilen: [[f('v1'), f('w1'), f('z1')], [f('v2'), f('w2'), f('z2')], [f('v3'), f('w3'), f('z3')]] },
    felder: [
      stelle('v1', 'Zeile 1, Vorgang', 'B'),
      stelle('w1', 'Zeile 1, Fehler bei', 'SAZ'),
      wert('z1', 'Zeile 1, Korrektur', 6),
      stelle('v2', 'Zeile 2, Vorgang', 'B'),
      stelle('w2', 'Zeile 2, Fehler bei', 'SEZ'),
      wert('z2', 'Zeile 2, Korrektur', 9),
      stelle('v3', 'Zeile 3, Vorgang', 'D'),
      stelle('w3', 'Zeile 3, Fehler bei', 'FP'),
      wert('z3', 'Zeile 3, Korrektur', 4),
    ],
    loesung: [
      'Vorwärts stimmt alles.',
      'Rückwärts bei B: Die Nachfolger sind E (SAZ 9) und F (SAZ 13). Der kleinste zählt, also ist **SEZ = 9**. Im Plan steht der größere Wert.',
      'Daraus folgt für B: SAZ = 9 − 3 = **6**. Der GP von 6 − 2 = 4 steht richtig im Plan.',
      'Bei D steht der GP noch einmal als FP. Der Nachfolger H hat den FAZ 10, also FP = 10 − 6 = **4**.',
      'Dass bei B 10 + 3 = 13 zusammenpasst, sagt nichts. Entscheidend ist der Vergleich mit den Nachfolgern.',
    ],
    probe: () => {
      const w = ausWegen(PARKHAUS);
      return { z1: w['B.saz'], z2: w['B.sez'], z3: w['D.fp'] };
    },
  },
  {
    id: 'p3-8',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K4', 'K7'],
    titel: 'Tablets für den Pflegedienst',
    text: `Ein Pflegedienst bekommt Tablets. Eine Auszubildende hat den Netzplan gerechnet. Die Liste, die Pfeile und die Dauern stimmen, aber **genau drei Zahlen** im Plan sind falsch.\nTrag die Fehler in die Tabelle ein. Ordne die Zeilen nach dem Buchstaben des Vorgangs. Sind bei einem Vorgang mehrere Zahlen falsch, gilt diese Reihenfolge: FAZ, FEZ, SAZ, SEZ, GP, FP.\n${FORMELN}`,
    tabelle: liste(PFLEGEDIENST, 'Stunden'),
    netzplan: { vorgaenge: PFLEGEDIENST, gegeben: PFLEGEDIENST.map((v) => v.id), falsch: { 'D.fp': 3, 'G.faz': 5, 'G.fez': 7 } },
    rechenblatt: { kopf: FEHLER_KOPF, zeilen: [[f('v1'), f('w1'), f('z1')], [f('v2'), f('w2'), f('z2')], [f('v3'), f('w3'), f('z3')]] },
    felder: [
      stelle('v1', 'Zeile 1, Vorgang', 'D'),
      stelle('w1', 'Zeile 1, Fehler bei', 'FP'),
      wert('z1', 'Zeile 1, Korrektur', 1),
      stelle('v2', 'Zeile 2, Vorgang', 'G'),
      stelle('w2', 'Zeile 2, Fehler bei', 'FAZ'),
      wert('z2', 'Zeile 2, Korrektur', 6),
      stelle('v3', 'Zeile 3, Vorgang', 'G'),
      stelle('w3', 'Zeile 3, Fehler bei', 'FEZ'),
      wert('z3', 'Zeile 3, Korrektur', 8),
      wahl('g', 'Welcher Vorgänger bestimmt den FAZ von G, und warum?', ['D, denn er steht in der Liste zuerst', 'E, denn er wird als letzter fertig', 'D, denn er dauert kürzer', 'E, denn er liegt auf dem kritischen Weg'], 'E, denn er wird als letzter fertig'),
    ],
    loesung: [
      'G hat die Vorgänger D (FEZ 5) und E (FEZ 6). Der größte FEZ zählt, also ist **FAZ = 6** und FEZ = 6 + 2 = **8**.',
      'Im Plan wurde mit 5 gerechnet. Dort passt 5 + 2 = 7 zusammen, ist aber trotzdem falsch.',
      'D hat die Nachfolger F (FAZ 8) und G (FAZ 6). Beim freien Puffer zählt der kleinste FAZ: FP = 6 − 5 = **1**. Im Plan steht 8 − 5 = 3.',
      'E liegt nicht auf dem kritischen Weg, sein GP ist 8. Er bestimmt den FAZ von G nur, weil er später fertig wird als D.',
    ],
    probe: () => {
      const w = ausWegen(PFLEGEDIENST);
      return { z1: w['D.fp'], z2: w['G.faz'], z3: w['G.fez'] };
    },
  },
  {
    id: 'p3-9',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K6'],
    titel: 'Selbstbedienungskasse im Hofladen',
    text: `Ein Hofladen bekommt eine Kasse zur Selbstbedienung. Im Netzplan fehlen noch einige Puffer, die Dauern sind in Tagen angegeben.\na) Berechnen Sie den Gesamtpuffer und den freien Puffer der Vorgänge C und E.\nb) Erläutern Sie am Vorgang C, warum sein Gesamtpuffer und sein freier Puffer verschieden groß sind.\nc) Das Erfassen der Artikelliste (C) dauert zwei Tage länger. Beschreiben Sie die Auswirkung auf den Vorgang D und auf das Projektende.\n${FORMELN}`,
    netzplan: { vorgaenge: HOFLADEN, gegeben: ['A', 'B', 'F', 'H'], werte: alle(HOFLADEN, ['faz', 'fez', 'saz', 'sez'], ['A', 'B', 'F', 'H']) },
    musterText: 'a) C: GP = 3 − 1 = 2, FP = 5 − 5 = 0. Beim freien Puffer zählt der Nachfolger D, denn er hat mit 5 den kleineren FAZ als F mit 10. E: GP = 9 − 7 = 2, FP = 12 − 10 = 2.\nb) D kann direkt nach C beginnen. Jede Verzögerung von C verschiebt deshalb sofort den Vorgang D, der freie Puffer ist 0. Der Gesamtpuffer schaut auf das Projektende. Hinter D und E sind noch 2 Tage Luft, also darf sich C um 2 Tage verzögern, ohne dass sich das Projektende verschiebt.\nc) D beginnt zwei Tage später, also bei 7 statt bei 5. Das Projektende bleibt bei 13 Tagen, weil der Gesamtpuffer von 2 Tagen die Verzögerung genau auffängt. Danach haben auch D und E keinen Puffer mehr.',
    pruefliste: [
      'a) Vorgang C: **GP 2 und FP 0**',
      'a) Vorgang E: **GP 2 und FP 2**',
      'b) Freier Puffer 0, weil **D direkt nach C** beginnt',
      'b) Gesamtpuffer 2, weil er sich auf das **Projektende** bezieht oder weil der Nachfolger D selbst noch 2 Tage Puffer hat',
      'c) D beginnt **zwei Tage später** (bei 7 statt bei 5)',
      'c) Das **Projektende bleibt** gleich',
      'c) Grund: Der Gesamtpuffer von 2 Tagen reicht genau aus',
    ],
  },
  {
    id: 'p3-10',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5', 'K6'],
    titel: 'Online-Kurse der Musikschule',
    text: `Eine Musikschule will Online-Kurse anbieten. Alle Zeitpunkte im Netzplan sind schon ausgerechnet und richtig. Trag die Puffer ein und gib den kritischen Weg an.\nDanach kommen zwei Nachrichten. Betrachte jede für sich.\n${FORMELN}`,
    tabelle: liste(MUSIKSCHULE),
    netzplan: { vorgaenge: MUSIKSCHULE, gegeben: ['A', 'J'], werte: alle(MUSIKSCHULE, ['faz', 'fez', 'saz', 'sez'], ['A', 'J']) },
    felder: [
      ...F_MUSIKSCHULE,
      wegFeld(MUSIKSCHULE),
      zahl('a', 'Der Scanner ist defekt, F dauert 8 Tage länger. Nach wie vielen Tagen ist das Projekt fertig?', 20, 0, 'Tage'),
      zahl('b', 'Die Auswahl der Plattform (B) dauert 5 Tage länger. Nach wie vielen Tagen ist das Projekt fertig?', 22, 0, 'Tage'),
      wegFeld(mitDauer(MUSIKSCHULE, { B: 9 }), 'weg2', 'Welcher Weg ist kritisch, wenn B 5 Tage länger dauert?'),
    ],
    loesung: [
      ...puffer(MUSIKSCHULE),
      kritisch(MUSIKSCHULE),
      'F hat den GP 9. 8 Tage Verzögerung passen hinein, das Projekt endet weiter nach **20 Tagen**.',
      'B hat den GP 3. Von 5 Tagen Verzögerung bleiben 5 − 3 = 2 übrig, das Projekt endet nach 20 + 2 = **22 Tagen**.',
      'Jetzt ist der Weg über B der längste: 3 + 9 + 3 + 4 + 1 + 2 = 22. Der neue kritische Weg ist **A-B-D-G-I-J**. Der alte ist mit 20 Tagen kürzer.',
    ],
    probe: () => {
      const neu = ausWegen(mitDauer(MUSIKSCHULE, { B: 4 + 5 }));
      return { ...nurFelder(MUSIKSCHULE, F_MUSIKSCHULE), weg: ausWegen(MUSIKSCHULE).weg, a: ausWegen(mitDauer(MUSIKSCHULE, { F: 5 + 8 })).dauer, b: neu.dauer, weg2: neu.weg };
    },
  },
  {
    id: 'p3-11',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K3', 'K5'],
    titel: 'Alarmmonitore bei der Feuerwehr',
    text: 'Eine Feuerwehr bekommt Monitore, die den Einsatzort anzeigen. FAZ und FEZ stehen schon im Netzplan und stimmen, aber bei fünf Knoten fehlen Buchstabe und Dauer. Ordne ihnen die Vorgänge zu. Rechne den Plan dann **rückwärts** und gib den kritischen Weg an. GP und FP sind nicht verlangt.',
    tabelle: liste(FEUERWEHR, 'Stunden'),
    netzplan: { vorgaenge: FEUERWEHR, werte: [...alle(FEUERWEHR, ['faz', 'fez']), 'A.saz', 'A.sez'], leer: { E: '1', D: '2', F: '3', G: '4', H: '5' } },
    felder: [
      knoten(1, ['D', 'E', 'F', 'G', 'H'], 'E'),
      knoten(2, ['D', 'E', 'F', 'G', 'H'], 'D'),
      knoten(3, ['D', 'E', 'F', 'G', 'H'], 'F'),
      knoten(4, ['D', 'E', 'F', 'G', 'H'], 'G'),
      knoten(5, ['D', 'E', 'F', 'G', 'H'], 'H'),
      ...F_FEUERWEHR,
      wegFeld(FEUERWEHR),
    ],
    loesung: [
      'Knoten [1] hat nur den Vorgänger A: **E**. Knoten [2] hat nur den Vorgänger B: **D**. In Knoten [3] führen Pfeile aus C und D: **F**.',
      'Knoten [4] hat nur den Vorgänger D: **G**. In Knoten [5] führen Pfeile aus E und G: **H**.',
      ...rueckwaerts(FEUERWEHR),
      'Kritisch ist jeder Vorgang, bei dem FAZ und SAZ gleich sind, denn dann ist der GP 0.',
      kritisch(FEUERWEHR),
    ],
    probe: () => ({ ...nurFelder(FEUERWEHR, F_FEUERWEHR), weg: ausWegen(FEUERWEHR).weg }),
  },
];
