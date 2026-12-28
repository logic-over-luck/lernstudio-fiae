Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Sicherheit und Datenschutz › Technisch schützen › Datensicherung und Verfügbarkeit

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

## Stoff: Datensicherung und Verfügbarkeit

Ziel: Sicherungsarten unterscheiden und die nötigen Sicherungen zum Wiederherstellen bestimmen, Risiken einer Datensicherung erkennen und verbessern und erklären, wie Redundanz und NAS die Verfügbarkeit erhöhen.

Das muss ich können:

### K1 – Voll, differenziell, inkrementell (Stufe 3 Anwenden)
Du kannst Vollsicherung, differenzielle und inkrementelle Sicherung unterscheiden und sagen, welche Sicherungen du zum Wiederherstellen brauchst.

Erklärung:
- **Vollsicherung:** sichert **alle** Daten.
- **Differenziell:** sichert alles, was sich **seit der letzten Vollsicherung** geändert hat.
- **Inkrementell:** sichert nur, was sich **seit der letzten Sicherung** geändert hat, egal welcher Art sie war.
Beispiel: Sonntag Vollsicherung mit 200 GB. Danach kommen jeden Tag 10 GB neue Daten dazu, gesichert wird abends.
- Differenziell: Montag 10 GB, Dienstag 20 GB, Mittwoch 30 GB
- Inkrementell: Montag 10 GB, Dienstag 10 GB, Mittwoch 10 GB
Donnerstag früh fällt der Rechner aus. Zum **Wiederherstellen** brauchst du:
- Differenziell: Sonntag und Mittwoch, also die Vollsicherung und die **letzte** differenzielle
- Inkrementell: Sonntag, Montag, Dienstag und Mittwoch, also die Vollsicherung und **alle** inkrementellen danach, der Reihe nach
Inkrementell geht das Sichern meist schneller und braucht weniger Platz. Das Wiederherstellen ist dafür aufwendiger, und fehlt ein Teil, sind die Stände danach nicht mehr vollständig herstellbar.
Ändert sich jeden Tag nur **dieselbe** Datei, ohne größer zu werden, bleibt auch die differenzielle Sicherung gleich groß. Die Datei steckt dann jeden Tag einmal darin, in ihrem neuesten Stand.
Gefragt wurde das in den elf Prüfungen noch nicht. Der Katalog nennt aber „Datensicherung/Backup-Verfahren“.
Typischer Fehler: bei inkrementell nur die letzte Sicherung nehmen.

### K2 – Regeln für wechselnde Sicherungsplatten (Stufe 1 Wiedergeben)
Du kannst Punkte nennen, die beim Sichern auf mehrere externe Festplatten zu beachten sind, und das Generationenprinzip erklären.

Erklärung:
Wer täglich auf mehrere externe Platten sichert, beachtet diese Regeln:
- **Verschlüsseln:** Geht eine Platte verloren, kann ein Fremder ohne Passwort nichts lesen.
- **Feste Reihenfolge:** Platten nummerieren und bei jeder Sicherung die nächste nehmen. Fällt eine aus, gibt es noch andere Stände.
- **Von vorn beginnen:** Nach der letzten Platte kommt wieder die erste dran, ihr alter Stand wird überschrieben.
- **Getrennt lagern:** Platte nach dem Sichern abziehen und an einem anderen Ort aufbewahren.
- **Testen:** ab und zu probeweise etwas wiederherstellen.
Die ersten drei stehen in der Lösung zu 2024F. Andere sinnvolle Punkte waren zulässig.
Warum mehrere Stände? Du hast fünf Platten für Montag bis Freitag. Am Montag löschst du versehentlich einen Ordner, am Donnerstag merkst du es. Auf der Platte vom letzten Freitag ist er noch. Mit nur einer Platte wäre er weg.
**Generationenprinzip** (Großvater-Vater-Sohn): **Sohn** ist die Tagessicherung, **Vater** die Wochensicherung, **Großvater** die Monatssicherung. Je älter die Generation, desto später wird sie überschrieben.
Typischer Fehler: jeden Tag dieselbe Platte überschreiben. Dann gibt es nur den letzten Stand.

### K3 – 3-2-1-Regel (Stufe 3 Anwenden)
Du kannst die 3-2-1-Regel erklären und prüfen, ob eine Datensicherung sie erfüllt.

