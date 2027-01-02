// Feste Aufgaben zu P4 Gantt & PSP (AP1-15-2-2). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
//
// Gantt-Diagramme zeichnet die App aus dem Feld `gantt`. `probe` spielt den Plan Tag für Tag durch und probiert den Puffer aus,
// rechnet also anders als die Lösungstexte.

import { V, liste } from './netz.js';
import { wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-15-2-2';
const RAUM = ['AP1'];

// ---------- Probe: Tag für Tag durchspielen ----------

// spaeter: { D: 2 } lässt D zwei Tage später anfangen als möglich, laenger: { D: 2 } lässt D zwei Tage länger dauern
function spieleDurch(vs, { spaeter = {}, laenger = {} } = {}) {
  const start = {};
  const ende = {};
  const warten = { ...spaeter };
  for (let tag = 1; Object.keys(ende).length < vs.length; tag++) {
    for (const v of vs) {
      if (v.id in start || !v.vorgaenger.every((p) => ende[p] < tag)) continue;
      if (warten[v.id] > 0) warten[v.id]--;
      else start[v.id] = tag;
    }
    for (const v of vs) if (start[v.id] && !(v.id in ende) && tag - start[v.id] + 1 === v.dauer + (laenger[v.id] ?? 0)) ende[v.id] = tag;
  }
  return { start, ende, dauer: Math.max(...Object.values(ende)) };
}
function pufferVon(vs, id) {
  const { dauer } = spieleDurch(vs);
  let x = 0;
  while (spieleDurch(vs, { spaeter: { [id]: x + 1 } }).dauer === dauer) x++;
  return x;
}
const groessterPuffer = (vs) => {
  const p = vs.map((v) => [v.id, pufferVon(vs, v.id)]).sort((a, b) => b[1] - a[1]);
  if (p[0][1] === p[1][1]) throw new Error('größter Puffer nicht eindeutig');
  return p[0][0];
};
const balken = (vs, ids) => {
  const { start, ende } = spieleDurch(vs);
  return Object.fromEntries(ids.flatMap((id) => [[`${id}.start`, start[id]], [`${id}.ende`, ende[id]]]));
};
// Zwei Felder je Balken: Starttag und Endtag
const tage = (id, start, ende) => [zahl(`${id}.start`, `Balken ${id}: Starttag`, start), zahl(`${id}.ende`, `Balken ${id}: Endtag`, ende)];

// ---------- Pläne ----------

const KANTINE = [
  V('A', 'Bedarf klären', 2),
  V('B', 'Tablets liefern lassen', 7, 'A'),
  V('C', 'Gerichte fotografieren', 3, 'A'),
  V('D', 'Halterungen bauen', 4, 'A'),
  V('E', 'Speisekarte gestalten', 4, 'C'),
  V('F', 'Tablets einrichten', 2, 'B'),
  V('G', 'Karte aufspielen', 1, 'E', 'F'),
  V('H', 'Probelauf', 2, 'D', 'G'),
];
const SENIORENHEIM = [
  V('A', 'Wünsche sammeln', 2),
  V('B', 'Bildschirme liefern lassen', 6, 'A'),
  V('C', 'Inhalte schreiben', 4, 'A'),
  V('D', 'Vorlagen gestalten', 3, 'C'),
  V('E', 'Bildschirme aufhängen', 2, 'B'),
  V('F', 'Inhalte einstellen', 2, 'D', 'E'),
  V('G', 'Einweisung', 1, 'F'),
];
const SPRACHSCHULE = [
  V('A', 'Angebote einholen', 3),
  V('B', 'Headsets liefern lassen', 5, 'A'),
  V('C', 'Lernsoftware kaufen', 2, 'A'),
  V('D', 'Software installieren', 2, 'C'),
  V('E', 'Unterricht vorbereiten', 3, 'A'),
  V('F', 'Headsets anschließen', 2, 'B', 'D'),
  V('G', 'Testunterricht', 1, 'E', 'F'),
];
const TISCHLEREI = [
  V('A', 'Anforderungen klären', 2),
  V('B', 'Terminals liefern lassen', 6, 'A'),
  V('C', 'Personaldaten prüfen', 3, 'A'),
  V('D', 'Auswertung programmieren', 5, 'A'),
  V('E', 'Terminals montieren', 3, 'B'),
  V('F', 'Personaldaten einspielen', 2, 'C'),
  V('G', 'Gesamttest', 2, 'D', 'E', 'F'),
  V('H', 'Schulung', 1, 'G'),
];
const ARCHIV = [
  V('A', 'Bestand sichten', 2),
  V('B', 'Scanner beschaffen', 3, 'A'),
  V('C', 'Ordnung festlegen', 2, 'A'),
  V('D', 'Raum herrichten', 1, 'A'),
  V('E', 'Helfer einarbeiten', 2, 'C'),
  V('F', 'Probescans', 2, 'B', 'D'),
  V('G', 'Akten scannen', 6, 'E', 'F'),
  V('H', 'Suche einrichten', 3, 'F'),
  V('I', 'Stichproben prüfen', 1, 'G'),
  V('J', 'Freigabe', 1, 'H', 'I'),
];
const HOTEL = [
  V('A', 'Planung', 2),
  V('B', 'Schlösser liefern lassen', 8, 'A'),
  V('C', 'Türen vermessen', 2, 'A'),
  V('D', 'Software einrichten', 4, 'A'),
  V('E', 'Schlösser einbauen', 5, 'B', 'C'),
  V('F', 'Schlüsselkarten anlegen', 2, 'D'),
  V('G', 'Gesamttest', 2, 'E', 'F'),
  V('H', 'Einweisung', 1, 'G'),
];

// Arbeitstage ab Montag, 5. Oktober zählen, ohne Wochenenden (für die Probe). Das Jahr dazu ist 2026.
const WOCHENTAG = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
const werktag = (von, anzahl, richtung = 1) => {
  const d = new Date(Date.UTC(2026, 9, von));
  let n = 0;
  for (;;) {
    if (d.getUTCDay() % 6 !== 0 && ++n === anzahl) return `${WOCHENTAG[d.getUTCDay()]}, ${d.getUTCDate()}. Oktober`;
    d.setUTCDate(d.getUTCDate() + richtung);
  }
};

// ---------- Projektstrukturplan ----------

const PB = 186; // Breite eines Kastens
const kasten = (id, x, y, text) => ({ id, typ: 'aufgabe', x, y, w: PB, h: 50, text });
const ast = (n, x, teil, pakete) => ({
  knoten: [kasten(`t${n}`, x, 96, `${n} ${teil}`), ...pakete.map((p, i) => kasten(`p${n}${i + 1}`, x + 18, 172 + i * 66, `${n}.${i + 1}${p.startsWith('{') ? '\n' : ' '}${p}`))],
  kanten: [
    { von: 'projekt', nach: `t${n}`, typ: 'linie', vonSeite: 'unten', nachSeite: 'oben' },
    ...pakete.map((_, i) => ({ von: `t${n}`, nach: `p${n}${i + 1}`, typ: 'linie', vonSeite: `unten:${8 - PB / 2}`, nachSeite: 'links', via: [[x + 8, 197 + i * 66]] })),
  ],
});
const AESTE = [
  ast(1, 10, '{1}', ['Abläufe in der Werkstatt aufnehmen', '{2}']),
  ast(2, 228, 'Beschaffung', ['Angebote vergleichen', '{3}']),
  ast(3, 446, 'Einrichtung', ['Programm installieren', '{4}']),
  ast(4, 664, 'Abschluss', ['Mitarbeitende einweisen', '{5}']),
];
const PSP_WERKSTATT = {
  breite: 878,
  hoehe: 300,
  knoten: [{ id: 'projekt', typ: 'aufgabe', x: 314, y: 10, w: 250, h: 50, text: 'Digitales Auftragsbuch für die Fahrradwerkstatt' }, ...AESTE.flatMap((a) => a.knoten)],
  kanten: AESTE.flatMap((a) => a.kanten),
};
const PAKETE = ['Kundendaten übernehmen', 'Anforderungen aufschreiben', 'Abnahme protokollieren', 'Tablets bestellen'];

const DARSTELLUNG = ['Projektstrukturplan', 'Gantt-Diagramm', 'Netzplan'];
const REAKTION = ['im Team die Ursache klären', 'den Puffer nutzen', 'Personal umverteilen', 'den Umfang nach Absprache kürzen', 'den Endtermin neu vereinbaren'];

export default [
  {
    id: 'p4-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Digitale Speisekarte in der Kantine',
    text: 'Eine Kantine stellt auf Tablets um. Das Projekt beginnt mit Vorgang A (2 Tage). Danach laufen drei Vorgänge gleichzeitig los: B dauert 7 Tage, C dauert 3 Tage und D dauert 4 Tage. Auf C folgt E mit 4 Tagen, auf B folgt F mit 2 Tagen. G dauert 1 Tag und kann erst beginnen, wenn E und F fertig sind. Zum Schluss kommt H mit 2 Tagen, sobald G und D erledigt sind.\nA bis C stehen schon im Gantt-Diagramm. Gib für die übrigen Balken Starttag und Endtag an. Alles beginnt so früh wie möglich.',
    gantt: { vorgaenge: KANTINE, verdeckt: ['D', 'E', 'F', 'G', 'H'] },
    felder: [
      ...tage('D', 3, 6),
      ...tage('E', 6, 9),
      ...tage('F', 10, 11),
      ...tage('G', 12, 12),
      ...tage('H', 13, 14),
      zahl('pc', 'Wie viele Tage Puffer hat C?', 2, 0, 'Tage'),
      zahl('pd', 'Wie viele Tage Puffer hat D?', 6, 0, 'Tage'),
      wahl('max', 'Welcher Vorgang hat den größten Puffer?', ['B', 'C', 'D', 'E', 'F'], 'D'),
    ],
    loesung: [
      'D folgt auf A (Ende Tag 2): Start 2 + 1 = **3**, Ende 3 + 4 − 1 = **6**.',
      'E folgt auf C (Ende Tag 5): Start 5 + 1 = **6**, Ende 6 + 4 − 1 = **9**.',
      'F folgt auf B (Ende Tag 9): Start 9 + 1 = **10**, Ende 10 + 2 − 1 = **11**.',
      'G wartet auf E (Tag 9) und F (Tag 11). F wird zuletzt fertig: Start und Ende an Tag **12**.',
      'H wartet auf D (Tag 6) und G (Tag 12): Start 12 + 1 = **13**, Ende 13 + 2 − 1 = **14**.',
      'E endet an Tag 9, G beginnt an Tag 12. Frei sind Tag 10 und 11, E hat 2 Tage Puffer. C hängt ohne Lücke davor und hat deshalb auch **2 Tage**.',
      'D endet an Tag 6, H beginnt an Tag 13. Frei sind Tag 7 bis 12, das sind **6 Tage**. Mehr hat kein anderer Vorgang.',
    ],
    probe: () => ({ ...balken(KANTINE, ['D', 'E', 'F', 'G', 'H']), pc: pufferVon(KANTINE, 'C'), pd: pufferVon(KANTINE, 'D'), max: groessterPuffer(KANTINE) }),
  },
  {
    id: 'p4-2',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Digitales Schwarzes Brett im Seniorenheim',
    text: 'Ein Seniorenheim bekommt ein digitales Schwarzes Brett. Das Projekt startet am **Montag, 5. Oktober**, das ist Tag 1. Gearbeitet wird von Montag bis Freitag, Feiertage gibt es in dieser Zeit nicht. Spätestens am **Freitag, 23. Oktober**, muss alles fertig sein.\nZeichne das Gantt-Diagramm auf Papier und zähle nur Arbeitstage. Beantworte dann die Fragen.',
    tabelle: liste(SENIORENHEIM, 'Arbeitstagen'),
    felder: [
      ...tage('D', 7, 9),
      ...tage('F', 11, 12),
      zahl('dauer', 'Nach wie vielen Arbeitstagen ist das Projekt frühestens fertig?', 13, 0, 'Arbeitstage'),
      wahl('datum', 'An welchem Datum ist das?', ['Samstag, 17. Oktober', 'Dienstag, 20. Oktober', 'Mittwoch, 21. Oktober', 'Donnerstag, 22. Oktober'], 'Mittwoch, 21. Oktober'),
      wahl('start', 'Wann muss das Projekt spätestens beginnen, damit es am 23. Oktober fertig ist?', ['Dienstag, 6. Oktober', 'Mittwoch, 7. Oktober', 'Donnerstag, 8. Oktober', 'Freitag, 9. Oktober'], 'Mittwoch, 7. Oktober'),
      zahl('spaet', 'Das Projekt startet pünktlich am 5. Oktober, aber die Lieferung (B) dauert 4 Arbeitstage länger. Um wie viele Arbeitstage wird der Termin verfehlt?', 2, 0, 'Arbeitstage'),
    ],
    loesung: [
      'A: Tag 1 bis 2, B: Tag 3 bis 8, C: Tag 3 bis 6.',
      'D folgt auf C: Start 6 + 1 = **7**, Ende 7 + 3 − 1 = **9**. E folgt auf B: Tag 9 bis 10.',
      'F wartet auf D (Tag 9) und E (Tag 10): Start 10 + 1 = **11**, Ende 11 + 2 − 1 = **12**. G: Tag 13.',
      'Das Projekt dauert **13 Arbeitstage**. 5. bis 9. Oktober sind 5, 12. bis 16. Oktober weitere 5, dann noch 3: **Mittwoch, 21. Oktober**.',
      'Vom 23. Oktober 13 Arbeitstage zurück: 19. bis 23. sind 5, 12. bis 16. weitere 5, dann der 9., 8. und 7. Spätester Start ist **Mittwoch, 7. Oktober**.',
      'B hat keinen Puffer. Das Projekt braucht dann 13 + 4 = 17 Arbeitstage. Bis zum Termin sind es 15, es fehlen 17 − 15 = **2**.',
    ],
    probe: () => {
      const { dauer } = spieleDurch(SENIORENHEIM);
      let bisTermin = 1;
      while (werktag(5, bisTermin) !== 'Freitag, 23. Oktober') bisTermin++;
      return { ...balken(SENIORENHEIM, ['D', 'F']), dauer, datum: werktag(5, dauer), start: werktag(23, dauer, -1), spaet: spieleDurch(SENIORENHEIM, { laenger: { B: 4 } }).dauer - bisTermin };
    },
  },
  {
    id: 'p4-3',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4'],
    titel: 'Welche Darstellung für das Planetarium?',
    text: 'Ein Planetarium erneuert seine Technik. Die Leiterin will wissen, wie das Projekt geplant wird.\na) Sie hat gehört, es gebe Netzpläne und Gantt-Diagramme. Nennen Sie ihr zu jeder der beiden Darstellungen zwei Merkmale.\nb) Sie fragt: „An welchen Tagen sind Elektriker und Lichttechniker gleichzeitig im Haus?“ Wählen Sie die passende Darstellung und begründen Sie Ihre Wahl.\nc) Sie fragt außerdem: „Welche Arbeiten dürfen sich auf keinen Fall verspäten?“ Wählen Sie auch hier die passende Darstellung und begründen Sie.\nd) Vorher soll das Team einen Projektstrukturplan aufstellen. Erläutern Sie, was er zeigt, und nennen Sie eine Angabe, die er nicht enthält.',
    musterText: 'a) Gantt-Diagramm: Es stellt die Vorgänge als Balken auf einer Zeitachse dar. Es zeigt anschaulich den zeitlichen Ablauf.\nNetzplan: Er zeigt übersichtlich, welche Vorgänge voneinander abhängen. Er enthält früheste und späteste Zeitpunkte.\nb) Das Gantt-Diagramm passt. Laufen zwei Arbeiten gleichzeitig, liegen ihre Balken über denselben Tagen. Das sieht man ohne Rechnen.\nc) Der Netzplan passt. Er weist zu jedem Vorgang den Puffer aus. Vorgänge ohne Puffer liegen auf dem kritischen Weg und dürfen sich nicht verspäten.\nd) Der Projektstrukturplan zeigt, was alles zu tun ist. Er gliedert das Projekt in Teilaufgaben und Arbeitspakete. Termine enthält er nicht.',
    pruefliste: [
      'a) Zwei passende Merkmale des **Gantt-Diagramms**, z. B. Balken und zeitlicher Ablauf',
      'a) Zwei passende, **andere** Merkmale des **Netzplans**, z. B. Abhängigkeiten und früheste/späteste Zeitpunkte',
      'b) **Gantt-Diagramm** gewählt',
      'b) Begründung: Man sieht auf der **Zeitachse** oder an den **Balken**, was an denselben Tagen läuft',
      'c) **Netzplan** gewählt',
      'c) Begründung mit **Puffer** oder kritischem Weg',
      'd) Der PSP zeigt, **was zu tun ist**: Teilaufgaben und Arbeitspakete',
      'd) Eine fehlende Angabe, z. B. **Termine**, Dauer, Reihenfolge, Abhängigkeiten oder Puffer',
    ],
    hinweise: 'Bei a) gelten auch: Gantt-Diagramm gut für die Terminplanung, Netzplan zeigt Puffer oder den kritischen Weg, Netzplan besteht aus Knoten und Pfeilen.',
  },
  {
    id: 'p4-4',
    art: 'ergaenzen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4'],
    titel: 'Strukturplan für die Fahrradwerkstatt',
    text: 'Eine Fahrradwerkstatt führt ein digitales Auftragsbuch auf Tablets ein. Im Projektstrukturplan fehlen eine Teilaufgabe und vier Arbeitspakete. Ergänze sie. Jedes Arbeitspaket kommt genau einmal vor.',
    diagramm: PSP_WERKSTATT,
    felder: [
      wahl('1', 'Teilaufgabe über 1.1 und 1.2', ['Wartung', 'Werbung', 'Analyse', 'Abrechnung'], 'Analyse'),
      wahl('2', 'Arbeitspaket 1.2', PAKETE, 'Anforderungen aufschreiben'),
      wahl('3', 'Arbeitspaket 2.2', PAKETE, 'Tablets bestellen'),
      wahl('4', 'Arbeitspaket 3.2', PAKETE, 'Kundendaten übernehmen'),
      wahl('5', 'Arbeitspaket 4.2', PAKETE, 'Abnahme protokollieren'),
      wahl('a', 'Der Werkstattleiter vermisst im Plan die Lieferzeit der Tablets. Was antwortest du?', ['Sie gehört als eigenes Arbeitspaket 2.3 unter die Teilaufgabe Beschaffung.', 'Dauern stehen im Projektstrukturplan nicht, sie kommen erst in den Zeitplan.', 'Sie steckt schon in der Nummer des Pakets, 2.2 heißt zwei Tage Lieferzeit.'], 'Dauern stehen im Projektstrukturplan nicht, sie kommen erst in den Zeitplan.'),
      wahl('b', 'Danach will das Team zu jeder Arbeit die frühesten und spätesten Zeitpunkte und daraus den Puffer berechnen. Welche Darstellung ist dafür gemacht?', DARSTELLUNG, 'Netzplan'),
    ],
    loesung: [
      'Abläufe aufnehmen und Anforderungen aufschreiben gehören an den Anfang, der Oberbegriff ist **Analyse**.',
      'Tablets bestellen gehört zur **Beschaffung**, Kundendaten übernehmen zur **Einrichtung** des Programms und die Abnahme zum **Abschluss**.',
      'Der Projektstrukturplan zeigt nur, **was** zu tun ist. Dauer und Termine kommen in den Zeitplan.',
      'Früheste und späteste Zeitpunkte und damit die Puffer stehen im **Netzplan**.',
    ],
  },
  {
    id: 'p4-5',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Vermittlungs-App für das Tierheim',
    text: 'Ein Tierheim lässt eine App entwickeln, mit der Besucher Tiere zur Vermittlung ansehen können. Im Zeitplan stehen mehrere Meilensteine.\na) Erklären Sie dem Vorstand, was ein Meilenstein ist und wozu er dient.\nb) Im Plan steht als Meilenstein „Tiere fotografieren“. Begründen Sie, warum das kein geeigneter Meilenstein ist, und formulieren Sie ihn so um, dass er einer ist.\nc) Der Meilenstein „Suchfilter ist fertig und getestet“ wird nicht erreicht. Beschreiben Sie zwei unterschiedliche sinnvolle Reaktionen der Projektleitung. Geben Sie bei jeder an, was sie bringt.',
    musterText: 'a) Ein Meilenstein ist ein Zeitpunkt im Projekt, zu dem ein wichtiges Zwischenergebnis fertig sein soll. Er hat keine Dauer. An diesem Tag wird geprüft, ob das Ergebnis vorliegt. So fällt ein Verzug früh auf.\nb) „Tiere fotografieren“ ist eine Tätigkeit mit einer Dauer. Es steht nicht da, welches Ergebnis wann vorliegen soll. Besser: „Am 12. Mai sind alle Tiere mit mindestens einem Foto in der App erfasst.“\nc) 1. Die Projektleitung bespricht mit dem Team, warum der Filter nicht fertig ist, zum Beispiel wegen eines technischen Problems oder einer Erkrankung. Nur wer die Ursache kennt, kann die passende Maßnahme wählen.\n2. Sie passt den Zeitplan an und setzt für den Filter eine zweite Person ein. Er wird dadurch schneller fertig, und die folgenden Arbeiten können bald beginnen.',
    pruefliste: [
      'a) **Zeitpunkt** oder Kontrollpunkt, zu dem ein **Zwischenergebnis** fertig sein soll oder geprüft wird',
      'a) Zweck, z. B.: Der Fortschritt wird geprüft, **Verzug fällt früh auf**, oder das Team entscheidet, wie es weitergeht',
      'b) Grund: Es ist eine **Tätigkeit mit Dauer**, kein Ergebnis zu einem Zeitpunkt',
      'b) Neue Formulierung nennt ein **fertiges Ergebnis**, das man mit Ja oder Nein prüfen kann',
      'c) Erste sinnvolle Reaktion **beschrieben**, z. B. Ursache mit dem Team klären',
      'c) Bei der ersten steht, **was sie bringt**',
      'c) Zweite, **andere** Reaktion beschrieben, z. B. Puffer nutzen, mehr Leute, Umfang kürzen',
      'c) Bei der zweiten steht, **was sie bringt**',
    ],
    hinweise: 'Bei c) gelten auch: Folgetermine verschieben, unabhängige Arbeiten gleichzeitig erledigen, das Tierheim früh informieren und einen neuen Termin vereinbaren. Den Umfang darf die Projektleitung nur nach Absprache mit dem Tierheim kürzen.',
  },
  {
    id: 'p4-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Neue Headsets für die Sprachschule',
    text: 'Eine Sprachschule rüstet ihren Unterrichtsraum aus. Zum Projekt liegen diese Informationen vor:\nZuerst werden in drei Tagen Angebote eingeholt (A). Danach beginnen drei Vorgänge gleichzeitig: Die Lieferung der Headsets (B) dauert fünf Tage, der Kauf der Lernsoftware (C) zwei Tage und die Vorbereitung des Unterrichts (E) drei Tage. Ist die Lernsoftware gekauft, wird sie in zwei Tagen installiert (D). Sobald die Headsets da sind und die Software installiert ist, werden die Headsets in zwei Tagen angeschlossen (F). Der Testunterricht (G) dauert einen Tag und setzt voraus, dass F und E abgeschlossen sind.\na) Übertragen Sie das Raster auf Papier. Zeichnen Sie alle Balken ein, jeder Vorgang beginnt so früh wie möglich. Der Balken für A ist vorgegeben.\nb) Zeichnen Sie die Abhängigkeiten als Pfeile ein.\nc) Ermitteln Sie, welcher Vorgang den größten Puffer hat und wie viele Tage es sind.',
    gantt: { vorgaenge: SPRACHSCHULE, verdeckt: ['B', 'C', 'D', 'E', 'F', 'G'] },
    musterTabelle: {
      kopf: ['Vorgang', 'Vorgänger', 'Dauer', 'Balken'],
      zeilen: [
        ['A', '–', '3', 'Tag 1 bis 3'],
        ['B', 'A', '5', 'Tag 4 bis 8'],
        ['C', 'A', '2', 'Tag 4 bis 5'],
        ['D', 'C', '2', 'Tag 6 bis 7'],
        ['E', 'A', '3', 'Tag 4 bis 6'],
        ['F', 'B, D', '2', 'Tag 9 bis 10'],
        ['G', 'E, F', '1', 'Tag 11'],
      ],
    },
    musterText: 'b) Je ein Pfeil vom Ende des Vorgängers zum Anfang des Nachfolgers: A → B, A → C, A → E, C → D, B → F, D → F, E → G, F → G.\nc) Den größten Puffer hat Vorgang E. Er endet an Tag 6, sein Nachfolger G beginnt an Tag 11. Frei sind die Tage 7 bis 10, also 4 Tage.',
    pruefliste: [
      'a) **B** von Tag 4 bis 8',
      'a) **C** von Tag 4 bis 5',
      'a) **D** von Tag 6 bis 7',
      'a) **E** von Tag 4 bis 6',
      'a) **F** von Tag 9 bis 10, nicht schon ab Tag 8',
      'a) **G** an Tag 11',
      'b) **Alle acht Pfeile**, auch zwei zu F und zwei zu G',
      'c) Vorgang **E** mit **4 Tagen**',
    ],
    hinweise: 'C und D haben nur 1 Tag Puffer: D endet an Tag 7, F beginnt an Tag 9.',
  },
  {
    id: 'p4-7',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K6'],
    titel: 'Zeiterfassung in der Tischlerei',
    text: 'Eine Tischlerei führt eine digitale Zeiterfassung ein. Tabelle und Gantt-Diagramm zeigen den Plan. Lies zuerst die Puffer ab. Wähle dann zu jeder Meldung die Reaktion, die am besten passt. Jede Meldung gilt für sich. Bei den Meldungen 1 bis 3 ist die Ursache schon geklärt.',
    tabelle: liste(TISCHLEREI, 'Tagen'),
    gantt: { vorgaenge: TISCHLEREI },
    felder: [
      zahl('pd', 'Wie viele Tage Puffer hat D?', 4, 0, 'Tage'),
      zahl('pe', 'Wie viele Tage Puffer hat E?', 0, 0, 'Tage'),
      wahl('m1', 'Meldung 1: „Die Auswertung (D) braucht 3 Tage länger.“', REAKTION, 'den Puffer nutzen'),
      wahl('m2', 'Meldung 2: „Ein Monteur ist krank, die Montage (E) braucht sonst 3 Tage länger. Im Nachbarteam ist eine Monteurin frei. Umfang und Endtermin stehen fest.“', REAKTION, 'Personal umverteilen'),
      wahl('m3', 'Meldung 3: „Im Gesamttest (G) macht der Urlaubskalender Probleme. Alle Fachleute sind verplant, der Endtermin steht fest. Zum Start genügt der Tischlerei die reine Zeiterfassung.“', REAKTION, 'den Umfang nach Absprache kürzen'),
      wahl('m4', 'Meldung 4: „Der Meilenstein ‚Terminals sind montiert‘ ist verfehlt. Niemand weiß bisher, woran es lag.“ Was geschieht zuerst?', REAKTION, 'im Team die Ursache klären'),
    ],
    loesung: [
      'D endet an Tag 7, G beginnt an Tag 12. Frei sind Tag 8 bis 11, also **4 Tage**.',
      'E endet an Tag 11, G beginnt direkt danach an Tag 12. E hat **0 Tage** Puffer.',
      'Meldung 1: 3 Tage passen in den Puffer von 4 Tagen. Eine teurere Maßnahme ist nicht nötig.',
      'Meldung 2: E hat keinen Puffer. Die Arbeit lässt sich übernehmen, und jemand ist frei. Also **Personal umverteilen**.',
      'Meldung 3: Puffer und freie Leute gibt es nicht, der Termin ist fest. Der Kalender ist zum Start nicht nötig, also wird der **Umfang** gekürzt und mit der Tischlerei abgesprochen.',
      'Meldung 4: Solange die **Ursache** unbekannt ist, kann niemand die richtige Maßnahme wählen.',
    ],
    probe: () => ({ pd: pufferVon(TISCHLEREI, 'D'), pe: pufferVon(TISCHLEREI, 'E') }),
  },
  {
    id: 'p4-8',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K5'],
    titel: 'Digitales Gruppenbuch in der Kita',
    text: 'Eine Kita ersetzt ihr Gruppenbuch aus Papier durch ein Programm auf Tablets. Bei einem ersten Treffen wurden diese Arbeiten gesammelt:\n- Tablets kaufen\n- Kinder und Gruppen im Programm anlegen\n- Eltern über die Umstellung informieren\n- Programme vergleichen\n- WLAN in den Gruppenräumen prüfen\n- Erzieherinnen und Erzieher einweisen\na) Erstellen Sie einen Projektstrukturplan mit den drei Teilaufgaben Beschaffung, Einrichtung und Einführung. Ordnen Sie jede Arbeit einer Teilaufgabe zu und nummerieren Sie alles.\nb) Ergänzen Sie zur Teilaufgabe Einführung ein weiteres sinnvolles Arbeitspaket.\nc) Jemand schlägt vor, die Teilaufgaben nach Kalenderwochen zu benennen. Erläutern Sie, warum das nicht in einen Projektstrukturplan gehört.\nd) Formulieren Sie einen Meilenstein für das Ende der Teilaufgabe Einrichtung.',
    musterTabelle: {
      kopf: ['1 Beschaffung', '2 Einrichtung', '3 Einführung'],
      zeilen: [
        ['1.1 Programme vergleichen', '2.1 WLAN in den Gruppenräumen prüfen', '3.1 Eltern über die Umstellung informieren'],
        ['1.2 Tablets kaufen', '2.2 Kinder und Gruppen im Programm anlegen', '3.2 Erzieherinnen und Erzieher einweisen'],
        ['', '', '3.3 Kurzanleitung schreiben'],
      ],
    },
    musterText: 'Ganz oben steht das Projekt „Digitales Gruppenbuch“, darunter stehen die drei Teilaufgaben, darunter die Arbeitspakete.\nc) Der Projektstrukturplan zeigt, was zu tun ist, und nicht, wann es geschieht. Termine gehören in den Zeitplan, zum Beispiel in ein Gantt-Diagramm.\nd) „Am 20. August sind alle Kinder und Gruppen im Programm angelegt, und das WLAN funktioniert in jedem Gruppenraum.“',
    pruefliste: [
      'a) **Drei Ebenen**: Projekt, Teilaufgaben, Arbeitspakete',
      'a) Alle sechs Arbeiten stehen **genau einmal** und an einer passenden Stelle',
      'a) Die **Nummern** zeigen die Zugehörigkeit, z. B. 2.1 unter 2',
      'b) Ein weiteres Arbeitspaket, als **Tätigkeit** formuliert',
      'c) Der PSP zeigt, **was** zu tun ist, **nicht wann**',
      'd) Der Meilenstein nennt ein **fertiges Ergebnis**, keine Tätigkeit',
      'd) Der Meilenstein hat **keine Dauer**, nennt also keinen Zeitraum. Ein Datum ist gut, aber nicht nötig',
    ],
    hinweise: 'Die Reihenfolge der Arbeitspakete innerhalb einer Teilaufgabe ist egal. „WLAN prüfen“ passt auch zur Beschaffung, wenn du es als Vorbereitung für den Kauf siehst.',
  },
  {
    id: 'p4-9',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4', 'K5'],
    titel: 'Kartenzahlung im Stadtbad',
    text: 'Ein Stadtbad führt die Kartenzahlung ein. Im Team kommen Fragen auf. Wähle bei a) bis d) die Darstellung, die genau für diese Frage gemacht ist.',
    felder: [
      wahl('a', 'a) „Haben wir an alle Arbeiten gedacht? Um Termine geht es noch nicht.“', DARSTELLUNG, 'Projektstrukturplan'),
      wahl('b', 'b) „Wann kann der Einbau der Lesegeräte frühestens beginnen, und wann muss er spätestens beginnen? Ich brauche beide Zahlen direkt am Vorgang.“', DARSTELLUNG, 'Netzplan'),
      wahl('c', 'c) „In welcher Woche laufen Schulung und Umbau gleichzeitig? Das soll man auf einer Zeitachse sofort sehen.“', DARSTELLUNG, 'Gantt-Diagramm'),
      wahl('d', 'd) „Zu welcher Teilaufgabe gehört das Testen der Lesegeräte?“', DARSTELLUNG, 'Projektstrukturplan'),
      wahl('e', 'e) Wie heißt die kleinste Einheit in der Darstellung, die zu d) passt?', ['Vorgangsknoten', 'Meilenstein', 'Arbeitspaket', 'Teilaufgabe'], 'Arbeitspaket'),
      wahl('f', 'f) Welcher Eintrag ist als Meilenstein gut formuliert?', ['Lesegeräte einbauen', 'Alle Lesegeräte sind eingebaut und getestet', 'Jeden Montag Besprechung im Team', 'Einbauwoche'], 'Alle Lesegeräte sind eingebaut und getestet'),
      wahl('g', 'g) Wie lange dauert ein Meilenstein?', ['einen Tag', 'bis zum nächsten Meilenstein', 'gar nicht, er ist ein Zeitpunkt', 'so lange wie die Phase davor'], 'gar nicht, er ist ein Zeitpunkt'),
    ],
    loesung: [
      'a) und d): Der **Projektstrukturplan** zeigt, was zu tun ist, gegliedert in Teilaufgaben und Arbeitspakete.',
      'b): Früheste und späteste Zeitpunkte stehen im **Netzplan** an jedem Vorgang.',
      'c): Im **Gantt-Diagramm** liegen gleichzeitige Arbeiten als Balken über denselben Tagen oder Wochen.',
      'e): Die kleinste Einheit im Projektstrukturplan ist das **Arbeitspaket**.',
      'f) und g): Ein Meilenstein nennt ein **fertiges Ergebnis zu einem Zeitpunkt**. Er hat keine Dauer. Einbauen, Besprechung und Einbauwoche sind Tätigkeiten oder Zeiträume.',
    ],
  },
  {
    id: 'p4-10',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K5'],
    titel: 'Stadtarchiv wird digital',
    text: 'Ein Stadtarchiv lässt seine Akten scannen. Das Gantt-Diagramm zeigt den Plan, eine Spalte steht für **eine Woche**. Pfeile sind nicht eingezeichnet, die Vorgänger stehen in der Tabelle. Lies die Antworten ab.',
    tabelle: liste(ARCHIV, 'Wochen'),
    gantt: { vorgaenge: ARCHIV, einheit: 'Wochen' },
    felder: [
      zahl('ende', 'Nach wie vielen Wochen ist das Projekt frühestens fertig?', 15, 0, 'Wochen'),
      zahl('pd', 'Wie viele Wochen Puffer hat D?', 2, 0, 'Wochen'),
      zahl('pc', 'Wie viele Wochen Puffer hat C?', 1, 0, 'Wochen'),
      wahl('max', 'Welcher Vorgang hat den größten Puffer?', ['C', 'D', 'E', 'H', 'I'], 'H'),
      zahl('ph', 'Wie viele Wochen sind das?', 4, 0, 'Wochen'),
      wahl('ms', 'Der Meilenstein „Alle Akten sind gescannt“ soll ins Diagramm. Wie trägst du ihn ein?', ['als Balken über Woche 8 bis 13', 'als Pfeil von G nach I', 'als Raute am Ende von Woche 13', 'als Raute am Anfang von Woche 8'], 'als Raute am Ende von Woche 13'),
      zahl('spaet', 'Die Stadt will das Archiv schon nach 13 Wochen freigeben. Wie viele Wochen fehlen?', 2, 0, 'Wochen'),
    ],
    loesung: [
      'Am weitesten rechts endet J, in Woche **15**.',
      'D endet in Woche 3, der Nachfolger F beginnt in Woche 6. Frei sind Woche 4 und 5, also **2 Wochen**.',
      'Hinter C beginnt E ohne Lücke. E endet in Woche 6, G beginnt in Woche 8: Frei ist Woche 7. E hat 1 Woche Puffer, und C hat sie damit auch: **1 Woche**.',
      'H endet in Woche 10, J beginnt in Woche 15. Frei sind Woche 11 bis 14, also **4 Wochen**. Das ist der größte Puffer.',
      'Das Ergebnis liegt vor, wenn G fertig ist, also am Ende von Woche 13. Ein Meilenstein hat keine Dauer, deshalb eine **Raute** und kein Balken.',
      'Es fehlen 15 − 13 = **2 Wochen**.',
    ],
    probe: () => {
      const { dauer } = spieleDurch(ARCHIV);
      return { ende: dauer, pd: pufferVon(ARCHIV, 'D'), pc: pufferVon(ARCHIV, 'C'), max: groessterPuffer(ARCHIV), ph: pufferVon(ARCHIV, 'H'), spaet: dauer - 13 };
    },
  },
  {
    id: 'p4-11',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K6'],
    titel: 'Schlüsselkarten im Hotel',
    text: 'Ein Hotel stellt auf elektronische Türschlösser um. Tabelle und Gantt-Diagramm zeigen den ursprünglichen Plan in Arbeitstagen. Mit dem Hotel ist vereinbart, dass nach **20 Arbeitstagen** alles fertig ist. Der Einbau der Schlösser (E) dauert nun **fünf Tage länger** als geplant.\na) Ermitteln Sie, um wie viele Arbeitstage der vereinbarte Termin verfehlt wird, wenn nichts unternommen wird.\nb) Ein Kollege schlägt vor, die Software (D) schneller einzurichten. Erläutern Sie, warum das den Termin nicht rettet.\nc) Beschreiben Sie zwei unterschiedliche Maßnahmen, die helfen, den Termin doch noch zu halten.\nd) Beide Maßnahmen reichen nicht aus. Beschreiben Sie, was die Projektleitung gegenüber dem Hotel jetzt tun muss.',
    tabelle: liste(HOTEL, 'Tagen'),
    gantt: { vorgaenge: HOTEL },
    musterText: 'a) Der Plan endet nach 18 Tagen. E hat keinen Puffer, das Projekt endet also erst nach 18 + 5 = 23 Tagen. Der Termin wird um 23 − 20 = 3 Arbeitstage verfehlt.\nb) D liegt nicht auf dem kritischen Weg. Nach F, dem Nachfolger von D, sind bis zum Gesamttest noch Tage frei. Der Gesamttest wartet auf den Einbau der Schlösser. Wird D früher fertig, beginnt er trotzdem nicht früher.\nc) 1. Eine zweite Monteurin hilft beim Einbau. Die Türen lassen sich aufteilen, so wird E schneller fertig.\n2. Nach Absprache mit dem Hotel werden zuerst nur die Zimmertüren umgestellt, die Lagerräume folgen später. So sind bis zum Termin weniger Schlösser einzubauen.\nd) Sie informiert das Hotel sofort über den Verzug und den Grund und vereinbart einen neuen Termin. So kann sich das Hotel darauf einstellen.',
    pruefliste: [
      'a) Neues Projektende nach **23 Tagen** (18 + 5)',
      'a) Termin um **3 Arbeitstage** verfehlt',
      'b) D liegt **nicht auf dem kritischen Weg** oder hat selbst Puffer',
      'b) Der Gesamttest **wartet auf E**, oder: Das Projekt endet nur früher, wenn der **kritische Weg** kürzer wird',
      'c) Erste Maßnahme beschrieben, die den **kritischen Weg** verkürzt, z. B. den Einbau',
      'c) Zweite, **andere** Maßnahme beschrieben, die ebenfalls dort hilft',
      'd) Das Hotel **früh informieren**',
      'd) Einen **neuen Termin** vereinbaren',
    ],
    hinweise: 'Bei c) gilt auch: die Einweisung schon während des Gesamttests beginnen, wenn das fachlich möglich ist. Das spart aber nur einen der drei fehlenden Tage. „Puffer nutzen“ zählt nur für die 2 Tage zwischen Projektende und vereinbartem Termin, und die sind in a) schon verbraucht.',
  },
  {
    id: 'p4-12',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K7'],
    titel: 'Messestand rechtzeitig fertig',
    text: 'Ein Messestand muss am **Donnerstag, 14. Oktober** abends fertig aufgebaut sein. Der Aufbau dauert **9 Arbeitstage**. Gearbeitet wird von Montag bis Freitag, einen Feiertag gibt es in dieser Zeit nicht.\na) An welchem Tag muss der Aufbau spätestens beginnen?\nb) Der Lieferant meldet: Das Material kommt erst am Dienstag, 5. Oktober morgens. Reicht die Zeit dann noch?',
    felder: [
      wahl('w', 'a) Spätester Beginn: Wochentag', ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'], 'Montag'),
      zahl('t', 'a) Spätester Beginn: Tag im Oktober', 4),
      zahl('v', 'b) Arbeitstage vom 5. bis zum 14. Oktober, beide Tage mitgezählt', 8),
      wahl('r', 'b) Reicht die Zeit?', ['Ja, es bleibt ein Tag übrig.', 'Ja, genau.', 'Nein, es fehlt ein Arbeitstag.', 'Nein, es fehlen drei Arbeitstage.'], 'Nein, es fehlt ein Arbeitstag.'),
    ],
    loesung: [
      'Rückwärts zählen, der 14. zählt mit: Donnerstag 14., Mittwoch 13., Dienstag 12., Montag 11. Das sind 4 Arbeitstage.',
      'Das Wochenende 9. und 10. Oktober zählt nicht. In der Woche davor liegen 5 Arbeitstage: Freitag 8. bis Montag 4. Zusammen 9.',
      'Spätester Beginn ist **Montag, 4. Oktober**.',
      'Ab Dienstag, 5. Oktober bleiben 4 Tage in der ersten Woche und 4 in der zweiten: **8 Arbeitstage**. Es **fehlt einer**.',
    ],
    probe: () => {
      // 14. Oktober in einem Jahr, in dem er auf einen Donnerstag fällt
      const tag = (d) => new Date(2027, 9, d).getDay();
      const arbeit = (d) => tag(d) >= 1 && tag(d) <= 5;
      let d = 14;
      for (let n = arbeit(d) ? 1 : 0; n < 9; ) {
        d--;
        if (arbeit(d)) n++;
      }
      let v = 0;
      for (let x = 5; x <= 14; x++) if (arbeit(x)) v++;
      return { t: d, v, w: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'][tag(d)] };
    },
  },
];
