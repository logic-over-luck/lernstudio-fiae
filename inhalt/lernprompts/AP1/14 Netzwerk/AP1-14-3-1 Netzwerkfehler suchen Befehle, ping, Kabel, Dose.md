Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Netzwerk › Fehler finden › Netzwerkfehler suchen: Befehle, ping, Kabel, Dose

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

## Stoff: Netzwerkfehler suchen: Befehle, ping, Kabel, Dose

Ziel: Einen Netzwerkfehler von unten nach oben eingrenzen, dafür den passenden Befehl wählen, Ausgaben, LED und Stecker deuten und zu jedem Fehler eine Prüfung und eine Behebung angeben.

Das muss ich können:

### K1 – Den passenden Netzwerkbefehl wählen (Stufe 3 Anwenden)
Du kannst zu einem Prüfzweck den passenden Befehl mit Ziel angeben, unter Windows und unter Linux.

Erklärung:
Frag dich: **Was will ich wissen?**
- **Eigene Adresse, Maske, Gateway:** Windows `ipconfig`, mit DNS-Server `ipconfig /all`. Linux `ip addr` (älter `ifconfig`), das Gateway zeigt `ip route`.
- **Ist ein Ziel erreichbar?** `ping <Ziel>`
- **Welche Router liegen auf dem Weg, wo bricht er ab?** Windows `tracert <Ziel>`, Linux `traceroute <Ziel>`. Je Zeile steht eine Station mit drei Antwortzeiten, ein Sternchen heißt: keine Antwort. Kommen bis zum Ende nur noch Sternchen, such hinter der letzten Station, die geantwortet hat.
- **Welche IP-Adresse gehört zu einem Namen?** `nslookup <Name>`. Oben steht der gefragte DNS-Server, darunter die gefundene Adresse.
Beispiel: Ist das Gateway erreichbar? `ping 192.168.7.1`. Auch `tracert 192.168.7.1` zählt, so die Lösung zu 2024F.
**Loopback** heißt die Adresse, mit der ein Gerät sich selbst anspricht: `ping 127.0.0.1`, bei IPv6 `ping ::1`. Eine Antwort zeigt, dass IP auf dem Gerät arbeitet. Das Kabel ist damit nicht geprüft.
In 2022H waren die Befehle für Loopback und Gateway in einem IPv6-Netz gefragt. Das Gateway schreibst du ohne `/64`, z. B. `ping 2001:db8:7::1`.
Die Linux-Befehle `ip addr`, `ip route`, `ip link` und `ip neigh` gehören zum Paket **iproute2**. Der Katalog nennt diesen Namen.
Typischer Fehler: nur „ping“ schreiben oder die eigene Adresse nehmen. Zum Befehl gehört das Ziel.

### K2 – Vom Kabel zur Anwendung prüfen (Stufe 3 Anwenden)
Du kannst eine Fehlersuche von unten nach oben planen und aus den Testergebnissen auf die Fehlerstelle schließen.

Erklärung:
Fang beim Kabel an und arbeite dich nach oben (**Bottom-up**). Jeder Test, der klappt, schließt eine Fehlerquelle aus:
1. **Kabel und LED:** Steckt alles, leuchtet es?
2. **Eigene Adresse:** `ipconfig`. Passen Adresse und Gateway zum Netzplan?
3. **Gateway:** `ping` auf die eingetragene Adresse
4. **IP-Adresse im Internet:** z. B. `ping 8.8.8.8`
5. **Namensauflösung:** `nslookup www.example.com`
6. **Anwendung:** Webseite im Browser aufrufen
Der Fehler liegt **zwischen dem letzten Test, der klappt, und dem ersten, der scheitert**:
- 2 klappt, 3 nicht: zwischen PC und Gateway, z. B. Router aus oder Kabel zwischen Switch und Router defekt
- 3 klappt, 4 nicht: hinter dem Gateway, z. B. Internetanschluss
- 4 klappt, 5 nicht: Namensauflösung (DNS)
Hilft eine Reparatur, dann war das der Fehler. In 2022F fehlte zuerst die IPv4-Adresse. Nach dem Erneuern war sie da, und das Gateway antwortete. Die Lösung: fehlende Zuteilung einer IP.
Schnelltest: Antwortet `ping www.example.com`, sind 1 bis 5 in Ordnung.
Von oben nach unten (Top-down) geht auch, wenn du keine Stufe überspringst.
Typischer Fehler: ohne Reihenfolge probieren. Dann weißt du nicht, was schon ausgeschlossen ist.

