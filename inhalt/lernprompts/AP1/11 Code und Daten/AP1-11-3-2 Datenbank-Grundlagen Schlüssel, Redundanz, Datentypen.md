Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Code und Daten › Datenbank und Bildschirmmaske › Datenbank-Grundlagen: Schlüssel, Redundanz, Datentypen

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

## Stoff: Datenbank-Grundlagen: Schlüssel, Redundanz, Datentypen

Ziel: Primär- und Fremdschlüssel, Redundanz und den Vorteil verknüpfter Tabellen beschreiben, eine n:m-Beziehung in Tabellen umsetzen, für Attribute den passenden Datentyp mit Begründung wählen und die Schritte des Datenbankentwurfs ordnen.

Das muss ich können:

### K1 – Primärschlüssel und Fremdschlüssel (Stufe 2 Verstehen)
Du kannst die Funktion eines Primärschlüssels und den Zweck eines Fremdschlüssels beschreiben, auch nach einem englischen Text.

Erklärung:
In einer Tabelle ist jede Zeile ein **Datensatz** und jede Spalte ein **Attribut**.
- **Primärschlüssel:** kennzeichnet **jeden Datensatz einer Tabelle eindeutig**. Sein Wert kommt dort nur einmal vor und ist nie leer. Gibt es keine passende Spalte, legst du eine Nummer an, z. B. `KundenNr`.
- **Fremdschlüssel:** verweist auf den **Primärschlüssel einer anderen Tabelle** und verknüpft so beide Tabellen.
Beispiel Bücherei: In der Tabelle Buch ist `BuchNr` der Primärschlüssel. In der Tabelle Ausleihe steht `BuchNr` als Fremdschlüssel. So weiß man, welches Buch ausgeliehen ist. Dort darf dieselbe Nummer oft vorkommen, denn ein Buch wird viele Male ausgeliehen.
In 2025H stand das Wissen in einem englischen Text, die Antwort musste deutsch sein: primary key = Primärschlüssel, foreign key = Fremdschlüssel, unique = eindeutig, record = Datensatz.
Typischer Fehler: beim Fremdschlüssel nur „verbindet Tabellen“ schreiben. Sag auch, **worauf** er verweist.

### K2 – Redundanz und ihre Folgen (Stufe 2 Verstehen)
Du kannst erklären, was Redundanz ist, und ein Problem beschreiben, das dadurch entsteht.

Erklärung:
**Redundanz** heißt: **Dieselben Daten sind mehrfach gespeichert.**
Beispiel: In einer Werkstatt steht bei jeder Reparatur die Telefonnummer des Kunden. Nach fünf Reparaturen steht sie fünfmal da.
Diese Probleme nennt die Lösung zu 2025F, eins genügt:
- Eine Änderung ist an **mehreren Stellen** nötig. Wird eine übersehen, **widersprechen sich die Daten (Inkonsistenz)**.
- Das Ändern kostet mehr Zeit.
- Beim Einfügen, Ändern oder Löschen gibt es **ungewollte Nebeneffekte**. Löschst du die einzige Reparatur eines Kunden, ist auch seine Telefonnummer weg.
Beschreiben heißt: Ursache **und** Folge. Also nicht nur „Inkonsistenz“ hinschreiben, sondern wie sie entsteht.
Die drei Nebeneffekte heißen **Einfüge-, Änderungs- und Löschanomalie**. **Stammdaten** ändern sich selten (Kunde, Artikel), **Bewegungsdaten** entstehen mit jedem Vorgang (Bestellung, Rechnung).
Typischer Fehler: „Redundanz heißt, die Daten sind falsch.“ Zuerst sind sie nur doppelt. Falsch werden sie erst, wenn jemand eine Stelle vergisst.

### K3 – Vorteil verknüpfter Tabellen (Stufe 2 Verstehen)
Du kannst beschreiben, welchen Vorteil es hat, Tabellen zu verknüpfen, statt alles in eine Tabelle zu schreiben.

Erklärung:
Der Gedanke: Jede Angabe steht **nur einmal**, und zwar dort, wo sie hingehört. Andere Tabellen verweisen mit einem Fremdschlüssel darauf.
Beispiel Werkstatt: Die Telefonnummer steht nur in der Tabelle Kunde. Jede Reparatur enthält nur die `KundenNr`. Bekommt der Kunde eine neue Nummer, änderst du **eine** Zeile, und sie stimmt für alle Reparaturen.
Das sind die Vorteile:
- **weniger Redundanz**, also auch weniger Widersprüche
- **effiziente Datenorganisation**: Zusammengehöriges steht zusammen
- Daten aus beiden Tabellen lassen sich trotzdem **gemeinsam abfragen**
Die ersten beiden stehen in der Lösung zu 2025H, der dritte im englischen Text dazu.
Typischer Fehler: nur „übersichtlicher“ schreiben. Sag dazu, dass die Daten nicht mehrfach gespeichert werden.

### K4 – Datentyp wählen und begründen (Stufe 4 Beurteilen)
Du kannst für ein Attribut den passenden Datentyp wählen und die Wahl mit einem Satz begründen.

