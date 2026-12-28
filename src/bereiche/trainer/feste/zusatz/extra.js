// Feste Aufgaben zu Z1 Größter Wert, Zwischentabelle, Verkaufspreis (AP1-20-1-1). Format: ../../modellieren/README.md, dazu `code`, freie Felder (`typ`),
// `art: 'schreiben'` und `probe`; nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
import { ct, euro, f, imBlatt, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-20-1-1';
const RAUM = ['AP1'];
const zeilen = (...z) => z.join('\n');

const OPT_RECHT = ['einfaches Nutzungsrecht', 'ausschließliches Nutzungsrecht', 'Named-User-Lizenz', 'Concurrent-User-Lizenz', 'Volumenlizenz'];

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
  {
    id: 'z1-8',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4'],
    titel: 'Lizenzen für den Flugplatz',
    text: 'Auf einem Flugplatz nutzen 75 Beschäftigte ein Programm für Wartungspläne. Sie arbeiten in Schichten, höchstens 28 sind gleichzeitig angemeldet. Der Hersteller bietet zwei Modelle an:\n- Named User: 96 € je Lizenz und Jahr\n- Concurrent User: 240 € je Lizenz und Jahr\nJeder Beschäftigte soll das Programm nutzen können, ohne warten zu müssen.',
    felder: [
      zahl('a', 'Nötige Named-User-Lizenzen', 75),
      zahl('b', 'Nötige Concurrent-User-Lizenzen', 28),
      euro('c', 'Kosten im Jahr mit Named User', 7200),
      euro('d', 'Kosten im Jahr mit Concurrent User', 6720),
      wahl('e', 'Welches Modell ist günstiger?', ['Named User', 'Concurrent User', 'beide kosten gleich viel'], 'Concurrent User'),
      euro('g', 'Ersparnis im Jahr mit dem günstigeren Modell', 480),
      wahl(
        'h',
        'Die Schichten überschneiden sich künftig, dann sind bis zu 32 gleichzeitig angemeldet. Welches Modell ist jetzt günstiger?',
        ['Named User', 'Concurrent User', 'beide kosten gleich viel'],
        'Named User',
      ),
    ],
    loesung: [
      'Named User gehört fest zu einer Person. Gezählt werden **alle**, also **75**.',
      'Bei Concurrent User zählt nur die Höchstzahl gleichzeitig, also **28**.',
      'Named User: 75 × 96 € = **7.200 €**. Concurrent User: 28 × 240 € = **6.720 €**.',
      'Concurrent User spart 7.200 € − 6.720 € = **480 €** im Jahr.',
      'Bei 32 gleichzeitig: 32 × 240 € = 7.680 €. Named User kostet weiter 7.200 € und ist dann **günstiger**.',
    ],
    probe: () => {
      const c = 75 * 96;
      const d = 28 * 240;
      const guenstig = (n, k) => (n < k ? 'Named User' : n > k ? 'Concurrent User' : 'beide kosten gleich viel');
      return {
        a: 75,
        b: 28,
        c,
        d,
        e: guenstig(c, d),
        g: Math.abs(c - d),
        h: guenstig(c, 32 * 240),
      };
    },
  },
  {
    id: 'z1-9',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K5'],
    titel: 'Die Käserei will das Programm ganz für sich',
    text: 'Eine Käserei lässt sich von einem selbstständigen Entwickler ein Programm schreiben. Es berechnet, wann ein Käse reif ist. Im Entwurf des Vertrags steht: „Der Entwickler überträgt der Käserei sein Urheberrecht.“ Die Käserei will vor allem, dass keine andere Käserei das Programm bekommt.\na) Beurteilen Sie den Satz aus dem Vertrag und begründen Sie Ihr Urteil.\nb) Erklären Sie den Unterschied zwischen einem einfachen und einem ausschließlichen Nutzungsrecht.\nc) Wählen Sie das Recht, das zum Wunsch der Käserei passt, und begründen Sie die Wahl.',
    musterText:
      'a) Der Satz geht so nicht. Das Urheberrecht bleibt immer beim Entwickler, er kann es nicht übertragen. Er kann der Käserei nur Nutzungsrechte geben.\nb) Bei einem einfachen Nutzungsrecht darf der Kunde das Programm nutzen, andere dürfen es auch. Bei einem ausschließlichen darf es nur dieser eine Kunde nutzen.\nc) Das ausschließliche Nutzungsrecht. Damit darf der Entwickler das Programm keiner anderen Käserei geben.',
    pruefliste: [
      'a) Klares Urteil: So geht es **nicht**',
      'a) Begründet: Das Urheberrecht **bleibt beim Entwickler** oder ist nicht übertragbar',
      'b) **Einfach**: Der Kunde darf nutzen, **andere auch**',
      'b) **Ausschließlich**: **Nur** dieser eine Kunde darf nutzen',
      'c) Gewählt ist das **ausschließliche** Nutzungsrecht',
      'c) Begründet mit dem Fall: Keine **andere Käserei** bekommt das Programm',
    ],
    hinweise: 'Dass das Urheberrecht vererbt werden kann, ist richtig, aber hier nicht gefragt. „Die Käserei hat bezahlt“ ändert nichts an a).',
  },
  {
    id: 'z1-10',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Fünf Sätze aus fünf Verträgen',
    text: 'Eine Beraterin für Softwareverträge hat fünf Sätze markiert. Welcher Begriff passt? Jeder kommt genau einmal vor.',
    felder: [
      wahl('a', '„Die Lizenz ist auf Frau Celik ausgestellt. Kollegen dürfen sie nicht mitbenutzen.“', OPT_RECHT, 'Named-User-Lizenz'),
      wahl('b', '„Mit diesem einen Vertrag darf die Universität das Programm auf 900 Rechnern installieren, zu einem niedrigeren Preis je Rechner.“', OPT_RECHT, 'Volumenlizenz'),
      wahl('c', '„Sie dürfen das Spiel nutzen. Der Hersteller verkauft es auch an andere Kunden.“', OPT_RECHT, 'einfaches Nutzungsrecht'),
      wahl('d', '„Es können bis zu 12 beliebige Beschäftigte zur selben Zeit angemeldet sein.“', OPT_RECHT, 'Concurrent-User-Lizenz'),
      wahl('e', '„Nur der Auftraggeber darf das Programm nutzen, auch der Entwickler selbst nicht mehr.“', OPT_RECHT, 'ausschließliches Nutzungsrecht'),
      wahl(
        'f',
        'Wer ist im letzten Vertrag der **Urheber** des Programms?',
        ['der Auftraggeber, weil er allein es nutzen darf', 'weiterhin der Entwickler, der es geschrieben hat', 'niemand mehr, das Recht ist mit dem Verkauf erloschen'],
        'weiterhin der Entwickler, der es geschrieben hat',
      ),
    ],
    loesung: [
      'Eine Person mit Namen: **Named-User-Lizenz**.',
      'Ein Vertrag für sehr viele Rechner mit günstigerem Preis: **Volumenlizenz**.',
      'Andere dürfen es auch nutzen: **einfaches Nutzungsrecht**.',
      'Es zählt nur, wie viele zur selben Zeit angemeldet sind: **Concurrent-User-Lizenz**.',
      'Nur einer darf: **ausschließliches Nutzungsrecht**.',
      'Auch mit dem ausschließlichen Nutzungsrecht bleibt der Entwickler **Urheber**. Verkauft hat er nur das Recht zur Nutzung.',
    ],
  },
  {
    id: 'z1-11',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K6'],
    titel: 'Zwei Laufwerke für die Höhlenforscher',
    text: 'Ein Institut für Höhlenforschung richtet an einem Notebook mit UEFI zwei neue, leere Laufwerke ein: Laufwerk A mit 6 TB für Messdaten und Laufwerk B mit 1 TB für Fotos.',
    felder: [
      wahl('a', 'Welche Partitionstabelle passt für Laufwerk A?', ['MBR', 'NTFS', 'GPT', 'UEFI'], 'GPT'),
      wahl(
        'b',
        'Was wäre mit der älteren Partitionstabelle bei Laufwerk A passiert?',
        ['Das Laufwerk wäre schneller, aber lauter.', 'Nur etwa 2 TiB wären nutzbar.', 'Alle Dateien wären automatisch verschlüsselt.', 'Nur Dateien bis 4 GB wären möglich.'],
        'Nur etwa 2 TiB wären nutzbar.',
      ),
      wahl('c', 'Könnte man Laufwerk B auch mit der älteren Tabelle ganz nutzen?', ['ja', 'nein'], 'ja'),
      wahl(
        'd',
        'Eine Forscherin sagt: „Dann nehmen wir NTFS statt GPT.“ Was stimmt?',
        [
          'NTFS und GPT sind zwei Namen für dasselbe.',
          'NTFS ist die neuere Partitionstabelle.',
          'NTFS ist ein Dateisystem und kommt erst beim Formatieren in die Partition.',
          'NTFS ist die Firmware und startet das Notebook.',
        ],
        'NTFS ist ein Dateisystem und kommt erst beim Formatieren in die Partition.',
      ),
    ],
    loesung: [
      '6 TB sind mehr als 2 TiB, also **GPT**. NTFS ist ein Dateisystem, UEFI die Firmware des Notebooks.',
      'Die ältere Partitionstabelle heißt MBR. Sie verwaltet nur etwa **2 TiB**, der Rest bliebe ungenutzt.',
      '1 TB liegt unter der Grenze, das ginge auch mit **MBR**. Bei einem neuen Notebook nimmt man trotzdem GPT.',
      'Erst kommt die Partitionstabelle, dann die Partition, dann das **Dateisystem**. Man braucht also GPT **und** z. B. NTFS.',
    ],
  },
  {
    id: 'z1-12',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K6'],
    titel: 'Platz für Luftbilder',
    text: 'Ein Betrieb für Luftbilder baut in einen PC mit UEFI eine neue Festplatte mit 12 TB ein. Beim Einrichten fragt das Betriebssystem: „MBR oder GPT?“\na) Entscheiden Sie sich und begründen Sie Ihre Wahl.\nb) Der Chef meint: „Dann ist die Platte ja schon mit einem Dateisystem fertig.“ Erklären Sie ihm, warum das nicht stimmt.',
    musterText:
      'a) GPT. MBR verwaltet nur Laufwerke bis etwa 2 TiB, der größte Teil der 12 TB wäre nicht nutzbar.\nb) GPT ist nur die Partitionstabelle. Sie sagt, wo welche Partition liegt. Das Dateisystem, z. B. NTFS, kommt erst beim Formatieren in die Partition.',
    pruefliste: [
      'a) Gewählt ist **GPT**',
      'a) Begründet mit der Grenze von MBR: nur etwa **2 TiB** nutzbar',
      'b) GPT ist eine **Partitionstabelle** oder legt fest, wo die Partitionen liegen',
      'b) Das **Dateisystem** kommt erst mit dem **Formatieren** dazu',
    ],
    hinweise: '„GPT ist neuer“ reicht bei a) als Begründung nicht. „GPT gehört zu UEFI“ ist ein guter zweiter Grund, die Grenze sollte trotzdem dastehen.',
  },
];
