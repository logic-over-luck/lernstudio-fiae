Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Software und Betriebssystem › Betriebssystem und Server › Betriebssystem einrichten: UEFI, Partition, Dateisystem, Rechte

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

## Stoff: Betriebssystem einrichten: UEFI, Partition, Dateisystem, Rechte

Ziel: Die Schichten eines PCs mit ihrer Funktion nennen, UEFI, Partition, Partitionstabelle und Dateisystem erklären, eine Installation in die richtige Reihenfolge bringen, Rechte auf Freigaben vergeben, Gruppenrichtlinien beschreiben und ein Betriebssystem begründet auswählen.

Das muss ich können:

### K1 – Schichten eines PCs und ihre Funktion (Stufe 2 Verstehen · in der Prüfung vorgegeben: Schalenmodell mit drei Schalen, in der mittleren steht das Betriebssystem)
Du kannst die Schichten über und unter dem Betriebssystem benennen und zu jeder eine Funktion beschreiben.

Erklärung:
Jede Schicht nutzt die Schicht darunter und arbeitet für die darüber. Von oben nach unten:
- **Anwendung**, z. B. eine Textverarbeitung: Damit erstellst du Textdokumente.
- **Betriebssystem**, z. B. Windows: Es startet Programme, verwaltet Dateien, Geräte und Benutzer und bietet die Benutzeroberfläche.
- **UEFI/BIOS:** Es stellt eine einheitliche Schnittstelle zwischen Hardware und Betriebssystem bereit.
- **Hardware**, z. B. Prozessor und SSD: Sie verarbeitet und speichert Daten.
Im **Schalenmodell** liegen die Schichten ineinander wie bei einer Zwiebel: **Außen ist oben, innen ist unten.**
In 2023F stand das Betriebssystem in der mittleren von drei Schalen. Gesucht waren eine Schicht darüber (außen), eine darunter (innen) und je eine Funktion. Unten zählten UEFI/BIOS oder Hardware.
Typischer Fehler: der Anwendung eine Aufgabe des Betriebssystems geben, z. B. „verwaltet Benutzer“. Schreib, was man damit erledigt.

### K2 – BIOS und UEFI: Aufgabe, Unterschied, Einstellungen (Stufe 2 Verstehen)
Du kannst erklären, was BIOS und UEFI beim Einschalten tun, zwei Unterschiede nennen und typische Einstellungen angeben.

Erklärung:
BIOS und UEFI sind **Firmware**: Software, die fest auf dem Mainboard gespeichert ist. UEFI ist der Nachfolger. Viele sagen trotzdem weiter „BIOS“.
Beide tun nach dem Einschalten dasselbe:
1. Hardware prüfen und startklar machen
2. Betriebssystem von einem Datenträger starten
**Das kann UEFI zusätzlich:**
- **Secure Boot:** Es startet nur Startprogramme mit einer vertrauenswürdigen Signatur, also einer digitalen Unterschrift des Herstellers. So kann sich Schadsoftware schwerer vor das Betriebssystem setzen.
- Das Startlaufwerk darf größer als 2 TiB sein.
- Meist gibt es eine grafische Oberfläche mit Maus.
**Typische Einstellungen:** Bootreihenfolge (welcher Datenträger zuerst dran ist), Datum und Uhrzeit, Secure Boot, Passwort, USB-Anschlüsse sperren. Außerdem siehst du dort die Größe des Arbeitsspeichers.
Typischer Fehler: UEFI für einen Teil von Windows halten. Es läuft schon vorher und ist auch auf einem PC ohne Betriebssystem da.

### K3 – Partitionieren und Formatieren (Stufe 2 Verstehen)
Du kannst Partitionieren und Formatieren unterscheiden, die Reihenfolge nennen und sagen, was dabei mit vorhandenen Daten passiert.

