Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Code und Daten › UML-Diagramme › Klassendiagramm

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

## Stoff: Klassendiagramm

Ziel: Eine Klasse mit Attributen, Datentypen, Methoden und Sichtbarkeit zeichnen und aus zwei Klassen eine Hierarchie mit Oberklasse bauen.

Das muss ich können:

### K1 – Der Kasten mit drei Abschnitten (Stufe 3 Anwenden)
Du kannst eine Klasse als Rechteck mit drei Abschnitten zeichnen: Name, Attribute, Methoden.

Erklärung:
Eine Klasse ist ein Rechteck mit zwei waagerechten Strichen. So entstehen drei Abschnitte:
- **oben der Name**, z. B. `Konto`
- **in der Mitte die Attribute**, also was sie speichert, z. B. `kontostand`
- **unten die Methoden**, also was sie tun kann, z. B. `einzahlen()`
Methoden erkennst du an den **Klammern**: Ein Name mit `()` gehört nach unten.
Schreib alle Namen genau so ab, wie sie in der Aufgabe stehen, auch die englischen und auch Groß- und Kleinschreibung.
In 2026F war der Kasten vorgedruckt, nur die Methode stand schon drin. Der richtige Klassenname allein gab 1 Punkt. In 2023F musstest du die Kästen selbst auf eine freie Fläche zeichnen.
Typischer Fehler: Du trägst alle Attribute ein und vergisst den Klassennamen.

### K2 – Attribut und Methode richtig schreiben (Stufe 3 Anwenden)
Du kannst Attribute mit Sichtbarkeit und Datentyp und Methoden mit Parametern und Rückgabetyp in UML-Schreibweise eintragen.

Erklärung:
- **Attribut:** `Sichtbarkeit Name : Typ`, z. B. `- kontostand : double`
- **Methode:** `Sichtbarkeit Name(Parameter : Typ) : Rückgabetyp`, z. B. `+ einzahlen(betrag : double) : void`
Der Typ steht immer **hinten** nach dem Doppelpunkt, nicht vorn wie im Programm. `void` heißt: gibt nichts zurück. Bekommt die Methode nichts, bleiben die Klammern leer.
**Sichtbarkeit** (in Aufgaben auch „Zugriffsmodifikator“):
- `-` private: nur die Klasse selbst
- `+` public: alle
- `#` protected: auch Unterklassen
- `~` package: das eigene Paket
**Typen:** `int` ganze Zahl, `double` Kommazahl, `String` Text, `boolean` ja oder nein, `Date` Datum. Nennt die Aufgabe Typ und Sichtbarkeit, nimm genau die.
In 2026F gab es je Attribut 1 Punkt für die ganze Zeile, also mit Minus **und** Datentyp.
Typischer Fehler: das Minus vergessen oder `double kontostand` schreiben.

### K3 – Klassen aus einer Beschreibung ableiten (Stufe 3 Anwenden)
Du kannst aus einer Beschreibung ablesen, was Klasse, Attribut und Methode wird, und genau das zeichnen, was verlangt ist.

Erklärung:
Geh die Beschreibung durch und ordne zu:
- Ding oder Person mit eigenen Eigenschaften → **Klasse**
- Eigenschaft davon → **Attribut**
- Tätigkeit → **Methode**
Beispiel: „Ein Aufzug hat eine Nummer und eine Traglast. Er kann anhalten.“ Das wird die Klasse `Aufzug` mit den Attributen `nummer` und `traglast` und der Methode `anhalten()`.
Streich im Text durch, was du eingetragen hast. So fehlt am Ende nichts.
**Lies genau, was verlangt ist.** In 2023F waren Zugriffsmodifikatoren, Konstruktoren und zusätzliche Methoden ausdrücklich nicht nötig, und die Lösung zeigt nur Namen ohne Datentypen. In 2026F waren Datentyp und private Pflicht.
Typischer Fehler: Aus einer bloßen Eigenschaft wie der Traglast eine eigene Klasse machen.

### K4 – Gemeinsames in die Oberklasse ziehen (Stufe 3 Anwenden)
Du kannst aus zwei Klassen mit gemeinsamen Teilen eine Hierarchie mit Oberklasse bauen und die Vererbung mit dem Dreieck an der Oberklasse zeichnen.

