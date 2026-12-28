// R3 Angebot und Rechnung (AP1-12-2-1)
import { ct, euro, f, imBlatt, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-2-1';

export default [
  {
    id: 'r3-1',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1', 'K2'],
    titel: 'Dockingstations für die Stadtverwaltung',
    text: 'Eine Stadtverwaltung braucht neue Dockingstations. Drei Händler haben ein Angebot geschickt. Der Transport kostet bei allen dreien gleich viel, jeweils **für 50 Stück**:\n- Rollgeld bis zur Verladestation: 18 €\n- Fracht: 46 €\n- Rollgeld ab der Entladestation: 21 €\nBerechne den Bezugspreis je Stück. Runde jede Zeile auf Cent.',
    rechenblatt: {
      kopf: ['je Stück', 'Dockmarkt', 'Bürokette', 'TecVersand'],
      zeilen: [
        ['Listenpreis', '148,00 €', '162,50 €', '151,90 €'],
        ['Rabatt', '0 €', f('rb'), '0 €'],
        ['Zieleinkaufspreis', '148,00 €', f('zb'), '151,90 €'],
        ['Skonto', '0 €', f('sb'), '0 €'],
        ['Bareinkaufspreis', '148,00 €', f('bb'), '151,90 €'],
        ['Bezugskosten', f('ka'), f('kb'), f('kc')],
        ['= Bezugspreis', f('pa'), f('pb'), f('pc')],
      ],
      rechtsbuendig: [1, 2, 3],
    },
    tabelle: {
      kopf: ['', 'Dockmarkt', 'Bürokette', 'TecVersand'],
      zeilen: [
        ['Rabatt', '–', '12 %', '–'],
        ['Skonto', '–', '3 %', '–'],
        ['Lieferung', 'frachtfrei', 'ab Werk', 'frei Haus'],
      ],
    },
    felder: [
      ['rb', 'Rabatt Bürokette', 19.5],
      ['zb', 'Zieleinkaufspreis Bürokette', 143],
      ['sb', 'Skonto Bürokette', 4.29],
      ['bb', 'Bareinkaufspreis Bürokette', 138.71],
      ['ka', 'Bezugskosten Dockmarkt', 0.42],
      ['kb', 'Bezugskosten Bürokette', 1.7],
      ['kc', 'Bezugskosten TecVersand', 0],
      ['pa', 'Bezugspreis Dockmarkt', 148.42],
      ['pb', 'Bezugspreis Bürokette', 140.41],
      ['pc', 'Bezugspreis TecVersand', 151.9],
    ].map(([id, label, e]) => imBlatt(euro(id, label, e))),
    loesung: [
      'Bürokette, Rabatt: 12 % von 162,50 € = **19,50 €**. Zieleinkaufspreis: **143,00 €**.',
      'Skonto vom Zieleinkaufspreis: 3 % von 143,00 € = **4,29 €**. Bareinkaufspreis: **138,71 €**.',
      '„Ab Werk“ heißt: Der Käufer zahlt alles. 18 + 46 + 21 = 85 € für 50 Stück, also **1,70 €** je Stück. Bezugspreis: **140,41 €**.',
      '„Frachtfrei“ heißt: Der Käufer zahlt nur das letzte Rollgeld. 21 € ÷ 50 = **0,42 €**. Bezugspreis Dockmarkt: **148,42 €**.',
      '„Frei Haus“ heißt: Der Käufer zahlt nichts, also **0 €**. Bezugspreis TecVersand: **151,90 €**.',
    ],
    probe: () => {
      const rb = ct(162.5 * 0.12);
      const zb = ct(162.5 - rb);
      const sb = ct(zb * 0.03);
      const bb = ct(zb - sb);
      const [ka, kb, kc] = [21 / 50, (18 + 46 + 21) / 50, 0];
      return { rb, zb, sb, bb, ka, kb, kc, pa: ct(148 + ka), pb: ct(bb + kb), pc: 151.9 + kc };
    },
  },
  {
    id: 'r3-2',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Industrietablets mit Rabatt und Skonto',
    text: 'Eine Molkerei bestellt **acht Industrietablets**. Der Listenpreis beträgt 1.240 € je Stück. Der Händler gewährt 15 % Rabatt und bei schneller Zahlung 2 % Skonto. Die Molkerei nutzt beides. Der Transport kostet für die ganze Lieferung 96 €.\nBerechne den Bezugspreis **für ein Tablet**.',
    felder: [
      euro('z', 'Zieleinkaufspreis je Tablet', 1054),
      euro('s', 'Skonto je Tablet', 21.08),
      euro('b', 'Bareinkaufspreis je Tablet', 1032.92),
      euro('t', 'Bezugskosten je Tablet', 12),
      euro('p', 'Bezugspreis je Tablet', 1044.92),
    ],
    loesung: [
      '15 % von 1.240 € = 186 €. Zieleinkaufspreis: 1.240 € − 186 € = **1.054,00 €**.',
      'Skonto vom Zieleinkaufspreis: 2 % von 1.054 € = **21,08 €**.',
      'Bareinkaufspreis: 1.054,00 € − 21,08 € = **1.032,92 €**.',
      'Transport: 96 € ÷ 8 = **12,00 €** je Tablet.',
      'Bezugspreis: 1.032,92 € + 12,00 € = **1.044,92 €**.',
    ],
    probe: () => {
      const z = 1240 * 0.85;
      const s = ct(z * 0.02);
      const t = 96 / 8;
      return { z, s, b: z - s, t, p: ct(z - s + t) };
    },
  },
  {
    id: 'r3-3',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Wer zahlt welche Strecke?',
    text: 'Ein Möbelhaus lässt Kassenschubladen liefern. Der Transport besteht aus drei Teilen:\n- vom Verkäufer zur Verladestation: 25 €\n- von der Verladestation zur Entladestation: 60 €\n- von der Entladestation zum Möbelhaus: 35 €\nWie viel zahlt das **Möbelhaus**, je nach Lieferbedingung?',
    felder: [
      euro('a', 'ab Lager', 120),
      euro('b', 'frachtfrei', 35),
      euro('c', 'frei Haus', 0),
      wahl('d', 'Wie heißen die Kosten für die kurzen Strecken am Anfang und am Ende?', ['Fracht', 'Skonto', 'Rollgeld', 'Zielpreis'], 'Rollgeld'),
      wahl('e', 'Bei welcher Bedingung ist der Bezugspreis genau so hoch wie der Bareinkaufspreis?', ['ab Werk', 'frei Haus', 'frachtfrei', 'bei keiner'], 'frei Haus'),
    ],
    loesung: [
      '„Ab Lager“ ist wie „ab Werk“: Der Käufer zahlt alles, 25 + 60 + 35 = **120 €**.',
      '„Frachtfrei“: Der Verkäufer zahlt bis zur Entladestation. Für das Möbelhaus bleibt die letzte Strecke, **35 €**.',
      '„Frei Haus“: Der Verkäufer zahlt alles, für das Möbelhaus bleiben **0 €**.',
      'Die kurzen Strecken heißen **Rollgeld**, die lange heißt Fracht.',
      'Ohne Bezugskosten sind Bareinkaufspreis und Bezugspreis gleich. Das ist bei **frei Haus** so.',
    ],
    probe: () => ({ a: 25 + 60 + 35, b: 35, c: 0 }),
  },
  {
    id: 'r3-4',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4'],
    titel: 'Rechnung an die Arztpraxis',
    text: 'Eine Arztpraxis bekommt diese Rechnung. Unten steht: „Zahlbar bis 8. April mit 3 % Skonto oder bis 30. April ohne Abzug.“ Die Praxis zahlt am 5. April.\nRechne die Rechnung zu Ende. Runde kaufmännisch auf Cent.',
    tabelle: {
      kopf: ['Pos.', 'Artikel', 'Menge', 'Einzelpreis netto', 'USt'],
      zeilen: [
        ['1', 'Etikettendrucker', '4', '129,00 €', '19 %'],
        ['2', 'Rolle Etiketten', '25', '8,40 €', '19 %'],
        ['3', 'Packung Kekse für das Wartezimmer', '40', '2,95 €', '7 %'],
      ],
      rechtsbuendig: [2, 3, 4],
    },
    felder: [
      euro('n', 'Nettobetrag', 844, { toleranz: 0 }),
      euro('u19', 'Umsatzsteuer 19 %', 137.94, { toleranz: 0 }),
      euro('u7', 'Umsatzsteuer 7 %', 8.26, { toleranz: 0 }),
      euro('b', 'Bruttobetrag', 990.2, { toleranz: 0 }),
      euro('s', 'Skontobetrag', 29.71, { toleranz: 0 }),
      euro('z', 'Betrag, den die Praxis überweist', 960.49, { toleranz: 0 }),
    ],
    loesung: [
      'Positionen: 4 × 129,00 € = 516,00 €, 25 × 8,40 € = 210,00 €, 40 × 2,95 € = 118,00 €. Netto zusammen **844,00 €**.',
      '19 % gelten für Position 1 und 2: 726,00 € × 0,19 = **137,94 €**.',
      '7 % gelten für die Kekse: 118,00 € × 0,07 = **8,26 €**.',
      'Brutto: 844,00 + 137,94 + 8,26 = **990,20 €**.',
      'Skonto vom Bruttobetrag: 990,20 € × 0,03 = 29,706 €, gerundet **29,71 €**.',
      'Der 5. April liegt vor dem 8. April, also darf die Praxis abziehen: 990,20 € − 29,71 € = **960,49 €**.',
    ],
    probe: () => {
      const a = 4 * 129 + 25 * 8.4;
      const l = 40 * 2.95;
      const u19 = ct(a * 0.19);
      const u7 = ct(l * 0.07);
      const b = ct(a + l + u19 + u7);
      const s = ct(b * 0.03);
      return { n: a + l, u19, u7, b, s, z: ct(b - s) };
    },
  },
  {
    id: 'r3-5',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Fünf Zeilen, vier Fehler',
    text: 'Eine Schule vergleicht Bestellung, Lieferschein und Rechnung. In vier von fünf Zeilen steckt genau ein Fehler. Welche Angabe ist auf der **Rechnung** falsch?',
    tabelle: {
      kopf: ['Zeile', 'Bestellt', 'Geliefert', 'Auf der Rechnung'],
      zeilen: [
        ['1', '15 USB-Hubs zu 24,90 €', '15 USB-Hubs', '15 USB-Hubs zu 26,90 €, 19 %'],
        ['2', '10 Pakete Kaffee zu 7,20 €', '10 Pakete Kaffee', '10 Pakete Kaffee zu 7,20 €, 19 %'],
        ['3', '40 Netzwerkkabel zu 3,10 €', '35 Netzwerkkabel', '40 Netzwerkkabel zu 3,10 €, 19 %'],
        ['4', '6 Tastaturen zu 18,50 €', '6 Tastaturen', '6 Tastaturen zu 18,50 €, 19 %'],
        ['5', '8 HDMI-Kabel 2 m zu 6,40 €', '8 HDMI-Kabel 2 m', '8 HDMI-Kabel 5 m zu 6,40 €, 19 %'],
      ],
    },
    felder: [
      ['z1', 'Zeile 1', 'Einzelpreis'],
      ['z2', 'Zeile 2', 'Umsatzsteuersatz'],
      ['z3', 'Zeile 3', 'Menge'],
      ['z4', 'Zeile 4', 'nichts, alles stimmt'],
      ['z5', 'Zeile 5', 'Artikel'],
    ].map(([id, label, e]) => wahl(id, label, ['Artikel', 'Menge', 'Einzelpreis', 'Umsatzsteuersatz', 'nichts, alles stimmt'], e)),
    loesung: [
      'Zeile 1: Bestellt waren 24,90 €, berechnet sind 26,90 €. Der **Einzelpreis** ist falsch.',
      'Zeile 2: Für Kaffee gilt der ermäßigte Satz von 7 %. Der **Umsatzsteuersatz** ist falsch.',
      'Zeile 3: Geliefert wurden nur 35 Kabel, berechnet sind 40. Die **Menge** ist falsch.',
      'Zeile 4: Hier stimmt alles.',
      'Zeile 5: Bestellt und geliefert wurden Kabel mit 2 m. Der **Artikel** auf der Rechnung ist falsch.',
    ],
  },
  {
    id: 'r3-6',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Neue Kollegin in der Buchhaltung',
    text: 'In einer Gärtnerei fängt eine neue Kollegin in der Buchhaltung an. Sie soll bei Lieferantenrechnungen die **einzelnen Positionen** prüfen.\nBeschreibe ihr drei Kontrollen und sag jeweils, was sie womit vergleicht oder woran sie es prüft.',
    musterText:
      'Drei davon:\n- Sie vergleicht den Artikel auf der Rechnung mit der Bestellung und mit dem, was geliefert wurde.\n- Sie vergleicht die berechnete Menge und Einheit mit der Bestellung und dem Lieferschein.\n- Sie vergleicht den Einzelpreis mit dem Preis, der in der Bestellung vereinbart ist.\n- Sie prüft, ob der Umsatzsteuersatz zur Ware passt, also 19 % oder 7 %.\n- Sie rechnet nach, ob Menge × Einzelpreis den Gesamtpreis der Zeile ergibt.',
    pruefliste: [
      'Meine erste Kontrolle betrifft eine Angabe in der Position: Artikel, Menge, Einzelpreis, Gesamtpreis oder Steuersatz.',
      'Bei der ersten steht, **womit** verglichen oder **woran** geprüft wird (z. B. Bestellung, Lieferschein, Art der Ware).',
      'Meine zweite Kontrolle betrifft eine andere Angabe in der Position.',
      'Bei der zweiten steht das auch.',
      'Meine dritte Kontrolle betrifft noch eine andere Angabe in der Position.',
      'Bei der dritten steht das auch.',
    ],
    hinweise: 'Nicht gefragt sind Anschrift, Rechnungsnummer, Bankverbindung oder Zahlungsziel. Sie stehen nicht in den Positionen.',
  },
  {
    id: 'r3-7',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K6'],
    titel: 'Daten auf der Rechnung des Fahrradladens',
    text: 'Ein Fahrradladen liest am 18. Februar eine Rechnung, die gerade angekommen ist:\n- Überschrift: „Rechnung 2207 vom 17. Februar“\n- Bestelldatum: 3. Februar\n- Lieferdatum: 12. Februar\n- „Zahlbar bis 3. März mit 2 % Skonto oder bis 31. März ohne Abzug“\nWas gehört zu welchem Datum?',
    felder: [
      ['a', '3. Februar', 'Bestellung, schon geschehen'],
      ['b', '12. Februar', 'Lieferung, schon geschehen'],
      ['c', '17. Februar', 'Rechnungsstellung, schon geschehen'],
      ['d', '3. März', 'Ende der Skontofrist'],
      ['e', '31. März', 'Zahlungsziel'],
    ].map(([id, label, e]) => wahl(id, label, ['Bestellung, schon geschehen', 'Lieferung, schon geschehen', 'Rechnungsstellung, schon geschehen', 'Zahlung, schon geschehen', 'Ende der Skontofrist', 'Zahlungsziel'], e)),
    loesung: [
      'Drei Vorgänge sind schon geschehen: **Bestellung** am 3. Februar, **Lieferung** am 12. Februar, **Rechnungsstellung** am 17. Februar.',
      'Der 3. März ist das Ende der **Skontofrist**. Bis dahin darf der Laden 2 % abziehen.',
      'Der 31. März ist das **Zahlungsziel**. Spätestens dann muss der volle Betrag bezahlt sein.',
      'Bezahlt wurde noch nichts. „Zahlung, schon geschehen“ passt deshalb zu keinem Datum.',
    ],
  },
  {
    id: 'r3-8',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K7'],
    titel: 'Warum der Baumarkt weniger bezahlt',
    text: 'Ein Baumarkt verhandelt mit einem Lieferanten für Handscanner über den Preis. Skonto ist schon vereinbart.\n**a)** Beschreibe zwei Gründe, aus denen der Lieferant zusätzlich einen **Rabatt** geben könnte.\n**b)** Erkläre in einem Satz, was Skonto von einem Rabatt unterscheidet.',
    musterText:
      '**a)** Zwei davon:\n- Mengenrabatt: Der Baumarkt nimmt viele Scanner auf einmal ab.\n- Treuerabatt: Er kauft schon seit Jahren bei diesem Lieferanten.\n- Neukundenrabatt: Der Lieferant will ihn als Kunden gewinnen.\n- Zeitrabatt: Er bestellt besonders früh.\n**b)** Skonto gibt es nur für schnelles Bezahlen, einen Rabatt dagegen aus einem anderen Grund, egal wann bezahlt wird.',
    pruefliste: [
      'a) Ich habe eine erste Rabattart oder einen ersten Grund genannt.',
      'a) Beim ersten Grund steht, **wofür** der Lieferant den Nachlass gibt.',
      'a) Ich habe einen zweiten, anderen Grund genannt.',
      'a) Beim zweiten Grund steht, wofür der Lieferant den Nachlass gibt.',
      'b) Skonto hängt bei mir am schnellen Bezahlen, der Rabatt nicht.',
    ],
    hinweise: '„Er zahlt schnell“ ist kein Grund für einen Rabatt. Das wäre Skonto.',
  },
  {
    id: 'r3-9',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K7'],
    titel: 'Welcher Nachlass ist das?',
    text: 'Ein Büroausstatter gibt sechs Kunden einen Nachlass. Ordne jedem Fall die richtige Art zu.',
    felder: [
      ['a', 'Eine Kita kauft seit zwölf Jahren hier ein und bekommt 5 % weniger berechnet.', 'Treuerabatt'],
      ['b', 'Ein Hotel nimmt 200 Schreibtischlampen auf einmal ab.', 'Mengenrabatt'],
      ['c', 'Eine Kanzlei überweist fünf Tage nach der Rechnung und zieht 2 % ab.', 'Skonto'],
      ['d', 'Eine Tanzschule bestellt zum ersten Mal und bekommt dafür 10 % Nachlass.', 'Neukundenrabatt'],
      ['e', 'Eine Studentin zeigt ihren Ausweis und zahlt weniger für einen Drucker.', 'Rabatt für eine Personengruppe'],
      ['f', 'Eine Schule bestellt ihre Möbel schon im Januar für den August und bekommt sie günstiger.', 'Zeitrabatt'],
    ].map(([id, label, e]) => wahl(id, label, ['Mengenrabatt', 'Treuerabatt', 'Neukundenrabatt', 'Zeitrabatt', 'Rabatt für eine Personengruppe', 'Skonto'], e)),
    loesung: [
      'a) Lange Kundin: **Treuerabatt**.',
      'b) Große Stückzahl: **Mengenrabatt**.',
      'c) Nachlass für schnelles Bezahlen: **Skonto**. Als Einziges hängt es am Zeitpunkt der Zahlung.',
      'd) Erste Bestellung: **Neukundenrabatt**.',
      'e) Nur für Studierende: **Rabatt für eine Personengruppe**.',
      'f) Besonders frühe Bestellung: **Zeitrabatt**, hier als Frühbezugsrabatt.',
    ],
  },
  {
    id: 'r3-10',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'GiroCode für die Musikschule',
    text: 'Eine Musikschule will auf ihre Rechnungen einen GiroCode drucken. Die Leiterin fragt, was das bringt.\n**a)** Nenne zwei Angaben, die in dem Code stecken.\n**b)** Nenne zwei Erleichterungen, die er beim Bezahlen bringt.',
    musterText:
      '**a)** Zwei davon: Empfänger, IBAN, BIC, Betrag, Verwendungszweck.\n**b)** Zwei davon:\n- Die Eltern müssen die Überweisungsdaten nicht abtippen.\n- Es gibt keine Tippfehler.\n- Die Musikschule kann die Zahlung leichter zuordnen.',
    pruefliste: [
      'a) Ich habe eine erste Angabe aus einer Überweisung genau benannt (nicht nur „Kontodaten“).',
      'a) Ich habe eine zweite, andere Angabe genau benannt.',
      'b) Ich habe eine erste Erleichterung genannt.',
      'b) Ich habe eine zweite, andere Erleichterung genannt.',
    ],
  },
  {
    id: 'r3-11',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Was steckt im GiroCode?',
    text: 'Ein Kunde scannt den GiroCode auf der Rechnung seiner Werkstatt mit der Banking-App. Welche Angaben kommen aus dem Code?',
    felder: [
      ['a', 'die IBAN der Werkstatt', 'steckt im Code'],
      ['b', 'die IBAN des Kunden', 'steckt nicht im Code'],
      ['c', 'der Rechnungsbetrag', 'steckt im Code'],
      ['d', 'die PIN für das Banking', 'steckt nicht im Code'],
      ['e', 'der Verwendungszweck, z. B. die Rechnungsnummer', 'steckt im Code'],
    ]
      .map(([id, label, e]) => wahl(id, label, ['steckt im Code', 'steckt nicht im Code'], e))
      .concat(wahl('f', 'Was hat die **Werkstatt** davon?', ['Sie bekommt das Geld sofort, auch ohne Überweisung.', 'Sie kann die Zahlung leichter der Rechnung zuordnen.', 'Sie sieht den Kontostand des Kunden.'], 'Sie kann die Zahlung leichter der Rechnung zuordnen.')),
    loesung: [
      'Im Code steht alles, was der Kunde sonst in das Überweisungsformular tippen müsste: Empfänger, **IBAN der Werkstatt**, **Betrag**, **Verwendungszweck**.',
      'Der Code beschreibt nur, wohin das Geld geht. Das Konto des Kunden kennt schon seine Banking-App, und die PIN gibt er selbst ein.',
      'Weil der Verwendungszweck immer stimmt, kann die Werkstatt die Zahlung **leichter zuordnen**. Freigeben muss der Kunde die Überweisung trotzdem.',
    ],
  },
  {
    id: 'r3-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K3', 'K4', 'K6'],
    titel: 'Rechnung eines Zahnlabors',
    text: 'Ein Zahnlabor bekommt eine Rechnung über **1.463,70 € brutto**, alles mit 19 % Umsatzsteuer. Darunter steht: „Bis 21. Mai 2 % Skonto, bis 9. Juni ohne Abzug.“ Runde kaufmännisch auf Cent.',
    felder: [
      euro('n', 'Nettobetrag', 1230),
      euro('u', 'Umsatzsteuer', 233.7),
      euro('s', 'Skontobetrag bei Zahlung bis 21. Mai', 29.27, { toleranz: 0 }),
      euro('z', 'Zahlbetrag bei Zahlung am 20. Mai', 1434.43, { toleranz: 0 }),
      euro('v', 'Zahlbetrag bei Zahlung am 28. Mai', 1463.7),
      wahl('d', 'Was bedeutet der 9. Juni?', ['An diesem Tag wurde die Rechnung bezahlt.', 'Bis dahin muss der volle Betrag spätestens bezahlt sein.', 'Ab dann gibt es wieder Skonto.', 'An diesem Tag wurde die Ware geliefert.'], 'Bis dahin muss der volle Betrag spätestens bezahlt sein.'),
    ],
    loesung: [
      'Netto: 1.463,70 € ÷ 1,19 = **1.230,00 €**. Nicht mal 0,81 rechnen, denn die 19 % beziehen sich auf netto.',
      'Umsatzsteuer: 1.463,70 € − 1.230,00 € = **233,70 €**.',
      'Skonto: 1.463,70 € × 0,02 = 29,274 €, gerundet **29,27 €**.',
      'Zahlung am 20. Mai: 1.463,70 € − 29,27 € = **1.434,43 €**.',
      'Am 28. Mai ist die Skontofrist vorbei. Es ist der volle Betrag fällig, **1.463,70 €**.',
      'Der 9. Juni ist das Zahlungsziel, also eine Frist und kein Vorgang, der schon passiert ist.',
    ],
    probe: () => {
      const n = ct(1463.7 / 1.19);
      const s = ct(1463.7 * 0.02);
      return { n, u: ct(1463.7 - n), s, z: ct(1463.7 - s), v: 1463.7 };
    },
  },
  {
    id: 'r3-13',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K9'],
    titel: 'Fehlt auf dieser Rechnung etwas?',
    text: 'Eine Schreinerei will einer Zahnarztpraxis eine Empfangstheke berechnen. Auf dem Entwurf der Rechnung steht nur:\n- Name und Anschrift der Schreinerei\n- Name der Praxis\n- „Rechnung vom 12. März 2026“\n- 1 Empfangstheke aus Eiche\n- netto 1.000 €, 19 % Umsatzsteuer 190 €, brutto 1.190 €\n- IBAN der Schreinerei\n\nPrüfe jede Angabe.',
    felder: [
      ['a', 'Anschrift der Praxis', 'fehlt und ist Pflicht'],
      ['b', 'Rechnungsdatum', 'ist da'],
      ['c', 'fortlaufende Rechnungsnummer', 'fehlt und ist Pflicht'],
      ['d', 'Steuernummer oder Umsatzsteuer-ID der Schreinerei', 'fehlt und ist Pflicht'],
      ['e', 'Zeitpunkt der Lieferung', 'fehlt und ist Pflicht'],
      ['f', 'Steuersatz und Steuerbetrag', 'ist da'],
      ['g', 'GiroCode', 'fehlt, ist aber keine Pflicht'],
      ['h', 'Unterschrift der Schreinerei', 'fehlt, ist aber keine Pflicht'],
    ].map(([id, label, e]) => wahl(id, label, ['ist da', 'fehlt und ist Pflicht', 'fehlt, ist aber keine Pflicht'], e)),
    loesung: [
      '**Wer?** Von beiden müssen Name **und** Anschrift dastehen, dazu die Steuernummer oder Umsatzsteuer-ID des Verkäufers.',
      '**Welche Rechnung?** Das Datum ist da, die fortlaufende Nummer fehlt.',
      '**Was und wann?** Die Theke ist da, der Zeitpunkt der Lieferung fehlt.',
      '**Wie viel?** Netto, Steuersatz und Steuerbetrag sind da.',
      'GiroCode, IBAN und Unterschrift sind praktisch oder üblich, aber keine Pflicht.',
    ],
  },
  {
    id: 'r3-14',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K5', 'K9'],
    titel: 'Die Vorlage für neue Rechnungen',
    text: 'Eine Gärtnerei legt eine Vorlage für ihre Rechnungen an Firmenkunden an. Die Beträge liegen immer über 250 €.\na) Nennen Sie fünf Angaben, die auf jeder dieser Rechnungen stehen müssen.\nb) Ein Kollege sagt: „Ohne unsere IBAN ist die Rechnung ungültig.“ Beurteilen Sie die Aussage.\nc) Die Gärtnerei bekommt selbst eine Rechnung über 40 Säcke Blumenerde. Beschreiben Sie eine Kontrolle, mit der sie prüft, ob die Menge stimmt.',
    musterText: 'a) Name und Anschrift von Gärtnerei und Kunde, Steuernummer, Rechnungsdatum, fortlaufende Rechnungsnummer, Steuersatz mit Steuerbetrag\nb) Die Aussage stimmt nicht. Die IBAN ist keine Pflichtangabe. Sie steht nur da, damit der Kunde weiß, wohin er überweisen soll.\nc) Sie vergleicht die berechnete Menge mit der Bestellung und dem Lieferschein. Dort müssen auch 40 Säcke stehen.',
    pruefliste: [
      'a) Erste Pflichtangabe, z. B. Name und Anschrift von Verkäufer und Käufer, Steuernummer oder Umsatzsteuer-ID, Rechnungsdatum, fortlaufende Rechnungsnummer, Menge und Art der Ware, Zeitpunkt der Lieferung, Nettobetrag, Steuersatz, Steuerbetrag',
      'a) Zweite, **andere** Pflichtangabe',
      'a) Dritte, **andere** Pflichtangabe',
      'a) Vierte, **andere** Pflichtangabe',
      'a) Fünfte, **andere** Pflichtangabe',
      'b) Klares Urteil: Die Aussage **stimmt nicht**',
      'b) Begründet, z. B. die IBAN ist **keine Pflichtangabe**, oder sie dient nur zum Bezahlen',
      'c) Es steht da, **womit** verglichen wird: Bestellung oder Lieferschein',
    ],
    hinweise: 'Name und Anschrift von beiden zählen hier zusammen als eine Angabe. Steuersatz und Steuerbetrag darfst du einzeln zählen. Auch ein vereinbarter Rabatt oder Skonto gilt. IBAN, GiroCode, Telefonnummer und Unterschrift zählen bei a) nicht. Bei c) gilt auch: beim Auspacken nachzählen und mit der Rechnung vergleichen.',
  },
];
