Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Netzwerk › Adressen › IPv6: Adressen lesen, kürzen und vergeben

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

## Stoff: IPv6: Adressen lesen, kürzen und vergeben

Ziel: IPv6-Adressen ausschreiben, kürzen und zerlegen, Geräten in einem Netz Adressen geben, fe80, fd, ff und ::1 erklären und IPv6 mit IPv4 vergleichen.

Das muss ich können:

### K1 – Aufbau: 128 Bit, acht Blöcke, hexadezimal (Stufe 1 Wiedergeben)
Du kannst Länge und Aufbau einer IPv6-Adresse nennen und die Hexadezimalziffern darin lesen.

Erklärung:
Eine IPv6-Adresse ist **128 Bit** lang, z. B. `2001:0db8:0041:0007:0000:0000:0000:00c5`.
- Sie hat **acht Blöcke**, getrennt durch Doppelpunkte.
- Jeder Block hat **vier Hexadezimalziffern**.
**Hexadezimal** heißt: Es gibt 16 Ziffern statt zehn. Nach der 9 geht es mit Buchstaben weiter: a steht für 10, b für 11, c für 12, d für 13, e für 14, f für 15. Beim Hochzählen kommt nach 9 also a, und nach f kommt 10. Große und kleine Buchstaben bedeuten dasselbe.
Eine Ziffer steht für **4 Bit**, denn 4 Bit haben genau 16 Werte. Damit kannst du zählen:
- ein Block: 4 × 4 Bit = **16 Bit**
- vier Blöcke: 4 × 16 Bit = **64 Bit**, die halbe Adresse
- acht Blöcke: 8 × 16 Bit = **128 Bit**
Mehr brauchst du nicht. In den elf Prüfungen musste niemand eine IPv6-Adresse in Dezimalzahlen umrechnen. Es ging immer ums Lesen, Auffüllen und Abzählen.
Typischer Fehler: 8 Bit je Block annehmen wie bei IPv4. Oder einen Block mit g oder h für gültig halten, die Ziffern enden bei f.

### K2 – Kürzen und ausschreiben (Stufe 3 Anwenden)
Du kannst eine IPv6-Adresse kürzen und eine gekürzte Adresse vollständig ausschreiben.

Erklärung:
**Ausschreiben** war bisher gefragt. Beispiel: `fe80::1c:20ff:fe3a:9`
1. Zähl die sichtbaren Blöcke: fe80, 1c, 20ff, fe3a, 9. Das sind fünf.
2. Für `::` fehlen 8 − 5 = 3 Blöcke, alle `0000`.
3. Füll jeden Block **vorn** mit Nullen auf vier Ziffern auf.
Ergebnis: `fe80:0000:0000:0000:001c:20ff:fe3a:0009`
**Kürzen** geht umgekehrt. Beispiel: `2001:0db8:0041:0007:0000:0000:0000:00c5`
1. Lass in jedem Block die **führenden Nullen** weg: `0041` wird `41`, `0000` wird `0`.
2. Ersetz die **längste Folge** von Nullblöcken durch `::`.
Ergebnis: `2001:db8:41:7::c5`
Regeln dazu:
- `::` steht nur **einmal** in der Adresse. Sonst weiß niemand, wie viele Nullblöcke an welche Stelle gehören.
- Nullen **hinten** im Block bleiben: `0a50` wird `a50`, nicht `a5`.
- Ein einzelner Nullblock bleibt `0`. Sind zwei Folgen gleich lang, kürzt man die erste.
„Ungekürzt“ heißt in der Prüfung: alle acht Blöcke, jeder mit vier Ziffern. In 2024F gab es dafür 2 Punkte.
Typischer Fehler: hinten statt vorn aufgefüllt, also `1c00` statt `001c`.

### K3 – Präfix, Teilnetz-ID, Interface-Identifier (Stufe 3 Anwenden)
Du kannst in einer IPv6-Adresse Standortpräfix, Teilnetz-ID und Interface-Identifier ablesen und die Präfixlänge angeben.

