Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Könnte auch drankommen › Für neue Fragen › Geräte und Daten schützen: Passkey, falscher Chef, MDM, sicher löschen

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

## Stoff: Geräte und Daten schützen: Passkey, falscher Chef, MDM, sicher löschen

Ziel: Passkeys erklären, auf Betrugsversuche richtig reagieren, Aufgaben eines Mobile Device Managements nennen, Datenträger sicher löschen und Altgeräte entsorgen, GPT statt MBR begründen und drei neuere Angaben im Datenblatt deuten.

Das muss ich können:

### K1 – Passkey: anmelden ohne Passwort (Stufe 2 Verstehen)
Du kannst erklären, wo die beiden Schlüssel eines Passkeys liegen, wie die Anmeldung abläuft und warum er vor Phishing schützt.

Erklärung:
Ein **Passkey** ersetzt das Passwort durch ein **Schlüsselpaar**:
- Der **private Schlüssel** bleibt bei dir, auf dem Gerät oder im Passwort-Manager. Der Manager kann ihn verschlüsselt auf deine anderen Geräte bringen.
- Der **öffentliche Schlüssel** liegt beim Dienst, z. B. beim Mailanbieter.
**Anmelden:** Du gibst den privaten Schlüssel mit **Fingerabdruck, Gesicht oder PIN** frei. Das Gerät beweist dem Dienst damit, dass du ihn hast. Verschickt wird der private Schlüssel dabei nicht.
**Schutz vor Phishing:**
- Der Passkey passt nur zur **echten Adresse**. Auf einer gefälschten Seite funktioniert er nicht.
- Es gibt **kein Passwort**, das du verraten könntest.
Der Katalog nennt nur die Anmeldung allgemein, Passkeys waren noch nie gefragt.
Typischer Fehler: glauben, der Fingerabdruck gehe an den Dienst. Er bleibt auf dem Gerät und gibt nur den Schlüssel frei.

### K2 – Falscher Chef, neue IBAN, „Anmeldung bestätigen?“ (Stufe 2 Verstehen)
Du kannst Betrugsversuche mit Zeitdruck erkennen und sagen, wie man richtig reagiert.

Erklärung:
Betrüger machen **Druck**, damit du nicht nachdenkst. Drei Muster:
- **Falscher Chef:** Ein Anruf oder eine Mail verlangt eine eilige, geheime Überweisung. Auch die Stimme kann mit KI nachgemacht sein.
- **Neue IBAN:** Ein „Lieferant“ nennt per Mail ein neues Konto.
- **„Anmeldung bestätigen?“** auf dem Handy, obwohl du dich nicht anmeldest: Jemand kennt **wahrscheinlich dein Passwort** und hofft auf einen falschen Klick.
**So reagierst du:**
- nichts bestätigen, nichts überweisen
- **zurückrufen**, unter der Nummer, die du **schon kennst**
- **Vier-Augen-Prinzip:** Eine zweite Person gibt die Zahlung frei
- den Vorfall **melden**, z. B. der IT
- kam „Anmeldung bestätigen?“, zusätzlich das **Passwort ändern**
Phishing-Mails waren schon dran, diese Tricks nicht.
Typischer Fehler: auf die Mail antworten und fragen, ob sie echt ist. Dann antwortet der Betrüger.

### K3 – Mobile Device Management (Stufe 2 Verstehen)
Du kannst erklären, was ein Mobile Device Management (MDM) ist, drei Aufgaben nennen und sagen, wie es bei einem verlorenen Gerät hilft.

Erklärung:
Mit **Mobile Device Management (MDM)** verwaltet die IT alle Firmenhandys und Tablets **zentral** mit einer Software. Niemand muss jedes Gerät einzeln einrichten.
Das kann ein MDM:
- **Apps und Updates** auf alle Geräte verteilen
- **Sperrcode und Verschlüsselung** erzwingen
- ein verlorenes Gerät **aus der Ferne sperren oder löschen**
Beispiel: Eine Kurierfahrerin verliert ihr Diensthandy. Sie meldet es sofort, die IT schickt den Befehl zum Löschen. Er wirkt aber erst, wenn das Gerät **online** ist. Bis dahin schützen Sperrcode und Verschlüsselung die Daten. Deshalb erzwingt man beides von Anfang an.
Mobile Geräte nennt der Katalog, nach MDM hat noch keine Prüfung gefragt.
Bei PCs erledigen Gruppenrichtlinien etwas Ähnliches.
Typischer Fehler: nur „verwaltet Handys“ schreiben. Sag, was die IT damit **tut**.

### K4 – Sicher löschen und Altgeräte entsorgen (Stufe 3 Anwenden)
Du kannst erklären, warum Löschen und Schnellformatieren nicht reichen, das passende sichere Verfahren wählen und Altgeräte richtig entsorgen.

