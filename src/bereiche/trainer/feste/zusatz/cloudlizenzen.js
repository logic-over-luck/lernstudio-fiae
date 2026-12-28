// Feste Aufgaben zu Z2 Cloudmodelle, Lizenzen, E-Rechnung und Prüfzeichen (AP1-20-1-2). Format: ../../modellieren/README.md, dazu freie Felder (`typ`),
// `art: 'schreiben'` und `probe`; nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js).
import { euro, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-20-1-2';
const RAUM = ['AP1'];

const OPT_MODELL = ['IaaS', 'PaaS', 'SaaS'];
const OPT_WER = ['die Brauerei', 'der Anbieter'];
const OPT_RECHT = ['einfaches Nutzungsrecht', 'ausschließliches Nutzungsrecht', 'Named-User-Lizenz', 'Concurrent-User-Lizenz', 'Volumenlizenz'];
const OPT_DATEI = ['E-Rechnung im Format XRechnung', 'E-Rechnung im Format ZUGFeRD', 'keine E-Rechnung'];

export default [
  {
    id: 'z2-1',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1'],
    titel: 'Drei Cloud-Angebote für die Brauerei',
    text: 'Eine Brauerei nutzt drei verschiedene Dienste aus der Cloud. Ordne jedem das passende Modell zu und gib an, wer sich kümmert.',
    tabelle: {
      kopf: ['Dienst', 'Beschreibung'],
      zeilen: [
        ['1', 'Die Brauerei hat eine App für Führungen selbst geschrieben. Sie lädt nur den Programmcode hoch, die Umgebung mit Datenbank steht beim Anbieter bereit.'],
        ['2', 'Der Vertrieb pflegt seine Kundendaten in einem fertigen Programm, das im Browser läuft. Bezahlt wird je Benutzer und Monat.'],
        ['3', 'Die IT mietet zwei virtuelle Server. Darauf installiert sie zuerst Linux und dann die Steuerung für die Abfüllanlage.'],
      ],
    },
    felder: [
      wahl('a', 'Dienst 1', OPT_MODELL, 'PaaS'),
      wahl('b', 'Dienst 2', OPT_MODELL, 'SaaS'),
      wahl('c', 'Dienst 3', OPT_MODELL, 'IaaS'),
      wahl('d', 'Dienst 1: Wer spielt Updates für das **Betriebssystem** ein?', OPT_WER, 'der Anbieter'),
      wahl('e', 'Dienst 1: Wer behebt Fehler in der **App**?', OPT_WER, 'die Brauerei'),
      wahl('f', 'Dienst 2: Wer aktualisiert das **Programm**?', OPT_WER, 'der Anbieter'),
      wahl('g', 'Dienst 3: Wer spielt Updates für das **Betriebssystem** ein?', OPT_WER, 'die Brauerei'),
    ],
    loesung: [
      'Dienst 1: eigenes Programm in einer fertigen Umgebung = **PaaS**. Das Betriebssystem pflegt der Anbieter, die eigene App die Brauerei.',
      'Dienst 2: fertiges Programm im Browser = **SaaS**. Der Anbieter pflegt alles, die Brauerei nur ihre Kundendaten und Benutzer.',
      'Dienst 3: gemietete virtuelle Server = **IaaS**. Was die Brauerei selbst installiert, muss sie auch selbst aktualisieren.',
    ],
  },
  {
    id: 'z2-2',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1'],
    titel: 'Ein Wanderportal ohne eigenen Server',
    text: 'Zwei Entwicklerinnen haben ein Portal für Wanderwege programmiert. Es soll jetzt ins Netz. Um Betriebssystem und Datenbank-Server wollen sie sich **nicht** selbst kümmern. Zur Wahl stehen IaaS, PaaS und SaaS.\na) Wählen Sie das passende Modell und begründen Sie Ihre Wahl.\nb) Erklären Sie, warum die beiden anderen Modelle hier nicht passen. Nennen Sie zu jedem einen Grund.',
    musterText:
      'a) PaaS. Der Anbieter stellt eine fertige Umgebung mit Datenbank bereit und pflegt das Betriebssystem. Die Entwicklerinnen laden nur ihr eigenes Portal hoch.\nb) IaaS: Sie bekämen nur virtuelle Server und müssten das Betriebssystem selbst installieren und aktualisieren. SaaS: Das ist eine fertige Anwendung des Anbieters, ihr eigenes Portal könnten sie dort nicht betreiben.',
    pruefliste: [
      'a) Gewählt ist **PaaS** (Platform as a Service)',
      'a) Begründet: Um **Betriebssystem** oder Umgebung kümmert sich der **Anbieter**',
      'a) Bezug zum Fall: Die Entwicklerinnen bringen ihr **eigenes Programm** mit',
      'b) **IaaS** passt nicht: Das Betriebssystem müssten sie **selbst** installieren oder aktualisieren',
      'b) **SaaS** passt nicht: Dort bekommt man eine **fertige Anwendung**, nicht Platz für die eigene',
    ],
    hinweise: 'Bei a) reicht „PaaS, weil es bequemer ist“ nicht. Sag, was der Anbieter übernimmt und was die beiden selbst machen.',
  },
  {
    id: 'z2-3',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K2'],
    titel: 'Lizenzen für den Flugplatz',
    text: 'Auf einem Flugplatz nutzen 75 Beschäftigte ein Programm für Wartungspläne. Sie arbeiten in Schichten, höchstens 28 sind gleichzeitig angemeldet. Der Hersteller bietet zwei Modelle an:\n- Named User: 96 € je Lizenz und Jahr\n- Concurrent User: 240 € je Lizenz und Jahr\nJeder Beschäftigte soll das Programm nutzen können, ohne warten zu müssen.',
    felder: [
      zahl('a', 'Nötige Named-User-Lizenzen', 75),
      zahl('b', 'Nötige Concurrent-User-Lizenzen', 28),
      euro('c', 'Kosten im Jahr mit Named User', 7200),
      euro('d', 'Kosten im Jahr mit Concurrent User', 6720),
      wahl('e', 'Welches Modell ist günstiger?', ['Named User', 'Concurrent User', 'beide kosten gleich viel'], 'Concurrent User'),
      euro('g', 'Ersparnis im Jahr mit dem günstigeren Modell', 480),
      wahl(
        'h',
        'Die Schichten überschneiden sich künftig, dann sind bis zu 32 gleichzeitig angemeldet. Welches Modell ist jetzt günstiger?',
        ['Named User', 'Concurrent User', 'beide kosten gleich viel'],
        'Named User',
      ),
    ],
    loesung: [
      'Named User gehört fest zu einer Person. Gezählt werden **alle**, also **75**.',
      'Bei Concurrent User zählt nur die Höchstzahl gleichzeitig, also **28**.',
      'Named User: 75 × 96 € = **7.200 €**. Concurrent User: 28 × 240 € = **6.720 €**.',
      'Concurrent User spart 7.200 € − 6.720 € = **480 €** im Jahr.',
      'Bei 32 gleichzeitig: 32 × 240 € = 7.680 €. Named User kostet weiter 7.200 € und ist dann **günstiger**.',
    ],
    probe: () => {
      const c = 75 * 96;
      const d = 28 * 240;
      const guenstig = (n, k) => (n < k ? 'Named User' : n > k ? 'Concurrent User' : 'beide kosten gleich viel');
      return {
        a: 75,
        b: 28,
        c,
        d,
        e: guenstig(c, d),
        g: Math.abs(c - d),
        h: guenstig(c, 32 * 240),
      };
    },
  },
  {
    id: 'z2-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3'],
    titel: 'Die Käserei will das Programm ganz für sich',
    text: 'Eine Käserei lässt sich von einem selbstständigen Entwickler ein Programm schreiben. Es berechnet, wann ein Käse reif ist. Im Entwurf des Vertrags steht: „Der Entwickler überträgt der Käserei sein Urheberrecht.“ Die Käserei will vor allem, dass keine andere Käserei das Programm bekommt.\na) Beurteilen Sie den Satz aus dem Vertrag und begründen Sie Ihr Urteil.\nb) Erklären Sie den Unterschied zwischen einem einfachen und einem ausschließlichen Nutzungsrecht.\nc) Wählen Sie das Recht, das zum Wunsch der Käserei passt, und begründen Sie die Wahl.',
    musterText:
      'a) Der Satz geht so nicht. Das Urheberrecht bleibt immer beim Entwickler, er kann es nicht übertragen. Er kann der Käserei nur Nutzungsrechte geben.\nb) Bei einem einfachen Nutzungsrecht darf der Kunde das Programm nutzen, andere dürfen es auch. Bei einem ausschließlichen darf es nur dieser eine Kunde nutzen.\nc) Das ausschließliche Nutzungsrecht. Damit darf der Entwickler das Programm keiner anderen Käserei geben.',
    pruefliste: [
      'a) Klares Urteil: So geht es **nicht**',
      'a) Begründet: Das Urheberrecht **bleibt beim Entwickler** oder ist nicht übertragbar',
      'b) **Einfach**: Der Kunde darf nutzen, **andere auch**',
      'b) **Ausschließlich**: **Nur** dieser eine Kunde darf nutzen',
      'c) Gewählt ist das **ausschließliche** Nutzungsrecht',
      'c) Begründet mit dem Fall: Keine **andere Käserei** bekommt das Programm',
    ],
    hinweise: 'Dass das Urheberrecht vererbt werden kann, ist richtig, aber hier nicht gefragt. „Die Käserei hat bezahlt“ ändert nichts an a).',
  },
  {
    id: 'z2-5',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Fünf Sätze aus fünf Verträgen',
    text: 'Eine Beraterin für Softwareverträge hat fünf Sätze markiert. Welcher Begriff passt? Jeder kommt genau einmal vor.',
    felder: [
      wahl('a', '„Die Lizenz ist auf Frau Celik ausgestellt. Kollegen dürfen sie nicht mitbenutzen.“', OPT_RECHT, 'Named-User-Lizenz'),
      wahl('b', '„Mit diesem einen Vertrag darf die Universität das Programm auf 900 Rechnern installieren, zu einem niedrigeren Preis je Rechner.“', OPT_RECHT, 'Volumenlizenz'),
      wahl('c', '„Sie dürfen das Spiel nutzen. Der Hersteller verkauft es auch an andere Kunden.“', OPT_RECHT, 'einfaches Nutzungsrecht'),
      wahl('d', '„Es können bis zu 12 beliebige Beschäftigte zur selben Zeit angemeldet sein.“', OPT_RECHT, 'Concurrent-User-Lizenz'),
      wahl('e', '„Nur der Auftraggeber darf das Programm nutzen, auch der Entwickler selbst nicht mehr.“', OPT_RECHT, 'ausschließliches Nutzungsrecht'),
      wahl(
        'f',
        'Wer ist im letzten Vertrag der **Urheber** des Programms?',
        ['der Auftraggeber, weil er allein es nutzen darf', 'weiterhin der Entwickler, der es geschrieben hat', 'niemand mehr, das Recht ist mit dem Verkauf erloschen'],
        'weiterhin der Entwickler, der es geschrieben hat',
      ),
    ],
    loesung: [
      'Eine Person mit Namen: **Named-User-Lizenz**.',
      'Ein Vertrag für sehr viele Rechner mit günstigerem Preis: **Volumenlizenz**.',
      'Andere dürfen es auch nutzen: **einfaches Nutzungsrecht**.',
      'Es zählt nur, wie viele zur selben Zeit angemeldet sind: **Concurrent-User-Lizenz**.',
      'Nur einer darf: **ausschließliches Nutzungsrecht**.',
      'Auch mit dem ausschließlichen Nutzungsrecht bleibt der Entwickler **Urheber**. Verkauft hat er nur das Recht zur Nutzung.',
    ],
  },
  {
    id: 'z2-6',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Post und Pakete in der Töpferei',
    text: 'Eine Töpferei bekommt an einem Tag drei Rechnungen von anderen Betrieben aus Deutschland, jede über mehr als 1.000 €. Außerdem wird ein neuer Wasserkocher für die Werkstattküche geliefert. Auf ihm sind zwei Zeichen, CE und GS.',
    tabelle: {
      kopf: ['Datei', 'Was drin ist'],
      zeilen: [
        ['A', 'eine PDF, in die zusätzlich eine XML-Datei mit den Rechnungsdaten eingebettet ist'],
        ['B', 'eine PDF, die mit einem Textprogramm erstellt wurde, sonst nichts'],
        ['C', 'nur eine XML-Datei mit allen Rechnungsdaten'],
      ],
    },
    felder: [
      wahl('a', 'Datei A', OPT_DATEI, 'E-Rechnung im Format ZUGFeRD'),
      wahl('b', 'Datei B', OPT_DATEI, 'keine E-Rechnung'),
      wahl('c', 'Datei C', OPT_DATEI, 'E-Rechnung im Format XRechnung'),
      wahl(
        'd',
        'Was hat die Buchhaltung der Töpferei von den Dateien A und C?',
        [
          'Die Rechnungen müssen nicht mehr bezahlt werden.',
          'Das Programm übernimmt die Beträge, niemand tippt sie ab.',
          'Die Rechnungen enthalten keine Umsatzsteuer.',
          'Die Rechnungen sind verschlüsselt.',
        ],
        'Das Programm übernimmt die Beträge, niemand tippt sie ab.',
      ),
      wahl(
        'e',
        'Was sagt das **CE-Zeichen** auf dem Wasserkocher?',
        ['Ein Prüfinstitut hat ihn getestet.', 'Er verbraucht besonders wenig Strom.', 'Der Hersteller erklärt, dass er die Vorschriften der EU einhält.', 'Er wurde in der EU hergestellt.'],
        'Der Hersteller erklärt, dass er die Vorschriften der EU einhält.',
      ),
      wahl(
        'g',
        'Was sagt das **GS-Zeichen**?',
        [
          'Eine unabhängige Stelle hat die Sicherheit geprüft.',
          'Der Hersteller hat das Gerät selbst für sicher erklärt.',
          'Das Gerät hat zwei Jahre Garantie.',
          'Das Zeichen ist für alle Elektrogeräte vorgeschrieben.',
        ],
        'Eine unabhängige Stelle hat die Sicherheit geprüft.',
      ),
    ],
    loesung: [
      'Bei einer E-Rechnung kommt es auf den **strukturierten Datensatz** an, hier auf die XML-Datei.',
      'A: PDF mit eingebetteter XML-Datei = **ZUGFeRD**. C: reine XML-Datei = **XRechnung**.',
      'B: Eine reine PDF kann man nur ansehen. Der Datensatz fehlt, also ist es **keine E-Rechnung**.',
      'Der Vorteil: Das Programm liest die Daten selbst ein. Das geht schneller, und es gibt keine Tippfehler.',
      '**CE** ist die Erklärung des Herstellers selbst. Mit Strom sparen oder dem Ort der Herstellung hat das Zeichen nichts zu tun.',
      '**GS** heißt „Geprüfte Sicherheit“. Hier hat eine fremde, zugelassene Stelle geprüft. Das ist freiwillig.',
    ],
  },
  {
    id: 'z2-7',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Zwei Irrtümer beim Metallbauer',
    text: 'Die Chefin eines Metallbau-Betriebs sagt: „Wir schreiben unsere Rechnungen am PC und mailen sie als PDF. Das sind also E-Rechnungen.“\na) Erläutern Sie, warum das nicht stimmt.\nb) Nennen Sie ein Format, das als E-Rechnung zählt, und beschreiben Sie kurz, wie es aufgebaut ist.\nc) Nennen Sie zwei Vorteile, die eine E-Rechnung für den **Empfänger** hat.\nAuf dem neuen Lötkolben sieht die Chefin nur ein CE-Zeichen und sagt: „Gut, den hat jemand geprüft.“\nd) Erklären Sie ihr, was das CE-Zeichen wirklich bedeutet und welches Zeichen für eine geprüfte Sicherheit steht.',
    musterText:
      'a) Eine E-Rechnung ist ein strukturierter Datensatz, den Programme automatisch auslesen können. Eine reine PDF zeigt die Rechnung nur an, der Datensatz fehlt.\nb) XRechnung: eine reine XML-Datei. Oder ZUGFeRD: eine PDF, in die eine XML-Datei eingebettet ist.\nc) Niemand muss die Daten abtippen. Es passieren weniger Fehler.\nd) Mit dem CE-Zeichen erklärt der Hersteller selbst, dass das Gerät die Vorschriften der EU einhält. Das GS-Zeichen steht für eine Prüfung durch eine unabhängige Stelle.',
    pruefliste: [
      'a) Eine E-Rechnung ist ein **strukturierter Datensatz**, oder Programme können sie **automatisch auslesen**',
      'a) Einer reinen **PDF** fehlt das, sie zeigt die Rechnung nur an',
      'b) Ein Format genannt, z. B. **XRechnung** oder **ZUGFeRD**',
      'b) Der Aufbau passt zum Format: XRechnung ist eine reine **XML-Datei**, ZUGFeRD eine **PDF mit eingebetteter XML-Datei**',
      'c) Erster Vorteil, z. B. kein Abtippen, weniger Fehler, schneller bearbeitet',
      'c) Zweiter, **anderer** Vorteil für den Empfänger',
      'd) CE: Der **Hersteller erklärt selbst**, dass er die EU-Vorschriften einhält',
      'd) Als Zeichen für eine geprüfte Sicherheit ist **GS** genannt',
    ],
    hinweise: '„Per E-Mail verschickt“ ist kein Merkmal einer E-Rechnung. Bei c) gelten auch: leichter automatisch zu prüfen, Rechnungen sind schneller gefunden. Porto spart nur der Absender.',
  },
];