Erklärung:
Die Zahl hinter dem Schrägstrich ist die **Präfixlänge**: So viele Bit gehören zum Netz. Üblich ist **/64**. Dann sind die ersten vier Blöcke das Netz und die letzten vier das Gerät.
Beispiel `2001:db8:41:7::c5/64`. Schreib die Adresse zuerst **ganz aus**, dann zähl Blöcke ab:
- **Standortpräfix**, 48 Bit, Block 1 bis 3: `2001:0db8:0041`. Das bekommt der Betrieb von seinem Internetanbieter.
- **Teilnetz-ID**, 16 Bit, Block 4: `0007`. Damit nummeriert der Betrieb seine eigenen Netze.
- **Interface-Identifier**, 64 Bit, Block 5 bis 8: `0000:0000:0000:00c5`. Er steht für die Netzwerkkarte des Geräts.
Standortpräfix und Teilnetz-ID zusammen sind das **Präfix**, also das Netz.
In 2022H standen die 48 und 16 Bit in der Aufgabe. Verlangt war „ungekürzt“, also vier Ziffern je Block. Für jeden der zwei Teile gab es 2 Punkte.
In 2024F stand eine fe80-Adresse ohne Schrägstrich da, wie bei Windows üblich. Die Präfixlänge ist dort trotzdem **64**, und der Interface-Identifier sind die letzten vier Blöcke.
Typischer Fehler: in der gekürzten Adresse abzählen. Wo `::` steht, fehlen Blöcke.

### K4 – Wie viele Teilnetze sind möglich? (Stufe 3 Anwenden)
Du kannst aus der Länge der Teilnetz-ID angeben, wie viele Teilnetze möglich sind.

Erklärung:
Jedes Teilnetz bekommt eine eigene Nummer, die Teilnetz-ID. Es gibt also so viele Teilnetze, wie es verschiedene Nummern gibt. Mit n Bit sind das 2ⁿ:
- Teilnetz-ID mit **16 Bit**: 2¹⁶ = 65.536 Teilnetze
- Teilnetz-ID mit 8 Bit: 2⁸ = 256 Teilnetze
Steht die Länge der Teilnetz-ID nicht da, ziehst du ab: Der Betrieb hat ein /48-Präfix, seine Netze sind /64. Dazwischen liegen 64 − 48 = 16 Bit.
In 2022H reichte als Antwort **2^16**, ausrechnen musste man nichts. Dafür gab es 2 Punkte.
Typische Fehler:
- 16 hinschreiben. Das ist die Zahl der Bit, nicht der Teilnetze.
- 2⁶⁴ hinschreiben. So viele Adressen hat ein **einzelnes** /64-Netz.

### K5 – Adressen und Gateway im Netz vergeben (Stufe 3 Anwenden · in der Prüfung vorgegeben: Netzplan mit der Adresse des Routers)
Du kannst allen Geräten eines /64-Netzes eine passende IPv6-Adresse und das Standardgateway geben.

Erklärung:
Alle Geräte im selben Netz haben **dieselben ersten vier Blöcke**. Nur hinten unterscheiden sie sich. Beispiel für das Netz `2001:db8:41:7::/64`:
- Router: `2001:db8:41:7::1/64`
- Switch: `2001:db8:41:7::2/64`, Gateway `2001:db8:41:7::1`
- PC: `2001:db8:41:7::10/64`, Gateway `2001:db8:41:7::1`
- Drucker: `2001:db8:41:7::11/64`, Gateway `2001:db8:41:7::1`
Darauf achtest du:
- Schreib die vorderen Blöcke genau vom Router ab und häng **/64** an.
- Jede Adresse gibt es nur **einmal**.
- **Gateway** ist bei jedem Gerät die Adresse des **Routers**. Auch der **Switch** braucht eins, wenn man ihn aus einem anderen Teilnetz warten will. Ohne Gateway bleibt ein Gerät auf sein eigenes Netz beschränkt.
- **Netzwerkgeräte** leiten Daten weiter, z. B. Router, Switch und Access Point. **Endgeräte** senden und empfangen sie, z. B. PC, Drucker, Sensor oder Steuerung. Gib beiden getrennte Bereiche, z. B. ab ::1 und ab ::10. In 2022H war das ausdrücklich verlangt.
Zähl hinten einfach weiter: ::10, ::11, ::12. Auch das sind gültige Hexadezimalzahlen, umrechnen musst du nichts. Andere passende Adressen zählen genauso. In der Lösung zu 2022H steht auch das Gateway mit /64.
Typischer Fehler: im vierten Block weiterzählen, z. B. `2001:db8:41:8::1`. Das ist ein anderes Netz.

### K6 – Link-Local-Adresse fe80 und Loopback ::1 (Stufe 2 Verstehen)
Du kannst erklären, woher eine Adresse mit fe80 kommt und wo sie gilt, und die Loopback-Adresse ::1 angeben.

