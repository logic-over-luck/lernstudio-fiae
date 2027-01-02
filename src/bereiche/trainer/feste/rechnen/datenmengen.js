// R5 Datenmengen und Übertragungszeit (AP1-12-3-2)
import { runde, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-3-2';
const Ki = 1024;

export default [
  {
    id: 'r5-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K8'],
    titel: 'Wärmebild einer Drohne',
    text: 'Eine Drohne vermisst ein Hausdach und speichert **12.800 Messpunkte**. Zu jedem Punkt gehören drei Koordinaten mit je **32 Bit** und eine Temperatur mit **16 Bit**.\nIn der nächsten Version soll je Punkt zusätzlich eine Uhrzeit mit **24 Bit** gespeichert werden.',
    felder: [
      zahl('p', 'Speicherbedarf für einen Punkt bisher', 14, 0, 'Byte'),
      zahl('g', 'Speicherbedarf für alle Punkte bisher', 175, 0, 'KiB'),
      zahl('z', 'Mehrbedarf durch die Uhrzeit, zwei Nachkommastellen', 21.43, 2, '%'),
    ],
    loesung: [
      'Ein Punkt: 3 × 32 Bit + 16 Bit = 112 Bit, ÷ 8 = **14 Byte**.',
      'Alle Punkte: 12.800 × 14 Byte = 179.200 Byte, ÷ 1.024 = **175 KiB**.',
      'Die Uhrzeit braucht 24 Bit ÷ 8 = 3 Byte.',
      'Mehrbedarf: 3 ÷ 14 × 100 = 21,428…, gerundet **21,43 %**. Geteilt wird durch den **alten** Wert, nicht durch 17.',
    ],
    probe: () => {
      const p = (3 * 32 + 16) / 8;
      return { p, g: (12800 * p) / Ki, z: runde((24 / 8 / p) * 100, 2) };
    },
  },
  {
    id: 'r5-2',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Alte Baupläne einscannen',
    text: 'Ein Stadtarchiv scannt alte Pläne. Jeder Plan ist **55,88 cm breit** und **43,18 cm hoch**. Gescannt wird mit **200 dpi** und **8 Bit** Farbtiefe (Graustufen). 1 Zoll sind 2,54 cm.\nWie groß ist ein Scan ohne Komprimierung? Gib das Endergebnis mit zwei Nachkommastellen an.',
    felder: [
      zahl('b', 'Pixel in der Breite', 4400, 0),
      zahl('h', 'Pixel in der Höhe', 3400, 0),
      zahl('y', 'Dateigröße in Byte', 14960000, 0, 'Byte'),
      zahl('m', 'Dateigröße in MiB', 14.27, 2, 'MiB'),
    ],
    loesung: [
      'Breite: 55,88 ÷ 2,54 = 22 Zoll, × 200 = **4.400 Pixel**.',
      'Höhe: 43,18 ÷ 2,54 = 17 Zoll, × 200 = **3.400 Pixel**.',
      '4.400 × 3.400 = 14.960.000 Pixel, × 8 Bit = 119.680.000 Bit, ÷ 8 = **14.960.000 Byte**.',
      '÷ 1.024 = 14.609,375 KiB, ÷ 1.024 = 14,2670…, gerundet **14,27 MiB**.',
    ],
    probe: () => {
      const b = runde((55.88 / 2.54) * 200);
      const h = runde((43.18 / 2.54) * 200);
      const y = (b * h * 8) / 8;
      return { b, h, y, m: runde(y / Ki / Ki, 2) };
    },
  },
  {
    id: 'r5-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Kamera über dem Förderband',
    text: 'In einer Mosterei fahren Flaschen auf einem Förderband unter einer Kamera durch. Das Band läuft mit **18 m je Minute**. Ein Foto zeigt **22,5 cm** des Bandes, und jeder Abschnitt des Bandes soll genau einmal fotografiert werden. Die Anlage läuft **16 Stunden am Tag**. Ein Foto ist **2,5 MiB** groß.\nDie Fotos werden **12 Tage** aufbewahrt. Wie viele ganze TiB Speicher müssen gekauft werden? Runde auf.',
    felder: [
      zahl('m', 'Fotos je Minute', 80, 0),
      zahl('t', 'Fotos am Tag', 76800, 0),
      zahl('g', 'Speicherbedarf am Tag in GiB, eine Nachkommastelle', 187.5, 1, 'GiB'),
      zahl('s', 'Speicher für 12 Tage, auf ganze TiB aufgerundet', 3, 0, 'TiB'),
    ],
    loesung: [
      'Gleiche Einheit: 18 m = 1.800 cm. 1.800 ÷ 22,5 = **80 Fotos** je Minute.',
      '80 × 60 × 16 = **76.800 Fotos** am Tag.',
      '76.800 × 2,5 MiB = 192.000 MiB, ÷ 1.024 = **187,5 GiB** am Tag.',
      '12 Tage: 2.250 GiB, ÷ 1.024 = 2,197 TiB. Aufgerundet **3 TiB**. Mit 2 TiB würde der Speicher nicht reichen.',
    ],
    probe: () => {
      const m = 1800 / 22.5;
      const t = m * 60 * 16;
      const g = (t * 2.5) / Ki;
      return { m, t, g, s: Math.ceil((g * 12) / Ki) };
    },
  },
  {
    id: 'r5-4',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4', 'K5', 'K6'],
    titel: 'Kameras im Storchennest',
    text: 'Ein Naturschutzverein beobachtet zwei Storchennester. Jede Kamera ist auf „**2560x1440@20fps**“ eingestellt, die Farbtiefe beträgt **24 Bit**. Der Videostrom wird **auf 15 %** komprimiert.\n**a)** Welche Datenrate in Mbit/s hat eine Kamera? Runde kaufmännisch auf ganze Mbit/s.\n**b)** Beide Kameras zeichnen **60 Stunden** lang auf. Rechne mit dem gerundeten Wert aus a) weiter. Wie viele ganze TiB sind nötig? Runde auf.',
    felder: [
      zahl('u', 'Datenrate ohne Komprimierung', 1769.472, 3, 'Mbit/s', { toleranz: 0.5 }),
      zahl('r', 'a) Datenrate mit Komprimierung, gerundet', 265, 0, 'Mbit/s'),
      zahl('s', 'Dauer der Aufnahme in Sekunden', 216000, 0, 's'),
      zahl('t', 'b) Speicherbedarf für beide Kameras, aufgerundet', 14, 0, 'TiB'),
    ],
    loesung: [
      '2.560 × 1.440 = 3.686.400 Pixel, × 24 Bit = 88.473.600 Bit je Bild, × 20 = 1.769.472.000 Bit je Sekunde.',
      'Eine Rate rechnest du mit 1.000: **1.769,472 Mbit/s**.',
      '„Auf 15 %“ heißt, 15 % bleiben übrig: × 0,15 = 265,42, gerundet **265 Mbit/s**.',
      '60 h × 3.600 = **216.000 s**.',
      '2 × 265.000.000 Bit × 216.000 = 114.480.000.000.000 Bit, ÷ 8 = 14.310.000.000.000 Byte.',
      'Speicher rechnest du mit 1.024: viermal ÷ 1.024 = 13,01 TiB. Aufgerundet **14 TiB**.',
    ],
    probe: () => {
      const u = (2560 * 1440 * 24 * 20) / 1e6;
      const r = runde(u * 0.15);
      const s = 60 * 3600;
      return { u, r, s, t: Math.ceil((2 * r * 1e6 * s) / 8 / Ki ** 4) };
    },
  },
  {
    id: 'r5-5',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K5', 'K6'],
    titel: 'Messberichte aus dem Klärwerk',
    text: 'Ein Klärwerk erzeugt rund um die Uhr **36 Messberichte je Stunde**. Jeder ist **85 kB** groß.\n**a)** Wie viel Speicher braucht das Klärwerk am Tag in KiB? Runde nur das Ergebnis, kaufmännisch auf ganze KiB.\n**b)** Fürs Archiv lassen sich die Berichte **um 45 %** verkleinern. Wie viel GiB kommen in einem Jahr mit 365 Tagen zusammen? Rechne mit dem gerundeten Wert aus a) weiter und runde kaufmännisch auf zwei Nachkommastellen.',
    felder: [
      zahl('n', 'Berichte am Tag', 864, 0),
      zahl('k', 'a) Speicherbedarf am Tag', 71719, 0, 'KiB', { toleranz: 2 }),
      wahl('f', 'Womit nimmst du bei „um 45 %“ mal?', ['0,45', '0,55', '1,45', '4,5'], '0,55'),
      zahl('g', 'b) Speicherbedarf im Jahr', 13.73, 2, 'GiB', { toleranz: 0.0011 }),
    ],
    loesung: [
      '24 × 36 = **864 Berichte** am Tag.',
      '864 × 85 kB = 73.440 kB. Das kB hat kein i, also × 1.000 = 73.440.000 Byte, dann ÷ 1.024 = 71.718,75, gerundet **71.719 KiB**.',
      '„Um 45 %“ heißt, 45 % fallen weg. Es bleiben 55 %, also **× 0,55**.',
      '71.719 KiB × 365 = 26.177.435 KiB, × 0,55 = 14.397.589,25 KiB.',
      'KiB zu GiB sind zwei Schritte: ÷ 1.024 ÷ 1.024 = 13,7306, gerundet **13,73 GiB**.',
    ],
    probe: () => {
      const n = 24 * 36;
      const k = runde((n * 85 * 1000) / Ki);
      return { n, k, g: runde((k * 365 * 0.55) / Ki / Ki, 2) };
    },
  },
  {
    id: 'r5-6',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Hochzeitsvideo in die Cloud',
    text: 'Eine Fotografin will ein Hochzeitsvideo mit **2,5 GiB** in ihrem Cloudspeicher sichern. Ein Speedtest zeigt:\n- Download: 212.40 Mbps\n- Upload: 37.60 Mbps\nWie lange dauert die Übertragung? Runde auf volle Sekunden **auf** und gib das Ergebnis in Minuten und Sekunden an.',
    felder: [
      zahl('b', 'Datenmenge in Bit', 21474836480, 0, 'Bit'),
      zahl('s', 'Dauer in Sekunden, aufgerundet', 572, 0, 's'),
      zahl('m', 'Ganze Minuten', 9, 0, 'min'),
      zahl('r', 'Restliche Sekunden', 32, 0, 's'),
    ],
    loesung: [
      'In die Cloud sichern ist ein **Upload**, also 37,60 Mbit/s = 37.600.000 Bit je Sekunde.',
      '2,5 × 1.024 × 1.024 × 1.024 = 2.684.354.560 Byte, × 8 = **21.474.836.480 Bit**.',
      '21.474.836.480 ÷ 37.600.000 = 571,14 s, aufgerundet **572 s**.',
      '572 ÷ 60 = 9 Rest 32, also **9 Minuten und 32 Sekunden**.',
    ],
    probe: () => {
      const b = 2.5 * Ki ** 3 * 8;
      const s = Math.ceil(b / 37.6e6);
      return { b, s, m: Math.floor(s / 60), r: s % 60 };
    },
  },
  {
    id: 'r5-7',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K7'],
    titel: 'Update für die Kassen der Filiale',
    text: 'Eine Filiale lädt jeden Abend ein Update mit **850 MiB** aus der Zentrale **herunter**. Die Leitung hat 48 Mbit/s Download und 12 Mbit/s Upload. Runde Zeiten immer auf volle Sekunden auf.',
    felder: [
      wahl('w', 'Mit welcher Rate rechnest du?', ['12 Mbit/s', '48 Mbit/s', '60 Mbit/s, beides zusammen', '30 Mbit/s, der Durchschnitt'], '48 Mbit/s'),
      zahl('s', 'Dauer in Sekunden', 149, 0, 's'),
      wahl('m', 'Das sind …', ['1 min 49 s', '2 min 29 s', '2 min 48 s', '14 min 9 s'], '2 min 29 s'),
      zahl('u', 'So viele Sekunden würde es dauern, dieselbe Datei hochzuladen (rechne neu aus der Datenmenge)', 595, 0, 's'),
    ],
    loesung: [
      'Die Filiale holt Daten zu sich. Das ist ein **Download**, also 48 Mbit/s.',
      '850 × 1.024 × 1.024 × 8 = 7.130.316.800 Bit. ÷ 48.000.000 = 148,55 s, aufgerundet **149 s**.',
      '149 = 2 × 60 + 29, also **2 min 29 s**.',
      'Beim Hochladen: 7.130.316.800 ÷ 12.000.000 = 594,19 s, aufgerundet **595 s**. Ein Viertel der Rate braucht viermal so lange. Rechnest du mit den schon gerundeten 149 s, kommen 596 s heraus. Das ist eine Sekunde zu viel, deshalb rechnest du neu aus der Datenmenge.',
    ],
    probe: () => {
      const b = 850 * Ki * Ki * 8;
      const s = Math.ceil(b / 48e6);
      return { s, m: `${Math.floor(s / 60)} min ${s % 60} s`, u: Math.ceil(b / 12e6) };
    },
  },
  {
    id: 'r5-8',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K8'],
    titel: 'Fahrkarten mit mehr Angaben',
    text: 'Ein Verkehrsbetrieb speichert zu jeder verkauften Fahrkarte bisher **48 Byte**. Künftig kommen dazu: zwei Werte mit je **32 Bit** und ein Wert mit **16 Bit**.\nIm Monat werden **250.000 Fahrkarten** verkauft.',
    felder: [
      zahl('z', 'Zusätzlicher Speicher je Fahrkarte', 10, 0, 'Byte'),
      zahl('p', 'Mehrbedarf in Prozent, zwei Nachkommastellen', 20.83, 2, '%'),
      zahl('m', 'Gesamter Speicherbedarf im Monat mit den neuen Angaben, zwei Nachkommastellen', 13.83, 2, 'MiB', { toleranz: 0.011 }),
    ],
    loesung: [
      '2 × 32 Bit + 16 Bit = 80 Bit, ÷ 8 = **10 Byte**.',
      '10 ÷ 48 × 100 = 20,833…, gerundet **20,83 %**. Der Maßstab ist der alte Wert.',
      'Neu je Fahrkarte: 48 + 10 = 58 Byte. 250.000 × 58 = 14.500.000 Byte.',
      '÷ 1.024 ÷ 1.024 = 13,828…, gerundet **13,83 MiB**.',
    ],
    probe: () => {
      const z = (2 * 32 + 16) / 8;
      return { z, p: runde((z / 48) * 100, 2), m: runde((250000 * (48 + z)) / Ki / Ki, 2) };
    },
  },
  {
    id: 'r5-9',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K6', 'K7'],
    titel: 'Welcher Rechenschritt passt?',
    text: 'Du rechnest für verschiedene Kunden mit Datenmengen. Wähle je Zeile den richtigen Schritt.',
    felder: [
      wahl('a', '180 kB in Byte', ['× 1.000', '× 1.024', '÷ 1.000', '÷ 1.024'], '× 1.000'),
      wahl('b', '9.000 KiB in MiB', ['× 1.024', '÷ 1.000', '÷ 1.024', '÷ 8'], '÷ 1.024'),
      wahl('c', '16 Mbit/s in Bit je Sekunde', ['× 1.024 × 1.024', '× 1.000 × 1.000', '× 8', '× 1.000 × 1.000 × 8'], '× 1.000 × 1.000'),
      wahl('d', 'Ein Video wird **auf 25 %** komprimiert.', ['× 0,75', '× 1,25', '÷ 0,25', '× 0,25'], '× 0,25'),
      wahl('e', 'Ein Archiv wird **um 25 %** kleiner.', ['× 0,75', '× 0,25', '÷ 0,75', '− 25'], '× 0,75'),
      wahl('f', 'Eine Kanzlei schickt jede Nacht ihre Datensicherung zu einem Rechenzentrum. Welche Rate zählt?', ['Download', 'Upload', 'die höhere von beiden'], 'Upload'),
    ],
    loesung: [
      'a) kB ohne i: **× 1.000**.',
      'b) KiB und MiB mit i: eine Stufe nach oben heißt **÷ 1.024**.',
      'c) Raten immer mit 1.000: **× 1.000 × 1.000**. Es bleibt bei Bit, also kein × 8.',
      'd) „Auf“ sagt, was übrig bleibt: **× 0,25**.',
      'e) „Um“ sagt, was wegfällt. Es bleiben 75 %: **× 0,75**.',
      'f) Die Kanzlei sendet Daten weg, das ist ein **Upload**.',
    ],
  },
  {
    id: 'r5-10',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K4', 'K5'],
    titel: 'Luftbilder vom Weinberg',
    text: 'Eine Winzerin fotografiert ihren Weinberg mit einer Drohne. Jedes Foto hat **4.000 × 2.250 Pixel** und **24 Bit** Farbtiefe. Die Kamera komprimiert jedes Foto **auf 12 %**. Bei einem Flug entstehen **320 Fotos**.',
    felder: [
      zahl('r', 'Ein Foto ohne Komprimierung', 27000000, 0, 'Byte'),
      zahl('k', 'Ein Foto mit Komprimierung', 3240000, 0, 'Byte'),
      zahl('g', 'Alle Fotos eines Flugs, zwei Nachkommastellen', 988.77, 2, 'MiB', { toleranz: 0.04 }),
    ],
    loesung: [
      '4.000 × 2.250 = 9.000.000 Pixel. 24 Bit sind 3 Byte, also **27.000.000 Byte**.',
      '„Auf 12 %“ heißt × 0,12: **3.240.000 Byte**.',
      '320 × 3.240.000 = 1.036.800.000 Byte.',
      '÷ 1.024 ÷ 1.024 = 988,769…, gerundet **988,77 MiB**. Das ist etwas weniger als 1 GiB.',
    ],
    probe: () => {
      const r = (4000 * 2250 * 24) / 8;
      const k = r * 0.12;
      return { r, k, g: runde((320 * k) / Ki / Ki, 2) };
    },
  },
  {
    id: 'r5-11',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Klingelanlage mit Bild',
    text: 'Eine Klingelanlage überträgt ein kleines Bild der Haustür: **640 × 480 Pixel**, **16 Bit** Farbtiefe, **15 Bilder je Sekunde**. Vor dem Senden wird die Datenmenge **um 90 %** verringert.\nGib die Raten in Mbit/s mit zwei Nachkommastellen an.',
    felder: [
      zahl('b', 'Datenmenge eines Bildes in Bit', 4915200, 0, 'Bit'),
      zahl('u', 'Datenrate ohne Komprimierung', 73.73, 2, 'Mbit/s'),
      zahl('k', 'Datenrate mit Komprimierung', 7.37, 2, 'Mbit/s'),
    ],
    loesung: [
      '640 × 480 = 307.200 Pixel, × 16 Bit = **4.915.200 Bit** je Bild.',
      '× 15 = 73.728.000 Bit je Sekunde, ÷ 1.000.000 = 73,728, gerundet **73,73 Mbit/s**.',
      '„Um 90 %“ verringert heißt, 10 % bleiben: 73,728 × 0,1 = 7,3728, gerundet **7,37 Mbit/s**.',
    ],
    probe: () => {
      const b = 640 * 480 * 16;
      const u = (b * 15) / 1e6;
      return { b, u: runde(u, 2), k: runde(u * 0.1, 2) };
    },
  },
  {
    id: 'r5-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K9'],
    titel: 'Mitschnitt einer Besprechung',
    text: 'Ein Ingenieurbüro schneidet seine Besprechungen mit. Aufgenommen wird **in Mono** mit einer Abtastrate von 22,05 kHz und 16 Bit je Messwert, ohne Komprimierung. Eine Besprechung dauert 45 Minuten.',
    felder: [
      zahl('s', 'Dauer in Sekunden', 2700),
      zahl('b', 'Datenmenge in Bit', 952560000),
      zahl('y', 'Datenmenge in Byte', 119070000),
      zahl('m', 'Datenmenge in MiB', 113.55, 2, 'MiB'),
      wahl('w', 'Künftig wird in Stereo aufgenommen, alles andere bleibt gleich. Wie ändert sich die Datenmenge?', ['Sie bleibt gleich.', 'Sie verdoppelt sich.', 'Sie vervierfacht sich.', 'Sie halbiert sich.'], 'Sie verdoppelt sich.'),
    ],
    loesung: [
      'Dauer: 45 × 60 = **2.700 s**. Abtastrate: 22,05 kHz = 22.050 Messwerte je Sekunde.',
      'Bit: 22.050 × 16 × 1 × 2.700 = **952.560.000 Bit**. Mono ist ein Kanal.',
      'Byte: 952.560.000 ÷ 8 = **119.070.000 Byte**.',
      'MiB: 119.070.000 ÷ 1.024 ÷ 1.024 = **113,55 MiB**.',
      'Stereo hat zwei Kanäle statt einem. Die Datenmenge **verdoppelt sich**.',
    ],
    probe: () => {
      const s = 45 * 60;
      const b = 22050 * 16 * 1 * s;
      return { s, b, y: b / 8, m: runde(b / 8 / Ki / Ki, 2) };
    },
  },
];
