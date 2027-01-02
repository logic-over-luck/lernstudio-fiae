Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Code und Daten › UML-Diagramme › Anwendungsfalldiagramm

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

## Stoff: Anwendungsfalldiagramm

Ziel: Ein begonnenes Anwendungsfalldiagramm nach einem Text ergänzen: Akteure, Anwendungsfälle, Generalisierung, include und extend.

Das muss ich können:

### K1 – Akteure, Anwendungsfälle und Systemgrenze (Stufe 3 Anwenden)
Du kannst aus einem Text Akteure und Anwendungsfälle ablesen, auf der richtigen Seite der Systemgrenze einzeichnen und mit einer Linie verbinden.

Erklärung:
In Aufgaben heißt das Diagramm auch **Use-Case-Diagramm**. Use Case ist das englische Wort für Anwendungsfall.
Stell dem Text zwei Fragen: **Wer?** und **Was macht er mit dem System?**
- **Akteur (wer):** Strichmännchen mit Namen, **außerhalb** des Rahmens. Das kann eine Person, eine Rolle oder eine Abteilung sein, aber auch ein **anderes System**, das von außen mitarbeitet, z. B. das System der Bank, das die Karte prüft.
- **Anwendungsfall (was):** Ellipse **im** Rahmen, am besten mit Ding und Verb, z. B. „Geld abheben“.
- **Systemgrenze:** das Rechteck um alle Ellipsen, oft mit dem Namen des Systems.
- **Verbindung:** durchgezogene Linie ohne Pfeil vom Akteur zu dem, was er tut.
Beispiel Geldautomat: „Kunden heben Geld ab.“ → Akteur Kunde, Linie, Ellipse „Geld abheben“.
Auch kurze Namen gelten: Die Lösung zu 2023H schreibt „Priorisierung“ und „Rückmeldung“.
Typischer Fehler: zwei Ellipsen mit einer einfachen Linie verbinden. Das Diagramm zeigt keine Reihenfolge. Zwischen Ellipsen gibt es nur Pfeile mit eigener Bedeutung, die kommen gleich.

### K2 – Generalisierung zwischen Akteuren (Stufe 3 Anwenden)
Du kannst zwischen zwei Akteuren eine Generalisierung zeichnen, mit dem Dreieck am allgemeineren Akteur.

Erklärung:
Signal im Text: **„kann alles, was … kann“**. Dann zeichnest du eine durchgezogene Linie mit **hohlem Dreieck**. Lies sie als „ist ein“: Ein Teamleiter **ist ein** Mitarbeiter, also zeigt das Dreieck auf den Mitarbeiter.
- Der Teamleiter erbt alles, was der Mitarbeiter kann. Eine eigene Linie bekommt er nur zu dem, was er zusätzlich kann, z. B. „Urlaub genehmigen“.
- **Gemeinsamer Oberbegriff:** Können zwei Akteure etwas gemeinsam, zeigen beide auf einen allgemeinen Akteur. Teamleiter und Azubi sind beide Mitarbeiter, also hängt „Urlaub beantragen“ nur am Mitarbeiter. So war es in 2026H beim „Benutzer“.
In 2024H galten statt der Generalisierung auch einzelne Linien zu den Fällen des anderen Akteurs.
Auch Anwendungsfälle können verallgemeinert werden: Der Pfeil mit leerem Dreieck zeigt vom speziellen Fall („Mit Karte zahlen“) auf den allgemeinen („Zahlen“).
Typischer Fehler: Das Dreieck sitzt an dem, der mehr kann. Es gehört an den, der weniger kann.

### K3 – include: läuft immer mit (Stufe 3 Anwenden)
Du kannst erkennen, was bei einem Anwendungsfall immer mitläuft, und es mit einem «include»-Pfeil zum eingebundenen Fall einzeichnen.

