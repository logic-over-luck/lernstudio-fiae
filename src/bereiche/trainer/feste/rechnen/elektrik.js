// R7 Strom: Leistung, Stromkosten, Netzteil und PoE (AP1-12-3-3)
import { ct, euro, runde, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-3-3';
// Kleinstes Netzteil, das reicht, in Schritten von 50 W
const netzteil = (watt) => Math.ceil(watt / 50) * 50;

export default [
  {
    id: 'r7-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Waage auf dem Wochenmarkt',
    text: 'Eine elektronische Waage wird mit einem Netzteil geliefert: **19 V / 0,6 A**. Auf dem Markt soll sie an einem USB-Anschluss mit **5 V** laufen und dort dieselbe Leistung bekommen.\nFormel: P = U · I',
    felder: [
      zahl('p', 'Leistung des Netzteils', 11.4, 1, 'W'),
      zahl('i', 'Nötige Stromstärke am USB-Anschluss', 2.28, 2, 'A'),
      zahl('m', 'dieselbe Stromstärke in Milliampere', 2280, 0, 'mA'),
      zahl('u', 'Eine andere Waage braucht 24 W bei 1,6 A. Welche Spannung ist das?', 15, 0, 'V'),
    ],
    loesung: [
      'P = 19 V × 0,6 A = **11,4 W**.',
      'I = P ÷ U = 11,4 W ÷ 5 V = **2,28 A**. Bei kleinerer Spannung fließt mehr Strom.',
      '× 1.000 = **2.280 mA**.',
      'U = P ÷ I = 24 W ÷ 1,6 A = **15 V**.',
    ],
    probe: () => {
      const p = 19 * 0.6;
      return { p, i: p / 5, m: runde((p / 5) * 1000), u: 24 / 1.6 };
    },
  },
  {
    id: 'r7-2',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K7'],
    titel: 'Der Bondrucker setzt aus',
    text: 'In einem Eiscafé hängt ein Bondrucker am USB-Anschluss der Kasse. Mitten im Druck geht er immer wieder aus. Sein eigenes Netzteil (**12 V / 1,25 A**) liegt unbenutzt im Schrank. Der USB-Anschluss liefert **5 V** und höchstens **0,9 A**. Daran hängt über einen Verteiler auch noch ein Kundendisplay.\n**a)** Berechne, welche Stromstärke der Drucker am USB-Anschluss bräuchte.\n**b)** Begründe, wie die Störung mit der Stromversorgung zusammenhängt, und nenne eine Abhilfe.',
    musterText:
      '**a)** P = 12 V × 1,25 A = 15 W. I = 15 W ÷ 5 V = 3 A.\n**b)** Der Drucker bräuchte am USB-Anschluss 3 A. Der Anschluss liefert aber höchstens 0,9 A, und das Display braucht davon auch noch etwas. Beim Drucken reicht der Strom deshalb nicht, die Versorgung bricht ein und der Drucker schaltet sich ab.\nAbhilfe: Den Drucker mit seinem eigenen Netzteil betreiben.',
    pruefliste: [
      'a) Ich habe zuerst die **Leistung** berechnet: 15 W.',
      'a) Ich komme auf **3 A**.',
      'b) Ich habe den nötigen Strom mit dem verglichen, was der Anschluss **liefern kann** (0,9 A).',
      'b) Die **Folge** steht da: Die Versorgung ist nicht stabil, der Drucker fällt aus.',
      'b) Ich habe eine passende **Abhilfe** genannt, z. B. das eigene Netzteil oder einen Anschluss mit genug Strom.',
    ],
  },
  {
    id: 'r7-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Pausenraum an einer Steckdosenleiste',
    text: 'Im Pausenraum einer Werft hängen alle Geräte an **einer** Steckdosenleiste mit der Aufschrift „max. 16 A“.\n- ein Wasserkocher mit 2.200 W\n- zwei Bildschirme mit je 45 W\n- ein Laminiergerät mit 900 W\n- ein Kopierer mit 1.250 W',
    felder: [
      zahl('g', 'Höchste erlaubte Leistung der Leiste', 3680, 0, 'W'),
      zahl('s', 'Leistung aller Geräte zusammen', 4440, 0, 'W'),
      zahl('u', 'So viel Watt sind es zu viel', 760, 0, 'W'),
      wahl('w', 'Welches Gerät muss an eine Steckdose mit eigenem Stromkreis, damit der Rest an der Leiste gleichzeitig laufen darf?', ['nur das Laminiergerät geht', 'nur der Kopierer geht', 'jedes der drei großen Geräte reicht aus', 'die zwei Bildschirme reichen aus'], 'jedes der drei großen Geräte reicht aus'),
    ],
    loesung: [
      'An der Steckdose liegen 230 V an. Das steht nicht in der Aufgabe. 16 A × 230 V = **3.680 W**.',
      '2.200 + 2 × 45 + 900 + 1.250 = **4.440 W**. Die Bildschirme zählen zweimal.',
      '4.440 W − 3.680 W = **760 W** zu viel. Alles gleichzeitig geht nicht.',
      'Es müssen mindestens 760 W weg. Wasserkocher (2.200 W), Laminiergerät (900 W) und Kopierer (1.250 W) sind **jeder für sich** groß genug. Die Bildschirme haben zusammen nur 90 W.',
    ],
    probe: () => {
      const g = 16 * 230;
      const s = 2200 + 2 * 45 + 900 + 1250;
      return { g, s, u: s - g, w: [2200, 900, 1250].every((x) => s - x <= g) && s - 90 > g ? 'jedes der drei großen Geräte reicht aus' : '' };
    },
  },
  {
    id: 'r7-4',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Stand auf der Messe',
    text: 'Ein Verlag baut einen Messestand auf. An einer Mehrfachsteckdose mit der Aufschrift „maximal 16 A“ sollen gleichzeitig laufen:\n- 5 Strahler mit je 150 W\n- 2 Kaffeemaschinen mit je 1.350 W\n- 4 Notebooks mit je 90 W\nWeise durch eine Rechnung nach, ob das erlaubt ist.',
    musterText:
      'Erlaubt sind 16 A × 230 V = 3.680 W.\nAngeschlossen sind 5 × 150 W + 2 × 1.350 W + 4 × 90 W = 750 W + 2.700 W + 360 W = 3.810 W.\n3.810 W sind mehr als 3.680 W. Die Steckdose wäre um 130 W überlastet. Die Geräte dürfen nicht gleichzeitig laufen.',
    pruefliste: [
      'Ich habe mit **230 V** gerechnet.',
      'Die Grenze steht da: **3.680 W** (oder, über den Strom gerechnet, **16 A**).',
      'Ich habe bei jedem Gerät die **Stückzahl** beachtet.',
      'Meine Summe ist **3.810 W** (über den Strom: rund 16,6 A).',
      'Grenze und Summe sind verglichen, und mein **Schlusssatz** sagt, dass es nicht erlaubt ist.',
    ],
    hinweise: 'Auch über den Strom richtig: 3.810 W ÷ 230 V = 16,57 A, das ist mehr als 16 A.',
  },
  {
    id: 'r7-5',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Zwei Rekorder für die Videoüberwachung',
    text: 'Ein Parkhaus vergleicht zwei Videorekorder. Beide brauchen für ihre Bauteile **85 W** und laufen **rund um die Uhr**. Rechne mit **30 Tagen** im Monat. Eine kWh kostet **32 Cent**.\n- Rekorder A: Netzteil mit 78 % Wirkungsgrad\n- Rekorder B: Netzteil mit 92 % Wirkungsgrad\nRunde die Leistung und die Kosten auf zwei Nachkommastellen.',
    felder: [
      zahl('a', 'Leistung aus dem Stromnetz bei A', 108.97, 2, 'W', { toleranz: 0.011 }),
      zahl('b', 'Leistung aus dem Stromnetz bei B', 92.39, 2, 'W', { toleranz: 0.011 }),
      zahl('h', 'Betriebsstunden im Monat', 720, 0, 'h'),
      euro('ka', 'Stromkosten im Monat bei A', 25.11),
      euro('kb', 'Stromkosten im Monat bei B', 21.29),
    ],
    loesung: [
      'Aufgenommen wird mehr, als die Bauteile brauchen. Deshalb **teilen**: A 85 ÷ 0,78 = **108,97 W**, B 85 ÷ 0,92 = **92,39 W**.',
      '24 h × 30 = **720 h**.',
      'A: 108,97 W × 720 h ÷ 1.000 = 78,46 kWh, × 0,32 € = **25,11 €**.',
      'B: 92,39 W × 720 h ÷ 1.000 = 66,52 kWh, × 0,32 € = **21,29 €**.',
      '32 Cent sind 0,32 €. Typischer Fehler: mit dem Wirkungsgrad malgenommen. Dann käme bei A weniger heraus als die 85 W.',
    ],
    probe: () => {
      const h = 24 * 30;
      const [a, b] = [85 / 0.78, 85 / 0.92];
      return { a: runde(a, 2), b: runde(b, 2), h, ka: ct(((a * h) / 1000) * 0.32), kb: ct(((b * h) / 1000) * 0.32) };
    },
  },
  {
    id: 'r7-6',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Netzteil für den Server der Sternwarte',
    text: 'Eine Sternwarte baut einen Server zusammen. Auf die Leistung aller Bauteile kommt ein **Puffer von 15 %**. Netzteile gibt es **ab 300 W in Schritten von 50 W**.',
    tabelle: {
      kopf: ['Bauteil', 'Watt je Stück', 'Anzahl'],
      zeilen: [
        ['Mainboard', '45', '1'],
        ['Prozessor', '125', '2'],
        ['Arbeitsspeicher', '6', '8'],
        ['SSD', '9', '4'],
        ['Lüfter', '11', '5'],
        ['Grafikkarte', '75', '1'],
      ],
      rechtsbuendig: [1, 2],
    },
    felder: [
      zahl('s', 'Leistung aller Bauteile', 509, 0, 'W'),
      zahl('p', 'mit Puffer, zwei Nachkommastellen', 585.35, 2, 'W'),
      zahl('n', 'Netzteil, das du auswählst', 600, 0, 'W'),
    ],
    loesung: [
      '45 + 2 × 125 + 8 × 6 + 4 × 9 + 5 × 11 + 75 = 45 + 250 + 48 + 36 + 55 + 75 = **509 W**.',
      '15 % Puffer: 509 × 1,15 = **585,35 W**.',
      '550 W sind zu klein. Das kleinste Netzteil, das reicht, hat **600 W**.',
    ],
    probe: () => {
      const s = 45 + 2 * 125 + 8 * 6 + 4 * 9 + 5 * 11 + 75;
      return { s, p: runde(s * 1.15, 2), n: netzteil(s * 1.15) };
    },
  },
  {
    id: 'r7-7',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Stromkosten einer Schneidestation',
    text: 'Ein Tonstudio betreibt eine Schneidestation an **250 Tagen** im Jahr, jeweils **10 Stunden**. Das Netzteil hat **600 W** und ist im Schnitt zu **35 %** ausgelastet. Sein Wirkungsgrad beträgt **88 %**. Eine kWh kostet **0,38 €**.\nBerechne die Stromkosten im Jahr.',
    felder: [
      zahl('g', 'Abgegebene Leistung im Schnitt', 210, 0, 'W'),
      zahl('n', 'Aufgenommene Leistung, zwei Nachkommastellen', 238.64, 2, 'W', { toleranz: 0.011 }),
      zahl('e', 'Energie im Jahr, eine Nachkommastelle', 596.6, 1, 'kWh', { toleranz: 0.11 }),
      euro('k', 'Stromkosten im Jahr', 226.7, { toleranz: 0.05 }),
    ],
    loesung: [
      'Auslastung: 600 W × 0,35 = **210 W**.',
      'Wirkungsgrad: 210 W ÷ 0,88 = **238,64 W** kommen aus der Steckdose.',
      '250 × 10 h = 2.500 h. 238,64 W × 2.500 h ÷ 1.000 = **596,6 kWh**.',
      '596,6 kWh × 0,38 € = 226,71 €. Ohne gerundete Zwischenwerte sind es **226,70 €**. Beides ist richtig.',
    ],
    probe: () => {
      const g = 600 * 0.35;
      const n = g / 0.88;
      const e = (n * 250 * 10) / 1000;
      return { g, n: runde(n, 2), e: runde(e, 1), k: ct(e * 0.38) };
    },
  },
  {
    id: 'r7-8',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K6'],
    titel: 'Türsprechstelle am Skihotel',
    text: 'Ein Skihotel montiert draußen eine Türsprechstelle. Sie soll ihren Strom über das Netzwerkkabel bekommen. Im Winter muss ihre **Heizung** laufen. Im Datenblatt steht:\n- Power consumption, typical: 7 W\n- Max. without heater: 11.5 W\n- Max. with heater: 21.6 W\nWähle den passenden Standard aus der Tabelle und berechne die höchste Stromstärke bei **48 V**.',
    tabelle: {
      kopf: ['Standard', 'Leistung am Gerät'],
      zeilen: [
        ['IEEE 802.3af', 'bis 12,95 W'],
        ['IEEE 802.3at', 'bis 25,5 W'],
        ['IEEE 802.3bt (Typ 3)', 'bis 51 W'],
      ],
    },
    felder: [
      wahl('l', 'Mit welcher Leistung rechnest du?', ['7 W', '11,5 W', '21,6 W', '40,1 W, alles zusammen'], '21,6 W'),
      wahl('s', 'Welcher Standard reicht aus und ist nicht größer als nötig?', ['IEEE 802.3af', 'IEEE 802.3at', 'IEEE 802.3bt (Typ 3)'], 'IEEE 802.3at'),
      zahl('i', 'Höchste Stromstärke', 450, 0, 'mA'),
      wahl('p', 'Wie heißt diese Art der Stromversorgung?', ['USB-C', 'VDSL', 'DHCP', 'PoE'], 'PoE'),
    ],
    loesung: [
      '„With heater“ heißt mit Heizung. Es zählt der höchste Wert in dieser Betriebsart: **21,6 W**.',
      '802.3af reicht nur bis 12,95 W. **802.3at** reicht bis 25,5 W und passt.',
      'I = 21,6 W ÷ 48 V = 0,45 A = **450 mA**.',
      'Strom über das Netzwerkkabel heißt **PoE**, Power over Ethernet.',
    ],
    probe: () => ({ i: runde((21.6 / 48) * 1000), s: [['IEEE 802.3af', 12.95], ['IEEE 802.3at', 25.5], ['IEEE 802.3bt (Typ 3)', 51]].find(([, w]) => w >= 21.6)[0] }),
  },
  {
    id: 'r7-9',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Vier Störungen, vier Ursachen',
    text: 'Bei Kunden fallen Geräte aus. Wähle jeweils die beste Erklärung.',
    felder: [
      wahl(
        'a',
        'Eine Kamera hängt an einem Switch mit 802.3af (bis 12,95 W). Tagsüber läuft sie mit 6 W. Nachts schaltet sie ihr Infrarotlicht ein, braucht 16 W und fällt aus.',
        ['Das Netzwerkkabel überträgt nachts keine Daten.', 'Der Switch kann ihr nachts nicht genug Leistung liefern.', 'Die Kamera bekommt tagsüber zu viel Strom.'],
        'Der Switch kann ihr nachts nicht genug Leistung liefern.',
      ),
      wahl(
        'b',
        'Ein Kartenleser mit 10 W läuft an seinem Netzteil gut. An einem USB-Anschluss mit 5 V und 0,9 A startet er ständig neu.',
        ['Er bräuchte dort 2 A und bekommt höchstens 0,9 A.', 'Er bräuchte dort 0,5 A und bekommt zu viel.', '5 V sind für jedes Gerät zu wenig.'],
        'Er bräuchte dort 2 A und bekommt höchstens 0,9 A.',
      ),
      wahl('c', 'Was ist beim Kartenleser die einfachste Abhilfe?', ['ein längeres USB-Kabel', 'das mitgelieferte Netzteil benutzen', 'die Daten komprimieren'], 'das mitgelieferte Netzteil benutzen'),
      wahl('d', 'Ein WLAN-Access-Point soll an die Decke. Dort gibt es keine Steckdose, aber ein Netzwerkkabel. Was hilft?', ['ein Access Point mit PoE und ein passender Switch', 'ein stärkeres Netzteil im PC', 'ein Kabel für USB'], 'ein Access Point mit PoE und ein passender Switch'),
    ],
    loesung: [
      'a) 16 W sind mehr als 12,95 W. Der Standard 802.3af reicht nur für den Tag. Nötig wäre 802.3at.',
      'b) 10 W ÷ 5 V = 2 A. Der Anschluss liefert höchstens 0,9 A. Die Versorgung bricht immer wieder ein.',
      'c) Das **mitgelieferte Netzteil** liefert genug Leistung.',
      'd) Mit **PoE** kommen Daten und Strom über dasselbe Netzwerkkabel.',
    ],
  },
  {
    id: 'r7-10',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Neue Grafikkarte für den Escape-Room',
    text: 'In einem Escape-Room bekommt ein PC zum ersten Mal eine eigene Grafikkarte.\nBisher eingebaut: Mainboard 35 W, Prozessor 88 W, vier RAM-Riegel zu je 4 W, zwei Lüfter zu je 6 W, eine SSD mit 9 W.\nNeu dazu kommen eine Grafikkarte mit 215 W und **zwei weitere** Lüfter zu je 6 W. Der Puffer soll **20 %** betragen. Netzteile gibt es in Schritten von 50 W. Eingebaut ist ein Netzteil mit **450 W**.',
    felder: [
      zahl('a', 'Leistung der bisherigen Bauteile', 160, 0, 'W'),
      zahl('n', 'Leistung mit den neuen Bauteilen', 387, 0, 'W'),
      zahl('p', 'mit Puffer, eine Nachkommastelle', 464.4, 1, 'W'),
      wahl('w', 'Was sagst du dem Betreiber?', ['Das Netzteil mit 450 W reicht, denn die Bauteile brauchen zusammen weniger.', 'Es muss ein Netzteil mit 500 W eingebaut werden.', 'Es muss ein Netzteil mit 650 W eingebaut werden.', 'Das Netzteil mit 450 W reicht, man rundet ab.'], 'Es muss ein Netzteil mit 500 W eingebaut werden.'),
    ],
    loesung: [
      'Bisher: 35 + 88 + 4 × 4 + 2 × 6 + 9 = **160 W**.',
      'Neu: 160 + 215 + 2 × 6 = **387 W**.',
      'Mit 20 % Puffer: 387 × 1,2 = **464,4 W**.',
      '450 W sind kleiner als 464,4 W. Das kleinste Netzteil, das reicht, hat **500 W**.',
    ],
    probe: () => {
      const a = 35 + 88 + 4 * 4 + 2 * 6 + 9;
      const n = a + 215 + 2 * 6;
      return { a, n, p: runde(n * 1.2, 1), w: n * 1.2 > 450 ? `Es muss ein Netzteil mit ${netzteil(n * 1.2)} W eingebaut werden.` : '' };
    },
  },
  {
    id: 'r7-11',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K5'],
    titel: 'Digitale Anzeigetafel am Bahnhof',
    text: 'Eine Anzeigetafel besteht aus **sechs** Modulen mit je **38 W** und einer Steuerung mit **22 W**. Sie läuft jeden Tag von **5 Uhr bis 23 Uhr**, das ganze Jahr (365 Tage). Eine kWh kostet **29 Cent**. Verluste im Netzteil lässt du weg.',
    felder: [
      zahl('p', 'Leistung der ganzen Tafel', 250, 0, 'W'),
      zahl('h', 'Betriebsstunden im Jahr', 6570, 0, 'h'),
      zahl('e', 'Energie im Jahr, eine Nachkommastelle', 1642.5, 1, 'kWh'),
      euro('k', 'Stromkosten im Jahr', 476.33),
      zahl('n', 'Das Netzteil soll 10 % Puffer haben. Es gibt Schritte von 50 W. Welches nimmst du?', 300, 0, 'W'),
    ],
    loesung: [
      '6 × 38 W + 22 W = **250 W**.',
      'Von 5 bis 23 Uhr sind es 18 Stunden: 18 × 365 = **6.570 h**.',
      '250 W × 6.570 h ÷ 1.000 = **1.642,5 kWh**.',
      '1.642,5 × 0,29 € = 476,325 €, gerundet **476,33 €**.',
      '250 W × 1,1 = 275 W. Das kleinste Netzteil, das reicht, hat **300 W**.',
    ],
    probe: () => {
      const p = 6 * 38 + 22;
      const h = (23 - 5) * 365;
      const e = (p * h) / 1000;
      return { p, h, e, k: ct(e * 0.29), n: netzteil(p * 1.1) };
    },
  },
];
