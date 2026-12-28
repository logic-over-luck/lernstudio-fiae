// Probeprüfung AP1 – eigene Aufgaben, fiktiver Betrieb (Format: ../../README.md)
// Rund ein Drittel der Punkte sind Fragen, die in den elf echten Prüfungen so nicht vorkamen.

// ---------- ER-Modell Ticketshop: vorgegebener Anfang und Musterlösung ----------
const breiteAttr = (t) => Math.max(84, Math.ceil(String(t).length * 7.9 + 22));
const ent = (id, x, y, text) => ({ id, typ: 'entitaet', x, y, text });
const bez = (id, x, y, text) => ({ id, typ: 'beziehung', x, y, text });
const att = (id, x, y, text, extra = {}) => ({ id, typ: 'attribut', x, y, w: breiteAttr(text), text, ...extra });
const lin = (von, nach, extra = {}) => ({ von, nach, typ: 'linie', ...extra });

const erAnfangKnoten = [
  ent('kunde', 30, 150, 'Kunde'),
  bez('gibtauf', 215, 145, 'gibt auf'),
  ent('best', 390, 150, 'Bestellung'),
  att('knr', 10, 50, 'KundenNr', { pk: true }),
  att('kname', 130, 50, 'Name'),
  att('kmail', 45, 250, 'E-Mail'),
  att('bnr', 335, 50, 'BestellNr', { pk: true }),
  att('bdat', 450, 50, 'Bestelldatum'),
];
const erAnfangKanten = [
  lin('kunde', 'gibtauf', { textVon: '1' }),
  lin('gibtauf', 'best', { textNach: 'n' }),
  lin('knr', 'kunde'),
  lin('kname', 'kunde'),
  lin('kmail', 'kunde'),
  lin('bnr', 'best'),
  lin('bdat', 'best'),
];
const erVorgabe = { breite: 600, hoehe: 300, knoten: erAnfangKnoten, kanten: erAnfangKanten };
const erLoesung = {
  breite: 960,
  hoehe: 560,
  knoten: [
    ...erAnfangKnoten,
    bez('enthaelt', 585, 145, 'enthält'),
    att('anzahl', 597, 260, 'Anzahl'),
    ent('vorst', 770, 150, 'Vorstellung'),
    att('vnr', 680, 50, 'VorstellungsNr', { pk: true }),
    att('beginn', 840, 50, 'Beginn'),
    bez('zeigt', 775, 280, 'zeigt'),
    ent('stueck', 770, 410, 'Stück'),
    att('snr', 620, 500, 'StückNr', { pk: true }),
    att('titel', 760, 510, 'Titel'),
    att('dauer', 870, 500, 'Dauer'),
  ],
  kanten: [
    ...erAnfangKanten,
    lin('best', 'enthaelt', { textVon: 'n' }),
    lin('enthaelt', 'vorst', { textNach: 'm' }),
    lin('anzahl', 'enthaelt'),
    lin('vnr', 'vorst'),
    lin('beginn', 'vorst'),
    lin('vorst', 'zeigt', { textVon: 'n' }),
    lin('zeigt', 'stueck', { textNach: '1' }),
    lin('snr', 'stueck'),
    lin('titel', 'stueck'),
    lin('dauer', 'stueck'),
  ],
};