### K3 – Schaden am Stecker und seine Folge (Stufe 2 Verstehen · in der Prüfung vorgegeben: Foto des Steckers)
Du kannst einen sichtbaren Schaden an Stecker oder Kabel beschreiben und erklären, warum dadurch die Verbindung abbricht.

Erklärung:
Signale kommen nur durch, wenn die Kontakte im Stecker fest anliegen. Antworte deshalb als Kette: **Schaden, was passiert dadurch, Folge fürs Netz**.
Beispiel **Rastnase**. So heißt der kleine Kunststoffhebel am RJ45-Stecker, der in der Buchse einrastet:
1. Die Rastnase ist abgebrochen. Der Stecker **rastet nicht mehr ein**.
2. Durch sein Gewicht oder eine Erschütterung **rutscht er heraus**. Es gibt einen Wackelkontakt, oder der Kontakt reißt ganz ab.
3. Ohne Kontakt werden **keine Bits übertragen** (Schicht 1). Das System meldet: nicht mit dem Internet verbunden.
So baut auch die nicht amtliche Lösung zu 2026H ihre Antwort auf.
Andere sichtbare Schäden:
- **Kabel geknickt oder gequetscht:** Im Kabel können Adern brechen.
- **Kontakte verbogen:** Sie berühren die Gegenseite nicht sicher.
- **Mantel aufgerissen:** Die Adern liegen frei und werden leicht beschädigt.
Behebung: Kabel tauschen.
Typischer Fehler: nur „Der Stecker ist kaputt“ schreiben. Gefragt ist der Zusammenhang mit der unterbrochenen Verbindung.

### K4 – LED und WLAN-Status deuten (Stufe 2 Verstehen · in der Prüfung vorgegeben: Foto der Buchse oder Statusfenster)
Du kannst die LED an der Netzwerkbuchse deuten und im WLAN-Status Werte der Schicht 1 nennen und deuten.

Erklärung:
Beides sagt dir, ob überhaupt eine Verbindung steht.
**LED an der Netzwerkbuchse** eines eingeschalteten PCs:
- **leuchtet durchgehend:** Die physikalische Verbindung zur Gegenstelle steht, z. B. zum Switch.
- **blinkt unregelmäßig:** Es werden Daten übertragen.
- **aus:** keine Verbindung. Kabel, Dose und Gegenstelle prüfen.
Das hängt vom Hersteller ab. Manche LED zeigt auch die Geschwindigkeit an, das zählte in 2024F ebenfalls.
**Statusfenster des WLANs:**
- **Schicht 1:** Medienstatus („Aktiviert“), Signalqualität, Übertragungsrate, Aktivität (gesendete und empfangene Bytes)
- **nicht Schicht 1:** „Kein Netzwerkzugriff“ bei IPv4 und die SSID, der Name des WLANs
Sind die Werte gut und es geht trotzdem nichts, schreibst du: **Schicht 1 ist fehlerfrei, der Fehler liegt in einer höheren Schicht.** So die Lösung zu 2022F. Dort gab es 1 Punkt je Wert und 2 für die Deutung. Verlangt war ein Wert, bei 4 Punkten nennst du besser zwei.
Typischer Fehler: „LED leuchtet, also geht das Internet.“ Die IP-Adresse kann trotzdem falsch sein.

### K5 – Die richtige Netzwerkdose finden (Stufe 3 Anwenden · in der Prüfung vorgegeben: Beschriftung der Dosen und Bild vom Patchfeld oder Adresse des Routers)
Du kannst eine Netzwerkdose nach Beschriftung und Patchfeld wählen und begründen und bei unbeschrifteten Dosen mit ping die richtige finden.

