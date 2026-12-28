// Feste Aufgaben zu S2 Kommandozeile (AP1-16-2-3). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).

const SP = 'AP1-16-2-3';
const RAUM = ['AP1'];

const zeilen = (...z) => z.join('\n');

// ---------- Kleine Konsole zum Nachrechnen (`probe`) ----------
// Führt cd, mkdir, cp, mv und rm auf einem gedachten Ordnerbaum aus, Pfade in Linux-Schreibweise. Was eine echte Konsole mit einer
// Fehlermeldung ablehnt, bricht hier ab. So kann keine Aufgabe Befehle zeigen, die gar nicht laufen.
function konsole({ hier, ordner, dateien }, befehle) {
  const O = new Set(ordner);
  const D = new Set(dateien);
  const pfad = (p) => {
    const t = p.startsWith('/') ? [] : hier.split('/').filter(Boolean);
    for (const x of p.split('/')) {
      if (x === '..') t.pop();
      else if (x && x !== '.') t.push(x);
    }
    return '/' + t.join('/');
  };
  const treffer = (p) => {
    const re = new RegExp('^' + pfad(p).replace(/[.+]/g, '\\$&').replace(/\*/g, '[^/]*') + '$');
    const l = [...D, ...O].filter((x) => re.test(x));
    if (!l.length) throw new Error(`nicht gefunden: ${pfad(p)}`);
    return l;
  };
  for (const zeile of befehle) {
    const [name, ...rest] = zeile.trim().split(/\s+/);
    const rekursiv = rest.some((x) => /^-\w*r/i.test(x));
    const arg = rest.filter((x) => !x.startsWith('-'));
    if (name === 'cd') {
      if (!O.has(pfad(arg[0]))) throw new Error(`kein Ordner: ${zeile}`);
      hier = pfad(arg[0]);
    } else if (name === 'mkdir') {
      for (const a of arg) {
        if (O.has(pfad(a)) || !O.has(pfad(a + '/..'))) throw new Error(`mkdir: ${zeile}`);
        O.add(pfad(a));
      }
    } else if (name === 'rm') {
      for (const x of arg.flatMap(treffer)) {
        if (O.has(x) && !rekursiv) throw new Error(`Ordner ohne -r: ${zeile}`);
        for (const M of [D, O]) for (const y of [...M]) if (y === x || y.startsWith(x + '/')) M.delete(y);
      }
    } else if (name === 'cp' || name === 'mv') {
      const ziel = pfad(arg.at(-1));
      const quellen = arg.slice(0, -1).flatMap(treffer);
      if (quellen.length > 1 && !O.has(ziel)) throw new Error(`Ziel ist kein Ordner: ${zeile}`);
      if (!O.has(ziel) && !O.has(ziel.slice(0, ziel.lastIndexOf('/')))) throw new Error(`Zielordner fehlt: ${zeile}`);
      for (const q of quellen) {
        if (O.has(q) && name === 'cp' && !rekursiv) throw new Error(`Ordner ohne -r: ${zeile}`);
        const neu = O.has(ziel) ? ziel + q.slice(q.lastIndexOf('/')) : ziel;
        for (const M of [D, O])
          for (const y of [...M])
            if (y === q || y.startsWith(q + '/')) {
              M.add(neu + y.slice(q.length));
              if (name === 'mv') M.delete(y);
            }
      }
    } else throw new Error(`Befehl unbekannt: ${zeile}`);
  }
  const in_ = (p) => [...D].filter((x) => x.slice(0, x.lastIndexOf('/')) === p);
  return { hier, dateien: D, ordner: O, dateienIn: (p) => in_(p).length };
}

// Windows-Befehl in die Schreibweise von oben übersetzen (nur für `probe`)
const alsLinux = (z) => z.replace(/\\/g, '/').replace(/^copy /, 'cp ').replace(/^move /, 'mv ').replace(/^del /, 'rm ');

// „rwxr-x---“ in die Zahl für chmod umrechnen
const chmodZahl = (rwx) => Number([0, 3, 6].map((i) => [...rwx.slice(i, i + 3)].reduce((n, z) => n + ({ r: 4, w: 2, x: 1 }[z] ?? 0), 0)).join(''));

// Alle üblichen Schreibweisen eines Namens im aktuellen Ordner und eines Befehls mit Quelle und Ziel
const wege = (name, hier) => [name, `./${name}`, `${hier}/${name}`, ...(hier.startsWith('/home/') ? [`~/${name}`] : [])];
const befehl = (namen, quellen, ziele) => namen.flatMap((n) => quellen.flatMap((q) => ziele.map((z) => `${n} ${q} ${z}`)));
const alsOrdner = (l) => l.flatMap((z) => [z, `${z}/`]);

// ---------- s2-1: Museum (Linux) ----------
const MUSEUM = {
  hier: '/srv/museum',
  ordner: ['/', '/srv', '/srv/museum', '/srv/museum/aufnahmen', '/srv/museum/archiv'],
  dateien: ['dachs.wav', 'eule.wav', 'fuchs.wav', 'notizen.txt', 'plan.txt'].map((x) => '/srv/museum/aufnahmen/' + x).concat('/srv/museum/archiv/alt.wav'),
};
const MUSEUM_BEFEHLE = ['mkdir texte', 'cp aufnahmen/*.wav archiv', 'mv aufnahmen/*.txt texte', 'rm aufnahmen/dachs.wav', 'cd texte', 'mv plan.txt ../archiv'];

// ---------- s2-2: Zeltplatz (Windows) ----------
const ZELT = {
  hier: '/Zeltplatz',
  ordner: ['/', '/Zeltplatz', '/Zeltplatz/Fotos', '/Zeltplatz/Rechnungen'],
  dateien: ['/Zeltplatz/Fotos/see.jpg', '/Zeltplatz/Fotos/steg.jpg', ...['entwurf.docx', 'r1.pdf', 'r2.pdf', 'r3.pdf'].map((x) => '/Zeltplatz/Rechnungen/' + x)],
};
const ZELT_BEFEHLE = ['mkdir Sicherung', 'copy Rechnungen\\*.pdf Sicherung', 'cd Fotos', 'copy steg.jpg ..\\Sicherung', 'del see.jpg', 'cd ..', 'move Rechnungen\\entwurf.docx Sicherung'];

