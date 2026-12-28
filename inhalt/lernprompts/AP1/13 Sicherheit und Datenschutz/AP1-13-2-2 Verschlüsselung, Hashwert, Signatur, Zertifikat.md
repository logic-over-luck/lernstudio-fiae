Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).
Thema: Sicherheit und Datenschutz › Technisch schützen › Verschlüsselung, Hashwert, Signatur, Zertifikat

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

## Stoff: Verschlüsselung, Hashwert, Signatur, Zertifikat

Ziel: Die Verschlüsselungsverfahren unterscheiden, bei Verschlüsselung und Signatur jeden Schlüssel richtig zuordnen, den Zweck von Hashwert und Zertifikat erklären und den Schutz eines verschlüsselten Laptops beurteilen.

Das muss ich können:

### K1 – Symmetrisch, asymmetrisch, hybrid (Stufe 2 Verstehen)
Du kannst symmetrische, asymmetrische und hybride Verschlüsselung mit ihren Schlüsseln erklären und unterscheiden.

Erklärung:
Verschlüsseln macht aus lesbaren Daten Geheimtext. Die drei Verfahren unterscheiden sich darin, **welche Schlüssel** sie brauchen. Beispiel: Lea will Tom eine Datei schicken.
- **Symmetrisch:** Lea und Tom haben **denselben geheimen Schlüssel**. Er ver- und entschlüsselt. Das ist schnell, aber der Schlüssel muss vorher sicher zu Tom kommen. Beispiel: AES.
- **Asymmetrisch:** Tom hat ein **Schlüsselpaar**. Den **öffentlichen** Schlüssel darf jeder kennen, den **privaten** hat nur Tom. Was mit dem öffentlichen verschlüsselt wurde, lässt sich nur mit dem privaten entschlüsseln. Beispiel: RSA.
- **Hybrid:** beides zusammen. Die **Datei** wird schnell **symmetrisch** verschlüsselt, mit einem zufälligen **Sitzungsschlüssel**. Nur dieser kleine Schlüssel wird **asymmetrisch** mit Toms öffentlichem Schlüssel verschlüsselt und mitgeschickt.
Was passt wann? Für die eigene Festplatte symmetrisch, denn der Schlüssel muss zu niemandem. Für Mails und große Dateien an andere hybrid.
Typischer Fehler: bei hybrid schreiben, die Datei selbst sei asymmetrisch verschlüsselt.

### K2 – Verschlüsseln: Schlüsselpaar des Empfängers (Stufe 2 Verstehen · in der Prüfung vorgegeben: Skizze mit vier Schlüsseln)
Du kannst beschreiben, mit wessen öffentlichem Schlüssel eine Nachricht verschlüsselt und mit wessen privatem Schlüssel sie entschlüsselt wird.

Erklärung:
Lea schickt Tom eine vertrauliche Mail. Beide haben ein Schlüsselpaar, zusammen sind das vier Schlüssel. Gebraucht werden nur zwei:
1. Lea verschlüsselt die Nachricht mit **Toms öffentlichem Schlüssel**.
2. Die verschlüsselte Nachricht geht zu Tom. Wer sie abfängt, kann sie nicht lesen.
3. Tom entschlüsselt sie mit **Toms privatem Schlüssel**.
Es zählt also nur das Schlüsselpaar des **Empfängers**.
In der Praxis wird so meist nur der Sitzungsschlüssel verschlüsselt (hybrid, K1). Fragt die Prüfung wie in 2025F nach der asymmetrischen Verschlüsselung, beschreib es so einfach wie hier.
Bild dazu: Tom verteilt offene Vorhängeschlösser. Zudrücken kann sie jeder, aufschließen nur Tom.
Merkfrage: **Wer soll es als Einziger können?** Lesen soll nur Tom. Also braucht man zum Lesen den Schlüssel, den nur Tom hat.
Antwortet Tom verschlüsselt, ist Lea die Empfängerin. Dann zählen Leas Schlüssel.
Typischer Fehler: Lea verschlüsselt mit ihrem eigenen privaten Schlüssel. Zum Entschlüsseln würde dann ihr öffentlicher passen, und den darf jeder haben. Schreib auch nicht nur „mit dem öffentlichen Schlüssel“, sondern dazu, **wem** er gehört.

