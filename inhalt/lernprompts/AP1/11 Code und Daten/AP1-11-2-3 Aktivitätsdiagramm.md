Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Code und Daten › UML-Diagramme › Aktivitätsdiagramm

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

## Stoff: Aktivitätsdiagramm

Ziel: Einen beschriebenen Ablauf mit Entscheidungen und gleichzeitigen Schritten als UML-Aktivitätsdiagramm zeichnen und einen Ablauf in EPK oder BPMN lesen.

Das muss ich können:

### K1 – Aktion, Entscheidung, Zusammenführung, Start, Ende (Stufe 3 Anwenden)
Du kannst Startknoten, Aktion, Entscheidung mit Bedingungen, Zusammenführung und Endknoten zeichnen.

Erklärung:
- **Startknoten:** gefüllter Kreis. **Endknoten:** gefüllter Kreis mit Ring.
- **Aktion:** Rechteck mit runden Ecken, darin eine Tätigkeit, z. B. „Gerät prüfen“ oder kurz „Prüfung“.
- **Entscheidung:** Raute, ein Pfeil hinein, mehrere hinaus. An **jedem** Ausgang steht eine Bedingung in eckigen Klammern, z. B. `[Garantie]` und `[keine Garantie]`.
- **Zusammenführung:** auch eine Raute, aber mehrere Pfeile hinein und einer hinaus, ohne Bedingung.
Die Notationshilfe in der Prüfung (z. B. 2025H) zeigt auch eine Raute, die beides zugleich ist. Die brauchst du nicht, zwei einzelne sind genauso richtig.
Verbunden wird alles mit Pfeilen in Ablaufrichtung.
Die Bedingungen müssen jeden Fall genau einmal abdecken: `[Kosten < 50 €]` und `[Kosten >= 50 €]`. Bei `<` und `>` fehlt der Fall „genau 50 €“.
**Prüfen ist eine Aktion, das Ergebnis steht an der Raute dahinter.** In 2025H gab es für beides zusammen 2 Punkte.
Typischer Fehler: die Raute ohne Bedingungen lassen.

### K2 – Gleichzeitige Schritte mit Balken (Stufe 3 Anwenden)
Du kannst gleichzeitige Schritte zwischen eine Teilung und eine Synchronisation zeichnen.

Erklärung:
Signal im Text: **„gleichzeitig“** oder „parallel“. Dann brauchst du zwei dicke Balken:
- **Teilung:** ein Pfeil hinein, mehrere hinaus. Ab hier laufen alle Zweige gleichzeitig.
- **Synchronisation:** mehrere Pfeile hinein, einer hinaus. Hier wird gewartet, bis **alle** Zweige fertig sind.
Beispiel: Kaffee kochen und Tisch decken laufen gleichzeitig, danach wird gefrühstückt. Also Balken, darunter beide Aktionen nebeneinander, dann wieder ein Balken, dann „Frühstücken“.
**Raute oder Balken?**
- Raute: Es wird nur **ein** Weg genommen (oder).
- Balken: Es werden **alle** Wege genommen (und).
An die Pfeile, die **aus** einem Balken kommen, schreibst du keine Bedingung, denn es werden ja alle Wege genommen. Kommt der Pfeil **in** den Balken von einer Entscheidung, trägt er deren Bedingung.
Typischer Fehler: nach der Teilung mit einer Raute zusammenführen. Eine Raute wartet nicht auf die anderen Zweige.

### K3 – Ablauf aus einem Text vollständig zeichnen (Stufe 3 Anwenden)
Du kannst einen beschriebenen Ablauf mit mehreren Entscheidungen und gleichzeitigen Schritten vollständig zeichnen.

Erklärung:
Geh Zeile für Zeile und übersetze:
- Tätigkeit → Aktion
- „Ist …“, „falls“, „sonst“ → Raute mit Bedingungen
- „gleichzeitig“ → zwei Balken
- „ist beendet“ → Pfeil zum Endknoten
- „wird wiederholt“, „noch einmal“ → Pfeil **zurück** vor die Aktion, die noch einmal kommt (war noch nie dran)
Für einen reinen Vergleich reicht die Raute ohne Aktion, so wie in der Lösung zu 2025H beim Vergleich mit 1.000 €.
**Hier laufen Wege zusammen, setz eine Raute davor:**
- Derselbe Schritt kommt zweimal vor, z. B. „Gerät zurückschicken“ nach zwei Prüfungen. Zeichne ihn einmal.
- Der Text sagt „oder“: „Ist es günstig **oder** stimmt der Kunde zu, wird repariert.“
- Ein Pfeil kommt von weiter unten zurück.
- Mehrere Wege führen zum selben Endknoten.
**Zum Schluss prüfen:** Hat jeder Ausgang einer Entscheidung eine Bedingung? Kommt jeder Weg an einem Endknoten an? Es dürfen auch zwei sein.
Punkte in 2025H (9): zwei Prüfungen mit Entscheidung je 2, die beiden gleichzeitigen Aktionen, die Balken, die Ablehnung und der Endknoten je 1.

