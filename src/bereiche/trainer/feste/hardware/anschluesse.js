// Feste Aufgaben zu H4 (AP1-17-2-1). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js). `buchsen` zeigt Bilder (../../hardware/Buchsen.jsx).

const SP = 'AP1-17-2-1';
const RAUM = ['AP1'];

const OPT_NAME = ['DisplayPort', 'DVI', 'HDMI', 'Kaltgerätebuchse', 'RJ45', 'USB-A', 'USB-C'];
const OPT_NR = ['Buchse 1', 'Buchse 2', 'Buchse 3', 'Buchse 4'];
const OPT_SYMBOL = ['Bluetooth', 'Thunderbolt', 'USB', 'WLAN'];
const name = (nr, erwartet) => ({ id: `b${nr}`, label: `Buchse ${nr}`, optionen: OPT_NAME, erwartet });

// h4-6: Monitore im Tonstudio
const MONITORE = [
  { name: 'A', ein: ['HDMI', 'DisplayPort'], aus: null, mst: true },
  { name: 'B', ein: ['DisplayPort'], aus: 'DisplayPort', mst: true },
  { name: 'C', ein: ['HDMI', 'DVI'], aus: null, mst: false },
  { name: 'D', ein: ['DisplayPort', 'USB-C'], aus: 'DisplayPort', mst: true },
];

// h4-9: Weg vom PC zum ersten Bildschirm und Abstand von Bildschirm zu Bildschirm in Metern
const WEG = { erster: 1.5, abstand: 0.5, anzahl: 4 };

