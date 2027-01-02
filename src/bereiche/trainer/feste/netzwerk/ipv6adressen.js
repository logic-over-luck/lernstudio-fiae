// Feste Aufgaben zu N4 IPv6 (AP1-14-2-2). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).

import { wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-14-2-2';
const RAUM = ['AP1'];

// Alle Blöcke mit vier Ziffern
const voll = (a) => {
  const [l, r] = a.split('::').map((t) => (t ? t.split(':') : []));
  const bloecke = r ? [...l, ...Array(8 - l.length - r.length).fill('0'), ...r] : l;
  return bloecke.map((b) => b.padStart(4, '0')).join(':');
};
// So weit wie möglich gekürzt: führende Nullen weg, die längste Folge von Nullblöcken (bei gleicher Länge die erste) wird ::
const kurz = (a) => {
  const b = voll(a)
    .split(':')
    .map((x) => x.replace(/^0+(?=.)/, ''));
  let [start, laenge] = [0, 0];
  for (let i = 0; i < 8; i++) {
    let j = i;
    while (b[j] === '0') j++;
    if (j - i > laenge) [start, laenge] = [i, j - i];
    i = Math.max(i, j - 1);
  }
  return laenge < 2 ? b.join(':') : `${b.slice(0, start).join(':')}::${b.slice(start + laenge).join(':')}`;
};
// Jede Schreibweise eines Adressteils: führende Nullen in jedem Block mit oder ohne
const schreibweisen = (teil) => teil.split(':').reduce((l, b) => l.flatMap((v) => [...new Set([b, b.replace(/^0+(?=.)/, '')])].map((x) => (v ? `${v}:${x}` : x))), ['']);

const text = (id, label, erwartet, erlaubt = [erwartet]) => ({ id, label, typ: 'text', erwartet, erlaubt });

// Zweierpotenz als Antwort: „2^16“, „2 hoch 16“, „65.536“ oder „2^16 = 65.536“
const potenz = (n) => {
  const hoch = [...String(n)].map((z) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[z]).join('');
  const zahlen = [String(2 ** n), (2 ** n).toLocaleString('de-DE'), (2 ** n).toLocaleString('de-DE').replace('.', ' ')];
  const formen = [`2^${n}`, `2 ^ ${n}`, `2${hoch}`, `2 hoch ${n}`, `2**${n}`];
  return [...formen, ...zahlen, ...formen.flatMap((f) => zahlen.flatMap((z) => [`${f} = ${z}`, `${f}=${z}`]))];
};

// Netzplan: Router und Geräte am Switch
const geraet = (id, x, y, t, w = 210, h = 74) => ({ id, typ: 'aufgabe', x, y, w, h, text: t });
const kabel = (von, nach) => ({ von, nach, typ: 'linie' });

const OPT_ZETTEL = ['gültig', '„::“ steht zweimal da', 'enthält eine Ziffer, die es nicht gibt', 'zu viele Blöcke', 'ein Block hat zu viele Ziffern'];
const OPT_FEHLER = [
  'Die Adresse liegt in einem anderen Netz.',
  'Die Adresse ist schon vergeben.',
  'Als Gateway steht die eigene Adresse da.',
  'Das Gateway fehlt.',
];
const OPT_BEGRIFF = ['Dual Stack', 'Tunnel', 'SLAAC', 'Loopback'];

export default [
  {
    id: 'n4-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Adresse eines Schweißroboters auswerten',
    text: 'Am Steuerrechner eines Schweißroboters steht in der Netzwerkkonfiguration:\n`Verbindungslokale IPv6-Adresse . : fe80::3c7:9aff:fe10:b42%7`\nGib die Werte zu dieser Adresse an. Das `%7` gehört nicht zur Adresse.',
    felder: [
      zahl('l', 'Länge einer IPv6-Adresse', 128, 0, 'Bit'),
      text('u', 'Ungekürzte Darstellung der Adresse', 'fe80:0000:0000:0000:03c7:9aff:fe10:0b42'),
      zahl('p', 'Präfixlänge', 64, 0, 'Bit'),
      text('i', 'Interface-Identifier', '03c7:9aff:fe10:0b42', schreibweisen('03c7:9aff:fe10:0b42')),
      zahl('b', 'So viele Bit stehen in einem Block', 16, 0, 'Bit'),
    ],
    loesung: [
      'Eine IPv6-Adresse hat immer **128 Bit**.',
      'Sichtbar sind fünf Blöcke: fe80, 3c7, 9aff, fe10, b42. Für `::` fehlen 8 − 5 = 3 Blöcke mit `0000`.',
      'Jeden Block vorn auf vier Ziffern auffüllen: **fe80:0000:0000:0000:03c7:9aff:fe10:0b42**.',
      'Bei fe80-Adressen ist die Präfixlänge **64**, auch wenn sie nicht dabeisteht.',
      'Die letzten 64 Bit sind vier Blöcke: **3c7:9aff:fe10:b42** ist der Interface-Identifier, mit oder ohne führende Nullen.',
      'Ein Block hat vier Ziffern zu je 4 Bit, das sind **16 Bit**.',
    ],
    probe: () => {
      const u = voll('fe80::3c7:9aff:fe10:b42');
      const bloecke = u.split(':');
      return { l: bloecke.length * 4 * 4, u, p: (bloecke.length * 4 * 4) / 2, i: bloecke.slice(4).join(':'), b: bloecke[0].length * 4 };
    },
  },
  {
    id: 'n4-2',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Das Netz einer Kläranlage zerlegen',
    text: 'Eine Kläranlage benutzt das Netz `2001:db8:c5:7a::/64`. Die Schreibweise ist gekürzt. Die ersten 48 Bit sind das Standortpräfix, danach kommt eine Teilnetz-ID mit 16 Bit.',
    felder: [
      text('s', 'Standortpräfix, **ungekürzt**', '2001:0db8:00c5'),
      text('t', 'Teilnetz-ID, **ungekürzt**', '007a'),
      zahl('i', 'So viele Bit bleiben für den Interface-Identifier', 64, 0, 'Bit'),
      text('z', 'So viele Teilnetze kann die Kläranlage bilden (Zahl oder Potenz, z. B. 2^5)', '2^16', potenz(16)),
      text('y', 'Ein Nachbarbetrieb hat nur 12 Bit für die Teilnetz-ID. Wie viele Teilnetze sind es dort?', '2^12', potenz(12)),
    ],
    loesung: [
      '48 Bit sind drei Blöcke zu je 16 Bit: 2001, db8 und c5. Mit vier Ziffern je Block: **2001:0db8:00c5**.',
      'Die Teilnetz-ID ist der vierte Block: 7a, ungekürzt **007a**.',
      '128 − 48 − 16 = **64 Bit** bleiben für den Interface-Identifier.',
      'Mit 16 Bit gibt es **2¹⁶** = 65.536 verschiedene Teilnetz-IDs, also so viele Teilnetze.',
      'Mit 12 Bit sind es **2¹²** = 4.096.',
    ],
    probe: () => {
      const b = voll('2001:db8:c5:7a::').split(':');
      return { s: b.slice(0, 48 / 16).join(':'), t: b[3], i: 128 - 48 - 16, z: 2 ** 16, y: 2 ** 12 };
    },
  },
  {
    id: 'n4-3',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K5'],
    titel: 'Netzplan für ein Aquarium',
    text: 'In einem Aquarium werden die Geräte zur Pflege der Becken über IPv6 vernetzt. Einige Adressen sind schon eingetragen.\na) Vergeben Sie die fehlenden Adressen und tragen Sie bei allen Geräten außer dem Router das Gateway ein. Mischen Sie die Adressen der Endgeräte nicht mit denen der Netzwerkgeräte. Alle Geräte sollen auch aus einem anderen Teilnetz gewartet werden können.\nb) Erläutern Sie, warum auch der Switch ein Gateway braucht.\nc) Geben Sie die Teilnetz-ID dieses Netzes ungekürzt an. Das Standortpräfix hat 48 Bit.',
    vorlage: {
      breite: 740,
      hoehe: 270,
      knoten: [
        geraet('router', 20, 20, 'Router\n2001:db8:3a:c::1/64'),
        geraet('switch', 280, 20, 'Switch\nAdresse: 2001:db8:3a:c::2/64\nGateway: ________________', 260),
        geraet('futter', 10, 170, 'Futterautomat\nAdresse: ________________\nGateway: ________________', 230, 80),
        geraet('pumpe', 255, 170, 'Wasserpumpe\nAdresse: ________________\nGateway: ________________', 230, 80),
        geraet('pc', 500, 170, 'PC Tierpflege\nAdr.: 2001:db8:3a:c::30/64\nGateway: ________________', 230, 80),
      ],
      kanten: [kabel('router', 'switch'), kabel('switch', 'futter'), kabel('switch', 'pumpe'), kabel('switch', 'pc')],
    },
    musterTabelle: {
      kopf: ['Gerät', 'Adresse', 'Gateway'],
      zeilen: [
        ['Router', '2001:db8:3a:c::1/64', '–'],
        ['Switch', '2001:db8:3a:c::2/64', '2001:db8:3a:c::1/64'],
        ['Futterautomat', 'z. B. 2001:db8:3a:c::28/64', '2001:db8:3a:c::1/64'],
        ['Wasserpumpe', 'z. B. 2001:db8:3a:c::29/64', '2001:db8:3a:c::1/64'],
        ['PC Tierpflege', '2001:db8:3a:c::30/64', '2001:db8:3a:c::1/64'],
      ],
    },
    musterText:
      'b) Der Switch soll aus einem anderen Teilnetz gewartet werden. Pakete in ein anderes Netz schickt er an das Gateway. Ohne diesen Eintrag könnte er nur mit Geräten im eigenen Netz sprechen.\nc) 000c',
    pruefliste: [
      'a) Futterautomat **und** Wasserpumpe haben eine Adresse, die mit **2001:db8:3a:c:** beginnt',
      'a) Die beiden neuen Adressen sind **verschieden** und nicht ::1, ::2 oder ::30',
      'a) Die Adressen der Endgeräte sind **nicht mit denen der Netzwerkgeräte vermischt**, z. B. ::28 und ::29 (auch ::3 und ::4 zählen, lassen aber keinen Platz für weitere Netzwerkgeräte)',
      'a) Hinter beiden Adressen steht **/64**',
      'a) Gateway ist bei **allen vier** Geräten die Adresse des Routers, **2001:db8:3a:c::1**',
      'b) Ohne Gateway kann der Switch **nicht mit einem anderen Netz** sprechen, also auch nicht von dort gewartet werden',
      'c) Teilnetz-ID: **000c**',
    ],
    hinweise: 'Andere Adressen sind genauso richtig, solange die ersten vier Blöcke stimmen. Beim Gateway darf /64 dabeistehen oder fehlen. Als Adresse von Futterautomat und Wasserpumpe passt fe80 nicht: Sie gilt nur im eigenen Netz, die Geräte wären dann nicht aus einem anderen Teilnetz erreichbar.',
  },
  {
    id: 'n4-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K6'],
    titel: 'Adressen, die niemand eingetragen hat',
    text: 'Auf dem Rechner einer Sternwarte haben Sie noch keine IPv6-Adresse eingetragen. Einen DHCP-Server gibt es im Netz nicht. Der Befehl `ip addr` zeigt trotzdem die Adressen aus der Tabelle.\na) Geben Sie zur Adresse der Netzwerkkarte die Adressart an und beschreiben Sie, woher die Adresse kommt.\nb) Geben Sie zu dieser Adresse den Interface-Identifier an.\nc) Eine Kollegin sitzt in einem anderen Netz und will den Rechner über diese Adresse erreichen. Erläutern Sie, warum das nicht geht.\nd) Nennen Sie die Adressart von ::1, erklären Sie, wen man damit erreicht, und geben Sie den Befehl an, mit dem Sie sie testen.',
    tabelle: {
      kopf: ['Schnittstelle', 'Adresse'],
      zeilen: [
        ['Netzwerkkarte', 'fe80::72b5:e8ff:fe4d:19a3/64'],
        ['lo', '::1/128'],
      ],
    },
    musterText:
      'a) Es ist eine Link-Local-Adresse (verbindungslokale Adresse). Der Rechner hat sie sich automatisch selbst zugewiesen, ohne Router und ohne DHCP-Server.\nb) 72b5:e8ff:fe4d:19a3\nc) Eine Link-Local-Adresse gilt nur im eigenen Netz. Router leiten sie nicht weiter.\nd) ::1 ist die Loopback-Adresse, damit spricht der Rechner sich selbst an. Befehl: ping ::1',
    pruefliste: [
      'a) Adressart: **Link-Local** (auch: link-lokal, verbindungslokal)',
      'a) Herkunft: vom Rechner **automatisch selbst** vergeben',
      'b) **72b5:e8ff:fe4d:19a3**',
      'c) Sie gilt nur im **eigenen Netz**, oder: Router leiten sie **nicht weiter**',
      'd) ::1 ist die **Loopback-Adresse**, also der **eigene Rechner**',
      'd) Befehl: **ping ::1**',
    ],
    hinweise: '„Der Router hat sie vergeben“ ist falsch. Auch ganz ohne Router wäre die Adresse da. Unter Linux geht auch `ping -6 ::1` oder `ping6 ::1`. `lo` ist die Loopback-Schnittstelle, /128 heißt, dass nur diese eine Adresse gemeint ist. Im Befehl lässt du es weg.',
  },
  {
    id: 'n4-5',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K7'],
    titel: 'IPv6 für 9.000 Leihräder',
    text: 'Ein Fahrradverleih will 9.000 Leihräder mit eigenen Netzwerkmodulen ausstatten und dafür IPv6 statt IPv4 benutzen.\na) Nennen Sie zwei Vorteile von IPv6 gegenüber IPv4, die für diesen Einsatz wichtig sind.\nb) Beschreiben Sie zwei Unterschiede zwischen IPv4 und IPv6. Gehen Sie bei jedem auf beide Protokolle ein.\nc) Eine Mitarbeiterin fürchtet, sie müsse 9.000 Adressen von Hand eintragen. Erläutern Sie, wie ein Modul mit SLAAC zu seiner Adresse kommt.',
    musterText:
      'a) Es gibt fast unbegrenzt viele Adressen. Jedes Leihrad kann eine eigene, weltweit erreichbare Adresse bekommen.\nb) Länge: IPv4-Adressen haben 32 Bit, IPv6-Adressen haben 128 Bit.\nSchreibweise: IPv4-Adressen schreibt man dezimal mit Punkten, z. B. 192.0.2.7. IPv6-Adressen schreibt man hexadezimal mit Doppelpunkten, z. B. 2001:db8::7.\nc) Der Router teilt das Präfix des Netzes mit. Das Modul bildet daraus selbst seine vollständige Adresse. Niemand muss etwas eintragen.',
    pruefliste: [
      'a) Ein passender Vorteil, z. B. fast unbegrenzt viele Adressen, weltweite Erreichbarkeit, schlankerer Header, IPsec besser integriert, automatische Vergabe',
      'a) Ein **zweiter, anderer** passender Vorteil',
      'b) Erster Unterschied, mit einer richtigen Aussage zu **beiden** Protokollen',
      'b) Zweiter, anderer Unterschied, wieder mit **beiden** Protokollen',
      'c) Der **Router** teilt das **Präfix** mit',
      'c) Das Modul **bildet** seine Adresse daraus **selbst**',
    ],
    hinweise: 'Als Unterschied zählen auch die Zahl der Adressen, die Art der Vergabe und der Aufbau des Headers. „IPv6 ist neuer“ oder „IPv6 ist schneller“ ohne Grund zählt nicht.',
  },
  {
    id: 'n4-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K8'],
    titel: 'Zwei Zoos wachsen zusammen',
    text: 'Zwei Zoos legen ihre IT zusammen. In beiden Häusern laufen alte Geräte, die nur IPv4 können, und neue Server, die nur IPv6 benutzen. Die Büro-PCs können beides. Die Leitung zwischen den Zoos kann nur **IPv4** übertragen.\na) Erläutern Sie, wie die Büro-PCs mit den alten Geräten **und** mit den neuen Servern sprechen können. Nennen Sie den Fachbegriff.\nb) Erläutern Sie, wie IPv6-Pakete von einem Zoo zum anderen kommen. Nennen Sie den Fachbegriff.\nc) Ein Kollege meint zu b): „Dann werden die IPv6-Pakete also in IPv4 übersetzt.“ Stellen Sie das richtig.',
    musterText:
      'a) Dual Stack: Jeder Büro-PC bekommt eine IPv4- und eine IPv6-Adresse und beherrscht beide Protokolle. Mit den alten Geräten spricht er über IPv4, mit den neuen Servern über IPv6.\nb) Tunnel (Tunneling): Die IPv6-Pakete werden in IPv4-Pakete verpackt. So kommen sie über die Leitung. Im anderen Zoo werden sie wieder ausgepackt.\nc) Es wird nichts übersetzt. Das IPv6-Paket bleibt unverändert und steckt nur als Inhalt in einem IPv4-Paket.',
    pruefliste: [
      'a) Fachbegriff: **Dual Stack**',
      'a) Jeder PC hat **eine IPv4- und eine IPv6-Adresse**',
      'a) Je nach Ziel wird das **passende Protokoll** benutzt',
      'b) Fachbegriff: **Tunnel** oder Tunneling',
      'b) IPv6-Pakete werden **in IPv4-Pakete verpackt**',
      'b) Am anderen Ende werden sie wieder **ausgepackt**',
      'c) Das Paket wird **nicht umgewandelt**, sondern nur verpackt',
    ],
    hinweise: 'Ein Beispiel für einen Tunnel ist 6to4, das musst du aber nicht nennen. Ein VPN-Tunnel ist etwas Ähnliches, dort geht es aber um die Verschlüsselung.',
  },
  {
    id: 'n4-7',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Adressen für das Lagerverzeichnis',
    text: 'In einem Lagerverzeichnis stehen IPv6-Adressen mal gekürzt und mal ausgeschrieben. Bring sie in die verlangte Form. „Kürzen“ heißt: so weit wie möglich.',
    felder: [
      zahl('n', 'Für wie viele Nullblöcke steht das `::` in `2001:db8:9::e1:40`?', 3),
      text('a', 'Schreib aus: `2001:db8:9::e1:40`', '2001:0db8:0009:0000:0000:0000:00e1:0040'),
      text('b', 'Schreib aus: `fe80::d:b0ff:fe02:71`', 'fe80:0000:0000:0000:000d:b0ff:fe02:0071'),
      text('c', 'Kürze: `2001:0db8:00f0:0b00:0000:0000:0000:0001`', '2001:db8:f0:b00::1'),
      text('d', 'Kürze: `2001:0db8:0000:0020:0000:0000:0000:0a00`', '2001:db8:0:20::a00'),
      zahl('h', 'Wie viele Hexadezimalziffern hat eine ganz ausgeschriebene IPv6-Adresse?', 32),
    ],
    loesung: [
      'Sichtbar sind 2001, db8, 9, e1 und 40, also fünf Blöcke. Es fehlen 8 − 5 = **3** Nullblöcke.',
      'Jeden Block vorn auffüllen: **2001:0db8:0009:0000:0000:0000:00e1:0040**.',
      'Auch hier sind fünf Blöcke sichtbar: **fe80:0000:0000:0000:000d:b0ff:fe02:0071**.',
      'Führende Nullen weg, die drei Nullblöcke werden zu `::`. Die Nullen hinten in `0b00` bleiben: **2001:db8:f0:b00::1**.',
      'Es gibt einen einzelnen Nullblock und eine Folge von drei. Nur die längere Folge wird zu `::`, der einzelne bleibt 0: **2001:db8:0:20::a00**.',
      'Acht Blöcke zu je vier Ziffern: 8 × 4 = **32** Ziffern.',
    ],
    probe: () => ({
      n: 8 - '2001:db8:9::e1:40'.split(':').filter(Boolean).length,
      a: voll('2001:db8:9::e1:40'),
      b: voll('fe80::d:b0ff:fe02:71'),
      c: kurz('2001:0db8:00f0:0b00:0000:0000:0000:0001'),
      d: kurz('2001:0db8:0000:0020:0000:0000:0000:0a00'),
      h: voll('::').replace(/:/g, '').length,
    }),
  },
  {
    id: 'n4-8',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Handschriftliche Adressliste',
    text: 'Eine Technikerin hat IPv6-Adressen von Hand notiert und sich dabei zum Teil verschrieben. Entscheide bei jeder Adresse, ob sie so gültig ist oder was daran nicht stimmt.',
    felder: [
      wahl('a', '`2001:db8::5::1`', OPT_ZETTEL, OPT_ZETTEL[1]),
      wahl('b', '`2001:db8:0:c::99`', OPT_ZETTEL, OPT_ZETTEL[0]),
      wahl('c', '`2001:db8:1:2:3:4:5:6:7`', OPT_ZETTEL, OPT_ZETTEL[3]),
      wahl('d', '`2001:db8:g1::4`', OPT_ZETTEL, OPT_ZETTEL[2]),
      wahl('e', '`FE80::A1:2`', OPT_ZETTEL, OPT_ZETTEL[0]),
      wahl('f', '`2001:db8:12ab4::1`', OPT_ZETTEL, OPT_ZETTEL[4]),
      wahl('g', 'Welche Adresse ist dieselbe wie `2001:db8:0:c::99`?', ['2001:db8:c::99', '2001:db8:0:c000::99', '2001:0db8:0000:000c:0000:0000:0000:0099', '2001:0db8:0000:000c:0000:0000:0000:9900'], '2001:0db8:0000:000c:0000:0000:0000:0099'),
    ],
    loesung: [
      '`2001:db8::5::1`: `::` darf nur **einmal** vorkommen, sonst ist unklar, wo wie viele Nullblöcke fehlen.',
      '`2001:db8:0:c::99` und `FE80::A1:2` sind **gültig**. Große und kleine Buchstaben bedeuten dasselbe.',
      '`2001:db8:1:2:3:4:5:6:7` hat **neun** Blöcke, erlaubt sind acht.',
      '`g1`: Ein **g** gibt es im Hexadezimalsystem nicht, die letzte Ziffer ist f.',
      '`12ab4` hat **fünf** Ziffern, ein Block hat höchstens vier.',
      'Führende Nullen kommen beim Ausschreiben **vorn** in den Block. In `2001:db8:c::99` fehlt der Nullblock vor dem c, das ist eine andere Adresse.',
    ],
    probe: () => {
      const urteil = (a) => {
        const b = a.toLowerCase().split(':').filter(Boolean);
        if (a.split('::').length > 2) return OPT_ZETTEL[1];
        if (b.some((x) => /[^0-9a-f]/.test(x))) return OPT_ZETTEL[2];
        if (b.some((x) => x.length > 4)) return OPT_ZETTEL[4];
        return b.length > 8 ? OPT_ZETTEL[3] : OPT_ZETTEL[0];
      };
      const [a, b, c, d, e, f] = ['2001:db8::5::1', '2001:db8:0:c::99', '2001:db8:1:2:3:4:5:6:7', '2001:db8:g1::4', 'FE80::A1:2', '2001:db8:12ab4::1'].map(urteil);
      return { a, b, c, d, e, f, g: voll('2001:db8:0:c::99') };
    },
  },
  {
    id: 'n4-9',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K5'],
    titel: 'Fehler in der Geräteliste einer Molkerei',
    text: 'Ein Praktikant hat die Geräte einer Molkerei eingetragen. **Router und Switch stimmen**, in jeder anderen Zeile steckt genau ein Fehler. Alle Geräte sollen im Netz des Routers liegen und auch von außen erreichbar sein.',
    tabelle: {
      kopf: ['Gerät', 'Adresse', 'Gateway'],
      zeilen: [
        ['Router', '2001:db8:77:5::1/64', '–'],
        ['Switch', '2001:db8:77:5::2/64', '2001:db8:77:5::1'],
        ['Kasse', '2001:db8:77:6::20/64', '2001:db8:77:5::1'],
        ['Anzeige', '2001:db8:77:5::2/64', '2001:db8:77:5::1'],
        ['Drucker', '2001:db8:77:5::21/64', '2001:db8:77:5::21'],
        ['Rührwerk', '2001:db8:77:5::22/64', '(leer)'],
      ],
    },
    felder: [
      wahl('a', 'Kasse', OPT_FEHLER, OPT_FEHLER[0]),
      wahl('b', 'Anzeige', OPT_FEHLER, OPT_FEHLER[1]),
      wahl('c', 'Drucker', OPT_FEHLER, OPT_FEHLER[2]),
      wahl('d', 'Rührwerk', OPT_FEHLER, OPT_FEHLER[3]),
      wahl('e', 'Welche Adresse passt für die Kasse?', ['2001:db8:77:7::20/64', '2001:db8:77:5::20/64', '2001:db8:5:77::20/64', '2001:db8:77:5::1/64'], '2001:db8:77:5::20/64'),
      wahl('f', 'Wen erreicht das Rührwerk trotz des Fehlers?', ['niemanden', 'nur Geräte in anderen Netzen', 'nur Geräte im eigenen Netz', 'nur sich selbst'], 'nur Geräte im eigenen Netz'),
      wahl('g', 'Wie lautet die Teilnetz-ID des Netzes, ungekürzt?', ['0077', '5000', '0005', '0db8'], '0005'),
    ],
    loesung: [
      'Bei /64 sind die ersten **vier Blöcke** das Netz: `2001:db8:77:5`. Die Kasse hat im vierten Block eine 6, sie liegt in einem **anderen Netz**.',
      'Die Anzeige hat dieselbe Adresse wie der Switch. Jede Adresse gibt es nur **einmal**.',
      'Beim Drucker steht die **eigene Adresse** als Gateway. Richtig ist die des Routers, `2001:db8:77:5::1`.',
      'Beim Rührwerk **fehlt das Gateway**. Es spricht nur mit Geräten im eigenen Netz und kann von außen nicht gewartet werden.',
      'Für die Kasse passt `2001:db8:77:5::20/64`. Die Adresse mit ::1 hat schon der Router.',
      'Die Teilnetz-ID ist der vierte Block, mit vier Ziffern **0005**.',
    ],
    probe: () => {
      const netz = (a) => voll(a.split('/')[0]).split(':').slice(0, 4).join(':');
      const router = '2001:db8:77:5::1/64';
      return {
        e: ['2001:db8:77:7::20/64', '2001:db8:77:5::20/64', '2001:db8:5:77::20/64', '2001:db8:77:5::1/64'].filter((a) => netz(a) === netz(router) && a !== router).join(),
        g: netz(router).split(':')[3],
      };
    },
  },
  {
    id: 'n4-10',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K6', 'K7', 'K8'],
    titel: 'Begriffe für den Umstieg im Krankenhaus',
    text: 'Ein Krankenhaus stellt nach und nach auf IPv6 um. Ordne den ersten vier Beschreibungen den passenden Begriff zu und beantworte dann die Fragen.',
    felder: [
      wahl('a', 'Ein PC hat die Adressen 192.0.2.15 und 2001:db8:2::15 und nutzt beide.', OPT_BEGRIFF, 'Dual Stack'),
      wahl('b', 'Ein Gerät bildet seine Adresse selbst, der Router nennt ihm nur das Präfix.', OPT_BEGRIFF, 'SLAAC'),
      wahl('c', 'Eine Technikerin gibt `ping ::1` ein. Was testet sie?', OPT_BEGRIFF, 'Loopback'),
      wahl('d', 'IPv6-Pakete stecken in IPv4-Paketen, um eine alte Leitung zu überqueren.', OPT_BEGRIFF, 'Tunnel'),
      wahl(
        'e',
        'Welcher Satz beschreibt einen Unterschied richtig und vollständig?',
        [
          'IPv4-Adressen haben 64 Bit, IPv6-Adressen haben 128 Bit.',
          'IPv6-Adressen haben viel mehr Bit.',
          'IPv4 schreibt man hexadezimal mit Punkten, IPv6 dezimal mit Doppelpunkten.',
          'IPv4 schreibt man dezimal mit Punkten, IPv6 hexadezimal mit Doppelpunkten.',
        ],
        'IPv4 schreibt man dezimal mit Punkten, IPv6 hexadezimal mit Doppelpunkten.',
      ),
      wahl(
        'f',
        'Ein Rechner zeigt nur eine Adresse mit fe80. Welche Geräte erreicht er damit?',
        ['alle Geräte im Internet', 'Geräte im selben Netz', 'nur Geräte, die kein IPv6 können', 'gar keine, die Adresse zeigt einen Defekt an'],
        'Geräte im selben Netz',
      ),
      wahl(
        'g',
        'Welcher Vorteil von IPv6 hilft am meisten, wenn Tausende Messgeräte eigene Adressen brauchen?',
        ['Die Adressen sind kürzer.', 'Die Geräte brauchen kein Netzwerk mehr.', 'Es gibt fast unbegrenzt viele Adressen.', 'Die Adressen lassen sich leichter merken.'],
        'Es gibt fast unbegrenzt viele Adressen.',
      ),
    ],
    loesung: [
      'Beide Adressen auf einem Gerät: **Dual Stack**.',
      'Das Gerät bildet die Adresse selbst aus dem Präfix des Routers: **SLAAC**.',
      '`::1` ist die **Loopback**-Adresse, also das eigene Gerät.',
      'Ein Paket im anderen verpackt: **Tunnel**.',
      'IPv4 hat **32** Bit, nicht 64. Ein guter Vergleich nennt immer **beide** Protokolle.',
      'fe80 ist eine **Link-Local-Adresse**. Sie gilt nur im eigenen Netz, ist aber kein Zeichen für einen Defekt.',
      'IPv6-Adressen sind länger und schwerer zu merken. Dafür gibt es **fast unbegrenzt viele**.',
    ],
  },
  {
    id: 'n4-11',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4', 'K5'],
    titel: 'Neue Außenstelle eines Kraftwerks',
    text: 'Der Internetanbieter gibt einem Kraftwerk das Standortpräfix `2001:db8:4f::/48`. Daraus sollen Netze mit der Präfixlänge **/64** gebildet werden.\na) Geben Sie das Standortpräfix ungekürzt an.\nb) Geben Sie an, wie viele /64-Netze möglich sind, und begründen Sie die Zahl.\nc) Die Außenstelle bekommt die Teilnetz-ID 3. Geben Sie das /64-Netz in gekürzter Form an.\nd) Vergeben Sie in diesem Netz eine Adresse für den Router und eine für einen PC. Geben Sie auch das Gateway des PCs an.',
    musterText:
      'a) 2001:0db8:004f\nb) 2^16 (65.536). Zwischen /48 und /64 liegen 16 Bit für die Teilnetz-ID. Mit 16 Bit gibt es 2^16 verschiedene Nummern.\nc) 2001:db8:4f:3::/64\nd) Router: 2001:db8:4f:3::1/64\nPC: z. B. 2001:db8:4f:3::10/64, Gateway 2001:db8:4f:3::1',
    pruefliste: [
      'a) **2001:0db8:004f**, drei Blöcke mit je vier Ziffern',
      'b) **2^16** oder 65.536',
      'b) Begründung: **16 Bit** für die Teilnetz-ID, z. B. 64 − 48',
      'c) **2001:db8:4f:3::/64**',
      'd) Router und PC haben **verschiedene** Adressen, die beide mit 2001:db8:4f:3: beginnen',
      'd) Das Gateway des PCs ist die **Adresse des Routers**',
    ],
    hinweise: 'Die Teilnetz-ID ist der vierte Block. Wer bei c) 2001:db8:4f::3 schreibt, hat die 3 in den letzten Block gesetzt. Das ist die Adresse eines Geräts im Teilnetz 0.',
  },
  {
    id: 'n4-12',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K6', 'K9'],
    titel: 'Fünf Adressen aus dem Protokoll',
    text: 'Eine Administratorin findet im Protokoll eines Routers fünf IPv6-Adressen. Ordne jede ihrer Art zu und beantworte die Fragen.',
    felder: [
      wahl('a', 'fe80::3c1a:22ff:fe90:1b07', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse', 'Loopback-Adresse'], 'Link-Local-Adresse'),
      wahl('b', 'fd4e:91aa:7c20:12::15', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse', 'Loopback-Adresse'], 'Unique-Local-Adresse'),
      wahl('c', '2a02:8106:21:6::40', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse', 'Loopback-Adresse'], 'globale Adresse'),
      wahl('d', 'ff02::1', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse', 'Loopback-Adresse'], 'Multicast-Adresse'),
      wahl('e', '::1', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse', 'Loopback-Adresse'], 'Loopback-Adresse'),
      wahl('f', 'Welche dieser Adressen ist aus dem Internet erreichbar?', ['fe80::3c1a:22ff:fe90:1b07', 'fd4e:91aa:7c20:12::15', '2a02:8106:21:6::40', 'ff02::1'], '2a02:8106:21:6::40'),
      wahl('g', 'Ein Drucker soll in allen Teilnetzen der Firma erreichbar sein, aber nicht aus dem Internet. Welche Art von Adresse passt?', ['globale Adresse', 'Link-Local-Adresse', 'Unique-Local-Adresse', 'Multicast-Adresse'], 'Unique-Local-Adresse'),
      wahl('h', 'Wen erreicht eine Nachricht an ff02::1?', ['alle Geräte im eigenen Netz', 'alle Router im Internet', 'nur das eigene Gerät', 'alle Geräte der Firma, auch in anderen Teilnetzen'], 'alle Geräte im eigenen Netz'),
    ],
    loesung: [
      '**fe80** am Anfang: Link-Local, gilt nur im eigenen Netz. **fd**: Unique Local, gilt in der Firma. **2** oder 3: global.',
      '**ff** am Anfang: Multicast, eine Nachricht an eine Gruppe. **::1** ist die Loopback-Adresse, das Gerät selbst.',
      'Aus dem Internet erreichbar ist nur die **globale** Adresse.',
      'Für den Drucker passt die **Unique-Local-Adresse**: Die Router der Firma leiten sie weiter, das Internet nicht. Eine Link-Local-Adresse käme nicht über den ersten Router hinaus.',
      '`ff02::1` erreicht **alle Geräte im eigenen Netz**. IPv6 hat dafür keinen Broadcast.',
    ],
  },
];
