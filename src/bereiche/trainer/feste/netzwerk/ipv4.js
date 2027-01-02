// Feste Aufgaben zu N3 IPv4 (AP1-14-2-1). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).

import { wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-14-2-1';
const RAUM = ['AP1'];

// Adressfeld. Mit Präfix zählt auch „10.0.0.0/8“.
const adr = (id, label, erwartet, praefix) => ({ id, label, typ: 'text', erwartet, erlaubt: praefix ? [erwartet, `${erwartet}/${praefix}`, `${erwartet} /${praefix}`] : [erwartet] });

// Für `probe`: rechnet Netz und Maske bitweise, also auf einem anderen Weg als die Lösungstexte (Blockgröße)
const zuZahl = (ip) => ip.split('.').reduce((n, t) => n * 256 + Number(t), 0);
const zuIp = (n) => [24, 16, 8, 0].map((s) => (n >>> s) & 255).join('.');
const rechne = (ip, praefix) => {
  const m = (0xffffffff << (32 - praefix)) >>> 0;
  const n = (zuZahl(ip) & m) >>> 0;
  const bc = (n | ~m) >>> 0;
  return { maske: zuIp(m), netz: zuIp(n), bc: zuIp(bc), erste: zuIp(n + 1), letzte: zuIp(bc - 1), vorletzte: zuIp(bc - 2), hosts: bc - n - 1, geraet: zuIp(zuZahl(ip) - n) };
};
const praefixVon = (maske) => zuZahl(maske).toString(2).replace(/0+$/, '').length;
const maskeGueltig = (maske) => /^1*0*$/.test(zuZahl(maske).toString(2).padStart(32, '0'));

// Netzplan: Router und Endgeräte am Switch
const geraet = (id, x, y, text, w = 170) => ({ id, typ: 'aufgabe', x, y, w, h: 58, text });
const kabel = (von, nach) => ({ von, nach, typ: 'linie' });

const OPT_PRIVAT = ['privat', 'öffentlich'];
const OPT_VERGABE = ['feste Adresse', 'Adresse per DHCP'];
const OPT_EINWAND = [
  'nichts, die Adresse passt',
  'Sie liegt im DHCP-Bereich.',
  'Sie liegt in einem anderen Netz.',
  'Sie ist die Broadcastadresse des Netzes.',
  'Sie gehört schon einem anderen Gerät.',
];

export default [
  {
    id: 'n3-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Zwei Waagen auf dem Recyclinghof',
    text: 'Auf einem Recyclinghof hängen zwei Waagen im Netzwerk.\n**Waage 1** soll die Adresse **192.168.35.210/26** bekommen.\n**Waage 2** läuft schon. In ihrer Anzeige steht: IPv4-Adresse **10.8.3.100**, Subnetzmaske **255.255.255.240**.\nBerechne die fehlenden Angaben.',
    felder: [
      adr('a', 'Waage 1: Subnetzmaske', '255.255.255.192'),
      zahl('b', 'Waage 1: Anzahl der nutzbaren IP-Adressen im Netz', 62),
      adr('c', 'Waage 1: Netzadresse', '192.168.35.192', 26),
      adr('d', 'Waage 1: Broadcastadresse', '192.168.35.255', 26),
      adr('e', 'Waage 2: Netzadresse', '10.8.3.96', 28),
      adr('f', 'Waage 2: Geräteteil der Adresse, vorn mit Nullen geschrieben', '0.0.0.4'),
      adr('g', 'Waage 2: Broadcastadresse', '10.8.3.111', 28),
    ],
    loesung: [
      '/26 = 8 + 8 + 8 + 2. Zwei Bit ergeben 192, die Maske ist **255.255.255.192**.',
      'Blockgröße: 256 − 192 = 64. Nutzbar sind 64 − 2 = **62** Adressen.',
      'Die Blöcke beginnen bei 0, 64, 128 und 192. Die 210 liegt im letzten Block, das Netz ist **192.168.35.192**.',
      'Der Block endet bei 192 + 64 − 1 = 255, Broadcast ist **192.168.35.255**.',
      'Waage 2: Blockgröße 256 − 240 = 16. Die Blöcke beginnen bei … 80, 96, 112 … Die 100 liegt zwischen 96 und 112, das Netz ist **10.8.3.96**.',
      'Geräteteil: 100 − 96 = 4, geschrieben **0.0.0.4**.',
      'Broadcast ist eins vor dem nächsten Block: 112 − 1 = 111, also **10.8.3.111**.',
    ],
    probe: () => {
      const [w1, w2] = [rechne('192.168.35.210', 26), rechne('10.8.3.100', praefixVon('255.255.255.240'))];
      return { a: w1.maske, b: w1.hosts, c: w1.netz, d: w1.bc, e: w2.netz, f: w2.geraet, g: w2.bc };
    },
  },
  {
    id: 'n3-2',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Neue Türsprechanlage im Ärztehaus',
    text: 'In einem Ärztehaus gibt es das Netz **172.20.8.64/27**. Der Router bekommt die **letzte** nutzbare Adresse, die neue Türsprechanlage die **vorletzte**.\nErgänze die Adressen im Netzplan und die Angaben zum Netz.',
    diagramm: {
      breite: 700,
      hoehe: 250,
      knoten: [
        { id: 'titel', typ: 'text', x: 20, y: 22, text: 'Netzadresse 172.20.8.64/27', anker: 'start' },
        geraet('router', 40, 50, 'Router\n{1}'),
        geraet('switch', 280, 50, 'Switch', 140),
        geraet('empfang', 40, 170, 'PC Empfang\n172.20.8.71'),
        geraet('labor', 265, 170, 'PC Labor\n172.20.8.80'),
        geraet('tuer', 490, 170, 'Türsprechanlage\n{2}'),
      ],
      kanten: [kabel('router', 'switch'), kabel('switch', 'empfang'), kabel('switch', 'labor'), kabel('switch', 'tuer')],
    },
    felder: [
      adr('1', 'Adresse des Routers', '172.20.8.94', 27),
      adr('2', 'Adresse der Türsprechanlage', '172.20.8.93', 27),
      adr('m', 'Subnetzmaske für alle Geräte', '255.255.255.224'),
      adr('b', 'Broadcastadresse', '172.20.8.95', 27),
      adr('e', 'erste nutzbare Adresse', '172.20.8.65', 27),
      zahl('n', 'So viele Geräte passen insgesamt in das Netz, der Router zählt mit', 30),
    ],
    loesung: [
      '/27 = 8 + 8 + 8 + 3, die Maske ist **255.255.255.224**.',
      'Blockgröße: 256 − 224 = 32. Das Netz beginnt bei 64, das nächste bei 64 + 32 = 96.',
      'Broadcast ist eins davor: **172.20.8.95**.',
      'Letzte nutzbare Adresse: 95 − 1 = 94, der Router bekommt **172.20.8.94**.',
      'Vorletzte: 95 − 2 = 93, die Türsprechanlage bekommt **172.20.8.93**. Kein PC im Plan hat sie schon.',
      'Erste nutzbare Adresse: 64 + 1 = 65, also **172.20.8.65**.',
      'Nutzbar sind 32 − 2 = **30** Adressen.',
    ],
    probe: () => {
      const r = rechne('172.20.8.64', 27);
      return { 1: r.letzte, 2: r.vorletzte, m: r.maske, b: r.bc, e: r.erste, n: r.hosts };
    },
  },
  {
    id: 'n3-3',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4', 'K5'],
    titel: 'Steuerrechner im Gewächshaus',
    text: 'Der Steuerrechner eines Gewächshauses soll eine feste IP-Adresse bekommen. Dein Kollege gibt dir die Tabelle. Nimm die **niedrigste** freie Adresse und fülle das Formular aus.',
    tabelle: {
      kopf: ['Vorgabe', 'Wert'],
      zeilen: [
        ['Netz', '10.40.7.0/25'],
        ['Router', '10.40.7.1'],
        ['schon fest vergeben', '10.40.7.2 bis 10.40.7.9'],
        ['DHCP-Bereich', '10.40.7.40 bis 10.40.7.120'],
      ],
    },
    felder: [
      wahl('o', 'Welche Option markierst du?', ['IP-Adresse automatisch beziehen', 'Folgende IP-Adresse verwenden'], 'Folgende IP-Adresse verwenden'),
      adr('i', 'IP-Adresse', '10.40.7.10', 25),
      adr('m', 'Subnetzmaske', '255.255.255.128'),
      adr('g', 'Standardgateway', '10.40.7.1', 25),
      wahl('x', 'Jemand schlägt stattdessen 10.40.7.60 vor. Was spricht dagegen?', OPT_EINWAND, 'Sie liegt im DHCP-Bereich.'),
      wahl('y', 'Und was spricht gegen 10.40.7.200?', OPT_EINWAND, 'Sie liegt in einem anderen Netz.'),
      wahl('z', 'Und was spricht gegen 10.40.7.125?', OPT_EINWAND, 'nichts, die Adresse passt'),
    ],
    loesung: [
      'Fest eingetragen heißt: **Folgende IP-Adresse verwenden**.',
      '.1 hat der Router, .2 bis .9 sind vergeben. Die niedrigste freie Adresse ist **10.40.7.10**. Sie liegt vor dem DHCP-Bereich.',
      '/25 = 8 + 8 + 8 + 1, die Maske ist **255.255.255.128**.',
      'Das Gateway ist der Router: **10.40.7.1**.',
      '10.40.7.60 liegt im **DHCP-Bereich**. Der Server könnte sie noch einmal vergeben, dann gibt es einen Adresskonflikt.',
      'Blockgröße 256 − 128 = 128, das Netz geht von .0 bis .127. **10.40.7.200** liegt im nächsten Netz.',
      '10.40.7.125 liegt im Netz, hinter dem DHCP-Bereich, und ist nicht die Broadcastadresse (.127). Sie **passt**.',
    ],
    probe: () => {
      const netz = rechne('10.40.7.1', 25);
      const [von, bis] = [zuZahl('10.40.7.40'), zuZahl('10.40.7.120')];
      const vergeben = new Set(Array.from({ length: 9 }, (_, i) => zuZahl('10.40.7.1') + i));
      let i = zuZahl(netz.erste);
      while (vergeben.has(i) || (i >= von && i <= bis)) i++;
      const einwand = (ip) => {
        const z = zuZahl(ip);
        if (rechne(ip, 25).netz !== netz.netz) return OPT_EINWAND[2];
        if (ip === netz.bc) return OPT_EINWAND[3];
        if (vergeben.has(z)) return OPT_EINWAND[4];
        return z >= von && z <= bis ? OPT_EINWAND[1] : OPT_EINWAND[0];
      };
      return { i: zuIp(i), m: netz.maske, g: '10.40.7.1', x: einwand('10.40.7.60'), y: einwand('10.40.7.200'), z: einwand('10.40.7.125') };
    },
  },
  {
    id: 'n3-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K5', 'K6'],
    titel: 'Fernwartung für eine Waschstraße',
    text: 'Der Steuer-PC einer Waschstraße soll aus der Zentrale gewartet werden. Dafür richten Sie seine Netzwerkkarte von Hand ein. Die Angaben zum Netz stehen in der Tabelle, weitere feste Adressen gibt es nicht.\na) Geben Sie IP-Adresse, Subnetzmaske und Standardgateway für den Steuer-PC an.\nb) Erläutern Sie, warum Sie keine Adresse aus dem DHCP-Bereich nehmen dürfen.\nc) Begründen Sie, warum der Steuer-PC eine feste Adresse braucht.\nd) Nennen Sie einen Grund, warum die Tablets der Kunden im Wartebereich ihre Adresse trotzdem per DHCP bekommen.',
    tabelle: {
      kopf: ['Vorgabe', 'Wert'],
      zeilen: [
        ['Netz', '192.168.64.0/24'],
        ['Router', '192.168.64.254'],
        ['Kassen-PC (fest)', '192.168.64.10'],
        ['DHCP-Bereich', '192.168.64.100 bis 192.168.64.199'],
      ],
    },
    musterText:
      'a) IP-Adresse: z. B. 192.168.64.20, Subnetzmaske: 255.255.255.0, Standardgateway: 192.168.64.254\nb) Der DHCP-Server verteilt die Adressen aus seinem Bereich selbst. Er könnte dieselbe Adresse noch einem anderen Gerät geben. Dann gibt es einen Adresskonflikt.\nc) Für die Fernwartung muss der PC immer unter derselben Adresse erreichbar sein. Per DHCP könnte sich die Adresse ändern.\nd) Die Geräte wechseln ständig. Mit DHCP muss niemand die Adressen von Hand eintragen.',
    pruefliste: [
      'a) Eine Adresse von **192.168.64.1 bis .99** oder von **.200 bis .253** (Grenzen zählen mit), aber nicht .10',
      'a) Subnetzmaske: **255.255.255.0**',
      'a) Standardgateway: **192.168.64.254**, die Adresse des Routers',
      'b) Der DHCP-Server könnte dieselbe Adresse **noch einmal vergeben** (Adresskonflikt)',
      'c) Der PC muss immer unter **derselben Adresse** erreichbar sein',
      'd) Ein passender Grund, z. B. weniger Arbeit, keine Tippfehler oder keine doppelten Adressen',
    ],
    hinweise: 'Der Router muss nicht die .1 haben. Hier hat er die letzte nutzbare Adresse. „Feste Adressen sind sicherer“ zählt bei c) nicht.',
  },
  {
    id: 'n3-5',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K4'],
    titel: 'Wer erreicht wen im Theater?',
    text: 'In einem Theater hängen vier Geräte am selben Switch. Alle haben die Subnetzmaske **255.255.255.192**.\nBestimme die Netzadressen und beantworte die Fragen.',
    tabelle: {
      kopf: ['Gerät', 'IP-Adresse'],
      zeilen: [
        ['Lichtpult', '10.1.50.70'],
        ['Tonpult', '10.1.50.120'],
        ['Regie-PC', '10.1.50.130'],
        ['Projektor', '10.1.50.190'],
      ],
    },
    felder: [
      zahl('p', 'Präfixlänge zur Subnetzmaske', 26),
      adr('a', 'Netzadresse des Lichtpults', '10.1.50.64', 26),
      adr('b', 'Netzadresse des Tonpults', '10.1.50.64', 26),
      adr('c', 'Netzadresse des Regie-PCs', '10.1.50.128', 26),
      adr('d', 'Netzadresse des Projektors', '10.1.50.128', 26),
      wahl('e', 'Wen erreicht der Regie-PC direkt?', ['nur das Tonpult', 'das Tonpult und den Projektor', 'alle drei anderen Geräte', 'nur den Projektor'], 'nur den Projektor'),
      wahl('f', 'Das Tonpult soll mit dem Regie-PC sprechen, die Adressen und Masken bleiben. Was wird gebraucht?', ['ein zweiter Switch', 'ein Router', 'ein längeres Kabel', 'nichts, es geht schon'], 'ein Router'),
      wahl('g', 'Mit welcher Maske an allen vier Geräten lägen alle im selben Netz?', ['255.255.255.224', '255.255.255.128', '255.255.255.0', '255.255.255.240'], '255.255.255.0'),
    ],
    loesung: [
      '255.255.255.192 = 8 + 8 + 8 + 2 Bit, das ist **/26**.',
      'Blockgröße: 256 − 192 = 64. Die Blöcke beginnen bei 0, 64, 128 und 192.',
      '70 und 120 liegen im Block 64 bis 127: Netz **10.1.50.64**.',
      '130 und 190 liegen im Block 128 bis 191: Netz **10.1.50.128**.',
      'Der Regie-PC erreicht direkt nur, wer im selben Netz liegt: **den Projektor**. Dass 120 und 130 nah beieinander sind, hilft nichts.',
      'In ein anderes Netz geht es nur über einen **Router**.',
      'Mit 255.255.255.128 lägen die Grenzen bei 0 und 128, das trennt die Geräte weiter. Erst mit **255.255.255.0** gibt es nur noch ein Netz.',
    ],
    probe: () => {
      const p = praefixVon('255.255.255.192');
      const ips = ['10.1.50.70', '10.1.50.120', '10.1.50.130', '10.1.50.190'];
      const [a, b, c, d] = ips.map((ip) => rechne(ip, p).netz);
      const g = ['255.255.255.224', '255.255.255.128', '255.255.255.0', '255.255.255.240'].filter((m) => new Set(ips.map((ip) => rechne(ip, praefixVon(m)).netz)).size === 1);
      return { p, a, b, c, d, g: g.join() };
    },
  },
  {
    id: 'n3-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K4', 'K5'],
    titel: 'Der Suchplatz in der Bibliothek kommt nicht ins Internet',
    text: 'In einer Bibliothek wurde ein neuer PC als Suchplatz aufgestellt. Er kommt nicht ins Internet, der PC an der Theke schon. Kabel und Router sind in Ordnung, einen DHCP-Server gibt es nicht.\na) Prüfen Sie, ob der Suchplatz im selben Netz liegt wie der Router. Begründen Sie mit den Netzadressen.\nb) Erläutern Sie, warum der Suchplatz deshalb nicht ins Internet kommt.\nc) Geben Sie eine IP-Adresse an, mit der es funktioniert. Maske und Gateway bleiben, wie sie sind.\nd) Nennen Sie einen Befehl, mit dem Sie unter Windows die eingestellte Adresse ansehen.',
    tabelle: {
      kopf: ['Gerät', 'IP-Adresse', 'Subnetzmaske', 'Standardgateway'],
      zeilen: [
        ['Router', '192.168.90.1', '255.255.255.128', '–'],
        ['PC Theke', '192.168.90.30', '255.255.255.128', '192.168.90.1'],
        ['PC Suchplatz', '192.168.90.140', '255.255.255.128', '192.168.90.1'],
      ],
    },
    musterText:
      'a) Nein. Die Blockgröße ist 256 − 128 = 128. Der Router liegt im Netz 192.168.90.0/25 (bis .127), der Suchplatz im Netz 192.168.90.128/25.\nb) Pakete ins Internet muss der Suchplatz an das Standardgateway schicken. Das Gateway liegt in einem anderen Netz, deshalb erreicht er es nicht direkt.\nc) Zum Beispiel 192.168.90.31. Möglich ist jede freie Adresse von .2 bis .126, nur nicht .30.\nd) ipconfig',
    pruefliste: [
      'a) Urteil: **nicht** im selben Netz',
      'a) Netz des Routers: **192.168.90.0**',
      'a) Netz des Suchplatzes: **192.168.90.128**',
      'b) Das **Gateway** liegt in einem anderen Netz und ist deshalb **nicht direkt erreichbar**',
      'c) Eine Adresse von **192.168.90.2 bis .126**, aber nicht .30',
      'd) **ipconfig** (auch `ipconfig /all`)',
    ],
    hinweise: 'Nur „falsches Netz“ reicht bei a) nicht. Zur Begründung gehören beide Netzadressen. Bei c) gehen .127 (Broadcastadresse), .1 (Router) und .30 (Theke) nicht.',
  },
  {
    id: 'n3-7',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K7'],
    titel: 'Private Adressen im Protokoll finden',
    text: 'Die Firewall eines Reisebüros hat sechs Adressen aufgezeichnet. Entscheide bei jeder, ob sie aus einem **privaten** Bereich stammt.',
    felder: [
      wahl('a', '10.200.4.1', OPT_PRIVAT, 'privat'),
      wahl('b', '172.32.0.5', OPT_PRIVAT, 'öffentlich'),
      wahl('c', '172.31.9.9', OPT_PRIVAT, 'privat'),
      wahl('d', '192.158.1.20', OPT_PRIVAT, 'öffentlich'),
      wahl('e', '192.168.255.3', OPT_PRIVAT, 'privat'),
      wahl('f', '11.1.1.1', OPT_PRIVAT, 'öffentlich'),
      wahl(
        'g',
        'Zwei Reisebüros in verschiedenen Städten benutzen beide 192.168.1.20 für ihren Drucker. Was gilt?',
        [
          'Das gibt einen Adresskonflikt, eines muss die Adresse ändern.',
          'Das ist erlaubt, denn die Adressen gelten nur im jeweiligen lokalen Netz.',
          'Das geht nur, wenn beide denselben Internetanbieter haben.',
          'Das ist erlaubt, denn der DHCP-Server im Internet trennt beide.',
        ],
        'Das ist erlaubt, denn die Adressen gelten nur im jeweiligen lokalen Netz.',
      ),
      wahl(
        'h',
        'Wie kommen die PCs mit privater Adresse trotzdem auf Webseiten?',
        [
          'Der Router setzt seine eigene öffentliche Adresse als Absender ein.',
          'Private Adressen werden im Internet zum Ziel weitergeleitet.',
          'Jeder PC bekommt zusätzlich eine öffentliche IPv4-Adresse.',
          'Der Switch macht aus der privaten Adresse eine öffentliche.',
        ],
        'Der Router setzt seine eigene öffentliche Adresse als Absender ein.',
      ),
    ],
    loesung: [
      'Privat ist alles, was mit **10.** oder **192.168.** beginnt, und der Bereich **172.16. bis 172.31.**',
      '172.31.9.9 liegt gerade noch im Bereich, **172.32.0.5** nicht mehr.',
      '192.158.1.20 sieht nur ähnlich aus. Beim dritten Bereich muss die zweite Zahl **168** sein.',
      'Private Adressen gelten nur im eigenen Netz. Deshalb dürfen sie überall wieder vorkommen, und deshalb werden sie im Internet **nicht weitergeleitet**.',
      'Nach draußen ersetzt der Router die private Absenderadresse durch seine öffentliche (**NAT**).',
    ],
    probe: () => {
      const bereiche = [
        ['10.0.0.0', 8],
        ['172.16.0.0', 12],
        ['192.168.0.0', 16],
      ];
      const art = (ip) => (bereiche.some(([n, p]) => rechne(ip, p).netz === n) ? 'privat' : 'öffentlich');
      return { a: art('10.200.4.1'), b: art('172.32.0.5'), c: art('172.31.9.9'), d: art('192.158.1.20'), e: art('192.168.255.3'), f: art('11.1.1.1') };
    },
  },
  {
    id: 'n3-8',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Wetterstation auf dem Schuldach',
    text: 'Eine Schule betreibt zwei Geräte auf dem Dach, siehe Tabelle. Ein Vater möchte die Wetterstation von zu Hause aus direkt über ihre IP-Adresse öffnen.\na) Beschreiben Sie, wie sich die beiden Adressen in Bezug auf die Erreichbarkeit aus dem Internet verhalten.\nb) Der Vater meint: „Die Adresse ist doch statisch eingetragen, also muss es gehen.“ Beurteilen Sie diese Aussage.\nc) Die Wetterstation lädt trotzdem jede Stunde Daten aus dem Internet. Erläutern Sie, wie das mit ihrer Adresse möglich ist.\nd) Nennen Sie einen Grund, warum die Geräte eine feste Adresse haben.',
    tabelle: {
      kopf: ['Gerät', 'IP-Adresse', 'Vergabe'],
      zeilen: [
        ['Wetterstation', '172.25.3.11/24', 'statisch'],
        ['Solaranzeige', '172.25.3.12/24', 'statisch'],
      ],
    },
    musterText:
      'a) Es sind private IP-Adressen. Sie werden nur im lokalen Netz verwendet und im Internet nicht geroutet. Die Geräte sind deshalb aus dem Internet nicht direkt erreichbar.\nb) Die Aussage ist falsch. „Statisch“ heißt nur, dass die Adresse von Hand eingetragen ist und gleich bleibt. Ob sie im Internet erreichbar ist, hängt davon ab, ob sie privat oder öffentlich ist.\nc) Der Router ersetzt die private Absenderadresse durch seine öffentliche Adresse (NAT). Die Antwort kommt an den Router, und er gibt sie an die Wetterstation weiter.\nd) Man findet die Geräte im Schulnetz immer unter derselben Adresse.',
    pruefliste: [
      'a) Es sind **private** Adressen (oder: sie gelten nur im lokalen Netz)',
      'a) Sie werden im Internet **nicht geroutet**, also nicht weitergeleitet',
      'a) Die Geräte sind deshalb aus dem Internet **nicht direkt erreichbar**',
      'b) Die Aussage ist **falsch**',
      'b) Grund: „statisch“ sagt nur, dass die Adresse **fest eingetragen** ist, nicht, dass sie öffentlich ist (auch richtig: Die Adresse ist trotzdem **privat**)',
      'c) Der **Router** ersetzt die private durch seine **öffentliche** Adresse (NAT)',
      'd) Die Geräte sind im eigenen Netz immer unter **derselben Adresse** zu finden',
    ],
    hinweise: '172.25.x.x ist privat, weil 25 zwischen 16 und 31 liegt. „Die Geräte haben kein Internet“ ist falsch: Hinaus geht es über den Router, nur von außen direkt hinein nicht. Bei c) musst du das Wort NAT nicht kennen, wenn du den Vorgang beschreibst.',
  },
  {
    id: 'n3-9',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3', 'K5'],
    titel: 'Kassenautomat im Parkhaus',
    text: 'Im Parkhaus wird ein neuer Kassenautomat angeschlossen. Er soll mit der Schranke, dem PC der Aufsicht und dem Router sprechen können. Verwende die **letzte mögliche** IPv4-Adresse und fülle das Formular aus.',
    diagramm: {
      breite: 720,
      hoehe: 230,
      knoten: [
        geraet('router', 30, 20, 'Router\n10.12.30.129/26'),
        geraet('switch', 290, 20, 'Switch', 140),
        geraet('schranke', 30, 150, 'Schranke\n10.12.30.140/26'),
        geraet('aufsicht', 275, 150, 'PC Aufsicht\n10.12.30.150/26'),
        geraet('kasse', 520, 150, 'Kassenautomat\nneu'),
      ],
      kanten: [kabel('router', 'switch'), kabel('switch', 'schranke'), kabel('switch', 'aufsicht'), kabel('switch', 'kasse')],
    },
    felder: [
      adr('i', 'IP-Adresse', '10.12.30.190', 26),
      adr('m', 'Subnetzmaske', '255.255.255.192'),
      adr('g', 'Standardgateway', '10.12.30.129', 26),
      adr('n', 'Zur Kontrolle: Netzadresse', '10.12.30.128', 26),
    ],
    loesung: [
      'Alle Geräte haben **/26**, die Maske ist **255.255.255.192**.',
      'Blockgröße: 256 − 192 = 64. Die Blöcke beginnen bei 0, 64, 128 und 192. Die Geräte liegen im Block ab 128, das Netz ist **10.12.30.128**.',
      'Der nächste Block beginnt bei 192, Broadcast ist also .191.',
      'Die letzte mögliche Adresse ist eins davor: 191 − 1 = 190, also **10.12.30.190**. Die .254 gehört hier zu einem anderen Netz.',
      'Das Gateway ist der Router: **10.12.30.129**.',
    ],
    probe: () => {
      const r = rechne('10.12.30.129', 26);
      return { i: r.letzte, m: r.maske, g: '10.12.30.129', n: r.netz };
    },
  },
  {
    id: 'n3-10',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Masken in alten Unterlagen',
    text: 'In den Unterlagen einer Bäckereikette stehen manche Netze mit Präfixlänge und manche mit Subnetzmaske. Rechne um.',
    felder: [
      zahl('a', 'Filiale 1 hat 255.255.255.248. Präfixlänge?', 29),
      zahl('b', 'So viele Geräte passen in dieses Netz, der Router zählt mit', 6),
      adr('c', 'Filiale 2 hat /30. Subnetzmaske?', '255.255.255.252'),
      zahl('d', 'Die Zentrale hat 255.255.0.0. Präfixlänge?', 16),
      wahl('e', 'Eine neue Filiale braucht **15** Adressen, der Router ist schon mitgezählt. Welches Netz ist das kleinste, das reicht?', ['/29', '/28', '/27', '/26'], '/27'),
      wahl('f', 'Eine der Masken wurde falsch abgeschrieben. Welche kann es nicht geben?', ['255.255.255.128', '255.255.192.0', '255.255.255.160', '255.254.0.0'], '255.255.255.160'),
    ],
    loesung: [
      '248 steht für 5 Bit: 8 + 8 + 8 + 5 = 29, also **/29**.',
      'Blockgröße 256 − 248 = 8, nutzbar sind 8 − 2 = **6** Adressen.',
      '/30 = 8 + 8 + 8 + 6, sechs Bit ergeben 252: **255.255.255.252**.',
      'Zwei volle Zahlen: 8 + 8 = 16, also **/16**.',
      '/28 hat 16 Adressen, aber nur 14 nutzbare. Das reicht nicht. **/27** hat 32 − 2 = 30.',
      'In einer Maske kommen nur 0, 128, 192, 224, 240, 248, 252, 254 und 255 vor. **160** ist nicht dabei.',
    ],
    probe: () => {
      const hosts = (p) => rechne('10.0.0.0', p).hosts;
      return {
        a: praefixVon('255.255.255.248'),
        b: hosts(29),
        c: rechne('10.0.0.0', 30).maske,
        d: praefixVon('255.255.0.0'),
        e: `/${[29, 28, 27, 26].find((p) => hosts(p) >= 15)}`,
        f: ['255.255.255.128', '255.255.192.0', '255.255.255.160', '255.254.0.0'].filter((m) => !maskeGueltig(m)).join(),
      };
    },
  },
  {
    id: 'n3-11',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Neues Netz für ein Hostel',
    text: 'Ein Hostel bekommt ein neues Netz: **192.168.44.0/24**, Router **192.168.44.1**, DHCP-Bereich **192.168.44.30 bis 192.168.44.180**. Entscheide für jedes Gerät und beantworte die Fragen.',
    felder: [
      wahl('a', 'Drucker an der Rezeption, alle PCs drucken darauf', OPT_VERGABE, 'feste Adresse'),
      wahl('b', 'Smartphones der Gäste', OPT_VERGABE, 'Adresse per DHCP'),
      wahl('c', 'Server mit der Buchungssoftware', OPT_VERGABE, 'feste Adresse'),
      wahl('d', 'Notebook, mit dem die Leiterin mal hier und mal zu Hause arbeitet', OPT_VERGABE, 'Adresse per DHCP'),
      wahl('e', 'Welche Adresse passt für den Drucker?', ['192.168.44.255', '192.168.44.95', '192.168.45.20', '192.168.44.200'], '192.168.44.200'),
      wahl(
        'f',
        'Womit begründest du die feste Adresse des Druckers am besten?',
        ['Er druckt damit schneller.', 'Er ist damit vor Angriffen geschützt.', 'Die PCs finden ihn immer unter derselben Adresse.', 'Er braucht damit kein Gateway.'],
        'Die PCs finden ihn immer unter derselben Adresse.',
      ),
      wahl(
        'g',
        'An einem Gerät soll „automatisch beziehen“ eingestellt bleiben, es soll aber immer dieselbe Adresse bekommen. Wie heißt das?',
        ['DHCP-Reservierung', 'Broadcast', 'Standardgateway', 'private Adresse'],
        'DHCP-Reservierung',
      ),
    ],
    loesung: [
      'Drucker und Server müssen **immer unter derselben Adresse** zu finden sein. Sie bekommen eine **feste Adresse**.',
      'Smartphones und das Notebook sucht niemand unter ihrer Adresse, und sie wechseln das Netz. Hier passt **DHCP**.',
      '**192.168.44.200** liegt im Netz und außerhalb des DHCP-Bereichs. 192.168.44.95 liegt im DHCP-Bereich, 192.168.44.255 ist die Broadcastadresse, 192.168.45.20 liegt in einem anderen Netz.',
      'Eine feste Adresse macht nichts schneller oder sicherer. Es geht um die Erreichbarkeit.',
      'Bei der **DHCP-Reservierung** gibt der DHCP-Server einem bestimmten Gerät immer dieselbe Adresse.',
    ],
    probe: () => {
      const netz = rechne('192.168.44.1', 24);
      const [von, bis] = [zuZahl('192.168.44.30'), zuZahl('192.168.44.180')];
      const geht = (ip) => rechne(ip, 24).netz === netz.netz && ![netz.netz, netz.bc, '192.168.44.1'].includes(ip) && !(zuZahl(ip) >= von && zuZahl(ip) <= bis);
      return { e: ['192.168.44.255', '192.168.44.95', '192.168.45.20', '192.168.44.200'].filter(geht).join() };
    },
  },
  {
    id: 'n3-12',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K8'],
    titel: 'Acht Fachräume, ein Netz',
    text: 'Eine Berufsschule hat das Netz **10.20.30.0/24**. Es soll in **8 gleich große Teilnetze** geteilt werden, eines je Fachraum. Die Teilnetze werden der Reihe nach gezählt, das erste beginnt bei 10.20.30.0.',
    felder: [
      zahl('b', 'Wie viele Bit kommen zum Präfix dazu?', 3),
      zahl('p', 'Neues Präfix, nur die Zahl', 27),
      adr('m', 'Subnetzmaske der Teilnetze', '255.255.255.224'),
      zahl('g', 'Adressen je Teilnetz', 32),
      zahl('n', 'Nutzbare Adressen je Teilnetz', 30),
      adr('c', 'Netzadresse des dritten Teilnetzes', '10.20.30.64', 27),
      adr('d', 'Broadcastadresse des dritten Teilnetzes', '10.20.30.95', 27),
      adr('e', 'Letzte nutzbare Adresse im achten Teilnetz', '10.20.30.254', 27),
    ],
    loesung: [
      '8 = 2³, also kommen **3 Bit** dazu: Aus /24 wird **/27**.',
      'Drei Bit im letzten Teil ergeben 128 + 64 + 32 = 224, die Maske ist **255.255.255.224**.',
      'Blockgröße: 256 ÷ 8 = **32** Adressen. Nutzbar sind 32 − 2 = **30**.',
      'Die Teilnetze beginnen bei 0, 32, 64, 96, 128, 160, 192 und 224. Das dritte ist **10.20.30.64**.',
      'Es endet eins vor dem vierten: 96 − 1 = 95, Broadcast ist **10.20.30.95**.',
      'Das achte Teilnetz reicht von 224 bis 255. Die 255 ist der Broadcast, die letzte nutzbare Adresse ist **10.20.30.254**.',
    ],
    probe: () => {
      const bit = Math.log2(8);
      const p = 24 + bit;
      const groesse = 2 ** (32 - p);
      const start = zuZahl('10.20.30.0');
      const drei = rechne(zuIp(start + 2 * groesse), p);
      const acht = rechne(zuIp(start + 7 * groesse), p);
      return { b: bit, p, m: drei.maske, g: groesse, n: drei.hosts, c: drei.netz, d: drei.bc, e: acht.letzte };
    },
  },

  {
    id: 'n3-13',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K8'],
    titel: 'Fünf Bereiche im Autohaus',
    text: 'Ein Autohaus hat das Netz **172.20.5.0/24**. Verkauf, Werkstatt, Lager, Verwaltung und Gäste sollen je ein eigenes Teilnetz bekommen. Alle Teilnetze sollen gleich groß sein. Sie werden der Reihe nach gezählt, das erste beginnt bei 172.20.5.0.',
    felder: [
      zahl('b', 'Wie viele Bit kommen zum Präfix dazu?', 3),
      zahl('t', 'Wie viele Teilnetze entstehen dabei?', 8),
      zahl('p', 'Neues Präfix, nur die Zahl', 27),
      zahl('n', 'Nutzbare Adressen je Teilnetz', 30),
      adr('c', 'Netzadresse des fünften Teilnetzes', '172.20.5.128', 27),
      adr('f', 'Erste nutzbare Adresse im fünften Teilnetz', '172.20.5.129', 27),
      adr('d', 'Broadcastadresse des fünften Teilnetzes', '172.20.5.159', 27),
      wahl('w', 'In der Werkstatt stehen 40 Geräte. Passen sie in eines dieser Teilnetze?', ['Ja', 'Nein'], 'Nein'),
      zahl('v', 'Andersherum: Jedes Teilnetz soll 40 Geräte fassen. Wie viele gleich große Teilnetze passen dann höchstens in das /24?', 4),
    ],
    loesung: [
      'Für 5 Teilnetze reichen 2 Bit nicht, das wären nur 4. Mit **3 Bit** entstehen **8** Teilnetze, drei bleiben frei.',
      'Aus /24 wird **/27**. Blockgröße: 256 ÷ 8 = 32 Adressen, nutzbar sind 32 − 2 = **30**.',
      'Die Teilnetze beginnen bei 0, 32, 64, 96, 128, … Das fünfte ist **172.20.5.128**.',
      'Erste nutzbare Adresse: **172.20.5.129**. Das nächste Netz beginnt bei 160, der Broadcast ist **172.20.5.159**.',
      '40 Geräte passen **nicht** in 30 nutzbare Adressen.',
      'Andersherum: 40 + 2 = 42, die nächste Zweierpotenz ist 64. Das ist /26, und davon passen 256 ÷ 64 = **4** in das /24. Für fünf Bereiche mit je 40 Geräten reicht ein /24 also nicht.',
    ],
    probe: () => {
      const bit = Math.ceil(Math.log2(5));
      const p = 24 + bit;
      const groesse = 2 ** (32 - p);
      const fuenf = rechne(zuIp(zuZahl('172.20.5.0') + 4 * groesse), p);
      let block = 1;
      while (block < 40 + 2) block *= 2;
      return { b: bit, t: 2 ** bit, p, n: fuenf.hosts, c: fuenf.netz, f: fuenf.erste, d: fuenf.bc, w: fuenf.hosts >= 40 ? 'Ja' : 'Nein', v: 256 / block };
    },
  },
];
