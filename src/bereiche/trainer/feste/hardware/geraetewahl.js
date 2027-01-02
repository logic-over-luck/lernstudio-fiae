// Feste Aufgaben zu H3 (AP1-17-2-2). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).

const SP = 'AP1-17-2-2';
const RAUM = ['AP1'];

const OPT_GERAET = ['Desktop-PC', 'Notebook', 'Smartphone', 'Tablet', 'Thin Client'];
const OPT_SENSOR = ['Bewegungssensor', 'Feuchtigkeitssensor', 'Helligkeitssensor', 'Temperatursensor'];
const OPT_KAMERA = ['Kamera 1', 'Kamera 2', 'Kamera 3'];
const de = (x, stellen = 0) => x.toLocaleString('de-DE', { minimumFractionDigits: stellen, maximumFractionDigits: stellen });

// h3-6: Drucker für die Etiketten [Name, Seiten je Minute, dpi, Preis in €]
const DRUCKER = [
  ['A', 30, 1200, 310],
  ['B', 45, 600, 480],
  ['C', 60, 600, 690],
  ['D', 72, 300, 420],
];
const BOGEN = 1080;
const GRENZE = { minuten: 25, dpi: 600 };
const ETIKETTEN = 2400;
const PREIS = { qr: 0.02, rfid: 0.15 };

