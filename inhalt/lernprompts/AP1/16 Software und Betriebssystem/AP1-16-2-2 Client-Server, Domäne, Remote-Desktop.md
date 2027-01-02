Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Software und Betriebssystem › Betriebssystem und Server › Client-Server, Domäne, Remote-Desktop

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

## Stoff: Client-Server, Domäne, Remote-Desktop

Ziel: Das Client-Server-Prinzip an einem Beispiel erklären, Server nach ihrem Dienst zuordnen, Zweck und Vorteile einer Domäne beschreiben und einen Zugriff per Remote-Desktop einrichten und absichern.

Das muss ich können:

### K1 – Client-Server-Prinzip (Stufe 2 Verstehen)
Du kannst das Client-Server-Prinzip an einem Beispiel erklären und begründen, dass Client und Server Rollen sind.

Erklärung:
Das Prinzip hat zwei Seiten:
- Der **Client** fragt einen Dienst an.
- Der **Server** bietet den Dienst an und antwortet. Er bedient meist viele Clients.
Beispiel: Dein Browser ist der Client. Er fragt nach einer Webseite. Der Webserver schickt sie zurück.
**Was bringt das?** Dateien, Konten und Programme liegen an **einer** Stelle. Alle arbeiten mit demselben Stand, und man pflegt und sichert sie nur einmal. Dafür hängen alle vom Server ab: Fällt er aus, fehlt der Dienst allen.
**Client und Server sind Rollen, keine Gerätearten.** Gibt eine Kollegin den Drucker an ihrem PC für alle frei, ist ihr PC dafür ein Server. Holt sie ihre E-Mails ab, ist derselbe PC ein Client.
Als Dauerlösung ist ein normaler PC trotzdem schlecht: Schaltet sie ihn aus, kann keiner mehr drucken. Deshalb nimmt man für wichtige Dienste eigene Geräte, die rund um die Uhr laufen.
Ohne Server geht es auch: Im **Peer-to-Peer-Netz** sind alle Rechner gleichberechtigt und geben sich gegenseitig Dateien oder Drucker frei. Das passt nur für wenige Geräte.
Typischer Fehler: „Ein Server ist ein großer Rechner im Schrank.“ Entscheidend ist, dass er einen **Dienst anbietet**.

### K2 – Server nach ihrem Dienst zuordnen (Stufe 2 Verstehen)
Du kannst zu einem Dienst oder einer Störung den passenden Server nennen.

Erklärung:
Ein Server heißt nach dem **Dienst**, den er anbietet:
- **Dateiserver** (Fileserver): gemeinsame Ordner mit Rechten
- **Druckserver** (Printserver): nimmt Druckaufträge an und verteilt sie auf die Drucker
- **Webserver:** liefert Webseiten aus, z. B. das Intranet
- **Mailserver:** nimmt E-Mails an und verwaltet die Postfächer
- **Anwendungsserver:** darauf läuft ein Programm für alle, z. B. die Warenwirtschaft
- **DHCP-Server:** gibt Geräten automatisch ihre IP-Adresse
- **DNS-Server:** findet zu einem Namen wie `intranet.firma.example` die IP-Adresse
Auf einem Gerät können mehrere dieser Dienste laufen.
**Bei einer Störung** überlegst du, **was genau** nicht geht. Beispiel: Webseiten öffnen sich über die IP-Adresse, über den Namen aber nicht. Dann klappt die Namensauflösung nicht, und dafür ist der DNS-Server zuständig. Betrifft es nur einen PC, ist dort vielleicht ein falscher DNS-Server eingetragen.
Typischer Fehler: DHCP und DNS verwechseln. DHCP **vergibt** die eigene Adresse, DNS **findet** die Adresse zu einem Namen.

### K3 – Domäne: zentral anmelden und verwalten (Stufe 2 Verstehen)
Du kannst erklären, was es heißt, einen Rechner in eine Domäne einzubinden, und Vorteile einer Domäne nennen.

Erklärung:
Eine **Domäne** ist ein Netz, in dem Benutzer und Rechner **zentral verwaltet** werden. Das übernimmt ein Server, der **Domänencontroller**.
**Einbinden** heißt: Der Rechner wird Mitglied der Domäne.
- **Für den Rechner:** Anmeldung, Rechte und Einstellungen regelt jetzt der Domänencontroller.
- **Für den Benutzer:** Er hat **ein** Konto für die ganze Domäne und kann sich damit an verschiedenen Rechnern anmelden.
**Vorteile:**
- Konten legt man **einmal** an und sperrt sie an einer Stelle, z. B. wenn jemand kündigt.
- **Regeln gelten überall gleich**, z. B. für Passwörter. Das geht mit **Gruppenrichtlinien**.
- **Rechte** für Ordner und Drucker vergibt man zentral, oft für ganze Gruppen.
Ohne Domäne hat jeder PC eigene, **lokale** Konten. Bei 50 PCs heißt das: 50-mal dieselbe Arbeit.
Auch das ist Client-Server: Der PC fragt, der Domänencontroller prüft die Anmeldung und antwortet.
Typischer Fehler: an eine Internetadresse denken. Die heißt auch „Domain“, ist hier aber nicht gemeint.

