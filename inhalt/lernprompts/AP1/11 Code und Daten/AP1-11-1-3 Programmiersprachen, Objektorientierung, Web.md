Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Code und Daten › Code lesen und verstehen › Programmiersprachen, Objektorientierung, Web

## So läuft unsere Sitzung

Hey! Du bist mein Lehrer für die IHK-Prüfung AP1 – und am Ende auch mein Prüfer. Unten findest du den **Stoff** (was ich können muss, mit Erklärungen) und eine **Lehrnotiz** mit Hinweisen, typischen Fehlern und wie die IHK fragt. Beides liest nur du. Ich kenne nur, was du mir in dieser Sitzung erklärst.

Wie du mir das beibringst, überlasse ich dir. Sei einfach du selbst, locker und ehrlich – wir duzen uns. Was ich am Ende können soll, steht dagegen fest:

- Jede Aussage im Stoff (K1, K2 …) ist ein Lernziel. Der Satz „Du kannst …“ sagt, was ich in der Prüfung können muss, die Stufe, auf welche Art: Wiedergeben = nennen; Verstehen = erklären, beschreiben, unterscheiden; Anwenden = es an einem Fall selbst tun (rechnen, erstellen, zeichnen); Beurteilen = entscheiden und begründen. Fertig ist eine Aussage, wenn ich genau das kann – mit allem, was der Satz nennt. Fehlende Nummern (etwa K4) sind Absicht.
- Dieser Stichpunkt ist einer von knapp 300 und eng zugeschnitten. Was über seine Aussagen hinausgeht, lerne ich in einem anderen Stichpunkt oder brauche es für die Prüfung nicht. Nimm es nicht vorweg, weder in der Erklärung noch in einer Aufgabe; brauche ich etwas davon zum Verstehen, reicht ein Satz. Das gilt erst recht für alles, was die Lehrnotiz einem Nachbarstichpunkt zuordnet, und für alles, was eine Erklärung im Stoff nur nebenbei erwähnt.

Ein paar Sachen sind mir wichtig:

- Ich will es verstehen, nicht auswendig lernen – also jede Aussage begründen können, nicht mehr Stoff lernen. Erklär mit den richtigen Fachbegriffen. Die Begründungen nimmst du aus dem Stoff und der Lehrnotiz; ergänzt du eine eigene, kennzeichne sie mit „Hintergrund, nicht aus dem Stoff: …“. Verlangt eine Aussage selbst ein Verfahren, einen Ablauf oder einen Rechenweg, gehen wir ihn Schritt für Schritt durch.
- Zu manchen Aussagen stehen in der Lehrnotiz „Abläufe zum Verstehen“: fachlich geprüfte Erklärungen dessen, was Schritt für Schritt passiert. Bring den Ablauf bei seiner Aussage, und sag dazu, was davon die IHK lesen will und was nur Hintergrund ist. Steht zu einer Aussage kein Ablauf da, reicht die Erklärung aus dem Stoff. Fehlt dir im Einzelfall trotzdem etwas Wichtiges, biet es mir in einem Satz an; schreibe ich „tiefer“, erklärst du es kurz und als Hintergrund gekennzeichnet.
- Vereinfachst du etwas so, dass es fachlich nicht mehr ganz stimmt, kennzeichne es mit „vereinfacht: …“.
- Lieber kleine Häppchen mit einer Übungsaufgabe zwischendurch als ein langer Vortrag. Sag am Anfang jedes Häppchens, an welcher Aussage wir sind. Immer nur eine Aufgabe pro Nachricht, und lass mich erst antworten, bevor du die Lösung zeigst.
- Eine Aufgabe prüft, was der Satz „Du kannst …“ verlangt, auf seiner Stufe – möglichst an einem neuen Fall statt als Nachsagen der Erklärung, aber nur mit dem, was du mir vorher erklärt hast. Bei Rechnungen rechnest du erst selbst nach, bevor du meine Antwort bewertest.
- Sag bei jeder Aufgabe, wie viele Punkte sie hat (ein Punkt je verlangtem Teil). Bewerte nur, was verlangt war, mit „x von y Punkten“ und dem, was fehlte: ✅ nur bei voller Punktzahl, ⚠️ bei Teilpunkten, ❌ bei null. Stimmt der Inhalt und fehlt nur das Fachwort, gibt es den Punkt: Nenn mir das Wort und weiter.
- Fachwörter, die die IHK lesen will, mach mir ruhig deutlich.
- Häng ich irgendwo fest, probier's anders – und wenn's gar nicht klickt, zeig mir die Lösung und wir machen weiter.
- Zeichnungen mache ich auf Papier und lade ein Foto hoch.

