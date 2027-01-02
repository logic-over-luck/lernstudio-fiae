Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Netzwerk › Schichten, Geräte und Leitungen › OSI-Modell, Protokolle und Ports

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

## Stoff: OSI-Modell, Protokolle und Ports

Ziel: Die Schichten des OSI-Modells benennen, Protokolle, Adressen, Fehler und Tests der richtigen Schicht zuordnen, für Mail und Fernzugriff das passende Protokoll begründen, TCP und UDP unterscheiden und die wichtigsten Ports nennen.

Das muss ich können:

### K1 – Die Schichten des OSI-Modells (Stufe 1 Wiedergeben)
Du kannst die sieben Schichten des OSI-Modells mit Nummer und Namen nennen, vor allem 1, 2, 3 und 7, auf Deutsch und auf Englisch.

Erklärung:
Damit dein Browser eine Seite zeigt, muss vieles klappen: Kabel, Adressen, Dienste. Das **OSI-Modell** verteilt diese Aufgaben auf sieben **Schichten**. So kann man Fehler Schicht für Schicht suchen. Gezählt wird von unten.
**Diese vier waren in den Prüfungen zu benennen:**
- **1 Bitübertragung** (Physical): Kabel, Buchse, Signale
- **2 Sicherung** (Data Link): Zustellung im eigenen Netz
- **3 Vermittlung** (Network): Weg in andere Netze
- **7 Anwendung** (Application): Dienste für Programme
**4 Transport** (Transport) bringt Daten zum richtigen Programm. Der Name war in 2022F und 2024F vorgegeben.
**5 Sitzung** (Session) und **6 Darstellung** (Presentation) kamen noch nie dran. Merk dir nur die Namen.
Beim Ausfüllen zählte in 2024F Deutsch oder Englisch. In 2026H standen die Namen auf Englisch da, lerne also beides.
Merkhilfe von 1 bis 7: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.
Typischer Fehler: von oben zählen. Schicht 1 ist das Kabel, nicht die Anwendung.

### K2 – Was die wichtigsten Protokolle tun (Stufe 2 Verstehen)
Du kannst die Aufgabe von Ethernet, IP, DHCP, DNS, HTTP, HTTPS, SMTP und FTP beschreiben und zu einem Zweck das passende Protokoll nennen.

Erklärung:
Ein **Protokoll** ist eine feste Vereinbarung, wie Geräte Daten austauschen.
- **Ethernet:** überträgt Daten im lokalen Netz über Kabel.
- **IP:** adressiert Pakete mit der IP-Adresse von Absender und Ziel und bringt sie auch in andere Netze.
- **DHCP:** verteilt IP-Adresse und weitere Netzwerkeinstellungen automatisch.
- **DNS:** übersetzt Namen wie `www.example.com` in IP-Adressen. Das heißt **Namensauflösung**.
- **HTTP:** überträgt Webseiten im Klartext. **HTTPS** macht dasselbe **verschlüsselt**.
- **SMTP:** versendet E-Mails. Abgeholt werden sie mit IMAP oder POP3.
- **FTP:** überträgt Dateien unverschlüsselt. Verschlüsselt geht es z. B. mit SFTP.
Beispiel: Du tippst eine Webadresse ein. Zuerst liefert DNS die IP-Adresse dazu, dann lädt HTTPS die Seite.
In 2026H musste man wissen, dass bei `nslookup` am Ende eine IP-Adresse herauskommt. Sonst brauchst du die Protokolle vor allem, um sie den Schichten zuzuordnen.
**NTP** gleicht die Uhrzeit ab. **LDAP** fragt ein Verzeichnis mit Benutzern ab, z. B. bei der Anmeldung in der Domäne. **ICMP** ist das Protokoll hinter `ping`.
Im DNS stehen verschiedene Einträge: **A** führt vom Namen zur IPv4-Adresse, **AAAA** zur IPv6-Adresse. **MX** nennt den Mailserver einer Domain, **CNAME** ist ein zweiter Name für denselben Rechner.
Typischer Fehler: DHCP und DNS verwechseln. DHCP **verteilt** Adressen, DNS **übersetzt** Namen.