### K3 – Asymmetrisch im Vergleich zu symmetrisch (Stufe 1 Wiedergeben)
Du kannst einen Vorteil und einen Nachteil der asymmetrischen gegenüber der symmetrischen Verschlüsselung nennen.

Erklärung:
Beide Verfahren gelten als sicher. Sie unterscheiden sich beim **Schlüsseltausch** und beim **Tempo**.
- **Vorteil asymmetrisch:** Es muss **kein geheimer Schlüssel sicher übertragen** werden. Den öffentlichen Schlüssel darf jeder sehen, auch ein Angreifer.
- **Nachteil asymmetrisch:** Ver- und Entschlüsseln brauchen **mehr Rechenaufwand**. Das merkt man vor allem bei großen Dateien.
Bei symmetrisch ist es umgekehrt: schnell, aber der geheime Schlüssel muss vorher sicher zum Empfänger.
Beispiel: Du willst einem neuen Kunden etwas Vertrauliches schicken. Symmetrisch müsstest du ihm erst den Schlüssel geben, ohne dass ihn jemand abfängt. Asymmetrisch genügt sein öffentlicher Schlüssel, und der darf sogar auf seiner Website stehen.
Genau diesen Vorteil und diesen Nachteil nennt die Lösung zu 2025F. Andere richtige zählten auch.
Typischer Fehler: „Asymmetrisch ist sicherer.“ Das begründet nichts. Nenne den Schlüsseltausch.

### K4 – Hashwert und Prüfung eines Downloads (Stufe 2 Verstehen)
Du kannst die Eigenschaften eines Hashwerts nennen und erläutern, wie man damit einen Download prüft.

Erklärung:
Ein **Hashwert** ist ein Prüfwert, der aus Daten berechnet wird, eine Art Fingerabdruck. Ein bekanntes Verfahren ist SHA-256.
- Er hat eine **feste Länge**, egal wie groß die Datei ist.
- Schon eine **kleine Änderung** an der Datei ergibt einen **ganz anderen** Wert.
- Man kann die Datei daraus **nicht zurückrechnen**. Einen Schlüssel gibt es nicht, Hashen ist also kein Verschlüsseln.
So prüfst du einen Download:
1. Berechne den Hashwert der geladenen Datei **selbst neu**, mit demselben Verfahren.
2. **Vergleiche** ihn mit dem Wert auf der Website.
Sind beide gleich, kam die Datei unverändert an (**Integrität**). Sind sie verschieden, gab es einen **Übertragungsfehler oder eine Manipulation**. Dann nicht installieren, sondern neu laden.
Eine Grenze gibt es: Der Hashwert zeigt nicht, **von wem** die Datei stammt. Wer die Website übernimmt, kann Datei und Hashwert zusammen austauschen. Die Herkunft belegt erst eine Signatur.
Typischer Fehler: nur „zur Sicherheit“ schreiben. Es zählen Neuberechnen, Vergleichen und der Zweck.

### K5 – Signatur erstellen und prüfen (Stufe 2 Verstehen · in der Prüfung vorgegeben: Skizze mit vier Schlüsseln)
Du kannst beschreiben, wie eine digitale Signatur mit dem Schlüsselpaar des Absenders erstellt und geprüft wird und was sie belegt.

Erklärung:
Eine **digitale Signatur** ist eine elektronische Unterschrift. Lea schickt Tom eine signierte Bestellung.
**Lea erstellt die Signatur:**
1. Sie berechnet den Hashwert der Nachricht.
2. Sie verschlüsselt diesen Hashwert mit **Leas privatem Schlüssel**. Das Ergebnis ist die Signatur.
3. Sie schickt Nachricht und Signatur zusammen ab.
**Tom prüft sie:**
1. Er entschlüsselt die Signatur mit **Leas öffentlichem Schlüssel** und erhält Leas Hashwert. Klappt das, kommt die Signatur von Lea (**Authentizität**).
2. Er berechnet den Hashwert der empfangenen Nachricht neu.
3. Er vergleicht beide. Sind sie gleich, wurde nichts verändert (**Integrität**).
So hältst du die Schlüssel auseinander:
- **Verschlüsseln** (nur einer soll lesen): Schlüsselpaar des **Empfängers**, öffentlich zu, privat auf.
- **Signieren** (nur einer soll unterschreiben können): Schlüsselpaar des **Absenders**, privat erstellen, öffentlich prüfen.
Die Nachricht selbst bleibt beim Signieren **lesbar**. Soll sie geheim sein, muss man sie zusätzlich verschlüsseln.
In 2025H genügte auch die Kurzform ohne Hashwert: signiert mit dem privaten Schlüssel des Absenders, geprüft mit seinem öffentlichen, damit ist die Herkunft gesichert. Mit Hashwert bist du auf der sicheren Seite.
Typischer Fehler: die Schlüssel des Empfängers nehmen, weil die Skizze genauso aussieht wie bei der Verschlüsselung.