Erklärung:
Denk an eine leere Halle:
- **Partitionieren** heißt Wände einziehen: Der Datenträger wird in **Bereiche** aufgeteilt, z. B. einen für das Betriebssystem und einen für Daten. Windows zeigt sie als Laufwerke, z. B. C: und D:.
- **Formatieren** heißt Regale aufstellen: In einer Partition wird ein **Dateisystem** angelegt, z. B. NTFS. Erst dann kann das Betriebssystem dort Dateien speichern.
Also **erst partitionieren, dann formatieren**.
**Vorsicht, Datenverlust:** Wer eine Partition löscht oder formatiert, verliert im Alltag den Zugriff auf die Daten darin. Deshalb vorher sichern. **Sicher gelöscht** sind sie damit aber nicht: Mit Spezialprogrammen kann man sie nach einer Schnellformatierung oft noch lesen.
Vorteil von zwei Partitionen: Du kannst das Betriebssystem neu installieren und lässt die Partition mit den Daten unberührt.
Es bleibt aber **ein** Gerät. Geht es kaputt, sind beide Partitionen weg.
Typischer Fehler: beide Wörter gleich erklären. Sag dazu, was entsteht: Bereiche oder ein Dateisystem.

### K4 – Dateisysteme, Vor- und Nachteil von FAT32 (Stufe 3 Anwenden)
Du kannst FAT32, NTFS, APFS und ext4 ihrem Einsatz zuordnen und einen Vorteil und einen Nachteil von FAT32 nennen.

Erklärung:
Ein **Dateisystem** legt fest, wie Dateien auf dem Datenträger abgelegt und wiedergefunden werden.
- **NTFS:** Windows
- **APFS:** macOS und iOS
- **ext4:** Linux
- **FAT32:** USB-Sticks und Speicherkarten für viele verschiedene Geräte
**Vorteil von FAT32:** Fast alle Betriebssysteme (Windows, macOS, Linux, Android) und Geräte können damit arbeiten.
**Nachteile:**
- Eine einzelne Datei darf höchstens **4 GiB** groß sein, oft kurz „4 GB“. Große Backups passen nicht.
- Es gibt **keine Zugriffsrechte**. Wer den Stick einsteckt, kommt an alle Dateien.
In 2026H war je einer verlangt.
NTFS, APFS und ext4 kennen Rechte und größere Dateien, aber nicht jedes andere System liest sie von sich aus. Für große Dateien an vielen Geräten nimmt man meist **exFAT**.
Typischer Fehler: die 4 GiB auf den ganzen Stick beziehen. Sie gelten **je Datei**. Fünf Dateien mit 3 GiB passen auf einen Stick mit 32 GB.

### K5 – Betriebssystem installieren: die Reihenfolge (Stufe 3 Anwenden)
Du kannst die Schritte einer Betriebssysteminstallation in die richtige Reihenfolge bringen und begründen, warum einer vor dem anderen kommt.

Erklärung:
Bis Schritt 4 braucht jeder Schritt das Ergebnis des vorigen. Danach ist die Reihenfolge sinnvoll, aber nicht zwingend. Das erste Benutzerkonto legst du oft schon bei der Installation an.
**Vorher:** Anforderungen an die Hardware prüfen, vorhandene **Daten sichern**, startfähigen USB-Stick erstellen.
1. **Bootreihenfolge** im UEFI ändern und vom Stick starten. Sonst startet wieder das alte System.
2. **Partitionieren:** Bereiche anlegen
3. **Formatieren:** Dateisystem anlegen
4. Betriebssystem **installieren**
5. **Treiber** (Programme, über die das Betriebssystem ein Gerät anspricht) **und Updates** einspielen. Dann läuft die Hardware richtig, und bekannte Sicherheitslücken sind geschlossen.
6. **Einrichten:** Benutzerkonten und Einstellungen. Für die tägliche Arbeit bekommt jeder ein Konto ohne Adminrechte.
7. **Anwendungen** installieren und alles testen
Schritt 2 und 3 erledigst du meist im Installationsprogramm.
Arten der Installation: **Neuinstallation** (leerer Datenträger, alles neu), **Upgrade** (über das alte System, Programme und Daten bleiben), **Abbild verteilen** (ein fertig eingerichtetes System wird auf viele PCs kopiert).
Typischer Fehler: die Datensicherung vergessen oder zu spät einordnen. Nach dem Partitionieren und Formatieren kommst du an die alten Dateien normal nicht mehr heran.

### K6 – Freigabe einrichten, Zugriffsrechte vergeben (Stufe 3 Anwenden)
Du kannst einen Ordner freigeben, passende Rechte an Gruppen vergeben und bestimmen, was ein Benutzer über das Netz darf.