### K4 – Schwimmbahnen und Ablaufende lesen (Stufe 2 Verstehen)
Du kannst an Schwimmbahnen ablesen, wer etwas tut, und Endknoten und Ablaufende unterscheiden.

Erklärung:
**Schwimmbahnen** sind Spalten mit einem Namen darüber, z. B. „Patient“ und „Praxis“. Jede Aktion steht in der Bahn dessen, der sie **ausführt**. „Patienten aufrufen“ steht also in der Bahn der Praxis. Geht ein Pfeil über die Grenze, macht der andere weiter.
**Zwei Zeichen für ein Ende:**
- **Endknoten** (gefüllter Kreis mit Ring): Der **ganze** Ablauf ist beendet, auch alle anderen Zweige.
- **Ablaufende** (Kreis mit X): Nur **dieser** Zweig ist beendet, gleichzeitige Zweige laufen weiter.
Beispiel: Während ein Paket gepackt wird, druckt ein zweiter Zweig nur ein Etikett. Danach kommt ein Ablaufende. Ein Endknoten würde das Packen abbrechen.
**Kreis mit Buchstabe:** Das ist ein Konnektor. Beim zweiten Kreis mit demselben Buchstaben geht es weiter.

### K5 – EPK und BPMN erkennen (Stufe 1 Wiedergeben)
Du kannst an den Symbolen erkennen, ob ein Ablauf als EPK, in BPMN oder als Aktivitätsdiagramm dargestellt ist.

Erklärung:
Abläufe kann man auch anders darstellen. Der Katalog zeigt EPK und BPMN im Anhang. Zuerst musst du sie **erkennen**. Schau auf die Form, die es nur dort gibt:
- **EPK** (ereignisgesteuerte Prozesskette): **Sechsecke**. Darin steht ein Ereignis, also ein Zustand, der eingetreten ist, z. B. „Gerät ist geprüft“. Dazwischen liegen Tätigkeiten in Rechtecken mit runden Ecken. Verzweigt wird an **Kreisen** mit ∧, ∨ oder XOR.
- **BPMN** (heute „Business Process Model and Notation“, im Katalog noch „Business Process Modeling Notation“): **Rauten mit einem Zeichen darin** (X, Kreis oder Plus). Ereignisse sind Kreise, am Start mit dünnem und am Ende mit dickem Rand. Oft liegt alles in einem Rahmen mit Bahnen, dem **Pool**.
- **Aktivitätsdiagramm:** gefüllter Startkreis, **leere** Rauten, dicke Balken.
Typischer Fehler: auf das Rechteck mit runden Ecken schauen. Das gibt es in allen drei.

### K6 – EPK und BPMN lesen: UND, ODER, XOR (Stufe 2 Verstehen)
Du kannst einen Ablauf in einer EPK oder in BPMN lesen und sagen, welche Wege an einer Verzweigung mit UND, ODER oder XOR laufen.

Erklärung:
In den elf Prüfungen kamen EPK und BPMN noch nicht vor. Die Vorbemerkung des Katalogs nennt BPMN aber als neuere Methode. Du solltest beide **lesen und ergänzen** können.
**EPK:** Ereignis (Sechseck) und Funktion (Rechteck mit runden Ecken) **wechseln sich ab**. Ein Ereignis ist ein Zustand: „Bestellung ist eingegangen“. Eine Funktion ist eine Tätigkeit: „Bestellung prüfen“. Die Kette beginnt und endet mit einem Ereignis. Neben einer Funktion kann stehen, wer sie ausführt (Ellipse mit Strich, die Organisationseinheit) und womit (Rechteck, z. B. ein Dokument).
**Verzweigung:** in der EPK ein Kreis, in BPMN eine Raute, das **Gateway**.
- **UND** (∧, in BPMN ein Plus): **alle** Wege laufen, gleichzeitig.
- **XOR** (in BPMN ein X): **genau ein** Weg läuft.
- **ODER** (∨, in BPMN ein Kreis in der Raute): **einer oder mehrere** Wege laufen.
Dasselbe Zeichen führt die Wege später wieder zusammen.
**BPMN dazu:** Der **Pool** ist der Rahmen um einen Beteiligten, z. B. eine Firma. Seine **Lanes** (Bahnen) sind Abteilungen oder Rollen. Ein Brief im Startkreis heißt: Eine Nachricht löst den Ablauf aus. Eine Uhr: ein Zeitpunkt. Durchgezogene Pfeile zeigen die Reihenfolge, gestrichelte eine Nachricht zwischen zwei Pools.
Beispiel: Hinter „Ware prüfen“ steht XOR mit den Wegen „in Ordnung“ und „beschädigt“. Es läuft nur einer von beiden.
Typischer Fehler: XOR und ODER gleichsetzen.

