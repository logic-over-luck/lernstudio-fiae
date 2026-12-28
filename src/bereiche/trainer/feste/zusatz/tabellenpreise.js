// Feste Aufgaben zu Z1 Größter Wert, Zwischentabelle, Verkaufspreis (AP1-20-1-1). Format: ../../modellieren/README.md, dazu `code`, freie Felder (`typ`),
// `art: 'schreiben'` und `probe`; nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
import { ct, euro, f, imBlatt, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-20-1-1';
const RAUM = ['AP1'];
const zeilen = (...z) => z.join('\n');

export default [
  {
    id: 'z1-1',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1'],
    titel: 'Die flachste Stelle im Fahrwasser',
    text: 'Ein Vermessungsschiff misst, wie tief der Grund unter dem Wasserspiegel liegt. Das Array `hoehe` enthält n Messwerte in Metern (Index 0 bis n − 1). Alle sind negativ, z. B. −38 oder −12. Die flachste Stelle hat den **größten** Wert.\na) Schreiben Sie in Pseudocode einen Ablauf, der den größten Wert und seine Position im Array ermittelt und am Ende beides ausgibt.\nb) Eine Kollegin setzt die Variable für den größten Wert am Anfang auf 0. Erklären Sie, was ihr Programm dann als größten Wert ausgibt und warum.',
    musterText:
      'a)\n`max = hoehe[0]`\n`pos = 0`\n`Für i von 1 bis n - 1`\n`    Wenn hoehe[i] > max dann`\n`        max = hoehe[i]`\n`        pos = i`\n`    Ende Wenn`\n`Ende Für`\n`Ausgabe max, pos`\nb) Es gibt 0 aus. Kein Messwert ist größer als 0, deshalb wird die 0 nie ersetzt. Eine Stelle mit 0 m gibt es aber gar nicht.',
    pruefliste: [
      'a) Vor der Schleife wird der **erste Messwert** gemerkt, z. B. `max = hoehe[0]`',
      'a) Vor der Schleife bekommt auch die **Position** einen Startwert, hier 0',
      'a) Die Schleife geht bis zum **letzten Index n − 1**, nicht weiter',
      'a) In der Schleife wird jeder Wert mit dem gemerkten Wert **verglichen** (`>`)',
      'a) Ist er größer, werden **Wert und Position** ersetzt',
      'a) Die Ausgabe steht **hinter** der Schleife und nennt Wert und Position',
      'b) Es steht da, dass **0** herauskommt',
      'b) Begründet: Kein Messwert ist **größer als 0**, also wird die 0 nie ersetzt',
    ],
    hinweise:
      'Es zählt die Logik, nicht die Schreibweise. Auch richtig: Die Schleife beginnt bei 0, eine Solange-Schleife mit Zähler oder `>=` statt `>`. Statt des ersten Messwerts darf auch ein Startwert stehen, der sicher kleiner ist als jeder Messwert.',
  },
  {
    id: 'z1-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1'],
    titel: 'Der schnellste Lauf im Seifenkistenrennen',
    text: 'Ein Verein stoppt beim Seifenkistenrennen sechs Läufe in Sekunden. Der Pseudocode sucht den schnellsten Lauf. Spiel ihn Zeile für Zeile durch.',
    code: zeilen(
      'zeiten = [48, 52, 45, 51, 43, 43]',
      'min = zeiten[0]',
      'pos = 0',
      'Für i von 1 bis 5',
      '    Wenn zeiten[i] < min dann',
      '        min = zeiten[i]',
      '        pos = i',
      '    Ende Wenn',
      'Ende Für',
      'Ausgabe min, pos',
    ),
    felder: [
      zahl('a', 'Welcher Wert wird für `min` ausgegeben?', 43),
      zahl('b', 'Welcher Wert wird für `pos` ausgegeben?', 4),
      zahl('c', 'Wie oft wird Zeile 6 ausgeführt?', 2),
      wahl(
        'd',
        'Warum beginnt die Schleife in Zeile 4 bei 1 und nicht bei 0?',
        ['Weil ein Array immer mit Index 1 beginnt.', 'Weil sonst der letzte Lauf fehlen würde.', 'Weil der Lauf mit Index 0 schon in Zeile 2 gemerkt ist.', 'Weil 0 Sekunden keine gültige Zeit ist.'],
        'Weil der Lauf mit Index 0 schon in Zeile 2 gemerkt ist.',
      ),
      wahl(
        'e',
        'Jetzt ist der **langsamste** Lauf gesucht. Welche eine Änderung genügt?',
        ['In Zeile 5 aus `<` ein `>` machen', 'In Zeile 2 mit `zeiten[5]` beginnen', 'In Zeile 4 rückwärts von 5 bis 1 zählen', 'In Zeile 10 zuerst `pos` ausgeben'],
        'In Zeile 5 aus `<` ein `>` machen',
      ),
      wahl(
        'f',
        'Was passiert, wenn man Zeile 7 löscht?',
        ['Der Wert und die Position stimmen beide nicht mehr.', 'Der Wert stimmt, als Position kommt immer 0 heraus.', 'Der Wert ist falsch, die Position stimmt.', 'Es ändert sich nichts.'],
        'Der Wert stimmt, als Position kommt immer 0 heraus.',
      ),
    ],
    loesung: [
      'Gemerkt ist zuerst **48** an Position 0.',
      '52 ist nicht kleiner. 45 ist kleiner, also `min = 45` und `pos = 2`. 51 ist nicht kleiner.',
      '43 ist kleiner, also `min = 43` und `pos = 4`. Die zweite 43 ist **nicht kleiner**, sondern gleich. Es bleibt bei Position **4**.',
      'Ersetzt wurde bei 45 und bei 43, Zeile 6 läuft also **zweimal**.',
      'Für den langsamsten Lauf muss ein **größerer** Wert den gemerkten ersetzen. Nur der Vergleich ändert sich. Der Name `min` passt dann nicht mehr gut, am Ergebnis ändert das nichts.',
      'Ohne Zeile 7 behält `pos` den Startwert 0. Wert und Position muss man **immer zusammen** ersetzen.',
    ],
    probe: () => {
      const zeiten = [48, 52, 45, 51, 43, 43];
      let min = zeiten[0];
      let pos = 0;
      let c = 0;
      for (let i = 1; i <= 5; i++)
        if (zeiten[i] < min) {
          min = zeiten[i];
          pos = i;
          c++;
        }
      return { a: min, b: pos, c };
    },
  },
  {
    id: 'z1-3',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K2'],
    titel: 'Wer spielt welche Rolle?',
    text: 'Ein Tourneetheater speichert seine Schauspieler (`SchauspielerNr`, Name) und seine Stücke (`StueckNr`, Titel) in einer relationalen Datenbank. Ein Schauspieler spielt in mehreren Stücken, und in jedem Stück spielen mehrere Schauspieler. Pro Stück hat ein Schauspieler genau **eine** Rolle, z. B. „Köchin“. Auch die Rolle soll gespeichert werden.',
    felder: [
      wahl('a', 'Kardinalität zwischen Schauspieler und Stück', ['1:1', '1:n', 'n:m'], 'n:m'),
      wahl('b', 'Wie viele Fremdschlüssel gibt es in diesen Tabellen insgesamt?', ['keinen', 'einen', 'zwei', 'drei'], 'zwei'),
      wahl('c', 'Wohin gehört das Attribut Rolle?', ['in die Tabelle Schauspieler', 'in die Zwischentabelle', 'in die Tabelle Stück', 'in alle Tabellen'], 'in die Zwischentabelle'),
      wahl(
        'd',
        'Welche Aufgabe hat `StueckNr` in der Zwischentabelle?',
        [
          'Sie zählt, wie viele Rollen es gibt.',
          'Sie ist dort allein der Primärschlüssel.',
          'Sie wiederholt den Titel, damit man ihn schneller findet.',
          'Sie verweist als Fremdschlüssel auf die Tabelle Stück.',
        ],
        'Sie verweist als Fremdschlüssel auf die Tabelle Stück.',
      ),
      wahl(
        'e',
        'Welcher Primärschlüssel passt für die Zwischentabelle?',
        ['`SchauspielerNr` und `StueckNr` zusammen', 'nur `SchauspielerNr`', 'nur `StueckNr`', 'nur die Rolle'],
        '`SchauspielerNr` und `StueckNr` zusammen',
      ),
      wahl('g', 'Kardinalität zwischen Schauspieler und Zwischentabelle', ['1:1', '1:n', 'n:m'], '1:n'),
      wahl(
        'h',
        'Ein Schauspieler, der schon gespeichert ist, spielt zusätzlich in einem schon gespeicherten Stück mit. Wo kommt eine neue Zeile hinzu?',
        ['nur in der Tabelle Schauspieler', 'in der Tabelle Schauspieler und in der Zwischentabelle', 'nur in der Zwischentabelle', 'in allen Tabellen'],
        'nur in der Zwischentabelle',
      ),
    ],
    loesung: [
      'Zweimal „mehrere“ heißt **n:m**. Dafür braucht man außer Schauspieler und Stück eine **dritte** Tabelle, z. B. Besetzung.',
      'Die Rolle hängt vom Schauspieler **und** vom Stück ab. Deshalb steht sie in der Zwischentabelle.',
      '`SchauspielerNr` und `StueckNr` sind dort **Fremdschlüssel**, das sind die einzigen zwei. Einzeln kommen sie oft vor, zusammen nur einmal. Deshalb sind beide **zusammen** der Primärschlüssel.',
      'Zu einem Schauspieler gehören viele Zeilen der Zwischentabelle, zu jeder Zeile genau ein Schauspieler: **1:n**. Aus einer n:m-Beziehung sind so zwei 1:n-Beziehungen geworden.',
      'Schauspieler und Stück sind schon da. Neu ist nur das **Paar**, also eine Zeile in der Zwischentabelle.',
    ],
  },
  {
    id: 'z1-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2'],
    titel: 'Führerscheine beim Entsorger',
    text: 'Ein Entsorgungsbetrieb speichert seine Fahrer (`FahrerNr`, Name) und die Führerscheinklassen (`Kuerzel`, z. B. C1E, dazu eine Beschreibung). Ein Fahrer besitzt mehrere Klassen, und jede Klasse haben viele Fahrer. Gespeichert werden soll auch, **an welchem Datum** ein Fahrer eine Klasse erworben hat.\na) Geben Sie alle Tabellen mit ihren Attributen an, mit denen Sie diese Daten in einer relationalen Datenbank speichern. Kennzeichnen Sie Primärschlüssel (PK) und Fremdschlüssel (FK).\nb) Begründen Sie, warum das Datum nicht in die Tabelle der Fahrer gehört.',
    musterTabelle: {
      kopf: ['Tabelle', 'Attribute'],
      zeilen: [
        ['Fahrer', 'FahrerNr (PK), Name'],
        ['Klasse', 'Kuerzel (PK), Beschreibung'],
        ['Fahrerlaubnis', 'FahrerNr (PK, FK), Kuerzel (PK, FK), Erwerbsdatum'],
      ],
    },
    musterText: 'b) Ein Fahrer hat mehrere Klassen, jede mit einem eigenen Datum. In seiner Zeile ist aber nur Platz für eins. Das Datum hängt vom Fahrer und von der Klasse ab.',
    pruefliste: [
      'a) Eine Tabelle für die **Fahrer** mit `FahrerNr` als Primärschlüssel und dem Namen',
      'a) Eine Tabelle für die **Klassen** mit `Kuerzel` als Primärschlüssel und der Beschreibung',
      'a) Eine dritte Tabelle, die **Zwischentabelle**',
      'a) Die Zwischentabelle enthält `FahrerNr` **und** `Kuerzel`, beide als **Fremdschlüssel** gekennzeichnet',
      'a) Für die Zwischentabelle ist ein **Primärschlüssel** gekennzeichnet: beide zusammen oder eine eigene Nummer',
      'a) Das **Datum** steht in der Zwischentabelle',
      'b) Begründet: Das Datum hängt von Fahrer **und** Klasse ab, oder zu einem Fahrer gehören **mehrere** Erwerbsdaten',
    ],
    hinweise:
      'Der Name der Zwischentabelle ist frei. Steht `Kuerzel` in der Tabelle Fahrer, könnte dort jeder Fahrer nur eine Klasse haben. Name oder Beschreibung gehören nicht in die Zwischentabelle, sonst sind sie doppelt gespeichert.',
  },
  {
    id: 'z1-5',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3'],
    titel: 'Ein Mischpult für den Proberaum',
    text: 'Ein Musikhaus bekommt ein Mischpult zum Bezugspreis von 560 €. Es rechnet mit 25 % Handlungskosten, 5 % Gewinn und 19 % Umsatzsteuer. Kunden dürfen bei schneller Zahlung 2 % Skonto abziehen, und das soll im Preis schon eingerechnet sein.\nFüll das Kalkulationsschema aus.',
    rechenblatt: {
      kopf: ['Zeile', 'Prozentsatz', 'Betrag'],
      zeilen: [
        ['Bezugspreis', '', '560,00 €'],
        ['Handlungskosten', '25 %', f('h')],
        ['= Selbstkosten', '', f('s')],
        ['Gewinn', '5 %', f('g')],
        ['= Barverkaufspreis', '', f('b')],
        ['Kundenskonto', '2 %', f('k')],
        ['= Nettoverkaufspreis', '', f('n')],
        ['Umsatzsteuer', '19 %', f('u')],
        ['= Bruttoverkaufspreis', '', f('p')],
      ],
      rechtsbuendig: [1, 2],
    },
    felder: [
      ['h', 'Handlungskosten', 140],
      ['s', 'Selbstkosten', 700],
      ['g', 'Gewinn', 35],
      ['b', 'Barverkaufspreis', 735],
      ['k', 'Kundenskonto', 15],
      ['n', 'Nettoverkaufspreis', 750],
      ['u', 'Umsatzsteuer', 142.5],
      ['p', 'Bruttoverkaufspreis', 892.5],
    ].map(([id, label, e]) => imBlatt(euro(id, label, e))),
    loesung: [
      'Handlungskosten: 25 % von 560 € = **140 €**. Selbstkosten: 560 € + 140 € = **700 €**.',
      'Der Gewinn kommt auf die Selbstkosten: 5 % von 700 € = **35 €**. Barverkaufspreis: **735 €**.',
      'Beim Skonto zuerst den Nettoverkaufspreis rechnen: 735 € sind 98 % davon, also 735 € ÷ 0,98 = **750 €**.',
      'Das Skonto ist der Unterschied: 750 € − 735 € = **15 €**. Probe: 2 % von 750 € = 15 €.',
      'Umsatzsteuer: 19 % von 750 € = **142,50 €**. Bruttoverkaufspreis: **892,50 €**.',
    ],
    probe: () => {
      const h = 560 * 0.25;
      const s = 560 + h;
      const g = s * 0.05;
      const b = s + g;
      const n = ct(b / 0.98);
      const u = ct(n * 0.19);
      return { h, s, g, b, k: ct(n - b), n, u, p: ct(n + u) };
    },
  },
  {
    id: 'z1-6',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3'],
    titel: 'WLAN für den Gasthof',
    text: 'Ein Elektrobetrieb kalkuliert ein Angebot: Er soll in einem Gasthof WLAN einrichten.\n- Material: 1.284 €\n- Arbeitszeit: 18 Stunden zu je 62 €\n- Gemeinkosten: 20 % auf Material und Arbeitszeit\n- Gewinn: 10 %\n- Umsatzsteuer: 19 %\nSkonto gibt es nicht.',
    felder: [
      euro('e', 'Einzelkosten (Material und Arbeitszeit)', 2400),
      euro('s', 'Selbstkosten', 2880),
      euro('n', 'Nettoverkaufspreis', 3168),
      euro('u', 'Umsatzsteuer', 601.92),
      euro('b', 'Bruttoverkaufspreis', 3769.92),
      wahl(
        'w',
        'Ein Kollege schlägt auf die Einzelkosten einmal 30 % auf, weil 20 % und 10 % zusammen 30 % sind. Was kommt dabei heraus?',
        ['derselbe Nettoverkaufspreis', 'ein zu hoher Nettoverkaufspreis', 'ein zu niedriger Nettoverkaufspreis'],
        'ein zu niedriger Nettoverkaufspreis',
      ),
    ],
    loesung: [
      'Arbeitszeit: 18 × 62 € = 1.116 €. Einzelkosten: 1.284 € + 1.116 € = **2.400 €**.',
      'Selbstkosten: 2.400 € × 1,20 = **2.880 €**.',
      'Gewinn 10 % auf die Selbstkosten: 2.880 € × 1,10 = **3.168 €**. Weil es kein Skonto gibt, ist das schon der Nettoverkaufspreis.',
      'Umsatzsteuer: 3.168 € × 0,19 = **601,92 €**. Bruttoverkaufspreis: 3.168,00 € + 601,92 € = **3.769,92 €**.',
      'Der Kollege kommt auf 2.400 € × 1,30 = 3.120 €. Das ist **zu wenig**, weil der Gewinn dann nicht auf die Gemeinkosten gerechnet wird.',
    ],
    probe: () => {
      const e = 1284 + 18 * 62;
      const s = ct(e * 1.2);
      const n = ct(s * 1.1);
      const u = ct(n * 0.19);
      return {
        e,
        s,
        n,
        u,
        b: ct(n + u),
        w: ['ein zu niedriger Nettoverkaufspreis', 'derselbe Nettoverkaufspreis', 'ein zu hoher Nettoverkaufspreis'][1 + Math.sign(ct(e * 1.3) - n)],
      };
    },
  },
  {
    id: 'z1-7',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3'],
    titel: 'Gabelstapler mit 3 % Skonto',
    text: 'Ein Händler verkauft einen gebrauchten Gabelstapler. Sein Barverkaufspreis liegt bei 9.700 €. So viel soll netto übrig bleiben, **nachdem** der Kunde 3 % Skonto abgezogen hat.\nSein Lehrling rechnet dafür 9.700 € × 1,03.',
    felder: [
      euro('n', 'Richtiger Nettoverkaufspreis', 10000),
      euro('b', 'Bruttoverkaufspreis dazu (19 % Umsatzsteuer)', 11900),
      euro('l', 'Nettoverkaufspreis des Lehrlings', 9991),
      euro('r', 'Was beim Preis des Lehrlings nach Abzug von 3 % Skonto netto übrig bleibt', 9691.27),
      euro('d', 'Um diesen Betrag liegt das unter den 9.700 €', 8.73),
      wahl(
        'w',
        'Warum ist die Rechnung des Lehrlings falsch?',
        [
          'Skonto darf man nie in den Preis einrechnen.',
          'Das Skonto wird von den Selbstkosten berechnet, nicht vom Verkaufspreis.',
          'Er hätte zuerst die Umsatzsteuer aufschlagen müssen.',
          'Der Kunde zieht die 3 % vom höheren Preis ab, nicht von 9.700 €.',
        ],
        'Der Kunde zieht die 3 % vom höheren Preis ab, nicht von 9.700 €.',
      ),
    ],
    loesung: [
      'Der gesuchte Preis ist 100 %. Nach dem Abzug bleiben 97 %, und das sind 9.700 €. Also 9.700 € ÷ 0,97 = **10.000 €**.',
      'Brutto: 10.000 € × 1,19 = **11.900 €**.',
      'Der Lehrling kommt auf 9.700 € × 1,03 = **9.991 €**.',
      'Davon zieht der Kunde 3 % ab: 9.991 € × 0,97 = **9.691,27 €**. Es fehlen **8,73 €**.',
      'Probe für den richtigen Preis: 10.000 € × 0,97 = 9.700 €. Das passt genau.',
    ],
    probe: () => {
      const n = ct(9700 / 0.97);
      const l = ct(9700 * 1.03);
      const r = ct(l * 0.97);
      return { n, b: ct(n * 1.19), l, r, d: ct(9700 - r) };
    },
  },
];