Erklärung:
Die Regel sagt, wie viele Kopien du brauchst und wo sie liegen:
- **3 Kopien** der Daten: das Original und zwei Sicherungen
- auf **2 verschiedenen Medien**, z. B. Festplatte und Magnetband. Die Cloud zählt als anderes Medium als die Festplatte im Betrieb, zwei gleiche Festplatten sind nur eine Art.
- **1 Kopie außer Haus**, z. B. in der Cloud oder in einer Zweigstelle
Beispiel: Die Kundendaten liegen auf der Festplatte des Servers. Jede Nacht geht eine Sicherung auf ein Speichergerät im Büro und eine zweite auf Magnetband. Das Band kommt morgens in die Zweigstelle. Die Regel ist erfüllt.
Jede Zahl hat ihren Grund: Geht eine Kopie kaputt, gibt es noch andere. Hat eine Art von Medium einen Fehler, bleibt die andere. Brennt das Büro ab, bleibt die Kopie außer Haus.
Im Katalog steht die Regel nicht, und keine der elf Prüfungen hat nach ihr gefragt. Die nicht amtliche Lösung zu 2026H nennt sie aber bei den Backups. Sollst du eine Sicherung verbessern, fällt dir mit ihr schnell etwas Konkretes ein.
Typischer Fehler: das Original vergessen. Es zählt als eine der drei Kopien.

### K4 – Schwächen einer Datensicherung verbessern (Stufe 4 Beurteilen)
Du kannst Risiken einer bestehenden Datensicherung beschreiben und einen konkreten Verbesserungsvorschlag machen.

Erklärung:
Geh vier Fragen durch:
- **Wie oft?** Wird nur einmal in der Woche gesichert, fehlt nach einem Ausfall im schlimmsten Fall die Arbeit einer ganzen Woche. Sie nachzutragen ist sehr aufwendig oder gar nicht möglich.
- **Worauf?** Liegt die Sicherung auf **derselben Festplatte**, auch in einer anderen Partition, ist bei einem Defekt beides weg.
- **Wo?** Liegt sie im selben Raum, treffen Brand oder Diebstahl beides. Bleibt sie angeschlossen, kann Schadsoftware sie mit verschlüsseln.
- **Getestet?** Sonst weiß niemand, ob sich die Daten wiederherstellen lassen.
Ein Risiko **beschreiben** heißt: Ursache und Folge.
Ein **konkreter Vorschlag** nennt Zeitpunkt, Medium und Ort: „Die geänderten Daten werden täglich auf eine externe Festplatte gesichert. Danach wird die Platte abgemeldet, abgezogen und an einem anderen Ort sicher aufbewahrt.“
In 2021H lief die Sicherung nur freitags, auf eine Partition derselben Platte. Die Lösung nennt die fehlende zeitliche und räumliche Trennung und den zu langen Abstand.
Typischer Fehler: nur „öfter und besser sichern“ vorschlagen.

### K5 – Datensicherung und Redundanz gegen Ausfälle (Stufe 2 Verstehen)
Du kannst Datensicherung und Redundanz als Mittel gegen Ausfallzeiten nennen, auch aus einem englischen Text, und beide voneinander abgrenzen.

Erklärung:
**Verfügbarkeit** heißt: Daten und Systeme sind da, wenn man sie braucht. Zwei Mittel verkürzen die Ausfallzeit:
- **Datensicherung, die im Notfall verfügbar ist** (backup availability): Verlorene Daten lassen sich wiederherstellen. Bis alles zurückgespielt ist, vergeht aber Zeit.
- **Redundanz** (redundancy): Wichtiges ist **mehrfach vorhanden**, z. B. zwei Server, zwei Netzteile oder zwei Festplatten mit gleichem Inhalt. Fällt eines aus, übernimmt das andere.
**Redundanz ersetzt keine Datensicherung.** Löschst du eine Datei, verschwindet sie auch auf der zweiten Festplatte sofort. Genauso ist es, wenn Schadsoftware Daten verschlüsselt. Nur eine getrennte Sicherung hat noch den alten Stand.
In 2026H standen beide Mittel in einem kurzen englischen Text und sollten auf Deutsch genannt werden. Eine amtliche Lösung gibt es nicht. Wörter dazu: downtime = Ausfallzeit, failure = Ausfall, to recover = sich erholen, wiederherstellen.
In einer Datenbank ist Redundanz unerwünscht, weil sich doppelte Daten widersprechen können. Bei Geräten ist sie Absicht.
Typischer Fehler: die englischen Wörter abschreiben, statt sie zu übersetzen.

### K6 – NAS als Speicher im Netzwerk (Stufe 2 Verstehen)
Du kannst erklären, was ein NAS ist und wie es die Verfügbarkeit verbessert, und Vorteile eines SAN gegenüber einem NAS nennen.