Erklärung:
Signal im Text: **„immer“**, „beinhaltet“, „dazu müssen sie …“.
- Zeichen: **gestrichelter Pfeil** mit der Aufschrift «include», auch `<<include>>` geschrieben
- Richtung: vom Fall, den der Akteur startet, **zu dem, was immer mitläuft**
Beispiel: Beim Geldabheben wird immer die PIN geprüft. Der Pfeil geht von „Geld abheben“ zu „PIN prüfen“. Lies: „Geld abheben schließt PIN prüfen ein.“
**Läuft dasselbe bei mehreren Fällen mit?** Dann zeichnest du es nur einmal und ziehst von jedem Fall einen eigenen Pfeil dorthin. In 2024H waren das drei Pfeile zu „Berechtigungsprüfung“, jeder gab 0,5 Punkte.
„PIN prüfen“ bekommt keine Linie zum Akteur, denn der Kunde startet es nicht selbst.
Typischer Fehler: Pfeil umgedreht oder die Aufschrift vergessen.

### K4 – extend: nur bei Bedarf (Stufe 3 Anwenden)
Du kannst erkennen, was nur bei Bedarf dazukommt, und es mit einem «extend»-Pfeil zum Basisfall mit Erweiterungspunkt einzeichnen.

Erklärung:
Signal im Text: **„falls gewünscht“**, „bei Bedarf“, „nur wenn“.
- Zeichen: gestrichelter Pfeil mit der Aufschrift «extend»
- Richtung: von der Zugabe **zum Basisfall**, also genau andersherum als bei include
- **Erweiterungspunkt (EP):** steht in der Ellipse des Basisfalls unter einem Strich. Er sagt, an welcher Stelle etwas dazukommen kann.
Beispiel: Beim Geldabheben kann man sich einen Beleg drucken lassen. Der Pfeil geht von „Beleg drucken“ zu „Geld abheben“, und dort steht „EP: Beleg“.
**Probe:** Klappt der Basisfall auch ohne die Zugabe? Ja → extend. Nein → include.
„Beleg drucken“ bekommt keine eigene Linie zum Akteur, so zeigt es auch unsere Lösung zu 2026H (eine amtliche gibt es nicht).
Achtung: „Kunden können Geld abheben“ ist noch kein extend, sondern ein normaler Anwendungsfall.
Am Pfeil darf noch eine Notiz mit der Bedingung hängen, z. B. `Condition: {Beleg gewünscht}`.

### K5 – Begonnenes Diagramm vollständig ergänzen (Stufe 3 Anwenden)
Du kannst ein begonnenes Diagramm nach dem Text vollständig ergänzen und vor der Abgabe prüfen, ob jeder Satz drin ist.

Erklärung:
1. Im Text markieren: Rollen, Tätigkeiten und Signalwörter (kann alles, immer, falls gewünscht).
2. Fehlende Akteure neben den Rahmen zeichnen, bei Bedarf mit Generalisierung.
3. Für jede Tätigkeit eine Ellipse in den Rahmen. Eine Linie zu einem Menschen bekommt nur, was er selbst startet. Ein fremdes System bekommt eine Linie zu dem Fall, bei dem es mitarbeitet.
4. «include» und «extend» einzeichnen und beschriften.
5. Jeden Satz im Text abhaken. Prüf auch, was schon dasteht: In 2026H fehlte „Artikel suchen“ noch die Linie zum Benutzer.
**Sind nur leere Ellipsen zu beschriften** wie in 2023H, lies die Linien: Eine Linie zum Akteur heißt, er tut das selbst. Ein «include»-Pfeil zeigt auf das, was immer dabei ist.
Übernimm die Wörter der Vorlage: Der Text in 2026H sagt „Besucher“, das Diagramm „Benutzer“. Gemeint ist dasselbe.
So wurde in 2024H gepunktet (5 Punkte): neuer Akteur 1, Generalisierung 1, drei Anwendungsfälle je 0,5, drei «include» je 0,5.

## Lehrnotiz: Anwendungsfalldiagramm

**Aufteilung:**
- Wer und was: K1
- Der Pfeil zwischen Akteuren: K2
- Die Pfeile zwischen Anwendungsfällen, erst immer, dann bei Bedarf: K3, K4 – danach ist eine Pause möglich
- Alles zusammen an einer Vorlage: K5 – hier zeichne ich ein ganzes Diagramm