export default [
  {
    id: 'h4-1',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K3'],
    titel: 'Bildschirm im Wartezimmer',
    text: 'Im Wartezimmer einer Tierarztpraxis hängst du einen Bildschirm auf. Das sind die Buchsen an seiner Rückseite. Benenne sie und beantworte die Fragen dazu.',
    buchsen: ['kaltgeraet', 'displayport', 'hdmi', 'usb-c'],
    felder: [
      name(1, 'Kaltgerätebuchse'),
      name(2, 'DisplayPort'),
      name(3, 'HDMI'),
      name(4, 'USB-C'),
      { id: 'e', label: 'In welche Buchse kommt das Kabel, das zur Steckdose führt?', optionen: OPT_NR, erwartet: 'Buchse 1' },
      {
        id: 'f',
        label: 'Ein Notebook soll über ein einziges Kabel sein Bild zeigen und dabei geladen werden. Bildschirm und Notebook sind dafür gebaut. Welche Buchse nimmst du?',
        optionen: OPT_NR,
        erwartet: 'Buchse 4',
      },
      {
        id: 'g',
        label: 'Hinter dem Bildschirm ist es dunkel. Bei welcher Buchse kannst du den Stecker nicht falsch herum halten?',
        optionen: OPT_NR,
        erwartet: 'Buchse 4',
      },
    ],
    loesung: [
      '**Buchse 1:** groß, drei Stifte, zwei schräge Ecken: **Kaltgerätebuchse**. Dort kommt der Strom hinein.',
      '**Buchse 2:** nur **eine** Ecke ist schräg: **DisplayPort**.',
      '**Buchse 3:** **zwei** Ecken sind schräg, links und rechts gleich: **HDMI**.',
      '**Buchse 4:** klein, beide Enden ganz rund: **USB-C**.',
      'USB-C kann bei passenden Geräten **Bild und Strom** zugleich übertragen. Über HDMI oder DisplayPort lädst du kein Notebook.',
      'USB-C ist **beidseitig steckbar**. Die anderen drei Stecker passen nur in einer Richtung.',
    ],
  },
  {
    id: 'h4-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Etikettendrucker in der Imkerei',
    text: 'Eine Imkerei bekommt einen Etikettendrucker für ihre Honiggläser. Du siehst seine Buchsen. Außerdem sind auf dem Gehäuse zwei Symbole aufgedruckt, sie sind in der Tabelle beschrieben.',
    buchsen: ['rj45', 'usb-c', 'usb-a', 'kaltgeraet'],
    tabelle: {
      kopf: ['Symbol', 'So sieht es aus'],
      zeilen: [
        ['X', 'senkrechter Strich, rechts daran zwei spitze Dreiecke, wie ein eckiger Buchstabe'],
        ['Y', 'kleiner Punkt unten, darüber Bögen, die nach oben immer breiter werden'],
      ],
    },
    felder: [
      name(1, 'RJ45'),
      name(2, 'USB-C'),
      name(3, 'USB-A'),
      name(4, 'Kaltgerätebuchse'),
      { id: 'x', label: 'Symbol X', optionen: OPT_SYMBOL, erwartet: 'Bluetooth' },
      { id: 'y', label: 'Symbol Y', optionen: OPT_SYMBOL, erwartet: 'WLAN' },
      { id: 'n', label: 'Im Lager soll der Drucker mit einem Netzwerkkabel an den Switch. Welche Buchse nimmst du?', optionen: OPT_NR, erwartet: 'Buchse 1' },
      {
        id: 'm',
        label: 'Auf dem Markt soll das Smartphone, das direkt daneben liegt, ohne Kabel drucken. Ein Funknetz mit Router oder Access Point gibt es dort nicht, und keines der beiden Geräte kann selbst eins aufbauen. Welches Symbol steht für die Technik, die trotzdem geht?',
        optionen: ['Symbol X', 'Symbol Y'],
        erwartet: 'Symbol X',
      },
    ],
    loesung: [
      '**Buchse 1:** fast quadratisch, acht Kontakte, Aussparung für die Rastnase: **RJ45**. Hier steckst du das Netzwerkkabel ein.',
      '**Buchse 2:** beide Enden rund: **USB-C**. **Buchse 3:** Rechteck mit geraden Ecken: **USB-A**.',
      '**Buchse 4:** drei Stifte, zwei schräge Ecken: **Kaltgerätebuchse** für den Strom.',
      '**Symbol X** ist das eckige B von **Bluetooth**, **Symbol Y** der Fächer für **WLAN**.',
      'Bluetooth verbindet Geräte in der Nähe **direkt** miteinander. Für WLAN fehlt auf dem Markt das Netz.',
    ],
  },
  {
    id: 'h4-3',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4'],
    titel: 'Drei Bildschirme für die Pistenwacht',
    text: 'In einem Skigebiet soll ein PC drei Bildschirme mit Pistenplan, Wetter und Lawinenlage versorgen. Du siehst vier Buchsen an der Rückseite des PCs. Die drei Bildschirme sollen in einer Kette hintereinander hängen (Daisy Chaining). PC und Bildschirme sind dafür geeignet.',
    buchsen: ['dvi', 'hdmi', 'displayport', 'usb-a'],
    felder: [
      name(1, 'DVI'),
      name(2, 'HDMI'),
      name(3, 'DisplayPort'),
      name(4, 'USB-A'),
      { id: 'k', label: 'An welcher Buchse des PCs beginnt die Kette?', optionen: OPT_NR, erwartet: 'Buchse 3' },
      {
        id: 't',
        label: 'Welche Technik müssen PC und Bildschirme dafür unterstützen?',
        optionen: ['Hyperthreading', 'Multi-Stream Transport (MST)', 'Power over Ethernet (PoE)', 'Secure Boot'],
        erwartet: 'Multi-Stream Transport (MST)',
      },
      { id: 'z', label: 'Wie viele Bildkabel stecken am Ende direkt im PC?', typ: 'zahl', erwartet: 1, stellen: 0 },
      {
        id: 'a',
        label: 'Welcher Bildschirm braucht keinen Ausgang für ein weiteres Bildkabel?',
        optionen: ['der erste', 'der mittlere', 'der letzte', 'Alle drei brauchen einen.'],
        erwartet: 'der letzte',
      },
    ],
    probe: () => {
      const kabel = [
        ['PC', 1],
        [1, 2],
        [2, 3],
      ];
      return { z: kabel.filter(([von]) => von === 'PC').length };
    },
    loesung: [
      '**Buchse 1:** breit, drei Reihen kleiner Löcher, ein flacher Schlitz und zwei Schraubbuchsen: **DVI**.',
      '**Buchse 2** hat zwei schräge Ecken: **HDMI**. **Buchse 3** hat nur eine: **DisplayPort**. **Buchse 4** ist ein Rechteck mit geraden Ecken: **USB-A**.',
      'Die Kette geht über **DisplayPort** (oder Thunderbolt). HDMI, DVI und USB-A eignen sich dafür nicht.',
      'Nötig ist **MST** an PC und Bildschirmen: Mehrere Bildsignale laufen durch ein Kabel.',
      'Im PC steckt nur **ein** Kabel: PC → Bildschirm 1 → Bildschirm 2 → Bildschirm 3.',
      'Der **letzte** Bildschirm gibt nichts mehr weiter und braucht deshalb keinen Ausgang.',
    ],
  },
  {
    id: 'h4-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K1', 'K2'],
    titel: 'Monitore am Regiepult',
    text: 'Am Regiepult eines Stadttheaters soll ein PC drei Monitore versorgen. Seine Rückseite hat vier Anschlüsse, siehe Bild. **Neben Buchse 3 ist ein Blitz aufgedruckt.** In einer Anleitung lesen Sie:\n„With daisy chaining, one port on the computer feeds all displays. The first display is plugged into the computer, every further display into the one before it. The computer and the displays have to support Multi-Stream Transport (MST), either over DisplayPort or over Thunderbolt.“\na) Nennen Sie einen Vorteil dieser Verbindungsart.\nb) Erläutern Sie die technische Voraussetzung dafür.\nc) Geben Sie Nummer und Namen der Buchse an, an der die Monitorkette hier beginnt. Nennen Sie das Merkmal, an dem Sie diese Buchse erkennen.\nd) Zeichnen Sie eine Skizze mit PC und drei Monitoren und tragen Sie die Kabel ein.',
    buchsen: ['hdmi', 'usb-a', 'usb-c', 'rj45'],
    musterText:
      'a) Der Verkabelungsaufwand ist gering, und das Regiepult bleibt aufgeräumt.\nb) Der PC und die Monitore müssen Multi-Stream Transport (MST) unterstützen. Das geht über DisplayPort oder über Thunderbolt.\nc) Buchse 3, Thunderbolt. Sie hat die Form von USB-C, und daneben ist ein Blitz aufgedruckt.\nd) Skizze: PC (Buchse 3) → Monitor 1 → Monitor 2 → Monitor 3',
    pruefliste: [
      'a) Ein Vorteil, z. B. **geringer Verkabelungsaufwand**, aufgeräumter Arbeitsplatz oder nur eine belegte Buchse am PC',
      'b) **MST** (Multi-Stream Transport) genannt',
      'b) Es muss am **PC und an den Monitoren** unterstützt werden',
      'b) Es läuft über **DisplayPort oder Thunderbolt**',
      'c) **Buchse 3, Thunderbolt**',
      'c) Merkmal: der **Blitz** neben der Buchse',
      'd) Vom PC führt **genau ein Kabel** zu Monitor 1',
      'd) Von dort geht es **von Monitor zu Monitor** weiter: 1 → 2 → 3',
    ],
    hinweise: 'Buchse 1 ist HDMI und eignet sich nicht für die Kette. Bei c) zählt auch „USB-C mit Thunderbolt“. Nur „USB-C“ reicht nicht, denn nicht jede USB-C-Buchse kann das.',
  },
  {
    id: 'h4-5',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Notebooks und Monitore im Reisebüro',
    text: 'Ein Reisebüro kauft neue Notebooks mit USB-C. Die alten Geräte hatten nur rechteckige USB-3-Buchsen (USB-A).\na) Nennen Sie zwei Vorteile von USB-C gegenüber dem bisherigen Anschluss.\nb) Ein Kollege sagt: „Mein neuer USB-Stick hat einen USB-C-Stecker. Also ist er auf jeden Fall schneller als mein alter.“ Beurteilen Sie die Aussage und begründen Sie Ihr Urteil.\nc) An einem PC mit einer DisplayPort-Buchse sollen zwei Monitore in einer Kette hängen. PC und Monitore unterstützen MST. Monitor „Links“ hat nur einen DisplayPort-Eingang. Monitor „Rechts“ hat einen DisplayPort-Eingang und einen DisplayPort-Ausgang. Der Kollege hat „Links“ an den PC angeschlossen und kommt nicht weiter. Erklären Sie das Problem und beschreiben Sie, wie die beiden Kabel richtig verlaufen.',
    musterText:
      'a) USB-C ist beidseitig steckbar, und eine höhere Stromversorgung ist möglich.\nb) Das stimmt so nicht. USB-C ist nur die Form des Steckers. Wie schnell der Stick ist, hängt von der USB-Version ab.\nc) Der Monitor „Links“ hat keinen Ausgang und kann das Signal nicht weitergeben. Er muss am Ende der Kette stehen. Ein Kabel führt vom PC zum Eingang von „Rechts“, ein zweites vom Ausgang von „Rechts“ zum Eingang von „Links“.',
    pruefliste: [
      'a) **Erster** Vorteil, z. B. beidseitig steckbar, höhere Datenrate, höhere Stromversorgung',
      'a) **Zweiter, anderer** Vorteil',
      'b) Urteil: Die Aussage stimmt **so nicht**',
      'b) Grund: USB-C ist nur die **Form**, oder: Das Tempo hängt von der **USB-Version** ab',
      'c) Problem: „Links“ hat **keinen Ausgang** und gibt das Signal nicht weiter',
      'c) Erstes Kabel: PC → **„Rechts“**',
      'c) Zweites Kabel: „Rechts“ → **„Links“**',
    ],
    hinweise: 'Bei a) zählt auch, dass USB-C je nach Gerät das Bild überträgt oder dass die Buchse kleiner ist. „Neuer“ oder „moderner“ zählt nicht. Bei b) reicht als Grund auch ein Beispiel: Manche Sticks mit USB-C schaffen nur USB 2.0.',
  },
  {
    id: 'h4-6',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K1'],
    titel: 'Vier Monitore im Tonstudio',
    text: 'In einem Tonstudio stehen vier gebrauchte Monitore. Der PC hat zwei Bildausgänge: DisplayPort mit MST und HDMI. Du willst möglichst viele Monitore in **einer** Kette betreiben. Adapter sollst du nicht verwenden.',
    tabelle: {
      kopf: ['Monitor', 'Eingänge', 'Ausgang', 'MST'],
      zeilen: MONITORE.map((m) => [m.name, m.ein.join(', '), m.aus ?? 'keiner', m.mst ? 'ja' : 'nein']),
    },
    felder: [
      { id: 'n', label: 'Wie viele der vier Monitore passen in die Kette?', typ: 'zahl', erwartet: 3, stellen: 0, einheit: 'Monitore' },
      { id: 'e', label: 'Welcher Monitor muss am Ende der Kette stehen?', optionen: ['Monitor A', 'Monitor B', 'Monitor C', 'Monitor D'], erwartet: 'Monitor A' },
      {
        id: 'w',
        label: 'Warum passt Monitor C nicht in die Kette?',
        optionen: ['Er hat zu viele Eingänge.', 'Er hat keinen passenden Eingang und kein MST.', 'Er braucht ein eigenes Netzteil.', 'Er müsste an erster Stelle stehen, und die ist besetzt.'],
        erwartet: 'Er hat keinen passenden Eingang und kein MST.',
      },
      { id: 'c', label: 'Monitor C soll trotzdem ein Bild vom PC bekommen. Mit welchem Kabel schließt du ihn direkt an?', optionen: ['DisplayPort', 'DVI', 'HDMI', 'USB-C'], erwartet: 'HDMI' },
      { id: 'p', label: 'Wie viele Bildkabel stecken dann insgesamt im PC?', typ: 'zahl', erwartet: 2, stellen: 0 },
      {
        id: 'f',
        label: 'Woran erkennst du am PC die Buchse, an der die Kette beginnt?',
        optionen: ['breit, drei Reihen kleiner Löcher', 'flach, links und rechts je eine schräge Ecke', 'flach, nur eine Ecke ist schräg', 'klein, beide Enden ganz rund'],
        erwartet: 'flach, nur eine Ecke ist schräg',
      },
    ],
    probe: () => {
      const passt = MONITORE.filter((m) => m.mst && m.ein.includes('DisplayPort'));
      const ohneAusgang = passt.filter((m) => !m.aus).length; // höchstens einer, und der steht am Ende
      const kette = passt.length - Math.max(0, ohneAusgang - 1);
      const einzeln = MONITORE.filter((m) => !passt.includes(m) && m.ein.includes('HDMI')).length;
      return { n: kette, p: 1 + einzeln };
    },
    loesung: [
      'Für diese Kette braucht ein Monitor einen Eingang für **DisplayPort** und **MST**. Das haben A, B und D, also **3 Monitore**.',
      '**Monitor A** hat keinen Ausgang. Er kann nichts weitergeben und muss **am Ende** stehen: PC → B → D → A oder PC → D → B → A.',
      '**Monitor C** hat nur HDMI und DVI und kein MST. Darüber geht Daisy Chaining nicht.',
      'Der PC hat noch einen **HDMI**-Ausgang frei. Daran hängt Monitor C allein.',
      'Im PC stecken dann **2** Kabel: DisplayPort für die Kette, HDMI für Monitor C.',
      'DisplayPort hat nur **eine** schräge Ecke. Zwei schräge Ecken hätte HDMI.',
    ],
  },
  {
    id: 'h4-7',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Anschlussplan für den Vereins-PC',
    text: 'Ein Ruderclub hat einen neuen PC. Für den Ordner im Büro beschriften Sie die Anschlüsse. Im Bild sehen Sie vier davon.\na) Nennen Sie die Bezeichnungen der Buchsen 1 bis 4.\nb) Eine weitere, rechteckige USB-Buchse ist mit „BIOS“ gekennzeichnet. Beschreiben Sie, wozu diese Buchse dient.\nc) Auf der Verpackung eines Verteilers ist ein Zeichen: ein Stiel, der sich in drei Äste teilt. An den Spitzen sitzen ein Pfeil, ein Kreis und ein Quadrat. Nennen Sie, wofür es steht.\nd) Nennen Sie zwei Vorteile von Buchse 3 gegenüber einer rechteckigen USB-3-Buchse.',
    buchsen: ['displayport', 'dvi', 'usb-c', 'hdmi'],
    musterText:
      'a) 1: DisplayPort, 2: DVI, 3: USB-C, 4: HDMI\nb) Über diese Buchse wird ein Update für BIOS/UEFI von einem USB-Stick eingespielt.\nc) Das Zeichen steht für USB.\nd) Der Stecker passt in beiden Richtungen, und es ist eine höhere Datenrate möglich.',
    pruefliste: [
      'a) Buchse 1: **DisplayPort**',
      'a) Buchse 2: **DVI**',
      'a) Buchse 3: **USB-C** (auch richtig: USB Typ C)',
      'a) Buchse 4: **HDMI**',
      'b) Für das **Update von BIOS/UEFI**',
      'c) **USB**',
      'd) **Erster** Vorteil, z. B. beidseitig steckbar, höhere Datenrate, höhere Stromversorgung',
      'd) **Zweiter, anderer** Vorteil',
    ],
    hinweise: 'Buchse 1 und 4 vertauscht? Zähl die schrägen Ecken: Eine ist DisplayPort, zwei sind HDMI. Bei a) reicht „USB“ allein nicht, der Typ gehört dazu.',
  },
  {
    id: 'h4-8',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1', 'K3'],
    titel: 'Zeichen auf gebrauchten Geräten',
    text: 'In einem Repair-Café liegen gebrauchte Geräte. Ein Helfer hat die Zeichen darauf beschrieben. Ordne sie zu.',
    tabelle: {
      kopf: ['', 'Gerät', 'Zeichen'],
      zeilen: [
        ['A', 'Notebook', 'Blitz neben einer kleinen Buchse mit runden Enden, laut Datenblatt für Daten, Bild und Strom'],
        ['B', 'Kopfhörer ohne Kabel', 'kantiger Buchstabe mit zwei spitzen Zacken nach rechts'],
        ['C', 'Verteiler', 'Gabel mit drei Ästen, an den Spitzen Pfeil, Kreis und Quadrat'],
        ['D', 'Router', 'mehrere Bögen übereinander, darunter ein Punkt'],
        ['E', 'PC, Rückseite', 'Aufdruck „BIOS“ über einer USB-Buchse'],
        ['F', 'Powerbank', 'Blitz neben einem flachen Rechteck mit geraden Ecken, laut Anleitung nur zum Laden'],
      ],
    },
    felder: [
      { id: 'a', label: 'Zeichen A steht für …', optionen: OPT_SYMBOL, erwartet: 'Thunderbolt' },
      { id: 'b', label: 'Zeichen B steht für …', optionen: OPT_SYMBOL, erwartet: 'Bluetooth' },
      { id: 'c', label: 'Zeichen C steht für …', optionen: OPT_SYMBOL, erwartet: 'USB' },
      { id: 'd', label: 'Zeichen D steht für …', optionen: OPT_SYMBOL, erwartet: 'WLAN' },
      {
        id: 'e',
        label: 'Was ist das Besondere an der Buchse bei E?',
        optionen: [
          'Nur dort funktioniert die Tastatur.',
          'Dort wird ein Passwort für den Start gespeichert.',
          'Von dort aktualisiert man das UEFI mit einem Stick.',
          'Dort schließt man ein zweites Netzteil an.',
        ],
        erwartet: 'Von dort aktualisiert man das UEFI mit einem Stick.',
      },
      { id: 'f', label: 'Was für eine Buchse hat F?', optionen: ['HDMI', 'RJ45', 'USB-A', 'USB-C'], erwartet: 'USB-A' },
      {
        id: 'g',
        label: 'Ein Gast sagt zu F: „Da ist ein Blitz, also kann ich einen Monitor anschließen.“ Was antwortest du?',
        optionen: [
          'Stimmt, ein Blitz bedeutet immer, dass auch ein Bild übertragen wird.',
          'Stimmt, aber nur mit einem HDMI-Kabel.',
          'Nein, dafür muss die Powerbank erst voll geladen sein.',
          'Nein, hier zeigt der Blitz nur, dass man laden kann.',
        ],
        erwartet: 'Nein, hier zeigt der Blitz nur, dass man laden kann.',
      },
      {
        id: 'h',
        label: 'Welchen Vorteil hat die Buchse von A gegenüber der von F auf jeden Fall?',
        optionen: ['Der Stecker passt in beiden Richtungen.', 'Der Stecker wird festgeschraubt.', 'Sie überträgt ohne Kabel.', 'Sie passt auch für alte, rechteckige Stecker.'],
        erwartet: 'Der Stecker passt in beiden Richtungen.',
      },
    ],
    loesung: [
      '**A:** Blitz, dazu eine Buchse in USB-C-Form für Daten, Bild und Strom: **Thunderbolt**.',
      '**B:** das kantige B von **Bluetooth**. **C:** der Dreizack von **USB**. **D:** der Fächer für **WLAN**.',
      '**E:** Mit einem USB-Stick an dieser Buchse wird **BIOS/UEFI aktualisiert**.',
      '**F:** Ein flaches Rechteck mit geraden Ecken ist **USB-A**. Der Blitz heißt hier nur: **laden**.',
      'Thunderbolt nutzt hier die Form von USB-C. Der Stecker ist **beidseitig steckbar**, der von USB-A nicht.',
    ],
  },
  {
    id: 'h4-9',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K1'],
    titel: 'Kabel für die Abfahrtsanzeige',
    text: 'An einem Busbahnhof hängen **vier Bildschirme** in einer Reihe. Sie zeigen verschiedene Abfahrten und bekommen ihr Bild vom selben PC. Vom PC zum ersten Bildschirm sind es **1,5 m**, von jedem Bildschirm zum nächsten **0,5 m**. Alle Kabel laufen an derselben Wand entlang.\nVariante 1: Jeder Bildschirm hat ein eigenes Kabel zum PC. Variante 2: Daisy Chaining. PC und Bildschirme unterstützen es.',
    felder: [
      { id: 'a', label: 'Variante 1: Länge aller Kabel zusammen', typ: 'zahl', erwartet: 9, stellen: 1, einheit: 'm' },
      { id: 'b', label: 'Variante 1: belegte Bildausgänge am PC', typ: 'zahl', erwartet: 4, stellen: 0 },
      { id: 'c', label: 'Variante 2: Länge aller Kabel zusammen', typ: 'zahl', erwartet: 3, stellen: 1, einheit: 'm' },
      { id: 'd', label: 'Variante 2: belegte Bildausgänge am PC', typ: 'zahl', erwartet: 1, stellen: 0 },
      { id: 'e', label: 'Welche Bildschirme brauchen bei Variante 2 einen Bildausgang?', optionen: ['nur der erste', 'nur der letzte', 'alle außer dem letzten', 'alle vier'], erwartet: 'alle außer dem letzten' },
      {
        id: 'f',
        label: 'Am PC sind Buchsen mit diesen Formen frei. An welcher kann Variante 2 beginnen?',
        optionen: ['fast quadratisch mit acht Kontakten', 'flach und breit, eine einzige Ecke ist schräg', 'flach und breit, zwei Ecken sind schräg', 'flaches Rechteck mit geraden Ecken'],
        erwartet: 'flach und breit, eine einzige Ecke ist schräg',
      },
    ],
    loesung: [
      'Variante 1: Der erste Bildschirm braucht 1,5 m, jeder weitere 0,5 m mehr: 1,5 m + 2,0 m + 2,5 m + 3,0 m = **9,0 m**. Am PC sind **4** Ausgänge belegt.',
      'Variante 2: einmal 1,5 m vom PC zum ersten Bildschirm, dann dreimal 0,5 m: 1,5 m + 0,5 m + 0,5 m + 0,5 m = **3,0 m**. Am PC ist nur **1** Ausgang belegt.',
      'Das ist der Vorteil der Kette: **geringer Verkabelungsaufwand**.',
      'Jeder Bildschirm **außer dem letzten** gibt das Signal weiter und braucht dafür einen Ausgang.',
      'Eine einzige schräge Ecke hat **DisplayPort**. Die anderen sind RJ45, HDMI und USB-A, darüber geht Daisy Chaining nicht.',
    ],
    probe: () => {
      const bis = Array.from({ length: WEG.anzahl }, (_, i) => WEG.erster + i * WEG.abstand);
      const strecken = bis.map((x, i) => (i === 0 ? x : x - bis[i - 1]));
      const summe = (l) => l.reduce((s, x) => s + x, 0);
      return { a: summe(bis), b: bis.length, c: summe(strecken), d: strecken.filter((_, i) => i === 0).length };
    },
  },
];
