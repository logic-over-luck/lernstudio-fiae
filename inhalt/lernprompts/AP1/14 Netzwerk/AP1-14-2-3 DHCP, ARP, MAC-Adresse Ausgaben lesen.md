Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Netzwerk › Adressen › DHCP, ARP, MAC-Adresse: Ausgaben lesen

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

## Stoff: DHCP, ARP, MAC-Adresse: Ausgaben lesen

Ziel: MAC-Adresse, DHCP und ARP erklären, eine Adresse aus 169.254.x.x begründen und in den Ausgaben von ipconfig /all, ip a und arp -a die eigenen und die fremden Adressen finden.

Das muss ich können:

### K1 – MAC-Adresse: Aufbau und Herkunft (Stufe 2 Verstehen)
Du kannst eine MAC-Adresse erkennen, richtig aufschreiben und beschreiben, woher sie kommt.

Erklärung:
Jede Netzwerkkarte hat eine eigene **MAC-Adresse**, auch die WLAN-Karte. Windows nennt sie **Physische Adresse**. Beispiel: `3C-52-A1-0B-7F-E4`
- **Herkunft:** Sie ist der Netzwerkkarte **vom Hersteller fest zugeordnet**. Genau das war in 2022F die Lösung. Sie kommt nicht vom Router und nicht vom DHCP-Server.
- **Schreibweise:** **sechs Paare**, getrennt mit Bindestrichen (Windows) oder Doppelpunkten (Linux). Große und kleine Buchstaben bedeuten dasselbe.
- **Hexadezimal** heißt: Es gibt 16 Ziffern, **0 bis 9 und A bis F**. Eine Ziffer steht für 4 Bit, ein Paar für 8 Bit.
- **Länge:** 6 × 8 Bit = **48 Bit**.
- **Aufbau:** Die ersten drei Paare stehen für den Hersteller. Die letzten drei vergibt er für die einzelne Karte.
Kommt der PC in ein anderes Netz, ändert sich meist seine IP-Adresse. Die MAC-Adresse bleibt gleich.
Verlangt die Aufgabe ein Beispiel, denk dir eins aus. Es muss nur richtig geschrieben sein.
Typischer Fehler: Buchstaben nach F benutzen oder nur vier Paare schreiben. `3C-5G-A1-0B` ist keine MAC-Adresse.

### K2 – Was ein DHCP-Server vergibt (Stufe 2 Verstehen · in der Prüfung vorgegeben: Ausgabe von ipconfig)
Du kannst nennen, welche Einstellungen ein Gerät vom DHCP-Server bekommt, und sie in einer Ausgabe finden.

Erklärung:
Ein **DHCP-Server** gibt Geräten ihre Netzwerkeinstellungen **automatisch**. Niemand muss sie von Hand eintragen. In kleinen Netzen übernimmt das meist der Router. Üblich sind:
- **IP-Adresse**
- **Subnetzmaske**
- **Standardgateway**
- **DNS-Server**
Ob ein PC so eingestellt ist, zeigt die Zeile `DHCP aktiviert: Ja`. Die IP-Adresse ist nur **geliehen**. Der PC lässt sie von sich aus verlängern.
**Nicht** vom DHCP-Server kommen:
- die **Physische Adresse** (MAC-Adresse), die kommt vom Hersteller
- die **verbindungslokale IPv6-Adresse** mit `fe80` am Anfang, die bildet der PC selbst
Fordert ein PC seine IP-Adresse neu an, antwortet ebenfalls der **DHCP-Server**. So lautete in 2022F die Lösung.
Steht in der Aufgabe „unter Bezugnahme auf die Abbildung“, nenn nur, was dort zu sehen ist. In 2024F waren das **IPv4-Adresse und Subnetzmaske**. Du darfst die Werte dazuschreiben.
Typischer Fehler: alle Zeilen der Ausgabe abschreiben, auch die Physische Adresse.