export default {
  id: 'ap1-03',
  teil: 'AP1',
  titel: 'Freilichtbühne Krähenholz',
  situation:
    'Sie sind Auszubildende bzw. Auszubildender der **Blinkwerk IT-Service GmbH**, eines kleinen Systemhauses. Ihr Kunde ist die **Freilichtbühne Krähenholz gGmbH**. Sie zeigt von Mai bis September Theaterstücke und Konzerte auf einer Bühne im Wald. Auf der Tribüne haben 840 Personen Platz. Fest angestellt sind neun Personen, in der Saison kommen 35 Aushilfen für Kasse, Einlass und Technik dazu.\n\nBisher gibt es Papierkarten an der Abendkasse, telefonische Bestellungen landen in einer Tabelle. Bis zum Saisonstart am 1. Mai will Geschäftsführerin Klara Tannhof auf digitale Karten umstellen: Die Gäste kaufen im Internet oder an der Kasse eine Karte mit QR-Code, am Einlass wird der Code gescannt. Außerdem wird das Gelände neu vernetzt.\n\nSie unterstützen Ihr Team bei folgenden Aufgaben:\n- 1. Kasse und Einlass ausstatten\n- 2. Das Gelände vernetzen\n- 3. Daten schützen und die Umstellung begleiten\n- 4. Den Ticketshop entwickeln',
  aufgaben: [
    // ---------------------------------------------------------------- Aufgabe 1
    {
      id: 'ap1-03-1',
      art: 'wirtschaft',
      titel: 'Kasse und Einlass ausstatten',
      punkte: 25,
      sp: ['AP1-12-1-1'],
      situation: 'Für den Einlass werden acht Handscanner gebraucht, für die Abendkasse fünf Kassenplätze mit PC, Bondrucker und Kassensoftware.',
      teile: [
        {
          nr: 'a',
          punkte: 6,
          sp: ['AP1-19-1-3', 'AP1-20-1-3'],
          text: 'Für den Einlass ist ein Handscanner vorgeschlagen. Prüfen Sie mit dem Datenblatt, ob er die drei Anforderungen erfüllt. Nennen Sie jeweils die passende Angabe aus dem Datenblatt und begründen Sie Ihre Entscheidung auf Deutsch. Die erste Zeile ist ein Beispiel.',
          vorgaben: [
            {
              tabelle: {
                titel: 'Ticket scanner – specifications',
                kopf: ['Feature', 'Value'],
                zeilen: [
                  ['Reading', '1D and 2D codes (QR, Data Matrix), printed or on screen'],
                  ['Ingress protection', 'IP65'],
                  ['Drop resistance', 'up to 1.5 m onto concrete'],
                  ['Operating temperature', '−10 °C to +45 °C'],
                  ['Battery life', 'typical: 12 h; display at maximum brightness: 5 h'],
                  ['Wireless', 'Wi-Fi 6, 2.4 GHz and 5 GHz, WPA3'],
                  ['USB-C port', 'charging only, 5 V / 3 A'],
                ],
              },
            },
          ],
          antwort: {
            art: 'tabelle',
            kopf: ['Anforderung', 'erfüllt? (ja/nein)', 'Angabe im Datenblatt und Begründung'],
            zeilen: [
              ['Das Gerät liest Karten auf Papier und auf dem Handy-Display.', 'ja', '„printed or on screen“: Es liest gedruckte Codes und Codes auf einem Display.'],
              ['Das Gerät wird im Freien benutzt, auch bei starkem Regen.', null, null],
              ['Der Akku hält einen Abend mit 6 Stunden ohne Laden durch. Weil es dunkel ist, läuft das Display mit voller Helligkeit.', null, null],
              ['Fällt das WLAN aus, sollen die gescannten Daten über ein USB-Kabel auf den Kassen-PC übertragen werden.', null, null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Anforderung', 'erfüllt?', 'Angabe und Begründung'],
                zeilen: [
                  ['starker Regen', 'ja', 'IP65: Die erste Ziffer (6) steht für den Schutz gegen Staub, das Gerät ist staubdicht. Die zweite Ziffer (5) steht für den Schutz gegen Wasser, das Gerät ist gegen Strahlwasser geschützt. Regen schadet ihm nicht.'],
                  ['6 Stunden mit voller Helligkeit', 'nein', '„display at maximum brightness: 5 h“: Bei voller Helligkeit hält der Akku nur 5 Stunden, gebraucht werden 6. Die 12 Stunden gelten nur bei üblicher Nutzung („typical“).'],
                  ['Daten über USB-Kabel', 'nein', '„charging only“: Über den USB-C-Anschluss lässt sich das Gerät nur laden. Daten überträgt er nicht.'],
                ],
              },
            },
          ],
          bewertung: ['je Zeile: richtige Entscheidung mit der passenden Angabe 1 P', 'je Zeile: Begründung mit Bezug zur Anforderung 1 P', 'Entscheidung ohne Angabe oder Begründung: 0 P', 'bei IP65 genügt der Schutz gegen Wasser als Begründung'],
        },
        {
          nr: 'ba',
          punkte: 4,
          sp: ['AP1-12-1-1', 'AP1-12-1-2'],
          text: 'Ein anderes Modell erfüllt alle Anforderungen. Acht Geräte davon lassen sich kaufen oder mieten. Geplant wird für vier Saisons, eine Saison dauert fünf Monate.\n\nBerechnen Sie die Gesamtkosten beider Möglichkeiten für vier Saisons.',
          vorgaben: [
            {
              tabelle: {
                titel: 'Angebote (alle Preise netto je Gerät)',
                kopf: ['', 'Kauf', 'Miete'],
                zeilen: [
                  ['Preis', '412,00 € einmalig', '34,00 € je Monat, nur in den Saisonmonaten'],
                  ['Wartung', '36,00 € je Saison', 'im Mietpreis enthalten'],
                ],
              },
            },
          ],
          antwort: {
            art: 'tabelle',
            kopf: ['Gesucht', 'Rechenweg und Ergebnis'],
            zeilen: [
              ['Gesamtkosten Kauf', null],
              ['Gesamtkosten Miete', null],
            ],
          },
          loesung: [
            '- Kauf: 8 × 412,00 € = 3.296,00 €\n- Wartung: 8 × 36,00 € × 4 Saisons = 1.152,00 €\n- Kauf gesamt: 3.296,00 € + 1.152,00 € = **4.448,00 €**\n- Miete: 8 × 34,00 € × 5 Monate × 4 Saisons = **5.440,00 €**',
          ],
          bewertung: ['Kaufpreis für acht Geräte: 1 P', 'Wartung für vier Saisons: 1 P', 'Miete für acht Geräte und einen Monat (272,00 €): 1 P', 'Miete auf 20 Monate hochgerechnet: 1 P', 'Folgefehler ohne Abzug'],
        },
        {
          nr: 'bb',
          punkte: 2,
          sp: ['AP1-12-1-2'],
          text: 'Nennen Sie zwei Gründe, die unabhängig von diesem Ergebnis für die Miete sprechen.',
          antwort: { art: 'text', zeilen: 3 },
          loesung: [
            '- kein hoher Betrag auf einmal, das Geld bleibt für anderes frei\n- Wartung ist enthalten, die Kosten je Saison sind gut planbar\n- Ein defektes Gerät tauscht der Vermieter aus.\n- Die Zahl der Geräte lässt sich jede Saison anpassen.\n- Nach einigen Jahren gibt es neuere Geräte ohne neuen Kauf.\n- Im Winter muss niemand die Geräte lagern und die Akkus pflegen.\n- keine Entsorgung alter Geräte\n- Andere sinnvolle Antworten sind richtig.',
          ],
          bewertung: ['je Grund 1 P (max. 2)', '„Miete ist billiger“ ist falsch und zählt nicht'],
        },
        {
          nr: 'c',
          punkte: 5,
          sp: ['AP1-20-1-1'],
          text: 'Blinkwerk verkauft der Freilichtbühne auch die Kassen-PCs. Der Bezugspreis für einen PC beträgt 640,00 €. Darauf rechnet Blinkwerk 25 % Handlungskosten. Auf die Selbstkosten kommen 12 % Gewinn. Der Umsatzsteuersatz beträgt 19 %.\n\nBerechnen Sie den Verkaufspreis für einen PC mit allen Zwischenergebnissen.',
          antwort: {
            art: 'tabelle',
            kopf: ['Gesucht', 'Rechenweg und Ergebnis'],
            zeilen: [
              ['Handlungskosten', null],
              ['Selbstkosten', null],
              ['Gewinn', null],
              ['Verkaufspreis netto', null],
              ['Verkaufspreis brutto', null],
            ],
          },
          loesung: [
            '- Handlungskosten: 640,00 € × 0,25 = **160,00 €**\n- Selbstkosten: 640,00 € + 160,00 € = **800,00 €**\n- Gewinn: 800,00 € × 0,12 = **96,00 €**\n- Verkaufspreis netto: 800,00 € + 96,00 € = **896,00 €**\n- Umsatzsteuer: 896,00 € × 0,19 = 170,24 €\n- Verkaufspreis brutto: 896,00 € + 170,24 € = **1.066,24 €**',
            'Typischer Fehler: den Gewinn vom Bezugspreis statt von den Selbstkosten berechnen oder alle Prozentsätze addieren.',
          ],
          bewertung: ['je richtigem Wert 1 P', 'Folgefehler ohne Abzug: Wer mit einem falschen Zwischenergebnis richtig weiterrechnet, bekommt die Punkte'],
        },
        {
          nr: 'da',
          punkte: 2,
          sp: ['AP1-20-1-2'],
          text: 'Die Kassensoftware wird als Named-User-Lizenz oder als Concurrent-User-Lizenz angeboten.\n\nErläutern Sie den Unterschied zwischen den beiden Lizenzmodellen.',
          antwort: { art: 'text', zeilen: 4 },
          loesung: [
            '- **Named User:** Jede Lizenz gehört fest zu einer bestimmten Person. Jede Person, die das Programm benutzt, braucht eine eigene Lizenz, auch wenn sie nur selten damit arbeitet.\n- **Concurrent User:** Es zählt, wie viele Personen das Programm **gleichzeitig** benutzen. Wer es ist, spielt keine Rolle.',
          ],
          bewertung: ['Named User an die Person gebunden: 1 P', 'Concurrent User nach der Zahl der gleichzeitigen Nutzer: 1 P'],
        },
        {
          nr: 'db',
          punkte: 2,
          sp: ['AP1-20-1-2'],
          text: '24 Aushilfen wechseln sich an den fünf Kassenplätzen ab. Eine Named-User-Lizenz kostet 45,00 € je Saison, eine Concurrent-User-Lizenz 190,00 € je Saison.\n\nErmitteln Sie rechnerisch, welches Lizenzmodell für die Kasse günstiger ist.',
          antwort: { art: 'text', zeilen: 4 },
          loesung: [
            '- Named User: 24 Personen × 45,00 € = 1.080,00 €\n- Concurrent User: höchstens 5 gleichzeitig, 5 × 190,00 € = 950,00 €\n- **Concurrent User ist günstiger**, und zwar um 130,00 € je Saison.',
          ],
          bewertung: ['Kosten richtig (1.080,00 € und 950,00 €): je 0,5 P', 'günstigeres Modell genannt: 1 P', 'Folgefehler ohne Abzug'],
        },
        {
          nr: 'ea',
          punkte: 2,
          sp: ['AP1-18-3-3'],
          text: 'Bestellt waren fünf Bondrucker. Die Lieferung kommt pünktlich an. Beim Auspacken fällt Ihnen zweierlei auf. Geben Sie zu beiden Fällen die Art des Mangels an.',
          antwort: {
            art: 'tabelle',
            kopf: ['Fall', 'Art des Mangels'],
            zeilen: [
              ['Im Paket liegen nur vier Bondrucker.', null],
              ['Einer der vier Bondrucker zieht das Papier nicht ein.', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Fall', 'Art des Mangels'],
                zeilen: [
                  ['nur vier statt fünf', 'Minderlieferung (Mangel in der Menge)'],
                  ['zieht kein Papier ein', 'Schlechtleistung (Mangel in der Qualität)'],
                ],
              },
            },
          ],
          bewertung: ['je richtiger Mangelart 1 P', 'gleichbedeutende Begriffe sind richtig, z. B. Quantitätsmangel und Qualitätsmangel', 'nur „Sachmangel“ in beiden Zeilen: zusammen 1 P, die Art fehlt', '„Lieferverzug“ ist falsch, die Lieferung kam pünktlich'],
        },
        {
          nr: 'eb',
          punkte: 2,
          sp: ['AP1-18-3-3'],
          text: 'Beschreiben Sie das Recht, das die Freilichtbühne wegen des defekten Bondruckers zuerst gegenüber dem Verkäufer hat.',
          antwort: { art: 'text', zeilen: 3 },
          loesung: [
            'Zuerst kann sie **Nacherfüllung** verlangen: Der Verkäufer repariert den Bondrucker oder liefert einen neuen. In der Regel darf der Käufer wählen. Dafür setzt die Freilichtbühne eine angemessene Frist.',
            'Erst wenn das nicht klappt, kann sie den Preis mindern oder vom Kauf zurücktreten.',
          ],
          bewertung: ['Nacherfüllung genannt: 1 P', 'beschrieben (Reparatur oder Ersatzlieferung): 1 P', 'nur Rücktritt, Minderung oder „Geld zurück“: 0 P, das kommt erst danach'],
        },
      ],
    },

    // ---------------------------------------------------------------- Aufgabe 2
    {
      id: 'ap1-03-2',
      art: 'netzwerk',
      titel: 'Das Gelände vernetzen',
      punkte: 25,
      sp: ['AP1-14-2-1'],
      situation:
        'Das Kassenhaus steht am Eingang. Dort sind die fünf Kassenplätze, der Router und der Switch. Der Regieturm mit der Ton- und Lichttechnik steht hinter der Tribüne. Kasse und Einlass benutzen das Netz **172.22.6.64/26**. Der Router hat die letzte nutzbare Adresse dieses Netzes.',
      teile: [
        {
          nr: 'aa',
          punkte: 4,
          sp: ['AP1-14-2-1'],
          text: 'Ermitteln Sie für das Netz 172.22.6.64/26 die gesuchten Werte.',
          antwort: {
            art: 'tabelle',
            kopf: ['Gesucht', 'Ihre Lösung'],
            zeilen: [
              ['erste nutzbare Adresse', null],
              ['Broadcastadresse', null],
              ['Adresse des Routers', null],
              ['Zahl der Geräte, die außer dem Router noch eine Adresse bekommen können', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Gesucht', 'Lösung', 'Weg'],
                zeilen: [
                  ['erste nutzbare Adresse', '172.22.6.65', 'eins nach der Netzadresse 172.22.6.64'],
                  ['Broadcastadresse', '172.22.6.127', '/26 gehört zur Maske 255.255.255.192. Blockgröße 256 − 192 = 64, der nächste Block beginnt bei 128, also 128 − 1'],
                  ['Adresse des Routers', '172.22.6.126', 'letzte nutzbare Adresse: eins vor der Broadcastadresse'],
                  ['Zahl der weiteren Geräte', '61', '64 − 2 = 62 nutzbare Adressen, eine davon hat der Router'],
                ],
              },
            },
          ],
          bewertung: ['je richtigem Wert 1 P', '62 statt 61 Geräte: 0,5 P', 'Folgefehler ohne Abzug'],
        },
        {
          nr: 'ab',
          punkte: 3,
          sp: ['AP1-14-2-1'],
          text: 'Im Kassenhaus steht außerdem ein Netzwerkdrucker. Er bekommt eine feste IP-Adresse. Der DHCP-Server vergibt die Adressen 172.22.6.80 bis 172.22.6.119. Kasse 1 bis Kasse 5 haben die festen Adressen 172.22.6.70 bis 172.22.6.74.\n\nGeben Sie eine geeignete Adresse für den Drucker an und erläutern Sie, warum sie nicht aus dem DHCP-Bereich kommen darf.',
          antwort: { art: 'text', zeilen: 4 },
          loesung: [
            '**Adresse:** zum Beispiel 172.22.6.75. Möglich sind .65 bis .69, .75 bis .79 und .120 bis .125.',
            '**Grund:** Der DHCP-Server kann jede Adresse aus seinem Bereich an ein anderes Gerät vergeben. Dann hätten zwei Geräte dieselbe Adresse (Adresskonflikt), und der Drucker wäre nicht mehr zuverlässig erreichbar.',
          ],
          bewertung: ['freie Adresse im richtigen Netz und außerhalb des DHCP-Bereichs: 1 P', 'Der DHCP-Server kann die Adresse noch einmal vergeben: 1 P', 'Folge: zwei Geräte mit derselben Adresse (Adresskonflikt), der Drucker ist gestört: 1 P'],
        },
        {
          nr: 'b',
          punkte: 4,
          sp: ['AP1-14-1-3', 'AP1-14-1-2'],
          text: 'Für zwei Stellen auf dem Gelände muss die Verbindung ausgewählt werden. Wählen Sie jeweils eine der beiden Möglichkeiten und begründen Sie Ihre Wahl.',
          antwort: {
            art: 'tabelle',
            kopf: ['Stelle', 'Möglichkeiten', 'Ihre Wahl mit Begründung'],
            zeilen: [
              ['Leitung vom Kassenhaus zum Regieturm: 230 m am Stück, im selben Graben liegen die Stromleitungen der Scheinwerfer', 'Kupferkabel (Twisted Pair) oder Lichtwellenleiter', null],
              ['WLAN am Einlass: Die Handscanner bewegen sich auf einem langen Weg zwischen Bäumen und übertragen nur wenige Daten. Es gibt einen einzigen Access Point.', '2,4 GHz oder 5 GHz', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Stelle', 'Wahl', 'Begründung'],
                zeilen: [
                  ['Kassenhaus – Regieturm', 'Lichtwellenleiter', 'Ein Kupferkabel darf höchstens 100 m lang sein, der Weg ist 230 m lang. Außerdem überträgt der Lichtwellenleiter Licht statt Strom: Die Stromleitungen daneben stören ihn nicht. (Ein Grund genügt.)'],
                  ['Einlass', '2,4 GHz', 'Das Band reicht weiter und kommt besser durch Hindernisse wie Bäume. Die geringere Datenrate stört nicht, weil nur wenige Daten übertragen werden.'],
                ],
              },
            },
          ],
          bewertung: ['je Zeile: richtige Wahl 1 P', 'je Zeile: passende Begründung aus der Situation 1 P'],
        },
        {
          nr: 'ca',
          punkte: 4,
          sp: ['AP1-14-3-1', 'AP1-14-2-1'],
          text: 'Beim Testlauf meldet das Programm an Kasse 2: „Ticketserver nicht erreichbar“. Der Ticketserver steht bei einem Anbieter im Internet und hat die Adresse 203.0.113.50. Kasse 1 (172.22.6.70) arbeitet ohne Fehler. An Kasse 2 sehen Sie folgende Ausgaben.\n\nNennen Sie die Einstellung, die an Kasse 2 falsch ist. Erläutern Sie, warum Kasse 2 trotz des Fehlers Kasse 1 erreicht, den Ticketserver aber nicht.',
          vorgaben: [
            {
              titel: 'Ausgaben an Kasse 2 (Auszug)',
              code: 'C:\\> ipconfig\n   IPv4-Adresse  . . . . . . . . . . : 172.22.6.71\n   Subnetzmaske  . . . . . . . . . . : 255.255.255.192\n   Standardgateway . . . . . . . . . : 172.22.6.62\n\nC:\\> ping 172.22.6.70\nAntwort von 172.22.6.70: Bytes=32 Zeit<1ms TTL=128\nAntwort von 172.22.6.70: Bytes=32 Zeit<1ms TTL=128\n\nC:\\> ping 203.0.113.50\nAntwort von 172.22.6.71: Zielhost nicht erreichbar.\nAntwort von 172.22.6.71: Zielhost nicht erreichbar.',
            },
          ],
          antwort: { art: 'text', zeilen: 7 },
          loesung: [
            '**Falsche Einstellung:** das Standardgateway 172.22.6.62.',
            '- **Kasse 1 ist erreichbar:** Beide Kassen liegen im selben Netz 172.22.6.64/26. Geräte im selben Netz erreichen sich direkt über den Switch, ein Gateway brauchen sie dafür nicht.\n- **Der Ticketserver ist nicht erreichbar:** Er liegt in einem anderen Netz. Pakete dorthin schickt Kasse 2 an ihr Standardgateway. Die eingetragene Adresse 172.22.6.62 gehört aber zum Netz 172.22.6.0/26 und nicht zum eigenen Netz. Unter dieser Adresse antwortet kein Router, die Pakete kommen nicht hinaus.',
          ],
          bewertung: ['Standardgateway als Fehler genannt: 1 P', 'Kasse 1 im selben Netz, direkt ohne Gateway erreichbar: 1 P', 'Ticketserver in einem anderen Netz, der Weg geht nur über das Gateway: 1 P', 'eingetragene Adresse liegt nicht im eigenen Netz bzw. ist nicht die des Routers: 1 P'],
        },
        {
          nr: 'cb',
          punkte: 1,
          sp: ['AP1-14-3-1', 'AP1-14-2-1'],
          text: 'Geben Sie an, welcher Wert stattdessen eingetragen werden muss.',
          antwort: { art: 'text', zeilen: 1 },
          loesung: ['Standardgateway **172.22.6.126**, das ist die Adresse des Routers aus aa).'],
          bewertung: ['richtige Adresse 1 P', 'Folgefehler aus aa) ohne Abzug'],
        },
        {
          nr: 'd',
          punkte: 5,
          sp: ['AP1-12-3-2'],
          text: 'Jede Vorstellung wird mit einer Datenrate von 8 Mbit/s auf Video aufgezeichnet. Eine Vorstellung dauert 2 Stunden und 30 Minuten. Danach wird die Aufnahme in einen Cloudspeicher hochgeladen. Der Internetanschluss hat 250 Mbit/s im Download und 40 Mbit/s im Upload.\n\nBerechnen Sie die Größe einer Aufnahme in GiB (zwei Nachkommastellen) und die Dauer des Hochladens in Minuten (ganze Minuten).',
          antwort: {
            art: 'tabelle',
            kopf: ['Gesucht', 'Rechenweg und Ergebnis'],
            zeilen: [
              ['Größe einer Aufnahme in GiB', null],
              ['Dauer des Hochladens in Minuten', null],
            ],
          },
          loesung: [
            '**Größe:**\n- 2 h 30 min = 150 × 60 s = 9.000 s\n- 8 × 1.000 × 1.000 Bit/s × 9.000 s = 72.000.000.000 Bit\n- ÷ 8 = 9.000.000.000 Byte\n- ÷ 1.024 ÷ 1.024 ÷ 1.024 = 8,3819 GiB ≈ **8,38 GiB**',
            '**Dauer:** Hochladen ist ein Upload, also zählen die 40 Mbit/s.\n- 72.000.000.000 Bit ÷ 40.000.000 Bit/s = 1.800 s\n- 1.800 s ÷ 60 = **30 min**',
          ],
          bewertung: ['Dauer der Vorstellung in Sekunden (9.000 s): 1 P', 'Datenmenge in Bit oder Byte: 1 P', 'Umrechnung in GiB mit 1.024: 1 P', 'Rechnung mit der Uploadrate: 1 P', 'Ergebnis in Minuten: 1 P', 'Folgefehler ohne Abzug'],
        },
        {
          nr: 'e',
          punkte: 4,
          sp: ['AP1-12-3-3', 'AP1-17-3-2'],
          text: 'Am Eingang hängen zwei Anzeigetafeln. Jede Tafel nimmt im Betrieb 180 W auf, im Standby 4 W. Die Tafeln laufen an 60 Spieltagen je 6 Stunden. In der übrigen Zeit des Jahres (365 Tage) sind sie bisher im Standby. Eine kWh kostet 0,35 €.\n\nBerechnen Sie die gesuchten Werte für beide Tafeln zusammen.',
          antwort: {
            art: 'tabelle',
            kopf: ['Gesucht', 'Rechenweg und Ergebnis'],
            zeilen: [
              ['Energie im Betrieb je Jahr in kWh', null],
              ['Energie im Standby je Jahr in kWh', null],
              ['Stromkosten je Jahr', null],
              ['Ersparnis je Jahr, wenn die Tafeln statt im Standby ganz vom Strom getrennt sind', null],
            ],
          },
          loesung: [
            '- Betriebsstunden: 60 × 6 h = 360 h\n- Energie im Betrieb: 2 × 180 W × 360 h ÷ 1.000 = **129,6 kWh**\n- Stunden im Standby: 365 × 24 h − 360 h = 8.760 h − 360 h = 8.400 h\n- Energie im Standby: 2 × 4 W × 8.400 h ÷ 1.000 = **67,2 kWh**\n- Stromkosten: (129,6 kWh + 67,2 kWh) × 0,35 €/kWh = 196,8 kWh × 0,35 €/kWh = **68,88 €**\n- Ersparnis: 67,2 kWh × 0,35 €/kWh = **23,52 €**',
            'Ganz vom Strom trennen lassen sich die Tafeln zum Beispiel mit einer schaltbaren Steckdose.',
          ],
          bewertung: ['je richtigem Wert 1 P', 'Folgefehler ohne Abzug'],
        },
      ],
    },

    // ---------------------------------------------------------------- Aufgabe 3
    {
      id: 'ap1-03-3',
      art: 'sicherheit',
      titel: 'Daten schützen und die Umstellung begleiten',
      punkte: 25,
      sp: ['AP1-13-1-1'],
      situation: 'Im Büro der Freilichtbühne steht ein Server. Darauf liegen die Kundendaten, die Bestellungen, die Rechnungen und die Dienstpläne.',
      teile: [
        {
          nr: 'a',
          punkte: 6,
          sp: ['AP1-13-1-1', 'AP1-13-1-2'],
          text: 'In der letzten Saison gab es mehrere Vorfälle. Geben Sie zu jedem Vorfall das verletzte Schutzziel an und nennen Sie eine Maßnahme, die so einen Vorfall künftig verhindert oder seine Folgen verringert. Die erste Zeile ist ein Beispiel.',
          antwort: {
            art: 'tabelle',
            kopf: ['Vorfall', 'verletztes Schutzziel', 'Maßnahme'],
            zeilen: [
              ['Aus einem Auto wird ein Notebook mit Kundendaten gestohlen.', 'Vertraulichkeit', 'Festplatte des Notebooks verschlüsseln'],
              ['Eine Aushilfe ändert in der Preisliste auf dem Server den Preis der ersten Reihe von 38 € auf 18 €. Das fällt erst nach zwei Tagen auf.', null, null],
              ['Am Premierentag fällt der Server aus. Drei Stunden lang kann an der Kasse niemand die telefonischen Bestellungen nachsehen.', null, null],
              ['Eine Liste mit den Handynummern aller Aushilfen hängt am Kassenfenster. Gäste fotografieren sie.', null, null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Vorfall', 'Schutzziel', 'mögliche Maßnahmen (eine genügt)'],
                zeilen: [
                  ['geänderter Preis', 'Integrität', 'Schreibrecht auf die Preisliste nur für die Leitung (nur nötige Rechte vergeben); Änderungen protokollieren; Änderung erst nach Freigabe durch eine zweite Person'],
                  ['Server fällt aus', 'Verfügbarkeit', 'zwei Festplatten mit ständig gleichem Inhalt (RAID 1); tägliche Datensicherung, damit der Server nach einem Defekt schneller wieder läuft; Ersatzgerät bereithalten; unterbrechungsfreie Stromversorgung (USV); Servicevertrag mit kurzer Wiederherstellungszeit; Bestellliste vor jeder Vorstellung zusätzlich ausdrucken'],
                  ['Telefonliste am Fenster', 'Vertraulichkeit', 'Liste nur digital und mit Zugriffsrechten bereitstellen; Listen verschlossen aufbewahren; Mitarbeitende zum Umgang mit personenbezogenen Daten schulen'],
                ],
              },
            },
            'Andere sinnvolle Maßnahmen sind richtig.',
          ],
          bewertung: ['je richtigem Schutzziel 1 P', 'je Maßnahme, die zum Vorfall passt, 1 P'],
        },
        {
          nr: 'b',
          punkte: 4,
          sp: ['AP1-13-2-3'],
          text: 'Der Server soll künftig so gesichert werden: Montags um 23 Uhr läuft eine Vollsicherung, an allen anderen Tagen um 23 Uhr eine Teilsicherung. Die Teilsicherung kann differenziell oder inkrementell sein.\n\nAngenommen, am Samstag um 16 Uhr fällt die Festplatte des Servers aus. Ergänzen Sie die Tabelle.',
          antwort: {
            art: 'tabelle',
            kopf: ['Frage', 'Ihre Antwort'],
            zeilen: [
              ['Welche Sicherungen sind nötig, wenn **differenziell** gesichert wurde?', null],
              ['Welche Sicherungen sind nötig, wenn **inkrementell** gesichert wurde?', null],
              ['Welche Daten sind bei beiden Verfahren verloren?', null],
              ['Um 20 Uhr beginnt die Vorstellung. Mit welchem Verfahren ist der Server meist schneller wiederhergestellt? Begründen Sie.', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Frage', 'Antwort'],
                zeilen: [
                  ['differenziell', 'die Vollsicherung vom Montag und die letzte differenzielle Sicherung vom Freitag'],
                  ['inkrementell', 'die Vollsicherung vom Montag und alle inkrementellen Sicherungen danach: Dienstag, Mittwoch, Donnerstag und Freitag, in dieser Reihenfolge'],
                  ['verlorene Daten', 'alles, was nach der Sicherung am Freitag um 23 Uhr bis zum Ausfall am Samstag um 16 Uhr gespeichert wurde'],
                  ['schneller wiederhergestellt', 'differenziell, denn es müssen nur zwei Sicherungen eingespielt werden statt fünf'],
                ],
              },
            },
          ],
          bewertung: ['je richtiger Zeile 1 P', 'bei inkrementell müssen alle vier Teilsicherungen genannt sein', 'letzte Zeile: der Punkt zählt nur mit Begründung'],
        },
        {
          nr: 'ca',
          punkte: 2,
          sp: ['AP1-13-3-1'],
          text: 'Herr Oduya aus der Buchhaltung bekommt am Freitagnachmittag diese Nachricht auf sein Diensthandy.\n\nNennen Sie zwei Merkmale, die auf einen Betrug hindeuten.',
          vorgaben: [
            {
              hinweis:
                '„Guten Tag Herr Oduya, hier Klara Tannhof, das ist meine neue Nummer. Die Künstleragentur hat ihre Bank gewechselt. Überweisen Sie die Gage von 7.800 € bitte noch heute bis 17 Uhr auf das neue Konto, die IBAN schicke ich gleich. Ich bin in einer Besprechung und kann nicht telefonieren. Sprechen Sie bitte mit niemandem darüber.“',
            },
          ],
          antwort: { art: 'text', zeilen: 3 },
          loesung: [
            '- angeblich neue Handynummer\n- Zeitdruck: noch heute bis 17 Uhr\n- Bitte um Geheimhaltung\n- Die Absenderin will nicht angerufen werden, eine Rückfrage wird verhindert.\n- plötzlich eine andere Bankverbindung\n- hoher Betrag, der nicht auf dem üblichen Weg angewiesen wird\n- Andere sinnvolle Antworten sind richtig.',
          ],
          bewertung: ['je Merkmal 1 P (max. 2)'],
        },
        {
          nr: 'cb',
          punkte: 2,
          sp: ['AP1-20-1-3', 'AP1-13-3-1'],
          text: 'Beschreiben Sie eine Regel für die Buchhaltung, die verhindert, dass wegen so einer Nachricht Geld überwiesen wird.',
          antwort: { art: 'text', zeilen: 4 },
          loesung: [
            'Mögliche Regeln (eine genügt):\n- **Rückruf:** Vor der Überweisung ruft die Buchhaltung die Person an, und zwar unter der Nummer, die im Betrieb schon bekannt ist. Die Nummer aus der Nachricht zählt nicht. So fällt eine falsche Absenderin auf.\n- **Vier-Augen-Prinzip:** Zahlungen ab einem festgelegten Betrag muss eine zweite Person prüfen und freigeben. So kann eine getäuschte Person allein kein Geld überweisen.\n- **Neue Bankverbindung prüfen:** Eine geänderte IBAN wird erst benutzt, wenn der Zahlungsempfänger sie über den bekannten Kontakt bestätigt hat.',
          ],
          bewertung: ['konkrete Regel genannt: 1 P', 'beschrieben, wie sie abläuft oder warum sie den Schaden verhindert: 1 P', '„besser aufpassen“ oder nur „Schulung“ ohne Inhalt: 0 P'],
        },
        {
          nr: 'd',
          punkte: 3,
          sp: ['AP1-20-1-3'],
          text: 'Die Verwaltung des Ticketshops läuft im Browser. Die Festangestellten melden sich dort künftig mit einem Passkey statt mit einem Passwort an. Ein Passkey besteht aus einem privaten und einem öffentlichen Schlüssel.\n\nGeben Sie an, wo die beiden Schlüssel liegen. Begründen Sie außerdem, warum Betrüger mit einer gefälschten Anmeldeseite keinen Passkey erbeuten können.',
          antwort: { art: 'text', zeilen: 5 },
          loesung: [
            '- **Privater Schlüssel:** Er liegt bei der Person, z. B. auf dem Smartphone, im Notebook, im Passwortmanager oder auf einem Sicherheitsschlüssel. Benutzen kann ihn nur, wer das Gerät mit Fingerabdruck, Gesicht oder PIN freigibt.\n- **Öffentlicher Schlüssel:** Er liegt beim Anbieter, hier beim Ticketshop.',
            '**Begründung:** Es gibt kein Passwort, das man auf der falschen Seite eintippen könnte. Der private Schlüssel wird nie an die Webseite übertragen, und die PIN bleibt auf dem Gerät. Außerdem gehört der Passkey fest zur echten Internetadresse: Auf einer gefälschten Seite mit anderer Adresse bietet das Gerät ihn gar nicht an.',
          ],
          bewertung: ['Speicherorte: je 0,5 P', 'Begründung: 2 P (z. B. es gibt kein Passwort zum Eintippen, der private Schlüssel wird nicht verschickt, der Passkey gilt nur für die echte Adresse; ein Gedanke gut erklärt genügt)'],
        },
        {
          nr: 'e',
          punkte: 3,
          sp: ['AP1-13-3-3'],
          text: 'Ein Gast hat in der letzten Saison vier Karten gekauft und schreibt nun: „Bitte löschen Sie alle Daten, die Sie über mich gespeichert haben.“\n\nEntscheiden Sie für jede Angabe, ob die Freilichtbühne sie jetzt löschen muss, und begründen Sie kurz.',
          antwort: {
            art: 'tabelle',
            kopf: ['Gespeicherte Angabe', 'jetzt löschen? Begründung'],
            zeilen: [
              ['Rechnung über die vier Karten aus dem letzten Juli', null],
              ['E-Mail-Adresse im Newsletter-Verteiler (der Gast hatte sich selbst angemeldet)', null],
              ['Notiz in der Kundentabelle: „sitzt gern in Reihe 3“', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['Angabe', 'löschen?', 'Begründung'],
                zeilen: [
                  ['Rechnung', 'nein', 'Das Gesetz schreibt vor, dass Rechnungen aufbewahrt werden. Gelöscht wird erst, wenn die Frist abgelaufen ist.'],
                  ['E-Mail-Adresse im Newsletter-Verteiler', 'ja', 'Grundlage war die Einwilligung. Mit der Bitte um Löschung ist sie widerrufen, damit fehlt die Erlaubnis.'],
                  ['Notiz zum Sitzplatz', 'ja', 'Die Angabe wird nicht mehr gebraucht, und kein Gesetz verlangt, sie aufzubewahren.'],
                ],
              },
            },
          ],
          bewertung: ['je Zeile: richtige Entscheidung mit Begründung 1 P', 'Entscheidung ohne Begründung: 0 P'],
        },
        {
          nr: 'fa',
          punkte: 1,
          sp: ['AP1-18-2-1'],
          text: 'Einige Aushilfen stehen seit vielen Jahren am Einlass und reißen dort die Papierkarten ab. Eine von ihnen sagt: „Mit so einem Scanner komme ich doch nie zurecht. Und hinter mir stehen 800 Leute.“\n\nNennen Sie die Ursache der Ablehnung, die aus dieser Aussage deutlich wird.',
          antwort: { art: 'text', zeilen: 2 },
          loesung: ['Angst vor Überforderung: die Sorge, mit der neuen Technik nicht zurechtzukommen und sich vor den Gästen zu blamieren. Richtig ist auch „Angst vor Kompetenzverlust“ oder „fehlendes Wissen über das Gerät“.'],
          bewertung: ['passende Ursache 1 P', 'nur „Angst“: 0 P, es fehlt, wovor', '„Gewohnheit“: 0 P, das steht nicht in der Aussage'],
        },
        {
          nr: 'fb',
          punkte: 4,
          sp: ['AP1-18-2-1'],
          text: 'Beschreiben Sie zwei Maßnahmen, mit denen die Freilichtbühne diesen Aushilfen die Umstellung erleichtert.',
          antwort: { art: 'text', zeilen: 6 },
          loesung: [
            'Zum Beispiel:\n- **Üben vor dem Saisonstart:** Bei einer Generalprobe scannen die Aushilfen echte Testkarten. Sie machen Fehler, bevor Gäste da sind, und gewinnen Sicherheit.\n- **Schulung am Gerät:** Jemand zeigt den Ablauf am Einlass in kleinen Gruppen. Fragen lassen sich sofort klären.\n- **Feste Ansprechperson am Einlass:** An den ersten Abenden steht eine geschulte Person dabei. So bleibt niemand mit einem Problem allein.\n- **Kurzanleitung mit Bildern:** Eine Karte am Gerät zeigt die drei wichtigsten Schritte und was bei einer Fehlermeldung zu tun ist.\n- **Langsamer Übergang:** Zuerst arbeiten je eine erfahrene und eine neue Person zusammen, oder es gibt anfangs noch eine Reihe mit Papierkarten.\n- **Vorteile zeigen:** Gefälschte oder doppelte Karten erkennt das Gerät von selbst, Diskussionen mit Gästen werden seltener.\n- Andere sinnvolle Antworten sind richtig.',
          ],
          bewertung: ['je Maßnahme 2 P: 1 P für die Maßnahme, 1 P für ihre Wirkung oder den Bezug zur Situation', 'nur Stichwort, z. B. „Schulung“: 1 P'],
        },
      ],
    },

    // ---------------------------------------------------------------- Aufgabe 4
    {
      id: 'ap1-03-4',
      art: 'programmieren',
      titel: 'Den Ticketshop entwickeln',
      punkte: 25,
      sp: ['AP1-11-1-1'],
      situation: 'Ihr Team entwickelt den Ticketshop, in dem die Gäste ihre Karten kaufen. Sie arbeiten an der Datenbank und an einigen Funktionen mit.',
      teile: [
        {
          nr: 'a',
          punkte: 7,
          sp: ['AP1-11-3-1'],
          text: 'Der Anfang des Datenmodells ist gezeichnet. Ergänzen Sie das ER-Diagramm in Chen-Notation nach dieser Beschreibung. Tragen Sie alle Kardinalitäten ein. Jede neue Entität braucht einen Primärschlüssel, legen Sie notfalls selbst einen an.\n- Eine Bestellung kann Karten für mehrere Vorstellungen enthalten. Für eine Vorstellung gibt es viele Bestellungen.\n- Gespeichert wird, wie viele Karten eine Bestellung für eine Vorstellung enthält.\n- Eine Vorstellung hat eine Vorstellungsnummer und einen Beginn (Datum und Uhrzeit).\n- Eine Vorstellung zeigt genau ein Stück. Dasselbe Stück läuft an vielen Abenden. Zu einem Stück werden Titel und Dauer gespeichert.',
          vorgaben: [{ titel: 'Begonnenes ER-Diagramm', diagramm: erVorgabe }],
          antwort: { art: 'papier' },
          loesung: [
            { titel: 'Musterlösung', diagramm: erLoesung },
            'Element für Element:\n- Entität „Vorstellung“ mit VorstellungsNr (unterstrichen) und Beginn\n- Entität „Stück“ mit Titel, Dauer und einem selbst angelegten Primärschlüssel, z. B. StückNr (unterstrichen). Der Titel ist ungeeignet, denn zwei Stücke können gleich heißen.\n- Beziehung „enthält“ zwischen Bestellung und Vorstellung mit n:m\n- Attribut „Anzahl“ an der Beziehung „enthält“, denn die Zahl hängt von der Bestellung **und** von der Vorstellung ab\n- Beziehung „zeigt“ zwischen Vorstellung und Stück: n an der Vorstellung, 1 am Stück',
          ],
          bewertung: [
            'Entität Vorstellung mit Beginn: 1 P',
            'Entität Stück mit Titel und Dauer: 1 P',
            'Primärschlüssel in beiden neuen Entitäten: 1 P',
            'Beziehung zwischen Bestellung und Vorstellung: 1 P',
            'Kardinalität n:m an dieser Beziehung: 1 P',
            'Anzahl der Karten an der Beziehung (nicht an Bestellung oder Vorstellung): 1 P',
            'Beziehung zwischen Vorstellung und Stück mit n:1: 1 P',
            'andere passende Beziehungsnamen sind richtig',
            'auch richtig: statt n:m eine eigene Entität, z. B. „Bestellposition“, mit Primärschlüssel und Anzahl, dazu je eine 1:n-Beziehung zu Bestellung und Vorstellung (volle Punkte)',
          ],
        },
        {
          nr: 'b',
          punkte: 3,
          sp: ['AP1-20-1-1'],
          text: 'Die Aushilfen werden für ihre Aufgaben geschult. In der relationalen Datenbank gibt es dafür die Tabellen Aushilfe (Primärschlüssel AushilfeNr) und Schulung (Primärschlüssel SchulungsNr). Eine Aushilfe besucht mehrere Schulungen, jede höchstens einmal. An einer Schulung nehmen mehrere Aushilfen teil. Zu jeder Teilnahme wird das Testergebnis gespeichert. Um beide Tabellen zu verknüpfen, wird eine weitere Tabelle gebraucht.\n\nGeben Sie für diese Tabelle einen passenden Namen und alle Spalten an. Kennzeichnen Sie Primärschlüssel mit PK und Fremdschlüssel mit FK.',
          antwort: { art: 'text', zeilen: 5 },
          loesung: [
            {
              tabelle: {
                titel: 'Tabelle Teilnahme',
                kopf: ['Spalte', 'Schlüssel', 'Bedeutung'],
                zeilen: [
                  ['AushilfeNr', 'PK, FK', 'verweist auf die Tabelle Aushilfe'],
                  ['SchulungsNr', 'PK, FK', 'verweist auf die Tabelle Schulung'],
                  ['Testergebnis', '–', 'Ergebnis dieser Aushilfe in dieser Schulung'],
                ],
              },
            },
            'AushilfeNr und SchulungsNr sind **zusammen** der Primärschlüssel: Jede Kombination kommt nur einmal vor. Eine eigene Nummer als Primärschlüssel (z. B. TeilnahmeNr) ist auch richtig, dann sind AushilfeNr und SchulungsNr nur Fremdschlüssel.',
          ],
          bewertung: ['beide Primärschlüssel als Spalten und als FK gekennzeichnet: 1 P', 'Primärschlüssel der neuen Tabelle richtig gekennzeichnet: 1 P', 'Spalte für das Testergebnis: 1 P', 'jeder sinnvolle Tabellenname ist richtig'],
        },
        {
          nr: 'ca',
          punkte: 6,
          sp: ['AP1-11-1-1'],
          text: 'Gäste wollen meist nebeneinander sitzen. Die Funktion `suchePlaetze` sucht in einer Sitzreihe nach genügend freien Plätzen nebeneinander und gibt den Index des ersten dieser Plätze zurück.\n\nFühren Sie einen Schreibtischtest für den Aufruf `suchePlaetze([0, 0, 1, 0, 1, 0, 0, 0, 1], 3)` durch. Tragen Sie für jeden Durchlauf den Wert von `frei` ein, den die Variable nach Zeile 8 hat. Findet ein Durchlauf nicht statt, tragen Sie „–“ ein. Geben Sie zum Schluss den Rückgabewert an.',
          vorgaben: [
            {
              titel: 'Pseudocode',
              nummern: true,
              code: 'funktion suchePlaetze(reihe: Ganzzahl[], anzahl: Ganzzahl): Ganzzahl\n  frei = 0\n  für i = 0 bis länge(reihe) - 1\n    wenn reihe[i] == 0 dann\n      frei = frei + 1\n    sonst\n      frei = 0\n    ende wenn\n    wenn frei == anzahl dann\n      rückgabe i - anzahl + 1\n    ende wenn\n  ende für\n  rückgabe -1\nende funktion',
            },
            { hinweis: 'Im Array `reihe` steht für jeden Platz eine 0 (frei) oder eine 1 (belegt). `anzahl` ist die Zahl der gewünschten Plätze. `länge(reihe)` liefert die Anzahl der Elemente, der erste Index ist 0.' },
          ],
          antwort: {
            art: 'tabelle',
            kopf: ['i', 'reihe[i]', 'frei'],
            zeilen: [
              ['0', '0', null],
              ['1', '0', null],
              ['2', '1', null],
              ['3', '0', null],
              ['4', '1', null],
              ['5', '0', null],
              ['6', '0', null],
              ['7', '0', null],
              ['8', '1', null],
              ['Rückgabewert', '', null],
            ],
          },
          loesung: [
            {
              tabelle: {
                kopf: ['i', 'reihe[i]', 'frei', 'was passiert'],
                zeilen: [
                  ['0', '0', '1', 'Platz frei'],
                  ['1', '0', '2', 'Platz frei'],
                  ['2', '1', '0', 'Platz belegt, die Zählung beginnt neu'],
                  ['3', '0', '1', 'Platz frei'],
                  ['4', '1', '0', 'Platz belegt, die Zählung beginnt neu'],
                  ['5', '0', '1', 'Platz frei'],
                  ['6', '0', '2', 'Platz frei'],
                  ['7', '0', '3', 'frei == anzahl, die Funktion endet mit der Rückgabe'],
                  ['8', '1', '–', 'findet nicht mehr statt'],
                ],
              },
            },
            'Rückgabewert: 7 − 3 + 1 = **5**. Frei sind die Plätze mit dem Index 5, 6 und 7.',
          ],
          bewertung: ['je richtigem Wert von frei für i = 0 bis 7: 0,5 P (max. 4)', 'Durchlauf i = 8 findet nicht statt: 1 P', 'Rückgabewert 5: 1 P', 'Folgefehler werden weitergerechnet'],
        },
        {
          nr: 'cb',
          punkte: 3,
          sp: ['AP1-11-1-2'],
          text: 'In einer älteren Fassung der Funktion fehlen die Zeilen 6 und 7 (`sonst` und `frei = 0`). Diese Fassung wird mit `suchePlaetze([0, 1, 0, 0, 1], 3)` aufgerufen.\n\nGeben Sie den Rückgabewert der älteren Fassung an und erläutern Sie den Fehler, der durch die fehlenden Zeilen entsteht.',
          antwort: { art: 'text', zeilen: 6 },
          loesung: [
            '**Rückgabewert: 1.** `frei` hat nacheinander die Werte 1, 1, 2, 3. Bei i = 3 ist `frei == 3`, zurückgegeben wird 3 − 3 + 1 = 1.',
            '**Fehler:** Bei einem belegten Platz wird `frei` nicht auf 0 zurückgesetzt. Die Funktion zählt deshalb alle freien Plätze der Reihe zusammen, auch wenn ein belegter Platz dazwischen liegt. Sie meldet hier drei Plätze ab Index 1, obwohl der Platz mit dem Index 1 belegt ist und höchstens zwei freie Plätze nebeneinander liegen. Richtig wäre der Rückgabewert −1.',
          ],
          bewertung: ['Rückgabewert 1: 1 P', 'Ursache: Der Zähler wird bei einem belegten Platz nicht zurückgesetzt: 1 P', 'Folge: Plätze werden gemeldet, die nicht nebeneinander frei sind: 1 P'],
        },
        {
          nr: 'd',
          punkte: 6,
          sp: ['AP1-20-1-1', 'AP1-11-1-2'],
          text: 'Nach der Saison soll das Programm das Stück nennen, für das am meisten Karten verkauft wurden.\n\nSchreiben Sie dafür die Funktion `beliebtestesStueck` in Pseudocode. Sie bekommt zwei gleich lange Arrays. In `titel` stehen die Titel der Stücke, in `verkauft` die Zahl der verkauften Karten. Werte mit demselben Index gehören zusammen. Jedes Array hat mindestens ein Element, `länge(verkauft)` liefert die Anzahl. Die Funktion gibt den Titel des Stücks mit den meisten verkauften Karten zurück. Haben mehrere Stücke gleich viele, genügt eines davon.',
          vorgaben: [
            {
              tabelle: {
                titel: 'Beispiel: Die Funktion gibt „Sommernacht“ zurück.',
                kopf: ['Index', '0', '1', '2', '3'],
                zeilen: [
                  ['titel', 'Räuberball', 'Sommernacht', 'Moorgeister', 'Chorabend'],
                  ['verkauft', '512', '804', '760', '391'],
                ],
              },
            },
          ],
          antwort: { art: 'code', zeilen: 12, rahmen: 'funktion beliebtestesStueck(titel: Text[], verkauft: Ganzzahl[]): Text\n…\nende funktion' },
          loesung: [
            {
              code: 'funktion beliebtestesStueck(titel: Text[], verkauft: Ganzzahl[]): Text\n  max = verkauft[0]\n  position = 0\n  für i = 1 bis länge(verkauft) - 1\n    wenn verkauft[i] > max dann\n      max = verkauft[i]\n      position = i\n    ende wenn\n  ende für\n  rückgabe titel[position]\nende funktion',
              titel: 'Mögliche Lösung',
            },
            'So geht die Funktion vor: Sie merkt sich den ersten Wert als bisher größten. Dann vergleicht sie jeden weiteren Wert damit. Ist er größer, ersetzt sie den gemerkten Wert und die Position. Am Ende liefert die Position den passenden Titel.',
            'Auch richtig: `max = 0` als Startwert, denn Verkaufszahlen sind nie negativ, die Schleife bei i = 0 beginnen, `>=` statt `>`, den Titel statt der Position merken oder nur die Position merken und mit `verkauft[position]` vergleichen.',
          ],
          bewertung: [
            'Startwerte vor der Schleife: 1 P',
            'Schleife über alle Elemente, ohne über das Ende hinauszulaufen: 1 P',
            'Vergleich des aktuellen Werts mit dem bisher größten: 1 P',
            'neuen größten Wert merken: 1 P',
            'Position oder Titel dazu merken: 1 P',
            'Rückgabe des Titels nach der Schleife: 1 P',
            'wer nur die Position merkt und damit richtig vergleicht, bekommt beide Punkte fürs Merken',
            'die Schreibweise des Pseudocodes ist frei, Lösungen in einer Programmiersprache sind richtig',
          ],
        },
      ],
    },
  ],
};