Erklärung:
Eine **Freigabe** ist ein Ordner oder Drucker, den andere über das Netzwerk nutzen können. Die Rechte legen fest, wer was darf:
- **Lesen:** Dateien öffnen und kopieren
- **Ändern:** zusätzlich bearbeiten, anlegen und löschen
- **Vollzugriff:** zusätzlich die Rechte selbst ändern
Vergib Rechte an **Gruppen**, nicht an einzelne Benutzer. Kommt jemand neu dazu, reicht die Aufnahme in die Gruppe. Jede Gruppe bekommt nur, was sie braucht.
Windows prüft an zwei Stellen:
- **Freigabeberechtigung:** gilt nur beim Zugriff über das Netz
- **NTFS-Berechtigung** des Ordners: gilt immer, auch direkt am Rechner
Über das Netz zählt die **strengere** von beiden. Beispiel: Freigabe „Vollzugriff“, NTFS „Ändern“. Über das Netz darf man Dateien ändern, aber keine Rechte vergeben.
Typischer Fehler: beide Rechte zusammenzählen oder das großzügigere nehmen. Und: Wer lesen darf, kann Dateien auch kopieren.

### K7 – Wozu Gruppenrichtlinien dienen (Stufe 2 Verstehen)
Du kannst beschreiben, wozu Gruppenrichtlinien auf einem Arbeitsplatzrechner eingesetzt werden, und Beispiele nennen.

Erklärung:
Ein Betrieb hat 50 PCs. Niemand will an jedem einzeln die Bildschirmsperre einstellen. Dafür gibt es **Gruppenrichtlinien** (Group Policies). In eine Antwort für 4 Punkte schreibst du am besten alles davon:
- Es sind Vorgaben für **Einstellungen von Computern und Benutzern**.
- Der Administrator legt sie **zentral** fest, für einen oder mehrere Rechner.
- Sie sind im Rechner festgeschrieben. Anwender können sie **nicht ändern**.
- **Beispiele:** Regeln für Passwörter, gesperrte Systemsteuerung, automatische Bildschirmsperre.
So sinngemäß die Lösung zu 2023F. Konkrete Einstellungen zählten dort auch.
Das BSI bietet solche Vorgaben fertig zum Einspielen an. Eine einzelne Sammlung heißt **Gruppenrichtlinienobjekt** (GPO).
Typischer Fehler: Gruppenrichtlinie und Benutzergruppe verwechseln. Über die **Gruppe** bekommt jemand Rechte an Ordnern. Die **Richtlinie** gibt Einstellungen vor.

### K8 – Betriebssystem für einen Zweck auswählen (Stufe 4 Beurteilen)
Du kannst für einen Einsatzzweck ein Betriebssystem wählen und die Wahl mit Programmen, Lizenz und Support begründen.

Erklärung:
Geh vom Fall aus und stell diese Fragen:
1. **Wofür?** Arbeitsplatz: Windows, macOS oder Linux. Server: Windows Server oder Linux. Smartphone und Tablet: Android oder iOS/iPadOS.
2. **Welche Programme** müssen laufen? Gibt es ein nötiges Programm nur für macOS, ist die Wahl entschieden.
3. **Lizenz:** Windows kostet eine Lizenz. Viele Linux-Versionen sind kostenlos. macOS gibt es nur mit Geräten von Apple.
4. **Support:** Gibt es noch Sicherheitsupdates? Ohne sie bleiben neue Lücken offen. Für Windows 10 endete der normale Support im Oktober 2025.
5. **Hardware:** Erfüllt der PC die Anforderungen? Windows 11 verlangt z. B. UEFI mit Secure Boot.
Deine Antwort besteht aus Wahl **und** Grund aus dem Fall: „Linux, weil alle Programme im Browser laufen und so keine Lizenzkosten entstehen.“
Typischer Fehler: „ist am besten“ oder „kennt jeder“. Das ist kein Grund aus dem Fall.

### K9 – GPT statt MBR (Stufe 2 Verstehen)
Du kannst begründen, warum ein großes Laufwerk mit GPT und nicht mit MBR eingerichtet wird.

