Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Netzwerk › Adressen › IPv4 rechnen und eintragen: Maske, Netz, freie Adresse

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

## Stoff: IPv4 rechnen und eintragen: Maske, Netz, freie Adresse

Ziel: Zu einer IPv4-Adresse Maske, Netz, Broadcast und nutzbare Adressen berechnen, einem Gerät eine passende Adresse eintragen, private Adressen beurteilen und ein Netz in gleich große Teilnetze teilen.

Das muss ich können:

### K1 – Präfixlänge und Subnetzmaske umrechnen (Stufe 3 Anwenden)
Du kannst eine Präfixlänge in die Subnetzmaske umrechnen und aus der Maske die Präfixlänge ablesen.

Erklärung:
Eine IPv4-Adresse hat **32 Bit**. Man schreibt sie als vier Zahlen von 0 bis 255, jede steht für 8 Bit. Vorn steht das **Netz**, hinten das **Gerät** (Host). Wo die Grenze liegt, sagen zwei Angaben, die dasselbe bedeuten:
- **Präfixlänge**, z. B. /27: Die ersten 27 Bit gehören zum Netz.
- **Subnetzmaske**: dieselben Bit als vier Zahlen, Netz-Bit sind 1, der Rest ist 0.
**Vom Präfix zur Maske:** Für je 8 Bit schreibst du 255. Was übrig bleibt, ergibt die nächste Zahl, danach kommt nur noch 0:
- 0 Bit → 0, 1 Bit → 128, 2 Bit → 192, 3 Bit → 224
- 4 Bit → 240, 5 Bit → 248, 6 Bit → 252, 7 Bit → 254
Beispiel /27: 27 = 8 + 8 + 8 + 3, also 255.255.255.**224**.
**Zurück:** 255.255.255.240 sind 8 + 8 + 8 + 4 = 28 Bit, also **/28**.
Drei Masken solltest du sofort wissen: 255.0.0.0 ist /8, 255.255.0.0 ist /16 und **255.255.255.0 ist /24**. Die letzte kam in den Prüfungen am häufigsten vor. Bei /20 bleiben nach zwei vollen Zahlen 4 Bit übrig, also 255.255.240.0.
Typischer Fehler: das Präfix selbst in die Maske schreiben, z. B. 255.255.255.27.

### K2 – Netzadresse, Broadcast und Zahl der Geräte (Stufe 3 Anwenden)
Du kannst zu einer IPv4-Adresse mit Präfix oder Maske Netzadresse, Broadcastadresse und die Zahl der nutzbaren Adressen berechnen.

Erklärung:
Stell dir die letzte Zahl in gleich große **Blöcke** geteilt vor. Jeder Block ist ein Netz. Beispiel: 192.168.40.77/27.
1. **Maske:** 255.255.255.224
2. **Blockgröße** = 256 − letzte Zahl der Maske: 256 − 224 = **32**. So viele Adressen hat das Netz.
3. **Netzadresse:** Zähl in Blöcken hoch: 0, 32, 64, 96 … Die 77 liegt zwischen 64 und 96, der Block beginnt also bei 64 → **192.168.40.64**
4. **Broadcastadresse:** eins vor dem nächsten Block, 96 − 1 = 95 → **192.168.40.95**
5. **Nutzbare Adressen:** 32 − 2 = **30**
Die Netzadresse steht für das ganze Netz. Was an die Broadcastadresse geht, bekommen alle Geräte darin. Beide darf kein Gerät haben, deshalb − 2.
**Bei /24** ist die letzte Zahl der Maske 0 und die Blockgröße 256. Es gibt nur einen Block: Netz .0, Broadcast .255, 254 Geräte.
Der Weg gilt ab /24. In den elf Prüfungen kamen nur /24, /25 und /26 vor. Bis /30 gilt immer: Adressen = 2 hoch (32 − Präfix), nutzbar sind zwei weniger.
In 2022F war außerdem die **Hostadresse** verlangt. Es zählte die ganze Adresse oder nur der Geräteteil, hier also 77 − 64 = 13, geschrieben 0.0.0.13.
Typischer Fehler: den nächsten Block genommen. Der Blockanfang ist nie größer als die Zahl in der Adresse.

### K3 – Erste, letzte und vorletzte nutzbare Adresse (Stufe 3 Anwenden)
Du kannst in einem Netz die erste, die letzte und die vorletzte nutzbare Adresse angeben.