Erklärung:
**fe80::…** ist eine **Link-Local-Adresse**. Windows nennt sie „Verbindungslokale IPv6-Adresse“.
- Jedes Gerät mit eingeschaltetem IPv6 gibt sie sich **automatisch selbst**. Es braucht dafür keinen Router, keinen DHCP-Server und keine Einstellung von Hand.
- Sie gilt nur im **eigenen Netz**. Router leiten sie nicht weiter.
Danach wurde zweimal gefragt, mit je 2 Punkten: Warum steht da eine Adresse, die niemand eingetragen hat? Antwort: „Das ist eine **Link-Local-Adresse**. Der Rechner hat sie sich **automatisch selbst zugewiesen**, unabhängig vom Netz.“ Nenn also Adressart und Herkunft.
Sie ist kein Zeichen für einen Fehler. Das Gerät behält sie auch, wenn es zusätzlich eine weltweit gültige Adresse hat. Solche globalen Adressen beginnen mit 2 oder 3.
Ein `%5` am Ende ist bei Windows die Nummer der Netzwerkkarte, kein Teil der Adresse.
**::1** ist die **Loopback-Adresse**. Damit spricht ein Gerät sich selbst an, wie bei IPv4 mit 127.0.0.1. Mit `ping ::1` prüfst du, ob IPv6 auf dem eigenen Gerät läuft. In 2022H war dieser Befehl verlangt und dazu `ping` mit der Adresse des Gateways.
Typischer Fehler: „vom DHCP-Server zugewiesen“ schreiben.

### K7 – IPv4 und IPv6 vergleichen (Stufe 2 Verstehen)
Du kannst Unterschiede zwischen IPv4 und IPv6 beschreiben und Vorteile von IPv6 nennen.

Erklärung:
In 2026F waren zwei Unterschiede zu **beschreiben**, zusammen 4 Punkte. Nenn immer **beide Seiten**:
- **Länge:** IPv4-Adressen haben 32 Bit, IPv6-Adressen 128 Bit. Deshalb gibt es bei IPv6 fast unbegrenzt viele.
- **Schreibweise:** IPv4 dezimal mit Punkten, z. B. `10.4.0.9`. IPv6 hexadezimal mit Doppelpunkten, z. B. `2001:db8:41:7::9`.
- **Vergabe:** IPv4 von Hand oder per DHCP. Bei IPv6 kann sich ein Gerät seine Adresse zusätzlich selbst bilden. Der Router teilt nur das Präfix mit. Das heißt **SLAAC**. Von Hand und per Server (DHCPv6) geht es auch bei IPv6.
- **Header**, also der Kopf jedes Pakets: Bei IPv4 hat er mehr Felder und ist nicht immer gleich lang. Bei IPv6 ist er einfacher aufgebaut und immer gleich lang, Router können Pakete schneller verarbeiten.
**Vorteile von IPv6**, z. B. für viele kleine vernetzte Geräte (IoT). In 2022H reichten zwei Stichworte:
- fast unbegrenzt viele Adressen
- jedes Gerät kann eine weltweit erreichbare Adresse bekommen
- schlankerer Header
- Sicherheit wie die Verschlüsselung mit **IPsec** ist besser integriert
Typischer Fehler: nur eine Seite nennen, z. B. „IPv6 ist länger“. Schreib: „IPv4-Adressen haben 32 Bit, IPv6-Adressen 128 Bit.“

### K8 – Beides zusammen: Dual Stack und Tunnel (Stufe 2 Verstehen)
Du kannst eine Möglichkeit erläutern, IPv4 und IPv6 gemeinsam zu betreiben.

Erklärung:
Ein Gerät, das nur IPv4 kann, versteht keine IPv6-Pakete. Umgekehrt ist es genauso. Es gibt zwei übliche Wege, beide zusammen zu betreiben:
- **Dual Stack:** Jedes Gerät bekommt **eine IPv4- und eine IPv6-Adresse** und beherrscht beide Protokolle. Je nach Ziel nimmt es das passende. „Dual“ heißt doppelt.
- **Tunnel:** IPv6-Pakete werden **in IPv4-Pakete verpackt** (oder umgekehrt) und am anderen Ende wieder ausgepackt. So kommen sie durch ein Netz, das nur das andere Protokoll kann. Ein Beispiel ist 6to4.
Wann was? Soll ein Gerät mit IPv4-Geräten **und** mit IPv6-Geräten sprechen, nimmst du Dual Stack. Es muss dafür beide Protokolle können. Haben zwei Standorte IPv6 und die Strecke dazwischen kann nur IPv4, brauchst du einen Tunnel.
In 2026F reichte **eine** Möglichkeit, dafür gab es 3 Punkte. „Erläutern“ heißt: Name, wie es funktioniert und was es bringt. Beispiel: „Dual Stack: Jedes Gerät hat eine IPv4- und eine IPv6-Adresse. Es kann deshalb mit beiden Protokollen kommunizieren.“
Typische Fehler:
- Nur das Stichwort „Dual Stack“ hinschreiben.
- Behaupten, der Tunnel übersetze IPv6 in IPv4. Er verpackt das Paket nur, es bleibt unverändert.

