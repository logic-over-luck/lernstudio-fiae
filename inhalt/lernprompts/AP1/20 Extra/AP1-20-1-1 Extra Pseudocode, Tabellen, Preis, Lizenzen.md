Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Extra › Freiwillig › Extra: Pseudocode, Tabellen, Preis, Lizenzen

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

## Stoff: Extra: Pseudocode, Tabellen, Preis, Lizenzen

Ziel: Den größten Wert eines Arrays suchen, eine n:m-Beziehung in Tabellen umsetzen, einen Verkaufspreis berechnen, Lizenzmodell und Nutzungsrecht wählen und GPT statt MBR begründen.

Das muss ich können:

### K1 – Größten Wert im Array suchen (Stufe 3 Anwenden)
Du kannst in Pseudocode den größten oder kleinsten Wert eines Arrays und seine Position suchen.

Erklärung:
Denk an einen Stapel Zettel mit Zahlen. Du merkst dir die erste. Kommt eine größere, merkst du dir ab jetzt diese. Genauso geht der Pseudocode, `n` ist die Zahl der Werte:
`max = werte[0]`
`pos = 0`
`Für i von 1 bis n - 1`
`    Wenn werte[i] > max dann`
`        max = werte[i]`
`        pos = i`
`    Ende Wenn`
`Ende Für`
`Ausgabe max, pos`
Die Schleife beginnt bei 1, denn der Wert mit Index 0 ist schon gemerkt. Suchst du den **kleinsten** Wert, wird aus `>` ein `<`.
Beispiel `[12, 31, 9]`: Gemerkt ist 12, bei Index 1 wird daraus 31, die 9 ändert nichts. Ausgabe: 31 und 1.
Pseudocode nennt der Katalog, diese Suche kam noch nie dran.
Typische Fehler: mit `max = 0` beginnen. Sind alle Werte negativ, kommt 0 heraus, obwohl sie gar nicht vorkommt. Oder `pos = i` vergessen, dann stimmt die Position nicht.

### K2 – n:m mit einer Zwischentabelle auflösen (Stufe 3 Anwenden)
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

### K3 – Verkaufspreis mit Zuschlägen berechnen (Stufe 3 Anwenden)
Du kannst aus dem Bezugspreis oder den Einzelkosten die Selbstkosten, den Nettoverkaufspreis und den Bruttoverkaufspreis berechnen.

Erklärung:
Du rechnest von oben nach unten. Die Prozentsätze stehen in der Aufgabe.
- Bezugspreis: 400 €
- + 40 % Handlungskosten (Miete, Löhne): 400 € × 1,40 = 560 € **Selbstkosten**
- + 5 % Gewinn: 560 € × 1,05 = 588 € **Barverkaufspreis**
- + 2 % Kundenskonto: 588 € ÷ 0,98 = 600 € **Nettoverkaufspreis**
- + 19 % Umsatzsteuer: 600 € × 1,19 = 714 € **Bruttoverkaufspreis**
**Warum teilen?** Der Kunde zieht seine 2 % von den 600 € ab. Also sind 600 € die 100 %, und 588 € sind nur 98 % davon. Mit 588 € × 1,02 = 599,76 € bliebe nach dem Abzug zu wenig übrig.
Ohne Skonto lässt du die Zeile weg. Bei einer eigenen Leistung beginnst du mit den **Einzelkosten**, z. B. Material und Arbeitszeit. Der erste Zuschlag heißt dann oft Gemeinkosten.
Der Katalog nennt nur die Vorkalkulation, gefragt war dieses Schema noch nie.
Typischer Fehler: den Gewinn vom Bezugspreis rechnen. Er kommt auf die Selbstkosten.

### K4 – Named User oder Concurrent User (Stufe 3 Anwenden)
Du kannst Named User und Concurrent User unterscheiden, für einen Fall das passende Modell wählen und die Zahl der Lizenzen angeben.

Erklärung:
- **Named User:** Jede Lizenz gehört fest zu **einer bestimmten Person**. Du zählst **alle**, die das Programm nutzen.
- **Concurrent User:** Es zählt nur, wie viele **gleichzeitig** arbeiten, egal wer. Ist die Zahl erreicht, muss der Nächste warten.
Beispiel Museum: 30 Leute nutzen das Kassenprogramm, nie mehr als 8 zur selben Zeit. Du brauchst 30 Named-User- **oder** 8 Concurrent-User-Lizenzen.
**So wählst du:** Arbeiten viele nur ab und zu oder in Schichten, passt Concurrent User. Nutzen es fast alle den ganzen Tag, passt meist Named User, denn eine Concurrent-Lizenz kostet oft mehr. Stehen Preise da, rechne:
- 30 × 50 € = 1.500 €
- 8 × 150 € = 1.200 € → Concurrent User
Eine **Volumenlizenz** ist **ein** Vertrag für viele Arbeitsplätze, je Platz meist günstiger und leichter zu verwalten.
Lizenzarten nennt der Katalog, gefragt war dieser Unterschied noch nie.
Typischer Fehler: bei Concurrent User alle Beschäftigten zählen.