## Lehrnotiz: Aktivitätsdiagramm

**Aufteilung:**
- Zeichen für Schritte und Entscheidungen: K1
- Gleichzeitiges: K2
- Einen ganzen Ablauf zeichnen: K3 – danach ist eine Pause möglich
- Nur lesen und erkennen: K4, K5, K6 – K6 an je einem kleinen Ablauf, den du in Worten beschreibst

**Schon geprüft:** In 1 von 11 Prüfungen: 2025H 9 Punkte (K1, K2, K3). K4, K5 und K6 waren noch nie dran. Schwimmbahnen, Ablaufende und Konnektor standen aber in der Notationshilfe von 2025H.

**Kerngedanken:**
- Raute und Balken gibt es je zweimal, zum Öffnen und zum Schließen. Was eine Entscheidung trennt, führt eine Raute zusammen. Was eine Teilung trennt, führt ein Balken zusammen. Die Notationshilfe zeigt auch Zeichen, die beides zugleich sind. Nötig sind sie nie.
- Warum die Raute vor einer Aktion mit zwei Zugängen: Zwei Pfeile direkt in eine Aktion bedeuten in UML „auf beide warten“. Es kommt aber nur einer an.
- Der Unterschied zum Anwendungsfalldiagramm: Dort steht, wer was tun kann. Hier steht, was nacheinander passiert.
- Das Zeichen `[…]` heißt Bedingung. Die beiden Texte müssen nicht wörtlich Gegenteile sein, aber zusammen alles abdecken.
- K6: EPK und BPMN muss man lesen und ergänzen, nicht frei zeichnen. Entscheidend ist, wie viele Wege hinter UND, XOR und ODER laufen.

**So fragt die IHK:**
- 2025H, 9 Punkte, „erstellen“: Ein Geschäftsprozess steht in sieben Stichpunkten. Eine Vorlage mit Startknoten, erster Aktion und einem offenen Pfeil ist vorgegeben, der Rest der Seite ist leer. Eine Notationshilfe mit allen Zeichen liegt bei.
- Aufbau des Ablaufs: Prüfung 1 mit Entscheidung. Negativ führt zu einer Ablehnung und zum Ende. Positiv führt zu einem Vergleich mit einem Betrag. Ab diesem Betrag folgt Prüfung 2 mit Entscheidung, negativ wieder zur selben Ablehnung. Liegt der Betrag darunter oder ist Prüfung 2 positiv, laufen zwei Aktionen gleichzeitig, danach ist Schluss.
- Bewertung: Prüfung 1 mit Entscheidung 2, Prüfung 2 mit Entscheidung 2, die beiden gleichzeitigen Aktionen je 1, Parallelisierung 1, Ablehnung 1, Endknoten 1. Der Vergleich mit dem Betrag und die Zusammenführungen sind nicht eigens genannt.
- Schwimmbahnen, EPK und BPMN waren in keiner Prüfung gefragt.
- K6 hat keine echte Aufgabe. Beschreib einen kleinen Ablauf in Worten (Formen und Zeichen nennen) und frag, welche Wege laufen und was ein Ereignis, ein Pool oder eine Lane ist.

**Fallen:**
- „Wird geprüft“ nur als Raute zeichnen, obwohl eine richtige Prüfung gemeint ist. Dann fehlt die Aktion.
- Eine Lücke in den Bedingungen lassen, weil der Grenzwert in keiner vorkommt.
- Nach der Teilung mit einer Raute zusammenführen oder den zweiten Balken vergessen.
- Einen Weg enden lassen, ohne dass er zum Endknoten führt, meist den Weg der Ablehnung.
- Pfeilspitzen weglassen.
- Bei Schwimmbahnen eine Aktion dem zuordnen, der betroffen ist, statt dem, der sie ausführt.
- XOR und ODER gleichgesetzt, oder in der EPK zwei Funktionen ohne Ereignis dazwischen gelesen.

**Zeichnung bewerten:**
- Nimm das Schema von 2025H, auch für eigene Aufgaben mit zwei Prüfungen und einer Teilung.
- Mehrere Endknoten sind in UML erlaubt. Die Lösung zu 2025H führt alle Wege zu einem Endknoten, sie ist aber als Beispiel gekennzeichnet.
- Fehlt eine Zusammenführung, weise darauf hin, zieh aber höchstens wenig ab: Die Bewertung zu 2025H nennt sie nicht.
- Kommt die Ablehnung zweimal vor, statt einmal mit Zusammenführung, ist der Ablauf trotzdem richtig.
- Vermutung, in keiner Lösung ausgesprochen: Anordnung und Sauberkeit zählen nicht, und Namen sind frei, solange sie passen.