// ---------- s2-3: Rechte im Segelflugverein ----------
const FLUG = { 'dienstplan.txt': 'rw-rw-r--', 'kasse.csv': 'rw-r-----', 'sichern.sh': 'rwxr-x---' };

// ---------- s2-9: Kursordner ----------
const KURSE = { hier: '/srv/kurse', ordner: ['/', '/srv', '/srv/kurse'], dateien: ['/srv/kurse/preise.txt', '/srv/kurse/vorlage.txt'] };
const KURS_NUMMERN = [1, 2, 3, 4];

// ---------- s2-11: Bootsverleih ----------
const VERLEIH_DATEIEN = [
  ['kunden.xlsx', '48.210'],
  ['mietvertrag.pdf', '91.377'],
  ['preise.pdf', '35.804'],
  ['regeln.pdf', '20.112'],
];

export default [
  {
    id: 's2-1',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1'],
    titel: 'Tierstimmen im Naturkundemuseum',
    text: 'Ein Naturkundemuseum ordnet Tonaufnahmen auf einem Linux-Server. Du bist im Ordner `/srv/museum`. Darin gibt es nur die beiden Ordner aus der Tabelle. Dann laufen diese Befehle ohne Fehlermeldung. Zeichne die Ordner auf und ändere die Zeichnung nach jeder Zeile.',
    tabelle: {
      kopf: ['Ordner', 'Dateien vorher'],
      zeilen: [
        ['aufnahmen', 'dachs.wav, eule.wav, fuchs.wav, notizen.txt, plan.txt'],
        ['archiv', 'alt.wav'],
      ],
    },
    code: zeilen(...MUSEUM_BEFEHLE),
    felder: [
      { id: 'a', label: 'Wie viele Dateien liegen danach in `aufnahmen`?', typ: 'zahl', erwartet: 2, stellen: 0, einheit: 'Dateien' },
      { id: 'b', label: 'Wie viele Dateien liegen danach in `archiv`?', typ: 'zahl', erwartet: 5, stellen: 0, einheit: 'Dateien' },
      { id: 'c', label: 'Wie viele Dateien liegen danach in `texte`?', typ: 'zahl', erwartet: 1, stellen: 0, einheit: 'Datei' },
      { id: 'd', label: 'In welchem Ordner bist du am Ende? Gib den absoluten Pfad an.', typ: 'text', erwartet: '/srv/museum/texte', erlaubt: ['/srv/museum/texte', '/srv/museum/texte/'] },
      { id: 'e', label: 'Wo gibt es `dachs.wav` am Ende noch?', optionen: ['nur in aufnahmen', 'nur in archiv', 'in aufnahmen und in archiv', 'nirgends'], erwartet: 'nur in archiv' },
    ],
    probe: () => {
      const e = konsole(MUSEUM, MUSEUM_BEFEHLE);
      return { a: e.dateienIn('/srv/museum/aufnahmen'), b: e.dateienIn('/srv/museum/archiv'), c: e.dateienIn('/srv/museum/texte'), d: e.hier };
    },
    loesung: [
      'Zeile 1 legt den Ordner **texte** an.',
      'Zeile 2 **kopiert** die drei wav-Dateien nach archiv. Dort liegen jetzt vier Dateien. Die Originale bleiben in aufnahmen.',
      'Zeile 3 **verschiebt** beide txt-Dateien nach texte. In aufnahmen bleiben die drei wav-Dateien.',
      'Zeile 4 löscht dachs.wav, aber nur in **aufnahmen**. Die Kopie in archiv bleibt. In aufnahmen liegen noch 2 Dateien.',
      'Zeile 5 wechselt in den Ordner **texte**. Ab jetzt gelten relative Pfade von dort aus.',
      'Zeile 6 verschiebt plan.txt eine Ebene höher und dort in archiv. In archiv liegen **5** Dateien, in texte nur noch notizen.txt.',
    ],
  },
  {
    id: 's2-2',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1'],
    titel: 'Aufräumen auf dem Zeltplatz-PC',
    text: 'Auf dem Windows-PC eines Zeltplatzes bist du in der Eingabeaufforderung im Ordner `D:\\Zeltplatz`. Darin gibt es nur die beiden Ordner aus der Tabelle. Du gibst diese Befehle ein, alle laufen ohne Fehlermeldung.',
    tabelle: {
      kopf: ['Ordner', 'Dateien vorher'],
      zeilen: [
        ['Fotos', 'see.jpg, steg.jpg'],
        ['Rechnungen', 'entwurf.docx, r1.pdf, r2.pdf, r3.pdf'],
      ],
    },
    code: zeilen(...ZELT_BEFEHLE),
    felder: [
      { id: 'a', label: 'Wie viele Dateien liegen danach in `Fotos`?', typ: 'zahl', erwartet: 1, stellen: 0, einheit: 'Datei' },
      { id: 'b', label: 'Wie viele Dateien liegen danach in `Rechnungen`?', typ: 'zahl', erwartet: 3, stellen: 0, einheit: 'Dateien' },
      { id: 'c', label: 'Wie viele Dateien liegen danach in `Sicherung`?', typ: 'zahl', erwartet: 5, stellen: 0, einheit: 'Dateien' },
      {
        id: 'd',
        label: 'Gib den absoluten Pfad von `entwurf.docx` am Ende an.',
        typ: 'text',
        erwartet: 'D:\\Zeltplatz\\Sicherung\\entwurf.docx',
        erlaubt: ['D:\\Zeltplatz\\Sicherung\\entwurf.docx', '"D:\\Zeltplatz\\Sicherung\\entwurf.docx"'],
      },
      {
        id: 'e',
        label: 'Warum steht in Zeile 4 `..\\Sicherung` und nicht nur `Sicherung`?',
        optionen: [
          'Weil mit .. auch alle Unterordner mitkopiert werden.',
          'Weil der Befehl copy immer zwei Punkte braucht.',
          'Weil Sicherung ein versteckter Ordner ist.',
          'Weil du gerade in Fotos bist und Sicherung eine Ebene höher liegt.',
        ],
        erwartet: 'Weil du gerade in Fotos bist und Sicherung eine Ebene höher liegt.',
      },
      {
        id: 'f',
        label: 'Schreib Zeile 5 so, wie sie unter Linux heißt.',
        typ: 'text',
        erwartet: 'rm see.jpg',
        erlaubt: ['rm see.jpg', 'rm ./see.jpg', 'rm -f see.jpg', 'rm -i see.jpg'],
      },
    ],
    probe: () => {
      const e = konsole(ZELT, ZELT_BEFEHLE.map(alsLinux));
      const wo = [...e.dateien].find((x) => x.endsWith('/entwurf.docx'));
      return { a: e.dateienIn('/Zeltplatz/Fotos'), b: e.dateienIn('/Zeltplatz/Rechnungen'), c: e.dateienIn('/Zeltplatz/Sicherung'), d: 'D:' + wo.replace(/\//g, '\\') };
    },
    loesung: [
      'Zeile 1 und 2: Der neue Ordner Sicherung bekommt **Kopien** der drei pdf-Dateien. `*.pdf` trifft entwurf.docx nicht.',
      'Zeile 3 wechselt nach **Fotos**. Von dort aus liegt Sicherung eine Ebene höher, deshalb `..\\Sicherung` in Zeile 4.',
      'Zeile 5 löscht see.jpg. In Fotos bleibt nur steg.jpg, also **1** Datei.',
      'Zeile 6 geht zurück nach D:\\Zeltplatz. Zeile 7 **verschiebt** entwurf.docx. In Rechnungen bleiben die **3** pdf-Dateien.',
      'In Sicherung liegen drei pdf-Dateien, steg.jpg und entwurf.docx, zusammen **5**.',
      'Zu `del` gehört unter Linux der Befehl **rm**.',
    ],
  },
  {
    id: 's2-3',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K1'],
    titel: 'Rechte im Segelflugverein',
    text: 'Ein Segelflugverein hat einen Linux-Server. Mara ist im Ordner `/srv/flug` und hat diese Ausgabe erzeugt (Auszug). Nach den Rechten und einer Zahl stehen der Besitzer (mara) und die Gruppe (vorstand). Ole gehört zur Gruppe vorstand, Kim nicht. Keiner von beiden ist Administrator.',
    code: zeilen(
      '$ ls -l /srv/flug',
      ...[
        ...Object.entries(FLUG).map(([name, rwx], i) => [name, `-${rwx} 1 mara vorstand ${['1830', '5210', ' 812'][i]} Jan 12 10:14 ${name}`]),
        ['protokolle', 'drwxr-x--- 2 mara vorstand 4096 Jan 12 10:20 protokolle'],
      ]
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([, z]) => z),
    ),
    felder: [
      { id: 'a', label: 'Was bewirkt `-l` im Befehl?', optionen: ['auch die Unterordner werden gezeigt', 'die Liste ist ausführlich, z. B. mit Rechten', 'die Liste wird in eine Datei geschrieben', 'es werden nur Ordner gezeigt'], erwartet: 'die Liste ist ausführlich, z. B. mit Rechten' },
      { id: 'b', label: 'Welche chmod-Zahl gehört zu `sichern.sh`?', typ: 'zahl', erwartet: 750, stellen: 0 },
      { id: 'c', label: 'Welche chmod-Zahl gehört zu `dienstplan.txt`?', typ: 'zahl', erwartet: 664, stellen: 0 },
      { id: 'd', label: 'Was darf Kim mit `dienstplan.txt`?', optionen: ['gar nichts', 'nur lesen', 'lesen und schreiben', 'lesen und ausführen'], erwartet: 'nur lesen' },
      { id: 'e', label: 'Wer von den dreien darf `sichern.sh` ausführen?', optionen: ['nur Mara', 'Mara und Kim', 'Mara und Ole', 'alle drei'], erwartet: 'Mara und Ole' },
      { id: 'f', label: 'Woran erkennst du, dass `protokolle` ein Ordner ist?', optionen: ['am fehlenden Punkt im Namen', 'am d ganz vorn in der Zeile', 'an der Größe 4096', 'an den drei Strichen am Ende der Rechte'], erwartet: 'am d ganz vorn in der Zeile' },
      {
        id: 'g',
        label: 'Ole soll `kasse.csv` auch ändern dürfen, sonst bleibt alles gleich. Welchen Befehl gibt Mara in diesem Ordner ein?',
        typ: 'text',
        erwartet: 'chmod 660 kasse.csv',
        erlaubt: ['chmod 660', 'chmod 0660', 'chmod g+w', 'chmod g+rw', 'chmod g=rw', 'chmod ug=rw', 'chmod ug=rw,o=', 'chmod ug+w', 'chmod ug+rw', 'chmod u=rw,g=rw', 'chmod u=rw,g=rw,o='].flatMap((b) => wege('kasse.csv', '/srv/flug').map((w) => `${b} ${w}`)),
      },
    ],
    probe: () => ({ b: chmodZahl(FLUG['sichern.sh']), c: chmodZahl(FLUG['dienstplan.txt']) }),
    loesung: [
      '`ls` zeigt den Inhalt des Ordners, `-l` macht die Liste **ausführlich**.',
      'Lies die Rechte in Dreiergruppen: Besitzer, Gruppe, andere. **sichern.sh:** `rwx` = 4 + 2 + 1 = 7, `r-x` = 4 + 1 = 5, `---` = 0, also **750**.',
      '**dienstplan.txt:** `rw-` = 4 + 2 = 6, noch einmal 6, `r--` = 4, also **664**.',
      'Kim ist weder Besitzer noch in der Gruppe. Es gilt die letzte Dreiergruppe: `r--`, **nur lesen**.',
      'Ausführen verlangt ein **x**. Bei sichern.sh haben es der Besitzer (Mara) und die Gruppe (Ole).',
      'Ole braucht bei kasse.csv zusätzlich w: Die Gruppe bekommt 4 + 2 = 6 statt 4. Besitzer 6 und andere 0 bleiben: `chmod 660 kasse.csv`.',
    ],
  },
  {
    id: 's2-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K2'],
    titel: 'Rechte für den Skiverleih',
    text: 'Ein Skiverleih speichert seine Dateien auf einem Linux-Server. Alle drei Dateien liegen in dem Ordner, in dem Sie gerade sind. Die Rechte sollen so aussehen wie in der Tabelle.\na) Geben Sie zu jeder Datei den vollständigen Befehl an, mit dem Sie die Rechte setzen.\nb) Geben Sie den Befehl an, mit dem Sie die neuen Rechte aller Dateien im Ordner ansehen.\nc) Ein Kollege schlägt für tarife.txt `chmod 777` vor, „dann gibt es keine Probleme“. Erläutern Sie, was die Zahl 777 bedeutet, und nennen Sie einen Nachteil für den Skiverleih.',
    tabelle: {
      kopf: ['Datei', 'Besitzer', 'Gruppe', 'andere'],
      zeilen: [
        ['tarife.txt', 'lesen, schreiben', 'lesen', 'lesen'],
        ['aufraeumen.sh', 'lesen, schreiben, ausführen', 'nichts', 'nichts'],
        ['schichten.txt', 'lesen, schreiben', 'lesen, schreiben', 'nichts'],
      ],
    },
    musterText: 'a)\n- `chmod 644 tarife.txt`\n- `chmod 700 aufraeumen.sh`\n- `chmod 660 schichten.txt`\nb) `ls -l`\nc) 7 ist 4 + 2 + 1, also lesen, schreiben und ausführen. Dreimal 7 heißt: Besitzer, Gruppe und alle anderen dürfen alles. Damit könnte jeder Benutzer die Preise ändern.',
    pruefliste: [
      'a) `chmod 644 tarife.txt`',
      'a) `chmod 700 aufraeumen.sh`',
      'a) `chmod 660 schichten.txt`',
      'b) `ls -l`, auch mit weiteren Optionen, z. B. `ls -la`',
      'c) **7** bedeutet lesen, schreiben **und** ausführen',
      'c) Die drei Stellen gelten für **Besitzer, Gruppe und andere**, also für alle',
      'c) Nachteil: **Jeder** kann die Datei ändern, z. B. die Preise',
    ],
    hinweise: 'Der Dateiname gehört zum Befehl. Gleichwertig ist die Schreibweise mit Buchstaben, z. B. `chmod u=rwx,go= aufraeumen.sh`.',
  },
  {
    id: 's2-5',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1', 'K3'],
    titel: 'Befehle für die Buchbinderei',
    text: 'In einer Buchbinderei arbeitest du an zwei Rechnern. Am **Linux-Rechner** bist du als lea angemeldet und im Ordner `/home/lea`. Dort liegen die Dateien `inventar.csv` und `binden.sh`, einige Dateien mit der Endung `.tmp` und der Ordner `muster` mit vielen Dateien. Am **Windows-PC** nutzt du die Eingabeaufforderung (cmd). Schreib zu a) bis h) den vollständigen Befehl.',
    felder: [
      {
        id: 'a',
        label: 'Linux: im aktuellen Ordner den Ordner `kopien` anlegen',
        typ: 'text',
        erwartet: 'mkdir kopien',
        erlaubt: ['mkdir', 'mkdir -p'].flatMap((b) => alsOrdner(wege('kopien', '/home/lea')).map((w) => `${b} ${w}`)),
      },
      {
        id: 'b',
        label: 'Linux: `inventar.csv` in den neuen Ordner `kopien` kopieren',
        typ: 'text',
        erwartet: 'cp inventar.csv kopien',
        erlaubt: befehl(['cp', 'cp -i', 'cp -p'], wege('inventar.csv', '/home/lea'), [...alsOrdner(wege('kopien', '/home/lea')), ...wege('kopien/inventar.csv', '/home/lea')]),
      },
      {
        id: 'c',
        label: 'Linux: den Ordner `muster` mit allen Dateien in den Ordner `kopien` kopieren',
        typ: 'text',
        erwartet: 'cp -r muster kopien',
        erlaubt: [
          ...befehl(['cp -r', 'cp -R', 'cp -a', 'cp -rp', 'cp -pr', 'cp -rv', 'cp -vr', 'cp --recursive'], alsOrdner(wege('muster', '/home/lea')), [...alsOrdner(wege('kopien', '/home/lea')), ...alsOrdner(wege('kopien/muster', '/home/lea'))]),
          'cp muster -r kopien',
          'cp muster kopien -r',
          'cp muster kopien/ -r',
        ],
      },
      {
        id: 'd',
        label: 'Linux: `inventar.csv` in `bestand.csv` umbenennen',
        typ: 'text',
        erwartet: 'mv inventar.csv bestand.csv',
        erlaubt: befehl(['mv', 'mv -i'], wege('inventar.csv', '/home/lea'), wege('bestand.csv', '/home/lea')),
      },
      {
        id: 'e',
        label: 'Linux: alle Dateien mit der Endung `.tmp` im aktuellen Ordner löschen',
        typ: 'text',
        erwartet: 'rm *.tmp',
        erlaubt: ['rm', 'rm -f', 'rm -i'].flatMap((b) => wege('*.tmp', '/home/lea').map((w) => `${b} ${w}`)),
      },
      {
        id: 'f',
        label: 'Linux: Rechte von `binden.sh` setzen: Besitzer und Gruppe dürfen alles, andere nur lesen',
        typ: 'text',
        erwartet: 'chmod 774 binden.sh',
        erlaubt: ['chmod 774', 'chmod 0774', 'chmod ug=rwx,o=r', 'chmod u=rwx,g=rwx,o=r'].flatMap((b) => wege('binden.sh', '/home/lea').map((w) => `${b} ${w}`)),
      },
      {
        id: 'g',
        label: 'Windows: alle Dateien mit der Endung `.tmp` im aktuellen Ordner löschen',
        typ: 'text',
        erwartet: 'del *.tmp',
        erlaubt: ['del *.tmp', 'del .\\*.tmp', 'del /q *.tmp', 'del *.tmp /q', 'del /p *.tmp', 'del /f *.tmp', 'erase *.tmp'],
      },
      {
        id: 'h',
        label: 'Windows: den Inhalt von `D:\\Lager` mit allen Unterordnern anzeigen',
        typ: 'text',
        erwartet: 'dir /s D:\\Lager',
        erlaubt: ['dir /s D:\\Lager', 'dir D:\\Lager /s', 'dir D:\\Lager\\ /s', 'dir /s D:\\Lager\\', 'dir D:\\Lager/s', 'dir/s D:\\Lager', 'dir /s "D:\\Lager"', 'dir "D:\\Lager" /s', 'dir /s /b D:\\Lager', 'dir D:\\Lager /s /b', 'dir /b /s D:\\Lager', 'dir D:\\Lager /b /s', 'dir D:\\Lager\\*.* /s', 'dir /s D:\\Lager\\*.*', 'dir /s D:\\Lager\\*', 'dir D:\\Lager\\* /s', 'tree /f D:\\Lager', 'tree D:\\Lager /f'],
      },
      {
        id: 'i',
        label: 'Eine Kollegin schreibt in ihrem Befehl nur den Namen `kopien`, ohne Pfad davor. Sie ist aber im Ordner `/home`. Wo würde der neue Ordner entstehen?',
        optionen: ['/home/lea/kopien', '/kopien', '/home/kopien', '/home/lea/home/kopien'],
        erwartet: '/home/kopien',
      },
    ],
    loesung: [
      'Bei `cp` und `mv` steht **zuerst die Quelle, dann das Ziel**.',
      'Ein Ordner mit Inhalt lässt sich nur mit `-r` kopieren.',
      'Umbenennen heißt unter Linux: mit `mv` auf einen neuen Namen verschieben.',
      '`*.tmp` trifft alle Namen, die auf .tmp enden. Unter Linux löscht `rm`, in der Eingabeaufforderung `del`.',
      'Besitzer 7, Gruppe 7, andere 4: `chmod 774 binden.sh`.',
      'Mit `/s` nimmt `dir` alle Unterordner dazu.',
      'Ohne `/` am Anfang ist der Pfad **relativ**. Er gilt vom aktuellen Ordner aus, also entsteht `/home/kopien`. Dafür bräuchte sie dort allerdings das Recht zu schreiben.',
    ],
  },
  {
    id: 's2-6',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K2', 'K3'],
    titel: 'Sicherungsskript der Wetterstation',
    text: 'Eine Wetterstation speichert ihre Messwerte auf einem Linux-Rechner. Am Jahresende läuft einmal dieses Skript. In `/var/wetter` liegen vorher `mo.csv`, `di.csv` und `info.txt`, der Ordner `/backup` ist leer.\na) Beschreiben Sie auf Deutsch, was die Zeilen 6, 8, 10 und 12 jeweils bewirken. Nennen Sie bei Zeile 10 auch, was die einzelnen Personengruppen danach dürfen.\nb) Nennen Sie die Dateien, die nach dem Lauf in `/var/wetter` und in `/backup/alt` liegen.\nc) Der Platz in `/backup` ist voll. Zeile 8 bricht deshalb mit einer Fehlermeldung ab, das Skript läuft aber weiter. Beschreiben Sie die Folge.',
    code: zeilen(
      '#!/bin/bash',
      'DATEN=/var/wetter',
      'ZIEL=/backup/alt',
      '',
      '# create a folder for the old files',
      'mkdir $ZIEL',
      '# copy all csv files into this folder',
      'cp $DATEN/*.csv $ZIEL',
      '# nobody may change the copies, others get no access',
      'chmod 440 $ZIEL/*.csv',
      '# delete the original files',
      'rm $DATEN/*.csv',
    ),
    musterText: 'a)\n- Zeile 6 legt den Ordner /backup/alt an.\n- Zeile 8 kopiert alle Dateien mit der Endung .csv aus /var/wetter nach /backup/alt.\n- Zeile 10 setzt die Rechte der Kopien: Besitzer und Gruppe dürfen nur lesen, andere dürfen nichts.\n- Zeile 12 löscht alle Dateien mit der Endung .csv in /var/wetter.\nb) In /var/wetter liegt noch info.txt. In /backup/alt liegen mo.csv und di.csv.\nc) Zeile 12 löscht die Messwerte trotzdem, obwohl die Kopien fehlen oder unvollständig sind. Die Daten sind verloren.',
    pruefliste: [
      'a) Zeile 6: **Ordner** /backup/alt wird angelegt',
      'a) Zeile 8: alle **csv-Dateien** werden nach /backup/alt **kopiert**',
      'a) Zeile 10: Besitzer und Gruppe dürfen **nur lesen**',
      'a) Zeile 10: Andere dürfen **nichts**',
      'a) Zeile 12: Die csv-Dateien in **/var/wetter** werden **gelöscht**',
      'b) In /var/wetter: nur **info.txt**',
      'b) In /backup/alt: **mo.csv und di.csv**',
      'c) Die Originale werden trotzdem gelöscht, **Messwerte sind verloren**',
    ],
    hinweise: 'Setz für `$DATEN` und `$ZIEL` die Pfade aus Zeile 2 und 3 ein. Bei c) zählt auch: „Es gibt keine vollständige Kopie mehr.“ Sicherer wäre es, erst zu prüfen, ob das Kopieren geklappt hat.',
  },
  {
    id: 's2-7',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K2', 'K1'],
    titel: 'Zwei Fehler im Skript der Notariatskanzlei',
    text: 'Eine Kanzlei speichert eingescannte Seiten auf einem Linux-Rechner. Ein Skript soll warnen, wenn mehr als 200 Dateien im Ordner liegen, und danach die PDF-Dateien ins Archiv verschieben. Heute liegen 35 Dateien dort. Das Skript warnt trotzdem, und die PDF-Dateien liegen danach in beiden Ordnern.\na) Lesen Sie die englische Anleitung in der Tabelle und finden Sie die zwei fehlerhaften Zeilen. Schreiben Sie beide mit Zeilennummer richtig auf.\nb) Begründen Sie jede Korrektur mit dem Kommentar darüber.\nc) Nennen Sie die kleinste Anzahl von Dateien, bei der das korrigierte Skript warnt.\nd) Geben Sie den absoluten Pfad des Archivordners an.',
    tabelle: {
      kopf: ['Command / operator', 'Description'],
      zeilen: [
        ['wc -l', 'prints the number of lines, here: one line per file'],
        ['echo', 'prints a text on the screen'],
        ['cp', 'copies files, the originals remain'],
        ['mv', 'moves files to another folder'],
        ['-eq', 'equal'],
        ['-gt', 'greater than'],
        ['-lt', 'less than'],
      ],
    },
    code: zeilen(
      '#!/bin/bash',
      'cd /srv/scans',
      '# count the files in this folder',
      'ANZAHL=$(ls | wc -l)',
      '# print a warning if there are more than 200 files',
      'if [ $ANZAHL -lt 200 ]',
      'then',
      '  echo "Warnung: Bitte aufräumen."',
      'else',
      '  echo "Alles in Ordnung."',
      'fi',
      '# move all pdf files to the archive',
      'cp *.pdf ../archiv',
    ),
    musterText: 'a) Zeile 6: `if [ $ANZAHL -gt 200 ]`. Zeile 13: `mv *.pdf ../archiv`.\nb) Zeile 6: Laut Kommentar soll die Warnung bei mehr als 200 Dateien kommen. „Mehr als“ heißt greater than, also `-gt`. Mit `-lt` warnt das Skript bei weniger als 200. Zeile 13: Laut Kommentar sollen die Dateien verschoben werden (move). `cp` kopiert nur, die Originale bleiben. Dafür braucht man `mv`.\nc) 201 Dateien.\nd) `/srv/archiv`',
    pruefliste: [
      'a) Zeile **6** gefunden und **-gt** statt -lt geschrieben',
      'a) Zeile **13** gefunden und **mv** statt cp geschrieben',
      'b) Zeile 6: „more than“ heißt **mehr als**, `-lt` heißt aber **weniger als**',
      'b) Zeile 13: „move“ heißt **verschieben**, `cp` lässt die Originale liegen',
      'c) **201**',
      'd) **/srv/archiv**',
    ],
    hinweise: 'Bei c) ist 200 falsch: `-gt` heißt größer, nicht größer oder gleich. Bei d) hilft Zeile 2: Der aktuelle Ordner ist /srv/scans, `..` führt eine Ebene höher nach /srv.',
  },
  {
    id: 's2-8',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K1', 'K2'],
    titel: 'Kurznamen im Optikerladen',
    text: 'Auf dem Linux-Server eines Optikers bist du im Ordner `/srv/laden`. Darin liegen der Ordner `kunden` und einige Dateien. Den Ordner `/backup` gibt es, und du darfst darin schreiben. In `/srv` liegt nur der Ordner `laden`. Du gibst zuerst diese vier Zeilen ein:',
    code: zeilen("alias lang='ls -l'", "alias hoch='cd ..'", "alias sichern='cp -r kunden /backup'", "alias putzen='rm *.tmp'"),
    felder: [
      { id: 'a', label: 'Du gibst `lang kunden` ein. Welcher Befehl läuft?', typ: 'text', erwartet: 'ls -l kunden', erlaubt: ['ls -l kunden'] },
      { id: 'b', label: 'Danach gibst du `hoch` ein. In welchem Ordner bist du jetzt?', typ: 'text', erwartet: '/srv', erlaubt: ['/srv', '/srv/'] },
      {
        id: 'c',
        label: 'Du bleibst in diesem Ordner und gibst `sichern` ein. Was passiert?',
        optionen: [
          'Der Ordner kunden wird wie gewünscht nach /backup kopiert.',
          'Es kommt eine Fehlermeldung, denn hier gibt es keinen Ordner kunden.',
          'Der Ordner laden wird nach /backup kopiert.',
          'Der Ordner kunden wird nach /backup verschoben.',
        ],
        erwartet: 'Es kommt eine Fehlermeldung, denn hier gibt es keinen Ordner kunden.',
      },
      {
        id: 'd',
        label: 'Mit welcher Zeile funktioniert `sichern` aus jedem Ordner?',
        optionen: ["alias sichern='cp -r ../kunden /backup'", "alias sichern='cp /srv/laden/kunden /backup'", "alias sichern='mv kunden /backup'", "alias sichern='cp -r /srv/laden/kunden /backup'"],
        erwartet: "alias sichern='cp -r /srv/laden/kunden /backup'",
      },
      {
        id: 'e',
        label: 'Was tut `putzen` in dem Ordner, in dem du es eingibst?',
        optionen: ['Es löscht alle Dateien, die auf .tmp enden.', 'Es löscht den Ordner tmp mit Inhalt.', 'Es verschiebt alle Dateien mit der Endung .tmp in den Papierkorb.', 'Es zeigt alle Dateien mit der Endung .tmp an.'],
        erwartet: 'Es löscht alle Dateien, die auf .tmp enden.',
      },
      {
        id: 'f',
        label: 'Du öffnest ein neues Fenster, in einer Startdatei steht nichts. Was gilt für `lang`?',
        optionen: ['Der Kurzname gilt weiter, denn er ist im Befehl ls gespeichert.', 'Der Kurzname gilt nur noch im Ordner /srv/laden.', 'Der Kurzname ist dort unbekannt.', 'Der Befehl ls ist gelöscht.'],
        erwartet: 'Der Kurzname ist dort unbekannt.',
      },
      {
        id: 'g',
        label: 'Schreib die Zeile, mit der du den Kurznamen `laden` für den Befehl `cd /srv/laden` festlegst.',
        typ: 'text',
        erwartet: "alias laden='cd /srv/laden'",
        erlaubt: ["alias laden='cd /srv/laden'", 'alias laden="cd /srv/laden"', "alias laden='cd /srv/laden/'", 'alias laden="cd /srv/laden/"', 'alias laden=‘cd /srv/laden’', 'alias laden=’cd /srv/laden’', 'alias laden=„cd /srv/laden“', 'alias laden=“cd /srv/laden”'],
      },
    ],
    loesung: [
      'Der Kurzname wird durch den Befehl **ersetzt**, der Rest der Zeile bleibt: Aus `lang kunden` wird `ls -l kunden`.',
      '`cd ..` führt **eine Ebene höher**, also von /srv/laden nach `/srv`.',
      'In `sichern` steht der **relative** Pfad kunden. Er gilt vom aktuellen Ordner aus, und in /srv gibt es keinen Ordner kunden.',
      'Mit dem **absoluten** Pfad `/srv/laden/kunden` klappt es überall. `-r` bleibt nötig, denn kunden ist ein Ordner.',
      '`rm` löscht sofort. Einen Papierkorb gibt es dabei nicht.',
      'Ein alias gilt nur im **aktuellen Fenster**, außer er steht in einer Startdatei. Der Befehl selbst ändert sich nie.',
      "Beim Anlegen steht der Befehl in Anführungszeichen, und um das Gleichheitszeichen sind **keine Leerzeichen**: `alias laden='cd /srv/laden'`.",
    ],
  },
  {
    id: 's2-9',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K2', 'K3'],
    titel: 'Kursordner für die Nähschule',
    text: 'Eine Nähschule legt zu Beginn des Halbjahres ihre Kursordner per Skript an. Im Ordner `/srv/kurse` liegen vorher nur die Dateien `preise.txt` und `vorlage.txt`. Das Skript selbst liegt in einem anderen Ordner. Der Block zwischen `do` und `done` läuft für jede Zahl einmal. Geh das Skript Zeile für Zeile durch.',
    code: zeilen(
      '#!/bin/bash',
      'cd /srv/kurse',
      '# create one folder for each course',
      `for NR in ${KURS_NUMMERN.join(' ')}`,
      'do',
      '  mkdir kurs$NR',
      '  cp vorlage.txt kurs$NR',
      'done',
      '# course 3 is cancelled, delete its folder',
      'rm -r kurs3',
      '# move the price list into the folder of the first course',
      'mv preise.txt kurs1',
      '# only the owner may change the template',
      'chmod 646 vorlage.txt',
    ),
    felder: [
      { id: 'a', label: 'Wie viele Ordner gibt es am Ende in `/srv/kurse`?', typ: 'zahl', erwartet: 3, stellen: 0, einheit: 'Ordner' },
      { id: 'b', label: 'Wie oft gibt es die Datei `vorlage.txt` am Ende insgesamt?', typ: 'zahl', erwartet: 4, stellen: 0, einheit: 'mal' },
      { id: 'c', label: 'Wie viele Dateien liegen am Ende in `kurs1`?', typ: 'zahl', erwartet: 2, stellen: 0, einheit: 'Dateien' },
      { id: 'd', label: 'Wie viele Dateien liegen am Ende direkt in `/srv/kurse`?', typ: 'zahl', erwartet: 1, stellen: 0, einheit: 'Datei' },
      {
        id: 'e',
        label: 'Passt Zeile 14 zum Kommentar darüber?',
        optionen: [
          'Ja, nur der Besitzer hat eine 6 und darf schreiben.',
          'Ja, mit 646 dürfen alle nur lesen.',
          'Nein, mit 646 darf der Besitzer die Vorlage nicht ändern.',
          'Nein, mit 646 dürfen auch andere die Vorlage ändern.',
        ],
        erwartet: 'Nein, mit 646 dürfen auch andere die Vorlage ändern.',
      },
      { id: 'f', label: 'Welche Zahl passt, wenn alle die Vorlage lesen dürfen, aber nur der Besitzer sie ändert?', typ: 'zahl', erwartet: 644, stellen: 0 },
    ],
    probe: () => {
      const e = konsole(KURSE, [...KURS_NUMMERN.flatMap((n) => [`mkdir kurs${n}`, `cp vorlage.txt kurs${n}`]), 'rm -r kurs3', 'mv preise.txt kurs1']);
      return {
        a: [...e.ordner].filter((x) => x.startsWith('/srv/kurse/')).length,
        b: [...e.dateien].filter((x) => x.endsWith('/vorlage.txt')).length,
        c: e.dateienIn('/srv/kurse/kurs1'),
        d: e.dateienIn('/srv/kurse'),
        f: chmodZahl('rw-r--r--'),
      };
    },
    loesung: [
      'Die Schleife läuft **viermal**. Jedes Mal entsteht ein Ordner, und eine Kopie von vorlage.txt kommt hinein.',
      'Zeile 10 löscht kurs3 **mit Inhalt**. Es bleiben **3** Ordner: kurs1, kurs2, kurs4.',
      'vorlage.txt gibt es dann einmal in jedem dieser drei Ordner und einmal als Original, zusammen **4**-mal.',
      'Zeile 12 **verschiebt** preise.txt. In kurs1 liegen damit **2** Dateien, direkt in /srv/kurse nur noch **1**, die vorlage.txt.',
      'Zeile 14: Die letzte 6 gilt für **andere**, und 6 heißt lesen und schreiben. Das widerspricht dem Kommentar. Glaub also nie dem Kommentar allein.',
      'Richtig ist Besitzer 4 + 2 = 6, Gruppe 4, andere 4: **644**.',
    ],
  },
  {
    id: 's2-10',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K1', 'K3'],
    titel: 'Befehle eines Praktikanten prüfen',
    text: 'Ein Praktikant bei einer Hausverwaltung hat sich fünf Befehle notiert. „Linux“ meint die Bash, „Windows“ die Eingabeaufforderung (cmd). Die Dateien und Ordner, die laut der Spalte „Was soll passieren?“ kopiert, gelöscht, umbenannt oder geändert werden sollen, liegen im aktuellen Ordner. `/srv/web` gibt es auf dem Linux-Rechner schon.\nZeichnen Sie die Tabelle ab. Beurteilen Sie jeden Befehl mit „richtig“ oder „falsch“. Schreiben Sie bei jedem falschen Befehl die Korrektur dazu. Begründen Sie bei Nr. 4 und Nr. 5 auch, was falsch war.',
    tabelle: {
      kopf: ['Nr.', 'System', 'Was soll passieren?', 'Notierter Befehl', 'Ihr Urteil'],
      zeilen: [
        ['1', 'Linux', 'Datei logo.png nach /srv/web kopieren', 'copy logo.png /srv/web', ''],
        ['2', 'Linux', 'Ordner bilder mit Inhalt nach /srv/web kopieren', 'cp bilder /srv/web', ''],
        ['3', 'Windows', 'Datei alt.txt löschen', 'del alt.txt', ''],
        ['4', 'Linux', 'Datei miete.txt in miete_alt.txt umbenennen', 'mv miete_alt.txt miete.txt', ''],
        ['5', 'Linux', 'start.sh: Besitzer alles, Gruppe nur lesen, andere nichts', 'chmod 047 start.sh', ''],
      ],
    },
    musterTabelle: {
      kopf: ['Nr.', 'Urteil', 'Korrektur', 'Grund'],
      zeilen: [
        ['1', 'falsch', 'cp logo.png /srv/web', 'copy ist ein Windows-Befehl, unter Linux heißt er cp.'],
        ['2', 'falsch', 'cp -r bilder /srv/web', 'Für einen Ordner mit Inhalt fehlt -r.'],
        ['3', 'richtig', '–', '–'],
        ['4', 'falsch', 'mv miete.txt miete_alt.txt', 'Zuerst kommt die Quelle, dann das Ziel.'],
        ['5', 'falsch', 'chmod 740 start.sh', 'Die Reihenfolge ist Besitzer, Gruppe, andere: 7, 4, 0.'],
      ],
    },
    pruefliste: [
      'Nr. 1: Korrektur `cp logo.png /srv/web`',
      'Nr. 2: Korrektur `cp -r bilder /srv/web`',
      'Nr. 3: als **richtig** erkannt',
      'Nr. 4: Korrektur `mv miete.txt miete_alt.txt`',
      'Nr. 4: Grund: **Quelle zuerst**, dann Ziel',
      'Nr. 5: Korrektur `chmod 740 start.sh`',
      'Nr. 5: Grund: Reihenfolge **Besitzer, Gruppe, andere**',
    ],
    hinweise: 'Der Befehl in Nr. 4 bricht ab, solange es keine Datei miete_alt.txt gibt. Gäbe es sie, würde sie die miete.txt überschreiben.',
  },
  {
    id: 's2-11',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Ordner im Bootsverleih',
    text: 'Auf dem Windows-PC eines Bootsverleihs hast du in der Eingabeaufforderung den Befehl `dir` eingegeben. Du siehst einen Auszug der Ausgabe. Vor dem Zeichen `>` steht der Ordner, in dem du gerade bist. `<DIR>` heißt Ordner. Der Ordner `E:\\Sicherung` ist vorhanden und leer.',
    code: zeilen(
      'D:\\Verleih>dir',
      ' Verzeichnis von D:\\Verleih',
      '',
      '03.05.  09:12    <DIR>          Boote',
      '03.05.  09:15    <DIR>          Fotos',
      ...VERLEIH_DATEIEN.map(([name, groesse]) => `03.05.  10:02            ${groesse} ${name}`),
    ),
    felder: [
      { id: 'a', label: 'Du gibst `copy *.pdf E:\\Sicherung` ein. Wie viele Dateien werden kopiert?', typ: 'zahl', erwartet: 3, stellen: 0, einheit: 'Dateien' },
      { id: 'b', label: 'Wie lautet der absolute Pfad von `kunden.xlsx`?', typ: 'text', erwartet: 'D:\\Verleih\\kunden.xlsx', erlaubt: ['D:\\Verleih\\kunden.xlsx', '"D:\\Verleih\\kunden.xlsx"'] },
      { id: 'c', label: 'Du gibst `cd Boote` ein und danach `cd ..\\Fotos`. In welchem Ordner bist du jetzt? Gib den absoluten Pfad an.', typ: 'text', erwartet: 'D:\\Verleih\\Fotos', erlaubt: ['D:\\Verleih\\Fotos', 'D:\\Verleih\\Fotos\\', 'D:\\Verleih\\Fotos>'] },
      {
        id: 'd',
        label: 'Von dort aus willst du `regeln.pdf` in den Ordner `Boote` verschieben. Welcher Befehl passt?',
        optionen: ['move regeln.pdf ..\\Boote', 'move ..\\regeln.pdf Boote', 'move ..\\regeln.pdf ..\\Boote', 'copy ..\\regeln.pdf ..\\Boote'],
        erwartet: 'move ..\\regeln.pdf ..\\Boote',
      },
      { id: 'e', label: 'Du bist wieder in `D:\\Verleih`. Was zeigt `dir /s` zusätzlich zu `dir`?', optionen: ['gelöschte Dateien', 'den Inhalt der Ordner Boote und Fotos', 'die Rechte der Dateien', 'nur die Namen der Ordner'], erwartet: 'den Inhalt der Ordner Boote und Fotos' },
      { id: 'f', label: 'Welcher Teil von `dir /s D:\\Verleih` ist der Parameter, der festlegt, wie `dir` arbeitet?', optionen: ['dir', '/s', 'D:', 'D:\\Verleih'], erwartet: '/s' },
      {
        id: 'g',
        label: 'Auf einem Linux-Server liegt derselbe Ordner unter `/srv/verleih`. Mit welchem Befehl zeigst du dort seinen Inhalt an, egal in welchem Ordner du bist?',
        typ: 'text',
        erwartet: 'ls /srv/verleih',
        erlaubt: ['ls /srv/verleih', 'ls /srv/verleih/', 'ls -l /srv/verleih', 'ls -l /srv/verleih/', 'ls -la /srv/verleih', 'ls -la /srv/verleih/', 'ls -al /srv/verleih', 'ls -al /srv/verleih/', 'ls -a /srv/verleih', 'ls -a /srv/verleih/', 'ls /srv/verleih -l', 'ls -lh /srv/verleih', 'ls -lh /srv/verleih/', 'ls -lah /srv/verleih', 'ls -lah /srv/verleih/', 'dir /srv/verleih'],
      },
    ],
    probe: () => ({ a: VERLEIH_DATEIEN.filter(([name]) => name.endsWith('.pdf')).length }),
    loesung: [
      '`*.pdf` trifft alle Namen, die auf .pdf enden: mietvertrag, preise und regeln, also **3** Dateien.',
      'Ein **absoluter** Pfad beginnt unter Windows mit dem Laufwerk: `D:\\Verleih\\kunden.xlsx`.',
      '`cd Boote` geht hinein, `..` wieder eine Ebene höher nach D:\\Verleih, von dort weiter nach **Fotos**.',
      'In Fotos liegen weder regeln.pdf noch Boote. Beides ist eine Ebene höher, also steht vor **Quelle und Ziel** ein `..\\`. Mit `copy` bliebe das Original liegen.',
      '`dir` ist der Name, `/s` der Parameter (mit allen Unterordnern), `D:\\Verleih` der Pfad.',
      'Unter Linux heißt der Befehl `ls`. Mit dem Pfad ab der Wurzel `/` klappt er aus jedem Ordner.',
    ],
  },
];