### K9 – Unique-Local- und Multicast-Adressen (Stufe 2 Verstehen)
Du kannst am Anfang einer IPv6-Adresse erkennen, ob sie global, link-lokal, eine Unique-Local-Adresse oder eine Multicast-Adresse ist.

Erklärung:
Bei IPv6 verrät der Anfang die Art der Adresse:
- **2 oder 3 am Anfang** → **globale Adresse**, weltweit gültig und im Internet erreichbar.
- **fe80** → **Link-Local**, gilt nur im eigenen Netz.
- **fd** → **Unique-Local-Adresse** (ULA), genauer der Bereich fc00::/7. Sie gilt nur **innerhalb der Firma** und wird im Internet nicht weitergeleitet. Das entspricht den privaten Adressen bei IPv4. Anders als Link-Local kommt sie über die Router der Firma in andere Teilnetze.
- **ff** → **Multicast**. Die Nachricht geht an eine **Gruppe** von Geräten. `ff02::1` erreicht alle Geräte im eigenen Netz, `ff02::2` alle Router dort.
- **::1** → Loopback, das Gerät selbst.
IPv6 kennt **keinen Broadcast**. Was bei IPv4 an alle geht, läuft hier über Multicast.
Beispiel: `fd12:3456:789a:1::20` beginnt mit fd, ist also eine Unique-Local-Adresse. Ein Drucker mit dieser Adresse ist in der ganzen Firma erreichbar, aus dem Internet nicht.
Gefragt waren in den elf Prüfungen nur Link-Local, Loopback und globale Adressen.
Typischer Fehler: fe80 und fd verwechseln. fe80 bleibt im eigenen Netz, fd in der eigenen Firma.

## Lehrnotiz: IPv6: Adressen lesen, kürzen und vergeben

**Hinweis aus dem Lernplan:** Im Lehrbuch stimmt zweierlei nicht. Der IPv6-Grundkopf hat zwar fest 40 Byte, dahinter können aber Erweiterungsheader folgen. Und ::ffff:10.0.1.1 heißt hexadezimal ::ffff:a00:101, nicht ::ffff:a011.

**Aufteilung:**
- Lesen und schreiben: K1, K2 – K2 so lange, bis drei verschiedene Adressen fehlerfrei ausgeschrieben sind
- Zerlegen: K3, K4 – danach ist eine Pause möglich
- Im Netz: K5, K6, K9
- In Sätzen erklären: K7, K8
- Zum Schluss eine Konsolenausgabe mit fe80-Adresse und ein kleiner Netzplan mit Router, Switch und zwei Geräten, an denen ich alles übe

**Schon geprüft:** In 4 von 11 Prüfungen, zusammen 30 Punkte: 2022F 2 (K6), 2022H 16 (K7 2, K3 4, K4 2, K5 6, K6 2), 2024F 5 (K1, K2, K3), 2026F 7 (K7 4, K8 3). Dazu in 2022H 2 Punkte für zwei ping-Befehle, die zum Thema Netzwerkfehler gehören. Alle Aussagen außer K9 (Unique Local, Multicast) kamen vor.