### K6 – Digitales Zertifikat und Anmeldung damit (Stufe 2 Verstehen)
Du kannst erklären, wozu ein digitales Zertifikat dient, und beschreiben, wie sich jemand damit gegenüber einem Server ausweist.

Erklärung:
Einem öffentlichen Schlüssel sieht man nicht an, wem er gehört. Ein Angreifer könnte seinen eigenen Schlüssel als Toms Schlüssel ausgeben. Dagegen hilft ein **digitales Zertifikat**: Es **verbindet eine Person oder einen Server mit einem öffentlichen Schlüssel**, wie ein Ausweis.
Darin stehen Inhaber, öffentlicher Schlüssel, Aussteller und Gültigkeitszeitraum. Eine **Zertifizierungsstelle** (CA) stellt es aus und bestätigt die Angaben mit ihrer eigenen Signatur.
**Anmeldung am Firmenserver:** Der Rechner des Mitarbeiters schickt das Zertifikat. Der Server prüft, ob es gültig ist und ob er dem Aussteller vertraut. Außerdem muss der Rechner zeigen, dass er den passenden privaten Schlüssel hat.
Der Satz für die Prüfung (2023H): Das Zertifikat dient der **Authentifizierung des Mitarbeiters gegenüber dem Server im Firmennetz**. Also: wer, was, wem gegenüber.
Bei **Websites** weist sich der Server gegenüber deinem Browser aus. Warnt der Browser, dass das Zertifikat abgelaufen ist oder nicht zur Adresse passt, gib dort keine Daten ein.
Typischer Fehler: „Das Zertifikat verschlüsselt die Daten.“ Es bestätigt nur, wem ein öffentlicher Schlüssel gehört.

### K7 – Verschlüsselter Laptop wird gestohlen (Stufe 4 Beurteilen)
Du kannst beurteilen, ob eine verschlüsselte SSD die Daten schützt, wenn der ganze Laptop gestohlen wird.

Erklärung:
Beurteilen heißt: **Urteil und Grund**.
In 2023H war die SSD verschlüsselt. Der Schlüssel lag im **TPM**, einem Sicherheitschip im Laptop. Beim Start war ein Passwort nötig.
- **Geschützt:** Der Dieb kann nicht auf die Daten zugreifen, weil ihm **das Passwort zum Entsperren fehlt**. Baut er die SSD aus, sieht er nur Geheimtext, denn der Schlüssel steckt im TPM.
So ändert sich das Urteil:
- **Nicht geschützt:** Der Laptop war **an und entsperrt**. Oder Passwort oder Wiederherstellungsschlüssel lagen in der Laptoptasche.
- **Schwächer geschützt:** Das TPM entsperrt die SSD beim Start **ohne Passwort oder PIN**. Dann schützt nur noch die Anmeldung am Betriebssystem.
Weg ist der Laptop trotzdem. Verschlüsselung schützt die **Vertraulichkeit**. Damit die Daten nicht verloren sind, brauchst du eine Datensicherung.
Typischer Fehler: nur „Ja, die SSD ist verschlüsselt“ schreiben. Der Punkt ist, dass dem Dieb das Passwort fehlt.

### K8 – Wiederherstellungsschlüssel aufbewahren (Stufe 4 Beurteilen)
Du kannst Aufbewahrungsorte für einen Wiederherstellungsschlüssel mit je einem Vorteil und einem Nachteil beurteilen.

