Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Software und Betriebssystem › Betriebssystem und Server › Kommandozeile: Dateibefehle und chmod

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

## Stoff: Kommandozeile: Dateibefehle und chmod

Ziel: Befehle mit Parametern und Pfaden lesen und schreiben, vorhersagen, was nach einer Befehlsfolge in welchem Ordner liegt, Rechte mit chmod setzen und kurze Skripte mit englischen Kommentaren deuten.

Das muss ich können:

### K1 – Befehl und Pfad lesen (Stufe 2 Verstehen)
Du kannst einen Befehl in Name, Parameter und Pfad zerlegen und sagen, auf welchen Ordner oder welche Datei er wirkt.

Erklärung:
Ein Befehl sagt: **Was** tun, **wie**, **womit**? Beispiel `ls -l /home/anna`:
- `ls` ist der **Name**: Ordnerinhalt anzeigen
- `-l` ist ein **Parameter**, hier eine Option: ausführlich
- `/home/anna` ist der **Pfad**: dieser Ordner
Optionen beginnen unter Linux mit `-`, in der Windows-Eingabeaufforderung (cmd) mit `/`: `dir /s` zeigt auch alle Unterordner.
Ein Pfad nennt den Weg durch die Ordner bis zur Datei:
- **absolut**, von ganz oben: Windows `C:\Daten\plan.txt` mit Laufwerk und `\`, Linux `/home/anna/plan.txt` ab der Wurzel `/`
- **relativ**, vom aktuellen Ordner aus: `bilder/logo.png`
Kurzzeichen:
- `..` eine Ebene höher
- `~` eigener Ordner unter Linux
- `*` beliebig viele Zeichen: `*.txt` sind alle Dateien, die auf .txt enden
Typischer Fehler: `/home` als Ordner im aktuellen Ordner lesen. Mit `/` am Anfang beginnt der Weg unter Linux immer ganz oben.

### K2 – Dateibefehle für Windows und Linux (Stufe 3 Anwenden)
Du kannst Ordner anzeigen, wechseln und anlegen, Dateien kopieren, verschieben und löschen und vorhersagen, was danach wo liegt.

Erklärung:
Links Windows (cmd), rechts Linux:
- **Inhalt anzeigen:** `dir` · `ls`
- **Ordner wechseln:** `cd` · `cd`
- **Ordner anlegen:** `mkdir` · `mkdir`
- **Datei kopieren:** `copy` · `cp`
- **Datei verschieben oder umbenennen:** `move` · `mv`
- **Datei löschen:** `del` · `rm`
Die PowerShell kennt alle diese Namen, ihre Optionen beginnen mit `-`.
Es gilt **erst Quelle, dann Ziel**:
- `cp plan.txt /backup` legt eine Kopie ab, das Original bleibt.
- `mv plan.txt /backup` nimmt die Datei mit. Hier ist sie weg.
- `mv plan.txt alt.txt` benennt um.
Unter Linux brauchen `cp` und `rm` für einen **Ordner** die Option `-r`: `cp -r fotos /backup`, `rm -r fotos`. `mv` verschiebt Ordner ohne `-r`.
Zeichne die Ordner auf und ändere die Zeichnung nach jeder Zeile. So sagst du das Ergebnis sicher vorher.
`pwd` zeigt unter Linux den aktuellen Ordner. `cat datei` (Windows: `type datei`) zeigt den Inhalt einer Textdatei. Hilfe zu einem Befehl: `man befehl` oder `befehl --help` (Linux), `befehl /?` (Windows).
Typischer Fehler: nach `cd` im alten Ordner weiterdenken. Und: Was `rm` oder `del` löscht, liegt nicht im Papierkorb.

### K3 – chmod-Zahl lesen und bilden (Stufe 3 Anwenden)
Du kannst eine chmod-Zahl in Rechte übersetzen und aus einer Vorgabe den passenden chmod-Befehl bilden.

Erklärung:
`chmod` ändert unter Linux die Rechte einer Datei. Die drei Ziffern gelten der Reihe nach für **Besitzer, Gruppe, andere**. Jede Ziffer ist eine Summe aus:
- **r** lesen = 4
- **w** schreiben = 2
- **x** ausführen = 1
**Zahl lesen:** `chmod 754 start.sh`
- Besitzer 7 = 4 + 2 + 1, also `rwx`: lesen, schreiben, ausführen
- Gruppe 5 = 4 + 1, also `r-x`: lesen, ausführen
- andere 4, also `r--`: nur lesen
**Zahl bilden:** Der Besitzer soll lesen und schreiben (6), die Gruppe lesen (4), andere nichts (0). Befehl: `chmod 640 liste.txt`
`ls -l` zeigt das als `-rw-r-----`. Das erste Zeichen ist die Art (`-` Datei, `d` Ordner). Danach kommen je drei Zeichen für Besitzer, Gruppe und andere.
Mit „andere“ sind alle übrigen Benutzer gemeint.
Typischer Fehler: 5 und 6 verwechseln. 5 ist lesen und ausführen, 6 ist lesen und schreiben. Und im Befehl den Dateinamen vergessen.

### K4 – alias und kleine Skripte deuten (Stufe 3 Anwenden · in der Prüfung vorgegeben: Skript, dazu eine kurze Anleitung auf Englisch)
Du kannst erklären, was ein alias bewirkt, und ein kurzes Skript mit englischen Kommentaren Zeile für Zeile deuten.

Erklärung:
**alias** gibt einem Befehl einen Kurznamen: Nach `alias ll='ls -l'` startet `ll` den Befehl `ls -l`. Der Kurzname gilt nur in diesem Fenster, außer er steht in einer Startdatei.
Ein **Skript** ist eine Textdatei mit Befehlen, die der Reihe nach laufen. So liest du es:
1. **Kommentar** übersetzen. Er beginnt mit `#`: `# delete old files` heißt „alte Dateien löschen“. Ausnahme ist die erste Zeile `#!/bin/bash`: Sie legt fest, welches Programm das Skript ausführt.
2. **Variable** merken: `ZIEL=/backup` speichert, `$ZIEL` setzt den Wert ein.
3. **Befehl** ausführen und vergleichen: Tut er, was der Kommentar sagt?
Vergleiche in `if`: `-gt` größer (greater than), `-lt` kleiner (less than), `-eq` gleich (equal).
In 2021H sollte ein PowerShell-Skript warnen, wenn weniger als 15 % Speicher frei sind. Falsch waren `* 1000` statt `* 100` und `-gt` statt `-lt`. Eine englische Anleitung lag dabei.
Typischer Fehler: dem Kommentar glauben. Er sagt, was die Zeile tun **soll**.