### K4 – Remote-Desktop: Zweck und Absicherung (Stufe 3 Anwenden)
Du kannst erklären, wozu Remote-Desktop dient, und beschreiben, wie man den Zugriff einrichtet und absichert.

Erklärung:
Mit **Remote-Desktop** bedienst du einen **entfernten Rechner** über das Netz. Du siehst seinen Bildschirm und steuerst ihn mit deiner Tastatur und Maus. Die Programme laufen auf dem entfernten Rechner. So arbeitest du von zu Hause am Büro-PC oder wartest einen Rechner, ohne hinzufahren.
**Einrichten unter Windows:**
1. Auf dem Zielrechner Remote-Desktop einschalten. Er braucht Windows Pro, Enterprise oder Education. Windows Home reicht nur für den Rechner, von dem aus du zugreifst.
2. Den Benutzer dafür **berechtigen**.
3. Name oder IP-Adresse des Zielrechners notieren. Er muss eingeschaltet bleiben und darf nicht in den Energiesparmodus gehen.
**Absichern:**
- Den Zugang **nie direkt aus dem Internet** erreichbar machen. Remote-Desktop nutzt das Protokoll RDP und den Port 3389. Dieser Port wird im Internet ständig automatisch angegriffen.
- Von außen zuerst per **VPN** (verschlüsselter Tunnel ins Firmennetz) verbinden, dann Remote-Desktop. Auch möglich: ein Remote-Desktop-Gateway, ein abgesicherter Zugangspunkt nur für solche Verbindungen.
- Sicheres Passwort, am besten mit zweitem Faktor, und nur für Benutzer, die es brauchen.
Ein **virtueller Desktop** ist etwas anderes: Dort läuft der Arbeitsplatz auf einem Server, es gibt keinen eigenen PC im Büro dafür.
Typischer Fehler: nur einen anderen Port wählen und das für sicher halten. Der Zugang bleibt offen im Internet.

## Lehrnotiz: Client-Server, Domäne, Remote-Desktop

**Aufteilung:**
- Prinzip und Dienste: K1, K2
- Domäne als Anwendung des Prinzips: K3
- Fernzugriff: K4

**Schon geprüft:** In den elf Prüfungen gab es keine eigene Aufgabe dazu. Der Katalog nennt Client-Server-Systeme, die Einbindung in eine Domäne und die Einrichtung von Remote-Desktop. DHCP und DNS kamen dagegen mehrmals vor, sie gehören zu den Themen über Netzwerke. Gruppenrichtlinien (2023F) stehen beim Betriebssystem. In 2021H waren Vor- und Nachteile der Fernwartung gegenüber einem Besuch vor Ort zu nennen, das gehört zum Kundenservice.

**Kerngedanken:**
- Die Domäne ist selbst Client und Server: Der PC fragt bei der Anmeldung, der Domänencontroller prüft. Das Konto liegt auf dem Server. Deshalb funktioniert es an verschiedenen PCs.
- Zum Einbinden in eine Domäne gehören zwei Sätze, einer für den Rechner und einer für den Benutzer. Der zum Rechner ist der wichtigere, mit ihm allein zählt die Antwort als richtig.
- Ein Server ist nach dem Dienst benannt. Dateiserver und NAS überschneiden sich: Das NAS ist ein fertiges Speichergerät mit eingebautem Dateidienst, das Thema Datensicherung erklärt es.
- Beim Remote-Desktop gibt es zwei Richtungen. Die Einschränkung bei Windows Home betrifft nur den Zielrechner.
- VPN und Remote-Desktop ergänzen sich: VPN schützt den Weg ins Firmennetz, Remote-Desktop bedient danach den Rechner. Wie ein VPN funktioniert, steht im Thema „Mobil und zu Hause sicher arbeiten, VPN“.
- Remote-Desktop über die Windows-Funktion meldet einen Benutzer am entfernten PC an, der Bildschirm dort ist so lange gesperrt. Soll der Nutzer am PC zusehen, nimmt man ein Programm für Fernunterstützung. Nur auf Nachfrage erklären.

**So fragt die IHK:**
- Es gibt keine echte Aufgabe, die folgenden Formen sind aus dem Katalog abgeleitet. Er verlangt, typische IT-Systeme und ihre Einsatzbereiche zuzuordnen, und nennt Remote-Desktop bei der Einrichtung von Systemen.
- Zu erwarten sind kleine Teile mit 2 bis 4 Punkten: ein Prinzip an einem Beispiel erklären, Server und Dienst zuordnen, zwei oder drei Vorteile einer Domäne nennen, einen Vorschlag zum Fernzugriff beurteilen.
- Als Fall passt ein Betrieb, der wächst oder ein Homeoffice einführt, mit einer kurzen Liste von Geräten oder Störungen.

**Fallen:**
- Server als Geräteart erklären statt als Rolle.
- Beim Prinzip nur den Server beschreiben und die Anfrage des Clients weglassen.
- Die Domäne mit einer Internetadresse verwechseln.
- Bei Vorteilen einer Domäne „mehr Sicherheit“ ohne Begründung schreiben. Besser: „Ein Konto lässt sich an einer Stelle sperren.“
- Verlangen, dass der Rechner zu Hause Windows Pro braucht.
- Bei Remote-Desktop als Absicherung nur „gutes Passwort“ nennen und den offenen Port übersehen.