Erklärung:
Den **Wiederherstellungsschlüssel** brauchst du, wenn sich das verschlüsselte Laufwerk nicht mehr normal entsperren lässt, z. B. weil das Passwort vergessen ist. Er muss im Notfall **erreichbar** sein, aber **nicht beim Laptop** liegen.
Je Ort zuerst der Vorteil, dann der Nachteil:
- **Textdatei auf dem PC:** kein weiterer Speicher nötig / im Notfall nicht erreichbar, der PC ist ja gesperrt
- **Cloud-Speicher:** von verschiedenen Geräten aus erreichbar / der Anbieter hält vielleicht den Datenschutz nicht ein
- **USB-Stick:** klein und mobil / geht leicht verloren
- **Ausdruck:** ohne IT-Gerät lesbar / man braucht einen Drucker und eine sichere Ablage
So steht es sinngemäß in der Lösung zu 2023H, die Zeile mit der Textdatei war vorgegeben. Andere passende Stichworte zählen auch, z. B. bei der Cloud: Wird das Konto geknackt, hat der Angreifer den Schlüssel.
Typischer Fehler: nur „sicher“ oder „unsicher“ schreiben. Sag, **warum** es an diesem Ort gut oder schlecht ist.

## Lehrnotiz: Verschlüsselung, Hashwert, Signatur, Zertifikat

**Hinweis aus dem Lernplan:** Das Lehrbuch nennt 3DES ohne Einschränkung neben AES. 3DES gilt als veraltet, Standard ist AES.

**Aufteilung:**
- Verschlüsseln: K1, K2, K3 – K2 so lange üben, bis die Zuordnung der vier Schlüssel ohne Zögern sitzt
- Danach ist eine Pause möglich
- Hashwert, Signatur, Zertifikat: K4, K5, K6 – in dieser Reihenfolge, weil jedes das vorige braucht
- Laptop unterwegs: K7, K8, beides kurz
- Zum Schluss eine gemischte Runde: mal verschlüsseln, mal signieren, mal in die eine, mal in die andere Richtung, und ich sage jeweils, wessen Schlüssel gebraucht wird

**Schon geprüft:** In 3 von 11 Prüfungen, zusammen 22 Punkte: 2023H (K6 mit 3, K7 mit 2, K8 mit 3 Punkten), 2025F (K2 mit 4, K3 mit 2, K4 mit 4 Punkten), 2025H (K5 mit 4 Punkten). Den Hashwert braucht man auch in 2021H bei der Zuordnung zu den Schutzzielen. Nach hybrider Verschlüsselung (Teil von K1) wurde noch nie gefragt, sie steht aber zweimal ausdrücklich im Katalog.

**Kerngedanken:**
- Eine einzige Frage klärt die Schlüssel: Wer soll es als Einziger können? Dort gehört der private Schlüssel hin. Lesen soll nur der Empfänger, unterschreiben soll nur der Absender.
- Drei Mittel bauen aufeinander auf. Der Hashwert zeigt, ob etwas verändert wurde, aber jeder kann ihn neu berechnen. Die Signatur bringt den privaten Schlüssel dazu, den nur der Absender hat. Das Zertifikat sagt, wem der öffentliche Schlüssel gehört, mit dem man die Signatur prüft.
- Den Hashwert mit dem privaten Schlüssel zu „verschlüsseln“ ist das vereinfachte Modell, das die Lösung zu 2025H so beschreibt. Bei manchen modernen Verfahren ist Signieren technisch keine Verschlüsselung. Nur erwähnen, wenn ich danach frage.
- Auch HTTPS verbindet beide Arten: Die Daten werden symmetrisch verschlüsselt. Heutiges TLS schickt den Sitzungsschlüssel aber nicht verschlüsselt mit, sondern beide Seiten vereinbaren ihn. Für die AP1 reicht das Modell aus K1.
- Zwei verschiedene Daten können theoretisch denselben Hashwert haben, weil seine Länge fest ist. Verlangt ist nur, dass man solche Paare praktisch nicht findet.
- Authentizität ist die Echtheit einer Nachricht. Authentifizierung ist der Vorgang, mit dem jemand seine Identität nachweist.
- Fernzugriff mit SSH statt Telnet gehört zum Bereich Netzwerk, VPN zu „Unterwegs“, Passwörter und zweiter Faktor zur Anmeldung.