Erklärung:
Eine Dose geht nur, wenn der ganze Weg stimmt: Dose, festes Kabel in der Wand, Port am **Patchfeld**, **Patchkabel**, Switch. Fehlt am Patchfeld das Patchkabel, ist die Dose **nicht gepatcht**.
**Mit Beschriftung:** Such die Nummer der Dose am Patchfeld. Beispiel: An der Dose steht „Lager 7/8“, am Patchfeld steckt nur in 8 ein Kabel zum Switch. Du nimmst 8, denn 7 ist nicht mit dem Switch verbunden. Oder du lässt im Schrank ein Patchkabel auf 7 umstecken.
**Ohne Beschriftung, zwei Netze:** Der PC hat schon eine feste Adresse im gesuchten Netz.
1. PC mit dem Patchkabel an die linke Buchse anschließen
2. Gateway des gesuchten Netzes anpingen, z. B. `ping 192.168.7.1`
3. Antwort: linke Buchse beschriften
4. Keine Antwort: in die rechte Buchse umstecken, wieder `ping`
5. Antwort: rechte Buchse beschriften
So lief es in 2024H, für 5 Punkte.
Bekommt der PC seine Adresse automatisch, verrät `ipconfig` nach dem Einstecken das Netz.
**Strukturierte Verkabelung** hat drei Bereiche: Primär (zwischen Gebäuden, Glasfaser), Sekundär (zwischen den Etagen), Tertiär (vom Etagenverteiler zur Dose, Kupfer, höchstens 90 m fest verlegt plus Patchkabel).
Typischer Fehler: nur den Fall beschreiben, dass es beim ersten Mal klappt.

### K6 – ping-Ausgabe deuten (Stufe 4 Beurteilen · in der Prüfung vorgegeben: Ausgabe von ping)
Du kannst in einer ping-Ausgabe einen kritischen Wert nennen und die Folge beschreiben.

Erklärung:
`ping` misst, wie lange Anfrage und Antwort (Echo-Reply) zusammen unterwegs sind. Kritisch sind:
- **Verlust:** „Verloren“ ist größer als 0.
- **Zeit:** Im eigenen Netz sind wenige Millisekunden normal, mehrere Hundert nicht.
- **Schwankung:** Minimum und Maximum liegen weit auseinander.
In 2026F antworteten zwei Kameras im Mittel nach 6 und 22 ms, die dritte nach 466 ms, höchstens 863 ms. Der Wert brachte 1 Punkt, die **Folge** 2: Die Verbindung ist instabil. Das Bild **ruckelt oder friert ein**, oder die Verbindung **bricht ab** (Timeout).
Kommen alle Antworten schnell, ist der Weg bis zum Ziel in Ordnung.
Kommt keine:
- „Zeitüberschreitung der Anforderung“: keine Antwort in der Wartezeit. Das Ziel kann trotzdem laufen, denn manche Firewall blockiert ping.
- „Zielhost nicht erreichbar“: kein Weg zum Ziel. Das meldet oft der eigene PC, achte auf die Adresse hinter „Antwort von“. Deshalb stehen darunter 0 % Verlust.
Umgekehrt beweist eine Antwort nicht, dass die Webseite auf dem Server läuft.
**TTL** in der ping-Ausgabe ist ein Zähler im Paket. Jeder Router zieht 1 ab, bei 0 wird das Paket verworfen. So kreist kein Paket endlos. Übliche Startwerte sind 64 (Linux) und 128 (Windows).
Typischer Fehler: nur den Wert nennen. Schreib auch, was der Benutzer davon merkt.

### K7 – Zu jedem Fehler Prüfung und Behebung (Stufe 3 Anwenden · in der Prüfung vorgegeben: Tabelle mit den möglichen Fehlern)
Du kannst zu typischen Netzwerkfehlern eine Überprüfung und eine Behebung angeben: Kabel, IP-Adresse, Gateway, Dose, Namensauflösung.

