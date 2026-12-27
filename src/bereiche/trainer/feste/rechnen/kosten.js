// R1 Kosten rechnen und Varianten vergleichen (AP1-12-1-1)
import { ct, euro, f, imBlatt, runde, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-1-1';
const auf = Math.ceil;

export default [
  {
    id: 'r1-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K3'],
    titel: 'Acht Lernplätze in der Fahrschule',
    text: 'Eine Fahrschule richtet **acht Lernplätze** ein und bekommt das Angebot unten. Auf Tablets und Monitore gibt es **4 % Rabatt**. Die Tablets sollen drei Jahre genutzt werden, die Monitore fünf Jahre.\nBerechne die laufenden Kosten **je Monat für alle acht Plätze**, den Kaufpreis anteilig. Runde erst das Ergebnis jeder Position auf Cent, nicht den Betrag je Stück.',
    tabelle: {
      kopf: ['Position', 'Betrag', 'Zusatz'],
      zeilen: [
        ['Tablet', '380,00 €', 'je Stück, eins je Platz'],
        ['Monitor', '260,00 €', 'je Stück, einer je Platz'],
        ['Lernsoftware', '12,00 €', 'je Monat und Platz'],
        ['Wartung', '540,00 €', 'je Jahr für alle Geräte'],
      ],
      rechtsbuendig: [1],
    },
    felder: [
      euro('t', 'Tablets je Monat', 81.07, { toleranz: 0.04 }),
      euro('m', 'Monitore je Monat', 33.28),
      euro('s', 'Lernsoftware je Monat', 96),
      euro('w', 'Wartung je Monat', 45),
      euro('g', 'Summe je Monat', 255.35, { toleranz: 0.04 }),
    ],
    loesung: [
      'Tablets: 8 × 380 € = 3.040 €, mit 4 % Rabatt × 0,96 = 2.918,40 €. Drei Jahre sind 36 Monate: 2.918,40 € ÷ 36 = **81,07 €**.',
      'Monitore: 8 × 260 € = 2.080 €, × 0,96 = 1.996,80 €. Fünf Jahre sind 60 Monate: 1.996,80 € ÷ 60 = **33,28 €**.',
      'Die Software gilt je Platz und schon je Monat: 8 × 12 € = **96,00 €**. Der Rabatt gilt für sie nicht.',
      'Die Wartung gilt für alle Geräte zusammen, also nicht mal 8: 540 € ÷ 12 = **45,00 €**.',
      'Summe: 81,07 + 33,28 + 96,00 + 45,00 = **255,35 €** je Monat.',
    ],
    probe: () => {
      const n = 8;
      const t = (n * 380 * 0.96) / 36;
      const m = (n * 260 * 0.96) / 60;
      const s = n * 12;
      const w = 540 / 12;
      return { t: ct(t), m: ct(m), s, w, g: ct(t + m + s + w) };
    },
  },
  {
    id: 'r1-2',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Plandrucker im Vermessungsbüro',
    text: 'Ein Vermessungsbüro kauft einen Plandrucker für **4.236 €** und will ihn **fünf Jahre** nutzen. Im Monat druckt es **400 Pläne schwarz-weiß** zu je 0,12 € und **120 Pläne in Farbe** zu je 0,85 €. Der Servicevertrag kostet **19 € im Monat**.\nBerechne die Kosten je Monat und runde nur das Endergebnis auf ganze Euro.',
    felder: [
      euro('k', 'Anteil des Kaufpreises je Monat', 70.6),
      euro('v', 'Druckkosten je Monat', 150),
      zahl('g', 'Kosten je Monat, auf ganze Euro gerundet', 240, 0, '€'),
      wahl('a', 'Welcher Teil dieser Kosten ist **variabel**?', ['der Kaufpreis', 'die Druckkosten', 'der Servicevertrag', 'alle drei'], 'die Druckkosten'),
      wahl('b', 'Was muss das Büro **jeden Monat neu bezahlen**, und zwar gleich viel, egal wie viel es druckt?', ['die Druckkosten', 'der Servicevertrag', 'der Kaufpreis', 'keine davon'], 'der Servicevertrag'),
    ],
    loesung: [
      'Fünf Jahre sind 60 Monate: 4.236 € ÷ 60 = **70,60 €**.',
      'Jede Sorte einzeln: 400 × 0,12 € = 48 € und 120 × 0,85 € = 102 €, zusammen **150,00 €**.',
      '70,60 € + 150,00 € + 19,00 € = 239,60 €, auf ganze Euro gerundet **240 €**.',
      'Variabel sind die Druckkosten, denn sie steigen mit jedem Plan.',
      'Der Servicevertrag kommt jeden Monat und ist immer gleich hoch: laufend und fix. Der Kaufpreis wird nur einmal bezahlt, auch wenn du ihn beim Rechnen auf die Monate verteilst.',
    ],
    probe: () => {
      const k = 4236 / (5 * 12);
      const v = 400 * 0.12 + 120 * 0.85;
      return { k, v, g: runde(k + v + 19, 0) };
    },
  },
  {
    id: 'r1-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Zeiterfassung im Schwimmbad',
    text: 'Ein Schwimmbad bestellt eine Zeiterfassung. Alle Preise sind netto:\n- 12 Terminals zu je 189,00 €\n- 140 Chips zu je 6,50 €\n- Einrichtung vor Ort für einmalig 780,00 €\n- Cloud-Lizenz für 45,00 € im Monat\nBerechne die Gesamtkosten für **vier Jahre**, netto und brutto mit 19 % Umsatzsteuer.',
    felder: [
      euro('t', 'Terminals', 2268),
      euro('c', 'Chips', 910),
      euro('l', 'Cloud-Lizenz in vier Jahren', 2160),
      euro('n', 'Gesamtkosten netto', 6118),
      euro('b', 'Gesamtkosten brutto', 7280.42),
    ],
    loesung: [
      'Einmalig: 12 × 189,00 € = **2.268,00 €**, 140 × 6,50 € = **910,00 €**, Einrichtung 780,00 €.',
      'Laufend ist nur die Lizenz. Sie gilt je Monat, vier Jahre sind 48 Monate: 48 × 45,00 € = **2.160,00 €**.',
      'Netto: 2.268 + 910 + 780 + 2.160 = **6.118,00 €**.',
      'Brutto: 6.118,00 € × 1,19 = **7.280,42 €**.',
      'Typischer Fehler: die Lizenz nur viermal gerechnet, als wäre sie ein Jahrespreis.',
    ],
    probe: () => {
      const t = 12 * 189;
      const c = 140 * 6.5;
      const l = 4 * 12 * 45;
      const n = t + c + 780 + l;
      return { t, c, l, n, b: ct(n * 1.19) };
    },
  },
  {
    id: 'r1-4',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Planungssoftware für das Architekturbüro',
    text: 'Fünf Architektinnen und Architekten sollen eine neue Planungssoftware bekommen. Das Angebot:\n- Software: 85 € im Monat je Person\n- Pflichtschulung einmal im Jahr, 6 Stunden, 320 € je Person\nWährend der Schulung kann niemand für Kunden arbeiten. Das Büro berechnet Kunden sonst 95 € je Stunde.\nBerechne die Kosten im Jahr und nimm den entgangenen Umsatz mit hinein.',
    felder: [
      euro('s', 'Software im Jahr für eine Person', 1020),
      euro('u', 'Entgangener Umsatz für eine Person', 570),
      euro('p', 'Kosten im Jahr für eine Person', 1910),
      euro('g', 'Kosten im Jahr für alle fünf', 9550),
    ],
    loesung: [
      'Software: 12 × 85 € = **1.020 €** je Person.',
      'Entgangener Umsatz: 6 h × 95 € = **570 €** je Person.',
      'Dazu die Schulung für 320 €: 1.020 + 320 + 570 = **1.910 €** je Person.',
      'Alles gilt je Person, deshalb erst zum Schluss mal 5: 5 × 1.910 € = **9.550 €**.',
    ],
    probe: () => {
      const s = 12 * 85;
      const u = 6 * 95;
      const p = s + 320 + u;
      return { s, u, p, g: 5 * p };
    },
  },
  {
    id: 'r1-5',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K9'],
    titel: 'WLAN für ein Seniorenheim',
    text: 'In einem Seniorenheim werden **46 WLAN-Access-Points** montiert. Jeder dauert im Schnitt **1,5 Stunden**. Eine Technikerstunde kostet 72 €. Zwei Techniker arbeiten gleichzeitig, jeder an einem anderen Access Point und **7,5 Stunden** am Tag.\nFür jeden Access Point wird eine Halterung gebraucht. Halterungen gibt es nur in **10er-Packs zu 34,90 €**.\nDas Budget für Arbeit und Halterungen beträgt **5.200 €**.',
    felder: [
      euro('a', 'Kosten für die Arbeit', 4968),
      zahl('t', 'Arbeitstage, eine Nachkommastelle', 4.6, 1, 'Tage'),
      zahl('p', 'Zahl der 10er-Packs', 5, 0),
      euro('g', 'Gesamtkosten', 5142.5),
      wahl('m', 'Passt das Vorhaben ins Budget?', ['Ja, es bleiben 57,50 € übrig.', 'Ja, es bleiben 92,40 € übrig.', 'Nein, es fehlen 57,50 €.', 'Nein, es fehlen 116,90 €.'], 'Ja, es bleiben 57,50 € übrig.'),
    ],
    loesung: [
      'Arbeit: 46 × 1,5 h = 69 h, × 72 € = **4.968,00 €**.',
      'Arbeitstage: Zwei Techniker schaffen 2 × 7,5 h = 15 h am Tag. 69 h ÷ 15 h = **4,6 Tage**.',
      'Packs: 46 ÷ 10 = 4,6. Es gibt nur ganze Packs, also **5**. 5 × 34,90 € = 174,50 €.',
      'Zusammen: 4.968,00 € + 174,50 € = **5.142,50 €**.',
      'Budget: 5.200,00 € − 5.142,50 € = 57,50 €. Das Vorhaben passt, aber knapp.',
    ],
    probe: () => {
      const h = 46 * 1.5;
      const a = h * 72;
      const p = auf(46 / 10);
      const g = a + p * 34.9;
      const rest = ct(5200 - g);
      return { a, t: h / (2 * 7.5), p, g, m: `${rest >= 0 ? 'Ja, es bleiben' : 'Nein, es fehlen'} ${Math.abs(rest).toFixed(2).replace('.', ',')} €${rest >= 0 ? ' übrig' : ''}.` };
    },
  },
  {
    id: 'r1-6',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Schnittstelle zum Paketdienst',
    text: 'Ein Onlinehändler braucht eine Schnittstelle zu einem Paketdienst.\n**Selbst machen:** Ein eigener Entwickler müsste sich 6 Stunden einarbeiten und 14 Stunden programmieren. Seine Stunde kostet 72 €.\n**Vergeben:** Eine Spezialfirma braucht keine Einarbeitung und 9 Stunden für die Entwicklung, zu 128 € je Stunde. Danach übergibt sie das Ergebnis in 2 Stunden an den eigenen Entwickler. Rechne dessen Zeit bei der Übergabe mit.\nFülle die Tabelle aus.',
    rechenblatt: {
      kopf: ['', 'Einarbeitung', 'Entwicklung', 'Übergabe', 'Summe'],
      zeilen: [
        ['Selbst machen', f('ie'), f('ew'), '–', f('is')],
        ['Vergeben', '–', f('xw'), f('xu'), f('xs')],
      ],
    },
    felder: [
      imBlatt(euro('ie', 'Einarbeitung intern', 432)),
      imBlatt(euro('ew', 'Entwicklung intern', 1008)),
      imBlatt(euro('is', 'Summe intern', 1440)),
      imBlatt(euro('xw', 'Entwicklung extern', 1152)),
      imBlatt(euro('xu', 'Übergabe', 400)),
      imBlatt(euro('xs', 'Summe extern', 1552)),
      wahl('v', 'Was ist günstiger?', ['Vergeben, um 144 €', 'Vergeben, um 288 €', 'Selbst machen, um 112 €', 'Beides kostet gleich viel.'], 'Selbst machen, um 112 €'),
    ],
    loesung: [
      'Intern: Einarbeitung 6 h × 72 € = **432 €**, Entwicklung 14 h × 72 € = **1.008 €**, zusammen **1.440 €**.',
      'Extern: Entwicklung 9 h × 128 € = **1.152 €**.',
      'Übergabe: Beide sitzen 2 Stunden zusammen. 2 h × 128 € + 2 h × 72 € = 256 € + 144 € = **400 €**.',
      'Extern zusammen: 1.152 € + 400 € = **1.552 €**.',
      '1.552 € − 1.440 € = 112 €. Selbst machen ist **112 € günstiger**. Ohne die eigene Zeit bei der Übergabe käme 1.408 € heraus, also das Gegenteil.',
    ],
    probe: () => {
      const [ie, ew] = [6 * 72, 14 * 72];
      const [xw, xu] = [9 * 128, 2 * 128 + 2 * 72];
      const [is, xs] = [ie + ew, xw + xu];
      return { ie, ew, is, xw, xu, xs, v: is < xs ? `Selbst machen, um ${xs - is} €` : `Vergeben, um ${is - xs} €` };
    },
  },
  {
    id: 'r1-7',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K6'],
    titel: 'Termin-App für ein Krankenhaus vergeben?',
    text: 'Ein Krankenhaus will eine App entwickeln lassen, mit der Patienten Termine buchen. Die eigene IT-Abteilung ist ausgelastet. Die Leitung denkt darüber nach, die Entwicklung an eine fremde Firma zu vergeben.\n**a)** Nenne drei Gründe, die **gegen** die Vergabe sprechen.\n**b)** Nenne zwei Gründe, die **dafür** sprechen.\nKosten sollen dabei keine Rolle spielen.',
    musterText:
      '**a) Dagegen**\n- Wissen über die App und die Abläufe im Haus liegt danach bei der fremden Firma.\n- Das Krankenhaus wird von ihr abhängig, z. B. bei Fehlern und Änderungen.\n- Die Firma kommt an Daten von Patienten, das ist ein Risiko für den Datenschutz.\n- Auch richtig, und zwar als zwei verschiedene Gründe: Es gibt mehr Absprachen. Die Firma kennt die Abläufe im Haus nicht.\n**b) Dafür**\n- Die Firma hat mehr Erfahrung mit solchen Apps.\n- Die eigene IT-Abteilung wird entlastet.\n- Auch richtig: Sie kennt bewährte Methoden, sie schätzt Risiken besser ein.',
    pruefliste: [
      'a) Ich habe einen ersten passenden Grund dagegen genannt.',
      'a) Ich habe einen zweiten, anderen Grund dagegen genannt.',
      'a) Ich habe einen dritten, anderen Grund dagegen genannt.',
      'b) Ich habe einen ersten passenden Grund dafür genannt.',
      'b) Ich habe einen zweiten, anderen Grund dafür genannt.',
    ],
    hinweise: 'Kein Punkt für „zu teuer“ oder „billiger“, denn nach Kosten ist nicht gefragt.',
  },
  {
    id: 'r1-8',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6'],
    titel: 'Externe Beraterin für das neue Lager',
    text: 'Ein Großhändler überlegt, für den Umbau seines Lagers eine externe Beraterin zu holen. Im Team fallen sechs Aussagen. Ordne jede ein.',
    felder: [
      ['a', '„Sie hat schon zwanzig solcher Lager umgebaut.“', 'Vorteil'],
      ['b', '„Was sie bei uns lernt, nimmt sie danach wieder mit.“', 'Nachteil'],
      ['c', '„Wir müssen ihr erst erklären, wie es bei uns läuft.“', 'Nachteil'],
      ['d', '„Unsere Leute können sich weiter um das Tagesgeschäft kümmern.“', 'Vorteil'],
      ['e', '„Sie braucht Zugang zu unseren Kundendaten.“', 'Nachteil'],
      ['f', '„Sie erkennt früher als wir, was schiefgehen kann.“', 'Vorteil'],
    ].map(([id, label, e]) => wahl(id, label, ['Vorteil', 'Nachteil'], e)),
    loesung: [
      'Vorteile: viel Erfahrung (a), das eigene Personal wird entlastet (d), Risiken werden besser eingeschätzt (f).',
      'Nachteile: Das Wissen bleibt nicht im Betrieb (b), sie kennt die internen Abläufe nicht (c), Fremde bekommen Zugang zu Daten, das macht zusätzlichen Aufwand beim Datenschutz (e).',
    ],
  },
  {
    id: 'r1-9',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K7'],
    titel: 'Eigenes Buchungstool oder Lizenzen',
    text: 'Eine Hotelkette vergleicht über **fünf Jahre**:\n- **Eigenes Buchungstool:** einmalig 640 Stunden Entwicklung, dazu in **jedem der fünf Jahre** 40 Stunden Wartung. Eine interne Stunde kostet 70 €.\n- **Gekaufte Lizenzen:** 28 € je Nutzer und Jahr.\nAb wie vielen Nutzern ist das eigene Tool günstiger?',
    felder: [
      euro('e', 'Kosten des eigenen Tools in fünf Jahren', 58800),
      euro('l', 'Kosten einer Lizenz in fünf Jahren', 140),
      zahl('g', 'Bei so vielen Nutzern kosten beide gleich viel', 420, 0),
      zahl('a', 'Ab so vielen Nutzern ist das eigene Tool günstiger', 421, 0),
    ],
    loesung: [
      'Stunden: 640 + 5 × 40 = 840 h. Die Wartung fällt jedes Jahr an.',
      '840 h × 70 € = **58.800 €**.',
      'Eine Lizenz für denselben Zeitraum: 5 × 28 € = **140 €**.',
      '58.800 € ÷ 140 € = **420** Nutzer. Hier kosten beide gleich viel.',
      'Günstiger ist das eigene Tool erst **ab 421** Nutzern. Schreib in der Prüfung beide Zahlen hin.',
    ],
    probe: () => {
      const e = (640 + 5 * 40) * 70;
      const l = 5 * 28;
      let n = 1;
      while (n * l <= e) n++;
      return { e, l, g: e / l, a: n };
    },
  },
  {
    id: 'r1-10',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Was kostet eine Technikerstunde wirklich?',
    text: 'Ein Stadtwerk will wissen, was eine Stunde seiner eigenen Techniker tatsächlich kostet. Eine Fremdfirma verlangt 69 € je Stunde.\n- 261 Arbeitstage im Jahr\n- 30 Urlaubstage\n- 11 Feiertage\n- 8 Krankheitstage\n- 7,6 Stunden Arbeit am Tag\n- 78.400 € Kosten je Techniker im Jahr',
    felder: [
      zahl('t', 'Tage, an denen der Techniker da ist', 212, 0, 'Tage'),
      zahl('h', 'Arbeitsstunden im Jahr', 1611.2, 1, 'h'),
      euro('s', 'Tatsächlicher Stundensatz', 48.66),
    ],
    loesung: [
      '261 − 30 − 11 − 8 = **212 Tage**.',
      '212 × 7,6 h = **1.611,2 h**.',
      '78.400 € ÷ 1.611,2 h = 48,6594…, gerundet **48,66 €** je Stunde.',
      'Die 69 € der Fremdfirma brauchst du für diese Rechnung nicht.',
    ],
    probe: () => {
      const t = 261 - 30 - 11 - 8;
      const h = t * 7.6;
      return { t, h, s: ct(78400 / h) };
    },
  },
  {
    id: 'r1-11',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Nachtdienst für Ladesäulen',
    text: 'Ein Betreiber von Ladesäulen richtet eine Störungshotline ein, jede Nacht von **18 Uhr bis 7 Uhr**. Zwei Personen sind in Bereitschaft. Für jedes Gespräch bekommen sie zusätzlich einen Betrag je Minute.\nWelcher einheitliche Preis je Gesprächsminute deckt genau alle Kosten einer Nacht? Runde auf den nächsten Cent **auf**.',
    tabelle: {
      kopf: ['', 'Annahme', 'Technik'],
      zeilen: [
        ['Bereitschaft je Stunde', '9,50 €', '13,00 €'],
        ['Gespräch je Minute', '0,45 €', '1,10 €'],
        ['Gesprächsminuten je Nacht', '180', '60'],
      ],
      rechtsbuendig: [1, 2],
    },
    felder: [
      euro('b', 'Kosten der Bereitschaft je Nacht', 292.5),
      euro('m', 'Kosten der Gespräche je Nacht', 147),
      euro('g', 'Alle Kosten einer Nacht zusammen', 439.5),
      zahl('n', 'Gesprächsminuten zusammen', 240, 0, 'min'),
      { ...euro('p', 'Preis je Minute, aufgerundet', 1.84), toleranz: 0 },
    ],
    loesung: [
      'Von 18 bis 7 Uhr sind es 13 Stunden: (9,50 € + 13,00 €) × 13 h = **292,50 €**.',
      'Gespräche: 180 × 0,45 € + 60 × 1,10 € = 81 € + 66 € = **147,00 €**.',
      'Minuten zusammen: 180 + 60 = **240**.',
      'Alle Kosten: 292,50 € + 147,00 € = **439,50 €**.',
      '439,50 € ÷ 240 = 1,83125 €. Aufgerundet sind das **1,84 €**. Mit 1,83 € kämen nur 439,20 € herein, gebraucht werden 439,50 €.',
    ],
    probe: () => {
      const b = (9.5 + 13) * (24 - 18 + 7);
      const m = 180 * 0.45 + 60 * 1.1;
      const n = 180 + 60;
      return { b, m, g: b + m, n, p: auf(((b + m) / n) * 100) / 100 };
    },
  },
  {
    id: 'r1-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K9'],
    titel: 'Kassenumstellung nachgerechnet',
    text: 'Eine Bäckerei lässt ihre Kassen umstellen. Das Budget beträgt **4.200 €**.\n- **Geplant:** 40 Stunden zu je 65 € und Material für 1.250 €\n- **Tatsächlich:** 46 Stunden zu je 65 € und Material für 1.320 €\nMach die Vor- und die Nachkalkulation und berechne die Abweichung. Runde die Prozentzahl auf zwei Nachkommastellen.',
    felder: [
      euro('v', 'Vorkalkulation', 3850),
      euro('n', 'Nachkalkulation', 4310),
      euro('a', 'Abweichung in Euro', 460),
      zahl('p', 'Abweichung in Prozent', 11.95, 2, '%'),
      wahl(
        'b',
        'Was stimmt zum Budget?',
        ['Geplant hat es gereicht, am Ende fehlten 110 €.', 'Es war schon in der Planung zu klein.', 'Es hat auch am Ende gereicht.', 'Geplant hat es gereicht, am Ende fehlten 460 €.'],
        'Geplant hat es gereicht, am Ende fehlten 110 €.',
      ),
    ],
    loesung: [
      'Vorkalkulation: 40 × 65 € + 1.250 € = **3.850 €**.',
      'Nachkalkulation: 46 × 65 € + 1.320 € = 2.990 € + 1.320 € = **4.310 €**.',
      'Abweichung: 4.310 € − 3.850 € = **460 €** mehr.',
      'In Prozent vom Plan: 460 ÷ 3.850 × 100 = 11,948, gerundet **11,95 %**.',
      'Geplant lag es 350 € unter dem Budget. Am Ende waren es 4.310 € − 4.200 € = 110 € zu viel.',
    ],
    probe: () => {
      const v = 40 * 65 + 1250;
      const n = 46 * 65 + 1320;
      return { v, n, a: n - v, p: runde(((n - v) / v) * 100, 2), b: v <= 4200 && n > 4200 ? `Geplant hat es gereicht, am Ende fehlten ${n - 4200} €.` : '' };
    },
  },
  {
    id: 'r1-13',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Umzug der Vereinswebsite',
    text: 'Ein Sportverband will seine Website auf einen neuen Server umziehen.\n- **Mit eigenen Leuten:** Zwei Mitarbeiter brauchen je 18 Stunden. Der interne Stundensatz ist 58 €.\n- **Mit einer Agentur:** Sie verlangt einen Festpreis von 1.650 € und 120 € für die Anfahrt. Der Verband muss sich außerdem 5 Stunden lang mit ihr abstimmen, das macht ein eigener Mitarbeiter. Rechne auch diese Arbeitszeit mit.',
    felder: [
      euro('i', 'Kosten mit eigenen Leuten', 2088),
      euro('a', 'Interne Kosten für die Abstimmung', 290),
      euro('x', 'Kosten mit der Agentur, Abstimmung eingerechnet', 2060),
      wahl('v', 'Was ist günstiger?', ['Die eigenen Leute, um 262 €', 'Die Agentur, um 318 €', 'Die Agentur, um 28 €', 'Die eigenen Leute, um 28 €'], 'Die Agentur, um 28 €'),
    ],
    loesung: [
      'Eigene Leute: 2 × 18 h × 58 € = **2.088 €**.',
      'Abstimmung: 5 h × 58 € = **290 €**. Auch diese Zeit kostet Geld.',
      'Agentur: 1.650 € + 120 € + 290 € = **2.060 €**.',
      '2.088 € − 2.060 € = 28 €. Die Agentur ist **28 € günstiger**. Ohne die Abstimmung sähe der Vorteil viel größer aus, nämlich 318 €.',
    ],
    probe: () => {
      const i = 2 * 18 * 58;
      const a = 5 * 58;
      const x = 1650 + 120 + a;
      return { i, a, x, v: x < i ? `Die Agentur, um ${i - x} €` : `Die eigenen Leute, um ${x - i} €` };
    },
  },
  {
    id: 'r1-14',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K7'],
    titel: 'Eigener Speicher oder Cloud',
    text: 'Ein Fotostudio braucht Platz für seine Bilder.\n- **Eigener Netzwerkspeicher:** einmalig 1.130 €, dazu 9 € Strom im Monat\n- **Cloudspeicher:** 45 € im Monat\nAb wann hat sich der eigene Speicher gelohnt, und was kosten beide in vier Jahren?',
    felder: [
      euro('e', 'Ersparnis je Monat mit dem eigenen Speicher', 36),
      zahl('m', 'Nach so vielen vollen Monaten hat er sich gelohnt', 32, 0, 'Monate'),
      euro('k', 'Eigener Speicher in vier Jahren', 1562),
      euro('c', 'Cloudspeicher in vier Jahren', 2160),
      wahl('a', 'Der Kaufpreis von 1.130 € gehört zu den …', ['laufenden Kosten', 'einmaligen Kosten', 'variablen Kosten'], 'einmaligen Kosten'),
    ],
    loesung: [
      'Ersparnis: 45 € − 9 € = **36 €** im Monat.',
      '1.130 € ÷ 36 € = 31,39. Nach 31 Monaten sind erst 1.116 € gespart, also **32 Monate**.',
      'Eigener Speicher: 1.130 € + 48 × 9 € = **1.562 €**. Der Kaufpreis ist einmalig, der Strom laufend.',
      'Cloud: 48 × 45 € = **2.160 €**.',
    ],
    probe: () => {
      const e = 45 - 9;
      return { e, m: auf(1130 / e), k: 1130 + 48 * 9, c: 48 * 45 };
    },
  },
];