**So fragt die IHK:**
- 2025F, 4 Punkte, „beschreiben“, sechs Zeilen: Skizze mit Absender und Empfänger, bei beiden ein privater und ein öffentlicher Schlüssel, dazwischen Umschläge ohne und mit Schloss. Welcher Schlüssel wohin gehört, ist nicht eingezeichnet. Die Lösung hat zwei Sätze: verschlüsseln mit dem öffentlichen, entschlüsseln mit dem privaten Schlüssel, beide vom Empfänger. Direkt danach 2 Punkte für einen Vorteil und einen Nachteil gegenüber symmetrisch.
- 2025F, 4 Punkte, „erläutern“, sechs Zeilen: Neben einer Installationsdatei steht ein SHA-256-Wert. Gefragt ist der Zweck. Die Lösung nennt: nach dem Download erneut berechnen, mit dem angebotenen Wert vergleichen, Fehler oder Manipulation bei der Übertragung erkennen, Integrität.
- 2025H, 4 Punkte, „beschreiben“, fünf Zeilen: fast dieselbe Skizze, diesmal zur Signatur. Die ausführliche Lösung hat vier Schritte: Hashwert bilden und mit dem privaten Schlüssel des Absenders verschlüsseln, zusammen mit der Nachricht senden; mit dem öffentlichen Schlüssel des Absenders entschlüsseln; klappt das, ist die Authentizität belegt; Hashwert neu berechnen und vergleichen, das belegt die Integrität. Auch eine Kurzfassung genügt laut Lösung: mit dem privaten Schlüssel des Absenders signiert und versendet, mit seinem öffentlichen Schlüssel überprüft, damit ist die Herkunft gesichert.
- 2023H, ein Laptop für die Telearbeit: Die SSD ist verschlüsselt, der Schlüssel liegt im TPM, beim Start ist ein Passwort nötig. Tabelle mit vier Aufbewahrungsorten für den Wiederherstellungsschlüssel, die erste Zeile ist ausgefüllt, je ein Vorteil und ein Nachteil in Stichworten (3 Punkte für sechs Felder). Danach beurteilen, wie gut die Daten beim Diebstahl des ganzen Laptops geschützt sind (2 Punkte, vier Zeilen).
- 2023H, 3 Punkte, „beschreiben“, fünf Zeilen: Zum VPN gibt es ein persönlich ausgestelltes digitales Zertifikat, gefragt ist die damit geplante Identifizierung. Die Lösung ist ein Satz: Authentifizierung des Mitarbeiters gegenüber dem Server im Firmennetz.
- 2021H: Eine Hashwertprüfung bei einer Installation ist einem Schutzziel zuzuordnen und zu begründen. Richtig ist Integrität. Die Aufgabe gehört zum Thema Schutzziele.

**Fallen:**
- „Mit dem öffentlichen Schlüssel“ schreiben, ohne zu sagen, wem er gehört. Bei vier Schlüsseln in der Skizze ist die Antwort dann nicht eindeutig.
- Beim Signieren die Schlüssel des Empfängers nehmen oder beim Verschlüsseln die des Absenders.
- Glauben, eine signierte Nachricht sei geheim.
- Beim Hashwert nur das Vorgehen oder nur den Zweck nennen. Verlangt ist beides.
- Hashen für eine Art Verschlüsselung halten und den Wert „entschlüsseln“ wollen.
- Dem Zertifikat zuschreiben, dass es Daten verschlüsselt, oder nur „digitaler Ausweis“ schreiben, ohne zu sagen, wer sich wem gegenüber ausweist.
- Beim Diebstahl nur das Urteil ohne Grund hinschreiben oder nicht beachten, ob der Laptop gerade entsperrt war.

**Antwort bewerten:**
- Bei Verschlüsselung und Signatur jeden Schlüssel einzeln prüfen: Art (öffentlich oder privat) **und** Besitzer müssen stimmen. Fehlt der Besitzer, nachfragen und nicht als richtig werten.
- Bei der Signatur zuerst prüfen, ob „privat erstellen, öffentlich prüfen“ mit dem Schlüsselpaar des Absenders stimmt. Erst danach den Weg über den Hashwert verlangen.
- Bei den Aufbewahrungsorten zählt jedes passende Stichwort. Nicht zählen lassen: „sicher“, „unsicher“, „praktisch“ ohne Grund.