Erklärung:
Zu jedem Fehler gehören zwei Antworten: **Woran sehe ich ihn?** und **Was tue ich dagegen?**
- **Patchkabel defekt:** LED an der Buchse ansehen, sie bleibt dunkel → Kabel tauschen
- **IP-Adresse passt nicht zum Netz:** `ipconfig`, Adresse und Maske ansehen → richtige Adresse zuweisen
- **Gateway falsch:** `ipconfig`, Adresse mit dem Netzplan vergleichen → richtiges Gateway eintragen. Anzeichen: Im eigenen Netz geht alles, nach draußen nichts.
- **Dose nicht gepatcht:** funktionierenden Rechner an die Dose anschließen → patchen lassen oder andere Dose nehmen
- **Namensauflösung gestört:** `nslookup` oder `ping` auf einen Namen → DNS-Server prüfen und richtig eintragen, sonst ein Ticket schreiben
So steht es sinngemäß in der Lösung zu 2026F, acht Felder für 8 Punkte. Anderes zählt auch, z. B. ein Kabeltester oder ein Blick aufs Patchfeld.
Beginnt die Adresse mit 169.254, kam keine vom DHCP-Server. Dann Verbindung und DHCP-Server prüfen.
Typischer Fehler: zweimal dasselbe schreiben, z. B. „Kabel tauschen“ in beide Spalten. Unter Prüfung steht, woran du den Fehler erkennst.

## Lehrnotiz: Netzwerkfehler suchen: Befehle, ping, Kabel, Dose

**Hinweis aus dem Lernplan:** DHCP, Adressen aus 169.254.x.x und der Befehl arp gehören zum Thema über MAC, ARP und DHCP. Dateibefehle wie dir und cp gehören zum Betriebssystem. Bei den Listen offener Verbindungen deutet das Lehrbuch den Zustand TIME_WAIT als Verbindung im Aufbau. Richtig ist: Sie wurde gerade beendet. Für die AP1 brauchst du das nicht.

**Aufteilung:**
- Werkzeug und Plan: K1, K2 – Befehle immer mit Ziel aufschreiben lassen, dann die Reihenfolge an einem Fall durchspielen
- Hinsehen: K3, K4, K5 – Stecker, LED und Statusfenster, Dose. Danach ist eine Pause möglich.
- Ausgaben deuten: K6 – mit zwei oder drei ping-Ausgaben, gut und schlecht gemischt
- Alles zusammen: K7 – die Tabelle mit Prüfung und Behebung ohne Vorlage ausfüllen lassen, sie brachte am meisten Punkte

**Schon geprüft:** In 7 von 11 Prüfungen, zusammen 36 Punkte: 2022F (K4 mit 4 Punkten, dazu 2 Punkte für K2 und K6 zusammen), 2022H (K1 mit 2 Punkten), 2024F (K4 mit 4, K1 mit 2 Punkten), 2024H (K5 mit 5 Punkten), 2025H (K5 mit 3 Punkten), 2026F (K7 mit 8, K6 mit 3 Punkten), 2026H (K3 mit 3 Punkten). `ipconfig` und `nslookup` zählen in der Tabelle von 2026F als Überprüfung. Eine Ausgabe von `tracert` oder `nslookup` kam noch nie vor. Von den Linux-Befehlen kam `ip addr` vor (2022H, Ausgabe zu IPv6), und `ifconfig` stand 2024H in der Lösung zur MAC-Adresse. `traceroute` war noch nie verlangt. Der Katalog nennt aber `ipconfig`, `ifconfig`/`ip`, `traceroute` und `nslookup` ausdrücklich.