Erklärung:
**Löschen** und **Schnellformatieren** entfernen nur die **Verweise** auf die Dateien. So, als würdest du in einem Buch nur das Inhaltsverzeichnis herausreißen. Spezialprogramme können die Daten oft noch lesen.
**So löschst du sicher:**
- **HDD:** vollständig **überschreiben**
- **SSD:** Löschfunktion des Herstellers (**Secure Erase**)
- **defekt oder sehr vertraulich:** zerstören, z. B. **schreddern**
- **von Anfang an verschlüsselt:** Es reicht, den **Schlüssel sicher zu löschen**. Ohne ihn kann niemand die Daten lesen.
Bei personenbezogenen Daten ist das **Pflicht**, der Datenschutz verlangt es.
**Altgeräte** gehören zur **Sammelstelle oder zum Händler**, nicht in den Restmüll. Sie enthalten **Schadstoffe** und wertvolle **Rohstoffe**.
Eine Aufgabe dazu gab es noch nicht.
Typischer Fehler: eine SSD wie eine HDD überschreiben. Sie verteilt Daten selbst, dabei können Reste stehen bleiben.

### K5 – GPT statt MBR (Stufe 2 Verstehen)
Du kannst begründen, warum ein großes Laufwerk mit GPT und nicht mit MBR eingerichtet wird.

Erklärung:
Auf jedem Laufwerk steht am Anfang eine **Partitionstabelle**. Sie sagt, wo welche Partition liegt. Beim Einrichten wählst du die Art:
- **MBR** (alt): verwaltet nur Laufwerke bis etwa **2 TiB**. Der Rest bleibt ungenutzt.
- **GPT** (neu): verwaltet **viel größere** Laufwerke und gehört zu **UEFI**.
Beispiel: Ein PC mit UEFI bekommt eine Festplatte mit 8 TB. Mit MBR könntest du nur gut ein Viertel davon nutzen, also nimmst du **GPT**.
Merk dir die Grenze: über 2 TiB immer GPT. Bei neuen PCs nimmst du es auch für kleinere Laufwerke.
Partitionieren nennt der Katalog, MBR und GPT waren noch nie dran.
Typischer Fehler: GPT für ein Dateisystem halten. Das Dateisystem, z. B. NTFS, kommt erst beim Formatieren in die Partition. Mit ChatGPT hat GPT hier auch nichts zu tun.

### K6 – NPU, IP-Schutzart, Bild über USB-C (Stufe 2 Verstehen)
Du kannst erklären, was eine NPU ist und was die Ziffern der IP-Schutzart bedeuten, und Gründe nennen, warum ein USB-C-Monitor schwarz bleibt.

Erklärung:
Drei Angaben, die du in neueren Datenblättern findest:
- **NPU** (Neural Processing Unit): eine Recheneinheit **für KI**. Sie arbeitet **sparsam** und entlastet CPU und GPU (Grafikprozessor). So läuft KI direkt **auf dem Gerät**, z. B. Untertitel im Videogespräch.
- **IP-Schutzart**, z. B. **IP68:** Die **erste Ziffer** steht für Schutz gegen **Staub und Fremdkörper**, die **zweite** für Schutz gegen **Wasser**. Bei der ersten gilt: höher ist besser. Beim Wasser heißt 5 oder 6 Strahlwasser, 7 oder 8 Untertauchen.
- **USB-C und Monitor:** Bleibt der Bildschirm schwarz, gibt die **Buchse** vielleicht **kein Bild aus**. Sie braucht DisplayPort über USB-C („**DP Alt Mode**“) oder **Thunderbolt**. Oder es ist ein reines **Ladekabel**.
Die Schutzarten stehen im Katalog bei Wirtschafts- und Sozialkunde. In der AP1 waren alle drei noch nie gefragt.
Typischer Fehler: IP-Schutzart und IP-Adresse verwechseln. Mit dem Netzwerk hat die Schutzart nichts zu tun.

## Lehrnotiz: Geräte und Daten schützen: Passkey, falscher Chef, MDM, sicher löschen

**Hinweis aus dem Lernplan:** Zwei Faktoren bei der Anmeldung stehen bei „Anmeldung, Passwort und Rechte“, das Schlüsselpaar bei „Verschlüsselung, Hashwert, Signatur, Zertifikat“, Phishing-Mails bei „Schadsoftware und Phishing“. UEFI und Formatieren findest du bei „Betriebssystem einrichten: UEFI, Partition, Dateisystem, Rechte“, die Buchsen bei „Anschlüsse, Symbole und mehrere Monitore“.

**Aufteilung:**
- Anmelden und Betrug: K1, K2
- Geräte verwalten und loswerden: K3, K4. Danach ist eine Pause möglich.
- Zwei Themen aus der Hardware: K5, K6. Kurz halten, hier reichen je zwei Sätze.