### K5 – Urheberrecht bleibt, Nutzungsrecht wird vergeben (Stufe 2 Verstehen)
Du kannst erklären, warum niemand das Urheberrecht an einer Software kaufen kann, und einfaches und ausschließliches Nutzungsrecht unterscheiden.

Erklärung:
**Das Urheberrecht bleibt immer beim Urheber**, also bei dem Menschen, der das Programm geschrieben hat. Er kann es nicht verkaufen, nur vererben. Verkaufen kann er **Nutzungsrechte**:
- **Einfaches Nutzungsrecht:** Du darfst die Software nutzen, **andere auch**. So ist es bei Standardsoftware.
- **Ausschließliches Nutzungsrecht:** **Nur du** darfst sie nutzen. Auch der Urheber selbst darf es dann nicht mehr, außer ihr vereinbart etwas anderes.
Beispiel: Eine Reederei lässt sich ein Programm für ihre Routen schreiben. Die Konkurrenz soll es nicht bekommen. Dann muss im Vertrag ein **ausschließliches** Nutzungsrecht stehen. Der Entwickler bleibt trotzdem der Urheber.
Den Schutz der Urheber nennt der Katalog, eine Aufgabe dazu gab es noch nicht.
Typischer Fehler: „Mit der Rechnung kaufen wir das Urheberrecht.“ Gekauft wird nur ein Recht zur Nutzung.

### K6 – GPT statt MBR (Stufe 2 Verstehen)
Du kannst begründen, warum ein großes Laufwerk mit GPT und nicht mit MBR eingerichtet wird.

Erklärung:
Auf jedem Laufwerk steht am Anfang eine **Partitionstabelle**. Sie sagt, wo welche Partition liegt. Beim Einrichten wählst du die Art:
- **MBR** (alt): verwaltet nur Laufwerke bis etwa **2 TiB**. Der Rest bleibt ungenutzt.
- **GPT** (neu): verwaltet **viel größere** Laufwerke und gehört zu **UEFI**.
Beispiel: Ein PC mit UEFI bekommt eine Festplatte mit 8 TB. Mit MBR könntest du nur gut ein Viertel davon nutzen, also nimmst du **GPT**.
Merk dir die Grenze: über 2 TiB immer GPT. Bei neuen PCs nimmst du es auch für kleinere Laufwerke.
Partitionieren nennt der Katalog, MBR und GPT waren noch nie dran.
Typischer Fehler: GPT für ein Dateisystem halten. Das Dateisystem, z. B. NTFS, kommt erst beim Formatieren in die Partition. Mit ChatGPT hat GPT hier auch nichts zu tun.

## Lehrnotiz: Extra: Pseudocode, Tabellen, Preis, Lizenzen

**Hinweis aus dem Lernplan:** Kurzen Pseudocode schreibst du bei „Code erklären, Fehler finden, Pseudocode schreiben“, n:m bestimmst du bei „ER-Modell aus einem Text ergänzen“, Schlüssel stehen bei „Datenbank-Grundlagen: Schlüssel, Redundanz, Datentypen“. Wie man vom Listenpreis zum Bezugspreis kommt, rechnest du bei „Angebot und Rechnung: Bezugspreis, Rabatt, Umsatzsteuer, Skonto“. EULA, OEM und GPL stehen bei „Urheberrecht, Lizenzen, Open Source“, das Partitionieren bei „Betriebssystem einrichten: UEFI, Partition, Dateisystem, Rechte“.

**Aufteilung:**
- Die sechs Aussagen hängen nicht zusammen. Jede lässt sich einzeln in 5 bis 15 Minuten lernen, die Reihenfolge ist egal. Nach K3 ist eine Pause sinnvoll.
- K1: Zuerst mit echten Zetteln oder fünf Zahlen durchspielen, dann erst schreiben.
- K2: Vom ER-Modell ausgehen, das der Lernende schon kennt.
- K3: Einmal vormachen, einmal mit neuen Zahlen selbst rechnen lassen.
- K4 bis K6: kurze Wissensfragen, K4 mit einem kleinen Rechenbeispiel.

**Schon geprüft:** Noch nie, in keiner von 11 Prüfungen. Verwandt sind kurzer Pseudocode (2022H, damals als Struktogramm), n:m im ER-Modell (2025H, 2026F; die Lösung zu 2025H lässt statt der Raute auch die Zwischentabelle gelten) der Bezugspreis (2022H, 2023F), Open Source und proprietäre Software (2025F) und die GPL (2026H). Der Katalog nennt für die AP1 Pseudocode, Grundlagen relationaler Datenbanken, Vorkalkulation, Lizenzarten, den Schutz der Urheber und Partitionierung, aber keine dieser Aufgaben ausdrücklich.

