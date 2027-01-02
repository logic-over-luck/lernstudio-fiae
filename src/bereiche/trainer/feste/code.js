// Feste Aufgaben zu C1 Schreibtischtest (AP1-11-1-1). Format: ../modellieren/README.md, dazu `code`, freie Felder (`typ`),
// `art: 'schreiben'` und `probe`; nur Aufgaben mit `k` kommen in die Wiederholung (../wiederholung.js).
// `probe` baut den gezeigten Code nach und rechnet wirklich; der Test vergleicht mit `erwartet`.

const zeilen = (...z) => z.join('\n');
const SP = 'AP1-11-1-1';
// Ausgabetext mit und ohne Schlusspunkt, mit und ohne Anführungszeichen
const ausgabe = (t) => [t, t.replace(/\.$/, '')].flatMap((x) => [x, `"${x}"`, `„${x}“`, `'${x}'`]);

export default [
  {
    id: 'c1-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K7', 'K8', 'K2'],
    titel: 'Auswertung im IT-Support',
    text: 'Eine Python-Funktion wertet die Tickets eines Monats aus. Führe einen Schreibtischtest für diesen Aufruf durch und gib die vier Rückgabewerte an. Runde Zahlen auf zwei Nachkommastellen.\n`ergebnis = ticket_auswertung(640, 15000, 421, 32)`',
    code: zeilen(
      'def ticket_auswertung(tickets, minuten, sofort_geloest, offen):',
      '    minuten_je_ticket = minuten / tickets',
      '    quote_sofort = (sofort_geloest / tickets) * 100',
      '    quote_erledigt = ((tickets - offen) / tickets) * 100',
      '    if quote_erledigt > 95:',
      '        ampel = "grün"',
      '    else:',
      '        ampel = "gelb"',
      '    return (minuten_je_ticket, quote_sofort, quote_erledigt, ampel)',
    ),
    felder: [
      { id: 'a', label: 'Minuten je Ticket', typ: 'zahl', erwartet: 23.44, stellen: 2, einheit: 'min' },
      { id: 'b', label: 'Anteil sofort gelöster Tickets', typ: 'zahl', erwartet: 65.78, stellen: 2, einheit: '%' },
      { id: 'c', label: 'Anteil erledigter Tickets', typ: 'zahl', erwartet: 95, stellen: 2, einheit: '%' },
      { id: 'd', label: 'Ampel', typ: 'text', erwartet: 'gelb', erlaubt: ['gelb', '"gelb"', '„gelb“'] },
    ],
    loesung: [
      'Werte der Reihe nach zuordnen: tickets = 640, minuten = 15000, sofort_geloest = 421, offen = 32.',
      '15000 / 640 = 23,4375, gerundet **23,44**. In Python behält `/` die Nachkommastellen.',
      '421 / 640 * 100 = 65,78125, gerundet **65,78 %**.',
      '(640 − 32) / 640 * 100 = 608 / 640 * 100 = **95,00 %**.',
      'Genau auf der Grenze: 95 > 95 ist falsch. Also läuft der else-Zweig, die Ampel ist **gelb**.',
    ],
    probe: () => {
      const f = (tickets, minuten, sofort, offen) => {
        const a = minuten / tickets;
        const b = (sofort / tickets) * 100;
        const c = ((tickets - offen) / tickets) * 100;
        const d = c > 95 ? 'grün' : 'gelb';
        return { a, b, c, d };
      };
      return f(640, 15000, 421, 32);
    },
  },
  {
    id: 'c1-2',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3', 'K4'],
    titel: 'Bewertung einer Datensicherung',
    text: 'Eine Funktion bewertet nächtliche Datensicherungen. Übergeben werden die Dauer in Minuten, ob die Sicherung vollständig ist, ob sie verschlüsselt ist und wie viel Prozent des Speichers noch frei sind. Welche Rückgabe liefern diese zwei Aufrufe?\n`1. bewertung_sicherung(45, Wahr, Falsch, 30)`\n`2. bewertung_sicherung(60, Wahr, Wahr, 12)`',
    code: zeilen(
      'Funktion bewertung_sicherung(dauer, vollstaendig, verschluesselt, frei):',
      '    Wenn dauer < 60:',
      '        Wenn vollstaendig:',
      '            Wenn verschluesselt:',
      '                Wenn frei > 30:',
      '                    ergebnis = "Sehr gut"',
      '                Sonst, wenn frei > 10:',
      '                    ergebnis = "Gut, Speicher wird knapp"',
      '                Sonst:',
      '                    ergebnis = "Speicher fast voll"',
      '            Sonst:',
      '                Wenn frei > 30:',
      '                    ergebnis = "Nicht verschlüsselt, Speicher reicht"',
      '                Sonst:',
      '                    ergebnis = "Nicht verschlüsselt, Speicher wird knapp"',
      '        Sonst:',
      '            ergebnis = "Unvollständig"',
      '    Sonst:',
      '        Wenn vollstaendig:',
      '            Wenn verschluesselt:',
      '                ergebnis = "Zu langsam, aber vollständig und verschlüsselt"',
      '            Sonst:',
      '                ergebnis = "Zu langsam und nicht verschlüsselt"',
      '        Sonst:',
      '            ergebnis = "Zu langsam und unvollständig"',
      '    Rückgabe ergebnis',
    ),
    felder: ['a', 'b'].map((id, i) => ({
      id,
      label: `Rückgabe von Aufruf ${i + 1}`,
      optionen: [
        'Sehr gut',
        'Gut, Speicher wird knapp',
        'Speicher fast voll',
        'Nicht verschlüsselt, Speicher reicht',
        'Nicht verschlüsselt, Speicher wird knapp',
        'Unvollständig',
        'Zu langsam, aber vollständig und verschlüsselt',
        'Zu langsam und nicht verschlüsselt',
        'Zu langsam und unvollständig',
      ],
      erwartet: i === 0 ? 'Nicht verschlüsselt, Speicher wird knapp' : 'Zu langsam, aber vollständig und verschlüsselt',
    })),
    loesung: [
      'Aufruf 1: 45 < 60 ist wahr, vollstaendig ist wahr, verschluesselt ist falsch. Also weiter im Sonst auf derselben Einrückung.',
      'Dort steht frei genau auf der Grenze: 30 > 30 ist falsch. Es läuft der Sonst-Zweig: **Nicht verschlüsselt, Speicher wird knapp**.',
      'Aufruf 2: 60 < 60 ist falsch. Der ganze obere Teil wird übersprungen.',
      'vollstaendig ist wahr, verschluesselt ist wahr: **Zu langsam, aber vollständig und verschlüsselt**. Der Wert 12 für frei wird nie gebraucht.',
    ],
    probe: () => {
      const f = (dauer, vollstaendig, verschluesselt, frei) => {
        let ergebnis;
        if (dauer < 60) {
          if (vollstaendig) {
            if (verschluesselt) {
              if (frei > 30) ergebnis = 'Sehr gut';
              else if (frei > 10) ergebnis = 'Gut, Speicher wird knapp';
              else ergebnis = 'Speicher fast voll';
            } else if (frei > 30) ergebnis = 'Nicht verschlüsselt, Speicher reicht';
            else ergebnis = 'Nicht verschlüsselt, Speicher wird knapp';
          } else ergebnis = 'Unvollständig';
        } else if (vollstaendig) {
          if (verschluesselt) ergebnis = 'Zu langsam, aber vollständig und verschlüsselt';
          else ergebnis = 'Zu langsam und nicht verschlüsselt';
        } else ergebnis = 'Zu langsam und unvollständig';
        return ergebnis;
      };
      return { a: f(45, true, false, 30), b: f(60, true, true, 12) };
    },
  },
  {
    id: 'c1-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2', 'K3', 'K6', 'K7', 'K8'],
    titel: 'Werkzeugverleih mit Rabatt',
    text: 'Ein Baumarkt verleiht Werkzeug. Die Tabelle zeigt die Startwerte, der Code berechnet den Gesamtpreis für alle Ausleihen eines Kunden. Berechne die Einzelpreise und den Gesamtpreis, den die Funktion für die Liste unter dem Code zurückgibt.',
    tabelle: { kopf: ['Attribut', 'Startwert'], zeilen: [['maxDays', '14'], ['upTo3Days', '18.00'], ['above3Days', '31.50'], ['insuranceFee', '4.50']] },
    code: zeilen(
      'FUNCTION calculateRental(rentals)',
      '    total = 0',
      '    FOR EACH rental IN rentals',
      '        days = rental["days"]',
      '        IF days > maxDays THEN',
      '            PRINT "Error: Rental period is too long."',
      '        ELSE',
      '            IF days <= 3 THEN',
      '                price = upTo3Days',
      '            ELSE',
      '                price = above3Days',
      '            END IF',
      '            IF rental["insured"] THEN',
      '                price = price + insuranceFee',
      '            END IF',
      '            total = total + price',
      '        END IF',
      '    END FOR',
      '    IF total >= 90 THEN    // discount',
      '        total = total * 0.925',
      '    END IF',
      '    RETURN total',
      'END FUNCTION',
      '',
      'rentals = [',
      '    {"days": 3,  "insured": TRUE},     // Ausleihe 1',
      '    {"days": 15, "insured": TRUE},     // Ausleihe 2',
      '    {"days": 14, "insured": FALSE},    // Ausleihe 3',
      '    {"days": 4,  "insured": TRUE}      // Ausleihe 4',
      ']',
    ),
    felder: [
      { id: 'p1', label: 'Preis Ausleihe 1', typ: 'zahl', erwartet: 22.5, stellen: 2, einheit: '€' },
      {
        id: 'p2',
        label: 'Was passiert bei Ausleihe 2?',
        optionen: [
          'Es werden 36,00 € berechnet und zusätzlich erscheint die Fehlermeldung.',
          'Die Fehlermeldung erscheint und die Funktion endet sofort.',
          'Die Fehlermeldung erscheint, zur Summe kommt nichts dazu.',
          'Sie wird wie eine Ausleihe mit 14 Tagen berechnet.',
        ],
        erwartet: 'Die Fehlermeldung erscheint, zur Summe kommt nichts dazu.',
      },
      { id: 'p3', label: 'Preis Ausleihe 3', typ: 'zahl', erwartet: 31.5, stellen: 2, einheit: '€' },
      { id: 'p4', label: 'Preis Ausleihe 4', typ: 'zahl', erwartet: 36, stellen: 2, einheit: '€' },
      { id: 'g', label: 'Gesamtpreis', typ: 'zahl', erwartet: 83.25, stellen: 2, einheit: '€' },
    ],
    loesung: [
      'Ausleihe 1: 3 > 14 falsch, 3 <= 3 wahr → 18,00 €. Versichert, also + 4,50 € = **22,50 €**.',
      'Ausleihe 2: 15 > 14 ist wahr. Es erscheint nur die Meldung, der ganze ELSE-Teil wird übersprungen. Danach geht die Schleife weiter.',
      'Ausleihe 3: 14 > 14 ist falsch, also wird gerechnet. 14 <= 3 ist falsch → **31,50 €**, ohne Versicherung.',
      'Ausleihe 4: 4 <= 3 ist falsch → 31,50 € + 4,50 € = **36,00 €**.',
      'Summe: 22,50 + 31,50 + 36,00 = 90,00 €. Genau auf der Grenze: 90 >= 90 ist wahr, der Rabatt gilt.',
      '90,00 € * 0,925 = **83,25 €**. Der Rabatt beträgt 7,5 % und wird einmal auf die Summe gerechnet.',
    ],
    probe: () => {
      const maxDays = 14;
      const [upTo3Days, above3Days, insuranceFee] = [18, 31.5, 4.5];
      const einzel = [];
      let total = 0;
      for (const r of [{ days: 3, insured: true }, { days: 15, insured: true }, { days: 14, insured: false }, { days: 4, insured: true }]) {
        if (r.days > maxDays) einzel.push(null);
        else {
          let price = r.days <= 3 ? upTo3Days : above3Days;
          if (r.insured) price = price + insuranceFee;
          total = total + price;
          einzel.push(price);
        }
      }
      if (total >= 90) total = total * 0.925;
      return { p1: einzel[0], p3: einzel[2], p4: einzel[3], g: total };
    },
  },
  {
    id: 'c1-4',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3', 'K5', 'K7', 'K8'],
    titel: 'Laptopwagen für Schulklassen',
    text: 'Eine Schule plant, wie viele Laptopwagen sie für ihre Klassen braucht. Führe einen Schreibtischtest durch.\nÜbersetzung: students = Schüler, carts = Wagen, exam = Klausur.',
    code: zeilen(
      'int calculateCarts(int[] students, bool[] hasExam)',
      '{',
      '    int totalCarts = 0;',
      '    int laptopsPerCart = 16;',
      '    for (int i = 0; i < students.Length; i++)',
      '    {',
      '        int size = students[i];',
      '        int carts = 1 + size / laptopsPerCart;',
      '        if (hasExam[i])',
      '            carts = carts + 1;',
      '        totalCarts = totalCarts + carts;',
      '    }',
      '    return totalCarts;',
      '}',
      'int[] classes = { 15, 16, 33, 8 };',
      'bool[] exams = { true, false, true, false };',
      'int result = calculateCarts(classes, exams);',
      'print(result);',
    ),
    felder: [
      { id: 'a', label: 'Wert von `carts` am Ende des Durchlaufs mit i = 1', typ: 'zahl', erwartet: 2 },
      { id: 'b', label: 'Wert von `carts` am Ende des Durchlaufs mit i = 2', typ: 'zahl', erwartet: 4 },
      { id: 'c', label: 'Ausgabe des Programms', typ: 'zahl', erwartet: 9 },
    ],
    loesung: [
      'Alle Zahlen sind `int`, also fällt bei der Division alles hinter dem Komma weg.',
      'i = 0: 1 + 15 / 16 = 1 + 0 = 1, Klausur → 2. Summe 2.',
      'i = 1: 1 + 16 / 16 = 1 + 1 = **2**, keine Klausur. Summe 4. Genau 16 Schüler ergeben also schon den zweiten Wagen.',
      'i = 2: 1 + 33 / 16 = 1 + 2 = 3, Klausur → **4**. Summe 8.',
      'i = 3: 1 + 8 / 16 = 1 + 0 = 1, keine Klausur. Summe 9.',
      'Ausgabe: **9**',
    ],
    probe: () => {
      const classes = [15, 16, 33, 8];
      const exams = [true, false, true, false];
      const je = [];
      let total = 0;
      for (let i = 0; i < classes.length; i++) {
        let carts = 1 + Math.trunc(classes[i] / 16);
        if (exams[i]) carts = carts + 1;
        total = total + carts;
        je.push(carts);
      }
      return { a: je[1], b: je[2], c: total };
    },
  },
  {
    id: 'c1-5',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3', 'K4', 'K5'],
    titel: 'Artikel im Regal suchen',
    text: 'Eine Funktion sucht, auf welchem Platz eines Regals ein Artikel liegt. Sie greift auf das zweidimensionale Array `lager[][]` zu, das die Tabelle zeigt. In der ersten Spalte steht die Regalnummer, danach folgen die Artikelnummern. Zeilen- und Spaltenindex beginnen bei 0, die Kopfzeile gehört nicht zum Array. Ermittle die Rückgabewerte und begründe den dritten.',
    tabelle: {
      kopf: ['Regal', 'Platz 1', 'Platz 2', 'Platz 3', 'Platz 4', 'Platz 5'],
      zeilen: [
        ['11', '405', '380', '217', '590', ''],
        ['12', '217', '640', '333', '218', '405'],
        ['14', '590', '333', '218', '333', ''],
      ],
    },
    code: zeilen(
      'Funktion findePlatz(regal, artikel)',
      '    Für i von 0 bis (AnzahlZeilen von lager) - 1',
      '        Für j von 1 bis (AnzahlBelegteSpalten in Zeile i) - 1',
      '            Wenn regal gleich lager[i][0] und artikel gleich lager[i][j] dann',
      '                Rückgabe j',
      '            Ende Wenn',
      '        Ende Für',
      '    Ende Für',
      '    Rückgabe -1',
      'Ende Funktion',
    ),
    felder: [
      { id: 'a', label: '`findePlatz(14, 333)`', typ: 'zahl', erwartet: 2 },
      { id: 'b', label: '`findePlatz(12, 405)`', typ: 'zahl', erwartet: 5 },
      { id: 'c', label: '`findePlatz(14, 217)`', typ: 'zahl', erwartet: -1 },
      {
        id: 'd',
        label: 'Begründung für den dritten Wert',
        optionen: [
          'Den Artikel 217 gibt es in der ganzen Tabelle nicht, deshalb findet die Suche nichts.',
          'Regal 14 steht in der letzten Zeile, und die äußere Schleife endet schon eine Zeile vorher.',
          'In der Zeile von Regal 14 steht 217 nicht. In den anderen Zeilen passt die Regalnummer nicht.',
          'Artikel 217 liegt auf Platz 1, und die innere Schleife überspringt den ersten Platz.',
        ],
        erwartet: 'In der Zeile von Regal 14 steht 217 nicht. In den anderen Zeilen passt die Regalnummer nicht.',
      },
    ],
    loesung: [
      'Regal 14 steht in der Zeile mit Index 2. Dort sind die Spalten 0 bis 4 belegt.',
      'Aufruf 1: Bei j = 2 stimmen beide Teile. Die Rückgabe **2** beendet die Funktion, der zweite Treffer bei j = 4 wird nicht mehr erreicht.',
      'Aufruf 2: In Zeile 1 sind sechs Spalten belegt, j läuft also bis 5. Dort steht 405: Rückgabe **5**. Die 405 in der ersten Zeile zählt nicht, weil dort die Regalnummer 11 ist.',
      'Aufruf 3: 217 steht nur bei Regal 11 und 12. Das „und“ ist in keinem Durchlauf ganz wahr, also kommt am Ende **−1** zurück.',
    ],
    probe: () => {
      const lager = [
        [11, 405, 380, 217, 590],
        [12, 217, 640, 333, 218, 405],
        [14, 590, 333, 218, 333],
      ];
      const f = (regalNr, artikelNr) => {
        for (let i = 0; i <= lager.length - 1; i++) for (let j = 1; j <= lager[i].length - 1; j++) if (regalNr === lager[i][0] && artikelNr === lager[i][j]) return j;
        return -1;
      };
      return { a: f(14, 333), b: f(12, 405), c: f(14, 217) };
    },
  },
  {
    id: 'c1-6',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K6', 'K8'],
    titel: 'Akkustand der Handscanner',
    text: 'Ein Lager prüft den Akkustand seiner Geräte. Führe einen Schreibtischtest durch und gib an, was der Aufruf `checkBattery(devices, minimum)` für die Daten unter dem Code ausgibt.',
    code: zeilen(
      'FUNCTION checkBattery(devices, minimum):',
      '    FOR EACH device IN devices:',
      '        IF device.charge <= minimum:',
      '            PRINT device.name, " needs charging."',
      'END FUNCTION',
      '',
      'minimum = 35',
      'devices = [',
      "    {name: 'Scanner A', charge: 36},",
      "    {name: 'Scanner B', charge: 35},",
      "    {name: 'Tablet C', charge: 80},",
      "    {name: 'Tablet D', charge: 9}",
      ']',
    ),
    felder: [
      { id: 'n', label: 'Wie viele Zeilen werden ausgegeben?', typ: 'zahl', erwartet: 2 },
      { id: 'a', label: 'Erste ausgegebene Zeile (genauer Wortlaut)', typ: 'text', erwartet: 'Scanner B needs charging.', erlaubt: ausgabe('Scanner B needs charging.') },
      { id: 'b', label: 'Letzte ausgegebene Zeile (genauer Wortlaut)', typ: 'text', erwartet: 'Tablet D needs charging.', erlaubt: ausgabe('Tablet D needs charging.') },
    ],
    loesung: [
      'Scanner A: 36 <= 35 ist falsch, keine Ausgabe.',
      'Scanner B: 35 <= 35 ist wahr, denn bei <= zählt der Grenzwert mit. Ausgabe: **Scanner B needs charging.**',
      'Tablet C: 80 <= 35 ist falsch.',
      'Tablet D: 9 <= 35 ist wahr. Ausgabe: **Tablet D needs charging.**',
      'PRINT setzt den Namen und den festen Text zusammen. Es sind genau 2 Zeilen.',
    ],
    probe: () => {
      const aus = [];
      const devices = [
        { name: 'Scanner A', charge: 36 },
        { name: 'Scanner B', charge: 35 },
        { name: 'Tablet C', charge: 80 },
        { name: 'Tablet D', charge: 9 },
      ];
      for (const device of devices) if (device.charge <= 35) aus.push(`${device.name} needs charging.`);
      return { n: aus.length, a: aus[0], b: aus[aus.length - 1] };
    },
  },
  {
    id: 'c1-7',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3', 'K4', 'K6', 'K8'],
    titel: 'Reisekosten auswerten',
    text: 'Ein Betrieb rechnet Dienstreisen mit einer Python-Funktion ab. `for reise in reisen:` ist dasselbe wie FOR EACH, `and` heißt UND, `or` heißt ODER. Gib die drei Rückgabewerte von `reisekosten(reisen)` für die Liste unter der Funktion an.',
    code: zeilen(
      'def reisekosten(reisen):',
      '    tagegelder = 0',
      '    zuschlaege = 0',
      '    summe = 0',
      '    for reise in reisen:',
      '        if reise["stunden"] >= 8 and reise["km"] > 50:',
      '            tagegelder = tagegelder + 1',
      '            summe = summe + 14',
      '        if reise["hotel"] or reise["stunden"] > 12:',
      '            zuschlaege = zuschlaege + 1',
      '            summe = summe + 20',
      '    return (tagegelder, zuschlaege, summe)',
      '',
      'reisen = [',
      '    {"stunden": 8,  "km": 50, "hotel": False},',
      '    {"stunden": 12, "km": 80, "hotel": True},',
      '    {"stunden": 13, "km": 20, "hotel": False},',
      '    {"stunden": 12, "km": 51, "hotel": False}',
      ']',
    ),
    felder: [
      { id: 'a', label: 'Erster Rückgabewert', typ: 'zahl', erwartet: 2 },
      { id: 'b', label: 'Zweiter Rückgabewert', typ: 'zahl', erwartet: 2 },
      { id: 'c', label: 'Dritter Rückgabewert', typ: 'zahl', erwartet: 68 },
    ],
    loesung: [
      'Die beiden `if` stehen untereinander auf gleicher Höhe. Du prüfst also bei jeder Reise beide.',
      'Reise 1: 8 >= 8 ist wahr, aber 50 > 50 ist falsch → kein Tagegeld. hotel ist falsch, 8 > 12 ist falsch → kein Zuschlag. Summe 0.',
      'Reise 2: 12 >= 8 und 80 > 50 → Tagegeld, Summe 14. hotel ist wahr → Zuschlag, Summe 34.',
      'Reise 3: 20 > 50 ist falsch → kein Tagegeld. 13 > 12 ist wahr → Zuschlag, Summe 54.',
      'Reise 4: 12 >= 8 und 51 > 50 → Tagegeld, Summe 68. hotel ist falsch, 12 > 12 ist falsch → kein Zuschlag.',
      'Rückgabe: **2, 2, 68**',
    ],
    probe: () => {
      let [a, b, c] = [0, 0, 0];
      const reisen = [
        { stunden: 8, km: 50, hotel: false },
        { stunden: 12, km: 80, hotel: true },
        { stunden: 13, km: 20, hotel: false },
        { stunden: 12, km: 51, hotel: false },
      ];
      for (const r of reisen) {
        if (r.stunden >= 8 && r.km > 50) {
          a = a + 1;
          c = c + 14;
        }
        if (r.hotel || r.stunden > 12) {
          b = b + 1;
          c = c + 20;
        }
      }
      return { a, b, c };
    },
  },
  {
    id: 'c1-8',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2', 'K4'],
    titel: 'Ladezeit eines E-Rollers',
    text: 'Eine Funktion schätzt, wie viele Minuten ein E-Roller laden muss. Führe eine Variablentabelle für den Aufruf `ladezeit(50, 90, 10)`.',
    code: zeilen(
      'Funktion ladezeit(stand, ziel, tempo)',
      '    minuten = 0',
      '    Solange stand < ziel',
      '        Wenn stand >= 80 dann',
      '            stand = stand + tempo / 2',
      '        Sonst',
      '            stand = stand + tempo',
      '        Ende Wenn',
      '        minuten = minuten + 15',
      '    Ende Solange',
      '    Rückgabe minuten',
      'Ende Funktion',
    ),
    felder: [
      { id: 'a', label: 'Wert von `stand` nach dem 3. Durchlauf', typ: 'zahl', erwartet: 80 },
      { id: 'b', label: 'Wert von `stand` nach dem 4. Durchlauf', typ: 'zahl', erwartet: 85 },
      { id: 'c', label: 'Rückgabewert', typ: 'zahl', erwartet: 75 },
    ],
    loesung: [
      'Start: stand = 50, ziel = 90, tempo = 10, minuten = 0.',
      '1. Durchlauf: stand 60, minuten 15. 2. Durchlauf: stand 70, minuten 30. 3. Durchlauf: stand **80**, minuten 45.',
      '4. Durchlauf: 80 >= 80 ist wahr, also nur noch + 5: stand **85**, minuten 60.',
      '5. Durchlauf: stand 90, minuten 75.',
      '90 < 90 ist falsch, die Schleife endet. Rückgabe: **75**',
    ],
    probe: () => {
      let [stand, minuten] = [50, 0];
      const verlauf = [];
      while (stand < 90) {
        if (stand >= 80) stand = stand + 10 / 2;
        else stand = stand + 10;
        minuten = minuten + 15;
        verlauf.push(stand);
      }
      return { a: verlauf[2], b: verlauf[3], c: minuten };
    },
  },
  {
    id: 'c1-9',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K5', 'K7', 'K8'],
    titel: 'Besucher je Filiale',
    text: 'Eine Kette wertet die Besucher ihrer Filialen aus. Jede Zeile des zweidimensionalen Arrays ist eine Filiale, jede Spalte ein Tag. `visitors.Length` ist die Anzahl der Zeilen, `visitors[i].Length` die Anzahl der Werte in Zeile i. Führe einen Schreibtischtest durch.',
    code: zeilen(
      'int countBusyDays(int[][] visitors, int limit)',
      '{',
      '    int busyDays = 0;',
      '    for (int i = 0; i < visitors.Length; i++)',
      '    {',
      '        int sum = 0;',
      '        for (int j = 0; j < visitors[i].Length; j++)',
      '        {',
      '            if (visitors[i][j] >= limit)',
      '                busyDays = busyDays + 1;',
      '            sum = sum + visitors[i][j];',
      '        }',
      '        print(sum / visitors[i].Length);',
      '    }',
      '    return busyDays;',
      '}',
      'int[][] data = { { 40, 50, 45 }, { 60, 49 }, { 50, 20, 30, 35 } };',
      'int result = countBusyDays(data, 50);',
    ),
    felder: [
      { id: 'a', label: 'Erste Ausgabe', typ: 'zahl', erwartet: 45 },
      { id: 'b', label: 'Zweite Ausgabe', typ: 'zahl', erwartet: 54 },
      { id: 'c', label: 'Dritte Ausgabe', typ: 'zahl', erwartet: 33 },
      { id: 'd', label: 'Wert von `result`', typ: 'zahl', erwartet: 3 },
    ],
    loesung: [
      '`sum` wird in der äußeren Schleife angelegt und beginnt für jede Filiale neu bei 0. `busyDays` läuft weiter.',
      'i = 0: 40 + 50 + 45 = 135, geteilt durch 3 Werte = **45**. 50 >= 50 ist wahr → busyDays = 1.',
      'i = 1: 60 + 49 = 109, geteilt durch 2 = 54,5. Bei `int` fällt das Komma weg: **54**. Nur die 60 zählt → busyDays = 2.',
      'i = 2: 50 + 20 + 30 + 35 = 135, geteilt durch 4 = 33,75. Abgeschnitten, nicht gerundet: **33**. Nur die 50 zählt → busyDays = 3.',
      'Rückgabe und damit `result`: **3**',
    ],
    probe: () => {
      const visitors = [
        [40, 50, 45],
        [60, 49],
        [50, 20, 30, 35],
      ];
      const aus = [];
      let busyDays = 0;
      for (let i = 0; i < visitors.length; i++) {
        let sum = 0;
        for (let j = 0; j < visitors[i].length; j++) {
          if (visitors[i][j] >= 50) busyDays = busyDays + 1;
          sum = sum + visitors[i][j];
        }
        aus.push(Math.trunc(sum / visitors[i].length));
      }
      return { a: aus[0], b: aus[1], c: aus[2], d: busyDays };
    },
  },
  {
    id: 'c1-10',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3', 'K6', 'K7', 'K8'],
    titel: 'Prämien im Vertrieb',
    text: 'Eine Funktion berechnet die Umsatzprämien eines Vertriebsteams. Berechne die Prämie jeder Person und den Rückgabewert von `calculateBonus(employees)` für die Daten unter dem Code. Alle Beträge sind in Euro.\nÜbersetzung: sales = Umsatz, trainee = in Ausbildung.',
    code: zeilen(
      'FUNCTION calculateBonus(employees)',
      '    total = 0',
      '    FOR EACH person IN employees',
      '        IF person.sales > 50000 THEN',
      '            bonus = person.sales * 0.03',
      '        ELSE IF person.sales >= 20000 THEN',
      '            bonus = person.sales * 0.02',
      '        ELSE',
      '            bonus = 0',
      '        END IF',
      '        IF person.isTrainee AND bonus > 0 THEN',
      '            bonus = bonus + 150',
      '        END IF',
      '        total = total + bonus',
      '    END FOR',
      '    IF total > 3000 THEN    // limit for the team',
      '        total = total * 0.9',
      '    END IF',
      '    RETURN total',
      'END FUNCTION',
      '',
      'employees = [',
      '    {name: "Aylin", sales: 50000, isTrainee: FALSE},',
      '    {name: "Ben",   sales: 20000, isTrainee: TRUE},',
      '    {name: "Cem",   sales: 19900, isTrainee: TRUE},',
      '    {name: "Dana",  sales: 54000, isTrainee: FALSE}',
      ']',
    ),
    felder: [
      { id: 'a', label: 'Prämie Aylin', typ: 'zahl', erwartet: 1000, stellen: 2, einheit: '€' },
      { id: 'b', label: 'Prämie Ben', typ: 'zahl', erwartet: 550, stellen: 2, einheit: '€' },
      { id: 'c', label: 'Prämie Cem', typ: 'zahl', erwartet: 0, stellen: 2, einheit: '€' },
      { id: 'd', label: 'Prämie Dana', typ: 'zahl', erwartet: 1620, stellen: 2, einheit: '€' },
      { id: 'g', label: 'Rückgabewert der Funktion', typ: 'zahl', erwartet: 2853, stellen: 2, einheit: '€' },
    ],
    loesung: [
      'Aylin: 50000 > 50000 ist falsch, 50000 >= 20000 ist wahr → 50000 * 0,02 = **1.000 €**.',
      'Ben: 20000 >= 20000 ist wahr → 400 €. In Ausbildung und Prämie über 0 → + 150 € = **550 €**.',
      'Cem: 19900 liegt unter 20000 → **0 €**. In Ausbildung ist wahr, aber bonus > 0 ist falsch, also kein Aufschlag.',
      'Dana: 54000 > 50000 ist wahr → 54000 * 0,03 = **1.620 €**.',
      'Summe: 1.000 + 550 + 0 + 1.620 = 3.170 €. 3170 > 3000 ist wahr → 3.170 * 0,9 = **2.853 €**.',
    ],
    probe: () => {
      const je = [];
      let total = 0;
      for (const p of [{ s: 50000, t: false }, { s: 20000, t: true }, { s: 19900, t: true }, { s: 54000, t: false }]) {
        let bonus;
        if (p.s > 50000) bonus = p.s * 0.03;
        else if (p.s >= 20000) bonus = p.s * 0.02;
        else bonus = 0;
        if (p.t && bonus > 0) bonus = bonus + 150;
        total = total + bonus;
        je.push(bonus);
      }
      if (total > 3000) total = total * 0.9;
      return { a: je[0], b: je[1], c: je[2], d: je[3], g: total };
    },
  },
  {
    id: 'c1-11',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3', 'K4'],
    titel: 'Gebühr im Parkhaus',
    text: 'Eine Funktion berechnet die Parkgebühr in Euro. Übergeben werden die Parkdauer in Stunden, ob es ein Dauerparker ist und die Uhrzeit der Ankunft in vollen Stunden. Gib die Rückgabe für alle vier Aufrufe an.',
    code: zeilen(
      'Funktion parkgebuehr(stunden, dauerparker, ankunft):',
      '    Wenn stunden < 1 ODER dauerparker:',
      '        gebuehr = 0',
      '    Sonst, wenn stunden <= 3 UND ankunft >= 18:',
      '        gebuehr = 2.50',
      '    Sonst, wenn stunden <= 3:',
      '        gebuehr = 4.00',
      '    Sonst:',
      '        gebuehr = 9.00',
      '    Rückgabe gebuehr',
    ),
    felder: [
      { id: 'a', label: '`parkgebuehr(1, Falsch, 17)`', typ: 'zahl', erwartet: 4, stellen: 2, einheit: '€' },
      { id: 'b', label: '`parkgebuehr(3, Falsch, 18)`', typ: 'zahl', erwartet: 2.5, stellen: 2, einheit: '€' },
      { id: 'c', label: '`parkgebuehr(4, Falsch, 20)`', typ: 'zahl', erwartet: 9, stellen: 2, einheit: '€' },
      { id: 'd', label: '`parkgebuehr(5, Wahr, 9)`', typ: 'zahl', erwartet: 0, stellen: 2, einheit: '€' },
    ],
    loesung: [
      'Aufruf 1: 1 < 1 ist falsch, dauerparker ist falsch → weiter. 1 <= 3 ist wahr, aber 17 >= 18 ist falsch → weiter. 1 <= 3 ist wahr → **4,00 €**.',
      'Aufruf 2: 3 <= 3 ist wahr und 18 >= 18 ist wahr → **2,50 €**. Beide Werte liegen genau auf der Grenze.',
      'Aufruf 3: 4 <= 3 ist falsch, damit ist auch das UND falsch, obwohl 20 >= 18 stimmt. Es bleibt der Sonst-Zweig → **9,00 €**.',
      'Aufruf 4: 5 < 1 ist falsch, aber dauerparker ist wahr. Beim ODER reicht ein wahrer Teil → **0,00 €**.',
    ],
    probe: () => {
      const f = (stunden, dauerparker, ankunft) => {
        let gebuehr;
        if (stunden < 1 || dauerparker) gebuehr = 0;
        else if (stunden <= 3 && ankunft >= 18) gebuehr = 2.5;
        else if (stunden <= 3) gebuehr = 4;
        else gebuehr = 9;
        return gebuehr;
      };
      return { a: f(1, false, 17), b: f(3, false, 18), c: f(4, false, 20), d: f(5, true, 9) };
    },
  },
  {
    id: 'c1-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3', 'K4', 'K5', 'K8'],
    titel: 'Nachbestellung im Ersatzteillager',
    text: 'Eine Funktion prüft den Bestand von Ersatzteilen. Führe einen Schreibtischtest durch.\nÜbersetzung: stock = Bestand, minimum = Mindestbestand, missing = fehlt.',
    code: zeilen(
      'int checkStock(int[] stock, int[] minimum)',
      '{',
      '    int largeOrders = 0;',
      '    int pieces = 0;',
      '    for (int i = 0; i < stock.Length; i++)',
      '    {',
      '        int missing = minimum[i] - stock[i];',
      '        if (missing > 0 && minimum[i] >= 10)',
      '            largeOrders = largeOrders + 1;',
      '        if (missing > 0)',
      '            pieces = pieces + missing;',
      '    }',
      '    print(largeOrders);',
      '    return pieces;',
      '}',
      'int[] stock = { 4, 12, 7, 0 };',
      'int[] minimum = { 10, 12, 9, 15 };',
      'int result = checkStock(stock, minimum);',
    ),
    felder: [
      { id: 'a', label: 'Wert von `pieces` nach dem Durchlauf mit i = 2', typ: 'zahl', erwartet: 8 },
      { id: 'b', label: 'Ausgabe von `print`', typ: 'zahl', erwartet: 2 },
      { id: 'c', label: 'Wert von `result`', typ: 'zahl', erwartet: 23 },
    ],
    loesung: [
      '`stock[i]` und `minimum[i]` gehören zum selben Teil. `&&` heißt UND.',
      'i = 0: missing = 10 − 4 = 6. 6 > 0 und 10 >= 10 → largeOrders = 1. pieces = 6.',
      'i = 1: missing = 12 − 12 = 0. 0 > 0 ist falsch, es passiert nichts.',
      'i = 2: missing = 9 − 7 = 2. 9 >= 10 ist falsch, also keine große Bestellung. pieces = **8**.',
      'i = 3: missing = 15 − 0 = 15. Beide Teile sind wahr → largeOrders = 2. pieces = 23.',
      'Ausgegeben wird **2**. Zurückgegeben wird pieces, also ist `result` **23**.',
    ],
    probe: () => {
      const stock = [4, 12, 7, 0];
      const minimum = [10, 12, 9, 15];
      const verlauf = [];
      let [largeOrders, pieces] = [0, 0];
      for (let i = 0; i < stock.length; i++) {
        const missing = minimum[i] - stock[i];
        if (missing > 0 && minimum[i] >= 10) largeOrders = largeOrders + 1;
        if (missing > 0) pieces = pieces + missing;
        verlauf.push(pieces);
      }
      return { a: verlauf[2], b: largeOrders, c: pieces };
    },
  },
  {
    id: 'c1-13',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K7', 'K8'],
    titel: 'Dosen in Kartons packen',
    text: 'Ein Großhändler packt Dosen in Kartons zu je 6 Stück. Das Array `orders` enthält je Bestellung die Zahl der Dosen. Führe einen Schreibtischtest durch und gib die drei Werte an, die am Ende ausgegeben werden.',
    code: zeilen(
      'int[] orders = { 18, 25, 6, 40 };',
      'int boxes = 0;',
      'int opened = 0;',
      'int loose = 0;',
      'for (int i = 0; i < orders.Length; i++)',
      '{',
      '    boxes += orders[i] / 6;',
      '    int rest = orders[i] % 6;',
      '    if (rest != 0)',
      '    {',
      '        opened += 1;',
      '        loose += rest;',
      '    }',
      '}',
      'print(boxes);',
      'print(opened);',
      'print(loose);',
    ),
    felder: [
      { id: 'a', label: 'Ausgabe von `boxes`', typ: 'zahl', erwartet: 14 },
      { id: 'b', label: 'Ausgabe von `opened`', typ: 'zahl', erwartet: 2 },
      { id: 'c', label: 'Ausgabe von `loose`', typ: 'zahl', erwartet: 5 },
    ],
    loesung: [
      '`+=` heißt dazuzählen, `/` schneidet bei zwei `int` ab, `%` ist der Rest, `!=` heißt ungleich.',
      '18: 18 / 6 = 3, Rest 0 → boxes = 3.',
      '25: 25 / 6 = 4, Rest 1 → boxes = 7, opened = 1, loose = 1.',
      '6: 6 / 6 = 1, Rest 0 → boxes = 8.',
      '40: 40 / 6 = 6, Rest 4 → boxes = **14**, opened = **2**, loose = **5**.',
    ],
    probe: () => {
      let [boxes, opened, loose] = [0, 0, 0];
      for (const n of [18, 25, 6, 40]) {
        boxes += Math.trunc(n / 6);
        const rest = n % 6;
        if (rest !== 0) {
          opened += 1;
          loose += rest;
        }
      }
      return { a: boxes, b: opened, c: loose };
    },
  },
  {
    id: 'c1-14',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K9'],
    titel: 'Bonuspunkte im Schwimmverein',
    text: 'Ein Schwimmverein vergibt nach jedem Wettkampf Bonuspunkte. Das Python-Programm rechnet sie aus den Wertungen der Schwimmer aus. Führe einen Schreibtischtest durch.',
    code: zeilen(
      'def bonus(punkte):',
      '    gesamt = 0',
      '    for p in punkte:',
      '        if p >= 90:',
      '            gesamt = gesamt + 3',
      '        elif p >= 75:',
      '            gesamt = gesamt + 1',
      '        else:',
      '            gesamt = gesamt - 1',
      '    return gesamt',
      '# Hauptprogramm',
      'werte = [92, 75, 60, 88, 74]',
      'print(bonus(werte))',
      'zaehler = 0',
      'for i in range(2, 11, 3):',
      '    zaehler = zaehler + i',
      'print(zaehler)',
      'print(len(werte))',
    ),
    felder: [
      { id: 'a', label: 'Ausgabe von Zeile 13', typ: 'zahl', erwartet: 3 },
      { id: 'b', label: 'Wie oft wird Zeile 7 ausgeführt?', typ: 'zahl', erwartet: 2 },
      { id: 'e', label: 'Welche Werte nimmt `i` in Zeile 15 nacheinander an?', optionen: ['2, 5, 8', '2, 5, 8, 11', '2, 3, 4, 5, 6, 7, 8, 9, 10', '3, 6, 9'], erwartet: '2, 5, 8' },
      { id: 'c', label: 'Ausgabe von Zeile 17', typ: 'zahl', erwartet: 15 },
      { id: 'd', label: 'Ausgabe von Zeile 18', typ: 'zahl', erwartet: 5 },
    ],
    loesung: [
      '`for p in punkte` läuft einmal je Wert. Von `if`, `elif` und `else` läuft immer nur **ein** Zweig.',
      '92 ist mindestens 90: + 3 → 3. 75 ist nicht mindestens 90, aber mindestens 75: + 1 → 4.',
      '60 passt zu keiner Bedingung: − 1 → 3. 88: + 1 → 4. 74: − 1 → **3**.',
      'Zeile 7 lief bei 75 und bei 88, also **zweimal**. Die 75 gehört dazu, denn `>=` heißt „mindestens“.',
      '`range(2, 11, 3)` beginnt bei 2 und geht in Dreierschritten, solange der Wert unter 11 bleibt: **2, 5, 8**. Die Summe ist **15**.',
      '`len(werte)` ist die Zahl der Elemente: **5**.',
    ],
    probe: () => {
      const werte = [92, 75, 60, 88, 74];
      let gesamt = 0;
      let b = 0;
      for (const p of werte) {
        if (p >= 90) gesamt += 3;
        else if (p >= 75) {
          gesamt += 1;
          b++;
        } else gesamt -= 1;
      }
      const lauf = [];
      for (let i = 2; i < 11; i += 3) lauf.push(i);
      return { a: gesamt, b, c: lauf.reduce((n, x) => n + x, 0), d: werte.length, e: lauf.join(', ') };
    },
  },

  {
    id: 'c1-15',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K9'],
    titel: 'Wann wird Papier nachbestellt?',
    text: 'Ein Lager hat 60 Kartons Druckerpapier. Jeden Tag gehen 11 Kartons weg. Sobald höchstens 20 Kartons da sind, wird nachbestellt. Das Python-Programm zählt die Tage bis dahin. Führe einen Schreibtischtest durch.',
    code: zeilen(
      'bestand = 60',
      'tage = 0',
      'while bestand > 20:',
      '    bestand = bestand - 11',
      '    tage = tage + 1',
      'print(tage)',
      'print(bestand)',
      'teile = []',
      'for n in range(3):',
      '    teile.append(n * n)',
      'print(len(teile))',
      'print(19 // 4)',
    ),
    felder: [
      { id: 'a', label: 'Ausgabe von Zeile 6', typ: 'zahl', erwartet: 4 },
      { id: 'b', label: 'Ausgabe von Zeile 7', typ: 'zahl', erwartet: 16 },
      { id: 'c', label: 'Wie oft wird die Bedingung in Zeile 3 geprüft?', typ: 'zahl', erwartet: 5 },
      { id: 'd', label: 'Was steht nach Zeile 10 in `teile`?', optionen: ['[0, 1, 4]', '[1, 4, 9]', '[0, 1, 2]', '[0, 1, 4, 9]'], erwartet: '[0, 1, 4]' },
      { id: 'e', label: 'Ausgabe von Zeile 11', typ: 'zahl', erwartet: 3 },
      { id: 'f', label: 'Ausgabe von Zeile 12', typ: 'zahl', erwartet: 4 },
    ],
    loesung: [
      'Die `while`-Schleife läuft, solange `bestand` größer als 20 ist: 60 → 49 → 38 → 27 → 16.',
      'Nach dem vierten Durchlauf ist `bestand` 16. Ausgabe: **4** Tage und **16** Kartons.',
      'Die Bedingung wird **5-mal** geprüft: viermal ist sie wahr, beim fünften Mal falsch. Erst dieses letzte Prüfen beendet die Schleife.',
      '`range(3)` liefert 0, 1 und 2. Angehängt wird jeweils `n * n`: **[0, 1, 4]**. Das sind **3** Elemente.',
      '`19 // 4` teilt ohne Nachkommastellen: **4**. Mit `/` käme 4.75 heraus.',
    ],
    probe: () => {
      let bestand = 60;
      let tage = 0;
      let geprueft = 0;
      while ((geprueft++, bestand > 20)) {
        bestand -= 11;
        tage++;
      }
      const teile = [];
      for (let n = 0; n < 3; n++) teile.push(n * n);
      return { a: tage, b: bestand, c: geprueft, d: `[${teile.join(', ')}]`, e: teile.length, f: Math.floor(19 / 4) };
    },
  },
];