Erklärung:
„Nutzbar“ heißt: Ein Gerät darf sie bekommen. „Letzte mögliche Adresse“ meint dasselbe. Du brauchst dafür nur Netz- und Broadcastadresse:
- **erste** = Netzadresse + 1
- **letzte** = Broadcastadresse − 1
- **vorletzte** = Broadcastadresse − 2
Beispiel 10.20.5.32/28:
1. Maske 255.255.255.240, Blockgröße 256 − 240 = 16
2. Der Block beginnt bei 32, der nächste bei 48. Broadcast ist 10.20.5.47.
3. erste **10.20.5.33**, letzte **10.20.5.46**, vorletzte **10.20.5.45**
Bei /24 geht es im Kopf: Broadcast .255, letzte .254, vorletzte .253.
Lies genau, wer welche Adresse bekommt. In 2025F war das Netz mit /26 angegeben. Das **Gateway** (der Router) hatte die letzte Adresse, das neue Gerät die **vorletzte**. In 2025H bekam das neue Gerät selbst die letzte. Schau danach, ob ein anderes Gerät im Netzplan die Adresse schon hat.
Typischer Fehler: aus Gewohnheit .254 oder .253 eintragen, obwohl das Netz kleiner als /24 ist. Oder die Broadcastadresse als „letzte“ nehmen.

### K4 – Liegen zwei Geräte im selben Netz? (Stufe 3 Anwenden)
Du kannst prüfen und begründen, ob zwei Geräte im selben Netz liegen und sich direkt erreichen.

Erklärung:
Geräte im **selben Netz** erreichen sich direkt. In ein anderes Netz geht es nur über einen **Router**.
So prüfst du:
1. Bestimm für beide Geräte die **Netzadresse**, mit derselben Maske.
2. Vergleich sie. Gleich heißt: selbes Netz.
Beispiel mit /26: PC 192.168.7.50 und Drucker 192.168.7.70. Die Blockgröße ist 256 − 192 = 64.
- 50 liegt im Block 0 bis 63 → Netz 192.168.7.0
- 70 liegt im Block 64 bis 127 → Netz 192.168.7.64
Die Antwort mit Begründung: „Nein. Der PC liegt im Netz 192.168.7.0/26, der Drucker im Netz 192.168.7.64/26.“ Mit /24 wären beide im selben Netz. Ob die Zahlen nah beieinander sind, sagt also nichts.
**Das gilt auch für das Standardgateway:** Es muss im selben Netz liegen wie das Gerät, sonst kommt das Gerät nicht hinaus.
In 2026F stand in einer Fehlertabelle, dass die Adresse nicht in der richtigen **Range** liegt, also nicht im Adressbereich des Netzes. Prüfen kannst du das mit `ipconfig`, beheben mit einer passenden Adresse.
Typischer Fehler: nur „verschiedene Netze“ schreiben. Die Begründung sind die beiden Netzadressen.

### K5 – Formular ausfüllen und freie Adresse wählen (Stufe 3 Anwenden · in der Prüfung vorgegeben: Netz mit Präfix und Adresse des Routers)
Du kannst eine freie Adresse außerhalb des DHCP-Bereichs wählen und IP-Adresse, Subnetzmaske und Standardgateway in ein Formular eintragen.