**Schon geprüft:** In 3 von 11 Prüfungen: 2026H 7 Punkte, 2024H 5 Punkte, 2023H 6 Punkte. extend (K4) kam nur in 2026H vor, alles andere mindestens zweimal.

**Kerngedanken:**
- Die beiden gestrichelten Pfeile folgen derselben Regel: Der Pfeil geht von dem Fall aus, der den anderen braucht oder kennt. Bei include kennt der Hauptfall den eingebundenen. Bei extend kennt die Zugabe den Basisfall, der Basisfall kommt ohne sie aus.
- Merksatz: include zeigt auf das, was immer mitläuft. extend zeigt auf das, was erweitert wird.
- Das System selbst ist nie ein Akteur, es ist der Rahmen. Ein fremdes System, das mitarbeitet, kann einer sein. Man zeichnet es als Strichmännchen oder als Rechteck mit «actor». In den elf Prüfungen kam das noch nicht vor.
- Eine Generalisierung gibt es auch zwischen Anwendungsfällen. Sie steht in der Notationshilfe zu 2026H, war aber nie zu zeichnen. Nur auf Nachfrage erwähnen.

**So fragt die IHK:**
- Es gab jedes Mal ein begonnenes Diagramm und wenige Sätze Text. Operatoren: ergänzen (2023H, 2024H), erweitern (2026H).
- 2026H, 7 Punkte: Vorgegeben sind der Akteur Benutzer, darunter der nicht registrierte Benutzer mit Generalisierung, dessen Fall „registrieren“ und der Fall „Artikel suchen“ mit dem Feld „EP: betrachten“, aber ohne jede Linie. Drei Sätze nennen, wer was kann. Zu ergänzen sind der registrierte Benutzer mit Generalisierung zum Benutzer, die Linie Benutzer – Artikel suchen, der Fall „Beschreibung und Bilder betrachten“ mit extend zu „Artikel suchen“, der Fall „Artikel anfragen“ mit Linie und ein include zu „anmelden“. Eine Notationshilfe lag bei. Dafür gibt es keine amtliche Lösung und keine Punkteverteilung.
- 2024H, 5 Punkte: Vorgegeben sind nur der Rahmen, ein Akteur, ein Fall und die Linie dazwischen. Zwei Stichpunkte mit den Signalen „immer“ und „kann alles, was … kann“. Bewertung: neuer Akteur 1, Generalisierung oder einzelne Linien 1, drei Anwendungsfälle je 0,5, drei include je 0,5.
- 2023H, 6 Punkte: Alle Linien und include-Pfeile sind gezeichnet. Leer sind vier Ellipsen und zwei Akteurnamen. Der Text besteht aus vier Stichpunkten zu einem Arbeitsablauf, das Signalwort ist „beinhaltet immer“. Je Eintrag 1 Punkt.

**Fallen:**
- Bei extend die Richtung von include übernehmen.
- Das Dreieck der Generalisierung an den Akteur setzen, der mehr kann.
- Einen Fall, den beide Akteure können, an beide speziellen Akteure hängen statt an den allgemeinen.
- Jedes „kann“ für ein extend halten.
- Den eingebundenen Fall mehrmals zeichnen.
- Den eingebundenen oder den erweiternden Fall mit dem Akteur verbinden, der den Hauptfall startet. Ein fremdes System, das dort mitarbeitet, darf eine Linie haben.
- Einen Pfeil ohne «include» oder «extend» lassen.

**Zeichnung bewerten:**
- Die Punkte verteilt jede Prüfung anders, siehe oben. Für eine eigene Aufgabe nimm das Schema von 2024H.
- Akteur außerhalb, Ellipse innerhalb des Rahmens. Assoziation: durchgezogen, ohne Pfeil. Generalisierung: durchgezogen, hohles Dreieck am allgemeineren Akteur. include und extend: gestrichelt, offene Pfeilspitze, beschriftet.
- Ob «include» oder `<<include>>`, ist egal.
- Die Lösung zu 2026H hat keine Notiz mit der Bedingung am extend. Fehlt sie, ist das kein Fehler.
- Vermutung, in keiner Lösung ausgesprochen: Anordnung und Sauberkeit zählen nicht, und Namen sind frei, solange sie passen.