Erklärung:
Auf jedem Laufwerk steht am Anfang eine **Partitionstabelle**. Sie sagt, wo welche Partition liegt. Beim Einrichten wählst du die Art:
- **MBR** (alt): verwaltet nur Laufwerke bis etwa **2 TiB**. Der Rest bleibt ungenutzt.
- **GPT** (neu): verwaltet **viel größere** Laufwerke und gehört zu **UEFI**.
Beispiel: Ein PC mit UEFI bekommt eine Festplatte mit 8 TB. Mit MBR könntest du nur gut ein Viertel davon nutzen, also nimmst du **GPT**.
Merk dir die Grenze: über 2 TiB immer GPT. Bei neuen PCs nimmst du es auch für kleinere Laufwerke.
Partitionieren nennt der Katalog, MBR und GPT waren noch nie dran.
MBR kennt höchstens **vier** primäre Partitionen.
Typischer Fehler: GPT für ein Dateisystem halten. Das Dateisystem, z. B. NTFS, kommt erst beim Formatieren in die Partition. Mit ChatGPT hat GPT hier auch nichts zu tun.

## Lehrnotiz: Betriebssystem einrichten: UEFI, Partition, Dateisystem, Rechte

**Hinweis aus dem Lernplan:** Rechner härten, Updates und Firewall gehören zum Thema „Systeme und Räume schützen“, der Grundsatz der nötigen Rechte zu „Anmeldung, Passwort und Rechte“, Server und Domäne haben ein eigenes Thema. Pfade und chmod stehen bei der Kommandozeile.

**Aufteilung:**
- Was über und unter dem Betriebssystem liegt: K1, K2 – das Schalenmodell zeichnen lassen, erst dann die Funktionen
- Datenträger: K3, K9, K4 – Partition, Partitionstabelle, Dateisystem, dann FAT32 mit Vorteil und Nachteil frei formulieren lassen
- Installation: K5 – die Schritte durcheinander nennen und ordnen lassen, zu zwei Schritten nach dem Warum fragen. Danach ist eine Pause möglich.
- Verwalten: K6, K7 – erst Rechte an einem Ordner, dann Vorgaben für ganze Rechner, zum Schluss den Unterschied
- Auswählen: K8 – an zwei kurzen Fällen

**Schon geprüft:** In 2 von 11 Prüfungen, zusammen 10 Punkte: 2023F (K1 mit K2 mit 4 Punkten, K7 mit 4 Punkten), 2026H (K4 mit 2 Punkten). K3, K5, K6 und K8 nennt der Katalog, sie kamen noch nicht dran. K9 gehört dort zur Partitionierung, genannt ist es nicht. In 2026H zählte außerdem der Blick ins UEFI als Weg, die Größe des Arbeitsspeichers zu prüfen. Diese Aufgabe gehört zur Hardware.

**Kerngedanken:**
- „Unter dem Betriebssystem“ lässt zwei Antworten zu, UEFI/BIOS und Hardware. Beide zählen, solange die Funktion zur genannten Schicht passt.
- Die Musterlösung beschreibt die Aufgabe des UEFI als einheitliche Schnittstelle. „Prüft die Hardware und startet das Betriebssystem“ ist fachlich genauso richtig. Bring beides bei.
- Drei Dinge, die gern vermischt werden: Der Datenträger ist das Gerät, die Partition ein Bereich darauf, das Dateisystem die Ordnung in diesem Bereich.
- 4 GiB sind etwa 4,29 GB. In der Prüfung zählt „4 GB“ ebenso. Bei Dateien knapp darüber oder darunter nicht spitzfindig werden.
- Grund für die 2 TiB beim alten BIOS ist die alte Partitionstabelle MBR. UEFI nutzt GPT, siehe K9. 2 TiB sind rund 2,2 TB, ein Laufwerk mit 2 TB passt also noch unter die Grenze.
- Nach dem Löschen einer Partition oder einer Schnellformatierung liegen die Daten oft noch auf dem Datenträger, nur nicht mehr erreichbar. Deshalb heißt es „verliert den Zugriff“. Für den Betrieb ist das trotzdem Datenverlust, für den Datenschutz ist es kein sicheres Löschen.
- Ist jemand in mehreren Gruppen, addieren sich die erlaubten Rechte aus den Gruppen. Erst danach vergleicht man Freigabe und NTFS. Nur ansprechen, wenn der Lernende fragt.
- Gruppenrichtlinien brauchen keine Domäne: Auf einem einzelnen Windows-PC gibt es lokale Richtlinien. „Zentral für viele Rechner“ geht mit einer Domäne.

