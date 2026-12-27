// R4 Nutzwertanalyse (AP1-12-2-2)
import { ct, euro, f, imBlatt, runde, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-2-2';

// Rangpunkte: der beste Wert bekommt so viele Punkte, wie es Angebote gibt. klein: der kleinste Wert ist der beste
const punkte = (werte, klein) => werte.map((w) => werte.filter((x) => (klein ? x >= w : x <= w)).length);
const spalte = (matrix, j) => matrix.map((z) => z[j]);
const summe = (l) => l.reduce((a, b) => a + b, 0);

export default [
  {
    id: 'r4-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3'],
    titel: 'Beamer für den Volkshochschulkurs',
    text: 'Eine Volkshochschule sucht einen Beamer, den die Lehrkräfte von Raum zu Raum tragen. Drei Geräte stehen zur Wahl. Der Beamer soll hell, leise, leicht und günstig sein.\nVergib in jeder Zeile **3** für den besten, **2** für den mittleren und **1** für den schlechtesten Wert. Addiere die Punkte und wähle ein Gerät.',
    tabelle: {
      kopf: ['', 'Gerät A', 'Gerät B', 'Gerät C'],
      zeilen: [
        ['Helligkeit', '3.200 Lumen', '4.100 Lumen', '3.600 Lumen'],
        ['Lautstärke', '29 dB', '34 dB', '37 dB'],
        ['Gewicht', '2,9 kg', '3,4 kg', '2,6 kg'],
        ['Preis', '549 €', '689 €', '615 €'],
      ],
    },
    rechenblatt: {
      kopf: ['Punkte', 'Gerät A', 'Gerät B', 'Gerät C'],
      zeilen: [
        ['Helligkeit', f('h1'), f('h2'), f('h3')],
        ['Lautstärke', f('l1'), f('l2'), f('l3')],
        ['Gewicht', f('g1'), f('g2'), f('g3')],
        ['Preis', f('p1'), f('p2'), f('p3')],
        ['= Summe', f('s1'), f('s2'), f('s3')],
      ],
    },
    felder: [
      ...[
        ['h1', 'Helligkeit A', 1],
        ['h2', 'Helligkeit B', 3],
        ['h3', 'Helligkeit C', 2],
        ['l1', 'Lautstärke A', 3],
        ['l2', 'Lautstärke B', 2],
        ['l3', 'Lautstärke C', 1],
        ['g1', 'Gewicht A', 2],
        ['g2', 'Gewicht B', 1],
        ['g3', 'Gewicht C', 3],
        ['p1', 'Preis A', 3],
        ['p2', 'Preis B', 1],
        ['p3', 'Preis C', 2],
        ['s1', 'Summe A', 9],
        ['s2', 'Summe B', 7],
        ['s3', 'Summe C', 8],
      ].map(([id, label, e]) => imBlatt(zahl(id, label, e))),
      wahl('w', 'Welches Gerät wählst du nach dieser Tabelle?', ['Gerät A', 'Gerät B', 'Gerät C'], 'Gerät A'),
    ],
    loesung: [
      'Helligkeit: Viel ist gut. 4.100 bekommt 3, 3.600 bekommt 2, 3.200 bekommt 1.',
      'Lautstärke, Gewicht und Preis: Wenig ist gut. Der **kleinste** Wert bekommt jeweils die 3.',
      'Lautstärke: 29 dB → 3, 34 dB → 2, 37 dB → 1. Gewicht: 2,6 kg → 3, 2,9 kg → 2, 3,4 kg → 1. Preis: 549 € → 3, 615 € → 2, 689 € → 1.',
      'Summen: A 1 + 3 + 2 + 3 = **9**, B 3 + 2 + 1 + 1 = **7**, C 2 + 1 + 3 + 2 = **8**.',
      'Gerät **A** wird gewählt, weil es die meisten Punkte hat.',
    ],
    probe: () => {
      const m = [punkte([3200, 4100, 3600]), punkte([29, 34, 37], true), punkte([2.9, 3.4, 2.6], true), punkte([549, 689, 615], true)];
      const w = {};
      ['h', 'l', 'g', 'p'].forEach((z, i) => m[i].forEach((x, j) => (w[`${z}${j + 1}`] = x)));
      const s = [0, 1, 2].map((j) => summe(spalte(m, j)));
      s.forEach((x, j) => (w[`s${j + 1}`] = x));
      return { ...w, w: `Gerät ${'ABC'[s.indexOf(Math.max(...s))]}` };
    },
  },
  {
    id: 'r4-2',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Notebooks für die Förster',
    text: 'Eine Forstbehörde sucht Notebooks für ihre Förster. Sie arbeiten den ganzen Tag im Wald. Vergib je Zeile die Punkte **1 bis 4**, 4 ist am besten. **Jeder Wert kommt je Zeile nur einmal vor.** Ein Teil ist schon eingetragen.\nBerechne danach für jedes Modell die Summe der **gewichteten** Punkte. Rechne die Prozente dabei als Kommazahl, also 25 % = 0,25.',
    tabelle: {
      kopf: ['', 'Modell A', 'Modell B', 'Modell C', 'Modell D'],
      zeilen: [
        ['Akkulaufzeit', '11 h', '14 h', '8 h', '10 h'],
        ['Gewicht', '1,3 kg', '1,6 kg', '1,9 kg', '1,1 kg'],
        ['Arbeitsspeicher', '16 GB', '8 GB', '32 GB', '24 GB'],
        ['Helligkeit des Displays', '300 cd/m²', '400 cd/m²', '350 cd/m²', '500 cd/m²'],
        ['Preis', '1.090 €', '890 €', '1.240 €', '1.390 €'],
      ],
    },
    rechenblatt: {
      kopf: ['Punkte', 'Gewichtung', 'A', 'B', 'C', 'D'],
      zeilen: [
        ['Akkulaufzeit', '25 %', '3', f('a2'), f('a3'), '2'],
        ['Gewicht', '20 %', f('g1'), '2', f('g3'), f('g4')],
        ['Arbeitsspeicher', '15 %', f('r1'), f('r2'), '4', '3'],
        ['Helligkeit', '10 %', '1', '3', f('h3'), f('h4')],
        ['Preis', '30 %', f('p1'), f('p2'), f('p3'), f('p4')],
        ['= Summe gewichtet', '100 %', f('s1'), f('s2'), f('s3'), f('s4')],
      ],
    },
    felder: [
      ...[
        ['a2', 'Akku B', 4],
        ['a3', 'Akku C', 1],
        ['g1', 'Gewicht A', 3],
        ['g3', 'Gewicht C', 1],
        ['g4', 'Gewicht D', 4],
        ['r1', 'Arbeitsspeicher A', 2],
        ['r2', 'Arbeitsspeicher B', 1],
        ['h3', 'Helligkeit C', 2],
        ['h4', 'Helligkeit D', 4],
        ['p1', 'Preis A', 3],
        ['p2', 'Preis B', 4],
        ['p3', 'Preis C', 2],
        ['p4', 'Preis D', 1],
      ].map(([id, label, e]) => imBlatt(zahl(id, label, e))),
      ...[
        ['s1', 'Summe A', 2.65],
        ['s2', 'Summe B', 3.05],
        ['s3', 'Summe C', 1.85],
        ['s4', 'Summe D', 2.45],
      ].map(([id, label, e]) => imBlatt(zahl(id, label, e, 2))),
      wahl('r', 'Welche Rangfolge ergibt sich?', ['A, B, D, C', 'B, A, D, C', 'B, D, A, C', 'D, B, A, C'], 'B, A, D, C'),
    ],
    loesung: [
      'Akku: 14 h → **4**, 11 h → 3, 10 h → 2, 8 h → **1**.',
      'Gewicht, wenig ist gut: 1,1 kg → **4**, 1,3 kg → **3**, 1,6 kg → 2, 1,9 kg → **1**.',
      'Arbeitsspeicher: 32 GB → 4, 24 GB → 3, 16 GB → **2**, 8 GB → **1**. Helligkeit: 500 → **4**, 400 → 3, 350 → **2**, 300 → 1.',
      'Preis, wenig ist gut: 890 € → **4**, 1.090 € → **3**, 1.240 € → **2**, 1.390 € → **1**.',
      'A: 3 × 0,25 + 3 × 0,2 + 2 × 0,15 + 1 × 0,1 + 3 × 0,3 = **2,65**. B: 1 + 0,4 + 0,15 + 0,3 + 1,2 = **3,05**.',
      'C: 0,25 + 0,2 + 0,6 + 0,2 + 0,6 = **1,85**. D: 0,5 + 0,8 + 0,45 + 0,4 + 0,3 = **2,45**.',
      'Die höchste Summe steht vorn: **B, A, D, C**.',
    ],
    probe: () => {
      const m = [punkte([11, 14, 8, 10]), punkte([1.3, 1.6, 1.9, 1.1], true), punkte([16, 8, 32, 24]), punkte([300, 400, 350, 500]), punkte([1090, 890, 1240, 1390], true)];
      const g = [0.25, 0.2, 0.15, 0.1, 0.3];
      const s = [0, 1, 2, 3].map((j) => runde(summe(m.map((z, i) => z[j] * g[i])), 2));
      const [a, w, r, h, p] = m;
      const rang = [0, 1, 2, 3].sort((x, y) => s[y] - s[x]).map((j) => 'ABCD'[j]);
      return { a2: a[1], a3: a[2], g1: w[0], g3: w[2], g4: w[3], r1: r[0], r2: r[1], h3: h[2], h4: h[3], p1: p[0], p2: p[1], p3: p[2], p4: p[3], s1: s[0], s2: s[1], s3: s[2], s4: s[3], r: rang.join(', ') };
    },
  },
  {
    id: 'r4-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3', 'K4'],
    titel: 'Lückenhafte Tabelle beim Tierheim',
    text: 'Ein Tierheim hat drei Anbieter für eine Spendenverwaltung bewertet. In der Tabelle fehlen einige Zahlen. **P** sind die Punkte, **gew.** die gewichteten Punkte. Die Gewichtungen ergeben zusammen 100.\nEin Hinweis aus dem Angebot: Nordsoft speichert alle Daten auf Servern außerhalb der EU, die beiden anderen speichern in der EU.\n**a)** Ergänze die fehlenden Zahlen und bestimme die Rangfolge.\n**b)** Danach beschließt der Vorstand: Die Daten **müssen** in der EU gespeichert werden. Wer bekommt den Auftrag?',
    rechenblatt: {
      kopf: ['', 'Gewichtung', 'Helpware P', 'Helpware gew.', 'Nordsoft P', 'Nordsoft gew.', 'Vereinix P', 'Vereinix gew.'],
      zeilen: [
        ['Support', '30', '3', '90', '2', f('a'), '4', '120'],
        ['Funktionen', '25', f('b'), '100', '3', '75', '4', '100'],
        ['Bedienung', f('c'), '2', '40', '4', '80', f('d'), '60'],
        ['Preis', '25', '2', '50', '4', '100', '1', f('e')],
        ['= Summe', '100', '', '280', '', f('s2'), '', f('s3')],
      ],
    },
    felder: [
      imBlatt(zahl('a', 'Nordsoft, Support gewichtet', 60)),
      imBlatt(zahl('b', 'Helpware, Funktionen Punkte', 4)),
      imBlatt(zahl('c', 'Gewichtung Bedienung', 20)),
      imBlatt(zahl('d', 'Vereinix, Bedienung Punkte', 3)),
      imBlatt(zahl('e', 'Vereinix, Preis gewichtet', 25)),
      imBlatt(zahl('s2', 'Summe Nordsoft', 315)),
      imBlatt(zahl('s3', 'Summe Vereinix', 305)),
      wahl('r', 'a) Rangfolge', ['Vereinix, Nordsoft, Helpware', 'Nordsoft, Vereinix, Helpware', 'Nordsoft, Helpware, Vereinix', 'Helpware, Nordsoft, Vereinix'], 'Nordsoft, Vereinix, Helpware'),
      wahl(
        'k',
        'b) Wer bekommt den Auftrag?',
        ['Nordsoft', 'Helpware', 'Vereinix', 'Niemand, die Tabelle muss neu berechnet werden.'],
        'Vereinix',
      ),
    ],
    loesung: [
      'Nordsoft Support: 2 × 30 = **60**.',
      'Helpware Funktionen, rückwärts: 100 ÷ 25 = **4** Punkte.',
      'Gewichtung Bedienung: 100 − 30 − 25 − 25 = **20**. Probe: 2 × 20 = 40 stimmt.',
      'Vereinix Bedienung: 60 ÷ 20 = **3** Punkte. Preis: 1 × 25 = **25**.',
      'Summen: Nordsoft 60 + 75 + 80 + 100 = **315**, Vereinix 120 + 100 + 60 + 25 = **305**, Helpware 280.',
      'Rangfolge: **Nordsoft, Vereinix, Helpware**.',
      'Der Speicherort in der EU ist ein K.-o.-Kriterium. Nordsoft scheidet trotz der meisten Punkte aus. Den Auftrag bekommt **Vereinix** als Nächste.',
    ],
    probe: () => {
      const c = 100 - 30 - 25 - 25;
      const a = 2 * 30;
      const e = 1 * 25;
      const s = { Helpware: 90 + 100 + 40 + 50, Nordsoft: a + 75 + 80 + 100, Vereinix: 120 + 100 + 60 + e };
      const rang = Object.keys(s).sort((x, y) => s[y] - s[x]);
      const k = rang.filter((x) => x !== 'Nordsoft')[0];
      return { a, b: 100 / 25, c, d: 60 / c, e, s2: s.Nordsoft, s3: s.Vereinix, r: rang.join(', '), k };
    },
  },
  {
    id: 'r4-4',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Barcodescanner für das Blutspendezentrum',
    text: 'Ein Blutspendezentrum vergleicht drei Lieferanten für Barcodescanner.\n**1.** Berechne zuerst den Bezugspreis je Stück.\n**2.** Bewerte jede Zeile mit **1 (schwach) bis 3 (sehr gut)**, jeden Wert einmal je Zeile.\n**3.** Nimm die Punkte mal die Gewichtung und addiere. Die Gewichte sind: Bezugspreis **10**, Lieferzeit **6**, Qualität **8**.',
    tabelle: {
      kopf: ['', 'ScanProfi', 'Lesewelt', 'MediScan'],
      zeilen: [
        ['Bareinkaufspreis je Stück', '212,00 €', '198,00 €', '225,00 €'],
        ['Lieferkosten je Stück', 'ab Werk: 9,50 €', 'frei Haus', 'frachtfrei: 4,20 €'],
        ['Lieferzeit', '4 Wochen', '6 Wochen', '2 Wochen'],
        ['Qualität', 'gut', 'durchschnittlich', 'sehr gut'],
      ],
    },
    felder: [
      euro('b1', 'Bezugspreis ScanProfi', 221.5),
      euro('b2', 'Bezugspreis Lesewelt', 198),
      euro('b3', 'Bezugspreis MediScan', 229.2),
      zahl('s1', 'Gewichtete Summe ScanProfi', 48),
      zahl('s2', 'Gewichtete Summe Lesewelt', 44),
      zahl('s3', 'Gewichtete Summe MediScan', 52),
      wahl('w', 'Welchen Lieferanten wählst du **nach dem gewichteten Vergleich**?', ['ScanProfi', 'Lesewelt', 'MediScan'], 'MediScan'),
    ],
    loesung: [
      'Bezugspreise: 212,00 + 9,50 = **221,50 €**. Lesewelt liefert frei Haus, also bleibt es bei **198,00 €**. MediScan liefert frachtfrei, das letzte Stück bis zum Haus zahlst du aber selbst: 225,00 + 4,20 = **229,20 €**.',
      'Punkte für den Bezugspreis (wenig ist gut): 2, 3, 1. Lieferzeit (wenig ist gut): 2, 1, 3. Qualität: 2, 1, 3.',
      'ScanProfi: 2 × 10 + 2 × 6 + 2 × 8 = 20 + 12 + 16 = **48**.',
      'Lesewelt: 3 × 10 + 1 × 6 + 1 × 8 = 30 + 6 + 8 = **44**.',
      'MediScan: 1 × 10 + 3 × 6 + 3 × 8 = 10 + 18 + 24 = **52**.',
      'Gewählt wird **MediScan**, denn die gewichtete Summe ist am höchsten. Der billigste Lieferant landet hier auf dem letzten Platz.',
    ],
    probe: () => {
      const b = [212 + 9.5, 198, 225 + 4.2].map(ct);
      const m = [punkte(b, true), punkte([4, 6, 2], true), punkte([2, 1, 3])];
      const s = [0, 1, 2].map((j) => m[0][j] * 10 + m[1][j] * 6 + m[2][j] * 8);
      return { b1: b[0], b2: b[1], b3: b[2], s1: s[0], s2: s[1], s3: s[2], w: ['ScanProfi', 'Lesewelt', 'MediScan'][s.indexOf(Math.max(...s))] };
    },
  },
  {
    id: 'r4-5',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K3'],
    titel: 'Geräte für die mobile Stadtbücherei',
    text: 'Eine Stadtbücherei fährt künftig mit einem Bus in Dörfer ohne Bücherei. Zwei Mitarbeiterinnen leihen dort Bücher aus und melden neue Leser an, im Bus und draußen am Tisch. Strom gibt es nur, wenn der Motor läuft.\nEine Nutzwertanalyse ergab:\n- Tablet mit Mobilfunk: 2,9 Punkte, Akku 12 Stunden\n- Notebook: 2,7 Punkte, Akku 6 Stunden\n- Desktop-PC: 2,1 Punkte, braucht eine Steckdose\nEntscheide dich für ein Gerät und begründe deine Entscheidung **mit dem Vorhaben der Bücherei**.',
    musterText:
      'Ich wähle das Tablet mit Mobilfunk.\nEs hat in der Nutzwertanalyse mit 2,9 die meisten Punkte. Vor allem passt es zum Vorhaben: Die Mitarbeiterinnen arbeiten an wechselnden Orten und oft ohne Strom. Mit 12 Stunden Akku hält es den ganzen Tag durch, und durch den Mobilfunk können sie auch draußen am Tisch Leser anmelden.',
    pruefliste: [
      'Ich habe mich ausdrücklich für **ein** Gerät entschieden.',
      'Ich habe das Vorhaben genannt: unterwegs, wechselnde Orte oder kein Strom.',
      'Ich habe eine **Eigenschaft** des Geräts genannt, z. B. Akku oder Mobilfunk.',
      'Beides ist verbunden: Es steht da, **warum** die Eigenschaft beim Vorhaben hilft.',
      'Mein Gerät kann auch **ohne Steckdose** arbeiten.',
    ],
    hinweise: 'Auch das Notebook ist möglich, wenn du es gut begründest, z. B. mit der Tastatur für viele Anmeldungen. Der Desktop-PC passt nicht, weil er dauernd Strom braucht. Nur „Es hat die meisten Punkte“ reicht hier nicht.',
  },
  {
    id: 'r4-6',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Telefone für die Seelsorge',
    text: 'Eine Telefonseelsorge vergleicht Headsets. In der Nutzwertanalyse stehen bisher **Preis, Gewicht und Lieferzeit**. Am Ende wird ein Lieferant genommen, der **nicht** der billigste ist.\n**a)** Schlag ein weiteres sinnvolles Kriterium vor und begründe es.\n**b)** Nenne drei mögliche Gründe, warum man den teureren Lieferanten nimmt.',
    musterText:
      '**a)** Zum Beispiel: Geräuschunterdrückung. In dem Raum telefonieren mehrere Menschen gleichzeitig, und die Anrufer sollen gut verstanden werden.\nAuch gut: Tragekomfort, weil die Headsets viele Stunden getragen werden. Oder: Haltbarkeit, weil dann seltener neue gekauft werden müssen.\n**b)** Drei davon: Er liefert zuverlässiger. Er hat besseren Service. Er ist kulanter. Bei ihm gibt es weniger Reklamationen.',
    pruefliste: [
      'a) Mein Kriterium steht noch **nicht** in der Tabelle.',
      'a) Meine Begründung sagt, was das Kriterium dieser Einrichtung bringt.',
      'b) Ich habe einen ersten passenden Grund genannt.',
      'b) Ich habe einen zweiten, anderen Grund genannt.',
      'b) Ich habe einen dritten, anderen Grund genannt.',
    ],
    hinweise: 'Bei b) zählt „billiger“ natürlich nicht. Gute Gründe betreffen z. B. Lieferung, Service, Kulanz, Garantie oder Qualität.',
  },
  {
    id: 'r4-7',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Videosystem für die Bergwacht',
    text: 'Eine Bergwacht hat vier Videosysteme mit Punkten bewertet. Danach kommen nacheinander zwei Muss-Bedingungen dazu.',
    tabelle: {
      kopf: ['System', 'Summe der Punkte', 'Läuft auf eigenen Servern', 'Höchste Teilnehmerzahl'],
      zeilen: [
        ['Alpina', '342', 'nein, nur Cloud', '100'],
        ['Belvedere', '327', 'ja', '25'],
        ['Cirrus', '318', 'ja', '80'],
        ['Dolomit', '291', 'ja', '200'],
      ],
    },
    felder: [
      wahl('a', 'Wer gewinnt **ohne** Muss-Bedingung?', ['Alpina', 'Belvedere', 'Cirrus', 'Dolomit'], 'Alpina'),
      wahl('b', 'Neu: Es kommt nur eine **on-premise**-Lösung in Frage. Wer gewinnt jetzt?', ['Alpina', 'Belvedere', 'Cirrus', 'Dolomit'], 'Belvedere'),
      wahl('c', 'Warum scheidet der bisherige Sieger aus?', ['Er ist zu teuer.', 'Er läuft nur in der Cloud, also nicht auf eigenen Servern.', 'Er hat zu wenige Punkte.'], 'Er läuft nur in der Cloud, also nicht auf eigenen Servern.'),
      wahl('d', 'Zusätzlich neu: Es müssen **mindestens 60** Personen teilnehmen können. Wer gewinnt jetzt?', ['Alpina', 'Belvedere', 'Cirrus', 'Dolomit'], 'Cirrus'),
    ],
    loesung: [
      'Ohne Bedingung zählt nur die höchste Summe: **Alpina** mit 342.',
      'On-premise heißt: Die Software läuft auf eigenen Servern. Alpina gibt es nur in der Cloud und scheidet aus. Die Nächste ist **Belvedere** mit 327.',
      'Belvedere erlaubt nur 25 Teilnehmer und scheidet auch aus. Übrig sind Cirrus und Dolomit. **Cirrus** hat mehr Punkte.',
      'Dolomit erlaubt zwar die meisten Teilnehmer. Mehr als nötig bringt bei einem K.-o.-Kriterium aber nichts.',
    ],
  },
  {
    id: 'r4-8',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Speicherplatten für die Wetterstation',
    text: 'Eine Wetterstation braucht Platz für **7 TB** Messdaten. Ein Händler bietet drei Festplatten an.\nWelche hat den niedrigsten Preis je TB, und was ist für die Wetterstation am günstigsten?',
    tabelle: {
      kopf: ['Platte', 'Größe', 'Preis'],
      zeilen: [
        ['A', '4 TB', '104 €'],
        ['B', '8 TB', '184 €'],
        ['C', '16 TB', '336 €'],
      ],
      rechtsbuendig: [1, 2],
    },
    felder: [
      euro('a', 'Preis je TB bei A', 26),
      euro('b', 'Preis je TB bei B', 23),
      euro('c', 'Preis je TB bei C', 21),
      wahl('p', 'Welche Platte hat den niedrigsten Preis je TB?', ['A', 'B', 'C'], 'C'),
      wahl('w', 'Was ist für die 7 TB der Wetterstation **insgesamt am günstigsten**?', ['eine Platte A für 104 €', 'eine Platte C für 336 €', 'zwei Platten A für zusammen 208 €', 'eine Platte B für 184 €'], 'eine Platte B für 184 €'),
      wahl('q', 'Du vergleichst nur Preise und Mengen. Wie heißt so ein Angebotsvergleich?', ['qualitativ', 'quantitativ'], 'quantitativ'),
    ],
    loesung: [
      'Preis je TB: 104 ÷ 4 = **26 €**, 184 ÷ 8 = **23 €**, 336 ÷ 16 = **21 €**.',
      'Den niedrigsten Preis je TB hat **C**.',
      'Gebraucht werden aber nur 7 TB. Eine A ist mit 4 TB zu klein, zwei A kosten 208 €, eine C 336 €. Am günstigsten ist **B** für 184 €. Bezahle nur Leistung, die du auch brauchst.',
      'Ein Vergleich mit Zahlen ist **quantitativ**. Qualitativ wäre er mit Eigenschaften wie Service oder Zuverlässigkeit.',
    ],
    probe: () => ({ a: 104 / 4, b: 184 / 8, c: 336 / 16 }),
  },
];