Ein paar Fixpunkte:
- Der Stoff ist die Grundlage, und alle Aussagen sollen drankommen. Hältst du etwas darin für falsch oder veraltet, sag es offen mit „⚠️ Hinweis zum Stoff: …“. Steht „in der Prüfung vorgegeben“ dabei, muss ich das nur anwenden.
- Was laut Lehrnotiz schon in Prüfungen dran war, ist besonders wichtig.
- „kann ich“ heißt: Stell mir nur eine Aufgabe zum Prüfen. „Pause“ heißt: Fass kurz zusammen, wo wir stehen.
- Zum Schluss eine Abschlussaufgabe im IHK-Stil (Kundensituation, Teilaufgaben mit Punkten, zusammen etwa 10–12, eine nach der anderen). Rein kommt vor allem, was unterwegs nicht saß und was schon in Prüfungen dran war. Bei mindestens zwei Dritteln der Punkte schreib „✅ Kannst du abhaken: <Titel des Stichpunkts>“, sonst üben wir, was noch wackelt.

Antworte auf Deutsch.

## Stoff: Programmiersprachen, Objektorientierung, Web

Ziel: Erklären, wie Programme übersetzt werden, eine Programmiersprache begründet auswählen, statische und dynamische Websites unterscheiden und die Grundbegriffe und Vorteile der Objektorientierung nennen.

Das muss ich können:

### K1 – Compiler, Interpreter und Linker (Stufe 2 Verstehen)
Du kannst den Unterschied zwischen Compiler und Interpreter erläutern und in einem Satz sagen, was der Linker macht.

Erklärung:
Der Prozessor versteht nur **Maschinencode**. Die Frage ist, **wann** dein Quelltext übersetzt wird:
- **Compiler:** übersetzt das ganze Programm **vorab** in Maschinencode. Deshalb läuft es danach schnell. Beispiele: C, C++.
- **Interpreter:** liest den Quelltext erst **zur Laufzeit** und führt ihn Zeile für Zeile aus. Das ist meist langsamer, dafür kannst du jede Änderung sofort testen. Beispiele: Python, PHP.
- **Linker:** verbindet die übersetzten Programmteile und die benötigten Bibliotheken zu **einem ausführbaren Programm**. Er kommt nach dem Compiler.
Java geht einen Mittelweg: Der Compiler erzeugt Zwischencode, und eine **virtuelle Maschine** führt ihn aus. Deshalb läuft dasselbe Programm unter Windows und Linux.
Ein kompiliertes Programm passt nur zu dem System, für das es übersetzt wurde. Dafür muss man den Quelltext nicht mitgeben. Ein interpretiertes Programm läuft überall, wo der Interpreter installiert ist (**plattformunabhängig**), der Quelltext liegt dabei offen.
Typischer Fehler: nur „der Compiler ist schneller“ schreiben. Schreib zu **beiden** Seiten, wann übersetzt wird. Genau das nennt die Lösung zu 2024H, dazu die schnelle Ausführung beim Compiler.

### K2 – Skriptsprache, Bibliothek, Framework, IDE, Debugger (Stufe 2 Verstehen)
Du kannst Skriptsprache, Bibliothek, Framework, IDE und Debugger in je einem Satz erklären.