**So fragt die IHK:**
- 2023F, 4 Punkte, „benennen“ und „beschreiben“: Schalenmodell mit drei ineinanderliegenden Ellipsen, in der mittleren steht „Betriebssystem“, die äußere und die innere sind leer. Verlangt sind eine Schicht oberhalb und eine unterhalb, dazu in einer Tabelle je eine Funktion. Beispielhafte Lösung: Textverarbeitung mit Erstellung von Textdokumenten; UEFI/BIOS mit einheitlicher Schnittstelle zwischen Hardware und Betriebssystem oder Hardware mit Verarbeitung und Speicherung von Daten.
- 2023F, 4 Punkte, „beschreiben“, sechs Zeilen: Ein Text des BSI erwähnt fertige Gruppenrichtlinienobjekte für Windows. Gefragt ist, wozu man Gruppenrichtlinien auf einem Arbeitsplatzrechner einsetzen kann. Lösung: Vorgaben für Computer und Benutzer, zentral durch Administratoren, für einen oder mehrere Rechner, durch Anwender nicht änderbar. Konkrete Einstellungen zählen auch, z. B. Passworteinstellungen oder gesperrte Konfigurationsmöglichkeiten.
- 2026H, 2 Punkte, „nennen“, fünf Zeilen: Auf Baustellen mit verschiedenen Betriebssystemen sollen USB-Sticks mit FAT32 zur Datensicherung dienen. Ein Vorteil und ein Nachteil. Nicht amtliche Lösung: läuft fast überall; höchstens 4 GB je Datei, keine Dateirechte.
- Zu K3, K5, K6 und K8 gibt es keine echte Aufgabe. Denkbar sind 2 bis 4 Punkte: zwei Begriffe unterscheiden, Schritte ordnen, eine Rechte-Tabelle ausfüllen, ein Betriebssystem wählen und begründen.

**Fallen:**
- Im Schalenmodell innen und außen vertauschen und die Hardware nach oben setzen.
- Nur die Schichten benennen und die Funktion weglassen. Dafür gibt es eigene Punkte.
- UEFI und BIOS so vergleichen, als starte nur UEFI das Betriebssystem.
- Partitionieren und Formatieren mit denselben Worten erklären.
- GPT für ein Dateisystem halten oder nur mit „ist neuer“ begründen.
- FAT32 „veraltet“ oder „unsicher“ nennen, ohne eine Eigenschaft zu nennen. Oder die 4 GiB auf den ganzen Stick beziehen.
- Bei der Installation die Datensicherung hinter das Partitionieren setzen oder das Formatieren vor das Partitionieren.
- Freigabe- und NTFS-Berechtigung addieren. Oder übersehen, dass direkt am Rechner nur NTFS zählt.
- Bei Gruppenrichtlinien nur „für die Sicherheit“ schreiben. Es fehlen zentral, nicht änderbar und ein Beispiel.
- Die Wahl des Betriebssystems mit Geschmack begründen statt mit einer Angabe aus dem Fall.

**Antwort bewerten:**
- Schichten: Name und Funktion einzeln werten. Jedes passende Beispiel für eine Anwendung zählt. „Treiber“ als Schicht unter dem Betriebssystem nur gelten lassen, wenn die Funktion stimmt.
- FAT32: „läuft auf allen Geräten“ zählt als Vorteil, „nur kleine Dateien“ erst mit der Grenze oder einem Beispiel wie „keine großen Backups“.
- Gruppenrichtlinien: Vier Merkmale prüfen: Einstellungen für Computer und Benutzer, zentral, nicht änderbar, Beispiel. Fehlt eines, danach fragen.
- Reihenfolge: Einrichten und Anwendungen dürfen getauscht sein, wenn der Fall nichts anderes sagt. Sichern vor Partitionieren und Partitionieren vor Formatieren nicht.