### K3 – Adresse aus 169.254.x.x begründen (Stufe 4 Beurteilen)
Du kannst begründen, warum ein PC eine Adresse aus 169.254.x.x hat.

Erklärung:
Beginnt die IPv4-Adresse mit **169.254**, hat der PC sie sich **selbst gegeben**. Die Begründung hat drei Teile:
1. Der PC ist auf **automatische (dynamische) Vergabe** eingestellt, also auf DHCP.
2. Er hat **keinen DHCP-Server erreicht**.
3. Deshalb hat er sich die Adresse **selbst vergeben**.
So steht es sinngemäß in der Lösung zu 2024H. Schreib alle drei Teile hin. Der Fachname APIPA ist nicht nötig.
**Folge:** Der PC erreicht höchstens Geräte im selben Netz, die auch so eine Adresse haben. Server mit normalen Adressen und das Internet erreicht er nicht.
**Mögliche Ursachen:** Der DHCP-Server ist aus, er hat keine freie Adresse mehr, oder der Weg zu ihm ist gestört.
Ist der Server wieder erreichbar, holst du mit `ipconfig /renew` sofort eine richtige Adresse. Oft bekommt der PC sie nach kurzer Zeit auch von selbst.
Typischer Fehler: „Der DHCP-Server hat eine falsche Adresse vergeben.“ Es war umgekehrt, er hat gar nicht geantwortet. Auch „Die Netzwerkkarte ist defekt“ stimmt nicht.

### K4 – Aufgabe von ARP (Stufe 2 Verstehen · in der Prüfung vorgegeben: Ausgabe von arp -a)
Du kannst anhand einer Ausgabe von arp -a erläutern, wozu ARP im lokalen Netz dient.

Erklärung:
Im eigenen Netz werden Daten an die **MAC-Adresse** zugestellt. Dein PC kennt vom Ziel aber zuerst nur die **IP-Adresse**. Hier hilft das **Address Resolution Protocol (ARP)**: Es **ermittelt zu einer IP-Adresse die zugehörige MAC-Adresse**.
1. Der PC fragt alle Geräte im eigenen Netz (Broadcast): „Wer hat 192.168.30.1?“
2. Das Gerät mit dieser IP-Adresse antwortet mit seiner MAC-Adresse.
3. Der PC merkt sich das Paar in der **ARP-Tabelle**. `arp -a` zeigt sie an.
Steht in der Aufgabe „anhand des Beispiels“, gehören die Werte in den Satz: „ARP ermittelt zur IP-Adresse 192.168.30.1 die MAC-Adresse b8-6a-97-2e-04-5d. An sie kann der PC die Daten dann im LAN schicken.“
Liegt das Ziel in einem **anderen Netz**, z. B. im Internet, ermittelt der PC die MAC-Adresse seines **Standardgateways**. Dorthin schickt er die Daten.
Typische Fehler:
- die Richtung verdrehen. Bekannt ist die IP-Adresse, gesucht ist die MAC-Adresse.
- ARP mit DNS verwechseln. DNS findet zu einem **Namen** die IP-Adresse.

### K5 – Eigene und fremde Adressen zuordnen (Stufe 3 Anwenden · in der Prüfung vorgegeben: Ausgaben von ipconfig /all und arp -a)
Du kannst aus ipconfig /all, ip a und arp -a die IP- und MAC-Adressen dem eigenen PC und anderen Geräten zuordnen.