Erklärung:
Ein **NAS** (Network Attached Storage) ist ein **eigenes Speichergerät im Netzwerk**. Mehrere Benutzer greifen über das normale Firmennetz auf gemeinsame Ordner zu, jeder mit seinen Rechten.
So hilft es bei der Verfügbarkeit:
- Die Dateien liegen zentral. Fällt ein einzelner PC aus, kommen alle anderen weiter an die Daten.
- Die Arbeitsplätze können ihre Sicherungen dort ablegen.
- Viele NAS haben mehrere Festplatten. Steht auf zweien dasselbe, bleiben die Daten beim Ausfall der einen erreichbar.
Ein NAS ist trotzdem nur **ein** Gerät an **einem** Ort. Seine Daten brauchen eine Sicherung woanders.
Ein **SAN** (Storage Area Network) ist ein eigenes schnelles Netz nur für Speicher, typisch für Rechenzentren. Vorteile gegenüber einem NAS: **höhere Geschwindigkeit**, gut für **viele gleichzeitige Zugriffe**, **im laufenden Betrieb erweiterbar**, **zentral verwaltet**.
Nach drei Vorteilen eines SAN fragte 2022H. Heute steht SAN im Katalog nur noch bei Teil 2, das NAS dagegen auch im Teil zur AP1.
Typischer Fehler: ein NAS mit einer USB-Festplatte am PC verwechseln. Die ist nur da, solange dieser PC läuft.
### K7 – Image oder einzelne Dateien sichern (Stufe 2 Verstehen)
Du kannst eine Image-Sicherung von einer Sicherung einzelner Dateien unterscheiden und für einen Fall die passende wählen.

Erklärung:
Bei K1 ging es darum, **wie viel Neues** du sicherst. Hier geht es darum, **was** du sicherst:
- **Dateien und Ordner:** nur ausgewählte Daten, z. B. der Ordner mit den Rechnungen. Das braucht wenig Platz, und eine einzelne Datei ist schnell zurückgeholt. Geht die Festplatte kaputt, musst du aber Betriebssystem und Programme neu installieren und einrichten.
- **Image** (Abbild): der **ganze Datenträger**, also Betriebssystem, Programme, Einstellungen und Daten. Nach einem Ausfall spielst du das Image zurück, und der PC ist wieder auf dem Stand der Sicherung. Dafür braucht es viel Platz.
Eine Vollsicherung ist nicht automatisch ein Image. Auch einen einzelnen Ordner kann man voll sichern, dann fehlen Betriebssystem und Programme.
**Wählen:**
- Ein PC soll nach einem Defekt schnell wieder laufen, mit allen Programmen → Image
- Viele gleiche PCs sind einzurichten → ein fertiges Image auf alle übertragen
- Dokumente, die sich jeden Tag ändern → Dateien
Oft nimmt man beides: ab und zu ein Image, jeden Tag die Dateien.
Gefragt war das in den elf Prüfungen noch nicht. Der Katalog nennt nur allgemein „Backup-Verfahren“.
Typischer Fehler: glauben, mit den Dateien seien auch die Programme gesichert.

## Lehrnotiz: Datensicherung und Verfügbarkeit

**Hinweis aus dem Lernplan:** RAID gehört seit 2025 nur noch zu Teil 2 der Abschlussprüfung. Für die AP1 genügt der Begriff Redundanz.

**Aufteilung:**
- Sicherungsarten: K1, mit einem selbst gestellten Wochenplan üben, dann kurz K7
- Gute und schlechte Sicherungen: K2, K3, K4 – K4 zuletzt, dort kommt alles zusammen
- Danach ist eine Pause möglich
- Verfügbarkeit: K5, K6, beides kurz

**Schon geprüft:** In 3 von 11 Prüfungen, zusammen 12 Punkte: 2021H (K4 mit 4 Punkten), 2024F (K2 mit 3 Punkten) und 2022H (3 Punkte für Vorteile eines SAN, siehe K6, und 2 Punkte für das Zusammenzählen von Festplatten). Dazu 2026H mit 2 Punkten für K5 in einer Englischaufgabe. Noch nie gefragt: die Sicherungsarten (K1), Image oder Dateien (K7) und was ein NAS ist (K6). Der Katalog nennt aber Backup-Verfahren und NAS. K3 ist eine Vermutung.