Erklärung:
Frag dich: **Was soll mit dem Wert passieren?**
- **INTEGER** (ganze Zahl): zählen und rechnen, z. B. Dauer in Minuten.
- **DECIMAL(8,2)** (8 Ziffern, davon 2 nach dem Komma): Geldbeträge, genau auf den Cent. DOUBLE kann beim Rechnen kleine Rundungsfehler machen.
- **DATE** (Datum): lässt nur gültige Tage zu, sortiert richtig, Zeiträume lassen sich berechnen. Mit Uhrzeit: DATETIME.
- **VARCHAR(50)** (Text bis 50 Zeichen): Namen, Orte. **CHAR(5)** ist Text mit genau 5 Zeichen.
- **BOOLEAN:** ja oder nein.
**Nur Ziffern heißt nicht Zahl.** Die Postleitzahl 07973 ist Text, also VARCHAR(5) oder CHAR(5). Als INTEGER würde 7973 daraus, die führende Null ginge verloren. Außerdem rechnet niemand mit einer Postleitzahl.
In 2026H waren Datum, Postleitzahl und Minuten gefragt, je mit Typ und Begründung. Eine amtliche Lösung gibt es nicht.
Typischer Fehler: den Typ ohne Begründung hinschreiben.

### K5 – Schritte des Datenbankentwurfs ordnen (Stufe 1 Wiedergeben)
Du kannst die Schritte eines Datenbankentwurfs in die richtige Reihenfolge bringen.

Erklärung:
Es geht vom Groben zum Genauen, wie beim Hausbau: erst Wünsche, dann Skizze, dann Bauplan, dann bauen.
1. **Anforderungsanalyse:** fragen, was gespeichert werden soll
2. **Konzeptioneller Entwurf:** ER-Modell zeichnen, noch ohne Technik
3. **Logischer Entwurf:** daraus Tabellen mit Schlüsseln machen
4. **Verteilung im Netz:** festlegen, auf welchen Servern die Daten liegen
5. **Physischer Entwurf und Implementierung:** die Datenbank wirklich anlegen
6. **Test und Validation:** prüfen, ob sie tut, was verlangt war
7. **Anwendung und Wartung:** nutzen und pflegen
Merkhilfe für die Mitte: **K-L-V-P**, also Konzept, Logik, Verteilung, Physik.
Das kam einmal dran (2023H, 3 Punkte, je Feld ein halber), noch nach dem alten Katalog. Ob es wiederkommt, ist unsicher.
Typischer Fehler: logisch vor konzeptionell setzen. Erst das Bild, dann die Tabellen.

### K6 – n:m mit einer Zwischentabelle auflösen (Stufe 3 Anwenden)
Du kannst eine n:m-Beziehung mit einer Zwischentabelle in Tabellen umsetzen und die Schlüssel dazu angeben.

Erklärung:
Eine Band spielt auf vielen Festivals, auf jedem Festival spielen viele Bands. Das ist **n:m**. In ein Feld gehört nur ein Wert. Eine Liste aller Festivals passt also nicht in die Tabelle Band. Deshalb legst du eine dritte Tabelle an, die **Zwischentabelle**:
- Band: `BandNr`, Name
- Festival: `FestivalNr`, Ort
- Auftritt: `BandNr`, `FestivalNr`, Gage
Für die Zwischentabelle gilt:
- Die Primärschlüssel beider Tabellen stehen dort als **Fremdschlüssel**.
- **Zusammen** sind sie der Primärschlüssel. Jedes Paar kommt also nur einmal vor.
- Angaben zur Beziehung stehen auch dort. Die Gage hängt von Band **und** Festival ab.
Aus n:m werden so zwei 1:n-Beziehungen.
n:m im ER-Modell kam 2025H und 2026F dran, direkt nach den Tabellen dazu hat noch keine Prüfung gefragt.
Typischer Fehler: `FestivalNr` in die Tabelle Band schreiben. Dann hätte jede Band nur ein Festival.

## Lehrnotiz: Datenbank-Grundlagen: Schlüssel, Redundanz, Datentypen

**Aufteilung:**
- Schlüssel, Redundanz und warum man Tabellen verknüpft: K1, K2, K3 – die drei hängen zusammen, danach ist eine Pause möglich
- Zwischentabelle: K6, gleich nach den Schlüsseln. Vom ER-Modell ausgehen, das der Lernende schon kennt.
- Datentypen: K4
- Schritte des Datenbankentwurfs: K5, kurz zum Schluss

**Schon geprüft:** In 4 von 11 Prüfungen: 2023H (K5, 3 Punkte), 2025F (K2, 4 Punkte), 2025H (K1 mit 4 und K3 mit 2 Punkten), 2026H (K4, 3 Punkte). K5 stammt aus der Zeit vor dem neuen Katalog; ob es wiederkommt, ist unsicher. K6 kam noch nie dran. Der Katalog nennt nur Grundlagen relationaler Datenbanken, die Lösung zu 2025H lässt im ER-Modell statt der Raute auch die Zwischentabelle gelten.