Erklärung:
- `ipconfig /all` zeigt den **eigenen PC**: seine IPv4-Adresse und seine Physische Adresse (MAC).
- `arp -a` zeigt **andere Geräte** im selben Netz: links ihre IP-Adresse, daneben ihre MAC-Adresse.
Eine Ausnahme gibt es: Die Kopfzeile von `arp -a` nennt hinter **Schnittstelle** die **eigene** IP-Adresse.
Beispiel:
`Schnittstelle: 192.168.30.24 --- 0x7`
`192.168.30.1 b8-6a-97-2e-04-5d dynamisch`
- **Eigener PC:** 192.168.30.24. Seine MAC-Adresse steht hier nicht, dafür brauchst du `ipconfig /all`.
- **Anderes Gerät:** 192.168.30.1 mit b8-6a-97-2e-04-5d.
**Der Typ:** „dynamisch“ heißt, der PC hat das Paar per ARP gelernt. „statisch“ heißt: nicht per ARP gelernt. Die Zeilen für Broadcast und Gruppen legt Windows selbst an, andere kann man von Hand eintragen. `ff-ff-ff-ff-ff-ff` ist die Broadcast-Adresse. Sie meint alle Geräte im Netz, kein einzelnes.
**Linux:** `ip a` zeigt den eigenen Rechner. Hinter `link/ether` steht die MAC-Adresse, hinter `inet` die IPv4-Adresse. Der Abschnitt `lo` ist nur für den Rechner intern.
**Unicast** geht an genau ein Gerät, **Multicast** an eine Gruppe, **Broadcast** an alle im Netz. IPv6 kennt kein ARP, dort findet **NDP** (Neighbor Discovery Protocol) die MAC-Adresse.
Typischer Fehler: die MAC-Adresse aus `arp -a` dem eigenen PC geben.

### K6 – Befehle für MAC-Adresse und neue IP-Adresse (Stufe 1 Wiedergeben)
Du kannst für Windows und Linux Befehle angeben, die die MAC-Adresse anzeigen oder eine neue IP-Adresse anfordern.

Erklärung:
**MAC-Adresse des eigenen Rechners anzeigen:**
- Windows: `ipconfig /all`, dort die Zeile „Physische Adresse“. Auch `getmac` geht, mit `getmac /v` steht der Name des Anschlusses dabei.
- Linux: `ip a` oder `ip link`, dort hinter `link/ether`. Älter ist `ifconfig`.
**IP-Adresse beim DHCP-Server neu anfordern:**
- Windows: `ipconfig /release` gibt die alte Adresse ab, `ipconfig /renew` fordert eine an. Das kann wieder dieselbe sein.
- Linux: oft `sudo dhclient -r`, dann `sudo dhclient`. Auf manchen Systemen heißt der Befehl anders.
**ARP-Tabelle anzeigen:** `arp -a`, unter Linux auch `ip neigh`.
In 2024H waren ein Befehl für die MAC-Adresse und ein Beispiel für eine MAC-Adresse verlangt. Die Lösung nennt `ipconfig /all`, `ifconfig` und `getmac /v`, einer genügt.
Typischer Fehler: nur `ipconfig` schreiben. Ohne `/all` zeigt der Befehl keine MAC-Adresse.

### K7 – DHCP-Ablauf in vier Schritten (Stufe 2 Verstehen)
Du kannst die vier Schritte beschreiben, mit denen ein Gerät seine Adresse vom DHCP-Server bekommt.

Erklärung:
Ein neues Gerät kennt weder seine Adresse noch den DHCP-Server. Deshalb **ruft es ins ganze Netz**. Dann folgen vier Nachrichten. Ihre Anfangsbuchstaben ergeben **DORA**:
1. **Discover** (suchen): Das Gerät fragt per Broadcast: „Gibt es hier einen DHCP-Server?“
2. **Offer** (anbieten): Der Server bietet eine freie Adresse an.
3. **Request** (anfordern): Das Gerät sagt: „Diese Adresse möchte ich.“
4. **Acknowledge** (bestätigen): Der Server bestätigt und schickt Maske, Gateway und DNS-Server mit.
Die Adresse ist nur geliehen, für die **Lease-Zeit**. Nach der Hälfte dieser Zeit bittet das Gerät um Verlängerung.
Daraus folgt zweierlei. Bekommt das Gerät auf sein Discover **keine Antwort**, gibt es sich selbst eine Adresse aus 169.254.x.x. Und weil ein Broadcast nicht über den Router geht, braucht jedes Netz einen eigenen DHCP-Server oder einen Router, der die Anfrage weiterreicht.
Gefragt war der Ablauf in den elf Prüfungen noch nicht.
Typischer Fehler: Offer und Request vertauschen. Erst bietet der Server an, dann fordert das Gerät an.