**Kerngedanken:**
- Fehlersuche ist Ausschließen. Der Fehler liegt zwischen dem letzten Test, der klappt, und dem ersten, der scheitert. Eine Fehlerstelle ist deshalb eine genaue Stelle mit Begründung aus dem Test. „Netzwerkproblem“ ist keine.
- Prüfen und Beheben sind zwei verschiedene Dinge. Prüfen heißt: etwas ansehen oder einen Befehl eingeben und wissen, welches Ergebnis den Fehler zeigt.
- Verlust heißt nicht „nicht erreichbar“: Es kommen Antworten, nur nicht alle. Der Mittelwert allein kann täuschen, deshalb auch Minimum und Maximum ansehen.
- ping misst die Verzögerung, nicht die Datenrate. Eine Leitung kann trotz langer Antwortzeit viele Daten pro Sekunde übertragen.
- Bei „Zielhost nicht erreichbar“ meldet sich oft der eigene Rechner oder ein Router. Windows zählt diese Meldung als empfangen, deshalb stehen darunter 0 % Verlust.
- Eine blinkende LED zeigt mehr als Schicht 1: Es werden Frames übertragen. In einer Tabelle nach OSI-Schichten stand sie in 2026H deshalb in der Zeile der Sicherungsschicht. Das ist kein Widerspruch zu K4.
- Der Weg vom PC zum Switch hat drei Kabel: Patchkabel am PC, festes Kabel in der Wand, Patchkabel im Schrank. Ist eine Dose nicht gepatcht, hilft nur das Umstecken im Schrank oder eine andere Dose.
- Schichten und Protokolle, IP-Rechnen, IPv6-Schreibweise, MAC, ARP, DHCP, Kabelarten und Geräte sind eigene Themen. Hier nur so viel, wie die Fehlersuche braucht.

**So fragt die IHK:**
- 2026F, 8 Punkte, „angeben“: Eine Webseite lässt sich nicht aufrufen. Tabelle mit möglichem Fehler, Überprüfung und Behebung, die Zeile zum falschen Gateway ist als Beispiel ausgefüllt. Vier Fehler sind vorgegeben: Patchkabel am Laptop defekt, Adresse nicht im richtigen Bereich, Dose nicht gepatcht, Namensauflösung gestört. Lösung: Diode an der Buchse und Kabel austauschen; `ipconfig` und richtige Adresse zuweisen lassen; Prüfgerät oder funktionierenden Rechner anschließen und patchen lassen oder Dose wechseln; `ping` auf einen Namen oder `nslookup` und DNS-Server überprüfen, Ticket aufsetzen. Andere Antworten sind möglich.
- 2026F, 3 Punkte, „nennen“ und „beschreiben“, fünf Zeilen: ping auf drei Kameras im selben Netz, alle ohne Verlust. Zwei antworten in wenigen bis 26 ms, eine schwankt zwischen 39 und 863 ms. Einen kritischen Wert nennen (1 Punkt, 466 oder z. B. 863 ms) und ein mögliches Problem beschreiben (2 Punkte: Ruckeln, Einfrieren, Verbindungsabbrüche).
- 2022F, 4 Punkte, „benennen“ und „interpretieren“, sechs Zeilen: Statusfenster eines WLANs mit gutem Signal, Übertragungsrate und gesendeten Bytes, aber „Kein Netzwerkzugriff“. Einen Wert der Schicht 1 benennen und deuten. Lösung: Schicht 1 fehlerfrei, Fehler in einer höheren Schicht. Später in derselben Aufgabe 2 Punkte: Vorher zeigte die Netzwerkkonfiguration keine IPv4-Adresse, nach dem Erneuern gibt es eine, und der ping auf das Gateway klappt. Den ermittelten Fehler benennen: fehlende Zuteilung einer IP.
- 2024F, 4 Punkte, „interpretieren“: unscharfes Foto einer Netzwerkbuchse mit LED, zwei Fälle, durchgehend und unregelmäßig blinkend. Lösung: Verbindung zwischen Netzwerkkarte und Switch steht; Datenaustausch findet statt. Je nach Hersteller zählt anderes auch.
- 2024F, 2 Punkte, „angeben“: Aus einer Ausgabe von `arp` die Adresse des anderen Geräts nehmen und einen Befehl zur Prüfung der Erreichbarkeit hinschreiben. `ping` oder `tracert`, jeweils mit der Adresse.
- 2022H, 2 Punkte, „angeben“, eine Zeile: Loopback und Standardgateway in einem IPv6-Netz prüfen. Die Adresse des Gateways steht im Material. Lösung: `ping ::1` und `ping` auf die Adresse des Gateways.
- 2024H, 5 Punkte, „beschreiben“, acht Zeilen in Stichpunkten: unbeschriftete Doppeldose, eine Seite Firmennetz, andere Seite das getrennte Netz des Präsentationsrechners. Vorhanden sind Patchkabel, Rechner und Kommandozeile, die Adresse des Routers steht im Material. Lösung in fünf Schritten: links einstecken, ping, bei Erfolg beschriften, sonst umstecken und noch einmal ping, dann beschriften.
- 2025H, 3 Punkte, „auswählen“ und „begründen“, vier Zeilen: Foto zweier beschrifteter Doppeldosen und Foto des Patchfelds, an dem vier Ports leer sind. Lösung: Die Anschlüsse der einen Dose sind nicht gepatcht, also bleibt nur die andere. Oder im Schrank umstecken.
- 2026H, 3 Punkte, „beschreiben“, sechs Zeilen: Der Browser meldet, dass der PC nicht mit dem Internet verbunden ist. Foto eines Patchkabels ohne Rastnase. Den möglichen Zusammenhang beschreiben. Nicht amtliche Lösung: Rastnase abgebrochen, rastet nicht ein, rutscht heraus, Wackelkontakt, keine Bitübertragung.
- 2026H, Tabelle zur Fehlersuche nach OSI-Schichten: Dort war auch das erwartete Ergebnis von `nslookup` gefragt (Name wird in eine IP-Adresse aufgelöst). Die Aufgabe gehört zum Thema Schichten.