Erklärung:
Beispiel: Netz 10.30.1.0/24, DHCP-Bereich 10.30.1.50 bis 10.30.1.200, Router 10.30.1.1. Ein Etikettendrucker soll eine feste Adresse bekommen.
- **Option** „Folgende IP-Adresse verwenden“ markieren. In der Lösung zu 2024H steht das ausdrücklich dabei.
- **IP-Adresse:** eine freie, z. B. 10.30.1.20
- **Subnetzmaske:** aus dem Präfix, 255.255.255.0
- **Standardgateway:** die Adresse des **Routers**, 10.30.1.1. Dorthin schickt das Gerät alles, was nicht für das eigene Netz ist.
Frei ist eine Adresse, wenn sie
- im richtigen Netz liegt und nicht Netz- oder Broadcastadresse ist,
- noch keinem Gerät gehört, auch nicht dem Router,
- **außerhalb des DHCP-Bereichs** liegt. Aus diesem Bereich verteilt der DHCP-Server Adressen. Er könnte dieselbe noch einmal vergeben, dann gibt es einen **Adresskonflikt**.
Hier gehen also .2 bis .49 und .201 bis .254. Jede davon zählt.
Echte Formulare haben oft noch ein Feld **DNS-Server** (er macht aus Namen Adressen). In den Prüfungen fehlte es. Danach trägst du Adresse, Maske, Gateway, DNS-Server und Netzwerkdose in die Netzwerkdokumentation ein, damit niemand die Adresse noch einmal vergibt.
In eine **Netzwerkdokumentation** gehören: Netzplan, Liste der IP-Adressen und Gerätenamen, Belegung von Dosen und Patchfeld, Ansprechpartner. Der **physische Plan** zeigt Geräte, Kabel und Räume. Der **logische Plan** zeigt Netze, Adressen und Verbindungen.
Typischer Fehler: beim Gateway die eigene Adresse eintragen oder den Router selbst als „freie“ Adresse nehmen.

### K6 – Feste Adresse oder DHCP? (Stufe 4 Beurteilen)
Du kannst begründen, welche Geräte eine feste IP-Adresse bekommen und welche ihre Adresse per DHCP beziehen.

Erklärung:
- **Statisch:** Jemand trägt die Adresse von Hand am Gerät ein. Sie bleibt gleich.
- **DHCP:** Ein DHCP-Server teilt dem Gerät Adresse, Maske und Gateway automatisch zu. Die Adresse kann später eine andere sein.
Die Frage zum Entscheiden: **Muss jemand das Gerät immer unter derselben Adresse finden?**
- **Ja → feste Adresse:** Server, Netzwerkdrucker, Router, Access Point und Rechner, die aus der Ferne gewartet werden. Bekäme der Drucker plötzlich eine andere Adresse, fänden ihn die PCs nicht mehr.
- **Nein → DHCP:** Arbeitsplätze, Notebooks, Smartphones, Gäste. Das spart Arbeit, es gibt keine Tippfehler und keine doppelten Adressen. Eine Änderung machst du nur einmal am Server.
Es gibt auch einen Mittelweg, die **DHCP-Reservierung**: Der Server gibt einem bestimmten Gerät immer dieselbe Adresse. Am Gerät bleibt „automatisch“ eingestellt.
In 2024H stand der Grund schon in der Aufgabe: statisch, um eine spätere Fernwartung zu vereinfachen. Eine eigene Aufgabe dazu gab es noch nicht.
Typischer Fehler: „Feste Adressen sind sicherer.“ Der Grund ist, dass das Gerät immer unter derselben Adresse erreichbar ist.

### K7 – Private Adressen und das Internet (Stufe 2 Verstehen)
Du kannst private IPv4-Adressen erkennen und beschreiben, wie sie sich zur Erreichbarkeit im Internet verhalten.

Erklärung:
Drei Bereiche sind für **private Netze** reserviert:
- **10.0.0.0/8:** alles, was mit 10. beginnt
- **172.16.0.0/12:** 172.16.0.0 bis 172.31.255.255
- **192.168.0.0/16:** alles, was mit 192.168. beginnt
Jeder darf sie im eigenen Netz benutzen, ohne zu fragen. Millionen Haushalte haben dieselben Adressen. Deshalb leiten die Router im Internet sie **nicht weiter** (sie werden nicht geroutet).
Der Satz für die Prüfung (2026F, 2 Punkte): „Das sind private IP-Adressen. Sie werden nur im lokalen Netz verwendet und im Internet nicht geroutet. Die Geräte sind deshalb aus dem Internet nicht öffentlich erreichbar.“
**Hinaus kommen die Geräte trotzdem:** Der Router ersetzt die private Absenderadresse durch seine eigene öffentliche. Das heißt **NAT**. Teilen sich viele Geräte eine öffentliche Adresse, unterscheidet er sie über Portnummern (**PAT**).
Typische Fehler:
- 172.40.1.1 für privat halten. Beim mittleren Bereich zählt auch die zweite Zahl, sie liegt zwischen 16 und 31.
- „Statisch“ mit „öffentlich“ verwechseln. In 2026F stand „statisch“ in der Tabelle, privat waren die Adressen trotzdem.