## Lehrnotiz: DHCP, ARP, MAC-Adresse: Ausgaben lesen

**Hinweis aus dem Lernplan:** Handys, Tablets und Notebooks melden sich im WLAN heute oft mit einer zufälligen MAC-Adresse an. In der Prüfung gilt trotzdem die Antwort „vom Hersteller der Netzwerkkarte fest vergeben“.

**Aufteilung:**
- Woher kommt welche Adresse: K1, K2, K3 – K3 so lange üben, bis alle drei Teile der Begründung ohne Hilfe kommen
- Danach ist eine Pause möglich
- ARP und das Lesen der Ausgaben: K4, K5 – zusammen an einem Paar aus `ipconfig /all` und `arp -a` mit eigenen Werten
- Ablauf am DHCP-Server: K7, passt direkt hinter K3
- Befehle: K6, zum Schluss

**Schon geprüft:** In 3 von 11 Prüfungen, zusammen 18 Punkte: 2022F (K1 mit 2, K2 mit 1 Punkt), 2024F (K2 mit 2, K4 mit 3, K5 mit 4 Punkten), 2024H (K3 mit 2, K6 zusammen mit K1 mit 4 Punkten). K7 (die vier DHCP-Nachrichten) kam noch nicht vor.

**Kerngedanken:**
- Zwei Adressen, zwei Aufgaben: Die MAC-Adresse gehört zur Netzwerkkarte und gilt für die Zustellung im eigenen Netz. Die IP-Adresse gehört zum Platz im Netz und kann wechseln.
- Drei Fragen trennen die drei Stichworte: Wer hat die MAC-Adresse vergeben? Der Hersteller. Wer vergibt die IP-Adresse? Der DHCP-Server. Wer verbindet beide? ARP.
- Eine Adresse aus 169.254.x.x ist kein Defekt des PCs. Er hat gefragt, und niemand hat geantwortet. Ein PC mit fest eingetragener Adresse fragt keinen DHCP-Server und bekommt sie deshalb normalerweise nicht.
- Fragt der PC per DHCP, ruft er zuerst alle im Netz (Broadcast), denn er kennt den Server noch nicht. Der Server bietet eine Adresse an, der PC fordert sie an, der Server bestätigt. Die vier Schritte heißen Discover, Offer, Request, Acknowledge. Verlangt waren sie in keiner Prüfung, nur auf Nachfrage erklären.
- Über das Standardgateway laufen alle Daten in andere Netze. Darum steht nach dem Surfen meist die MAC-Adresse des Routers in der ARP-Tabelle und nie die des Webservers.
- Zufällige MAC-Adressen im WLAN sind Praxis, keine Prüfungsantwort. Nur erwähnen, wenn ich danach frage.
- Hexadezimalzahlen umrechnen braucht man hier nicht. Es genügt: Ziffern 0 bis 9 und A bis F, eine Ziffer sind 4 Bit.
- IPv6-Adressen (`fe80`) sind ein eigenes Thema, ebenso `ping`, `tracert`, `nslookup` und die Fehlersuche Schritt für Schritt.
- K7: Discover und Request schickt das Gerät, Offer und Acknowledge der Server. Ohne Antwort auf das Discover folgt die Adresse aus 169.254.x.x (K3).