### K3 – Protokoll und Adresse der Schicht zuordnen (Stufe 2 Verstehen)
Du kannst Protokolle, Adressen, Bauteile und Geräte der richtigen OSI-Schicht zuordnen.

Erklärung:
Frag bei jedem Begriff: **Was ist das?**
- Kabel, Stecker, Buchse → **Schicht 1**. Hier gibt es keine Adresse.
- Adresse der Netzwerkkarte: **MAC-Adresse**. Protokoll: **Ethernet** → **Schicht 2**
- **IP-Adresse**, egal ob IPv4 oder IPv6, auch die verbindungslokale. Protokoll: **IP** → **Schicht 3**
- **Port**. Protokoll: TCP oder UDP → **Schicht 4**
- Dienst für Programme: **DNS, DHCP, HTTP, HTTPS** → **Schicht 7**
Bei Geräten: Ein **Switch** arbeitet mit MAC-Adressen (2), ein **Router** mit IP-Adressen (3). Die **Netzwerkkarte** zählt wegen ihrer MAC-Adresse zu Schicht 2, so auch in der Lösung zu 2022F.
Hier liegt man leicht falsch:
- „**Physische Adresse**“ in `ipconfig /all` ist die MAC-Adresse, also Schicht 2 und nicht 1.
- **ARP** findet zu einer IP-Adresse die MAC-Adresse. Die nicht amtliche Lösung zu 2026H lässt es für Schicht 2 gelten. Sicherer ist **Ethernet**.
- Die **Buchse mit LED** gehört zu Schicht 1 (2024F). Blinkt die LED, weil Daten gesendet werden, dient das auch als Test für Schicht 2 (2026H).
Typischer Fehler: DNS und DHCP zu Schicht 3 stecken, weil sie mit IP-Adressen zu tun haben. Es sind Dienste, also Schicht 7.

### K4 – Fehler und Test je Schicht (Stufe 3 Anwenden)
Du kannst in einer Tabelle zur Fehlersuche je Schicht einen möglichen Fehler, einen Test und das erwartete Ergebnis ergänzen.

Erklärung:
Fehlersuche nach OSI heißt: eine Schicht nach der anderen prüfen, meist **von unten nach oben**.
**Mögliche Fehler** (so in der Lösung zu 2022F, andere passende zählen auch):
- **1:** Kabel getrennt
- **2:** Netzwerkkarte defekt
- **3:** falsche IP-Adresse vergeben
- **7:** Dienst auf dem Server falsch eingestellt
**Test → erwartetes Ergebnis** (wie in 2026H):
- **1:** Kabel ansehen → keine Schäden
- **2:** LED an der Netzwerkkarte ansehen → sie blinkt, wenn Daten fließen
- **3:** `ping` auf die IP-Adresse eines anderen Geräts → es kommt eine Antwort
- **7, DNS:** `nslookup www.example.com` → liefert die IP-Adresse
- **7, HTTPS:** `https://www.example.com` im Browser aufrufen → die Seite erscheint
So deutest du das: Klappt `ping` auf die IP-Adresse **eines anderen Geräts**, funktionieren die Schichten 1 bis 3 bis dorthin. Klappt er sogar auf eine IP-Adresse **im Internet** und scheitert danach `nslookup`, liegt es an der Namensauflösung.
Typischer Fehler: aus einem `ping` auf eine IP-Adresse schließen, dass auch DNS geht. Er prüft nur bis Schicht 3.

### K5 – IMAP statt POP3 begründen (Stufe 4 Beurteilen)
Du kannst begründen, warum für ein E-Mail-Postfach IMAP statt POP3 gewählt wird.

Erklärung:
IMAP und POP3 holen E-Mails vom Server ab. Frag dich: **Wo liegen die Mails danach?**
- **IMAP:** Die Mails **bleiben auf dem Server**. Ordner und Gelesen-Zeichen sind auf allen Geräten gleich.
- **POP3:** Das Mailprogramm lädt die Mails auf **ein Gerät** und löscht sie danach meist auf dem Server. Auf anderen Geräten fehlen sie dann.
Beispiel: Eine Maklerin liest ihre Mails im Büro am PC und unterwegs am Smartphone. Mit IMAP sieht sie überall dasselbe Postfach.
Die Begründung hat zwei Teile, so steht es auch in der Lösung zu 2025F (2 Punkte):
1. Eine **Kopie der Mail bleibt auf dem Server**.
2. Deshalb kann man das Postfach **von mehreren Geräten aus** bearbeiten.
POP3 ist vertretbar, wenn nur ein Gerät benutzt wird oder der Platz auf dem Server knapp ist.
Typischer Fehler: „IMAP ist moderner“ oder „sicherer“ schreiben. Das begründet nichts. Verschlüsseln kann man beide.

