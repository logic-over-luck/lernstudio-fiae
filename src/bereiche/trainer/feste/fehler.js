// Feste Aufgaben zu C2 Code erklären, Fehler finden, Pseudocode schreiben (AP1-11-1-2). Format: ../modellieren/README.md, dazu `code`, freie Felder (`typ`),
// `art: 'schreiben'` und `probe`; nur Aufgaben mit `k` kommen in die Wiederholung (../wiederholung.js).
// `probe` baut den gezeigten Code nach und rechnet wirklich; der Test vergleicht mit `erwartet`.
import { wahl, zahl } from './rechnen/hilfen.js';

const zeilen = (...z) => z.join('\n');
const SP = 'AP1-11-1-2';
const ARTEN = ['formaler Fehler', 'Laufzeitfehler', 'logischer Fehler'];
const SCHLEIFEN = ['zählergesteuert', 'kopfgesteuert', 'fußgesteuert'];

export default [
  {
    id: 'c2-1',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Temperatur im Serverraum',
    text: 'Ein Rechenzentrum überwacht seine Serverräume mit Sensoren. Eine Kollegin hat dafür diese Funktion geschrieben. **Erläutere die Zeilen 3, 4, 5 und 6.**',
    code: zeilen(
      'FUNCTION checkTemperatures(sensors, maximum):',
      '    alarms = 0',
      '    FOR EACH sensor IN sensors:',
      '        IF sensor.temperature > maximum:',
      '            PRINT sensor.room, " is too warm."',
      '            alarms = alarms + 1',
      '    RETURN alarms',
      'END FUNCTION',
    ),
    musterText:
      '- **Zeile 3:** Geht jeden Sensor aus der übergebenen Liste einzeln durch.\n- **Zeile 4:** Prüft, ob die Temperatur des Sensors über dem erlaubten Höchstwert liegt.\n- **Zeile 5:** Gibt eine Warnung mit dem Namen des Raums aus, wenn es dort zu warm ist.\n- **Zeile 6:** Erhöht die Zahl der Alarme um 1, wenn der Raum zu warm ist.\nAndere Formulierungen sind genauso gut, wenn der Sinn stimmt.',
    pruefliste: [
      'Zeile 3: Bei mir steht, dass **jeder** Sensor einzeln an die Reihe kommt.',
      'Zeile 4: Bei mir steht, dass die Temperatur mit dem Höchstwert verglichen wird.',
      'Zeile 4: Bei mir steht sinngemäß „über“ (auch: höher als, überschreitet), nicht „mindestens“.',
      'Zeile 5: Bei mir steht, dass eine Warnung mit dem Raum ausgegeben wird, und wann das passiert.',
      'Zeile 6: Bei mir steht, dass die Alarme gezählt werden (um 1 erhöht).',
      'Ich habe ganze Sätze geschrieben und Wörter aus dem Fall benutzt (Sensor, Temperatur, Raum).',
    ],
    hinweise: 'Nur übersetzt? „Für jeden sensor in sensors“ oder „Wenn temperature größer maximum“ sagt noch nicht, was im Rechenzentrum passiert. Schreib den Satz dann noch einmal neu.',
  },
  {
    id: 'c2-2',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Liegeplatz im Hafen',
    text: 'Ein Yachthafen vergibt freie Liegeplätze mit dieser Funktion. Welche Erläuterung passt genau zur jeweiligen Zeile?',
    code: zeilen(
      'Funktion findeLiegeplatz(plaetze, boot):',
      '    Für jeden platz in plaetze:',
      '        Wenn platz.frei UND platz.laenge >= boot.laenge:',
      '            platz.frei = Falsch',
      '            Rückgabe platz.nummer',
      '    Rückgabe 0',
      'Ende Funktion',
    ),
    felder: [
      {
        id: 'z2',
        label: 'Zeile 2',
        optionen: ['Zählt, wie viele Liegeplätze es im Hafen gibt.', 'Wählt den längsten Liegeplatz aus.', 'Geht die Liegeplätze der Reihe nach einzeln durch.'],
        erwartet: 'Geht die Liegeplätze der Reihe nach einzeln durch.',
      },
      {
        id: 'z3',
        label: 'Zeile 3',
        optionen: [
          'Prüft, ob der Platz frei ist oder das Boot hineinpasst.',
          'Prüft, ob der Platz frei und mindestens so lang wie das Boot ist.',
          'Prüft, ob der Platz frei und höchstens so lang wie das Boot ist.',
          'Prüft, ob der Platz frei und auf jeden Fall länger als das Boot ist.',
        ],
        erwartet: 'Prüft, ob der Platz frei und mindestens so lang wie das Boot ist.',
      },
      {
        id: 'z4',
        label: 'Zeile 4',
        optionen: ['Merkt sich, dass der Platz jetzt belegt ist.', 'Prüft, ob der Platz schon belegt ist.', 'Löscht den Platz aus der Liste der Liegeplätze.'],
        erwartet: 'Merkt sich, dass der Platz jetzt belegt ist.',
      },
      {
        id: 'z5',
        label: 'Zeile 5',
        optionen: ['Zeigt die Nummer des Platzes an und sucht danach weiter.', 'Gibt zurück, wie viele Plätze frei sind.', 'Liefert die Nummer des Platzes und beendet die Suche.'],
        erwartet: 'Liefert die Nummer des Platzes und beendet die Suche.',
      },
      {
        id: 'z6',
        label: 'Zeile 6',
        optionen: ['Setzt die Nummer des gefundenen Platzes auf 0 zurück.', 'Meldet mit 0, dass kein passender Platz gefunden wurde.', 'Liefert am Ende immer eine 0, auch nach einem Treffer.'],
        erwartet: 'Meldet mit 0, dass kein passender Platz gefunden wurde.',
      },
    ],
    loesung: [
      'Zeile 2: „Für jeden … in …“ nimmt sich einen Platz nach dem anderen vor.',
      'Zeile 3: UND heißt, dass beides stimmen muss. `>=` heißt „mindestens“: Ein genau gleich langer Platz passt auch.',
      'Zeile 4: Hier steht kein Vergleich, sondern eine Zuweisung. Der Platz wird auf „nicht frei“ gesetzt.',
      'Zeile 5: Die Rückgabe liefert die Nummer und beendet die Funktion sofort.',
      'Zeile 6: Diese Zeile wird nur erreicht, wenn die Schleife ohne Treffer zu Ende gelaufen ist.',
    ],
  },
  {
    id: 'c2-3',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K3'],
    titel: 'Rabatt in der Gärtnerei',
    text: 'Eine Gärtnerei gibt ab einem Einkauf von 100 € einen Rabatt von 5 %. Der folgende Pseudocode soll den Rechnungsbetrag berechnen, liefert bei großen Einkäufen aber viel zu kleine Beträge.\n**a)** Erläutere, warum der Pseudocode nicht richtig funktioniert.\n**b)** Berichtige die fehlerhafte Zeile.',
    code: zeilen(
      'Funktion berechneRechnung(positionen):',
      '    summe = 0',
      '    Für jede position in positionen:',
      '        summe = summe + position.preis * position.menge',
      '    Wenn summe >= 100:',
      '        summe = summe * 0.05',
      '    Rückgabe summe',
      'Ende Funktion',
    ),
    musterText:
      '**a)** In Zeile 6 wird die Summe mit 0,05 malgenommen. Dadurch bleiben nur 5 % der Summe übrig, bei 200 € also 10 €. Es sollen aber nur 5 % abgezogen werden. Übrig bleiben müssen 95 %, bei 200 € also 190 €.\n**b)** `summe = summe * 0.95`',
    pruefliste: [
      'Ich habe Zeile 6 als fehlerhaft genannt.',
      'Bei mir steht, was die Zeile tut: Sie rechnet die Summe mal 0,05.',
      'Bei mir steht, was deshalb herauskommt: nur 5 % der Summe, also nur der Rabatt.',
      'Bei mir steht, was richtig wäre: 5 % abziehen, 95 % bleiben übrig.',
      'Meine neue Zeile rechnet mal 0,95 (oder zieht `summe * 0.05` von der Summe ab).',
      'Ich habe die ganze Zeile neu geschrieben und sonst nichts geändert.',
    ],
    hinweise: 'Auch richtig: `summe = summe - summe * 0.05`. Die Grenze in Zeile 5 stimmt, denn „ab 100 €“ heißt `>= 100`.',
  },
  {
    id: 'c2-4',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K3'],
    titel: 'Warnung bei knappen Lizenzen',
    text: 'Ein Skript soll warnen, wenn **mehr als 80 %** der gekauften Lizenzen vergeben sind. Es bringt die Warnung aber schon, wenn erst 150 von 500 Lizenzen vergeben sind. Lies den Auszug aus der Anleitung und **berichtige die zwei fehlerhaften Zeilen**.\nManual: To compare two values, put an operator between them. `Write-Host` shows a text on the screen.',
    tabelle: {
      kopf: ['Operator', 'Description'],
      zeilen: [
        ['-eq', 'equals'],
        ['-ne', 'not equals'],
        ['-gt', 'greater than'],
        ['-ge', 'greater than or equal'],
        ['-lt', 'less than'],
        ['-le', 'less than or equal'],
      ],
    },
    code: zeilen(
      '$Vergeben = 150',
      '$Gesamt = 500',
      '$Prozent = ($Vergeben / $Gesamt) * 10',
      'if ($Prozent -lt 80)',
      '{ Write-Host "Warnung: Die Lizenzen werden knapp." }',
      'else',
      '{ Write-Host "Es sind genug Lizenzen frei." }',
    ),
    musterText:
      '**Zeile 3:** `$Prozent = ($Vergeben / $Gesamt) * 100`\n**Zeile 4:** `if ($Prozent -gt 80)`\nProbe mit den Werten aus dem Skript: 150 / 500 * 100 = 30. 30 ist nicht größer als 80, also kommt keine Warnung mehr.',
    pruefliste: [
      'Ich habe genau zwei Zeilen geändert: Zeile 3 und Zeile 4.',
      'Zeile 3 rechnet jetzt mal 100.',
      'Zeile 4 vergleicht jetzt mit `-gt`.',
      'Ich habe beide Zeilen ganz hingeschrieben.',
      'Ich habe mit 150 und 500 nachgerechnet: Es kommt keine Warnung mehr.',
    ],
    hinweise: '`-ge 80` ist hier falsch: „mehr als 80 %“ schließt genau 80 % nicht ein. Hast du statt des Vergleichs die beiden Texte vertauscht? Dann kommt bei genau 80 % die Warnung, obwohl sie noch nicht kommen soll.',
  },
  {
    id: 'c2-5',
    art: 'fehler',
    raum: ['AP1'],
    sp: SP,
    k: ['K3'],
    titel: 'Kleinster Messwert',
    text: 'Diese Funktion soll den kleinsten Wert einer Messreihe finden. Aufgerufen wird sie mit `kleinsterWert([23, 17, 31])`. Vergleiche, was herauskommt, mit dem, was herauskommen soll, und berichtige die fehlerhafte Zeile.',
    code: zeilen(
      'Funktion kleinsterWert(messwerte):',
      '    kleinster = 0',
      '    Für jeden wert in messwerte:',
      '        Wenn wert < kleinster:',
      '            kleinster = wert',
      '    Rückgabe kleinster',
      'Ende Funktion',
    ),
    felder: [
      { id: 'ist', label: 'Das liefert der Code', typ: 'zahl', erwartet: 0 },
      { id: 'soll', label: 'Das müsste er liefern', typ: 'zahl', erwartet: 17 },
      { id: 'zeile', label: 'Fehlerhafte Zeile', optionen: ['Zeile 2', 'Zeile 3', 'Zeile 4', 'Zeile 5', 'Zeile 6'], erwartet: 'Zeile 2' },
      { id: 'neu', label: 'So lautet die Zeile richtig', optionen: ['kleinster = 1', 'kleinster = -1', 'kleinster = messwerte[0]', 'kleinster = Falsch'], erwartet: 'kleinster = messwerte[0]' },
    ],
    loesung: [
      'Durchspielen: kleinster startet bei 0. 23 < 0, 17 < 0 und 31 < 0 sind alle falsch. Zeile 5 läuft nie, zurück kommt **0**.',
      'Richtig wäre **17**.',
      'Schuld ist der Startwert in **Zeile 2**: Die 0 ist schon kleiner als alle Messwerte.',
      'Startest du mit dem ersten Messwert, geht es auf: 23 → 17 < 23 ist wahr, also 17 → 31 < 17 ist falsch. Ergebnis 17.',
    ],
    probe: () => {
      const f = (messwerte, start) => {
        let kleinster = start;
        for (const wert of messwerte) if (wert < kleinster) kleinster = wert;
        return kleinster;
      };
      const m = [23, 17, 31];
      return { ist: f(m, 0), soll: f(m, m[0]) };
    },
  },
  {
    id: 'c2-6',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K4'],
    titel: 'Lohn aus Stunden und Stundensätzen',
    text: 'Eine Zeitarbeitsfirma berechnet mit dieser Funktion den Lohn einer Woche. Beide Arrays gehören zusammen: Der erste Stundensatz gilt für die ersten Stunden und so weiter. **Erläutere, welches Problem bei den übergebenen Daten entsteht.**',
    code: zeilen(
      'double calculateWages(int[] hours, double[] rates)',
      '{',
      '    double total = 0;',
      '    for (int i = 0; i < hours.Length; i++)',
      '    {',
      '        total = total + hours[i] * rates[i];',
      '    }',
      '    return total;',
      '}',
      'int[] hours = { 8, 6, 7, 5 };',
      'double[] rates = { 21.5, 19.0, 24.0 };',
      'double result = calculateWages(hours, rates);',
    ),
    musterText:
      'Das Array hours hat 4 Werte (Index 0 bis 3), das Array rates nur 3 (Index 0 bis 2). Die Schleife richtet sich nach hours. Im 4. Durchlauf ist i = 3, und Zeile 6 will `rates[3]` lesen. Diesen Index gibt es nicht. Deshalb bricht das Programm zur Laufzeit ab, und es kommt kein Lohn heraus.',
    pruefliste: [
      'Ich habe beide Längen genannt: 4 und 3 Werte.',
      'Ich habe die Indizes genannt: `rates` hat nur 0 bis 2.',
      'Ich habe die Stelle genannt: 4. Durchlauf, i = 3.',
      'Bei mir steht, dass `rates[3]` gelesen werden soll und nicht existiert.',
      'Bei mir steht die Folge: Das Programm bricht während der Ausführung ab (Laufzeitfehler).',
    ],
    hinweise: '„Die Arrays sind verschieden lang“ allein reicht nicht. Es fehlt, an welcher Stelle das Programm scheitert und was dann passiert. Wäre `rates` länger als `hours`, würde nichts abbrechen.',
  },
  {
    id: 'c2-7',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4'],
    titel: 'Welche Eingabe bringt das Programm zum Absturz?',
    text: 'Eine Druckerei rechnet mit dieser Python-Funktion die Kosten je Seite aus und bildet den Durchschnitt. `len(x)` liefert die Anzahl der Werte. Was passiert bei den fünf Aufrufen?',
    code: zeilen(
      'def kosten_je_seite(kosten, seiten):',
      '    summe = 0',
      '    i = 0',
      '    while i < len(kosten):',
      '        summe = summe + kosten[i] / seiten[i]',
      '        i = i + 1',
      '    return summe / len(kosten)',
    ),
    felder: [
      ['a', '`kosten_je_seite([30, 12], [100, 40])`', 'läuft durch'],
      ['b', '`kosten_je_seite([30, 12, 9], [100, 40])`', 'Abbruch: Index zu groß'],
      ['c', '`kosten_je_seite([30, 12], [100, 0])`', 'Abbruch: Teilen durch 0'],
      ['d', '`kosten_je_seite([30, 12], [100, 40, 60])`', 'läuft durch'],
      ['e', '`kosten_je_seite([], [])`', 'Abbruch: Teilen durch 0'],
    ].map(([id, label, erwartet]) => ({ id, label, optionen: ['läuft durch', 'Abbruch: Index zu groß', 'Abbruch: Teilen durch 0'], erwartet })),
    loesung: [
      'Aufruf 1: Beide Listen haben 2 Werte, kein Teiler ist 0. Das Programm **läuft durch**.',
      'Aufruf 2: Die Schleife läuft bis i = 2, seiten hat aber nur die Indizes 0 und 1. `seiten[2]` gibt es nicht: **Index zu groß**.',
      'Aufruf 3: Im 2. Durchlauf wird 12 / 0 gerechnet: **Teilen durch 0**.',
      'Aufruf 4: Die Schleife richtet sich nach kosten. Die 60 wird nie gelesen, das Programm **läuft durch**.',
      'Aufruf 5: Bei leeren Listen läuft die Schleife gar nicht. In Zeile 7 steht dann 0 / 0: **Teilen durch 0**.',
    ],
    probe: () => {
      const f = (kosten, seiten) => {
        const hole = (l, i) => {
          if (i >= l.length) throw new Error('Abbruch: Index zu groß');
          return l[i];
        };
        const teile = (x, y) => {
          if (y === 0) throw new Error('Abbruch: Teilen durch 0');
          return x / y;
        };
        try {
          let summe = 0;
          let i = 0;
          while (i < kosten.length) {
            summe = summe + teile(hole(kosten, i), hole(seiten, i));
            i = i + 1;
          }
          teile(summe, kosten.length);
          return 'läuft durch';
        } catch (fehler) {
          return fehler.message;
        }
      };
      return { a: f([30, 12], [100, 40]), b: f([30, 12, 9], [100, 40]), c: f([30, 12], [100, 0]), d: f([30, 12], [100, 40, 60]), e: f([], []) };
    },
  },
  {
    id: 'c2-8',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Fehlerarten im Alltag',
    text: 'Ein Team sammelt Fehlermeldungen zu seiner Software. Um welche Fehlerart geht es jeweils?',
    felder: [
      ['a', 'Eine Rechnung zeigt nur den Steuerbetrag statt des Bruttopreises. Eine Meldung gab es nicht.', 'logischer Fehler'],
      ['b', 'In einer Zeile steht `whlie` statt `while`. Das Programm lässt sich nicht starten.', 'formaler Fehler'],
      ['c', 'Das Programm läuft seit Wochen. Heute fehlt die Datei mit den Preisen, und beim Öffnen stürzt es ab.', 'Laufzeitfehler'],
      ['d', 'Mengenrabatt gibt es ab 10 Stück. Wer genau 10 Stück kauft, bekommt ihn aber nicht.', 'logischer Fehler'],
      ['e', 'Ein Benutzer tippt „zwölf“ in ein Zahlenfeld. Beim Umwandeln in eine Zahl bricht das Programm ab.', 'Laufzeitfehler'],
      ['f', 'In einem C#-Programm fehlt am Ende einer Anweisung das Semikolon.', 'formaler Fehler'],
    ].map(([id, label, erwartet]) => ({ id, label, optionen: ARTEN, erwartet })),
    loesung: [
      '**Startet es nicht**, weil eine Schreibregel verletzt ist, ist es ein formaler Fehler: das falsch geschriebene Schlüsselwort und das fehlende Semikolon.',
      '**Startet es und bricht bei bestimmten Daten ab**, ist es ein Laufzeitfehler: die fehlende Datei und der Text statt einer Zahl.',
      '**Läuft es durch und liefert etwas Falsches**, ist es ein logischer Fehler: der falsche Betrag und die falsch gesetzte Grenze (`>` statt `>=`).',
    ],
  },
  {
    id: 'c2-9',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K6'],
    titel: 'Geräteprüfung in Pseudocode',
    text: 'Ein Betrieb muss seine Elektrogeräte regelmäßig prüfen lassen. Schreib in Pseudocode die Funktion `pruefeGeraete(geraete)`. Sie bekommt eine Liste von Geräten und macht Folgendes:\n- Für jedes Gerät: Liegt die letzte Prüfung **mehr als 12 Monate** zurück (`geraet.monate`), wird `sendeErinnerung(geraet.standort)` aufgerufen und die Erinnerung mitgezählt.\n- Sonst wird `geraet.status` auf „geprüft“ gesetzt.\n- Am Ende gibt die Funktion zurück, wie viele Erinnerungen verschickt wurden.',
    musterText:
      '`Funktion pruefeGeraete(geraete)`\n`    anzahl = 0`\n`    Für jedes geraet in geraete`\n`        Wenn geraet.monate > 12 dann`\n`            sendeErinnerung(geraet.standort)`\n`            anzahl = anzahl + 1`\n`        Sonst`\n`            geraet.status = "geprüft"`\n`        Ende Wenn`\n`    Ende Für`\n`    Rückgabe anzahl`\n`Ende Funktion`',
    pruefliste: [
      'Ein Zähler wird **vor** der Schleife auf 0 gesetzt.',
      'Eine Schleife geht jedes Gerät der Liste durch.',
      'Die Bedingung heißt größer als 12 (nicht `>=`).',
      'Im Wenn-Zweig stehen beide Schritte: Erinnerung senden und Zähler erhöhen.',
      'Der Sonst-Zweig setzt den Status auf „geprüft“.',
      'Die Rückgabe steht **hinter** der Schleife und nicht in ihr.',
      'An der Einrückung sieht man, was in der Schleife und was in den Zweigen steht.',
    ],
    hinweise: 'Es zählt die Logik, nicht die Schreibweise. `FOR EACH`, `for` oder „Für jedes“ sind gleich gut, Klammern und Doppelpunkte sind egal. Auch eine Schleife mit Index von 0 bis Länge − 1 ist richtig, ebenso erst auf `<= 12` zu prüfen und die beiden Zweige zu tauschen. Hak die Punkte dann sinngemäß ab.',
  },
  {
    id: 'c2-10',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K6'],
    titel: 'Etikettendrucker mit Papierstau',
    text: 'Eine Funktion soll einen Auftrag an einen Etikettendrucker geben. Das Array `auftrag[]` enthält im Index 0 die Breite, im Index 1 die Höhe und im Index 2 die Anzahl der Etiketten. Diese Funktionen gibt es schon:\n- `setzeFormat(int, int)` – übergibt Breite und Höhe an den Drucker\n- `druckeEtikett()` – druckt genau ein Etikett im gesetzten Format\n- `bool hatPapierstau()` – liefert wahr, wenn das Papier klemmt, sonst falsch\nGedruckt werden darf nur, solange kein Papierstau vorliegt. **Ergänze den Pseudocode** so, dass die gewünschte Anzahl gedruckt wird.',
    code: zeilen('Funktion druckeAuftrag(auftrag[])', '    i = 0', '    stau = hatPapierstau()', '    …', 'Ende Funktion'),
    musterText:
      '`Funktion druckeAuftrag(auftrag[])`\n`    i = 0`\n`    stau = hatPapierstau()`\n`    setzeFormat(auftrag[0], auftrag[1])`\n`    Solange i < auftrag[2] UND stau = falsch`\n`        druckeEtikett()`\n`        stau = hatPapierstau()`\n`        i = i + 1`\n`    Ende Solange`\n`Ende Funktion`',
    pruefliste: [
      'Das Format wird vor der Schleife gesetzt, mit `auftrag[0]` und `auftrag[1]`.',
      'Die Schleife läuft, solange i kleiner als `auftrag[2]` ist (nicht `<=`).',
      'Die Bedingung prüft zusätzlich, dass kein Stau vorliegt, verbunden mit UND.',
      'In der Schleife wird genau ein Etikett gedruckt.',
      'In der Schleife wird der Papierstau **neu abgefragt**.',
      'In der Schleife wird i um 1 erhöht.',
    ],
    hinweise: 'Es zählt die Logik, nicht die Schreibweise. Am sichersten ist die Reihenfolge der Musterlösung: erst drucken, dann neu abfragen. Eine andere Reihenfolge der drei Zeilen ließ die IHK bei einer ähnlichen Aufgabe gelten. Auch richtig: `Für i von 0 bis auftrag[2] − 1`, wenn du darin vor jedem Druck den Stau prüfst und dann abbrichst; hak die Punkte dann sinngemäß ab. Fragst du `hatPapierstau()` direkt in der Bedingung ab, ist das auch richtig, dann entfällt die neue Abfrage in der Schleife.',
  },
  {
    id: 'c2-11',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K7'],
    titel: 'Rechnungen verschicken: Anweisungen ordnen',
    text: 'Ein Programm soll jedem Kunden alle seine offenen Rechnungen schicken. `holeKunden()` liefert die Liste der Kunden, `holeRechnungen(kunde)` die Rechnungen eines Kunden, `sende(kunde, rechnung)` verschickt eine Rechnung. Ordne die neun Anweisungen A bis I den Zeilen 1 bis 9 zu. Hole eine Liste immer, **bevor** du ihren Zähler auf 0 setzt.\nDie Zeilen 4 bis 9 liegen in der äußeren Schleife, die Zeilen 7 und 8 zusätzlich in der inneren.',
    tabelle: {
      kopf: ['', 'Anweisung'],
      zeilen: [
        ['A', 'rNr = 0'],
        ['B', 'kunden[] = holeKunden()'],
        ['C', 'kNr = kNr + 1'],
        ['D', 'Solange rNr < Anzahl der Elemente in rechnungen[]'],
        ['E', 'sende(kunden[kNr], rechnungen[rNr])'],
        ['F', 'kNr = 0'],
        ['G', 'rechnungen[] = holeRechnungen(kunden[kNr])'],
        ['H', 'Solange kNr < Anzahl der Elemente in kunden[]'],
        ['I', 'rNr = rNr + 1'],
      ],
    },
    felder: [...'BFHGADEIC'].map((erwartet, i) => ({
      id: `p${i + 1}`,
      label: `Zeile ${i + 1}${i >= 3 ? (i === 6 || i === 7 ? ' (in der inneren Schleife)' : ' (in der äußeren Schleife)') : ''}`,
      optionen: [...'ABCDEFGHI'],
      erwartet,
    })),
    loesung: [
      'Außen stehen die Kunden, innen die Rechnungen, denn jede Rechnung gehört zu einem Kunden.',
      'Zeile 1 bis 3: Kundenliste holen (**B**), Zähler auf 0 (**F**), äußere Schleife (**H**).',
      'Zeile 4 und 5: Für diesen Kunden die Rechnungen holen (**G**) und ihren Zähler auf 0 setzen (**A**). Das passiert bei jedem Kunden neu.',
      'Zeile 6 bis 8: Innere Schleife (**D**), eine Rechnung schicken (**E**), Rechnungszähler erhöhen (**I**).',
      'Zeile 9: Erst wenn alle Rechnungen verschickt sind, kommt der nächste Kunde (**C**).',
    ],
  },
  {
    id: 'c2-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Gleiche Bedingung, andere Schleife',
    text: 'Zwei Funktionen entnehmen einem Lager so lange je 3 Teile, bis höchstens 5 übrig sind. Beide zählen die Entnahmen. Was geben die vier Aufrufe zurück, und welche Schleifenart steckt in den beiden Funktionen?',
    code: zeilen(
      'Funktion entnahmeA(vorrat)',
      '    runden = 0',
      '    Solange vorrat > 5',
      '        vorrat = vorrat - 3',
      '        runden = runden + 1',
      '    Ende Solange',
      '    Rückgabe runden',
      'Ende Funktion',
      '',
      'Funktion entnahmeB(vorrat)',
      '    runden = 0',
      '    Wiederhole',
      '        vorrat = vorrat - 3',
      '        runden = runden + 1',
      '    solange vorrat > 5',
      '    Rückgabe runden',
      'Ende Funktion',
    ),
    felder: [
      { id: 'a1', label: '`entnahmeA(11)`', typ: 'zahl', erwartet: 2 },
      { id: 'b1', label: '`entnahmeB(11)`', typ: 'zahl', erwartet: 2 },
      { id: 'a2', label: '`entnahmeA(5)`', typ: 'zahl', erwartet: 0 },
      { id: 'b2', label: '`entnahmeB(5)`', typ: 'zahl', erwartet: 1 },
      { id: 'sa', label: 'Schleifenart in entnahmeA', optionen: SCHLEIFEN, erwartet: 'kopfgesteuert' },
      { id: 'sb', label: 'Schleifenart in entnahmeB', optionen: SCHLEIFEN, erwartet: 'fußgesteuert' },
    ],
    loesung: [
      'Mit 11 läuft es in beiden gleich: 11 → 8 → 5, dann ist 5 > 5 falsch. Das sind **2** Runden.',
      'entnahmeA(5): Die Bedingung wird zuerst geprüft. 5 > 5 ist falsch, die Schleife läuft gar nicht: **0**.',
      'entnahmeB(5): Erst wird entnommen, dann geprüft. Eine Runde läuft immer: **1**.',
      'Bedingung vor dem Durchlauf heißt **kopfgesteuert**, Bedingung nach dem Durchlauf heißt **fußgesteuert**.',
    ],
    probe: () => {
      const a = (vorrat) => {
        let runden = 0;
        while (vorrat > 5) {
          vorrat = vorrat - 3;
          runden = runden + 1;
        }
        return runden;
      };
      const b = (vorrat) => {
        let runden = 0;
        do {
          vorrat = vorrat - 3;
          runden = runden + 1;
        } while (vorrat > 5);
        return runden;
      };
      return { a1: a(11), b1: b(11), a2: a(5), b2: b(5) };
    },
  },
  {
    id: 'c2-13',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Die passende Schleife wählen',
    text: 'Welche Schleifenart passt am besten?',
    felder: [
      ['a', 'Ein Automat zeigt sein Menü an und wiederholt das, solange der Kunde nicht „Fertig“ drückt. Einmal muss das Menü immer erscheinen.', 'fußgesteuert'],
      ['b', 'Für jeden der 12 Monate wird der Umsatz ausgegeben.', 'zählergesteuert'],
      ['c', 'Zeilen einer Datei werden gelesen, solange noch eine da ist. Die Datei kann auch leer sein.', 'kopfgesteuert'],
      ['d', 'Ein Kunde gibt eine Menge ein. Das wird wiederholt, solange die Eingabe ungültig ist.', 'fußgesteuert'],
      ['e', 'Eine Pumpe läuft, solange der Füllstand über 20 % liegt. Vor jedem Pumpen wird gemessen, auch vor dem ersten.', 'kopfgesteuert'],
    ].map(([id, label, erwartet]) => ({ id, label, optionen: SCHLEIFEN, erwartet })),
    loesung: [
      'Menü und Eingabe: Einmal muss es auf jeden Fall passieren, erst danach wird geprüft → **fußgesteuert**.',
      '12 Monate: Die Zahl der Durchläufe steht vorher fest → **zählergesteuert**.',
      'Datei und Pumpe: Vielleicht ist gar nichts zu tun, deshalb wird zuerst geprüft → **kopfgesteuert**.',
    ],
  },
  {
    id: 'c2-14',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K7'],
    titel: 'Tonerstand je Filiale: Anweisungen ordnen',
    text: 'Für **jede Filiale** soll ausgegeben werden, wie viele ihrer Drucker weniger als 10 % Toner haben. Für jeden dieser Drucker wird auch gleich Toner bestellt. Schreib die sieben Anweisungen in der richtigen Reihenfolge auf und zeig durch **Einrücken**, was wozu gehört.',
    code: zeilen(
      'AUSGABE filiale.name, anzahl',
      'Wenn drucker.toner < 10 dann',
      'Für jede filiale in filialen',
      'bestelleToner(drucker)',
      'anzahl = 0',
      'Für jeden drucker in filiale.drucker',
      'anzahl = anzahl + 1',
    ),
    musterText:
      '`Für jede filiale in filialen`\n`    anzahl = 0`\n`    Für jeden drucker in filiale.drucker`\n`        Wenn drucker.toner < 10 dann`\n`            anzahl = anzahl + 1`\n`            bestelleToner(drucker)`\n`    AUSGABE filiale.name, anzahl`',
    pruefliste: [
      'Ganz außen steht die Schleife über die Filialen.',
      '`anzahl = 0` steht **in** der äußeren Schleife und vor der inneren.',
      'Die Schleife über die Drucker ist in die Filial-Schleife eingerückt.',
      'Die Wenn-Zeile steht in der Schleife über die Drucker.',
      'Zählen und Bestellen stehen beide eingerückt unter dem Wenn.',
      'Die Ausgabe steht in der äußeren Schleife, aber hinter der inneren.',
    ],
    hinweise: 'Zählen und Bestellen darfst du vertauschen. Steht `anzahl = 0` vor beiden Schleifen, zählt die zweite Filiale die Drucker der ersten mit.',
  },
  {
    id: 'c2-15',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K4'],
    titel: 'Eine Funktion, sechs Änderungen',
    text: 'Diese Python-Funktion berechnet den Notendurchschnitt richtig. Jetzt wird jeweils **nur eine** Sache geändert. Welche Fehlerart entsteht? `len(noten)` liefert die Anzahl der Noten.',
    code: zeilen('def durchschnitt(noten):', '    summe = 0', '    for note in noten:', '        summe = summe + note', '    return summe / len(noten)', '', 'print(durchschnitt([2, 3, 1, 4]))'),
    felder: [
      ['a', 'Zeile 2 lautet `summe = 1`.', 'logischer Fehler'],
      ['b', 'Die Funktion wird mit einer leeren Liste aufgerufen: `durchschnitt([])`.', 'Laufzeitfehler'],
      ['c', 'Zeile 1 beginnt mit `df` statt mit `def`.', 'formaler Fehler'],
      ['d', 'Zeile 5 teilt immer durch 2 statt durch die Anzahl der Noten.', 'logischer Fehler'],
      ['e', 'In Zeile 3 fehlt der Doppelpunkt am Ende.', 'formaler Fehler'],
      ['f', 'In der Liste steht ein Text statt einer Zahl: `durchschnitt([2, "gut"])`.', 'Laufzeitfehler'],
    ].map(([id, label, erwartet]) => ({ id, label, optionen: ARTEN, erwartet })),
    loesung: [
      '`def` und der Doppelpunkt gehören zu den Schreibregeln von Python. Stimmen sie nicht, startet das Programm nicht: **formaler Fehler**.',
      'Leere Liste: `len(noten)` ist 0, in Zeile 5 wird 0 / 0 gerechnet. Text in der Liste: Eine Zahl und ein Text lassen sich nicht addieren. Beide Male startet das Programm und bricht dann ab: **Laufzeitfehler**.',
      'Mit dem Startwert 1 ist die Summe immer um 1 zu groß. Das Teilen durch 2 passt nur bei zwei Noten. Beide Male läuft das Programm durch und liefert einen falschen Wert: **logischer Fehler**.',
    ],
  },
  {
    id: 'c2-16',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Die flachste Stelle im Fahrwasser',
    text: 'Ein Vermessungsschiff misst, wie tief der Grund unter dem Wasserspiegel liegt. Das Array `hoehe` enthält n Messwerte in Metern (Index 0 bis n − 1). Alle sind negativ, z. B. −38 oder −12. Die flachste Stelle hat den **größten** Wert.\na) Schreiben Sie in Pseudocode einen Ablauf, der den größten Wert und seine Position im Array ermittelt und am Ende beides ausgibt.\nb) Eine Kollegin setzt die Variable für den größten Wert am Anfang auf 0. Erklären Sie, was ihr Programm dann als größten Wert ausgibt und warum.',
    musterText:
      'a)\n`max = hoehe[0]`\n`pos = 0`\n`Für i von 1 bis n - 1`\n`    Wenn hoehe[i] > max dann`\n`        max = hoehe[i]`\n`        pos = i`\n`    Ende Wenn`\n`Ende Für`\n`Ausgabe max, pos`\nb) Es gibt 0 aus. Kein Messwert ist größer als 0, deshalb wird die 0 nie ersetzt. Eine Stelle mit 0 m gibt es aber gar nicht.',
    pruefliste: [
      'a) Vor der Schleife wird der **erste Messwert** gemerkt, z. B. `max = hoehe[0]`',
      'a) Vor der Schleife bekommt auch die **Position** einen Startwert, hier 0',
      'a) Die Schleife geht bis zum **letzten Index n − 1**, nicht weiter',
      'a) In der Schleife wird jeder Wert mit dem gemerkten Wert **verglichen** (`>`)',
      'a) Ist er größer, werden **Wert und Position** ersetzt',
      'a) Die Ausgabe steht **hinter** der Schleife und nennt Wert und Position',
      'b) Es steht da, dass **0** herauskommt',
      'b) Begründet: Kein Messwert ist **größer als 0**, also wird die 0 nie ersetzt',
    ],
    hinweise:
      'Es zählt die Logik, nicht die Schreibweise. Auch richtig: Die Schleife beginnt bei 0, eine Solange-Schleife mit Zähler oder `>=` statt `>`. Statt des ersten Messwerts darf auch ein Startwert stehen, der sicher kleiner ist als jeder Messwert.',
  },
  {
    id: 'c2-17',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Der schnellste Lauf im Seifenkistenrennen',
    text: 'Ein Verein stoppt beim Seifenkistenrennen sechs Läufe in Sekunden. Der Pseudocode sucht den schnellsten Lauf. Spiel ihn Zeile für Zeile durch.',
    code: zeilen(
      'zeiten = [48, 52, 45, 51, 43, 43]',
      'min = zeiten[0]',
      'pos = 0',
      'Für i von 1 bis 5',
      '    Wenn zeiten[i] < min dann',
      '        min = zeiten[i]',
      '        pos = i',
      '    Ende Wenn',
      'Ende Für',
      'Ausgabe min, pos',
    ),
    felder: [
      zahl('a', 'Welcher Wert wird für `min` ausgegeben?', 43),
      zahl('b', 'Welcher Wert wird für `pos` ausgegeben?', 4),
      zahl('c', 'Wie oft wird Zeile 6 ausgeführt?', 2),
      wahl(
        'd',
        'Warum beginnt die Schleife in Zeile 4 bei 1 und nicht bei 0?',
        ['Weil ein Array immer mit Index 1 beginnt.', 'Weil sonst der letzte Lauf fehlen würde.', 'Weil der Lauf mit Index 0 schon in Zeile 2 gemerkt ist.', 'Weil 0 Sekunden keine gültige Zeit ist.'],
        'Weil der Lauf mit Index 0 schon in Zeile 2 gemerkt ist.',
      ),
      wahl(
        'e',
        'Jetzt ist der **langsamste** Lauf gesucht. Welche eine Änderung genügt?',
        ['In Zeile 5 aus `<` ein `>` machen', 'In Zeile 2 mit `zeiten[5]` beginnen', 'In Zeile 4 rückwärts von 5 bis 1 zählen', 'In Zeile 10 zuerst `pos` ausgeben'],
        'In Zeile 5 aus `<` ein `>` machen',
      ),
      wahl(
        'f',
        'Was passiert, wenn man Zeile 7 löscht?',
        ['Der Wert und die Position stimmen beide nicht mehr.', 'Der Wert stimmt, als Position kommt immer 0 heraus.', 'Der Wert ist falsch, die Position stimmt.', 'Es ändert sich nichts.'],
        'Der Wert stimmt, als Position kommt immer 0 heraus.',
      ),
    ],
    loesung: [
      'Gemerkt ist zuerst **48** an Position 0.',
      '52 ist nicht kleiner. 45 ist kleiner, also `min = 45` und `pos = 2`. 51 ist nicht kleiner.',
      '43 ist kleiner, also `min = 43` und `pos = 4`. Die zweite 43 ist **nicht kleiner**, sondern gleich. Es bleibt bei Position **4**.',
      'Ersetzt wurde bei 45 und bei 43, Zeile 6 läuft also **zweimal**.',
      'Für den langsamsten Lauf muss ein **größerer** Wert den gemerkten ersetzen. Nur der Vergleich ändert sich. Der Name `min` passt dann nicht mehr gut, am Ergebnis ändert das nichts.',
      'Ohne Zeile 7 behält `pos` den Startwert 0. Wert und Position muss man **immer zusammen** ersetzen.',
    ],
    probe: () => {
      const zeiten = [48, 52, 45, 51, 43, 43];
      let min = zeiten[0];
      let pos = 0;
      let c = 0;
      for (let i = 1; i <= 5; i++)
        if (zeiten[i] < min) {
          min = zeiten[i];
          pos = i;
          c++;
        }
      return { a: min, b: pos, c };
    },
  },
];
