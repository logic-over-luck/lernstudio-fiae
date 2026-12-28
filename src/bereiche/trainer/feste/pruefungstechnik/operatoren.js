// Feste Aufgaben zu T1 (AP1-19-1-1). Format: ../../modellieren/README.md, dazu freie Felder (`typ`) und `art: 'schreiben'`;
// nur Aufgaben mit `k` kommen in die Wiederholung (../../wiederholung.js). Punktzahlen im Text gehören hier zur Übung: Wer die Aufgabe
// liest oder eine fertige Antwort bewertet, braucht sie. Die Bewertungsregel steht deshalb immer dabei.

import { euro, runde, wahl, zahl } from '../rechnen/hilfen.js';

const SP = 'AP1-19-1-1';
const RAUM = ['AP1'];

const OPT_WORT = ['nennen', 'beschreiben', 'erläutern oder begründen'];

export default [
  {
    id: 't1-1',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Pfandbecher im Kino',
    text: 'Ein Kino schenkt Getränke bisher in Einwegbechern aus. Künftig gibt es Mehrwegbecher mit 2 € Pfand. Achten Sie bei jedem Teil auf das Arbeitswort und auf den Platz.\na) **Nennen** Sie einen Vorteil dieser Umstellung (eine Zeile).\nb) **Beschreiben** Sie, wie ein Gast seinen Becher zurückgibt und was er dafür bekommt (drei Zeilen).\nc) **Erläutern** Sie einen Nachteil, den das Kino durch die Mehrwegbecher hat (drei Zeilen).\nd) **Begründen** Sie, warum das Kino ein Pfand verlangt (zwei Zeilen).',
    musterText: 'a) Weniger Müll\nb) Der Gast bringt den leeren Becher nach dem Film an die Theke zurück. Dort bekommt er seine 2 € Pfand wieder.\nc) Das Kino muss jeden Becher spülen. Dadurch haben die Mitarbeiter nach jeder Vorstellung mehr Arbeit.\nd) Ohne Pfand würden viele Gäste den Becher mitnehmen oder wegwerfen, weil er sie nichts kostet.',
    pruefliste: [
      'a) Ein passender Vorteil, z. B. **weniger Müll**, keine neuen Einwegbecher kaufen, besseres Ansehen',
      'a) Die Antwort ist **kurz**: ein Stichwort oder höchstens eine Zeile',
      'b) Ganzer Satz: Der Gast **bringt den Becher zurück**, z. B. an die Theke',
      'b) Er bekommt **das Pfand** zurück',
      'c) Ein passender Nachteil **für das Kino**, z. B. spülen, lagern, neue Becher anschaffen, mehr Arbeit an der Theke',
      'c) Das **Warum** oder die **Folge** steht dabei, z. B. mit „weil“, „deshalb“ oder „dadurch“',
      'd) Ein **Grund** steht da, z. B. ohne Pfand kämen viele Becher nicht zurück',
    ],
    hinweise: 'Bei a) reicht ein Stichwort, ein langer Satz bringt keinen Punkt mehr. „Es ist umständlicher“ ist bei c) zu ungenau: Was ist umständlicher, und was folgt daraus?',
  },
  {
    id: 't1-2',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Nummern in der Zulassungsstelle',
    text: 'In einer Zulassungsstelle steht seit Kurzem ein Nummernautomat. Auf einem Zettel stehen sechs Antworten dazu. Bestimme zu jeder das **anspruchsvollste** Arbeitswort, für das sie reicht.\n- **nennen:** Ein Stichwort genügt.\n- **beschreiben:** Ein ganzer Satz sagt, was etwas ist oder was passiert.\n- **erläutern oder begründen:** Zur Aussage kommt das Warum oder die Folge.',
    tabelle: {
      kopf: ['Nr.', 'Antwort'],
      zeilen: [
        ['1', '„gerechte Reihenfolge“'],
        ['2', '„Jeder Besucher zieht eine Nummer und wartet, bis sie auf der Anzeige erscheint.“'],
        ['3', '„Es gibt weniger Streit, weil jeder sieht, wann er an der Reihe ist.“'],
        ['4', '„mehr Ruhe im Wartebereich“'],
        ['5', '„Die Wartenden sitzen im ganzen Raum verteilt, deshalb bleibt der Eingang frei.“'],
        ['6', '„Am Eingang steht ein Gerät, das Zettel mit fortlaufenden Nummern druckt.“'],
      ],
    },
    felder: [
      wahl('a', 'Antwort 1', OPT_WORT, 'nennen'),
      wahl('b', 'Antwort 2', OPT_WORT, 'beschreiben'),
      wahl('c', 'Antwort 3', OPT_WORT, 'erläutern oder begründen'),
      wahl('d', 'Antwort 4', OPT_WORT, 'nennen'),
      wahl('e', 'Antwort 5', OPT_WORT, 'erläutern oder begründen'),
      wahl('f', 'Antwort 6', OPT_WORT, 'beschreiben'),
      wahl(
        'g',
        'Die Aufgabe lautet: „Erläutern Sie einen Vorteil des Nummernautomaten.“ Welche Antwort ist vollständig?',
        [
          '„Kürzere Schlange, weniger Streit, mehr Ordnung, bessere Übersicht.“',
          '„Der Automat druckt auf Knopfdruck einen Zettel mit der nächsten Nummer.“',
          '„Die Reihenfolge steht fest. Dadurch können sich ältere Besucher setzen, statt in der Schlange zu stehen.“',
          '„Der Automat ist ein großer Vorteil für die Zulassungsstelle und für alle Besucher.“',
        ],
        '„Die Reihenfolge steht fest. Dadurch können sich ältere Besucher setzen, statt in der Schlange zu stehen.“',
      ),
      wahl(
        'h',
        '„Nennen Sie drei Vorteile.“ Jemand nennt drei richtige Vorteile. Es gibt aber noch zwei weitere. Was gilt?',
        ['Für alle Punkte fehlen noch zwei Vorteile.', 'Drei richtige Vorteile reichen für alle Punkte.', 'Es zählt nur der erste Vorteil.', 'Mit den beiden weiteren gäbe es zwei Punkte extra.'],
        'Drei richtige Vorteile reichen für alle Punkte.',
      ),
    ],
    loesung: [
      'Antwort 1 und 4 sind **Stichworte**. Sie reichen nur für „nennen“.',
      'Antwort 2 und 6 sagen in einem ganzen Satz, **was passiert** oder was das Gerät ist. Ein Warum fehlt.',
      'Antwort 3 enthält „weil“, Antwort 5 „deshalb“. Beide nennen also den **Grund** oder die **Folge**.',
      'Viele Stichworte hintereinander ersetzen bei „erläutern“ nicht das Warum. Auch „ist ein großer Vorteil“ sagt nicht, worin er besteht.',
      'Verlangt sind drei, also reichen drei richtige. Mehr als die volle Punktzahl gibt es nicht.',
    ],
  },
  {
    id: 't1-3',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Vier Aufgaben, vier Längen',
    text: 'Lies die vier Aufgaben nur daraufhin, wie viel sie verlangen. Geh davon aus, dass sich Punkte und Zeilen gleichmäßig auf die verlangten Antworten verteilen.',
    tabelle: {
      kopf: ['Nr.', 'Aufgabe', 'Punkte', 'Schreibzeilen'],
      zeilen: [
        ['1', 'Nennen Sie vier Dinge, die in einen Verbandkasten gehören.', '4', '5'],
        ['2', 'Beschreiben Sie zwei Aufgaben eines Hausmeisters.', '4', '6'],
        ['3', 'Erläutern Sie einen Grund, warum Rettungswege frei bleiben müssen.', '3', '4'],
        ['4', 'Nennen Sie einen Vorteil und einen Nachteil von Teppichboden in einem Büro.', '2', '4'],
      ],
    },
    felder: [
      zahl('a', 'Aufgabe 1: Punkte für jedes genannte Ding', 1),
      zahl('b', 'Aufgabe 2: Punkte für jede beschriebene Aufgabe', 2),
      zahl('c', 'Aufgabe 2: Schreibzeilen für jede beschriebene Aufgabe', 3),
      zahl('d', 'Aufgabe 4: Punkte für den Nachteil', 1),
      wahl(
        'e',
        'Welche Antwort passt am besten für **eine** der beiden Aufgaben des Hausmeisters?',
        ['„Heizung“', '„Heizung, Licht, Türen, Garten, Müll“', '„Er kümmert sich um alles, was im Haus anfällt.“', '„Er prüft im Herbst die Heizung, damit sie im Winter nicht ausfällt.“'],
        '„Er prüft im Herbst die Heizung, damit sie im Winter nicht ausfällt.“',
      ),
      wahl(
        'f',
        'Welche Antwort passt zu Aufgabe 3?',
        [
          '„Bei einem Brand müssen alle schnell hinaus. Steht dort ein Schrank, stauen sich die Menschen, und einige kommen nicht rechtzeitig ins Freie.“',
          '„Rettungswege, Notausgänge, Feuerlöscher“',
          '„Rettungswege sind mit grünen Schildern gekennzeichnet. Sie führen auf dem kürzesten Weg ins Freie, zum Beispiel über den Flur, die Treppe und den Hinterausgang.“',
          '„Sie müssen frei bleiben, weil sie nicht zugestellt sein dürfen.“',
        ],
        '„Bei einem Brand müssen alle schnell hinaus. Steht dort ein Schrank, stauen sich die Menschen, und einige kommen nicht rechtzeitig ins Freie.“',
      ),
      wahl(
        'g',
        'Zu Aufgabe 4 schreibt jemand: „warm an den Füßen, dämpft Schritte“. Was stimmt?',
        ['Die Antwort ist vollständig, denn es sind zwei Punkte.', 'Beides sind Vorteile, der Nachteil fehlt.', 'Zu beiden Vorteilen fehlt die Begründung.', 'Bei „nennen“ sind ganze Sätze nötig.'],
        'Beides sind Vorteile, der Nachteil fehlt.',
      ),
    ],
    probe: () => ({ a: 4 / 4, b: 4 / 2, c: 6 / 2, d: 2 / 2 }),
    loesung: [
      'Punkte durch Anzahl: 4 ÷ 4 = **1**, 4 ÷ 2 = **2**, 2 ÷ 2 = **1**. Zeilen bei Aufgabe 2: 6 ÷ 2 = **3**.',
      '1 Punkt je Antwort und „nennen“: Ein **Stichwort** genügt.',
      '2 Punkte je Antwort und „beschreiben“: ein **ganzer Satz** mit Zweck oder Folge, hier „damit sie im Winter nicht ausfällt“.',
      '„Erläutern“ verlangt das **Warum**. „Weil sie nicht zugestellt sein dürfen“ wiederholt nur die Frage.',
      '„Einen Vorteil und einen Nachteil“ heißt: von jedem genau einen. Zwei Vorteile ersetzen den Nachteil nicht.',
    ],
  },
  {
    id: 't1-4',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Weniger Reste in der Kantine',
    text: 'Eine Kantine wirft zu viel Essen weg. Die Aufgabe dazu lautet: „Beschreiben Sie **zwei** Maßnahmen gegen die Verschwendung.“ Dafür gibt es 4 Punkte.\nFür diese Übung gilt: Je Maßnahme gibt es 1 Punkt für einen **ganzen Satz, der sagt, was die Kantine tut**, und 1 Punkt für die **Wirkung**. Für ein Stichwort allein gibt es keinen Punkt.\nEin Prüfling schreibt: „Kleinere Portionen. Die Kantine lässt die Gäste ihr Essen am Vortag in einer App bestellen. Dadurch kocht die Küche nur so viel, wie gebraucht wird.“\na) Geben Sie an, wie viele Punkte die Antwort bekommt und wofür.\nb) Nennen Sie, was in der Antwort fehlt.\nc) Schreiben Sie die Maßnahme mit den kleineren Portionen so auf, dass es dafür beide Punkte gibt.',
    musterText: 'a) Die Antwort bekommt 2 von 4 Punkten. Beide sind für die Bestellung am Vortag: ein Punkt für den Satz, ein Punkt für die Wirkung.\nb) Bei „Kleinere Portionen“ fehlen der ganze Satz und die Wirkung.\nc) Die Kantine gibt kleinere Portionen aus, und wer noch Hunger hat, darf nachholen. Dadurch bleibt weniger Essen auf den Tellern liegen.',
    pruefliste: [
      'a) Es sind **2 Punkte**',
      'a) Beide sind für die **Bestellung am Vortag** (Satz und Wirkung)',
      'b) Bei den kleineren Portionen fehlt der **ganze Satz**, also was die Kantine tut',
      'b) Dort fehlt auch die **Wirkung**',
      'c) Ein ganzer Satz sagt, dass die Kantine **kleinere Portionen** ausgibt',
      'c) Die **Wirkung** steht dabei, z. B. weniger Reste auf den Tellern',
    ],
    hinweise: 'Die Regel mit 1 und 1 Punkt gilt nur für diese Übung. In der Prüfung steht oft nicht dabei, wie sich die Punkte verteilen. Mit Satz und Wirkung bist du bei 2 Punkten je Antwort trotzdem gut dran.',
  },
  {
    id: 't1-5',
    art: 'fragen',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Ein Klavier für das Altenheim',
    text: 'Ein Altenheim will ein Klavier in den Speisesaal stellen. Die Aufgabe lautet: „Erläutern Sie **zwei** Gründe, die dafür sprechen.“ Dafür gibt es 4 Punkte. Vergib die Punkte für vier Antworten.\nFür diese Übung gilt:\n- Je Grund gibt es 1 Punkt für die **Aussage**. Dafür reicht hier auch ein Stichwort.\n- Je Grund gibt es 1 weiteren Punkt für das **Warum** oder die **Folge**.\n- Sagen zwei Gründe dasselbe, zählt nur einer.',
    tabelle: {
      kopf: ['Antwort', 'Text'],
      zeilen: [
        ['A', '„Erstens Unterhaltung am Nachmittag, zweitens Übung für die Finger.“'],
        ['B', '„Beim gemeinsamen Singen lernen sich die Bewohner kennen, deshalb sitzt seltener jemand allein. Außerdem hält das Spielen die Finger beweglich, weil man jeden einzelnen benutzt.“'],
        ['C', '„Das Klavier sorgt für gute Stimmung, weil viele die alten Lieder kennen. Außerdem ist die Laune besser, weil man die Lieder von früher mitsingen kann.“'],
        ['D', '„Der Saal ist nachmittags leer, deshalb stört das Klavier dort niemanden. Außerdem kommt mehr Besuch.“'],
      ],
    },
    felder: [
      zahl('a', 'Punkte für Antwort A', 2),
      zahl('b', 'Punkte für Antwort B', 4),
      zahl('c', 'Punkte für Antwort C', 2),
      zahl('d', 'Punkte für Antwort D', 3),
      wahl('e', 'Was fehlt in Antwort A?', ['ein dritter Grund', 'ein Nachteil des Klaviers', 'das Warum oder die Folge bei beiden Gründen', 'nichts, bei „erläutern“ genügen Stichworte'], 'das Warum oder die Folge bei beiden Gründen'),
      wahl(
        'f',
        'Mit welchem Satz bekommt Antwort D den fehlenden Punkt?',
        [
          '„Außerdem kommt mehr Besuch, und das ist für das ganze Haus ein sehr wichtiger Grund.“',
          '„Außerdem kommt mehr Besuch, weil die Enkel dort vorspielen können.“',
          '„Außerdem kommt mehr Besuch, vor allem am Wochenende.“',
          '„Außerdem kommt sehr viel mehr Besuch als bisher.“',
        ],
        '„Außerdem kommt mehr Besuch, weil die Enkel dort vorspielen können.“',
      ),
    ],
    probe: () => {
      // je Antwort: [Inhalt des Grundes, Warum oder Folge vorhanden]
      const antworten = {
        a: [['Unterhaltung', false], ['Finger', false]],
        b: [['Gemeinschaft', true], ['Finger', true]],
        c: [['Stimmung', true], ['Stimmung', true]],
        d: [['Platz', true], ['Besuch', false]],
      };
      const punkte = (l) => [...new Map(l).values()].reduce((n, warum) => n + 1 + (warum ? 1 : 0), 0);
      return Object.fromEntries(Object.entries(antworten).map(([id, l]) => [id, punkte(l)]));
    },
    loesung: [
      'A: zwei Aussagen, aber kein Warum. Das sind **2** Punkte.',
      'B: zwei verschiedene Gründe, einmal mit „deshalb“, einmal mit „weil“. Das sind **4** Punkte.',
      'C: „Gute Stimmung“ und „bessere Laune“ sind **derselbe Grund**, nur mit anderen Worten. Er zählt einmal, also **2** Punkte.',
      'D: Der erste Grund ist vollständig, beim zweiten fehlt das Warum. Das sind **3** Punkte.',
      'Den vierten Punkt bringt erst ein **Grund** für den Besuch. „Am Wochenende“ und „sehr viel mehr“ sind nur genauere Angaben.',
    ],
  },
  {
    id: 't1-6',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Wasser für junge Bäume',
    text: 'Eine Stadt gießt im Sommer ihre jungen Bäume. In Teil **a)** war zu berechnen, wie viel Wasser sie an einem Tag braucht. Du hast dort **kein Ergebnis**. In der Aufgabe steht: „Falls Sie a) nicht lösen konnten, rechnen Sie mit 7.430 Litern am Tag.“\n**b)** Berechne den Bedarf für **26 Tage** in Kubikmetern (1 m³ = 1.000 Liter). Runde kaufmännisch auf **eine** Stelle nach dem Komma.\n**c)** Ein Kubikmeter kostet 2,37 €. Berechne die Kosten für die 26 Tage. Rechne mit dem gerundeten Ergebnis aus b) und runde kaufmännisch auf zwei Stellen.\n**d)** Ein Tankwagen fasst 5.500 Liter. Wie oft muss er für den Bedarf **eines** Tages gefüllt werden? Runde auf.',
    felder: [
      zahl('b', 'b) Bedarf für 26 Tage', 193.2, 1, 'm³'),
      zahl('c', 'c) Kosten für 26 Tage', 457.88, 2, '€'),
      zahl('d', 'd) Füllungen am Tag', 2),
      wahl(
        'e',
        'Was schreibst du vor die Rechnung zu b)?',
        ['„Teil a) konnte nicht berechnet werden, deshalb entfällt b).“', 'nichts, das erklärt sich von selbst', '„Tagesbedarf geschätzt“', '„Rechnung mit dem Ersatzwert 7.430 Liter am Tag“'],
        '„Rechnung mit dem Ersatzwert 7.430 Liter am Tag“',
      ),
      wahl(
        'f',
        'Eine Mitschülerin hat in a) 6.980 Liter herausbekommen, ist aber unsicher. Womit rechnet sie weiter?',
        ['in b) mit 6.980 Litern und in d) mit 7.430 Litern', 'mit ihrem eigenen Ergebnis von 6.980 Litern', 'mit dem Mittelwert aus 6.980 und 7.430 Litern', 'gar nicht, sie lässt b) bis d) frei'],
        'mit ihrem eigenen Ergebnis von 6.980 Litern',
      ),
    ],
    probe: () => {
      const tag = 7430;
      const b = runde((tag * 26) / 1000, 1);
      return { b, c: runde(b * 2.37, 2), d: Math.ceil(tag / 5500) };
    },
    loesung: [
      'Erst der Vermerk: **Rechnung mit Ersatzwert**. So ist klar, woher die Zahl kommt.',
      'b) 7.430 Liter × 26 = 193.180 Liter = 193,18 m³. Die zweite Stelle ist eine 8, also **193,2 m³**.',
      'c) 193,2 × 2,37 € = 457,884 €. Die dritte Stelle ist eine 4, also **457,88 €**.',
      'd) 7.430 ÷ 5.500 = 1,35. **Aufrunden** heißt nach oben: **2** Füllungen. Mit einer reicht das Wasser nicht.',
      'Der Ersatzwert ist für alle, die **kein** Ergebnis haben. Mit einem eigenen Ergebnis rechnest du weiter. Ist es falsch, ist der Rest ein Folgefehler.',
    ],
  },
  {
    id: 't1-7',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Der Fehler im Zeltverleih',
    text: 'Ein Zeltverleih zahlt 180 € Miete im Monat für ein Lager und 25 € für jede Fahrt mit dem Transporter. Im Monat fallen **14 Fahrten** an.\n**a)** Berechne die Kosten für einen Monat.\n**b)** Berechne die Kosten für 9 Monate.\n**c)** In den 9 Monaten gab es 35 Feste. Berechne die Kosten je Fest, kaufmännisch auf zwei Stellen gerundet.\nDie Tabelle zeigt, was ein Prüfling geschrieben hat. Rechne zuerst selbst, dann bewerte ihn.\nFür diese Übung gilt: Jeder Teil hat 2 Punkte, 1 für den Rechenweg und 1 für das Ergebnis mit Einheit. Wer mit seinem eigenen falschen Wert richtig weiterrechnet, verliert in den nächsten Teilen dafür nichts.',
    tabelle: {
      kopf: ['Teil', 'Antwort des Prüflings'],
      zeilen: [
        ['a)', '180 € + 25 € × 14 = 2.870 €'],
        ['b)', '2.870 € × 9 = 25.830 €'],
        ['c)', '25.830 € ÷ 35 = 738,00'],
      ],
    },
    felder: [
      zahl('ra', 'Richtiges Ergebnis a)', 530, 0, '€'),
      zahl('rb', 'Richtiges Ergebnis b)', 4770, 0, '€'),
      euro('rc', 'Richtiges Ergebnis c)', 136.29, { toleranz: 0.005 }),
      zahl('pa', 'Punkte des Prüflings in a)', 1),
      zahl('pb', 'Punkte des Prüflings in b)', 2),
      zahl('pc', 'Punkte des Prüflings in c)', 1),
      wahl(
        'g',
        'Warum bekommt er in a) überhaupt einen Punkt?',
        ['Weil sein Ergebnis nah am richtigen liegt.', 'Weil es ein Folgefehler ist.', 'Weil der Rechenweg dasteht und stimmt.', 'Weil er die Einheit € angegeben hat.'],
        'Weil der Rechenweg dasteht und stimmt.',
      ),
    ],
    probe: () => {
      const a = 180 + 25 * 14;
      const b = a * 9;
      // Bewertung: Rechenweg richtig? Ergebnis (mit dem eigenen Vorwert) richtig und mit Einheit?
      const punkte = (weg, ergebnis, einheit) => (weg ? 1 : 0) + (ergebnis && einheit ? 1 : 0);
      return { ra: a, rb: b, rc: runde(b / 35, 2), pa: punkte(true, a === 2870, true), pb: punkte(true, 2870 * 9 === 25830, true), pc: punkte(true, 25830 / 35 === 738, false) };
    },
    loesung: [
      'a) 25 € × 14 = 350 €, + 180 € = **530 €**. Punktrechnung geht vor. Der Prüfling hat zuerst addiert: 205 € × 14 = 2.870 €.',
      'b) 530 € × 9 = **4.770 €**. c) 4.770 € ÷ 35 = 136,285…, gerundet **136,29 €**.',
      'Bewertung a): Der Rechenweg stimmt, das Ergebnis nicht: **1** Punkt.',
      'Bewertung b): Er rechnet mit seinem Wert richtig weiter. Das ist ein **Folgefehler**, er bekommt **2** Punkte.',
      'Bewertung c): Auch hier rechnet er richtig weiter, aber die **Einheit** fehlt: **1** Punkt.',
      'Hätte er nur die drei Zahlen hingeschrieben, wäre von alldem nichts zu sehen.',
    ],
  },
  {
    id: 't1-8',
    art: 'rechnen',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Farbe für den Probenraum',
    text: 'Ein Malerbetrieb streicht den Probenraum eines Chors. Der Raum ist 9,50 m lang, 7,00 m breit und 3,20 m hoch. Gestrichen werden nur die vier Wände. Fenster und Türen werden nicht abgezogen.\n**a)** Berechne die Wandfläche. Runde **auf ganze m²**.\n**b)** Ein Liter Farbe reicht für 6,5 m². Berechne mit dem gerundeten Ergebnis aus a), wie viele Liter nötig sind. Runde kaufmännisch auf zwei Stellen.\n**c)** Die Farbe gibt es nur in Eimern zu 5 Litern. Wie viele Eimer muss der Betrieb kaufen? Runde auf.\n**d)** Ein Eimer kostet 38,90 €. Was kostet die gekaufte Farbe für einen m² Wand? Rechne mit der gerundeten Fläche und runde kaufmännisch auf zwei Stellen.',
    felder: [
      zahl('a', 'a) Wandfläche', 106, 0, 'm²'),
      zahl('b', 'b) Farbe', 16.31, 2, 'Liter'),
      zahl('c', 'c) Eimer', 4),
      zahl('d', 'd) Kosten der Farbe, ohne Einheit', 1.47, 2),
      wahl('e', 'Welche Einheit gehört hinter das Ergebnis von d)?', ['€', 'm² je €', '€ je Liter', '€ je m²'], '€ je m²'),
      wahl(
        'f',
        'Jemand schreibt bei c) „3 Eimer, kaufmännisch gerundet“. Was ist die Folge?',
        ['Die Farbe reicht nicht für alle Wände.', 'Es bleibt Farbe für einen zweiten Raum übrig.', 'Der Betrieb spart Geld, die Farbe reicht trotzdem.', 'Es hat keine Folge, beides ist richtig.'],
        'Die Farbe reicht nicht für alle Wände.',
      ),
      wahl(
        'g',
        'Jemand hat in a) 110 m² und rechnet in b) richtig weiter: 110 ÷ 6,5 = 16,92 Liter. Wie heißt der Fehler in b)?',
        ['Rundungsfehler', 'Folgefehler', 'Einheitenfehler', 'Rechenfehler in b)'],
        'Folgefehler',
      ),
    ],
    probe: () => {
      const a = runde(2 * (9.5 + 7) * 3.2);
      const b = runde(a / 6.5, 2);
      const c = Math.ceil(b / 5);
      return { a, b, c, d: runde((c * 38.9) / a, 2) };
    },
    loesung: [
      'a) Vier Wände: 2 × (9,50 m + 7,00 m) × 3,20 m = 105,6 m². „Auf ganze m²“ heißt kaufmännisch runden: **106 m²**.',
      'b) 106 ÷ 6,5 = 16,307…, gerundet **16,31 Liter**.',
      'c) 16,31 ÷ 5 = 3,26. Hier steht „Runde **auf**“, also **4 Eimer**. Drei Eimer sind nur 15 Liter.',
      'd) 4 × 38,90 € = 155,60 €, ÷ 106 m² = 1,467…, gerundet **1,47 € je m²**.',
      'Die Einheit folgt aus der Rechnung: Euro geteilt durch Quadratmeter ergibt **€ je m²**.',
      'Wer mit einem falschen Wert aus a) richtig weiterrechnet, macht in b) nur einen **Folgefehler**.',
    ],
  },
  {
    id: 't1-9',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Licht über der Eisbahn',
    text: 'Eine Eisbahn will wissen, was ihre Beleuchtung in einer Saison kostet. In Teil a) war der Stromverbrauch an einem Tag zu berechnen. Sie haben dort **kein Ergebnis**. In der Aufgabe steht: „Falls Sie a) nicht lösen konnten, rechnen Sie mit 86 kWh am Tag.“\nSchreiben Sie die Lösung so auf Papier, dass man jeden Schritt nachvollziehen kann.\nb) Berechnen Sie die Stromkosten für 118 Tage bei einem Preis von 0,31 € je kWh. Runden Sie das Ergebnis auf ganze Euro.\nc) Von jeder Eintrittskarte sind 0,45 € für die Beleuchtung gedacht. Berechnen Sie mit dem gerundeten Ergebnis aus b), wie viele Karten verkauft werden müssen. Runden Sie das Ergebnis auf.',
    musterText: 'b) Rechnung mit Ersatzwert 86 kWh am Tag:\n86 kWh × 118 = 10.148 kWh\n10.148 kWh × 0,31 € je kWh = 3.145,88 €, gerundet 3.146 €\nc) 3.146 € ÷ 0,45 € je Karte = 6.991,1…, aufgerundet 6.992 Karten',
    pruefliste: [
      'b) Der **Ersatzwert** 86 kWh ist als solcher gekennzeichnet',
      'b) Der **Rechenweg** steht vollständig da: 86 × 118 × 0,31, in einem oder zwei Schritten',
      'b) Ergebnis **3.146**, auf ganze Euro gerundet',
      'b) Die Einheit **€** steht hinter dem Ergebnis',
      'c) Der **Rechenweg** steht da: 3.146 ÷ 0,45',
      'c) Auf **6.992** aufgerundet, nicht 6.991',
      'c) Es steht dabei, dass es **Karten** sind',
    ],
    hinweise: 'Bei b) wird kaufmännisch gerundet, denn „auf ganze Euro“ heißt nicht aufrunden. Bei c) endet der Satz mit „auf“: Mit 6.991 Karten würden ein paar Cent fehlen. Steht nur das Ergebnis da, zählt bei einem Tippfehler im Taschenrechner nichts mehr.',
  },
  {
    id: 't1-10',
    art: 'schreiben',
    raum: RAUM,
    sp: SP,
    k: ['K1', 'K3'],
    titel: 'Eine Bühne für das Stadtteilfest',
    text: 'Ein Stadtteilfest dauert vier Tage und braucht eine Bühne. Es gibt zwei Angebote.\n- **Angebot A:** Die Kosten waren in Teil a) zu berechnen. Sie haben dort **kein Ergebnis**. In der Aufgabe steht: „Falls Sie a) nicht lösen konnten, rechnen Sie mit 1.735 €.“ Die Helfer des Festes bauen die Bühne selbst auf.\n- **Angebot B:** 365 € am Tag, dazu einmalig 290 € für den Aufbau durch den Verleiher.\nb) Berechnen Sie die Kosten von Angebot B und den Unterschied zu Angebot A. Geben Sie den Rechenweg an.\nc) Entscheiden Sie sich für ein Angebot und begründen Sie Ihre Wahl.\nd) Nennen Sie zwei weitere Punkte, die das Fest vor der Bestellung klären sollte.',
    musterText: 'b) Angebot B: 4 × 365 € + 290 € = 1.750 €\nAngebot A mit Ersatzwert: 1.735 €\nUnterschied: 1.750 € − 1.735 € = 15 €\nc) Ich wähle Angebot B. Es kostet nur 15 € mehr, dafür baut der Verleiher die Bühne auf. Die Helfer haben dadurch Zeit für andere Aufgaben.\nd) Größe der Bühne, Haftung bei Schäden',
    pruefliste: [
      'b) Angebot B: Rechenweg 4 × 365 € + 290 € und Ergebnis **1.750 €**',
      'b) Bei Angebot A ist der **Ersatzwert** 1.735 € gekennzeichnet',
      'b) Unterschied **15 €**, mit Einheit',
      'c) Eine klare **Entscheidung** für A oder B',
      'c) Ein **Grund**, der zu den Angaben passt, z. B. Preis oder Aufbau',
      'd) Erster Punkt als Stichwort, z. B. **Größe**, **Haftung**, Termin der Lieferung, Dach bei Regen, Strom, Absage',
      'd) Zweiter, **anderer** passender Punkt',
    ],
    hinweise: 'Bei c) sind beide Angebote möglich. Für A spricht der etwas kleinere Preis, wenn genug Helfer da sind. „B ist besser“ ist keine Begründung. Bei d) genügen Stichworte, denn dort steht „Nennen“.',
  },
];