**Fallen:**
- Den Befehl ohne Ziel schreiben, die eigene Adresse statt der des anderen Geräts nehmen oder bei IPv6 das `/64` mitschreiben.
- `tracert` unter Linux oder `ipconfig` unter Linux nennen, wenn nach dem System gefragt ist.
- Beim ping nur den Wert abschreiben und die Folge weglassen, oder als Folge „langsamer Download“ nennen.
- „Kein Netzwerkzugriff“ oder die SSID für einen Wert der Schicht 1 halten.
- Beim ermittelten Fehler das Ergebnis des letzten Tests abschreiben („ping klappt“). Gefragt ist, was vorher nicht stimmte.
- Bei der unbeschrifteten Dose den zweiten Fall vergessen: keine Antwort, umstecken, noch einmal testen.
- Bei der Dose nur wählen und nicht begründen. Der Grund ist die fehlende oder vorhandene Verbindung zum Switch.
- Aus „keine Antwort auf ping“ sicher schließen, dass der Rechner aus ist.
- Einen DNS-Fehler beheben wollen, indem man das Kabel tauscht, obwohl der ping auf eine IP-Adresse im Internet klappt.

**Antwort bewerten:**
- Befehle: Die Adresse muss dabeistehen und stimmen. `ping`, `tracert` und andere geeignete Befehle gelten gleich, wenn sie den Zweck erfüllen.
- Tabelle mit Prüfung und Behebung: Jedes Feld einzeln werten. Eine Prüfung zählt, wenn klar ist, was angesehen oder eingegeben wird. „Prüfen, ob es geht“ zählt nicht.
- Kritischer Wert: Jeder auffällige Wert derselben Ausgabe zählt. Bei der Folge muss stehen, was der Benutzer merkt oder was technisch passiert.
- Schaden am Stecker: Schaden, Herausrutschen und fehlender Kontakt einzeln prüfen. Das Wort „Rastnase“ ist nicht nötig, „Haltehebel“ oder „Clip“ reicht.
- LED: „Kabel steckt richtig“ beim Dauerlicht nur gelten lassen, wenn auch die Verbindung zur Gegenstelle gemeint ist.
