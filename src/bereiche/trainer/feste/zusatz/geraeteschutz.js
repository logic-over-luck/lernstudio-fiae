// Feste Aufgaben zu Z3 Geräte und Daten schützen (AP1-20-1-3). Format: ../../modellieren/README.md, dazu `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
import { wahl } from '../rechnen/hilfen.js';

const SP = 'AP1-20-1-3';
const RAUM = ['AP1'];

const OPT_LOESCHEN = ['vollständig überschreiben', 'Löschfunktion des Herstellers (Secure Erase)', 'zerstören, z. B. schreddern', 'nur den Schlüssel sicher löschen'];
const OPT_ZIFFER = ['Schutz gegen Wasser', 'Schutz gegen Staub und Fremdkörper', 'Schutz gegen Stürze', 'Schutz gegen Hitze'];

export default [
  {
    id: 'z3-1',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1'],
    titel: 'Ohne Passwort ins Portal des Blumengroßhandels',
    text: 'Ein Blumengroßhandel stellt sein Bestellportal um. Die Beschäftigten melden sich künftig nur noch mit einem **Passkey** an, Passwörter gibt es nicht mehr.\na) Geben Sie an, wo der private und wo der öffentliche Schlüssel liegt.\nb) Beschreiben Sie, wie eine Verkäuferin den Passkey auf ihrem Smartphone bei der Anmeldung freigibt.\nc) Eine gefälschte Mail führt sie auf eine Seite, die genauso aussieht wie das Portal, aber eine andere Adresse hat. Erläutern Sie, warum der Betrug hier nicht klappt.',
    musterText:
      'a) Der private Schlüssel liegt auf dem Smartphone der Verkäuferin oder in ihrem Passwort-Manager. Der öffentliche liegt beim Bestellportal.\nb) Sie öffnet das Portal und gibt den privaten Schlüssel mit Fingerabdruck, Gesicht oder PIN frei. Das Smartphone beweist dem Portal damit, dass es den Schlüssel hat.\nc) Der Passkey passt nur zur echten Adresse des Portals. Auf der falschen Seite funktioniert er nicht. Ein Passwort, das sie dort eintippen könnte, gibt es nicht.',
    pruefliste: [
      'a) Der **private** Schlüssel liegt **bei der Verkäuferin**: auf dem Smartphone oder im Passwort-Manager',
      'a) Der **öffentliche** Schlüssel liegt **beim Portal** (beim Dienst)',
      'b) Die Freigabe geschieht mit **Fingerabdruck, Gesicht oder PIN** (eins davon genügt)',
      'c) Ein Grund genannt: Der Passkey passt nur zur **echten Adresse**, oder es gibt **kein Passwort** zum Verraten',
    ],
    hinweise: 'Der Fingerabdruck wird nicht ans Portal geschickt. Er gibt nur auf dem Smartphone den Schlüssel frei. Die PIN gilt ebenfalls nur für das Gerät, sie ist kein Passwort für das Portal.',
  },
  {
    id: 'z3-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2', 'K3'],
    titel: 'Ein unruhiger Montag beim Kanuverleih',
    text: 'Bei einer Kette von Kanuverleihen kommen an einem Montag mehrere Meldungen zusammen. Alle Diensthandys werden mit einem Mobile Device Management (MDM) verwaltet.',
    felder: [
      wahl(
        'a',
        'Jonas isst zu Mittag. Auf dem Handy erscheint dreimal „Anmeldung bestätigen?“. Er meldet sich gerade nirgends an. Was ist am wahrscheinlichsten passiert?',
        [
          'Jemand kennt sein Passwort und versucht, sich damit anzumelden.',
          'Das Handy braucht ein Update und fragt deshalb mehrmals nach.',
          'Sein Passwort ist abgelaufen.',
          'Jemand hat den Fingerabdruck von Jonas kopiert.',
        ],
        'Jemand kennt sein Passwort und versucht, sich damit anzumelden.',
      ),
      wahl(
        'b',
        'Was soll Jonas tun?',
        [
          'einmal bestätigen, damit die Meldungen aufhören',
          'die Meldungen nicht beachten und weiter essen',
          'ablehnen, die IT informieren und das Passwort ändern',
          'das Handy ausschalten und morgen weitersehen',
        ],
        'ablehnen, die IT informieren und das Passwort ändern',
      ),
      wahl(
        'c',
        'Die Buchhalterin bekommt einen Anruf. Die Stimme klingt genau wie die des Chefs: „Überweisen Sie sofort 12.000 €, und sagen Sie niemandem etwas.“ Was ist richtig?',
        [
          'Sie überweist, denn sie hat die Stimme des Chefs eindeutig erkannt.',
          'Sie legt auf und ruft den Chef unter der Nummer an, die sie schon kennt.',
          'Sie lässt sich eine Nummer geben und ruft dort zurück.',
          'Sie überweist erst einmal nur die Hälfte.',
        ],
        'Sie legt auf und ruft den Chef unter der Nummer an, die sie schon kennt.',
      ),
      wahl(
        'd',
        'Ein Diensthandy wurde aus einem Boot gestohlen. Was kann die IT mit dem MDM tun?',
        [
          'das Handy aus der Ferne einschalten',
          'verhindern, dass jemand die SIM-Karte aus dem Handy herausnimmt',
          'den Namen des Diebes herausfinden',
          'dem Handy den Befehl schicken, sich zu sperren oder zu löschen',
        ],
        'dem Handy den Befehl schicken, sich zu sperren oder zu löschen',
      ),
      wahl(
        'e',
        'Das Handy ist gerade ausgeschaltet. Wann wirkt dieser Befehl?',
        ['sofort, auch ohne Strom', 'erst, wenn das Handy wieder online ist', 'nie, der Befehl verfällt sofort', 'erst, wenn jemand die SIM-Karte wechselt'],
        'erst, wenn das Handy wieder online ist',
      ),
      wahl(
        'g',
        'Der Betrieb will Passwörter durch Passkeys ersetzen. Welche Aussage stimmt?',
        [
          'Der private Schlüssel wird bei jeder Anmeldung an den Dienst geschickt.',
          'Der öffentliche Schlüssel muss geheim bleiben.',
          'Beide Schlüssel liegen beim Dienst.',
          'Der private Schlüssel wird mit Fingerabdruck, Gesicht oder PIN freigegeben.',
        ],
        'Der private Schlüssel wird mit Fingerabdruck, Gesicht oder PIN freigegeben.',
      ),
    ],
    loesung: [
      'Die Meldung kommt meist erst **nach** dem richtigen Passwort. Der Angreifer kennt es also wahrscheinlich schon und braucht nur noch die Bestätigung.',
      'Ablehnen allein genügt nicht: Das Passwort ist wahrscheinlich bekannt und muss **geändert** werden. Die IT muss davon wissen.',
      'Eine Stimme lässt sich mit KI nachmachen. Sicher ist nur der Rückruf unter der **schon bekannten** Nummer. Eine Nummer vom Anrufer führt wieder zum Betrüger.',
      'Mit dem MDM kann die IT Geräte **aus der Ferne sperren oder löschen**. Das klappt erst, wenn das Handy **online** ist. Bis dahin schützen Sperrcode und Verschlüsselung.',
      'Beim Passkey bleibt der **private** Schlüssel beim Nutzer und wird nicht verschickt. Den **öffentlichen** darf jeder kennen, er liegt beim Dienst.',
    ],
  },
  {
    id: 'z3-3',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K2'],
    titel: 'Neues Konto für die Bootswerft?',
    text: 'Die Buchhaltung einer Bootswerft bekommt eine Mail, angeblich von ihrem Holzhändler:\n„Wir haben die Bank gewechselt. Bitte überweisen Sie die offenen 9.400 € noch heute auf das neue Konto. Telefonisch sind wir nicht erreichbar, antworten Sie bei Fragen einfach auf diese Mail.“\na) Nennen Sie zwei Merkmale, die misstrauisch machen sollten.\nb) Beschreiben Sie, wie die Buchhaltung prüft, ob das neue Konto wirklich dem Holzhändler gehört.\nc) Erklären Sie, warum es nicht genügt, auf die Mail zu antworten.\nd) Nennen Sie eine Regel, nach der niemand eine Zahlung allein auslösen kann.',
    musterText:
      'a) Es soll noch heute überwiesen werden, und die Kontonummer ist neu.\nb) Sie ruft beim Holzhändler an, und zwar unter der Nummer, die sie schon aus früheren Rechnungen kennt. Vorher überweist sie nichts.\nc) Ist die Mail gefälscht, landet die Antwort beim Betrüger. Der bestätigt natürlich alles.\nd) Vier-Augen-Prinzip: Größere Zahlungen und neue Kontonummern muss eine zweite Person freigeben.',
    pruefliste: [
      'a) Erstes Merkmal, z. B. **Zeitdruck** („noch heute“), neue Bankverbindung, Rückfragen am Telefon angeblich nicht möglich',
      'a) Zweites, **anderes** Merkmal aus der Mail',
      'b) Die Buchhaltung **fragt beim Holzhändler nach**, z. B. mit einem Anruf',
      'b) Sie nimmt dafür eine **schon bekannte** Nummer oder Adresse, nicht eine aus der Mail',
      'c) Es steht da, dass die Antwort beim **Betrüger** landen würde',
      'd) Eine Regel, bei der **eine zweite Person** zustimmen muss, z. B. das Vier-Augen-Prinzip',
    ],
    hinweise:
      'Bei b) zählt auch ein persönlicher Besuch beim Holzhändler. „Die Mail genau durchlesen“ reicht nicht, denn gefälschte Mails sind heute oft fehlerfrei. Bei d) ist eine Schulung sinnvoll, sie verhindert aber nicht, dass eine Person allein überweist.',
  },
  {
    id: 'z3-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3'],
    titel: 'Tablets für die Zugbegleiter',
    text: 'Eine Regionalbahn gibt ihren 70 Zugbegleitern Tablets für die Fahrkartenkontrolle. Die IT will sie mit einem Mobile Device Management (MDM) verwalten.\na) Erklären Sie, was ein MDM ist.\nb) Nennen Sie drei Aufgaben, die das MDM für diese Tablets übernehmen kann.\nc) Ein Tablet bleibt im Zug liegen und ist weg. Beschreiben Sie, was die IT mit dem MDM tun kann und welche Voraussetzung dafür erfüllt sein muss.\nd) Das Tablet hat stundenlang keinen Empfang. Nennen Sie eine Einstellung, die die Daten in dieser Zeit schützt.',
    musterText:
      'a) Eine Software, mit der die IT alle mobilen Geräte des Betriebs zentral verwaltet.\nb) Apps verteilen, Updates verteilen, einen Sperrcode erzwingen\nc) Die IT kann das Tablet aus der Ferne sperren oder löschen. Dafür muss es online sein.\nd) Der Sperrcode oder die Verschlüsselung',
    pruefliste: [
      'a) Mobile Geräte werden **zentral verwaltet**',
      'b) Erste Aufgabe, z. B. **Apps verteilen**, Updates verteilen, Sperrcode erzwingen, Verschlüsselung erzwingen, WLAN einrichten',
      'b) Zweite, **andere** Aufgabe',
      'b) Dritte, **andere** Aufgabe',
      'c) Das Tablet wird aus der Ferne **gesperrt oder gelöscht**',
      'c) Voraussetzung: Das Tablet muss **online** sein',
      'd) **Sperrcode** oder **Verschlüsselung** genannt',
    ],
    hinweise:
      'Bei b) zählt auch das Sperren oder Löschen aus der Ferne. Bei c) darf die Voraussetzung auch heißen, dass das Tablet beim MDM angemeldet ist. Prüf dann, ob du weißt, warum es ohne Netz nicht klappt.',
  },
  {
    id: 'z3-5',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4'],
    titel: 'Vier Datenträger aus der Meinungsforschung',
    text: 'Ein Institut für Meinungsforschung mustert vier Datenträger aus. Auf allen sind Namen und Antworten von Befragten gespeichert. Wähle zu jedem das Verfahren, das sicher ist und am wenigsten Aufwand macht. Jedes Verfahren kommt genau einmal vor.',
    tabelle: {
      kopf: ['Nr.', 'Datenträger', 'Zustand', 'Danach'],
      zeilen: [
        ['1', 'HDD, nicht verschlüsselt', 'funktioniert', 'wird verkauft'],
        ['2', 'SSD, nicht verschlüsselt', 'funktioniert', 'wird verkauft'],
        ['3', 'HDD, nicht verschlüsselt', 'defekt, der PC erkennt sie nicht mehr', 'wird entsorgt'],
        ['4', 'HDD, seit dem ersten Tag vollständig verschlüsselt', 'funktioniert', 'wird verkauft'],
      ],
    },
    felder: [
      wahl('a', 'Datenträger 1', OPT_LOESCHEN, 'vollständig überschreiben'),
      wahl('b', 'Datenträger 2', OPT_LOESCHEN, 'Löschfunktion des Herstellers (Secure Erase)'),
      wahl('c', 'Datenträger 3', OPT_LOESCHEN, 'zerstören, z. B. schreddern'),
      wahl('d', 'Datenträger 4', OPT_LOESCHEN, 'nur den Schlüssel sicher löschen'),
      wahl(
        'e',
        'Warum würde bei Nummer 1 eine Schnellformatierung nicht genügen?',
        [
          'Sie dauert bei großen Festplatten zu lange.',
          'Sie beschädigt die Festplatte, danach kauft sie niemand mehr.',
          'Sie entfernt nur die Verweise, die Daten selbst sind noch da.',
          'Sie löscht nur die Programme, aber keine Dokumente oder Bilder.',
        ],
        'Sie entfernt nur die Verweise, die Daten selbst sind noch da.',
      ),
      wahl(
        'g',
        'Warum **muss** das Institut die Daten hier sicher löschen?',
        [
          'weil es personenbezogene Daten sind und der Datenschutz es verlangt',
          'weil die Datenträger sonst langsamer werden',
          'weil sonst die Garantie verfällt',
          'weil Käufer nur leere Datenträger bezahlen müssen',
        ],
        'weil es personenbezogene Daten sind und der Datenschutz es verlangt',
      ),
      wahl(
        'h',
        'Ein alter PC ohne Datenträger ist übrig und nicht mehr zu gebrauchen. Wohin damit?',
        ['in den Restmüll, denn es sind keine Daten mehr darauf', 'in den Container für Altglas und Metalldosen', 'zerlegt in die Gelbe Tonne', 'zur Sammelstelle oder zurück zum Händler'],
        'zur Sammelstelle oder zurück zum Händler',
      ),
    ],
    loesung: [
      'Nummer 1: Eine HDD, die noch läuft, kann man **vollständig überschreiben**. Danach ist sie leer und weiter nutzbar.',
      'Nummer 2: Eine SSD verteilt Daten selbst, beim Überschreiben können Reste bleiben. Deshalb **Secure Erase**.',
      'Nummer 3: Eine defekte Platte lässt sich nicht mehr überschreiben. Ein Fachmann käme aber vielleicht noch an die Daten. Also **zerstören**.',
      'Nummer 4: Alles darauf ist verschlüsselt. Ohne **Schlüssel** kann es niemand lesen. Überschreiben wäre auch sicher, dauert aber viel länger.',
      'Schnellformatieren entfernt nur die **Verweise**. Mit Spezialprogrammen lassen sich die Daten oft wiederherstellen.',
      'Altgeräte enthalten Schadstoffe und wertvolle Rohstoffe. Sie gehören zur **Sammelstelle** oder zum **Händler**, auch ohne Datenträger.',
    ],
  },
  {
    id: 'z3-6',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K5', 'K6'],
    titel: 'Neue Technik für die Höhlenforscher',
    text: 'Ein Institut für Höhlenforschung hat ein robustes Notebook gekauft, dazu ein externes Laufwerk für Messdaten. Sieh dir die Angaben an.',
    tabelle: {
      kopf: ['Angabe', 'Wert'],
      zeilen: [
        ['Firmware', 'UEFI'],
        ['Recheneinheiten', 'CPU, GPU, NPU'],
        ['Schutzart', 'IP53'],
        ['USB-C-Buchse links', 'Laden, Daten'],
        ['USB-C-Buchse rechts', 'Laden, Daten, DP Alt Mode'],
        ['Externes Laufwerk', '6 TB, noch leer und nicht eingerichtet'],
      ],
    },
    felder: [
      wahl('a', 'Welche Partitionstabelle passt für das externe Laufwerk?', ['MBR', 'NTFS', 'GPT', 'UEFI'], 'GPT'),
      wahl(
        'b',
        'Was wäre mit der älteren Partitionstabelle passiert?',
        ['Das Laufwerk wäre schneller, aber lauter.', 'Nur etwa 2 TiB wären nutzbar.', 'Alle Dateien wären automatisch verschlüsselt.', 'Nur Dateien bis 4 GB wären möglich.'],
        'Nur etwa 2 TiB wären nutzbar.',
      ),
      wahl(
        'c',
        'Wofür ist die NPU da?',
        [
          'Sie berechnet KI-Funktionen sparsam direkt auf dem Notebook.',
          'Sie versorgt das Notebook mit Strom.',
          'Sie verbindet das Notebook mit dem Netzwerk.',
          'Sie speichert große Datenmengen dauerhaft, auch ohne Strom.',
        ],
        'Sie berechnet KI-Funktionen sparsam direkt auf dem Notebook.',
      ),
      wahl('d', 'Wofür steht bei IP53 die **5**?', OPT_ZIFFER, 'Schutz gegen Staub und Fremdkörper'),
      wahl('e', 'Wofür steht bei IP53 die **3**?', OPT_ZIFFER, 'Schutz gegen Wasser'),
      wahl('g', 'An welche Buchse schließt man einen USB-C-Monitor an?', ['nur links', 'nur rechts', 'links oder rechts, beide gehen'], 'nur rechts'),
      wahl(
        'h',
        'An dieser Buchse bleibt der Monitor trotzdem schwarz, das Notebook lädt aber. Mit einem anderen USB-C-Kabel geht es sofort. Was war der Grund?',
        ['Die Buchse kann kein Bild ausgeben.', 'Der Monitor war auf den falschen Eingang gestellt.', 'Die NPU war ausgeschaltet.', 'Das erste Kabel war ein reines Ladekabel.'],
        'Das erste Kabel war ein reines Ladekabel.',
      ),
    ],
    loesung: [
      '6 TB sind mehr als 2 TiB, also **GPT**. NTFS ist ein Dateisystem, UEFI die Firmware des Notebooks.',
      'Die ältere Partitionstabelle heißt MBR. Sie verwaltet nur etwa **2 TiB**, der Rest bliebe ungenutzt.',
      'Die **NPU** ist auf KI spezialisiert. Sie braucht wenig Strom und entlastet CPU und GPU.',
      'Schutzart: erste Ziffer **Staub und Fremdkörper**, zweite Ziffer **Wasser**. Stürze und Hitze kommen darin nicht vor.',
      'Ein Bild gibt es nur an einer Buchse mit **DP Alt Mode** oder Thunderbolt, hier **rechts**.',
      'Mit einem anderen Kabel klappt es an derselben Buchse. Also lag es am **Kabel**: Es konnte laden, aber kein Bild übertragen.',
    ],
  },
  {
    id: 'z3-7',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5', 'K6'],
    titel: 'Aufräumen bei den Luftbildfotografen',
    text: 'Ein Betrieb für Luftbilder erneuert seine Technik.\na) Zehn alte PCs mit HDDs sollen an einen Verein verschenkt werden. Darauf waren Kundendaten. Der Chef hat die HDDs schnellformatiert und meint, das genügt. Erklären Sie, warum das nicht reicht, und nennen Sie ein sicheres Verfahren, nach dem der Verein die HDDs noch nutzen kann.\nb) Ein PC mit UEFI bekommt eine neue Festplatte mit 12 TB. Entscheiden Sie, ob sie mit MBR oder GPT eingerichtet wird, und begründen Sie das.\nc) Ein Monitor hängt mit einem USB-C-Kabel an einem Notebook. Das Notebook wird geladen, der Monitor bleibt schwarz. Nennen Sie zwei mögliche Ursachen.\nd) Das neue Smartphone für draußen hat die Schutzart IP68. Geben Sie an, wofür die 6 und wofür die 8 steht.',
    musterText:
      'a) Schnellformatieren entfernt nur die Verweise auf die Dateien. Die Daten sind noch da und lassen sich mit Spezialprogrammen oft lesen. Sicher ist es, die HDDs vollständig zu überschreiben.\nb) GPT. MBR verwaltet nur Laufwerke bis etwa 2 TiB, der größte Teil der 12 TB wäre nicht nutzbar.\nc) Die USB-C-Buchse des Notebooks gibt kein Bild aus. Oder das Kabel ist ein reines Ladekabel.\nd) Die 6 steht für den Schutz gegen Staub und Fremdkörper, die 8 für den Schutz gegen Wasser.',
    pruefliste: [
      'a) Begründet: Nur die **Verweise** sind weg, die Daten sind noch **da** oder wiederherstellbar',
      'a) Verfahren: die HDDs **vollständig überschreiben**, z. B. mit einem Löschprogramm',
      'b) Gewählt ist **GPT**',
      'b) Begründet mit der Grenze von MBR: nur etwa **2 TiB** nutzbar',
      'c) Erste Ursache, z. B. **Buchse ohne Bildausgabe** (kein DP Alt Mode), reines Ladekabel, falscher Eingang am Monitor gewählt',
      'c) Zweite, **andere** Ursache',
      'd) Die 6 steht für Schutz gegen **Staub und Fremdkörper**',
      'd) Die 8 steht für Schutz gegen **Wasser**',
    ],
    hinweise:
      'Bei a) zählt auch Secure Erase, viele HDDs können das. Schreddern wäre sicher, aber dann hätte der Verein nichts mehr davon. „Der Monitor ist kaputt“ ist bei c) möglich, sicherer sind Ursachen, die mit USB-C zu tun haben. „GPT ist neuer“ reicht bei b) als Begründung nicht.',
  },
];