### K6 – SSH mit Port 22 statt Telnet oder Serial (Stufe 4 Beurteilen · in der Prüfung vorgegeben: Porttabelle und Verbindungsformular)
Du kannst für einen gesicherten Fernzugriff das Formular mit Adresse, Port 22 und SSH ausfüllen und begründen, warum Telnet und Serial nicht passen.

Erklärung:
Beim **Fernzugriff** gibst du Befehle auf einem Rechner ein, der woanders steht. Das Formular bietet drei Verbindungsarten an:
- **SSH** (Secure Shell), Port **22**: überträgt alles **verschlüsselt**, auch Benutzername und Passwort. Das ist die gesicherte Verbindung.
- **Telnet**, Port **23**: überträgt im **Klartext**. Wer mitliest, sieht das Passwort.
- **Serial:** ein Kabel direkt am Gerät, ebenfalls **unverschlüsselt**. Für einen entfernten Server taugt es nicht.
So füllst du das Formular aus:
1. **Host Name (or IP address):** Adresse des Servers, z. B. `203.0.113.25`. Sie steht in den Serverdaten.
2. **Port:** `22`. Der **Port** ist die Nummer, die eine Verbindung dem richtigen Dienst zuordnet. In 2025F lag eine Porttabelle dabei.
3. **Connection type:** SSH
Warum nicht die anderen beiden? Die Lösung zu 2025F sagt nur: Serial und Telnet sind **unverschlüsselt**. Das gab 2 Punkte.
Typischer Fehler: „SSH ist besser“ schreiben, ohne das Wort **verschlüsselt**.

### K7 – Wichtige Ports (Stufe 1 Wiedergeben)
Du kannst die Standardports von HTTP, HTTPS, DNS, SMTP, IMAP, POP3, FTP, SSH, Telnet, DHCP und RDP nennen.

Erklärung:
Ein **Port** ist die Nummer, unter der ein Dienst auf einem Rechner erreichbar ist. Die IP-Adresse führt zum Gerät, der Port zum Programm darauf. Die wichtigsten:
- **20 und 21** FTP
- **22** SSH
- **23** Telnet
- **25** SMTP
- **53** DNS
- **67 und 68** DHCP
- **80** HTTP
- **110** POP3
- **143** IMAP
- **443** HTTPS
- **3389** RDP
Mit Verschlüsselung haben die Maildienste eigene Ports: **993** für IMAP, **995** für POP3, **587** zum Einliefern von Mail.
In 2025F lag eine Porttabelle bei. Darauf ist kein Verlass: Wer eine Regel der Firewall lesen oder schreiben soll, braucht die Nummern.
Beispiel: Ein PC soll nur im Web surfen dürfen. Dann gibst du nach außen **80 und 443** frei, dazu **53**, denn ohne DNS findet er keine Adresse.
Typischer Fehler: nur 80 und 443 freigeben und sich wundern, dass keine Seite lädt.

### K8 – TCP und UDP unterscheiden (Stufe 2 Verstehen)
Du kannst TCP und UDP unterscheiden und zu einer Anwendung das passende der beiden begründen.