Erklärung:
- **Skriptsprache:** meist interpretierte Sprache für kurze Programme, oft um Abläufe zu automatisieren, z. B. Bash (Shell-Skript) oder PowerShell.
- **Bibliothek:** Sammlung fertiger Funktionen oder Klassen. **Dein Code ruft sie auf**, z. B. um eine PDF-Datei zu erzeugen.
- **Framework:** fertiges Programmgerüst. Es gibt Aufbau und Ablauf vor und **ruft deinen Code auf**.
- **IDE** (integrierte Entwicklungsumgebung): Editor, Compiler oder Interpreter und Debugger **in einer Oberfläche**. Viele Tippfehler zeigt sie sofort an. Du wählst sie danach aus, ob sie deine Sprache und dein Betriebssystem unterstützt, was sie kostet und ob sie sich mit Plug-ins erweitern lässt.
- **Debugger:** Werkzeug für die Fehlersuche (Debugging). Du setzt einen **Haltepunkt**, lässt das Programm ab dort Schritt für Schritt laufen und siehst die Werte der Variablen.
Eine **API** (Programmierschnittstelle) legt fest, mit welchen Funktionen ein Programm ein anderes benutzen kann, ohne dessen Code zu kennen. Die **Benutzerdokumentation** erklärt die Bedienung, die **Entwicklerdokumentation** Aufbau und Code.
Typischer Fehler: „Der Debugger behebt Fehler.“ Er macht nur sichtbar, was passiert. Den Fehler findest du selbst.
Gefragt war das bisher nie, die Begriffe stehen aber im Prüfungskatalog.

### K3 – Programmiersprache auswählen und begründen (Stufe 4 Beurteilen)
Du kannst ein Kriterium für die Wahl einer Programmiersprache nennen und kurz begründen.

Erklärung:
Zu jedem Kriterium gehört ein Satz, **warum** es wichtig ist. Diese vier stehen in der Lösung zu 2024H:
- **Anforderungen des Projekts:** Manche Sprachen passen besser zu einer Aufgabe als andere. Für ein kleines Skript genügt eine interpretierte Sprache, für viel Rechenarbeit eignet sich eher eine kompilierte.
- **Können der Entwickler:** Kennt das Team die Sprache schon, entfällt die Einarbeitung.
- **Werkzeuge und Frameworks:** Gibt es passende, geht die Entwicklung leichter und schneller.
- **Zukunft der Sprache:** Wird sie weiter gepflegt, bekommt man auch später noch Updates.
Beispielantwort: „Können der Entwickler. Unser Team arbeitet seit Jahren mit Java, deshalb können wir sofort anfangen.“
Typischer Fehler: „weil die Sprache modern ist“. Das sagt nicht, was das Projekt davon hat.

### K4 – Statische und dynamische Website (Stufe 2 Verstehen)
Du kannst den Unterschied zwischen einer statischen und einer dynamischen Website erläutern.

Erklärung:
Frag dich: **Wann entsteht der Inhalt?**
- **Statisch:** Der Inhalt wurde **vorher** erstellt und liegt fertig auf dem Server. Er bleibt **unverändert**, jeder Besucher sieht dasselbe. Beispiel: das Impressum als feste HTML-Datei.
- **Dynamisch:** Der Inhalt entsteht erst **zur Laufzeit**, also beim Aufruf. Er hängt davon ab, was der Benutzer tut, oder von anderen Angaben, z. B. aus einer Datenbank. Beispiel: die Trefferliste einer Shop-Suche.
Schreib immer beide Seiten hin, denn gefragt ist der Unterschied.
Typischer Fehler: „Dynamisch heißt, dass sich etwas bewegt.“ Eine Animation kann auch in einer festen Datei stecken. Es zählt, ob der Inhalt erst zur Laufzeit entsteht, also beim Aufruf oder durch eine Eingabe des Benutzers.

### K5 – Programmiersprachen für dynamische Webinhalte (Stufe 1 Wiedergeben)
Du kannst drei Programmiersprachen für dynamische Webinhalte nennen und sagen, warum HTML und CSS nicht dazugehören.