**Schon geprüft:** Noch nie, in keiner von 11 Prüfungen. Verwandt sind Phishing (2024H), Passwort, Chipkarte und Fingerabdruck (2025H), mobiles Arbeiten (2026H) und die Vorteile von USB-C (2022F). Der Katalog nennt für die AP1 nur Oberthemen: Authentifizierung, mobile Geräte, Sicherheitsbewusstsein, Datenschutzgesetze, Recyclingfähigkeit, Partitionierung und Leistungsdaten.

**Kerngedanken:**
- K1: Der Dienst bekommt nie etwas Geheimes. Deshalb hilft weder eine gefälschte Seite noch ein Datendiebstahl beim Dienst dem Angreifer viel. Technisch schickt der Dienst eine zufällige Aufgabe, das Gerät unterschreibt sie mit dem privaten Schlüssel. Das ist dieselbe Idee wie bei der digitalen Signatur.
- Der Schutz gilt für die Anmeldung mit dem Passkey. Lässt der Dienst daneben noch ein Passwort zu, bleibt diese Tür offen.
- K2: Alle drei Muster leben von Eile und davon, dass jemand allein entscheidet. Rückruf und Vier-Augen-Prinzip nehmen beides weg. Rückruf heißt immer: Nummer aus dem eigenen Adressbuch, nie aus der verdächtigen Nachricht.
- K3: MDM ist der Gedanke der zentralen Verwaltung, auf Mobilgeräte übertragen. Bei privaten Handys darf der Betrieb nicht einfach alles löschen, dafür braucht es klare Regeln. Das nur ansprechen, wenn er fragt.
- K4: Im Thema „Betriebssystem einrichten“ steht, dass man nach dem Formatieren nicht mehr an die Dateien kommt. Das gilt für den normalen Weg über das Betriebssystem. Für Spezialprogramme gilt es nicht, und um die geht es hier.
- Vollständiges Überschreiben heißt: jede Stelle der Festplatte einmal neu beschreiben. Einmal genügt bei heutigen Festplatten.
- K5: 2 TiB sind rund 2,2 TB. Ein Laufwerk mit 2 TB passt deshalb noch unter die Grenze.
- K6: Bei der zweiten Ziffer stimmt „höher ist besser“ nicht ganz. 5 und 6 stehen für Strahlwasser, 7 und 8 für Untertauchen. Ein Gerät mit IP68 muss einen starken Wasserstrahl nicht aushalten. Steht an einer Stelle ein X, gibt es dazu keine Angabe.

**So fragt die IHK:**
Diese Aufgaben gab es nicht, sie sind erfunden. So könnten sie aussehen:
- Passkey, etwa 4 bis 5 Punkte: Ein Betrieb will Passwörter abschaffen. Beschreiben, wo die Schlüssel liegen und wie man sich anmeldet, und einen Sicherheitsvorteil erläutern.
- Betrug, etwa 4 Punkte: Ein Anruf, eine Mail oder eine Meldung auf dem Handy wird geschildert. Zwei verdächtige Merkmale nennen und eine Maßnahme beschreiben.
- MDM, etwa 5 Punkte: Ein Betrieb gibt Diensthandys aus. Drei Aufgaben nennen und beschreiben, was bei Verlust geschieht.
- Löschen und Entsorgen, etwa 4 bis 5 Punkte: Alte PCs sollen verkauft oder entsorgt werden. Begründen, warum Schnellformatieren nicht genügt, ein Verfahren nennen, sagen, wohin die Geräte kommen.
- GPT, etwa 2 Punkte: Die Wahl für ein großes Laufwerk begründen.
- Datenblatt, je 1 bis 3 Punkte: NPU erklären, Ziffern der Schutzart deuten oder zwei Ursachen für einen schwarzen Monitor nennen.

**Fallen:**
- Öffentlichen und privaten Schlüssel vertauschen.
- Bei der Meldung „Anmeldung bestätigen?“ nur ablehnen und das Passwort behalten. Der Angreifer kennt es wahrscheinlich schon.
- Die Nummer anrufen, die in der verdächtigen Mail steht.
- Glauben, das Löschen aus der Ferne wirke auch bei einem ausgeschalteten Handy sofort.
- „Formatieren“ als sicheres Löschen nennen.
- Bei einem defekten Datenträger Überschreiben vorschlagen. Das geht nicht mehr.
- Die beiden Ziffern der Schutzart vertauschen.

**Antwort bewerten:**
- Bei „nennen“ reicht das Stichwort, z. B. „Vier-Augen-Prinzip“. Bei „beschreiben“ verlange, wer was tut.
- Beim sicheren Löschen muss das Verfahren zum Datenträger passen. Andere richtige Wege gelten auch, z. B. ein zertifizierter Entsorgungsbetrieb.
- Beim schwarzen Monitor zählt auch der falsch gewählte Eingang am Monitor.