Erklärung:
1. Leg die Listen nebeneinander. Was in **beiden** gleich steht, kommt in die **Oberklasse**, und nur dorthin. Die Unterklassen erben es.
2. Was nur eine hat, bleibt in dieser **Unterklasse**.
3. Eine Methode heißt gleich, rechnet aber **unterschiedlich**? Dann steht sie in **jeder** Unterklasse. Die Lösung zu 2023F erlaubt sie zusätzlich in der Oberklasse.
4. Zieh von jeder Unterklasse eine durchgezogene Linie nach oben. Das **hohle Dreieck** sitzt an der Oberklasse.
Beispiel: Fahrrad (`nummer`, `tagespreis`, `rahmenhoehe`) und Scooter (`nummer`, `tagespreis`, `akkustand`). In die Oberklasse `Mietfahrzeug` kommen `nummer` und `tagespreis`. Unten bleiben `rahmenhoehe` und `akkustand`.
Lies die Linie als „ist ein“: Ein Fahrrad **ist ein** Mietfahrzeug.
In 2023F gab es 8 Punkte: 2 je Klasse und 2 für die Vererbung.
Typischer Fehler: Geerbtes unten noch einmal hinschreiben.

### K5 – Assoziation mit 1 und * lesen (Stufe 2 Verstehen)
Du kannst eine Linie zwischen zwei Klassen mit den Multiplizitäten 1 und * in beide Richtungen lesen.

Erklärung:
Eine **Assoziation** ist eine durchgezogene Linie zwischen zwei Klassen. Sie sagt: Die beiden haben miteinander zu tun. An den Enden steht die **Multiplizität**, also wie viele es sind:
- `1` = genau eins
- `*` = beliebig viele, auch keins
Beispiel: `Abteilung 1 —— * Mitarbeiter`. Beginne immer mit **einem** Ding und lies die Zahl am **anderen** Ende:
- **Eine** Abteilung hat beliebig viele Mitarbeiter.
- **Ein** Mitarbeiter gehört zu genau einer Abteilung.
Die Zahl steht also bei dem, was gezählt wird. Das kennst du vielleicht vom ER-Modell: Dort heißt es Kardinalität, und statt `*` steht n.
Typischer Fehler: die Zahl am eigenen Ende lesen. Dann hätte ein Mitarbeiter viele Abteilungen.

### K6 – Rauten, 0..1 und 1..* lesen (Stufe 2 Verstehen)
Du kannst im Klassendiagramm 0..1 und 1..* lesen und Aggregation und Komposition an der Raute unterscheiden.

Erklärung:
Neben `1` und `*` gibt es noch zwei Angaben:
- `0..1` = keins oder eins
- `1..*` = mindestens eins
Manchmal steht auch `0..*` da. Das heißt dasselbe wie `*`.
Beispiel: `Kunde 1 —— 1..* Adresse`. Ein Kunde hat mindestens eine Adresse.
Manchmal ist eine Klasse ein **Teil** von einer anderen. Dann sitzt eine **Raute** an der Linie, und zwar immer **am Ganzen**:
- **Leere Raute = Aggregation:** Das Teil gibt es auch ohne das Ganze. Beispiel: Playlist und Lied. Löschst du die Playlist, ist das Lied noch da.
- **Volle Raute = Komposition:** Das Teil gibt es nicht ohne das Ganze. Beispiel: Rechnung und Rechnungsposition. Löschst du die Rechnung, sind auch ihre Positionen weg.
**Prüffrage:** Bleibt das Teil übrig, wenn das Ganze gelöscht wird? Ja → leere Raute. Nein → volle Raute.
Zwei weitere Linien aus dem Anhang des Katalogs musst du nur erkennen:
- durchgezogen mit **offener Pfeilspitze:** Nur die Klasse am Anfang kennt die Klasse an der Spitze.
- **gestrichelt** mit hohlem Dreieck: Die Klasse setzt eine **Schnittstelle** um («interface»). Das ist eine Liste von Methoden, die sie anbieten muss.
Gefragt war das alles in den elf Prüfungen noch nicht. In 2023F lag eine Übersicht bei, darin standen die Rauten und die beiden Linien, aber nicht `0..1` und `1..*`.
Eine **abstrakte Klasse** (Name kursiv oder mit `{abstract}`) ist nur eine Vorlage, von ihr gibt es keine Objekte. Ein unterstrichenes oder mit `{static}` markiertes Attribut gehört zur Klasse, nicht zum einzelnen Objekt.
Typischer Fehler: die Raute an das Teil setzen statt an das Ganze.