## Lehrnotiz: Kommandozeile: Dateibefehle und chmod

**Hinweis aus dem Lernplan:** Netzwerkbefehle wie ping und ipconfig stehen beim Thema „Netzwerkfehler suchen“. Schleifen und Bedingungen lernst du bei „Code lesen“, Fehler in fremdem Code bei „Code erklären, Fehler finden“. Zum Umrechnen der chmod-Zahlen gibt es im Trainer „Zahlen“ beliebig viele Aufgaben.

**Aufteilung:**
- Lesen: K1 – drei Befehle zerlegen lassen, dann Pfade an einem gezeichneten Ordnerbaum verfolgen
- Schreiben und vorhersagen: K2 – immer mit Zeichnung, nach jeder Zeile fragen, was jetzt wo liegt. Danach ist eine Pause möglich.
- Rechte: K3 – beide Richtungen, zum Schluss aus einer Vorgabe in Worten den ganzen Befehl
- Alles zusammen: K4 – ein Skript aus fünf bis acht Zeilen mit englischen Kommentaren deuten und einen eingebauten Fehler finden

**Schon geprüft:** Noch keine eigene Aufgabe in den 11 Prüfungen. Nahe dran ist nur 2021H mit 8 Punkten: Zwei Fehler in einem PowerShell-Skript korrigieren (K4). Diese Aufgabe gehört zum Thema „Code erklären, Fehler finden“. Der Katalog nennt zu Dateien `dir`, `ls`, `mkdir`, `alias`, `del`, `cp`, `copy` und `chmod`, dazu Befehlssyntax und Parameter. `cd`, `move`, `mv` und `rm` stehen nicht in seiner Beispielliste. Ohne sie lässt sich aber kaum ein Skript lesen.