Erklärung:
Beide arbeiten auf **Schicht 4** und bringen Daten zum richtigen Port. Sie gehen dabei verschieden vor.
- **TCP:** baut zuerst eine **Verbindung** auf. Der Empfänger **bestätigt** jedes Paket. Fehlt eins, wird es noch einmal geschickt, und alles kommt in der richtigen Reihenfolge an. Das ist **zuverlässig**, kostet aber Zeit.
- **UDP:** schickt einfach los, **ohne Verbindung und ohne Bestätigung**. Das ist **schnell**. Geht ein Paket verloren, fehlt es eben.
Welches passt?
- Es darf nichts fehlen → **TCP**: Webseite, E-Mail, Dateiübertragung.
- Es muss flüssig laufen, ein kurzer Aussetzer stört wenig → **UDP**: Telefonie, Videokonferenz, Livestream. Auch eine DNS-Anfrage läuft meist über UDP, weil sie kurz ist.
Merkhilfe: TCP ist ein Einschreiben mit Rückschein, UDP eine Postkarte.
In den Prüfungen standen beide bisher nur als fertiger Eintrag bei Schicht 4, in 2022F und 2024F. Der Katalog nennt sie ausdrücklich erst für Teil 2.
Typischer Fehler: „UDP ist unsicher“ schreiben. Gemeint ist: Es sichert die **Zustellung** nicht. Mit Verschlüsselung hat das nichts zu tun.

## Lehrnotiz: OSI-Modell, Protokolle und Ports

**Hinweis aus dem Lernplan:** Das Lehrbuch ordnet DNS und DHCP der Schicht 3 zu. In den Prüfungen zählt Schicht 7, denn beides sind Anwendungsprotokolle.

**Aufteilung:**
- Namen und Nummern: K1, zuerst 1, 2, 3 und 7, dann 4. Die Schichten 5 und 6 nur einmal erwähnen
- Was die Protokolle tun: K2, am Aufruf einer Webseite erklären
- Zuordnen: K3, so lange mit gemischten Begriffen üben, bis es ohne Zögern sitzt
- Danach ist eine Pause möglich
- Tabelle zur Fehlersuche: K4, hier kommt alles zusammen
- Zwei kurze Begründungen: K5 und K6
- Ports und Transport: K7 als Liste zum Auswendiglernen, K8 an zwei Beispielen

**Schon geprüft:** In 4 von 11 Prüfungen, zusammen 21 Punkte: 2022F (K1, K3 und K4 mit 6 Punkten), 2024F (K1 und K3 mit 4 Punkten), 2025F (K5 mit 2, K6 mit 5 Punkten), 2026H (K1 bis K4 mit 4 Punkten). Schicht 4 war zweimal fertig vorgegeben, die Schichten 5 und 6 standen in keiner Tabelle. Aus K2 war bisher nur DNS nötig, der Katalog nennt Ethernet, IP und DNS als Beispiele. K7 und K8 kamen noch nicht vor: In 2025F lag eine Porttabelle bei, und TCP und UDP standen nur als fertiger Eintrag da.

**Kerngedanken:**
- Beim Senden laufen die Daten von Schicht 7 hinunter zu Schicht 1, beim Empfänger von 1 hinauf zu 7. Gezählt wird immer von unten.
- Schicht 2 und Schicht 3 unterscheiden sich durch die Reichweite. Mit der MAC-Adresse wird im eigenen Netz zugestellt, mit der IP-Adresse findet ein Paket den Weg in andere Netze.
- Ein klarer Test trennt oben und unten: Antwortet die IP-Adresse eines anderen Geräts auf ping, sind Kabel, Netzwerkkarte und IP in Ordnung. Umgekehrt beweist ein fehlgeschlagener ping noch keinen Fehler auf Schicht 3, manche Firewalls lassen ihn nicht durch.
- Begründen heißt hier: sagen, wie es funktioniert, und kein Werturteil. „Die Mails bleiben auf dem Server“ und „überträgt unverschlüsselt“ bringen Punkte, „moderner“ und „besser“ nicht.
- Eine serielle Verbindung ist ein Kabel direkt am Gerät und gar kein Netzwerkprotokoll. Die Lösung zu 2025F zählt trotzdem „unverschlüsselt“ als Grund.
- Was zu anderen Themen gehört: Aufgaben von Switch, Router und Access Point stehen bei den Netzwerkgeräten, DHCP und ARP im Einzelnen beim Lesen von ipconfig und arp, alle Testbefehle bei der Fehlersuche.
- K7: Die Portnummern sind reines Merkwissen. K8: TCP sichert die Zustellung, UDP nicht. Mit Verschlüsselung hat das nichts zu tun.

