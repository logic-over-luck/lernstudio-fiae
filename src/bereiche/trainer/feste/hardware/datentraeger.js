// Feste Aufgaben zu H2 (AP1-17-1-2). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
import { euro, runde, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-17-1-2';
const RAUM = ['AP1'];

const OPT_LW = ['Laufwerk 1', 'Laufwerk 2', 'Laufwerk 3', 'Laufwerk 4'];
const OPT_KAUF = ['HDD, 3,5 Zoll, 12 TB', 'M.2-SSD mit NVMe, 2 TB', 'mehr Arbeitsspeicher', 'SATA-SSD, 2,5 Zoll, 1 TB'];

// h2-4: [Größe in TB, Preis in €] und benötigter Platz in TB
const HDD = [8, 172];
const SSD = [4, 262];
const PLATZ = 17;

// h2-5: Uhrzeiten in Minuten
const GESPEICHERT = 10 * 60 + 15;
const AUSFALL = 10 * 60 + 52;

export default [
  {
    id: 'h2-1',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K4'],
    titel: 'Notebooks der Rettungshundestaffel',
    text: 'Eine Rettungshundestaffel hat in ihren Notebooks noch HDDs. Die Notebooks fahren im Geländewagen mit und laufen im Einsatz stundenlang mit Akku. Sie schlagen vor, die HDDs durch SSDs zu ersetzen.\na) Nennen Sie drei Vorteile einer SSD gegenüber einer HDD.\nb) Vergleichen Sie, wie eine HDD und eine SSD Daten speichern.\nc) Im Vereinsheim liegen 30 TB alte Suchvideos. Sie werden aufbewahrt, aber kaum angesehen. Empfehlen Sie dafür SSDs oder HDDs. Begründen Sie die Empfehlung mit dem Preis und mit der Nutzung.',
    musterText: 'a) Eine SSD liest und schreibt schneller. Sie verträgt Erschütterungen, zum Beispiel im Geländewagen. Sie braucht weniger Energie, sodass der Akku länger hält.\nb) In einer HDD drehen sich Magnetscheiben, und ein Schreib-/Lesekopf bewegt sich darüber. Eine SSD speichert in Chips und hat keine beweglichen Teile.\nc) Ich empfehle HDDs. Sie kosten je Terabyte weniger, das zählt bei 30 TB. Die Videos werden selten angesehen, deshalb ist hohe Geschwindigkeit nicht nötig.',
    pruefliste: [
      'a) **Erster** Vorteil, z. B. **schneller**',
      'a) **Zweiter, anderer** Vorteil, z. B. verträgt **Erschütterungen**',
      'a) **Dritter, anderer** Vorteil, z. B. weniger **Energie**, lautlos, kompakt',
      'b) HDD: **drehende Magnetscheiben** (mit beweglichem Kopf)',
      'b) SSD: **Speicherchips**, nichts bewegt sich',
      'c) Empfehlung: **HDDs**',
      'c) Preis: HDDs kosten **je Terabyte weniger**',
      'c) Nutzung: Die Videos werden **selten** gebraucht, Geschwindigkeit ist nicht wichtig',
    ],
    hinweise: '„Schneller“ und „das Notebook startet schneller“ sind derselbe Vorteil und zählen bei a) nur einmal. Auch „robuster“ und „keine beweglichen Teile“ gehören zusammen.',
  },
  {
    id: 'h2-2',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Drei SSDs für die Kaffeerösterei',
    text: 'Eine Kaffeerösterei stellt einen PC für Werbefilme zusammen. Das Mainboard hat **einen** M.2-Steckplatz, der NVMe und SATA unterstützt, und vier freie SATA-Anschlüsse. Drei SSDs stehen zur Wahl, siehe Tabelle.\na) Nennen Sie einen Vorteil und einen Nachteil von Modell 1 gegenüber Modell 2.\nb) Ein Kollege sagt: „Modell 3 ist auch eine M.2-SSD, also ist es so schnell wie Modell 1.“ Berichtigen Sie die Aussage. Erklären Sie dabei, was M.2 und was NVMe bedeutet.\nc) Täglich werden sehr große Filmdateien geladen und gespeichert. Die Geschwindigkeit ist wichtiger als der Preis. Wählen Sie ein Modell und begründen Sie die Wahl mit einem Wert aus der Tabelle.\nd) Ihre SSD aus c) ist eingebaut. Nun soll eine zweite dazukommen. Nennen Sie das Modell, das noch passt, und begründen Sie das.',
    tabelle: {
      kopf: ['', 'Modell 1', 'Modell 2', 'Modell 3'],
      zeilen: [
        ['Bauform', 'M.2', '2,5 Zoll', 'M.2'],
        ['Übertragung', 'NVMe', 'SATA', 'SATA'],
        ['Größe', '1 TB', '1 TB', '1 TB'],
        ['Lesen', '5.000 MB/s', '550 MB/s', '550 MB/s'],
        ['Preis', '94 €', '71 €', '76 €'],
      ],
    },
    musterText: 'a) Vorteil: Modell 1 ist viel schneller. Nachteil: Modell 1 ist teurer.\nb) Das stimmt nicht. Modell 3 überträgt über SATA und schafft nur 550 MB/s, so viel wie Modell 2. M.2 ist nur die Bauform: Die SSD steckt direkt auf dem Mainboard. NVMe ist das schnelle Protokoll über PCI Express.\nc) Ich wähle Modell 1. Es liest mit 5.000 MB/s, die beiden anderen nur mit 550 MB/s.\nd) Modell 2. Der einzige M.2-Steckplatz ist schon belegt, SATA-Anschlüsse sind noch frei.',
    pruefliste: [
      'a) Vorteil, z. B. **schneller** oder kompakt und ohne Kabel',
      'a) Nachteil, z. B. **teurer** oder nur ein Steckplatz dafür vorhanden',
      'b) Modell 3 ist **nicht so schnell**, denn es nutzt **SATA**',
      'b) M.2 ist die **Bauform**',
      'b) NVMe ist das **Protokoll** (die Art der Übertragung)',
      'c) **Modell 1** wegen der Leserate von **5.000 MB/s**',
      'd) **Modell 2**',
      'd) Grund: Der **M.2-Steckplatz ist belegt**, SATA-Anschlüsse sind frei',
    ],
    hinweise: 'Lies bei jeder SSD zwei Zeilen: Die Bauform sagt, wo sie hineinpasst. Die Übertragung sagt, wie schnell sie sein kann.',
  },
  {
    id: 'h2-3',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K2'],
    titel: 'Laufwerke beim Drehorgelbauer',
    text: 'Ein Drehorgelbauer hat vier gebrauchte Laufwerke in der Schublade. Du sollst sie sinnvoll verteilen.',
    tabelle: {
      kopf: ['', 'Technik', 'Bauform', 'Übertragung'],
      zeilen: [
        ['Laufwerk 1', 'Speicherchips', '2,5 Zoll', 'SATA'],
        ['Laufwerk 2', 'drehende Scheiben', '3,5 Zoll', 'SATA'],
        ['Laufwerk 3', 'Speicherchips', 'M.2', 'SATA'],
        ['Laufwerk 4', 'Speicherchips', 'M.2', 'NVMe'],
      ],
    },
    felder: [
      { id: 'a', label: 'Welches Laufwerk ist eine HDD?', optionen: OPT_LW, erwartet: 'Laufwerk 2' },
      { id: 'b', label: 'Welches Laufwerk ist wahrscheinlich mit Abstand das schnellste?', optionen: OPT_LW, erwartet: 'Laufwerk 4' },
      { id: 'c', label: 'Welches steckt man direkt auf das Mainboard, obwohl es nicht schneller ist als eine SSD am SATA-Kabel?', optionen: OPT_LW, erwartet: 'Laufwerk 3' },
      { id: 'd', label: 'Ein PC hat keinen M.2-Steckplatz, nur SATA-Anschlüsse. Er steht im Vorführraum und soll lautlos arbeiten. Welches Laufwerk nimmst du?', optionen: OPT_LW, erwartet: 'Laufwerk 1' },
      {
        id: 'e',
        label: 'Laufwerk 2 fällt im Betrieb vom Tisch. Warum sind die Daten in Gefahr?',
        optionen: [
          'Die Speicherchips verlieren beim Aufprall ihre Ladung.',
          'Das Protokoll NVMe bricht die Übertragung ab.',
          'Ohne Strom löscht sich das Laufwerk selbst.',
          'Der bewegliche Kopf kann die drehende Scheibe beschädigen.',
        ],
        erwartet: 'Der bewegliche Kopf kann die drehende Scheibe beschädigen.',
      },
      { id: 'f', label: 'Was beschreibt die Angabe M.2?', optionen: ['die Bauform', 'die Speichergröße', 'das Protokoll', 'die Drehzahl'], erwartet: 'die Bauform' },
      { id: 'g', label: 'Was beschreibt die Angabe NVMe?', optionen: ['den Hersteller', 'die Bauform', 'das Protokoll', 'die Speichergröße'], erwartet: 'das Protokoll' },
    ],
    loesung: [
      'Drehende Scheiben gibt es nur in der **HDD**, das ist Laufwerk 2. Die drei anderen sind SSDs.',
      'Am schnellsten ist die SSD mit **NVMe**, also Laufwerk 4.',
      'Laufwerk 3 hat die Bauform M.2, überträgt aber über **SATA**. Deshalb ist es nicht schneller als Laufwerk 1.',
      'Für den Vorführraum bleibt Laufwerk 1: Es hat einen SATA-Anschluss und keine beweglichen Teile. Laufwerk 2 passt auch an SATA, ist aber zu hören.',
      'In der HDD schwebt der **Kopf** dicht über der drehenden Scheibe. Ein Stoß kann sie beschädigen. Eine SSD verträgt so etwas besser.',
      '**M.2** ist die Bauform, **NVMe** das Protokoll.',
    ],
  },
  {
    id: 'h2-4',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K2'],
    titel: 'Wildkameras im Naturpark',
    text: `Ein Naturpark bewahrt die Bilder seiner Wildkameras auf. Er braucht **${PLATZ} TB** Platz. Die Bilder werden einmal im Jahr ausgewertet, dabei hat niemand Eile. Der Speicher steht fest in einem Kellerraum. Zur Wahl stehen zwei Laufwerke, siehe Tabelle. Alle Laufwerke sind von derselben Sorte, eine Reserve für Ausfälle wird hier nicht eingeplant.`,
    tabelle: {
      kopf: ['', 'Größe', 'Preis je Stück'],
      zeilen: [
        ['HDD', `${HDD[0]} TB`, `${HDD[1]} €`],
        ['SSD', `${SSD[0]} TB`, `${SSD[1]} €`],
      ],
    },
    felder: [
      euro('a', 'Preis je TB bei der HDD', 21.5),
      euro('b', 'Preis je TB bei der SSD', 65.5),
      zahl('c', 'Wie viele HDDs sind nötig?', 3, 0, 'Stück'),
      zahl('d', 'Wie viele SSDs wären nötig?', 5, 0, 'Stück'),
      euro('e', 'Wie viel kosten die HDDs weniger als die SSDs?', 794),
      wahl(
        'f',
        'Welche Begründung passt zum Fall?',
        [
          'SSD, weil sie im Keller weniger Erschütterungen aushalten muss.',
          'SSD, weil HDDs ihre Daten ohne Strom verlieren.',
          'HDD, weil sie je TB weniger kostet und Geschwindigkeit hier nicht wichtig ist.',
          'HDD, weil sie schneller liest und die Auswertung dann kürzer dauert.',
        ],
        'HDD, weil sie je TB weniger kostet und Geschwindigkeit hier nicht wichtig ist.',
      ),
      wahl('g', 'Die Ranger nehmen Notebooks mit ins Gelände. Welche Eigenschaft spricht dort für eine SSD?', ['Sie ist je TB günstiger.', 'Sie verträgt Erschütterungen.', 'Sie braucht keine Datensicherung.', 'Sie ersetzt den Arbeitsspeicher.'], 'Sie verträgt Erschütterungen.'),
    ],
    loesung: [
      'HDD: 172 € ÷ 8 = **21,50 €** je TB. SSD: 262 € ÷ 4 = **65,50 €** je TB.',
      'HDDs: 17 ÷ 8 = 2,125, aufgerundet **3** Stück. SSDs: 17 ÷ 4 = 4,25, aufgerundet **5** Stück. Halbe Laufwerke gibt es nicht, und zwei HDDs hätten nur 16 TB.',
      'Kosten: 3 × 172 € = 516 € und 5 × 262 € = 1.310 €. Unterschied: 1.310 € − 516 € = **794 €**.',
      'Viel Platz, seltener Zugriff, fester Standort: Das spricht für die **HDD**. Schneller ist sie nicht, und ihre Daten behält sie auch ohne Strom.',
      'Im Gelände zählt anderes: Die **SSD** verträgt Stöße, weil sich in ihr nichts bewegt.',
    ],
    probe: () => {
      const c = Math.ceil(PLATZ / HDD[0]);
      const d = Math.ceil(PLATZ / SSD[0]);
      return { a: runde(HDD[1] / HDD[0], 2), b: runde(SSD[1] / SSD[0], 2), c, d, e: d * SSD[1] - c * HDD[1] };
    },
  },
  {
    id: 'h2-5',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Stromausfall im Hörspielstudio',
    text: 'In einem Hörspielstudio schneidet jemand eine Aufnahme am PC. Um 10:15 Uhr speichert er sie auf der SSD und arbeitet dann weiter. Um 10:52 Uhr fällt der Strom aus, der PC geht sofort aus. Das Schnittprogramm speichert nichts von selbst. Der PC wurde als „32 GB / 1 TB“ gekauft.',
    felder: [
      { id: 'a', label: 'Wie viele Minuten Arbeit sind verloren?', typ: 'zahl', erwartet: 37, stellen: 0, einheit: 'Minuten' },
      { id: 'b', label: 'Wo lagen die Änderungen, die verloren sind?', optionen: ['auf der SSD', 'im Arbeitsspeicher', 'im Netzteil', 'im UEFI'], erwartet: 'im Arbeitsspeicher' },
      {
        id: 'c',
        label: 'Warum ist die Fassung von 10:15 Uhr noch da?',
        optionen: ['Der Arbeitsspeicher hat sie beim Ausfall gerettet.', 'Der Prozessor merkt sich die letzte Datei.', 'Sie liegt auf der SSD, und die behält Daten ohne Strom.', 'Das UEFI legt beim Stromausfall schnell noch eine Kopie der Datei an.'],
        erwartet: 'Sie liegt auf der SSD, und die behält Daten ohne Strom.',
      },
      { id: 'd', label: 'Welche Angabe im Kaufvertrag meint den Speicher, der beim Ausfall leer wurde?', optionen: ['32 GB', '1 TB', 'beide zusammen', 'keine von beiden'], erwartet: '32 GB' },
      {
        id: 'e',
        label: 'Wäre mit einer HDD statt der SSD beim Stromausfall mehr verloren gegangen?',
        optionen: ['Ja, eine HDD ist flüchtig.', 'Ja, alles seit dem letzten Einschalten.', 'Nein, eine HDD speichert auch die offenen Programme.', 'Nein, auch eine HDD behält gespeicherte Dateien.'],
        erwartet: 'Nein, auch eine HDD behält gespeicherte Dateien.',
      },
      {
        id: 'f',
        label: 'Der PC steht im Aufnahmeraum. Warum ist die SSD dort trotzdem besser als eine HDD?',
        optionen: ['Sie arbeitet lautlos.', 'Sie kostet je Gigabyte weniger.', 'Sie ersetzt den Arbeitsspeicher.', 'Sie speichert Töne in besserer Qualität.'],
        erwartet: 'Sie arbeitet lautlos.',
      },
      {
        id: 'g',
        label: 'Für neue Aufnahmen ist kein Platz mehr. Was vergrößerst du?',
        optionen: ['den Arbeitsspeicher', 'den Cache', 'den Datenträger', 'die Grafikkarte'],
        erwartet: 'den Datenträger',
      },
      {
        id: 'h',
        label: 'Warum wird das Schnittprogramm beim Start in den Arbeitsspeicher geladen?',
        optionen: [
          'Damit es nach dem Ausschalten erhalten bleibt.',
          'Damit auf der SSD wieder Platz frei wird.',
          'Damit andere PCs im Netzwerk es nutzen können.',
          'Damit der Prozessor direkt und schnell darauf zugreifen kann.',
        ],
        erwartet: 'Damit der Prozessor direkt und schnell darauf zugreifen kann.',
      },
    ],
    probe: () => ({ a: AUSFALL - GESPEICHERT }),
    loesung: [
      'Von 10:15 bis 10:52 Uhr sind es **37 Minuten**. Diese Änderungen lagen nur im **Arbeitsspeicher**, und der ist **flüchtig**.',
      'Beim Speichern um 10:15 Uhr wurde die Aufnahme auf die **SSD** geschrieben. Datenträger sind **dauerhaft**, eine HDD genauso.',
      '„32 GB / 1 TB“: 32 GB ist der Arbeitsspeicher, 1 TB (1.000 GB) der Datenträger. Achte auf die Einheit: Die kleinere Menge ist der Arbeitsspeicher. Fehlt Platz für Dateien, brauchst du einen größeren Datenträger.',
      'In einer SSD bewegt sich nichts, deshalb ist sie **lautlos**.',
      'Beim Start wird ein Programm vom Datenträger in den Arbeitsspeicher **geladen**. Dort kann der Prozessor direkt damit arbeiten.',
    ],
  },
  {
    id: 'h2-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4'],
    titel: 'Beratung für eine Hochzeitsrednerin',
    text: 'Eine Hochzeitsrednerin sucht ein Notebook. Sie schreibt ihre Reden unterwegs im Zug und trägt das Gerät jeden Tag zu Kunden. Im Angebot steht: „16 GB, 512 GB, wahlweise SSD oder HDD“.\na) Erklären Sie ihr, was die beiden Angaben 16 GB und 512 GB bedeuten und wofür der jeweilige Speicher da ist.\nb) Bei ihrem alten Notebook war einmal plötzlich der Akku leer, und das Gerät ging aus. Danach fehlten ihr alle Sätze, die sie noch nicht gespeichert hatte. Erläutern Sie, warum das so war.\nc) Empfehlen Sie ihr SSD oder HDD. Begründen Sie die Empfehlung mit zwei Punkten, die zu ihrem Alltag passen.',
    musterText: 'a) 16 GB ist der Arbeitsspeicher. Er hält die Programme und Dateien bereit, mit denen sie gerade arbeitet. 512 GB ist der Datenträger. Dort bleiben Programme und gespeicherte Dateien auch dann, wenn das Notebook aus ist.\nb) Die neuen Sätze lagen nur im Arbeitsspeicher. Er ist flüchtig und verliert ohne Strom seinen Inhalt.\nc) Ich empfehle eine SSD. Sie verträgt Stöße, wenn das Notebook jeden Tag getragen wird. Außerdem braucht sie weniger Energie, sodass der Akku im Zug länger hält.',
    pruefliste: [
      'a) 16 GB ist der **Arbeitsspeicher**',
      'a) Aufgabe: Programme und Dateien, mit denen sie **gerade arbeitet**',
      'a) 512 GB ist der **Datenträger**, auch richtig: SSD oder HDD',
      'a) Aufgabe: Programme und Dateien **dauerhaft** behalten',
      'b) Der Text lag nur im Arbeitsspeicher, und der ist **ohne Strom leer** (flüchtig)',
      'c) Empfehlung: **SSD**',
      'c) **Erster** Grund aus ihrem Alltag, z. B. verträgt **Stöße**',
      'c) **Zweiter, anderer** Grund, z. B. **Akku** hält länger, startet schnell, leise im Zug',
    ],
    hinweise: 'Schreib so, dass eine Kundin ohne Fachwissen dich versteht. „SSD, weil sie besser ist“ ist kein Grund aus ihrem Alltag.',
  },
  {
    id: 'h2-7',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K3', 'K1'],
    titel: 'Vier Wünsche in der Sattlerei',
    text: 'Eine Sattlerei hat vier Wünsche an die IT. Für jeden gibt es genau eine passende Anschaffung, jede kommt einmal vor. Preis je TB: Die HDD ist am günstigsten.',
    tabelle: {
      kopf: ['Wunsch', 'Beschreibung'],
      zeilen: [
        ['A', 'Am Filmplatz werden täglich riesige Videodateien geladen. Es soll so schnell wie möglich gehen. Ein M.2-Steckplatz mit NVMe ist frei.'],
        ['B', 'Ein altes Notebook mit HDD soll schneller starten und Stöße besser vertragen. Es hat nur einen Platz für 2,5-Zoll-Laufwerke mit SATA.'],
        ['C', 'Rund 10 TB alte Aufnahmen kommen in einen PC im Lager. Sie werden kaum gebraucht, billig soll es sein.'],
        ['D', 'Am Büro-PC laufen viele Programme zugleich, dann stockt alles. Seine SSD ist halb leer.'],
      ],
    },
    felder: [
      { id: 'a', label: 'Wunsch A', optionen: OPT_KAUF, erwartet: 'M.2-SSD mit NVMe, 2 TB' },
      { id: 'b', label: 'Wunsch B', optionen: OPT_KAUF, erwartet: 'SATA-SSD, 2,5 Zoll, 1 TB' },
      { id: 'c', label: 'Wunsch C', optionen: OPT_KAUF, erwartet: 'HDD, 3,5 Zoll, 12 TB' },
      { id: 'd', label: 'Wunsch D', optionen: OPT_KAUF, erwartet: 'mehr Arbeitsspeicher' },
      {
        id: 'e',
        label: 'Warum hilft bei Wunsch B keine M.2-SSD?',
        optionen: ['Sie ist langsamer als die alte HDD.', 'Sie verträgt keine Stöße.', 'Das Notebook hat keinen Steckplatz dafür.', 'Sie verliert ohne Strom ihre Daten.'],
        erwartet: 'Das Notebook hat keinen Steckplatz dafür.',
      },
      {
        id: 'f',
        label: 'Bei Wunsch A liegt noch eine M.2-SSD mit SATA im Schrank. Warum nimmst du sie nicht?',
        optionen: ['M.2 und SATA schließen sich aus.', 'SATA ist viel langsamer als NVMe.', 'Mit SATA lassen sich keine Videos speichern.', 'Eine M.2-SSD braucht immer ein Kabel.'],
        erwartet: 'SATA ist viel langsamer als NVMe.',
      },
      {
        id: 'g',
        label: 'Warum löst bei Wunsch D eine größere SSD das Problem nicht?',
        optionen: [
          'Laufende Programme brauchen Platz im Arbeitsspeicher.',
          'Eine größere SSD ist immer langsamer.',
          'Programme laufen nur von einer HDD.',
          'Eine SSD kann nur Dateien speichern, aber keine Programme.',
        ],
        erwartet: 'Laufende Programme brauchen Platz im Arbeitsspeicher.',
      },
    ],
    loesung: [
      '**A:** Hier zählt nur Geschwindigkeit, und der Steckplatz kann **NVMe**. Die M.2-SSD mit SATA aus dem Schrank wäre viel langsamer.',
      '**B:** Das Notebook nimmt nur 2,5 Zoll mit SATA auf. Eine **SATA-SSD** ist trotzdem viel schneller als die alte HDD und verträgt Stöße.',
      '**C:** Viel Platz, kaum Zugriffe, kleiner Preis: **HDD**.',
      '**D:** Laufende Programme liegen im **Arbeitsspeicher**. Ist er voll, lagert das Betriebssystem auf den langsameren Datenträger aus, und alles stockt. Mehr Platz für Dateien ändert daran nichts.',
    ],
  },
];