**Kerngedanken:**
- Eine Sicherung hilft gegen Verlust, weil sie einen älteren Stand hat und getrennt liegt. Redundanz hilft gegen Stillstand, weil sofort etwas anderes übernimmt. Man braucht beides.
- Bei jeder Sicherung lautet die Frage: Was ist nach einem Ausfall weg, und was liegt noch wo?
- Was nach der letzten Sicherung entstanden ist, steckt in keiner Sicherung. Daraus folgt, wie oft man sichern muss.
- Differenziell bezieht sich auf die Vollsicherung, inkrementell auf die letzte Sicherung. Kommen jeden Tag neue Daten dazu, wächst die differenzielle Sicherung von Tag zu Tag. Wird nur dieselbe Datei überschrieben, bleibt sie gleich groß.
- Zum Zurückholen einer gelöschten Datei nimmt man die jüngste Sicherung von **vor** dem Fehler, nicht die allerletzte.
- RAID ist nur noch Stoff für Teil 2, darum hier nicht erklären. Der Begriff Redundanz genügt.
- Härten, Updates und Zugriffsrechte sind andere Themen, auch wenn sie als Maßnahme genannt werden könnten.

**So fragt die IHK:**
- 2021H, zweimal 2 Punkte: Eine Software sichert jeden Freitag beim Herunterfahren auf eine eigene Partition derselben Festplatte. Erst zwei Risiken beschreiben (vier Zeilen), dann einen konkreten Verbesserungsvorschlag machen (drei Zeilen). Als Risiko zählen die fehlende zeitliche und räumliche Trennung und der zu lange wöchentliche Abstand. Als Verbesserung nennt die Lösung eine externe Sicherung, die geänderten Daten mindestens täglich, das Medium abmelden und an einem anderen Ort sicher verwahren.
- 2024F, 3 Punkte, „nennen“, drei Zeilen: Laptop im Außendienst ohne verlässliches Internet, laut Richtlinie tägliche Vollsicherungen auf mehrere nummerierte externe Festplatten. Drei Punkte sind zu nennen, Datensicherheit ist zu berücksichtigen. In der Lösung stehen Verschlüsselung, feste Reihenfolge, danach wieder die erste Platte und das Generationenprinzip. Anderes war zulässig.
- 2026H, 2 Punkte, „nennen“: Zwei englische Sätze über Data Resilience nennen zwei Mittel gegen Ausfallzeiten, verlangt sind sie auf Deutsch. Eine amtliche Lösung gibt es nicht.
- 2022H, 3 Punkte, „nennen“: NAS-Systeme sollen durch ein SAN ersetzt werden, drei Vorteile sind verlangt. Die Lösung nennt unter anderem Geschwindigkeit, gleichzeitige Zugriffe, Erweiterung ohne Unterbrechung und zentrale Verwaltung. SAN steht heute nur noch im Katalog für Teil 2.
- 2022H, 2 Punkte: Die Kapazität mehrerer Festplatten war einfach zu addieren, die Aufgabe erklärte selbst, dass sie zu einem Laufwerk zusammengefasst werden (JBOD). Die Aufgabe mischt dabei TB und TiB. Besonderes Wissen braucht man dafür nicht.

**Fallen:**
- Bei inkrementell nur die letzte Sicherung nehmen oder bei differenziell alle.
- Vergessen, dass die Arbeit seit der letzten Sicherung in keinem Fall zurückkommt.
- Eine andere Partition oder ein anderes Laufwerk im selben Rechner als getrennt ansehen.
- Eine Platte, die ständig angeschlossen ist, für eine getrennte Sicherung halten.
- Bei „beschreiben“ nur Stichworte wie „zu selten“ hinschreiben, ohne die Folge zu nennen.
- Bei der 3-2-1-Regel das Original nicht mitzählen.
- Redundanz oder einen laufend abgeglichenen Ordner als Datensicherung ansehen.
- Bei der Englischaufgabe die Gefahren aus dem Text nennen (Angriffe, Hardwareausfall, Naturkatastrophe) statt der Lösungen.

**Antwort bewerten:**
- Beim Verbesserungsvorschlag müssen mindestens Zeitpunkt und Ort oder Medium genannt sein. „In die Cloud sichern“ allein ist zu wenig, „täglich automatisch in die Cloud eines Anbieters in der EU“ zählt.
- Bei den Regeln für Platten auch andere sinnvolle Punkte gelten lassen, etwa beschriften, nach dem Sichern prüfen, vor Stößen schützen.
- Wenn ich die 3-2-1-Regel nenne, soll ich sagen, was sie im gegebenen Fall bedeutet. Der Name allein reicht nicht.