**Kerngedanken:**
- K1: Merken, vergleichen, ersetzen. Wert und Position gehören zusammen und werden immer gemeinsam ersetzt.
- Kommt der größte Wert mehrmals vor, liefert `>` die erste Position und `>=` die letzte. Das nur sagen, wenn danach gefragt wird.
- Beginnt die Schleife bei 0, ist das nicht falsch. Der erste Wert wird dann nur mit sich selbst verglichen.
- K2: Der Name der Zwischentabelle ist frei. Gut ist ein Wort für das, was zwischen beiden passiert, z. B. Auftritt.
- Kann dasselbe Paar mehrmals vorkommen, z. B. dieselbe Band in zwei Jahren, reichen die beiden Nummern als Primärschlüssel nicht. Dann gehört ein Datum dazu, oder die Tabelle bekommt eine eigene Nummer.
- K3: Jeder Zuschlag bezieht sich auf die Zeile direkt darüber. Nur beim Skonto ist es umgekehrt: Der Prozentsatz gehört zum neuen, höheren Preis.
- Probe für das Skonto: Zieh es vom Nettoverkaufspreis wieder ab. Es muss genau der Barverkaufspreis herauskommen, hier 600 € − 12 € = 588 €.
- In Wirklichkeit zieht der Kunde das Skonto vom Bruttobetrag ab. Für den Rechenweg ist das gleich, weil auch die Steuer im selben Verhältnis sinkt.
- Der Nettoverkaufspreis heißt mit Skonto auch Zielverkaufspreis. Gibt es zusätzlich einen Kundenrabatt, wird danach noch einmal geteilt, das Ergebnis heißt Listenverkaufspreis. Das muss er nicht können.
- K4: Named User zählt Köpfe, Concurrent User zählt Plätze. Entscheidend ist die höchste Zahl, die gleichzeitig vorkommt, nicht der Durchschnitt.
- K5: Dass der Schutz von selbst entsteht, steht bei „Urheberrecht, Lizenzen, Open Source“. Hier geht es darum, dass er nicht verkäuflich ist. Schreibt ein Angestellter das Programm bei der Arbeit, bleibt er Urheber, die Rechte zur Nutzung hat in der Regel der Arbeitgeber.
- K6: 2 TiB sind rund 2,2 TB. Ein Laufwerk mit 2 TB passt deshalb noch unter die Grenze.

**So fragt die IHK:**
Diese Aufgaben gab es nicht, sie sind erfunden. So könnten sie aussehen:
- Pseudocode, etwa 6 Punkte: Ein Array mit n Werten ist gegeben, Index 0 bis n − 1. Verlangt sind größter oder kleinster Wert und Position, beides wird ausgegeben. Punkte gäbe es vermutlich für Startwert, Schleife mit richtigen Grenzen, Vergleich, Ersetzen von Wert und Position und Ausgabe.
- Datenbank, etwa 3 bis 4 Punkte: Zwei Dinge aus einem Betrieb stehen in einer n:m-Beziehung. Verlangt ist, die Umsetzung in Tabellen zu beschreiben und die Schlüssel zu nennen, vielleicht auch ein Attribut, das nur zur Beziehung gehört.
- Kalkulation, etwa 5 bis 6 Punkte: Bezugspreis oder Einzelkosten und alle Prozentsätze stehen im Text. Verlangt sind Selbstkosten, Nettoverkaufspreis und Bruttoverkaufspreis mit Rechenweg.
- Lizenzen, etwa 4 Punkte: Ein Betrieb mit Schichten oder wechselnden Nutzern. Beide Modelle erläutern, das passende wählen und die Anzahl angeben. Stehen Preise dabei, wird gerechnet.
- Nutzungsrecht, etwa 4 Punkte: Ein Kunde lässt sich Software schreiben und will „alle Rechte“. Erklären, warum er das Urheberrecht nicht bekommt, und die beiden Nutzungsrechte unterscheiden.
- GPT, etwa 2 Punkte: Die Wahl für ein großes Laufwerk begründen.

**Fallen:**
- `max` mit 0 beginnen oder die Position nicht mit ersetzen.
- Die Schleife bis n laufen lassen. Der letzte Index ist n − 1.
- Die Ausgabe in die Schleife schreiben.
- Bei n:m einen Fremdschlüssel in eine der beiden Tabellen setzen, wie bei 1:n.
- Nur „Zwischentabelle“ schreiben, ohne die Schlüssel zu nennen.
- Alle Prozentsätze addieren und auf einmal aufschlagen.
- Beim Kundenskonto × 1,02 rechnen.
- Bei Concurrent User die Zahl der Beschäftigten statt der gleichzeitigen Nutzer nehmen.
- „Ausschließlich“ so verstehen, dass der Kunde Urheber wird.
- GPT für ein Dateisystem halten.

**Antwort bewerten:**
- Beim Pseudocode zählt die Logik, nicht die Schreibweise. Auch `for`, `if` und eine Solange-Schleife mit Zähler sind richtig.
- Bei der Zwischentabelle verlange drei Dinge: eigene Tabelle, beide Schlüssel als Fremdschlüssel, Primärschlüssel genannt.
- Beim Verkaufspreis gibt ein Folgefehler nur einmal Abzug. Prüf deshalb jede Zeile mit dem Ergebnis, das der Lernende davor hatte.
- Bei Lizenzen gehören Modell **und** Anzahl in die Antwort, bei Preisen auch der Rechenweg.
- Bei GPT reicht „ist neuer“ nicht. Verlange die Grenze von MBR.