### K8 – Netz in gleich große Teilnetze teilen (Stufe 3 Anwenden)
Du kannst ein IPv4-Netz in gleich große Teilnetze teilen und für jedes Netzadresse, Broadcastadresse und nutzbare Adressen angeben.

Erklärung:
Ein großes Netz wird oft aufgeteilt, z. B. eines je Abteilung. Dafür **leihst** du Bit vom Geräteteil:
- 1 Bit mehr im Präfix → 2 Teilnetze
- 2 Bit mehr → 4 Teilnetze
- 3 Bit mehr → 8 Teilnetze
Jedes Bit verdoppelt die Zahl der Netze und halbiert ihre Größe.
Beispiel: 192.168.10.0/24 soll **4** Teilnetze bekommen.
1. 4 = 2², also 2 Bit mehr: Aus /24 wird **/26**, Maske 255.255.255.192.
2. Blockgröße: 256 ÷ 4 = **64** Adressen je Teilnetz.
3. Die Netze beginnen bei 0, 64, 128 und 192.
- Netz 1: 192.168.10.0, Broadcast .63, nutzbar .1 bis .62
- Netz 2: 192.168.10.64, Broadcast .127, nutzbar .65 bis .126
- Netz 3: 192.168.10.128, Broadcast .191, nutzbar .129 bis .190
- Netz 4: 192.168.10.192, Broadcast .255, nutzbar .193 bis .254
Je Teilnetz sind 64 − 2 = **62** Geräte möglich.
**Andersherum:** Jedes Teilnetz soll 50 Geräte fassen. 50 + 2 = 52, die nächste Zweierpotenz ist 64. Also /26.
Für IPv4 war das Aufteilen in den elf Prüfungen noch nie verlangt. Für IPv6 fragte 2022H die Zahl der Teilnetze.
Typischer Fehler: die Zahl der Teilnetze nicht auf eine Zweierpotenz aufrunden. Für 5 Teilnetze brauchst du 3 Bit, also 8 Teilnetze.

## Lehrnotiz: IPv4 rechnen und eintragen: Maske, Netz, freie Adresse

**Aufteilung:**
- Rechnen: K1, K2, K3 – erst mit /24, dann mit /25 und /26, zuletzt mit /27 und /28; danach ist eine Pause möglich
- Aufteilen: K8, erst in 2 und 4, dann in 8 Teilnetze
- Prüfen und eintragen: K4, K5
- Kurzes Wissen: K6, K7
- Zum Schluss ein kleiner Netzplan mit Router, zwei Geräten und DHCP-Bereich: Ich berechne das Netz, trage ein neues Gerät ein und begründe

**Schon geprüft:** In 5 von 11 Prüfungen, zusammen 18 Punkte: 2022F 3 (K2), 2024H 4 (K5, K1), 2025F 2 (K3), 2025H 3 (K3, K5, K1), 2026F 6 (K1 und K2 mit 4, K7 mit 2 Punkten). Dazu gehört in 2026F eine Zeile einer Fehlertabelle zu K4. K6 war noch nie eine eigene Aufgabe, steht aber mit „IP-Adressen, DHCP“ im Katalog. K8 (ein Netz aufteilen) war für IPv4 noch nie verlangt.

**Kerngedanken:**
- Es gibt nur einen Rechenweg: Maske, Blockgröße, Blockanfang, Blockende. Bleib dabei und mische nicht mit dem Weg über Binärzahlen und bitweises UND. Wenn ich frage, warum er stimmt: Die Blockgröße ist der Stellenwert des letzten Netz-Bits.
- Bei /24 fällt fast alles weg, weil es nur einen Block gibt. In drei der fünf Aufgaben zum Rechnen und Eintragen ging es um ein /24-Netz, in den beiden anderen um /25 und /26. Der übliche Fehler dort ist, wie bei /24 zu antworten.
- Netz- und Broadcastadresse enden nur bei /24 und größeren Netzen zuverlässig auf .0 und .255. Bei kleineren Netzen, also ab /25, liegen sie an den Blockgrenzen.
- Ein /24-Netz hat 254 nutzbare Adressen, auch der Router braucht eine davon.
- Der Weg wird hier nur für die letzte Zahl geübt. Kürzere Präfixe wie /16 oder /20 braucht man für die Maske und für private Bereiche, nicht für Blockgrenzen.
- Was DHCP genau vergibt und was 169.254.x.x bedeutet, gehört zum Thema DHCP und ARP, Testbefehle zum Thema Netzwerkfehler. Ein Netz in Teilnetze aufteilen wurde nie verlangt und steht im Nachschlagewerk.
- K8: Jedes geliehene Bit verdoppelt die Zahl der Teilnetze und halbiert ihre Größe. Danach gilt für jedes Teilnetz derselbe Weg wie in K2.