**Kerngedanken:**
- Eine Hexadezimalziffer sind 4 Bit. Daraus folgt alles Zählen: ein Block 16 Bit, vier Blöcke 64, acht Blöcke 128. Mehr Hexadezimal braucht dieses Thema nicht. Umrechnen in Dezimalzahlen kam nie vor.
- Gekürzt und ungekürzt ist dieselbe Adresse. Vor jedem Zerlegen erst ausschreiben, denn hinter `::` können beliebig viele Blöcke stecken.
- Das Kürzen folgt einer Norm (RFC 5952): längste Folge zuerst, bei gleicher Länge die erste, Buchstaben klein. Schreibt jemand Großbuchstaben oder kürzt nur teilweise, ist die Adresse trotzdem gültig.
- Ein Gerät hat meist zwei Arten von Adressen zugleich: link-lokal für das eigene Netz und global für alles andere. Für die Wartung aus einem anderen Teilnetz zählt nur die globale.
- Der Präfixbereich für Link-Local ist genau genommen fe80::/10, benutzt wird fe80::/64. Nur erwähnen, wenn ich frage. In der Lösung zu 2024F steht 64.
- „Schnellere Übertragung durch schlankeren Header“ steht so in der Lösung zu 2026F. Genau genommen ist der Grundkopf sogar länger als bei IPv4 (40 statt 20 Byte), aber einfacher aufgebaut, deshalb haben die Router weniger Arbeit.
- IPsec gibt es auch für IPv4. In der Lösung zu 2022H steht „verbesserte Integration“, so gebe ich es wieder.
- Bei SLAAC liefert der Router nur das Präfix, die Adresse bildet das Gerät selbst. Der Ablauf im Einzelnen gehört nicht hierher, ebenso die Bildung aus der MAC-Adresse.
- K9: fd bleibt in der Firma, fe80 im eigenen Netz, ff geht an eine Gruppe. Einen Broadcast gibt es bei IPv6 nicht.

**So fragt die IHK:**
- 2022F, 2 Punkte, „beschreiben“, drei Zeilen: Konsolenausgabe eines Rechners ohne Netzwerkzugriff, darin eine verbindungslokale IPv6-Adresse. Gefragt ist die Herkunft dieser Adresse. Lösung: link-lokal, vom Rechner unabhängig vom Netz selbst zugewiesen.
- 2022H, sechs Teilaufgaben zu einer IPv6-Testumgebung mit Automatisierungsgeräten: zwei technologische Vorteile gegenüber IPv4 nennen (2); in einer gekürzten /64-Adresse Standortpräfix (48 Bit) und Teilnetz-ID (16 Bit) ungekürzt angeben (4, je Teil 2); Zahl der möglichen Teilnetze (2, „2^16“ genügt); Netzplan mit Router, Switch und drei Geräten, einige Adressen vorgegeben, die übrigen Adressen und alle Gateways eintragen (6, andere Lösungen möglich); Befehle für Loopback und Gateway (2, Thema Netzwerkfehler); Grund und Adressart einer fe80-Adresse aus `ip addr` (2).
- 2024F, 5 Punkte, „nennen“: Bildschirmausgabe mit einer fe80-Adresse ohne Präfixlänge. Vier Antwortbereiche: Länge in Bit (1), ungekürzte Darstellung (2), Präfixlänge (1), Interface-Identifier (1).
- 2026F, 4 Punkte, „beschreiben“, sechs Zeilen: zwei Unterschiede zwischen den Protokollen IPv4 und IPv6. Die Lösung nennt Adresslänge, Adressraum, Schreibweise, automatische Konfiguration mit SLAAC und den schlankeren Header, andere sind möglich.
- 2026F, 3 Punkte, „erläutern“, fünf Zeilen: eine Möglichkeit, IPv4 und IPv6 kombiniert zu betreiben. Lösung: Dual Stack oder Tunneling, je mit Erklärung.
- K9 hat keine echte Aufgabe. Denkbar: vier oder fünf Adressen ihrer Art zuordnen und sagen, welche aus dem Internet erreichbar ist.

**Fallen:**
- Beim Ausschreiben die sichtbaren Blöcke nicht zählen und zu viele oder zu wenige Nullblöcke einsetzen.
- Kurze Blöcke hinten statt vorn auffüllen, vor allem den letzten.
- Das Standortpräfix mit vier Blöcken angeben. Es sind drei.
- Bei „ungekürzt“ die Teilnetz-ID mit zwei Ziffern schreiben.
- Als Zahl der Teilnetze die Zahl der Bit angeben.
- Das Gateway beim Switch vergessen oder ein Gerät in ein anderes /64-Netz setzen.
- Endgeräte und Netzwerkgeräte durcheinander nummerieren, obwohl die Aufgabe Trennung verlangt.
- Bei fe80 nur „automatisch vergeben“ schreiben, ohne die Adressart zu nennen, wenn danach gefragt ist.
- Beim Vergleich nur eine Seite nennen.
- fe80 und fd verwechselt.

**Antwort bewerten:**
- Ausgeschriebene Adressen Block für Block vergleichen. Ein falscher Block kostet nicht alles: Zeig mir, welcher es ist.
- Bei der Adressvergabe jede Adresse gelten lassen, die im richtigen /64 liegt, nur einmal vorkommt und zur verlangten Trennung passt.
- Bei „beschreiben“ und „erläutern“ ganze Sätze verlangen, beim Vergleich mit beiden Protokollen.