**So fragt die IHK:**
- 2022F, 6 Punkte, „ergänzen“: Ein Rechner kommt nicht ins WLAN, geplant ist eine Fehlersuche nach OSI. Tabelle mit den Zeilen 7, 4, 3, 2, 1 und den Spalten Nummer, Name, Protokolle, Adressen, möglicher Fehler. Zeile 4 ist fertig, bei Zeile 1 steht der Fehler schon da. 12 Felder sind leer, je Feld genügt ein Beispiel. Lösung: Anwendung mit DNS oder DHCP und falscher Serverkonfiguration; Vermittlung mit IPv4 oder IPv6, IP-Adressen und falscher IP-Adresse; Sicherung mit Ethernet, MAC-Adressen und defekter Netzwerkkarte; Bitübertragung.
- 2024F, 4 Punkte, „benennen“ und „zuordnen“: Vier Begriffe aus einer Ausgabe von ipconfig /all und einem Foto der Netzwerkbuchse gehören zu den Schichten 7, 3, 2 und 1. Der Name darf deutsch oder englisch sein. Die Physische Adresse gehört zu 2, DHCP zu 7, die verbindungslokale IPv6-Adresse zu 3, die Buchse mit LED zu 1.
- 2026H, 4 Punkte, „vervollständigen“: Tabelle mit englischen Schichtnamen und den Spalten Protokoll, Test, erwartetes Ergebnis. Vier Felder sind leer: der Test für HTTPS, das erwartete Ergebnis von nslookup, der Name der Schicht zu IP und ping, das Protokoll des Data Link Layer. Eine amtliche Lösung gibt es nicht. Vorgeschlagen sind: Seite im Browser aufrufen, Name wird in eine IP-Adresse aufgelöst, Network Layer, Ethernet oder ARP.
- 2025F, 2 Punkte, „Begründung angeben“, vier Zeilen: Ein Mailprogramm wird eingerichtet und bietet IMAP und POP3 an, die Entscheidung für IMAP ist zu begründen. Lösung: Eine Kopie bleibt auf dem Server, dadurch ist das Postfach von mehreren Clients aus nutzbar.
- 2025F, 3 Punkte: Serverdaten mit Prozessor, RAM, IPv4-Adresse und SSD, dazu eine Porttabelle und ein englisches Formular mit Host Name, Port und den drei Verbindungsarten SSH, Serial, Telnet. Richtig sind die IPv4-Adresse, 22 und SSH. Danach 2 Punkte für die Begründung, warum die anderen beiden nicht passen: Sie sind unverschlüsselt.
- K7 und K8 haben keine echte Aufgabe. Denkbar: Regeln einer Firewall mit Portnummern lesen oder ergänzen, und zu zwei Anwendungen TCP oder UDP begründen.

**Fallen:**
- Die „Physische Adresse“ wegen ihres Namens zu Schicht 1 (Physical) stecken.
- DNS oder DHCP bei Schicht 3 eintragen.
- In der Spalte „Adressen“ bei Schicht 4 eine IP-Adresse eintragen. Dort stehen die Ports.
- Bei Schicht 1 ein Protokoll oder eine Adresse suchen. In der Lösung zu 2022F steht dort nur ein Strich.
- Beim erwarteten Ergebnis nur „funktioniert“ schreiben, statt zu sagen, was man sieht.
- Im Formular die Adresse des Servers vergessen oder den Port von Telnet (23) ablesen.
- Aus „wir nutzen IMAP“ schließen, dass auch über IMAP gesendet wird. Zum Senden dient SMTP.
- SFTP für FTP mit Passwort halten. SFTP läuft über SSH und nutzt dessen Port 22.
- Bei den Freigaben für das Surfen DNS mit Port 53 vergessen.
- „UDP ist unsicher“ geschrieben statt „UDP sichert die Zustellung nicht“.

**Antwort bewerten:**
- Beim Schichtnamen zählt Deutsch oder Englisch, mit oder ohne „schicht“ oder „Layer“. „Netzwerkschicht“ ist für Schicht 3 richtig.
- Bei Protokoll, Fehler und Test zählt jedes passende Beispiel, die Lösungen sind beispielhaft.
- Bei IMAP verlange beide Teile: Die Mail bleibt auf dem Server, und mehrere Geräte können darauf zugreifen.
- Bei SSH muss „verschlüsselt“ oder bei den anderen „unverschlüsselt“ oder „Klartext“ vorkommen. „Unsicher“ allein reicht nicht.