**So fragt die IHK:**
- 2022F, 3 Punkte, „angeben“: Konsolenausgabe mit IPv4-Adresse, Maske 255.255.255.0 und Gateway. Drei vorgedruckte Zeilen: Netzadresse, Hostadresse, Broadcastadresse, je 1 Punkt. Als Hostadresse zählte die ganze Adresse oder nur der Geräteteil mit Nullen davor.
- 2024H, 4 Punkte, „markieren bzw. anpassen“: Vorgaben des Administrators in einer Tabelle (Netz mit /24, DHCP-Bereich ab .20 bis zum Ende, Router .1) und eine gezeichnete Eingabemaske mit zwei Optionsfeldern und drei leeren Adressfeldern. Verlangt: Option umstellen, freie Adresse vor dem DHCP-Bereich (jede zulässige zählt), Maske, Gateway.
- 2025F, 2 Punkte, „ergänzen“: Grafik mit der Netzadresse und /26, zwei PCs mit Adresse und ein Gerät mit leerer Linie. Das Gateway hat die letzte mögliche Adresse, das Gerät soll die vorletzte bekommen.
- 2025H, 3 Punkte, „konfigurieren“: Netzplan mit Router, Switch, PC und einem weiteren Gerät, alle Adressen mit /24. Ein neues Gerät soll mit allen sprechen können und die letzte mögliche Adresse bekommen. Formular mit IP-Adresse, Maske und Standard-Gateway.
- 2026F, 4 Punkte, „errechnen“: eine Adresse mit /25, dazu vier Linien: Subnetzmaske, Anzahl nutzbarer IP-Adressen, Netzadresse, Broadcast-Adresse. Sonst kein Material.
- 2026F, 2 Punkte, „beschreiben“, vier Zeilen: Tabelle mit drei Geräten und ihren statischen Adressen aus einem privaten /24-Netz. Gefragt ist, wie sich die Adressen zur öffentlichen Erreichbarkeit im Internet verhalten.
- 2026F, Teil einer Tabelle mit fünf Fehlern: Zu „Netzwerkadresse nicht in der richtigen Range“ sind eine Überprüfung und eine Behebung anzugeben (Thema Netzwerkfehler).
- K8 hat keine echte Aufgabe. Denkbar: ein /24-Netz in 2, 4 oder 8 Teilnetze teilen, neues Präfix und Maske nennen und für ein Teilnetz Netzadresse, Broadcast und nutzbare Adressen angeben.

**Fallen:**
- Bei /25 und /26 wie bei /24 antworten: 255.255.255.0, 254 Geräte, Broadcast .255.
- Die Blockgröße als letzte Zahl der Maske eintragen, z. B. 255.255.255.64 statt 255.255.255.192.
- Die zwei nicht nutzbaren Adressen nicht abziehen.
- Bei „vorletzte“ die letzte eintragen oder bei „letzte“ die Broadcastadresse.
- Im Formular die Option nicht umstellen.
- Eine Adresse wählen, die im DHCP-Bereich liegt oder schon dem Router gehört.
- Bei „selbes Netz?“ nur Ja oder Nein sagen, ohne die beiden Netzadressen.
- Bei privaten Adressen schreiben, die Geräte hätten kein Internet. Sie sind nur von außen nicht direkt erreichbar.
- Beim Aufteilen die Zahl der Teilnetze nicht auf eine Zweierpotenz aufgerundet.

**Antwort bewerten:**
- Beim Rechnen zählt jedes Feld für sich. Ein Folgefehler aus einer falschen Maske ist ein Fehler, nicht vier: Zeig mir, wo er entstanden ist.
- Bei der freien Adresse jede zulässige gelten lassen, nicht nur die aus deinem Beispiel.
- Bei privaten Adressen müssen zwei Dinge dastehen: „privat“ oder „nur im lokalen Netz“ und „im Internet nicht geroutet, also nicht erreichbar“.