**So fragt die IHK:**
- 2022F, 2 Punkte, „beschreiben“, drei Zeilen: Ausgabe zur Netzwerkkonfiguration eines Notebooks im WLAN mit den Zeilen Beschreibung, Physische Adresse, DHCP aktiviert, Autokonfiguration und fe80-Adresse. Eine IPv4-Adresse fehlt. Gefragt ist die Herkunft der Physischen Adresse. Lösung in einem Satz: der Netzwerkkarte vom Hersteller fest zugeordnete MAC-Adresse.
- 2022F, 1 Punkt, „nennen“: Nach dem Befehl zum Erneuern der IP-Adresse zeigt dieselbe Ausgabe IPv4-Adresse, Subnetzmaske und Gateway. Gefragt ist die Bezeichnung des Servers, der kontaktiert wurde. Lösung: DHCP-Server.
- 2024F, 2 Punkte, „nennen“, drei Zeilen: Ausgabe mit Physischer Adresse, DHCP aktiviert, fe80-Adresse, IPv4-Adresse und Subnetzmaske. Gefragt sind die Informationen vom DHCP-Server. Lösung: IPv4-Adresse und Subnetzmaske, Werte sind auch möglich. Gateway und DNS-Server waren nicht abgebildet.
- 2024F, 3 Punkte, „erläutern“, vier Zeilen: Ausgabe von `arp -a` mit der Schnittstelle und einem einzigen Eintrag. Gefragt ist die grundlegende Aufgabe von ARP anhand des Beispiels. Lösung: Ermittlung der zugehörigen MAC-Adresse zu den IP-Adressen, mit beiden Werten.
- 2024F, 4 Punkte, „zuordnen“: Skizze mit eigenem PC und weiterem PC, je ein leeres Feld für IP-Adresse und Physische Adresse. Die Werte stehen in den beiden Ausgaben. Der weitere PC hatte die Adresse mit .1 am Ende, die man sonst beim Router erwartet. Das ist für die Lösung egal.
- 2024H, 2 Punkte, „begründen“, vier Zeilen: Ein PC soll fest eingerichtet werden, zeigt aber zuerst eine Adresse aus 169.254.x.x. Die Lösung hat drei Sätze: dynamisch vorkonfiguriert, DHCP-Server noch nicht erreichbar, Adresse selbst vergeben.
- 2024H, 4 Punkte, „angeben“ und „nennen“: ein Konsolenbefehl, um die MAC-Adresse zu ermitteln, und ein Beispiel für eine MAC-Adresse in hexadezimaler Schreibweise. Lösung: `ipconfig /all`, `ifconfig` oder `getmac /v` und sechs Paare mit Bindestrich.
- K7 hat keine echte Aufgabe. Denkbar: die vier Nachrichten in die richtige Reihenfolge bringen und je den Absender nennen.

**Fallen:**
- Bei 169.254.x.x nur „kein DHCP-Server“ schreiben und „auf DHCP eingestellt“ oder „selbst vergeben“ weglassen.
- Die gelernte Viererliste aufsagen, obwohl nur nach den Angaben in der Abbildung gefragt ist.
- Die Physische Adresse oder die fe80-Adresse zu den Angaben vom DHCP-Server zählen.
- ARP allgemein erklären und die Werte aus der Ausgabe weglassen, obwohl „anhand des Beispiels“ dasteht.
- In der Skizze die MAC-Adresse aus `arp -a` beim eigenen PC eintragen.
- Bei der MAC-Adresse nur vier Paare schreiben, weil man an die vier Blöcke der IPv4-Adresse denkt.
- `ipconfig` ohne `/all` angeben.
- Offer und Request vertauscht.

**Antwort bewerten:**
- Bei K3 die drei Teile einzeln abhaken und den fehlenden nachfragen.
- Bei ARP zuerst die Richtung prüfen (IP-Adresse bekannt, MAC-Adresse gesucht), dann die Werte aus der Ausgabe.
- Bei Adressen zählt jedes Zeichen. Bindestrich oder Doppelpunkt, groß oder klein ist egal.
- Bei der Zuordnung jedes der vier Felder einzeln werten.