**Kerngedanken:**
- Der Katalog schreibt „Befehlssyntax, Parameter“. „Parameter“ ist das weite Wort, eine Option ist ein Parameter, der sagt, wie der Befehl arbeitet. Beide Wörter gelten lassen.
- Ein relativer Pfad hängt vom aktuellen Ordner ab. Er gehört deshalb in jede Aufgabe, die du stellst.
- Ob `cp a b` in den Ordner b kopiert oder eine Datei b anlegt, hängt davon ab, ob es den Ordner b gibt. Sag bei jeder Aufgabe, welche Ordner vorhanden sind.
- `mkdir -p a/b` legt unter Linux fehlende Ordner darüber mit an. Ohne `-p` gibt es eine Fehlermeldung.
- `cp` und `mv` überschreiben eine gleichnamige Datei im Ziel ohne Rückfrage.
- Wer Besitzer ist, für den zählt nur die erste Ziffer, auch wenn Gruppe oder andere mehr dürften. Danach nur fragen, wenn die drei Ziffern sicher sitzen.
- Bei einem Ordner heißt x: hineinwechseln dürfen. Für Dateien ist x das Recht, sie als Programm zu starten.
- `chmod +x datei` macht ein Skript ausführbar, ohne die anderen Rechte zu ändern. Als Antwort gelten lassen, wenn nur das verlangt ist.
- In der Windows-Eingabeaufforderung heißt der Kurzname nicht alias, sondern `doskey`, in der PowerShell `Set-Alias`. Nicht aktiv abfragen.

**So fragt die IHK:**
- 2021H, 8 Punkte, „korrigieren“: Ein PowerShell-Skript mit sechs Zeilen soll warnen, wenn auf einem Laufwerk weniger als 15 % frei sind. Es warnt aber auch, obwohl das Laufwerk nur halb voll ist. Neben jeder Zeile ist ein leeres Feld für die Korrektur. Dazu gibt es eine englische Anleitung mit den Vergleichszeichen `-eq`, `-ne`, `-gt`, `-ge`, `-lt`, `-le` und kurzen Erklärungen zu zwei Befehlen. Zwei Fehler: der Faktor 1000 statt 100 und `-gt` statt `-lt`.
- Zu Dateibefehlen, chmod und alias gibt es keine echte Aufgabe. Denkbar sind 2 bis 6 Punkte: Befehle einem Zweck zuordnen, zu einer Vorgabe den Befehl angeben, aus `ls -l` Rechte ablesen, ein kleines Sicherungsskript deuten oder korrigieren.

**Fallen:**
- Windows und Linux mischen: `copy` in der Linux-Konsole, `rm` in der Eingabeaufforderung, `\` in Linux-Pfaden.
- Quelle und Ziel vertauschen.
- Einen Ordner ohne `-r` kopieren oder löschen wollen.
- Nach `cd` vergessen, dass sich alle relativen Pfade verschieben.
- `*.txt` auch auf Dateien in Unterordnern beziehen. Es gilt nur für den angegebenen Ordner.
- Bei chmod die Reihenfolge vertauschen, r, w und x aneinanderhängen (421) statt zu addieren oder den Dateinamen weglassen.
- Bei `if` den Text im Zweig nicht mit der Bedingung vergleichen.

**Antwort bewerten:**
- Befehle: Name, Optionen und Pfad müssen stimmen. Gleichwertige Schreibweisen zählen, z. B. `ls -la` und `ls -l -a`, absoluter statt relativer Pfad, `cp -r` und `cp -R`.
- Ergebnis einer Befehlsfolge: Jeden Ordner einzeln werten. Ein Fehler in einer frühen Zeile zählt nur einmal, wenn danach richtig weitergedacht wurde.
- chmod: Zahl, Reihenfolge und Dateiname prüfen. Ist nur eine Ziffer falsch, den Rest gelten lassen.
- Skript deuten: Je Zeile muss stehen, was mit welchen Dateien passiert. Die Übersetzung des Kommentars allein reicht nicht.