**Kerngedanken:**
- Redundanz ist das Problem, verknüpfte Tabellen sind die Lösung, der Fremdschlüssel ist das Werkzeug dafür.
- Eindeutig muss der Wert nur dort sein, wo er Primärschlüssel ist. Als Fremdschlüssel darf er beliebig oft vorkommen.
- Der Fremdschlüssel steht in der Tabelle, von der es viele zu einem Partner gibt: viele Ausleihen zu einem Buch, also steht die Buchnummer bei der Ausleihe.
- K6: Der Name der Zwischentabelle ist frei. Gut ist ein Wort für das, was zwischen beiden passiert, z. B. Auftritt. Kann dasselbe Paar mehrmals vorkommen, z. B. dieselbe Band in zwei Jahren, gehört ein Datum zum Schlüssel, oder die Tabelle bekommt eine eigene Nummer.
- Beim Datentyp zählt der Zweck: Wird gerechnet, sortiert oder nur angezeigt?
- Primärschlüssel festlegen und im ER-Modell unterstreichen gehört zum Thema ER-Modell. SQL gehört nicht mehr in die AP1, auch wenn ältere Prüfungen es noch enthalten.

**So fragt die IHK:**
- 2025F, 4 Punkte, zwei Fragen zu je 2 Punkten, je vier Zeilen: Ein übernommener Datenbestand enthält Redundanzen. Erst den Begriff erklären, dann ein Problem beschreiben, das dadurch entstehen kann. Für den Begriff reicht laut Lösung „Mehrfachspeicherungen von Daten“. Beim Problem zählen: Änderungen an mehreren Stellen und Inkonsistenz, wenn eine übersehen wird, mehr Zeitaufwand, ungewollte Nebeneffekte beim Einfügen, Löschen oder Ändern. Andere passende Antworten gelten auch.
- 2025H, 6 Punkte, drei Fragen zu je 2 Punkten, je vier Zeilen: Ein englischer Fachtext aus sieben Sätzen erklärt Primär- und Fremdschlüssel und das Verknüpfen. Auf Deutsch zu beschreiben sind die Funktion des Primärschlüssels, der Zweck von Fremdschlüsseln und der Vorteil des Verknüpfens. Alle Antworten stehen im Text. Lösung: eindeutiger Bezeichner für jeden Datensatz; Tabellen verknüpfen durch Verweis auf den Primärschlüssel einer anderen Tabelle; effiziente Datenorganisation und weniger Redundanz.
- 2026H, 3 Punkte, „bestimmen“: Eine Tabelle nennt drei Attribute mit Beispielwert (ein Datum, eine Postleitzahl mit führender Null, eine Dauer in Minuten), einzutragen sind Datentyp und Begründung. Eine amtliche Lösung gibt es nicht. Gut begründet sind DATE oder DATETIME, VARCHAR(5) oder CHAR(5) und INTEGER oder SMALLINT.
- 2023H, 3 Punkte, „in die richtige Reihenfolge bringen“: Sechs nummerierte Schritte des Datenbankentwurfs, die Anforderungsanalyse steht als erstes Feld schon da. Einzutragen sind sechs Ziffern, je Feld ein halber Punkt.

**Fallen:**
- Primärschlüssel mit „der wichtigste Wert“ erklären, ohne das Wort eindeutig.
- Den Fremdschlüssel in die falsche Tabelle setzen oder einen mehrfach vorkommenden Fremdschlüsselwert für einen Fehler halten.
- Bei n:m einen Fremdschlüssel in eine der beiden Tabellen setzen, wie bei 1:n, oder nur „Zwischentabelle“ schreiben, ohne die Schlüssel zu nennen.
- Redundanz mit falschen Daten gleichsetzen oder nur „braucht mehr Speicher“ schreiben. Das stimmt zwar, der Widerspruch ist aber das größere Problem.
- Beim Problem nur ein Stichwort hinschreiben, obwohl „beschreiben“ verlangt ist.
- Einen Wert für eine Zahl halten, weil er nur aus Ziffern besteht (Postleitzahl, Telefonnummer, Kundennummer mit führenden Nullen).
- Den englischen Text Wort für Wort übersetzen, statt die Frage zu beantworten.

**Antwort bewerten:**
- Bei Fragen zu 2 Punkten verlange einen ganzen Satz mit dem Kern: „eindeutig“ beim Primärschlüssel, „verweist auf den Primärschlüssel einer anderen Tabelle“ beim Fremdschlüssel, „mehrfach“ bei der Redundanz.
- Bei der Zwischentabelle verlange drei Dinge: eigene Tabelle, beide Schlüssel als Fremdschlüssel, Primärschlüssel genannt.
- Beim Datentyp zählt eine andere Wahl auch, wenn die Begründung sie trägt, z. B. CHAR statt VARCHAR oder DATETIME statt DATE. Eine Postleitzahl als INTEGER ist falsch.
- Die Schreibweise der Typen ist je nach Datenbank verschieden: INT und INTEGER, TEXT und VARCHAR, NUMERIC und DECIMAL.