## Lehrnotiz: Klassendiagramm

**Aufteilung:**
- Der Kasten und die Schreibweise: K1, K2
- Aus einer Beschreibung ableiten: K3 – danach ist eine Pause möglich
- Oberklasse und Vererbung: K4 – hier zeichne ich eine ganze Hierarchie
- Linien lesen: K5, K6, beides kurz

**Schon geprüft:** In 2 von 11 Prüfungen: 2026F 5 Punkte (K1, K2), 2023F 8 Punkte (K1, K3, K4). K5 und K6 waren noch nie dran. In der Notationsübersicht im Anhang des Katalogs stehen `1`, `*` und die Rauten, aber nicht `0..1` und `1..*`.

**Kerngedanken:**
- Was Klasse, Objekt, Attribut, Methode und Sichtbarkeit bedeuten, ist Stoff eines anderen Themas. Hier kurz abfragen, dann zeichnen.
- Private in der Oberklasse und Vererbung vertragen sich: Das Objekt der Unterklasse hat das Attribut, nur dürfen die Methoden der Unterklasse nicht direkt darauf zugreifen. Im Diagramm ändert das nichts.
- Steht eine Methode in der Oberklasse und wird unten neu geschrieben, heißt das Überschreiben. Die Folge ist Polymorphismus: Derselbe Aufruf wirkt je nach Objekt anders. Die Lösung zu 2023F nennt es „Polymorphie“, verlangt war das Wort nicht.
- Bei K6 genügt Lesen und Unterscheiden. Schnittstelle und gerichtete Assoziation nur am Bild erkennen lassen, nicht vertiefen.

**So fragt die IHK:**
- 2026F, 5 Punkte, „ergänzen“: Ein Kasten mit drei Abschnitten ist vorgedruckt, nur die öffentliche Methode mit Parameter und Rückgabetyp steht schon drin. Der Text nennt den Klassennamen, vier Attribute mit englischem Namen und deutscher Beschreibung, den Datentyp double für alle und die Sichtbarkeit private für alle. Bewertung: Klassenname 1, je Attribut mit Minus und Datentyp 1.
- 2023F, 8 Punkte, „erstellen“: Freie Fläche. Für zwei Klassen sind Eigenschaften und Methoden als Listen gegeben, dazu der Name der gemeinsamen Oberklasse. Drei Eigenschaften und eine Methode sind in beiden gleich. Eine zweite Methode heißt gleich, wird laut Hinweis aber unterschiedlich berechnet. Eine Methode hat nur eine der beiden Klassen. Zusätzliche Methoden, Konstruktoren und Zugriffsmodifikatoren sind nicht nötig. Eine UML-Notationsübersicht lag bei. Bewertung: je Klasse 2, Vererbung 2.

**Fallen:**
- Das Minus oder den Datentyp vergessen, obwohl beides verlangt ist.
- Den Typ vor den Namen schreiben wie im Programm.
- Den Klassennamen nicht eintragen, weil der Blick gleich auf die Attribute geht.
- Eine gemeinsame Eigenschaft übersehen, weil sie in den beiden Listen an verschiedenen Stellen steht.
- Die unterschiedlich berechnete Methode nur in die Oberklasse schreiben.
- Das Dreieck an die Unterklasse zeichnen oder die Linie stricheln.

**Zeichnung bewerten:**
- Zeichnen einer einzelnen Klasse: Schema von 2026F. Hierarchie: Schema von 2023F.
- Verlange nur, was die Aufgabe nennt. Sind Typen oder Sichtbarkeiten nicht gefordert, reichen die Namen.
- Ob vor dem Doppelpunkt ein Leerzeichen steht, ist egal. Die Lösung zu 2026F schreibt keines.
- Beide Vererbungslinien dürfen sich vor dem Dreieck treffen oder je ein eigenes Dreieck haben.
- Vermutung, in keiner Lösung ausgesprochen: Reihenfolge der Attribute, Anordnung und Sauberkeit zählen nicht.