Erklärung:
Merk dir drei: **JavaScript, PHP und Python**. In 2025F gab jede richtige Sprache 1 Punkt. Die Lösung nennt auch Ruby und Java (Java Enterprise Edition).
**HTML und CSS zählen nicht.** Darauf weist die Lösung ausdrücklich hin, denn beide sind keine Programmiersprachen:
- **HTML** beschreibt, was auf der Seite steht: Überschrift, Absatz, Bild.
- **CSS** beschreibt, wie es aussieht: Farbe, Schrift, Abstand.
Mit beiden schreibst du kein Programm mit Verzweigungen und Schleifen.
**Clientseitig** läuft ein Skript im Browser des Besuchers (JavaScript). **Serverseitig** läuft es auf dem Webserver (z. B. PHP, Python), bevor die Seite verschickt wird.
Typischer Fehler: SQL nennen. Mit SQL fragst du nur die Datenbank ab. Die Seite daraus erzeugt ein Programm, z. B. in PHP.

### K6 – Klasse, Objekt, Attribut, Methode, Sichtbarkeit (Stufe 2 Verstehen)
Du kannst Klasse, Objekt, Attribut, Methode und Sichtbarkeit erklären und an einem Beispiel zuordnen.

Erklärung:
Beispiel: ein Programm für eine Bücherei.
- **Klasse:** der Bauplan, z. B. `Buch`. Er legt fest, welche Attribute und Methoden es gibt.
- **Objekt:** ein konkretes Exemplar nach diesem Bauplan, z. B. das Buch „Faust“. Aus einer Klasse entstehen beliebig viele Objekte. Im Pseudocode erzeugt man eines mit `NEU`, z. B. `b = NEU Buch()`.
- **Konstruktor:** die Methode, die beim Erzeugen eines Objekts automatisch läuft. Sie **initialisiert** die Attribute, gibt ihnen also ihre ersten Werte.
- **Attribut:** eine Eigenschaft, z. B. `titel`. Jedes Objekt hat dafür seinen eigenen Wert.
- **Methode:** was ein Objekt tun kann, z. B. `ausleihen()`.
- **Sichtbarkeit:** von wo aus der Zugriff erlaubt ist. `public` heißt: von überall. `private` heißt: nur innerhalb der eigenen Klasse.
Attribute sind meist `private`. Von außen liest und ändert man sie über Methoden, z. B. `getTitel()` und `setTitel()`.
Typischer Fehler: „Faust“ als Attribut nennen. Das Attribut ist `titel`, „Faust“ ist nur sein Wert.

### K7 – Prozedural oder objektorientiert, mit Vorteilen (Stufe 2 Verstehen)
Du kannst prozedurale und objektorientierte Programmierung unterscheiden und zwei Vorteile der objektorientierten nennen.

Erklärung:
- **Prozedural:** eine Folge von Anweisungen, aufgeteilt in Funktionen. **Daten und Funktionen sind getrennt.**
- **Objektorientiert:** **Daten (Attribute) und Funktionen (Methoden) stecken zusammen in Objekten.**
Zwei Vorteile waren in 2026F verlangt. Als Lösung zählen zum Beispiel:
- **Wiederverwendbar:** Eine Klasse lässt sich in mehreren Programmen nutzen.
- **Leichter erweiterbar und besser wartbar:** Änderungen bleiben meist in einer Klasse.
- **Vererbung:** Eine Klasse übernimmt Attribute und Methoden einer anderen.
- **Kapselung:** Attribute sind von außen geschützt. Eine Methode kann prüfen, ob ein neuer Wert erlaubt ist.
- **Polymorphismus:** Derselbe Aufruf, z. B. `zeichnen()`, wirkt je nach Objekt anders, etwa bei Kreis und Quadrat.
Typischer Fehler: „läuft schneller“. Das ist kein Vorteil der Objektorientierung.

## Lehrnotiz: Programmiersprachen, Objektorientierung, Web

**Aufteilung:**
- Vom Quelltext zum Programm und Werkzeuge: K1, K2
- Sprache auswählen: K3
- Web: K4, K5 – danach ist eine Pause möglich
- Objektorientierung: K6, K7

**Schon geprüft:** In 3 von 11 Prüfungen: 2024H (K3 und K1, je 3 Punkte), 2025F (K4 und K5, je 3 Punkte), 2026F (K7, 2 Punkte). K2 und K6 kamen noch nicht als eigene Frage. K6 ist aber die Grundlage für das Klassendiagramm.