export default [
  {
    id: 'h3-1',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K3'],
    titel: 'Neues Gerät für die Ausleihtheke',
    text: 'Eine Stadtbücherei braucht ein Gerät für ihre Ausleihtheke. Es steht dort fest. Die Theke ist sehr schmal, und die Mitarbeiter nutzen nur ein einfaches Ausleihprogramm im Browser. Später erweitern will die Bücherei das Gerät nicht.\na) Zeichnen Sie die Tabelle ab. Nennen Sie zu jedem Gerät einen Vorteil und einen Nachteil.\nb) Entscheiden Sie sich für eines der drei Geräte und begründen Sie Ihre Wahl mit einer Angabe aus dem Fall.',
    tabelle: {
      kopf: ['Gerät', 'Vorteil', 'Nachteil'],
      zeilen: [
        ['Desktop-PC', '', ''],
        ['All-in-One-PC', '', ''],
        ['Notebook', '', ''],
      ],
    },
    musterTabelle: {
      kopf: ['Gerät', 'Vorteil', 'Nachteil'],
      zeilen: [
        ['Desktop-PC', 'gut erweiterbar', 'braucht viel Platz'],
        ['All-in-One-PC', 'braucht wenig Platz', 'schlecht zu warten und zu erweitern'],
        ['Notebook', 'mobil', 'teuer für die gleiche Leistung'],
      ],
    },
    musterText: 'b) Ich wähle den All-in-One-PC. Die Theke ist sehr schmal, und bei ihm steckt der Rechner im Monitor. Dass er sich schlecht erweitern lässt, stört hier nicht.',
    pruefliste: [
      'a) Desktop-PC, **Vorteil**, z. B. gut erweiterbar, viel Leistung fürs Geld',
      'a) Desktop-PC, **Nachteil**, z. B. Platzbedarf, nicht mobil',
      'a) All-in-One-PC, **Vorteil**, z. B. preisgünstig, wenig Platz, wenige Kabel',
      'a) All-in-One-PC, **Nachteil**, z. B. schlecht zu warten, schlecht zu erweitern',
      'a) Notebook, **Vorteil**, z. B. mobil, mit Akku nutzbar',
      'a) Notebook, **Nachteil**, z. B. teuer, schlecht erweiterbar, leicht gestohlen',
      'b) **Eindeutig entschieden** für ein Gerät',
      'b) Begründung mit einer **Angabe aus dem Fall**, z. B. schmale Theke, einfaches Programm, keine Erweiterung geplant',
    ],
    hinweise: 'Am besten passt der All-in-One-PC. Ein Notebook ist mit „braucht wenig Platz auf der schmalen Theke“ vertretbar. „Mobil“ ist hier kein Grund, denn das Gerät steht fest.',
  },
  {
    id: 'h3-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K1', 'K2'],
    titel: 'Fünf Arbeitsplätze im Freilichtmuseum',
    text: 'Ein Freilichtmuseum richtet fünf Arbeitsplätze ein. Jede Geräteart soll **genau einmal** vorkommen. Wähle zu jedem Platz das passende Gerät.',
    tabelle: {
      kopf: ['Platz', 'So wird dort gearbeitet'],
      zeilen: [
        ['Geländeaufsicht', 'geht den ganzen Tag umher, hakt mit dem Finger Listen ab und sieht sich große Lagepläne an, tippt kaum Text'],
        ['Fahrdienst', 'telefoniert viel und liest kurze Nachrichten, das Gerät muss in die Hosentasche'],
        ['Museumspädagogin', 'schreibt im Zug und im Hotel lange Texte, oft ohne Internet'],
        ['Schulungsraum', 'zehn gleiche Plätze, jeden Tag andere Benutzer, alle Programme laufen auf dem Server im Haus'],
        ['Restaurierung', 'fester Platz mit viel Raum, schwere 3D-Programme, Grafikkarte und Speicher sollen später erweitert werden'],
      ],
    },
    felder: [
      { id: 'a', label: 'Geländeaufsicht', optionen: OPT_GERAET, erwartet: 'Tablet' },
      { id: 'b', label: 'Fahrdienst', optionen: OPT_GERAET, erwartet: 'Smartphone' },
      { id: 'c', label: 'Museumspädagogin', optionen: OPT_GERAET, erwartet: 'Notebook' },
      { id: 'd', label: 'Schulungsraum', optionen: OPT_GERAET, erwartet: 'Thin Client' },
      { id: 'e', label: 'Restaurierung', optionen: OPT_GERAET, erwartet: 'Desktop-PC' },
      {
        id: 'f',
        label: 'Der Server im Haus fällt aus. Wo kann deshalb niemand mehr mit seinen Programmen arbeiten?',
        optionen: ['beim Fahrdienst', 'bei der Museumspädagogin', 'im Schulungsraum', 'in der Restaurierung'],
        erwartet: 'im Schulungsraum',
      },
      {
        id: 'g',
        label: 'Welchen Nachteil hat das Gerät der Restaurierung, der an diesem Platz aber nicht stört?',
        optionen: ['Es braucht viel Platz.', 'Es hat eine zu kleine Tastatur.', 'Es hat nur eine einzige Buchse.', 'Es lässt sich schlecht erweitern.'],
        erwartet: 'Es braucht viel Platz.',
      },
    ],
    loesung: [
      '**Geländeaufsicht:** im Gehen antippen, größeres Bild als am Smartphone: **Tablet**.',
      '**Fahrdienst:** telefonieren, passt in die Tasche: **Smartphone**.',
      '**Museumspädagogin:** unterwegs lange Texte schreiben: **Notebook**. Es hat eine feste Tastatur, und seine Programme laufen auch ohne Internet.',
      '**Schulungsraum:** viele gleiche Plätze, wechselnde Benutzer, Programme auf dem Server: **Thin Client**. Dafür steht er still, wenn der **Server** ausfällt.',
      '**Restaurierung:** viel Leistung und später erweitern: **Desktop-PC**. Sein Nachteil ist der **Platzbedarf**, aber Raum ist hier genug da.',
    ],
  },
  {
    id: 'h3-3',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Übersetzer arbeiten von zu Hause',
    text: 'Ein Übersetzungsbüro will Telearbeit einführen. Die Übersetzer sitzen täglich acht Stunden am Bildschirm und besprechen sich jeden Morgen per Video. Für die Plätze zu Hause sind bisher nur ein PC, ein Monitor, eine Tastatur und eine Maus geplant.\na) Nennen Sie zwei weitere Anschaffungen oder Maßnahmen für diese Plätze und begründen Sie jede.\nb) Um Geld zu sparen, schlägt jemand vor, statt PC und Monitor nur ein Tablet zu kaufen. Erläutern Sie an zwei Aspekten, warum das für diese Arbeit nicht genügt.',
    musterText:
      'a) Ein Headset, damit die Übersetzer in der Videobesprechung gut hören und verstanden werden. Ein ergonomischer Bürostuhl, damit das lange Sitzen nicht zu gesundheitlichen Schäden führt.\nb) Ergonomie: Der Bildschirm ist klein, und eine getrennte Tastatur fehlt. Wer so acht Stunden arbeitet, sitzt gebeugt. Software: Das Übersetzungsprogramm gibt es für ein Tablet vielleicht nicht oder nur mit weniger Funktionen.',
    pruefliste: [
      'a) **Erste** Anschaffung oder Maßnahme, z. B. Headset, Kamera, Telefon, Drucker, Bürostuhl, blendfreies Licht, gesicherter Internetanschluss',
      'a) **Zweck** der ersten',
      'a) **Zweite, andere** Anschaffung oder Maßnahme',
      'a) **Zweck** der zweiten',
      'b) **Erster** Aspekt, z. B. Ergonomie, Anschlüsse, Software, Leistung',
      'b) **Grund** zum ersten Aspekt',
      'b) **Zweiter, anderer** Aspekt',
      'b) **Grund** zum zweiten Aspekt',
    ],
    hinweise: 'Bei a) zählt nichts, was schon geplant ist. „Kleiner Bildschirm“ und „gebeugte Haltung“ gehören beide zur Ergonomie und sind zusammen ein Aspekt. Die Arbeitsstättenverordnung (Geräte ohne getrennte Tastatur nur für kurze Zeit) zählt als Grund zur Ergonomie, nicht als zweiter Aspekt neben ihr.',
  },
  {
    id: 'h3-4',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K7', 'K8'],
    titel: 'Wäscherei kennzeichnet und misst',
    text: 'Eine Großwäscherei plant vier Neuerungen:',
    tabelle: {
      kopf: ['', 'Vorhaben'],
      zeilen: [
        ['A', 'Hundert Bettbezüge liegen übereinander in einem geschlossenen Stoffwagen. Sie sollen erfasst werden, ohne sie auszupacken.'],
        ['B', 'An jeder Maschine soll ein Aufkleber hängen. Mitarbeiter öffnen damit am Smartphone die Anleitung. Er soll fast nichts kosten.'],
        ['C', 'Im Trockenraum soll die Lüftung anlaufen, sobald die Luft zu viel Wasser enthält.'],
        ['D', 'Im Gang soll das Licht nur brennen, wenn jemand hindurchgeht.'],
      ],
    },
    felder: [
      { id: 'a', label: 'Kennzeichnung für A', optionen: ['Barcode', 'QR-Code', 'RFID-Chip'], erwartet: 'RFID-Chip' },
      {
        id: 'b',
        label: 'Welche Eigenschaft ist bei A entscheidend?',
        optionen: ['Es lässt sich im eigenen Büro schnell und einfach ausdrucken.', 'Es wird per Funk gelesen, freie Sicht ist nicht nötig.', 'Es ist das günstigste Verfahren.', 'Es braucht kein Lesegerät.'],
        erwartet: 'Es wird per Funk gelesen, freie Sicht ist nicht nötig.',
      },
      { id: 'c', label: 'Kennzeichnung für B', optionen: ['QR-Code', 'RFID-Chip'], erwartet: 'QR-Code' },
      {
        id: 'd',
        label: 'Ein Aufkleber aus B ist ganz mit Farbe überstrichen. Was passiert beim Scannen?',
        optionen: ['Er wird langsamer gelesen.', 'Er wird per Funk gelesen.', 'Er lässt sich nicht mehr lesen.', 'Er zeigt eine andere Anleitung.'],
        erwartet: 'Er lässt sich nicht mehr lesen.',
      },
      { id: 'e', label: 'Sensor für C', optionen: OPT_SENSOR, erwartet: 'Feuchtigkeitssensor' },
      { id: 'f', label: 'Sensor für D', optionen: OPT_SENSOR, erwartet: 'Bewegungssensor' },
      {
        id: 'g',
        label: 'Was tut der Sensor bei C selbst?',
        optionen: ['Er kühlt die Luft im Raum.', 'Er misst einen Wert und meldet ihn an die Steuerung.', 'Er schaltet die Lüftung ein und nach zehn Minuten wieder aus.', 'Er trocknet die Luft im Raum.'],
        erwartet: 'Er misst einen Wert und meldet ihn an die Steuerung.',
      },
    ],
    loesung: [
      '**A: RFID-Chip.** Die Bettbezüge sind verdeckt. RFID wird per **Funk** gelesen, ohne Sichtkontakt und bei vielen Teilen auf einmal. Dafür kostet jeder Chip mehr.',
      '**B: QR-Code.** Ausdrucken ist einfach und günstig, und jedes Smartphone mit Kamera kann ihn lesen.',
      'Einen QR-Code liest die Kamera. Ist er **verdeckt** oder stark verschmutzt, geht das nicht.',
      '**C:** Gemessen wird Wasser in der Luft: **Feuchtigkeitssensor**. **D:** Gemeldet wird, dass jemand geht: **Bewegungssensor**.',
      'Ein Sensor **misst und meldet**. Die Lüftung schaltet eine Steuerung ein.',
    ],
  },
  {
    id: 'h3-5',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K7', 'K9'],
    titel: 'Baumschule: Etiketten und Kamera',
    text: 'Eine Baumschule will ihre Pflanztöpfe maschinenlesbar kennzeichnen. Die Töpfe stehen im Freien und werden oft schmutzig. Außerdem soll eine Kamera die Zufahrt filmen.\na) Zeichnen Sie die Tabelle ab und stellen Sie je einen Vorteil und einen Nachteil gegenüber.\nb) Im Datenblatt der Kamera steht: „Night vision: IR LED. Optional: built-in heater.“ Nennen Sie zu beiden Angaben den Zweck.\nc) Die Zufahrt ist nachts unbeleuchtet, und im Winter friert es dort stark. Geben Sie an, ob die Baumschule die Kamera mit oder ohne „heater“ kaufen soll. Begründen Sie das mit einer Angabe zum Ort.',
    tabelle: {
      kopf: ['Kennzeichnung', 'Vorteil', 'Nachteil'],
      zeilen: [
        ['QR-Code', '', ''],
        ['RFID-Chip', '', ''],
      ],
    },
    musterTabelle: {
      kopf: ['Kennzeichnung', 'Vorteil', 'Nachteil'],
      zeilen: [
        ['QR-Code', 'kostengünstig', 'bei Verschmutzung nicht lesbar'],
        ['RFID-Chip', 'ohne Sichtkontakt lesbar', 'teuer'],
      ],
    },
    musterText: 'b) IR LED: Mit Infrarot liefert die Kamera auch bei Nacht ein Bild. Heater: Die Heizung schützt bei Kälte vor Vereisung und Beschlag.\nc) Mit Heizung, denn im Winter friert es an der Zufahrt stark. Sonst könnte die Kamera vereisen und nichts mehr zeigen.',
    pruefliste: [
      'a) QR-Code, **Vorteil**, z. B. kostengünstig, einfach zu erstellen, viele Daten',
      'a) QR-Code, **Nachteil**, z. B. bei Verschmutzung oder verdeckter Sicht nicht lesbar, nur einzeln zu scannen',
      'a) RFID-Chip, **Vorteil**, z. B. ohne Sichtkontakt lesbar, viele Daten',
      'a) RFID-Chip, **Nachteil**, z. B. teuer, aufwendig in der Herstellung',
      'b) IR LED: Bild bei **Nacht** oder Dunkelheit',
      'b) Heater: Schutz vor **Vereisung oder Beschlag**',
      'c) Entscheidung: **mit** Heizung',
      'c) Begründung: **Frost** am Ort',
    ],
    hinweise: 'IR macht kein Wärmebild. Bei c) begründet die Dunkelheit nur das Infrarot, nicht die Heizung.',
  },
  {
    id: 'h3-6',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Etiketten für den Spieleverleih',
    text: `Ein Spieleverleih klebt auf jede Schachtel ein Etikett mit QR-Code. Dafür druckt er jede Woche **${de(BOGEN)} Seiten**. Der Drucker soll damit in **höchstens ${GRENZE.minuten} Minuten** fertig sein und **mindestens ${GRENZE.dpi} dpi** haben. Von den Geräten, die beides erfüllen, nimmst du das günstigste. Rechne mit der angegebenen Geschwindigkeit.\nAußerdem überlegt der Verleih, statt der QR-Codes RFID-Etiketten zu nehmen. Er braucht **${de(ETIKETTEN)} Etiketten**. Ein Etikett mit QR-Code kostet **${de(PREIS.qr, 2)} €**, eines mit RFID-Chip **${de(PREIS.rfid, 2)} €**.`,
    tabelle: {
      kopf: ['Drucker', 'Geschwindigkeit', 'Druckqualität', 'Preis'],
      zeilen: DRUCKER.map(([n, s, dpi, p]) => [n, `${s} Seiten/min`, `${de(dpi)} × ${de(dpi)} dpi`, `${p} €`]),
    },
    felder: [
      { id: 'a', label: 'Druckdauer mit Drucker A', typ: 'zahl', erwartet: 36, stellen: 0, einheit: 'min' },
      { id: 'b', label: 'Druckdauer mit Drucker B', typ: 'zahl', erwartet: 24, stellen: 0, einheit: 'min' },
      { id: 'c', label: 'Druckdauer mit Drucker C', typ: 'zahl', erwartet: 18, stellen: 0, einheit: 'min' },
      { id: 'd', label: 'Druckdauer mit Drucker D', typ: 'zahl', erwartet: 15, stellen: 0, einheit: 'min' },
      { id: 'w', label: 'Welchen Drucker nimmst du?', optionen: ['Drucker A', 'Drucker B', 'Drucker C', 'Drucker D'], erwartet: 'Drucker B' },
      { id: 'm', label: 'So viel mehr kosten die RFID-Etiketten insgesamt', typ: 'zahl', erwartet: 312, stellen: 2, einheit: '€', toleranz: 0.011 },
      {
        id: 'g',
        label: 'Was bekommt der Verleih für diesen Aufpreis?',
        optionen: [
          'Er spart bei jeder Schachtel Geld.',
          'Er kann die Etiketten künftig mit jedem beliebigen Drucker selbst herstellen.',
          'Er kann die Schachteln auch erfassen, wenn die Etiketten verdeckt sind.',
          'Er braucht kein Lesegerät mehr.',
        ],
        erwartet: 'Er kann die Schachteln auch erfassen, wenn die Etiketten verdeckt sind.',
      },
    ],
    loesung: [
      'Druckdauer = Seiten ÷ Seiten je Minute. A: 1.080 ÷ 30 = **36 min**, B: 1.080 ÷ 45 = **24 min**, C: 1.080 ÷ 60 = **18 min**, D: 1.080 ÷ 72 = **15 min**.',
      'A braucht länger als 25 Minuten. D ist am schnellsten, druckt aber nur mit 300 dpi. Beide fallen weg.',
      'B und C erfüllen beides. B kostet weniger: **Drucker B**. Das höhere Tempo von C braucht hier niemand.',
      'RFID: 2.400 × 0,15 € = 360 €. QR-Code: 2.400 × 0,02 € = 48 €. Mehrkosten: 360 € − 48 € = **312 €**.',
      'RFID wird per Funk gelesen, also auch **ohne Sichtkontakt**.',
    ],
    probe: () => {
      const dauer = Object.fromEntries(DRUCKER.map(([n, s]) => [n.toLowerCase(), BOGEN / s]));
      const wahl = DRUCKER.filter(([, s, dpi]) => BOGEN / s <= GRENZE.minuten && dpi >= GRENZE.dpi).sort((x, y) => x[3] - y[3])[0][0];
      return { ...dauer, w: `Drucker ${wahl}`, m: ETIKETTEN * PREIS.rfid - ETIKETTEN * PREIS.qr };
    },
  },
  {
    id: 'h3-7',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K6', 'K5'],
    titel: 'Monitor und Drucker im Wanderkartenverlag',
    text: 'Ein Verlag für Wanderkarten stattet zwei Plätze aus.\n**Kartenzeichnerin:** Sie zeichnet den ganzen Tag sehr feine Linien und Höhenangaben. Für den Monitor sind höchstens 450 € vorgesehen.\n**Versandbüro:** Dort werden jeden Morgen unter Zeitdruck 500 Lieferscheine in Schwarz-Weiß gedruckt. Für den Drucker sind höchstens 500 € vorgesehen.\na) Wählen Sie einen Monitor und begründen Sie Ihre Wahl mit einer Kenngröße aus der Tabelle und mit der Arbeit der Zeichnerin.\nb) Wählen Sie einen Drucker und begründen Sie Ihre Wahl mit einer Kenngröße aus der Tabelle.\nc) Erklären Sie, warum die Druckqualität bei dieser Auswahl nicht hilft.\nd) Die Zeichnerin soll stattdessen nur ein Tablet bekommen. Erläutern Sie an einem Aspekt, was dagegen spricht.',
    tabelle: {
      kopf: ['Gerät', 'Kenngrößen', 'Preis'],
      zeilen: [
        ['Monitor 1', '22 Zoll, 1.920 × 1.080 Pixel', '110 €'],
        ['Monitor 2', '32 Zoll, 3.840 × 2.160 Pixel', '390 €'],
        ['Drucker 1', '18 Seiten/min, 1.200 × 1.200 dpi, Wartung 8 € je Monat', '260 €'],
        ['Drucker 2', '50 Seiten/min, 1.200 × 1.200 dpi, Wartung 8 € je Monat', '440 €'],
      ],
    },
    musterText:
      'a) Monitor 2. Er zeigt mit 3.840 × 2.160 Pixeln viel mehr Einzelheiten. Das hilft bei feinen Linien und Höhenangaben. Mit 390 € liegt er unter der Grenze.\nb) Drucker 2. Er druckt 50 statt 18 Seiten je Minute, die Lieferscheine sind also viel schneller fertig.\nc) Beide Drucker haben gleich viele dpi. Ein gleicher Wert spricht für keinen von beiden.\nd) Ergonomie: Das Tablet hat einen kleinen Bildschirm. Wer den ganzen Tag daran zeichnet, sitzt gebeugt.',
    pruefliste: [
      'a) Wahl: **Monitor 2**',
      'a) Kenngröße: höhere **Auflösung** (mehr Pixel) oder größere Diagonale',
      'a) Bezug zur Arbeit: **feine Linien** oder kleine Angaben sind besser zu erkennen',
      'b) Wahl: **Drucker 2**',
      'b) Kenngröße: mehr **Seiten je Minute**',
      'c) Beide haben **gleich viele dpi**',
      'd) Ein **Aspekt**, z. B. Ergonomie, Anschlüsse, Software, Leistung',
      'd) **Grund** dazu',
    ],
    hinweise: 'Der günstigere Preis allein ist hier kein guter Grund: Beide teureren Geräte liegen unter der Grenze und passen besser zur Arbeit.',
  },
  {
    id: 'h3-8',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K9', 'K8'],
    titel: 'Kameras für die Vogelwarte',
    text: 'Eine Vogelwarte möchte drei Orte filmen. Zur Wahl stehen drei Kameras, siehe englisches Datenblatt. Wähle je Ort die Kamera mit dem **niedrigsten Stromverbrauch**, die dort ein brauchbares Bild liefert.\n**Ausstellung:** beheizter Raum, wird nur gefilmt, solange das Licht brennt\n**Pflegestation:** beheizter Raum, wird auch nachts ohne Licht gefilmt\n**Nistplatz am Leuchtturm:** im Freien, wird auch nachts ohne Licht gefilmt, im Winter bis −15 °C und feucht',
    tabelle: {
      kopf: ['', 'Night vision', 'Heater', 'Max. power'],
      zeilen: [
        ['Kamera 1', 'IR LED', 'no', '9 W'],
        ['Kamera 2', 'IR LED', 'yes', '21 W'],
        ['Kamera 3', 'none', 'no', '4 W'],
      ],
    },
    felder: [
      { id: 'a', label: 'Kamera für die Ausstellung', optionen: OPT_KAMERA, erwartet: 'Kamera 3' },
      { id: 'b', label: 'Kamera für die Pflegestation', optionen: OPT_KAMERA, erwartet: 'Kamera 1' },
      { id: 'c', label: 'Kamera für den Nistplatz', optionen: OPT_KAMERA, erwartet: 'Kamera 2' },
      {
        id: 'd',
        label: 'Wozu dient der „heater“?',
        optionen: ['Er wärmt die Vögel am Nistplatz.', 'Er sorgt dafür, dass die Scheibe nicht vereist oder beschlägt.', 'Er beleuchtet den Nistplatz, damit das Bild nachts heller wird.', 'Er senkt den Stromverbrauch im Winter.'],
        erwartet: 'Er sorgt dafür, dass die Scheibe nicht vereist oder beschlägt.',
      },
      {
        id: 'e',
        label: 'Was bringt die „IR LED“?',
        optionen: ['Sie misst die Körpertemperatur der Tiere und zeigt sie im Bild farbig an.', 'Sie überträgt das Bild ohne Kabel.', 'Sie leuchtet mit Infrarot, sodass auch im Dunkeln ein Bild entsteht.', 'Sie zeigt an, dass die Kamera eingeschaltet ist.'],
        erwartet: 'Sie leuchtet mit Infrarot, sodass auch im Dunkeln ein Bild entsteht.',
      },
      { id: 'f', label: 'Die Kamera am Nistplatz soll nur aufnehmen, wenn sich dort etwas regt. Welcher Sensor meldet das?', optionen: OPT_SENSOR, erwartet: 'Bewegungssensor' },
      { id: 'g', label: 'Das Infrarot soll nur leuchten, wenn es dämmert. Welcher Sensor meldet das?', optionen: OPT_SENSOR, erwartet: 'Helligkeitssensor' },
    ],
    loesung: [
      '**Ausstellung:** hell und warm. Weder Infrarot noch Heizung sind nötig: **Kamera 3**.',
      '**Pflegestation:** dunkel, aber warm. Infrarot ja, Heizung nein: **Kamera 1**.',
      '**Nistplatz:** dunkel, feucht und kalt. Infrarot **und** Heizung: **Kamera 2**. Dafür braucht sie am meisten Strom.',
      'Der **heater** schützt vor Vereisung und Beschlag. Die **IR LED** ermöglicht Aufnahmen im Dunkeln, sie misst keine Temperatur.',
      '**Bewegungssensor:** meldet, dass sich etwas regt. **Helligkeitssensor:** meldet, wie hell es ist.',
    ],
  },
  {
    id: 'h3-9',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1', 'K5'],
    titel: 'Neue Lernplätze in der Volkshochschule',
    text: 'Eine Volkshochschule hat 24 alte PCs mit eigenen Programmen. Sie will sie durch Thin Clients ersetzen, die mit einem Server im Keller arbeiten. Beantworte die Fragen aus dem Kollegium.',
    felder: [
      {
        id: 'a',
        label: '„Wo läuft künftig die Textverarbeitung, wenn ich an Platz 7 schreibe?“',
        optionen: ['auf dem Monitor von Platz 7', 'auf dem Server im Keller', 'auf dem Thin Client an Platz 7', 'auf dem Switch im Flur'],
        erwartet: 'auf dem Server im Keller',
      },
      {
        id: 'b',
        label: '„Was geht dabei ständig über das Netz?“',
        optionen: ['nur die fertigen Dokumente, wenn jemand auf Speichern klickt', 'das ganze Programm, bei jedem Tastendruck neu', 'Tastatur- und Mauseingaben hin, das Bild zurück', 'gar nichts, solange niemand druckt'],
        erwartet: 'Tastatur- und Mauseingaben hin, das Bild zurück',
      },
      {
        id: 'c',
        label: '„Wie oft muss ein Update der Textverarbeitung eingespielt werden?“',
        optionen: ['24-mal, an jedem Platz', 'einmal, auf dem Server', 'einmal je Benutzer', 'gar nicht mehr'],
        erwartet: 'einmal, auf dem Server',
      },
      {
        id: 'd',
        label: '„Das Netzwerk ist gestört. Was ist anders als mit den alten PCs?“',
        optionen: [
          'Nichts, beide arbeiten ohne Netz normal weiter.',
          'Mit den alten PCs ließ sich noch schreiben, mit den Thin Clients geht nichts mehr.',
          'Die Thin Clients arbeiten weiter, nur langsamer.',
          'Die Thin Clients verlieren ihr Betriebssystem und müssen neu gekauft werden.',
        ],
        erwartet: 'Mit den alten PCs ließ sich noch schreiben, mit den Thin Clients geht nichts mehr.',
      },
      {
        id: 'e',
        label: '„Wir könnten auch All-in-One-PCs nehmen. Welchen Nachteil haben die?“',
        optionen: ['Sie brauchen immer eine Verbindung zum Server.', 'Sie brauchen mehr Platz als ein Desktop-PC.', 'Sie lassen sich schlecht warten und erweitern.', 'Sie haben keinen eigenen Monitor.'],
        erwartet: 'Sie lassen sich schlecht warten und erweitern.',
      },
      {
        id: 'f',
        label: '„Und wenn wir für die 90-Stunden-Kurse in Büropraxis nur Tablets hinlegen?“ Welcher Einwand passt?',
        optionen: [
          'Ein Tablet lässt sich nicht mit dem Finger bedienen.',
          'Ein Tablet ist schwerer als ein Desktop-PC.',
          'Ein Tablet kann keine Texte anzeigen, die länger als eine Seite sind.',
          'Ohne getrennte Tastatur und mit kleinem Bildschirm sitzt man auf Dauer schlecht.',
        ],
        erwartet: 'Ohne getrennte Tastatur und mit kleinem Bildschirm sitzt man auf Dauer schlecht.',
      },
    ],
    loesung: [
      'Beim Thin Client laufen die Programme **auf dem Server**. Das Gerät schickt **Eingaben** und zeigt das **Bild**.',
      'Deshalb reicht **ein** Update auf dem Server für alle Plätze.',
      'Der Preis dafür: **Ohne Netz oder Server** geht nichts. Die alten PCs sind Fat Clients, ihre Programme laufen auf dem Gerät selbst.',
      'Beim **All-in-One-PC** stecken Rechner und Monitor zusammen. Das spart Platz, macht Wartung und Erweiterung aber schwer.',
      'Beim **Tablet** scheitert die lange Arbeit an der **Ergonomie**. Auch Anschlüsse, Software und Leistung sprechen dagegen.',
    ],
  },
  {
    id: 'h3-10',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K8'],
    titel: 'Rathaus stellt auf Thin Clients um',
    text: 'Ein Rathaus will seine 60 Büro-PCs durch Thin Clients ersetzen. Der Server dafür steht in einem kleinen Raum ohne Fenster. Im Raum daneben ist eine Teeküche mit alten Wasserleitungen.\na) Erläutern Sie der Bürgermeisterin, wie ein Thin Client arbeitet. Sagen Sie dabei, wo die Programme laufen und was über das Netz übertragen wird.\nb) Nennen Sie einen Vorteil und einen Nachteil dieser Lösung für das Rathaus.\nc) Der Serverraum soll überwacht werden. Nennen Sie zwei passende Sensoren und geben Sie zu jedem an, wovor er warnt.',
    musterText:
      'a) Ein Thin Client ist ein kleiner Rechner mit wenig eigener Leistung. Die Programme laufen auf dem Server. Der Thin Client schickt die Eingaben von Tastatur und Maus dorthin und bekommt das Bild zurück.\nb) Vorteil: Updates werden einmal auf dem Server eingespielt, nicht an 60 PCs. Nachteil: Fällt der Server oder das Netz aus, kann im ganzen Rathaus niemand arbeiten.\nc) Ein Temperatursensor warnt, wenn es im Raum zu heiß wird. Ein Wassersensor am Boden warnt, wenn Wasser aus der Teeküche hereinläuft.',
    pruefliste: [
      'a) Die Programme laufen auf dem **Server**',
      'a) Zum Server gehen die **Eingaben**, zurück kommt das **Bild**',
      'b) **Vorteil**, z. B. Updates nur einmal, günstige Geräte, Daten zentral, jeder Platz gleich nutzbar',
      'b) **Nachteil**, z. B. ohne Server oder Netz kein Arbeiten, starker Server zusätzlich nötig',
      'c) **Erster** Sensor, z. B. Temperatur, Wasser, Luftfeuchtigkeit, Rauch, Bewegung',
      'c) **Wovor** der erste warnt',
      'c) **Zweiter, anderer** Sensor',
      'c) **Wovor** der zweite warnt',
    ],
    hinweise: 'Ein Sensor misst und meldet nur. „Kühlt den Raum“ zählt deshalb nicht. Bei b) ist „günstig“ als Vorteil richtig, auch wenn der Server noch dazukommt.',
  },
  {
    id: 'h3-11',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K3', 'K5'],
    titel: 'Telearbeit bei der Reiseversicherung',
    text: 'Eine Sachbearbeiterin einer Reiseversicherung arbeitet künftig jeden Tag zu Hause, immer am selben Schreibtisch. Ihr Fachprogramm läuft nur unter Windows, und sie braucht zwei große Monitore. Später soll der Rechner mehr Speicher bekommen. Einen Server für Thin Clients hat die Firma nicht. Ihre Wünsche stehen in der Tabelle.',
    tabelle: {
      kopf: ['', 'Wunsch'],
      zeilen: [
        ['A', '„In der Videokonferenz verstehen mich die anderen kaum, weil mein Mann im selben Zimmer telefoniert.“'],
        ['B', '„Ich möchte in der Videokonferenz auch gesehen werden.“'],
        ['C', '„Manche Kunden wollen ihre Unterlagen auf Papier.“'],
        ['D', '„Nach zwei Stunden auf dem Küchenstuhl tut mir der Rücken weh.“'],
        ['E', '„Die Gesundheitsdaten der Kunden soll auf dem Weg zur Firma niemand mitlesen.“'],
      ],
    },
    felder: [
      {
        id: 'r',
        label: 'Welcher Rechner passt?',
        optionen: ['Desktop-PC', 'Smartphone', 'Tablet mit Android', 'Thin Client'],
        erwartet: 'Desktop-PC',
      },
      { id: 'a', label: 'Hilfe für A', optionen: ['blendfreie Lampe', 'Drucker', 'Headset', 'Webcam'], erwartet: 'Headset' },
      { id: 'b', label: 'Hilfe für B', optionen: ['Drucker', 'ergonomischer Bürostuhl', 'Headset', 'Webcam'], erwartet: 'Webcam' },
      { id: 'c', label: 'Hilfe für C', optionen: ['blendfreie Lampe', 'Drucker', 'VPN', 'Webcam'], erwartet: 'Drucker' },
      { id: 'd', label: 'Hilfe für D', optionen: ['ergonomischer Bürostuhl', 'Headset', 'schnellerer Internetanschluss', 'VPN'], erwartet: 'ergonomischer Bürostuhl' },
      { id: 'e', label: 'Hilfe für E', optionen: ['blendfreie Lampe', 'Drucker', 'schnellerer Internetanschluss', 'VPN'], erwartet: 'VPN' },
      {
        id: 'g',
        label: 'Der Chef möchte doch lieber ein Android-Tablet schicken. Was spricht hier eindeutig dagegen?',
        optionen: ['Es lässt sich nur im Büro einschalten.', 'Das Fachprogramm läuft darauf nicht.', 'Es kann nicht ins WLAN.', 'Es ist zu schwer für den Schreibtisch.'],
        erwartet: 'Das Fachprogramm läuft darauf nicht.',
      },
    ],
    loesung: [
      '**Rechner:** fester Platz, zwei große Monitore, später mehr Speicher: **Desktop-PC**. Mobil muss er nicht sein.',
      '**A: Headset.** Das Mikrofon sitzt nah am Mund, so versteht man sie besser. **B: Webcam** überträgt ihr Bild.',
      '**C: Drucker** für Unterlagen auf Papier. **D: ergonomischer Bürostuhl** gegen gesundheitliche Schäden.',
      '**E: VPN.** Es überträgt die Daten verschlüsselt. Ein schnellerer Anschluss schützt nichts.',
      '**Tablet:** Das Fachprogramm gibt es nur für Windows. Das ist der Aspekt **Software**. Dazu kommen Ergonomie, Anschlüsse und Leistung.',
    ],
  },
  {
    id: 'h3-12',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K10'],
    titel: 'Tablet für die Werkstatthalle',
    text: 'Eine Kfz-Werkstatt sucht ein Tablet für die Fahrzeugannahme in der Halle. Dort gibt es Staub, und beim Reinigen spritzt Wasser. Drei Geräte stehen zur Wahl.',
    tabelle: {
      kopf: ['Gerät', 'Schutzart', 'Kennzeichen', 'Preis'],
      zeilen: [
        ['A', 'IP20', 'CE', '390 €'],
        ['B', 'IP54', 'CE und GS', '540 €'],
        ['C', 'IP67', 'CE', '980 €'],
      ],
    },
    felder: [
      { id: 'a', label: 'Wofür steht die erste Ziffer der Schutzart?', optionen: ['Schutz gegen Wasser', 'Schutz gegen Fremdkörper und Staub', 'Schutz gegen Stöße', 'Schutz gegen Überspannung'], erwartet: 'Schutz gegen Fremdkörper und Staub' },
      { id: 'b', label: 'Welches Gerät ist gar nicht gegen Wasser geschützt?', optionen: ['A', 'B', 'C'], erwartet: 'A' },
      { id: 'c', label: 'Welche Geräte halten Spritzwasser aus?', optionen: ['nur A', 'nur B', 'nur C', 'B und C'], erwartet: 'B und C' },
      { id: 'd', label: 'Welches Gerät ist das günstigste, das für die Halle genügt?', optionen: ['A', 'B', 'C'], erwartet: 'B' },
      {
        id: 'e',
        label: 'Was sagt das CE-Zeichen aus, das alle drei tragen?',
        optionen: ['Eine unabhängige Stelle hat das Gerät geprüft.', 'Der Hersteller erklärt, dass das Gerät die Vorschriften der EU erfüllt.', 'Das Gerät braucht besonders wenig Strom.', 'Das Gerät wurde in der EU gebaut.'],
        erwartet: 'Der Hersteller erklärt, dass das Gerät die Vorschriften der EU erfüllt.',
      },
      {
        id: 'f',
        label: 'Was sagt das GS-Zeichen auf Gerät B zusätzlich aus?',
        optionen: ['Eine unabhängige Prüfstelle hat die Sicherheit geprüft.', 'Das Gerät darf in der EU verkauft werden.', 'Das Gerät ist gegen Staub geschützt.', 'Der Hersteller gibt fünf Jahre Garantie.'],
        erwartet: 'Eine unabhängige Prüfstelle hat die Sicherheit geprüft.',
      },
      { id: 'g', label: 'Gerät A und C haben kein GS-Zeichen. Dürfen sie in der EU verkauft werden?', optionen: ['Ja, das GS-Zeichen ist freiwillig.', 'Nein, ohne GS-Zeichen ist der Verkauf verboten.', 'Nur an Betriebe, nicht an Privatleute.'], erwartet: 'Ja, das GS-Zeichen ist freiwillig.' },
    ],
    loesung: [
      'Die **erste Ziffer** steht für Fremdkörper und Staub, die **zweite** für Wasser.',
      'IP20: zweite Ziffer 0, also **kein Schutz gegen Wasser**. Gerät A fällt für die Halle aus.',
      'IP54 ist staubgeschützt und hält Spritzwasser aus. IP67 ist staubdicht und übersteht sogar kurzes Untertauchen. Beide halten Spritzwasser aus.',
      'Für Staub und Spritzwasser genügt **Gerät B**. C kann mehr, kostet aber fast das Doppelte.',
      '**CE** ist eine Erklärung des Herstellers und Pflicht für den Verkauf in der EU. **GS** ist freiwillig: Eine unabhängige Prüfstelle hat die Sicherheit geprüft.',
    ],
  },
];
