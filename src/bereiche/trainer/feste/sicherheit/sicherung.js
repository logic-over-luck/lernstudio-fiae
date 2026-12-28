// Feste Aufgaben zu D6 Datensicherung (AP1-13-2-3). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).

import { wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-13-2-3';
const RAUM = ['AP1'];

const OPT_321 = ['erfüllt', 'nicht erfüllt: zu wenige Kopien', 'nicht erfüllt: nur eine Art von Medium', 'nicht erfüllt: keine Kopie außer Haus'];
const OPT_WAS = ['Image', 'einzelne Dateien'];
const OPT_HILFE = ['das zweite Laufwerk mit demselben Inhalt (Redundanz)', 'die Sicherung aus der Zweigstelle', 'keines von beiden'];

export default [
  {
    id: 'd6-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K4'],
    titel: 'Wochenplan im Tonstudio',
    text: 'Ein Tonstudio macht jeden **Sonntagabend eine Vollsicherung**, am letzten Sonntag waren es **480 GB**. Von Montag bis Samstag kommen jeden Tag **15 GB neue Aufnahmen** dazu, alte werden nicht verändert oder gelöscht. Gesichert wird jeden Abend. Zu entscheiden ist, ob **differenziell** oder **inkrementell** gesichert wird.\nDer Server fällt am **Samstag früh** aus, bevor jemand gearbeitet hat.',
    felder: [
      zahl('a', 'Größe der differenziellen Sicherung am Freitagabend', 75, 0, 'GB'),
      zahl('b', 'Größe der inkrementellen Sicherung am Freitagabend', 15, 0, 'GB'),
      zahl('c', 'Differenziell: Wie viele Sicherungen brauchst du am Samstag zum Wiederherstellen (mit Vollsicherung)?', 2),
      zahl('d', 'Inkrementell: Wie viele Sicherungen brauchst du am Samstag zum Wiederherstellen (mit Vollsicherung)?', 6),
      zahl('e', 'Differenziell: Speicher für eine ganze Woche ohne Ausfall, alle Sicherungen von Sonntag bis Samstag zusammen', 795, 0, 'GB'),
      zahl('f', 'Inkrementell: Speicher für eine ganze Woche ohne Ausfall, alle Sicherungen von Sonntag bis Samstag zusammen', 570, 0, 'GB'),
      zahl('g', 'Angenommen, es gäbe nur die Vollsicherung vom Sonntag. Wie viel GB Aufnahmen wären am Samstag früh verloren?', 75, 0, 'GB'),
    ],
    loesung: [
      '**Differenziell** heißt seit der letzten Vollsicherung. Bis Freitagabend sind das fünf Tage: 5 × 15 = **75 GB**.',
      '**Inkrementell** heißt seit der letzten Sicherung. Das ist nur der Freitag: **15 GB**.',
      'Wiederherstellen differenziell: Sonntag und Freitag, also **2** Sicherungen.',
      'Wiederherstellen inkrementell: Sonntag und dazu Montag bis Freitag, also **6** Sicherungen.',
      'Woche differenziell: 480 + 15 + 30 + 45 + 60 + 75 + 90 = **795 GB**.',
      'Woche inkrementell: 480 + 6 × 15 = **570 GB**.',
      'Mit der Vollsicherung allein fehlt die Arbeit von Montag bis Freitag: 5 × 15 = **75 GB**. Eine Sicherung je Woche ist zu selten.',
    ],
    probe: () => {
      const voll = 480;
      const neu = 15;
      const tage = [1, 2, 3, 4, 5, 6]; // Montag bis Samstag
      const diff = tage.map((t) => t * neu);
      const inkr = tage.map(() => neu);
      const summe = (l) => l.reduce((x, y) => x + y, 0);
      const bisFreitag = tage.filter((t) => t <= 5);
      return { a: diff[4], b: inkr[4], c: 1 + 1, d: 1 + bisFreitag.length, e: voll + summe(diff), f: voll + summe(inkr), g: bisFreitag.length * neu };
    },
  },
  {
    id: 'd6-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Welche Bänder holst du aus dem Tresor?',
    text: 'Eine Großbäckerei arbeitet von Montag bis Freitag und sichert an jedem dieser Tage abends auf ein nummeriertes Magnetband, siehe Plan. Am **Donnerstagmittag** fällt der Server aus. Bestimme, welche Bänder gebraucht werden.',
    tabelle: {
      kopf: ['Band', 'Tag', 'Art der Sicherung'],
      zeilen: [
        ['1', 'Freitagabend', 'Vollsicherung'],
        ['2', 'Montagabend', 'je nach Verfahren'],
        ['3', 'Dienstagabend', 'je nach Verfahren'],
        ['4', 'Mittwochabend', 'je nach Verfahren'],
      ],
    },
    felder: [
      { id: 'a', label: 'Montag bis Mittwoch wurde **inkrementell** gesichert. Welche Bänder spielst du ein, und in welcher Reihenfolge?', optionen: ['nur 4', '1, dann 4', '4, dann 3, dann 2, dann 1', '1, dann 2, dann 3, dann 4'], erwartet: '1, dann 2, dann 3, dann 4' },
      { id: 'b', label: 'Montag bis Mittwoch wurde **differenziell** gesichert. Welche Bänder spielst du ein, und in welcher Reihenfolge?', optionen: ['nur 4', '1, dann 4', '4, dann 3, dann 2, dann 1', '1, dann 2, dann 3, dann 4'], erwartet: '1, dann 4' },
      { id: 'c', label: '**Inkrementell**, und Band 3 ist unlesbar. Welcher Stand lässt sich noch vollständig herstellen?', optionen: ['Freitagabend', 'Montagabend', 'Dienstagabend', 'Mittwochabend'], erwartet: 'Montagabend' },
      { id: 'd', label: '**Differenziell**, und Band 3 ist unlesbar. Bis zu welchem Stand kommst du?', optionen: ['Freitagabend', 'Montagabend', 'Dienstagabend', 'Mittwochabend'], erwartet: 'Mittwochabend' },
      {
        id: 'e',
        label: 'Welche Arbeit ist bei beiden Verfahren verloren, auch wenn alle Bänder in Ordnung sind?',
        optionen: ['die vom Montag', 'keine', 'die vom Donnerstagvormittag', 'die der ganzen Woche'],
        erwartet: 'die vom Donnerstagvormittag',
      },
      {
        id: 'f',
        label: 'Der Chef will jeden Abend dasselbe Band überschreiben, das spart Geld. Was spricht dagegen?',
        optionen: [
          'Ein Magnetband lässt sich nur einmal beschreiben.',
          'Es gibt nur noch den letzten Stand. Ein Fehler, der erst später auffällt, steckt dann auch in der Sicherung.',
          'Auf ein einzelnes Band passt keine Vollsicherung, man braucht dafür jedes Mal mehrere Bänder.',
          'Ein Band, das jeden Abend benutzt wird, lässt sich nicht verschlüsseln.',
        ],
        erwartet: 'Es gibt nur noch den letzten Stand. Ein Fehler, der erst später auffällt, steckt dann auch in der Sicherung.',
      },
    ],
    loesung: [
      '**Inkrementell:** Jedes Band enthält nur die Änderungen seit der Sicherung davor. Du brauchst die Vollsicherung und alle folgenden, der Reihe nach.',
      '**Differenziell:** Band 4 enthält alle Änderungen seit Freitag. Die Vollsicherung und Band 4 genügen.',
      'Fehlt inkrementell Band 3, fehlen die Änderungen vom Dienstag. Vollständig ist nur der Stand von **Montagabend**.',
      'Differenziell wird Band 3 gar nicht gebraucht. Der Stand von **Mittwochabend** bleibt möglich.',
      'Was nach der letzten Sicherung entstanden ist, steckt in keiner Sicherung. Das ist hier der **Donnerstagvormittag**.',
      'Mehrere Bänder in **fester Reihenfolge** bewahren ältere Stände auf. Mit nur einem Band ist jeder ältere Stand weg.',
    ],
  },
  {
    id: 'd6-3',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Sechs Platten auf der Ausgrabung',
    text: 'Ein Archäologie-Team sichert seine Funddaten jeden Abend als **Vollsicherung** auf eine von **sechs nummerierten Festplatten**. Am 1. Tag kommt Platte 1 dran, am 2. Tag Platte 2 und so weiter. Nach Platte 6 geht es wieder mit Platte 1 los. Dabei wird die alte Sicherung auf der Platte überschrieben. Eine Vollsicherung ist immer rund **380 GB** groß.',
    felder: [
      zahl('a', 'Welche Platte ist am 15. Tag dran?', 3),
      zahl('b', 'Der 15. Tag ist gesichert. Von welchem Tag ist der älteste Stand, der noch auf einer Platte liegt?', 10),
      zahl('c', 'Am 16. Tag fällt mittags auf: Im Lauf des 13. Tages wurden Fotos gelöscht. Welche Platte hat den jüngsten Stand, in dem die Fotos noch da sind?', 6),
      zahl('d', 'Wie viel GB liegen auf allen sechs Platten zusammen?', 2280, 0, 'GB'),
      zahl('e', 'Zum Vergleich: eine Vollsicherung mit 380 GB und danach fünf inkrementelle Sicherungen mit je 12 GB. Wie viel GB sind das zusammen?', 440, 0, 'GB'),
      wahl('f', 'Welchen Nachteil hätte der inkrementelle Plan aus der letzten Frage?', ['Es wird jeden Abend mehr gesichert als bei der Vollsicherung.', 'Die Platten lassen sich nicht mehr verschlüsseln.', 'Zum Wiederherstellen des letzten Standes braucht man alle sechs Sicherungen.', 'Ältere Stände gibt es dann nicht mehr.'], 'Zum Wiederherstellen des letzten Standes braucht man alle sechs Sicherungen.'),
    ],
    loesung: [
      'Nach 6 und 12 Tagen ist die Reihe durch. Tag 13 ist Platte 1, Tag 14 Platte 2, Tag 15 **Platte 3**.',
      'Sechs Platten halten die letzten sechs Stände: Tag 10, 11, 12, 13, 14 und 15. Der älteste ist von **Tag 10**.',
      'Gelöscht wurde am 13. Tag, bevor abends gesichert wurde. Den letzten guten Stand hat also Tag 12, und das ist **Platte 6**.',
      'Am 16. Tag ist mittags noch nicht gesichert. Platte 6 kommt erst am 18. Tag wieder dran.',
      '6 × 380 = **2.280 GB**.',
      '380 + 5 × 12 = **440 GB**. Inkrementell spart also viel Platz, zum Wiederherstellen braucht man aber die Vollsicherung und alle fünf inkrementellen.',
    ],
    probe: () => {
      const platteAm = (tag) => ((tag - 1) % 6) + 1;
      const stand = {}; // Platte → Tag der letzten Sicherung
      for (let tag = 1; tag <= 15; tag++) stand[platteAm(tag)] = tag;
      const gut = Object.entries(stand).filter(([, tag]) => tag < 13);
      const juengster = gut.reduce((x, y) => (y[1] > x[1] ? y : x));
      return { a: platteAm(15), b: Math.min(...Object.values(stand)), c: Number(juengster[0]), d: Object.keys(stand).length * 380, e: 380 + 5 * 12 };
    },
  },
  {
    id: 'd6-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Monatssicherung in der Fahrschule',
    text: 'Eine Fahrschule kopiert am **letzten Tag jedes Monats** alle Daten von der Festplatte des PCs auf einen USB-Stick. Der Stick bleibt das ganze Jahr über am PC im Büro stecken. Eine weitere Sicherung gibt es nicht.\na) Beschreiben Sie zwei Risiken dieser Datensicherung.\nb) Unterbreiten Sie der Fahrschule einen konkreten Verbesserungsvorschlag.\nc) Nach der 3-2-1-Regel fehlen dieser Datensicherung zwei Dinge. Nennen Sie beide.',
    musterText: 'a) Risiko 1: Es wird zu selten gesichert. Fällt der PC kurz vor Monatsende aus, ist die Arbeit von fast einem Monat verloren und muss mühsam nachgetragen werden.\nRisiko 2: Der Stick ist nicht vom PC getrennt. Ein Brand, ein Diebstahl oder Schadsoftware trifft Original und Sicherung zugleich.\nb) Die geänderten Daten werden täglich nach Feierabend auf eine externe Festplatte gesichert. Danach wird die Platte abgemeldet, abgezogen und an einem anderen Ort sicher aufbewahrt, z. B. in der Zweigstelle.\nc) Es fehlt die dritte Kopie, denn es gibt nur das Original und eine Sicherung. Außerdem fehlt eine Kopie außer Haus.',
    pruefliste: [
      'a) Erstes Risiko mit **Ursache**: zu seltene Sicherung oder fehlende Trennung vom PC',
      'a) Dazu die **Folge**, z. B. fast ein Monat Arbeit verloren',
      'a) Zweites, **anderes** Risiko mit Ursache und Folge',
      'b) Der Vorschlag nennt, **wie oft** gesichert wird, am besten täglich',
      'b) Der Vorschlag nennt, dass das Medium **getrennt vom PC an einem anderen Ort** liegt',
      'c) Es fehlt eine **dritte Kopie** (zweite Sicherung)',
      'c) Es fehlt eine Kopie **außer Haus**',
    ],
    hinweise: 'Als Risiko gilt auch: Es gibt nur einen Stick, also keinen älteren Stand. Oder: Die Wiederherstellung wurde nie getestet, falls du es als offene Frage beschreibst. Bei b) ist auch eine tägliche automatische Sicherung in die Cloud möglich. Zwei verschiedene Medien gibt es bei c) schon: Festplatte und USB-Stick.',
  },
  {
    id: 'd6-5',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Naturfilmerin ohne Internet',
    text: 'Eine Naturfilmerin arbeitet wochenlang in einem Nationalpark ohne Internet. Sie sichert ihren Laptop jeden Abend vollständig auf eine von **fünf nummerierten externen SSDs**.\na) Nennen Sie drei Punkte, die sie beachten soll, damit die Daten möglichst zuverlässig und sicher gesichert sind.\nb) An einem Mittwochmittag merkt sie, dass sie am Montag versehentlich einen Ordner gelöscht hat. Erläutern Sie, warum ihr mehrere SSDs jetzt helfen.\nc) Die Vollsicherung dauert zu lange. Sie überlegt, zwischen zwei Vollsicherungen nur noch **inkrementell** zu sichern. Erklären Sie, was dann gesichert wird, und nennen Sie einen Nachteil gegenüber der täglichen Vollsicherung.',
    musterText: 'a) Die SSDs werden verschlüsselt, damit bei Verlust niemand die Daten lesen kann. Sie werden in fester Reihenfolge benutzt, nach der fünften kommt wieder die erste. Nach der Sicherung werden sie abgezogen und getrennt vom Laptop aufbewahrt.\nb) Auf den SSDs liegen die Stände der letzten fünf Abende. Die Sicherungen von Montag und Dienstag enthalten den Ordner nicht mehr, die von Sonntag aber noch. Von dort kann sie ihn zurückholen. Mit nur einer SSD wäre er überschrieben.\nc) Inkrementell werden nur die Daten gesichert, die sich seit der letzten Sicherung geändert haben. Nachteil: Zum Wiederherstellen braucht sie die letzte Vollsicherung und alle inkrementellen Sicherungen danach. Fehlt eine davon, lässt sich der letzte Stand nicht vollständig herstellen.',
    pruefliste: [
      'a) Erster sinnvoller Punkt, z. B. SSDs **verschlüsseln**',
      'a) Zweiter sinnvoller Punkt, z. B. **feste Reihenfolge**, danach wieder von vorn',
      'a) Dritter sinnvoller Punkt, z. B. **abziehen und getrennt** vom Laptop aufbewahren',
      'b) Es gibt **mehrere ältere Stände**',
      'b) Ein Stand von **vor Montagabend**, z. B. vom Sonntag, enthält den Ordner noch',
      'c) Gesichert wird nur, was sich **seit der letzten Sicherung** geändert hat',
      'c) Ein Nachteil: zum Wiederherstellen sind die Vollsicherung **und alle** inkrementellen danach nötig, **oder** es dauert länger, **oder** fehlt eine davon, ist der letzte Stand nicht mehr vollständig',
    ],
    hinweise: 'Bei a) gelten auch: Wiederherstellung testen, Sicherung nach dem Kopieren prüfen, SSDs vor Nässe und Stößen schützen, Generationenprinzip anwenden. „Regelmäßig sichern“ bringt hier nichts Neues, denn sie sichert schon jeden Abend.',
  },
  {
    id: 'd6-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Englischer Text über Ausfallzeiten',
    text: 'Eine Klinikwäscherei will ihre Ausfallzeiten verkürzen. In einem englischen Handbuch steht:\n„Two measures keep downtime short. First, make sure that recent backups are available at any time, so lost files can be restored. Second, plan for redundancy: if one device fails, another one takes over. A NAS gives all employees access to shared files, but a single NAS can still fail.“\na) Nennen Sie die beiden Maßnahmen aus dem Text **in deutscher Sprache**.\nb) Erläutern Sie, warum die zweite Maßnahme die erste nicht ersetzt.\nc) Erklären Sie, was ein NAS ist und wozu die Wäscherei es nutzen kann.',
    musterText: 'a) 1. Aktuelle Datensicherungen sind jederzeit verfügbar. 2. Redundanz: Geräte sind mehrfach vorhanden, damit beim Ausfall ein anderes übernimmt.\nb) Bei redundanten Geräten ist der Inhalt auf allen gleich. Wird eine Datei versehentlich gelöscht oder von Schadsoftware verschlüsselt, betrifft das sofort auch das zweite Gerät. Nur eine getrennte Datensicherung enthält noch den alten Stand.\nc) Ein NAS ist ein eigenes Speichergerät im Netzwerk. Mehrere Benutzer können darüber auf gemeinsame Dateien zugreifen. Die Wäscherei kann dort gemeinsame Ordner ablegen, z. B. für Aufträge, und die Arbeitsplätze können ihre Sicherungen dort speichern.',
    pruefliste: [
      'a) **Verfügbare Datensicherungen** genannt, auf Deutsch',
      'a) **Redundanz** genannt (das Wort genügt) oder: Geräte mehrfach vorhanden',
      'b) Beispiel für ein Problem, das **alle Geräte zugleich** trifft, z. B. Löschen oder Schadsoftware',
      'b) Nur die Datensicherung hat noch einen **älteren Stand**',
      'c) NAS: **Speichergerät im Netzwerk**',
      'c) **Mehrere Benutzer** greifen darauf zu',
      'c) Nutzen für die Wäscherei genannt, z. B. **gemeinsame Dateien** oder Ziel für Sicherungen',
    ],
    hinweise: 'recent = aktuell, available = verfügbar, to restore = wiederherstellen, device = Gerät, to take over = übernehmen, shared files = gemeinsame Dateien. Das Wort „Backup“ ist auch auf Deutsch in Ordnung, z. B. „aktuelle Backups sind immer verfügbar“. Nur englische Satzteile abzuschreiben reicht nicht.',
  },
  {
    id: 'd6-7',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Vier Betriebe, eine Regel',
    text: 'Vier Betriebe beschreiben, wo ihre Daten liegen. Prüfe zuerst, ob die **3-2-1-Regel** erfüllt ist. Wo sie nicht erfüllt ist, fehlt genau eine Bedingung.',
    tabelle: {
      kopf: ['Betrieb', 'Original', 'Sicherungen'],
      zeilen: [
        ['Gärtnerei', 'Festplatte im Server', 'Magnetband im Schrank neben dem Server und externe Festplatte im selben Raum'],
        ['Verlag', 'Festplatte im Server', 'Magnetband im Bankschließfach'],
        ['Theater', 'Festplatte im Server', 'NAS im Büro und Magnetband in der Zweigstelle'],
        ['Museum', 'externe Festplatte', 'zwei baugleiche externe Festplatten, eine davon im Archiv am anderen Ende der Stadt'],
      ],
    },
    felder: [
      { id: 'a', label: 'Gärtnerei', optionen: OPT_321, erwartet: 'nicht erfüllt: keine Kopie außer Haus' },
      { id: 'b', label: 'Verlag', optionen: OPT_321, erwartet: 'nicht erfüllt: zu wenige Kopien' },
      { id: 'c', label: 'Theater', optionen: OPT_321, erwartet: 'erfüllt' },
      { id: 'd', label: 'Museum', optionen: OPT_321, erwartet: 'nicht erfüllt: nur eine Art von Medium' },
      {
        id: 'e',
        label: 'Der Verlag sichert jeden Sonntag. Der Server fällt am Samstagabend aus. Welche Folge beschreibt das Risiko richtig?',
        optionen: ['Es ist nichts verloren, denn das Band liegt außer Haus.', 'Die Arbeit von fast einer Woche ist verloren.', 'Alle Daten des Verlags sind verloren.', 'Nur die Arbeit vom Samstag ist verloren.'],
        erwartet: 'Die Arbeit von fast einer Woche ist verloren.',
      },
      {
        id: 'f',
        label: 'Die externe Festplatte der Gärtnerei ist immer am Server angeschlossen. Welches Risiko entsteht gerade dadurch?',
        optionen: ['Schadsoftware auf dem Server kann auch die Sicherung verschlüsseln.', 'Die Festplatte lässt sich nur noch einmal beschreiben.', 'Der Server kann keine neuen Daten mehr speichern.', 'Die Sicherung wird mit jedem Tag langsamer.'],
        erwartet: 'Schadsoftware auf dem Server kann auch die Sicherung verschlüsseln.',
      },
      {
        id: 'g',
        label: 'Welcher Vorschlag für die Gärtnerei ist konkret und behebt beide Schwächen (gleicher Raum, ständig angeschlossen)?',
        optionen: [
          'Die Sicherung wird künftig sicherer, öfter und mit mehr Sorgfalt gemacht als bisher.',
          'Die externe Festplatte wird in einen anderen Anschluss am Server gesteckt.',
          'Die Sicherung kommt jeden Abend zusätzlich auf eine zweite Partition der Festplatte im Server.',
          'Die Festplatte wird jeden Abend nach der Sicherung abgezogen und in der Filiale gelagert.',
        ],
        erwartet: 'Die Festplatte wird jeden Abend nach der Sicherung abgezogen und in der Filiale gelagert.',
      },
    ],
    loesung: [
      '**3 Kopien** (das Original zählt mit), **2 verschiedene Medien**, **1 Kopie außer Haus**.',
      'Gärtnerei: drei Kopien, zwei Medien, aber alles in einem Raum. Ein Brand trifft alles.',
      'Verlag: zwei Medien, und das Band liegt außer Haus. Es sind aber nur **zwei** Kopien, das Original und das Band.',
      'Theater: drei Kopien, Festplatte und Magnetband als zwei Medien, das Band in der Zweigstelle. Alles erfüllt.',
      'Museum: drei Kopien, eine außer Haus, aber alle auf dem gleichen Medium. Ein Serienfehler kann alle treffen.',
      'Wird nur sonntags gesichert, fehlt am Samstagabend alles seit dem letzten Sonntag.',
      'Ein **konkreter** Vorschlag sagt, wann gesichert wird, worauf und wo das Medium danach liegt.',
    ],
  },
  {
    id: 'd6-8',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Vier Zwischenfälle in der Brauerei',
    text: 'Eine Brauerei speichert ihre Daten auf einem Server mit **zwei Laufwerken, die ständig denselben Inhalt** haben. Außerdem wird jede Nacht eine **Datensicherung auf eine externe Festplatte** gemacht, die morgens in die Zweigstelle gebracht wird. Alle vier Zwischenfälle passieren am Vormittag, wenn sie schon dort liegt. Was hilft beim jeweiligen Zwischenfall?',
    felder: [
      { id: 'a', label: 'Eines der beiden Laufwerke geht am Vormittag kaputt. Womit läuft der Betrieb **ohne Unterbrechung** weiter?', optionen: OPT_HILFE, erwartet: 'das zweite Laufwerk mit demselben Inhalt (Redundanz)' },
      { id: 'b', label: 'Ein Mitarbeiter löscht am Vormittag versehentlich den Ordner mit den Rezepten vom letzten Jahr. Woher kommt er zurück?', optionen: OPT_HILFE, erwartet: 'die Sicherung aus der Zweigstelle' },
      { id: 'c', label: 'Schadsoftware verschlüsselt alle Dateien auf dem Server. Womit lassen sie sich wiederherstellen?', optionen: OPT_HILFE, erwartet: 'die Sicherung aus der Zweigstelle' },
      { id: 'd', label: 'Ein Brand zerstört den Serverraum. Was ist danach noch da?', optionen: OPT_HILFE, erwartet: 'die Sicherung aus der Zweigstelle' },
      {
        id: 'e',
        label: 'Der Chef sagt: „Zwei gleiche Laufwerke sind doch schon eine Datensicherung.“ Was antwortest du?',
        optionen: [
          'Stimmt, denn die Daten sind ja doppelt vorhanden.',
          'Stimmt, solange beide Laufwerke vom gleichen Hersteller sind.',
          'Nein, denn Löschen und Verschlüsseln passieren sofort auf beiden Laufwerken.',
          'Nein, denn das zweite Laufwerk ist immer leer, bis das erste ausfällt.',
        ],
        erwartet: 'Nein, denn Löschen und Verschlüsseln passieren sofort auf beiden Laufwerken.',
      },
      {
        id: 'f',
        label: 'Aus Bequemlichkeit bleibt die externe Festplatte künftig immer am Server angeschlossen. Bei welchen der Zwischenfälle a) bis d) wäre die Sicherung dann in Gefahr?',
        optionen: ['nur bei a)', 'nur bei b)', 'bei a) und b)', 'bei c) und d)'],
        erwartet: 'bei c) und d)',
      },
    ],
    loesung: [
      '**Redundanz** hilft gegen Stillstand: Fällt ein Laufwerk aus, übernimmt das andere sofort.',
      'Gegen Löschen und Schadsoftware hilft sie nicht, weil beide Laufwerke **immer denselben Inhalt** haben.',
      'Die **Datensicherung** hat den Stand der letzten Nacht. Bis alles zurückgespielt ist, vergeht aber Zeit.',
      'Beim Brand hilft sie nur, weil sie an einem **anderen Ort** liegt.',
      'Bleibt die Festplatte am Server, erreicht die Schadsoftware sie auch, und der Brand zerstört sie mit. Bei einem kaputten Laufwerk oder einem gelöschten Ordner wäre sie noch da.',
    ],
  },
  {
    id: 'd6-9',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Speicher für die Modeschule',
    text: 'In einer Modeschule liegen gemeinsame Dateien bisher auf einer USB-Festplatte am PC des Sekretariats. Zwölf Lehrkräfte sollen künftig bequem darauf zugreifen können.',
    felder: [
      {
        id: 'a',
        label: 'Was passt am besten?',
        optionen: ['eine größere USB-Festplatte am selben PC', 'ein NAS im Schulnetz', 'zwölf USB-Sticks mit denselben Dateien', 'ein zweiter Bildschirm für das Sekretariat'],
        erwartet: 'ein NAS im Schulnetz',
      },
      {
        id: 'b',
        label: 'Was ist ein NAS?',
        optionen: ['ein Programm, das Dateien verschlüsselt', 'eine Regel für Datensicherungen', 'ein eigenes Speichergerät im Netzwerk', 'ein Netz nur für Drucker'],
        erwartet: 'ein eigenes Speichergerät im Netzwerk',
      },
      {
        id: 'c',
        label: 'Der PC im Sekretariat ist ausgeschaltet. Was gilt für die gemeinsamen Dateien?',
        optionen: ['Weder USB-Festplatte noch NAS sind erreichbar.', 'Die USB-Festplatte ist erreichbar, das NAS nicht.', 'Beide sind erreichbar.', 'Das NAS ist erreichbar, die USB-Festplatte nicht.'],
        erwartet: 'Das NAS ist erreichbar, die USB-Festplatte nicht.',
      },
      {
        id: 'd',
        label: 'Im NAS stecken zwei Festplatten mit demselben Inhalt. Wie nennt man das, und was bringt es?',
        optionen: [
          'Redundanz: Fällt eine Festplatte aus, bleiben die Dateien erreichbar.',
          'Datensicherung: Gelöschte Dateien lassen sich von der zweiten Festplatte holen.',
          'Inkrementelle Sicherung: Es werden nur Änderungen gespeichert.',
          'Verschlüsselung: Fremde können die Dateien nicht lesen.',
        ],
        erwartet: 'Redundanz: Fällt eine Festplatte aus, bleiben die Dateien erreichbar.',
      },
      {
        id: 'e',
        label: 'Die Dateien liegen nur auf dem NAS. Was fehlt, damit sie auch nach einem Brand noch da sind?',
        optionen: ['eine dritte Festplatte im NAS', 'eine Datensicherung an einem anderen Ort', 'ein schnelleres Netzwerkkabel', 'ein längeres Passwort für das NAS'],
        erwartet: 'eine Datensicherung an einem anderen Ort',
      },
      {
        id: 'f',
        label: 'Ein Rechenzentrum mit hunderten Servern nutzt statt eines NAS ein SAN. Welcher Grund passt?',
        optionen: ['Ein SAN braucht kein Netzwerk.', 'Ein SAN macht Datensicherungen überflüssig.', 'Ein SAN ist schneller, auch wenn viele zugleich zugreifen.', 'Ein SAN ist die günstigste Lösung für kleine Büros.'],
        erwartet: 'Ein SAN ist schneller, auch wenn viele zugleich zugreifen.',
      },
    ],
    loesung: [
      'Ein **NAS** hängt selbst im Netzwerk. Alle Lehrkräfte erreichen es, jeder mit den passenden Rechten.',
      'Die USB-Festplatte hängt am PC. Ist der aus, kommt niemand an die Dateien.',
      'Zwei Festplatten mit gleichem Inhalt sind **Redundanz**. Das hilft beim Ausfall einer Festplatte, aber nicht gegen versehentliches Löschen.',
      'Ein NAS ist ein Gerät an einem Ort. Gegen Brand hilft nur eine **Datensicherung an einem anderen Ort**.',
      'Ein **SAN** ist ein eigenes schnelles Speichernetz. Es ist für viele gleichzeitige Zugriffe gemacht und lohnt sich eher in Rechenzentren.',
    ],
  },
  {
    id: 'd6-10',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K3', 'K4'],
    titel: 'Sicherungskonzept für eine Brillenmanufaktur',
    text: 'Eine Brillenmanufaktur hat **900 GB** Daten auf ihrem Server, jeden Tag kommen etwa **6 GB** neue dazu, die vorhandenen Daten ändern sich nicht. Bisher wird nur am Monatsanfang gesichert, auf eine zweite Partition derselben Festplatte. Von Montag bis Samstag ist nachts nur Zeit, um höchstens **100 GB** zu sichern. Am Sonntag gibt es keine Grenze.\na) Beschreiben Sie zwei Schwächen der bisherigen Sicherung und je eine Folge.\nb) Schlagen Sie vor, an welchen Tagen welche Art von Sicherung läuft, und begründen Sie das mit den Datenmengen.\nc) Der Server fällt am Freitagvormittag aus. Nennen Sie die Sicherungen, die nach **Ihrem** Plan zum Wiederherstellen nötig sind.\nd) Beschreiben Sie, wo Ihre Sicherungen liegen, damit die 3-2-1-Regel erfüllt ist.',
    musterText: 'a) Es wird zu selten gesichert, im schlimmsten Fall ist die Arbeit eines ganzen Monats weg. Original und Sicherung liegen auf derselben Festplatte, bei einem Defekt sind beide verloren.\nb) Sonntag Vollsicherung, denn 900 GB passen nur dann ins Zeitfenster. Montag bis Samstag jeden Abend eine differenzielle Sicherung. Sie wächst um 6 GB am Tag und ist auch am Samstag mit 36 GB noch klein genug.\nc) Die Vollsicherung vom Sonntag und die differenzielle Sicherung vom Donnerstag.\nd) Das Original liegt auf der Festplatte des Servers. Eine Sicherung geht auf ein NAS im Betrieb, eine zweite auf Magnetband. Das Band wird außer Haus gelagert, z. B. in einem Bankschließfach.',
    pruefliste: [
      'a) Erste Schwäche mit Folge, z. B. **zu selten** (bis zu einem Monat Arbeit verloren)',
      'a) Zweite, **andere** Schwäche mit Folge, z. B. **dieselbe Festplatte** (bei einem Defekt ist beides weg)',
      'b) **Sonntag Vollsicherung**, begründet: 900 GB passen unter der Woche nicht',
      'b) **Montag bis Samstag** differenziell oder inkrementell, begründet: bleibt unter 100 GB',
      'c) Passt zum Plan: differenziell **Sonntag und Donnerstag**, inkrementell **Sonntag und Montag bis Donnerstag**',
      'd) **Zwei Sicherungen** zusätzlich zum Original',
      'd) Zwei **verschiedene Medien**',
      'd) Eine Sicherung **außer Haus**',
    ],
    hinweise: 'Bei a) zählt auch: Original und Sicherung stehen am selben Ort, ein Brand oder Diebstahl trifft beides. Oder: Die Partition ist immer erreichbar, Schadsoftware kann sie mit verschlüsseln. Bei d) erfüllt auch ein NAS im Betrieb plus eine Kopie in der Cloud die Regel. Bei b) ist inkrementell genauso richtig: jeden Abend rund 6 GB. Zum Wiederherstellen brauchst du dann fünf Sicherungen statt zwei. Was am Freitagvormittag entstanden ist, ist in beiden Fällen verloren.',
  },
  {
    id: 'd6-11',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K5'],
    titel: 'Wie lange steht die Druckerei?',
    text: 'Eine Druckerei macht **sonntags eine Vollsicherung** mit **720 GB**. Unter der Woche ändert sich jeden Tag **dieselbe Datenbankdatei**, sie ist immer **40 GB** groß. Andere Dateien ändern sich nicht. Gesichert wird jeden Abend, und zwar immer die ganze geänderte Datei.\nAm **Donnerstagmorgen** fällt der Server aus. Beim Zurückspielen schafft das System **160 GB je Stunde**. Das Programm spielt **differenziell** die Vollsicherung und die letzte differenzielle Sicherung zurück, **inkrementell** die Vollsicherung und danach alle inkrementellen der Reihe nach, auch wenn dieselbe Datei mehrmals vorkommt.',
    felder: [
      zahl('a', 'Größe der differenziellen Sicherung am Mittwochabend', 40, 0, 'GB'),
      zahl('b', 'Differenziell: Wie viel GB werden insgesamt zurückgespielt?', 760, 0, 'GB'),
      zahl('c', 'Differenziell: Wie lange dauert das Zurückspielen?', 285, 0, 'Minuten'),
      zahl('d', 'Inkrementell: Wie viel GB werden insgesamt zurückgespielt?', 840, 0, 'GB'),
      zahl('e', 'Inkrementell: Wie lange dauert das Zurückspielen?', 315, 0, 'Minuten'),
      wahl('f', 'Die Druckerei darf höchstens wenige Minuten stillstehen. Was hilft dagegen am besten?', ['eine zweite Vollsicherung am Mittwoch', 'eine Sicherung auf eine andere Partition', 'ein zweiter Server mit denselben Daten, der sofort übernimmt', 'ein längerer Abstand zwischen den Sicherungen'], 'ein zweiter Server mit denselben Daten, der sofort übernimmt'),
      wahl('g', 'Wie nennt man diese Lösung, und ersetzt sie die Datensicherung?', ['Redundanz, sie ersetzt die Datensicherung', 'Redundanz, sie ersetzt die Datensicherung nicht', 'Generationenprinzip, es ersetzt die Datensicherung', 'Vollsicherung, sie ersetzt die inkrementelle Sicherung nicht'], 'Redundanz, sie ersetzt die Datensicherung nicht'),
    ],
    loesung: [
      'Seit Sonntag hat sich nur diese eine Datei geändert. Sie steckt einmal in der Sicherung, in ihrem neuesten Stand: **40 GB**, nicht 120 GB.',
      'Differenziell: Vollsicherung und Mittwoch, 720 + 40 = **760 GB**.',
      '760 ÷ 160 = 4,75 Stunden, × 60 = **285 Minuten**.',
      'Inkrementell: Vollsicherung, Montag, Dienstag und Mittwoch, 720 + 3 × 40 = **840 GB**.',
      '840 ÷ 160 = 5,25 Stunden, × 60 = **315 Minuten**.',
      'Das Zurückspielen dauert in beiden Fällen Stunden. Nur wenige Minuten Stillstand schafft man mit **Redundanz**: Ein zweiter Server übernimmt.',
      'Die Datensicherung bleibt trotzdem nötig, denn gelöschte oder verschlüsselte Daten sind auf beiden Servern zugleich weg.',
    ],
    probe: () => {
      const voll = 720;
      const datei = 40;
      const rate = 160;
      const diffMi = datei;
      const diff = voll + diffMi;
      const inkr = voll + ['Mo', 'Di', 'Mi'].length * datei;
      return { a: diffMi, b: diff, c: (diff / rate) * 60, d: inkr, e: (inkr / rate) * 60 };
    },
  },
  {
    id: 'd6-12',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K7'],
    titel: 'Image oder einzelne Dateien?',
    text: 'Ein Kino überlegt für jeden Fall, was am besten passt: ein **Image** des ganzen Datenträgers oder eine Sicherung **einzelner Dateien**.',
    felder: [
      wahl('a', 'Geht die Festplatte des Kassen-PCs kaputt, soll er schnell wieder laufen, mit allen Programmen und Einstellungen.', OPT_WAS, 'Image'),
      wahl('b', 'Der Ordner mit den Dienstplänen ändert sich jeden Tag. Er soll jeden Abend gesichert werden, auf wenig Platz.', OPT_WAS, 'einzelne Dateien'),
      wahl('c', 'Acht gleiche PCs für die Büros sollen mit denselben Programmen eingerichtet werden.', OPT_WAS, 'Image'),
      wahl('d', 'Die Leiterin löscht oft aus Versehen eine Tabelle und will genau diese schnell zurück.', OPT_WAS, 'einzelne Dateien'),
      wahl(
        'e',
        'Der Büro-PC hat nur eine Sicherung des Ordners „Dokumente“. Die Festplatte wird ersetzt. Was fehlt nach dem Zurückspielen?',
        ['nichts, der PC läuft wie vorher', 'Betriebssystem und Programme', 'die Dokumente', 'nur das Hintergrundbild'],
        'Betriebssystem und Programme',
      ),
      wahl(
        'f',
        'Montags wird der ganze Ordner „Dokumente“ gesichert, an den anderen Tagen nur, was sich seit dem Vortag geändert hat. Wie heißt die Sicherung am Mittwoch?',
        ['Image', 'Vollsicherung', 'inkrementelle Sicherung', 'differenzielle Sicherung'],
        'inkrementelle Sicherung',
      ),
    ],
    loesung: [
      'Ein **Image** enthält alles: Betriebssystem, Programme, Einstellungen und Daten. Deshalb ist der Kassen-PC schnell wieder da.',
      'Für Dokumente, die sich täglich ändern, reichen die **Dateien**. Das spart Platz und Zeit.',
      'Ein fertiges Image lässt sich auf viele gleiche PCs übertragen. So richtet man nicht jeden einzeln ein.',
      'Eine einzelne Tabelle holt man am schnellsten aus einer Sicherung der Dateien zurück.',
      'Sind nur die Dokumente gesichert, muss man **Betriebssystem und Programme** neu installieren.',
      'Nur die Änderungen seit der letzten Sicherung: **inkrementell**. Das ist eine andere Frage als Image oder Dateien.',
    ],
  },
  {
    id: 'd6-13',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K7'],
    titel: 'Der Werkstatt-PC',
    text: 'Eine Autolackiererei mischt ihre Farben mit einem PC. Darauf laufen ein altes Mischprogramm mit vielen Einstellungen und eine Kundendatei. Bisher wird nur die Kundendatei gesichert, einmal im Monat auf einen USB-Stick, der im PC steckt.\na) Die Festplatte fällt aus. Erläutern Sie, warum die Lackiererei trotz der Sicherung erst einmal keine Farben mischen kann.\nb) Schlagen Sie eine Sicherung vor, mit der der PC schnell wieder läuft, und begründen Sie Ihren Vorschlag.\nc) Beschreiben Sie eine weitere Schwäche der bisherigen Sicherung.',
    musterText: 'a) Gesichert ist nur die Kundendatei. Betriebssystem und Mischprogramm fehlen und müssen neu installiert und eingestellt werden.\nb) Einmal im Monat und nach jeder Änderung am Mischprogramm wird ein Image des ganzen Datenträgers auf eine externe Festplatte gesichert. Danach wird sie abgezogen und an einem anderen Ort gelagert. Das Image enthält auch Betriebssystem, Programm und Einstellungen. Man spielt es auf die neue Festplatte zurück und kann weiterarbeiten.\nc) Der USB-Stick steckt immer im PC. Wird der PC gestohlen, ist die Sicherung auch weg.',
    pruefliste: [
      'a) Gesichert sind nur **Daten**, nicht das **Programm** oder das Betriebssystem',
      'a) Folge: Es muss erst **neu installiert** oder eingestellt werden',
      'b) Vorschlag: ein **Image**, also ein Abbild des **ganzen Datenträgers**',
      'b) Begründet: Betriebssystem, Programm und Einstellungen sind enthalten, man muss sie **nicht neu einrichten**',
      'c) Eine Schwäche, z. B. nur **einmal im Monat**, der Stick **steckt immer im PC**, nur **eine** Sicherung, oder die Frage, ob das Zurückspielen je getestet wurde',
      'c) Die **Folge** steht dabei, z. B. wochenlange Änderungen fehlen, oder Diebstahl und Schadsoftware treffen beides',
    ],
    hinweise: 'Bei b) darf zusätzlich eine tägliche Sicherung der Kundendatei dastehen. „Alles sichern“ ist zu ungenau. Sag, dass der ganze Datenträger mit Betriebssystem und Programmen gemeint ist. Schreib in der Prüfung auch dazu, wie oft und worauf gesichert wird.',
  },
];