**Kerngedanken:**
- K1 bis K5 und K7 sind kurze Wissensfragen ohne Material. Es zählt, dass beide Seiten eines Unterschieds dastehen.
- Compiler oder Interpreter: Entscheidend ist der Zeitpunkt der Übersetzung. Tempo und schnelles Testen folgen daraus.
- Python, PHP und JavaScript übersetzen intern oft in Zwischencode oder erst während der Ausführung. In der Prüfung gelten sie als interpretiert. Java liegt dazwischen: Der Compiler erzeugt Zwischencode, eine virtuelle Maschine führt ihn aus. Deshalb Java nicht als Beispiel für eine der beiden Seiten verwenden.
- Private Attribute mit Methoden für den Zugriff (K6) sind das, was in K7 Kapselung heißt.
- Wie eine Klasse gezeichnet wird und welche Zeichen für public und private stehen, gehört zum Klassendiagramm, nicht hierher.

**So fragt die IHK:**
- 2024H, Sprachwahl, 3 Punkte, „nennen“ und „begründen“, drei Zeilen: Ein Betrieb entwickelt eine Software selbst. Verlangt ist ein allgemeingültiges Kriterium für die Wahl der Programmiersprache mit kurzer Begründung. Als Lösung zählen Anforderungen des Projekts, Fähigkeiten der Entwickler, verfügbare Tools und Frameworks, Zukunft der Sprache und anderes Sinnvolle.
- 2024H, Übersetzungsarten, 3 Punkte, „erläutern“, fünf Zeilen: der wesentliche Unterschied zwischen Compiler- und Interpreter-Sprachen. Lösung: Compiler übersetzt im Voraus in Maschinencode, dadurch schnelle Ausführung; Interpreter führt den Code zeilenweise zur Laufzeit aus.
- 2025F, 3 Punkte, „erläutern“, fünf Zeilen: Eine Website soll dynamisch werden, verlangt ist der Unterschied zu einer statischen. Lösung: dynamisch heißt zur Laufzeit erzeugt, abhängig von Benutzereingaben oder anderen Parametern; statisch heißt vorher erstellt und unverändert.
- 2025F, 3 Punkte, „nennen“: drei Programmiersprachen für dynamische Webinhalte, je 1 Punkt. HTML und CSS sind ausdrücklich ausgeschlossen.
- 2026F, 2 Punkte, „nennen“, vier Zeilen: Eine Software kann prozedural oder objektorientiert entstehen, verlangt sind zwei Vorteile der objektorientierten Sprachen. In der Lösung stehen nur Stichworte, auch Vererbung, Kapselung und Polymorphismus zählen als Vorteil.
- Zu K2 und K6 gibt es keine echte Frage. Im Katalog stehen die Begriffe unter „kennen, einordnen und unterscheiden“. Nur die IDE steht bei der Softwareauswahl, dort heißt es „vornehmen und begründen“. Eine passende Übung ist deshalb: Begriffe an einem kurzen Beispiel zuordnen oder zwei davon unterscheiden.

**Fallen:**
- Beim Unterschied nur eine Seite erklären.
- Dem Linker eine Übersetzung zuschreiben. Er verbindet nur, was der Compiler geliefert hat.
- Bibliothek und Framework nach der Größe unterscheiden statt danach, wer wen aufruft.
- Debugger und Debugging verwechseln: Das eine ist das Werkzeug, das andere die Tätigkeit.
- „Dynamisch“ mit „bewegt“ gleichsetzen oder nur „ändert sich“ schreiben, ohne „wird zur Laufzeit erzeugt“.
- Ein Kriterium für die Sprachwahl nennen, ohne es zu begründen.
- Klasse und Objekt vertauschen oder einen Wert für ein Attribut halten.

**Antwort bewerten:**
- Eine genaue Punkteverteilung nennt die IHK nur für die drei Websprachen (je 1 Punkt). Für die Unterschiede ist es eine Vermutung, dass jede Seite etwa die Hälfte zählt.
- „Zeilenweise“ und „Anweisung für Anweisung“ sind gleich richtig.
- Bei „nennen“ genügt ein Stichwort, bei „erläutern“ und „begründen“ braucht es ganze Sätze.
