// R2 Kauf, Miete, Leasing und Kredit (AP1-12-1-2)
import { euro, f, imBlatt, wahl, zahl } from './hilfen.js';

const SP = 'AP1-12-1-2';

// Zahlungsplan eines Ratendarlehens: [{ rest, zins, zahlung }] und Summen
function plan(darlehen, jahre, prozent) {
  const tilgung = darlehen / jahre;
  const zeilen = [];
  for (let rest = darlehen; rest > 0; rest -= tilgung) zeilen.push({ rest, zins: (rest * prozent) / 100, zahlung: tilgung + (rest * prozent) / 100 });
  const summe = (k) => zeilen.reduce((n, z) => n + z[k], 0);
  return { tilgung, zeilen, zinsen: summe('zins'), zahlungen: summe('zahlung') };
}

export default [
  {
    id: 'r2-1',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Ultraschallgerät in der Physiotherapie',
    text: 'Eine Physiotherapiepraxis will ein Ultraschallgerät nicht kaufen, sondern leasen. Die Inhaberin fragt dich, was das genau bedeutet und wem das Gerät dann gehört.\nBeschreibe das Grundprinzip von Leasing und erkläre dabei, wer Eigentümer und wer Besitzer des Geräts ist.',
    musterText:
      'Beim Leasing bekommt die Praxis das Recht, das Gerät für eine vertraglich vereinbarte Zeit zu nutzen. Dafür zahlt sie regelmäßig eine Rate.\nEigentümer bleibt der Leasinggeber, zum Beispiel die Leasingfirma. Besitzerin ist die Praxis als Leasingnehmerin, denn sie hat das Gerät und benutzt es.',
    pruefliste: [
      'Ich habe geschrieben, dass es um die **Nutzung auf Zeit** geht.',
      'Ich habe geschrieben, dass das in einem **Vertrag** vereinbart ist.',
      '**Eigentümer** ist bei mir der Leasinggeber.',
      '**Besitzer** ist bei mir die Praxis als Leasingnehmer.',
    ],
    hinweise: '„Leasing ist so etwas wie Mieten“ reicht allein nicht. Nutzung, Zeit und Vertrag müssen vorkommen. Die Raten sind ein guter Zusatz.',
  },
  {
    id: 'r2-2',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K1'],
    titel: 'Wem gehört was in der Tischlerei?',
    text: 'In einer Tischlerei stehen Geräte aus ganz verschiedenen Verträgen. Beantworte je Fall die Frage.',
    felder: [
      wahl('a', 'Der Kopierer ist geleast. Wer ist **Eigentümer**?', ['die Tischlerei', 'der Leasinggeber', 'der Hersteller'], 'der Leasinggeber'),
      wahl('b', 'Der Kopierer ist geleast. Wer ist **Besitzer**?', ['die Tischlerei', 'der Leasinggeber', 'niemand, solange die Raten laufen'], 'die Tischlerei'),
      wahl('c', 'Die Kreissäge wurde gekauft, geliefert und bezahlt. Wer ist Eigentümer, wer Besitzer?', ['Eigentümer ist der Händler, Besitzer die Tischlerei', 'beides ist der Händler', 'beides ist die Tischlerei'], 'beides ist die Tischlerei'),
      wahl('d', 'Ein Gabelstapler ist für zwei Wochen gemietet. Wer ist **Eigentümer**?', ['der Vermieter', 'die Tischlerei', 'der Fahrer'], 'der Vermieter'),
      wahl('e', 'Die Tischlerei verleiht ihre eigene Kreissäge für einen Tag an die Nachbarfirma. Wer ist an diesem Tag **Eigentümer**?', ['die Nachbarfirma', 'beide zusammen', 'die Tischlerei'], 'die Tischlerei'),
    ],
    loesung: [
      'Eigentümer ist, wem die Sache gehört. Besitzer ist, wer sie gerade hat und benutzt.',
      'Leasing: Eigentümer bleibt der **Leasinggeber**, Besitzer ist die **Tischlerei**.',
      'Kauf: Nach Lieferung und Bezahlung ist die Tischlerei **beides**.',
      'Miete: Eigentümer bleibt der **Vermieter**.',
      'Beim Verleihen wechselt nur der Besitz. Eigentümer bleibt die **Tischlerei**.',
    ],
  },
  {
    id: 'r2-3',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K2'],
    titel: 'Neue Schneidemaschine für die Druckerei',
    text: 'Eine Druckerei braucht eine neue Schneidemaschine für 48.000 €. Der Chef überlegt, sie zu leasen statt zu kaufen.\n**Beschreibe** drei Vorteile, die das Leasing für die Druckerei hat.',
    musterText:
      'Zum Beispiel:\n- Die Liquidität wird geschont. Die Druckerei zahlt nur die monatliche Rate und nicht 48.000 € auf einmal.\n- Die Kosten sind gut planbar, weil die Rate jeden Monat gleich hoch ist.\n- Nach der Laufzeit kann die Druckerei leichter auf eine neuere Maschine wechseln als nach einem Kauf.\nAuch richtig: Die Wartung kann gegen einen festen Betrag mit vereinbart werden. Die Raten sind steuerlich absetzbar. Der Kreditspielraum bei der Bank bleibt erhalten. Das Eigenkapital wird nicht gemindert. Sicherheiten sind meist nicht nötig.',
    pruefliste: [
      'Ich habe einen ersten Vorteil genannt.',
      'Beim ersten Vorteil steht dabei, **warum** oder **wie** er wirkt.',
      'Ich habe einen zweiten, anderen Vorteil genannt.',
      'Beim zweiten Vorteil steht dabei, warum oder wie er wirkt.',
      'Ich habe einen dritten, anderen Vorteil genannt.',
      'Beim dritten Vorteil steht dabei, warum oder wie er wirkt.',
    ],
    hinweise: '„Leasing ist billiger“ zählt nicht. Über die ganze Laufzeit kostet es meistens mehr als der Kauf.',
  },
  {
    id: 'r2-4',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K3'],
    titel: 'Der Leasingvertrag der Röntgenanlage läuft aus',
    text: 'Eine Tierarztpraxis hat ihre Röntgenanlage geleast. In drei Monaten endet der Vertrag. Im Vertrag steht das Wort „Kaufoption“.\n**a)** Erläutere den Begriff Kaufoption.\n**b)** Beschreibe zwei andere Möglichkeiten, wie es nach dem Ende des Vertrags weitergehen kann.',
    musterText:
      '**a)** Die Praxis darf die Anlage nach Ablauf des Vertrags zum Restwert kaufen. Sie muss es aber nicht.\n**b)** Zwei davon:\n- Die Praxis gibt die Anlage an den Leasinggeber zurück.\n- Sie verlängert den Vertrag und nutzt die Anlage weiter, meist mit einer angepassten Rate.\n- Sie tauscht die Anlage gegen eine neue und schließt dafür einen neuen Vertrag.',
    pruefliste: [
      'a) Der **Zeitpunkt** steht da: nach Ablauf des Vertrags.',
      'a) Der **Preis** steht da: Restwert oder Buchwert.',
      'a) Es ist klar, dass es ein Recht ist und keine Pflicht.',
      'b) Ich habe eine erste andere Möglichkeit beschrieben (zurückgeben, verlängern oder austauschen).',
      'b) Ich habe eine zweite andere Möglichkeit beschrieben.',
    ],
  },
  {
    id: 'r2-5',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4'],
    titel: '24 Notebooks für den Außendienst',
    text: 'Ein Hersteller von Hörgeräten braucht 24 Notebooks für **drei Jahre**.\n- **Kauf:** 1.150 € je Notebook, dazu ein Wartungsvertrag für alle Geräte zu 1.200 € im Jahr\n- **Leasing:** 38 € im Monat je Notebook, die Wartung ist enthalten\nVergleiche die Gesamtkosten.',
    felder: [
      euro('k', 'Gesamtkosten Kauf', 31200),
      zahl('m', 'Zahl der Monatsraten je Notebook', 36, 0),
      euro('l', 'Gesamtkosten Leasing', 32832),
      wahl('v', 'Ergebnis', ['Leasing ist 1.632 € teurer.', 'Leasing ist 5.232 € teurer.', 'Kauf ist 1.632 € teurer.', 'Beides kostet gleich viel.'], 'Leasing ist 1.632 € teurer.'),
    ],
    loesung: [
      'Kauf: 24 × 1.150 € = 27.600 €, dazu 3 × 1.200 € = 3.600 € Wartung. Zusammen **31.200 €**.',
      'Drei Jahre sind **36** Monate.',
      'Leasing: 24 × 38 € = 912 € im Monat, × 36 = **32.832 €**.',
      '32.832 € − 31.200 € = 1.632 €. **Leasing ist 1.632 € teurer.** Ohne die Wartung beim Kauf käme ein falscher Abstand von 5.232 € heraus.',
    ],
    probe: () => {
      const k = 24 * 1150 + 3 * 1200;
      const l = 24 * 38 * 36;
      return { k, m: 3 * 12, l, v: `${l > k ? 'Leasing' : 'Kauf'} ist ${Math.abs(l - k).toLocaleString('de-DE')} € teurer.` };
    },
  },
  {
    id: 'r2-6',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5'],
    titel: 'Kredit für einen 3D-Drucker',
    text: 'Eine Werkstatt für Prothesen kauft einen 3D-Drucker auf Kredit. Die Bank bietet ein **Ratendarlehen** über **18.000 €** an: Laufzeit 48 Monate, 5 % Zinsen im Jahr, Tilgung in gleichen Beträgen am Ende jedes Jahres.\nFülle den Zahlungsplan aus. Unter „Restschuld“ steht der Stand am **Anfang** des Jahres.',
    rechenblatt: {
      kopf: ['Jahr', 'Restschuld', 'Zinsen', 'Tilgung', 'Zahlung'],
      zeilen: [
        ['1', f('r1'), f('z1'), f('t1'), f('s1')],
        ['2', f('r2'), f('z2'), f('t2'), f('s2')],
        ['3', f('r3'), f('z3'), f('t3'), f('s3')],
        ['4', f('r4'), f('z4'), f('t4'), f('s4')],
        ['= Summe', '', f('zz'), '18.000 €', f('ss')],
      ],
    },
    felder: [
      ['r1', 'Restschuld Jahr 1', 18000],
      ['z1', 'Zinsen Jahr 1', 900],
      ['t1', 'Tilgung Jahr 1', 4500],
      ['s1', 'Zahlung Jahr 1', 5400],
      ['r2', 'Restschuld Jahr 2', 13500],
      ['z2', 'Zinsen Jahr 2', 675],
      ['t2', 'Tilgung Jahr 2', 4500],
      ['s2', 'Zahlung Jahr 2', 5175],
      ['r3', 'Restschuld Jahr 3', 9000],
      ['z3', 'Zinsen Jahr 3', 450],
      ['t3', 'Tilgung Jahr 3', 4500],
      ['s3', 'Zahlung Jahr 3', 4950],
      ['r4', 'Restschuld Jahr 4', 4500],
      ['z4', 'Zinsen Jahr 4', 225],
      ['t4', 'Tilgung Jahr 4', 4500],
      ['s4', 'Zahlung Jahr 4', 4725],
      ['zz', 'Summe der Zinsen', 2250],
      ['ss', 'Summe der Zahlungen', 20250],
    ].map(([id, label, e]) => imBlatt(euro(id, label, e))),
    loesung: [
      '48 Monate sind 4 Jahre. Tilgung: 18.000 € ÷ 4 = **4.500 €** in jedem Jahr.',
      'Jahr 1: 5 % von 18.000 € = **900 €** Zinsen, Zahlung 900 € + 4.500 € = **5.400 €**.',
      'Jahr 2: Restschuld 13.500 €, Zinsen **675 €**, Zahlung **5.175 €**.',
      'Jahr 3: Restschuld 9.000 €, Zinsen **450 €**, Zahlung **4.950 €**.',
      'Jahr 4: Restschuld 4.500 €, Zinsen **225 €**, Zahlung **4.725 €**.',
      'Summen: Zinsen **2.250 €**, Zahlungen **20.250 €**. Probe: 18.000 € + 2.250 € = 20.250 €.',
    ],
    probe: () => {
      const p = plan(18000, 4, 5);
      const w = { zz: p.zinsen, ss: p.zahlungen };
      p.zeilen.forEach((z, i) => Object.assign(w, { [`r${i + 1}`]: z.rest, [`z${i + 1}`]: z.zins, [`t${i + 1}`]: p.tilgung, [`s${i + 1}`]: z.zahlung }));
      return w;
    },
  },
  {
    id: 'r2-7',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K4', 'K5'],
    titel: 'Kreditkauf oder Leasing einer Spülstraße',
    text: 'Eine Großküche braucht eine Spülstraße für **25.200 €** und rechnet mit **drei Jahren**.\n- **Kredit:** Ratendarlehen über den ganzen Betrag, 4,5 % Zinsen im Jahr, Tilgung in drei gleichen Beträgen jeweils am Jahresende, keine Gebühren\n- **Leasing:** 745 € im Monat, keine Sonderzahlung',
    felder: [
      euro('t', 'Tilgung je Jahr', 8400),
      euro('z1', 'Zinsen im ersten Jahr', 1134),
      euro('z3', 'Zinsen im dritten Jahr', 378),
      euro('z', 'Zinsen in drei Jahren zusammen', 2268),
      euro('g', 'Alle Zahlungen für den Kredit', 27468),
      euro('l', 'Alle Leasingraten', 26820),
      wahl('v', 'Was ist in diesen drei Jahren günstiger, und wem gehört die Spülstraße danach?', ['Leasing ist 648 € günstiger, sie gehört dann der Großküche.', 'Leasing ist 648 € günstiger, sie gehört weiter dem Leasinggeber.', 'Der Kredit ist 648 € günstiger, sie gehört dann der Großküche.', 'Der Kredit ist 648 € günstiger, sie gehört weiter der Bank.'], 'Leasing ist 648 € günstiger, sie gehört weiter dem Leasinggeber.'),
    ],
    loesung: [
      'Tilgung: 25.200 € ÷ 3 = **8.400 €**.',
      'Jahr 1: 4,5 % von 25.200 € = **1.134 €**. Jahr 2: 4,5 % von 16.800 € = 756 €. Jahr 3: 4,5 % von 8.400 € = **378 €**.',
      'Zinsen zusammen: 1.134 + 756 + 378 = **2.268 €**. Das sind hier die Finanzierungskosten.',
      'Alle Zahlungen: 25.200 € + 2.268 € = **27.468 €**.',
      'Leasing: 36 × 745 € = **26.820 €**, also 648 € weniger. Dafür gehört die Spülstraße danach nicht der Küche. Beim Kredit gehört sie ihr.',
    ],
    probe: () => {
      const p = plan(25200, 3, 4.5);
      const l = 36 * 745;
      return { t: p.tilgung, z1: p.zeilen[0].zins, z3: p.zeilen[2].zins, z: p.zinsen, g: p.zahlungen, l, v: l < p.zahlungen ? `Leasing ist ${p.zahlungen - l} € günstiger, sie gehört weiter dem Leasinggeber.` : '' };
    },
  },
  {
    id: 'r2-8',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6'],
    titel: 'Rechenzeit nach Stunden oder eigene Workstation',
    text: 'Eine Trickfilmerin lässt ihre Bilder auf fremden Servern berechnen und zahlt dort **1,80 € je Stunde Rechenzeit**. Sie braucht etwa **25 Stunden im Monat**. Eine eigene Workstation würde **2.520 €** kosten. Andere Kosten lassen wir weg.',
    felder: [
      wahl('m', 'Wie heißt das Modell, nach dem sie jetzt bezahlt?', ['Abo', 'Leasing', 'Kauf auf Kredit', 'Pay-per-Use'], 'Pay-per-Use'),
      zahl('h', 'Bei so vielen Stunden kosten beide Wege gleich viel', 1400, 0, 'h'),
      zahl('n', 'So viele Monate dauert das bei 25 Stunden im Monat', 56, 0, 'Monate'),
      euro('j', 'Kosten für die Rechenzeit in zwei Jahren', 1080),
      wahl('v', 'Sie will den Film in zwei Jahren fertig haben und braucht danach keine Rechenzeit mehr. Was ist günstiger?', ['die Workstation, um 1.440 €', 'die Rechenzeit, um 1.440 €', 'die Rechenzeit, um 1.080 €', 'beides kostet gleich viel'], 'die Rechenzeit, um 1.440 €'),
    ],
    loesung: [
      'Sie zahlt nur, was sie wirklich nutzt. Das ist **Pay-per-Use**.',
      '2.520 € ÷ 1,80 € = **1.400 Stunden**. Darunter ist die Rechenzeit günstiger, darüber die Workstation.',
      '1.400 h ÷ 25 h = **56 Monate**.',
      'Zwei Jahre: 24 × 25 h × 1,80 € = **1.080 €**.',
      '2.520 € − 1.080 € = 1.440 €. Für zwei Jahre ist die **Rechenzeit** günstiger.',
    ],
    probe: () => {
      const h = 2520 / 1.8;
      const j = 24 * 25 * 1.8;
      return { h, n: h / 25, j, v: j < 2520 ? `die Rechenzeit, um ${(2520 - j).toLocaleString('de-DE')} €` : '' };
    },
  },
  {
    id: 'r2-9',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Fünf Betriebe, fünf Wege',
    text: 'Welcher Weg passt zu welchem Fall am besten? Jeder Weg kommt genau einmal vor.',
    felder: [
      ['a', 'Eine Bank will ihre Notebooks alle drei Jahre gegen neue tauschen und jeden Monat denselben Betrag zahlen.', 'Leasing'],
      ['b', 'Ein Museum braucht für eine Ausstellung von zwei Wochen acht große Bildschirme.', 'Miete'],
      ['c', 'Ein Bauhof hat genug Geld und will einen Serverschrank fünfzehn Jahre lang nutzen.', 'Kauf mit eigenem Geld'],
      ['d', 'Ein Übersetzungsdienst nutzt eine Texterkennung mal gar nicht, mal für 3.000 Seiten in der Woche.', 'Pay-per-Use'],
      ['e', 'Eine Bäckerei will, dass ihr der neue Ofen gehört. Das Geld dafür hat sie im Moment nicht.', 'Kauf auf Kredit'],
    ].map(([id, label, e]) => wahl(id, label, ['Kauf mit eigenem Geld', 'Kauf auf Kredit', 'Miete', 'Leasing', 'Pay-per-Use'], e)),
    loesung: [
      'a) Regelmäßig neue Geräte und feste Raten: **Leasing**.',
      'b) Nur zwei Wochen gebraucht: **Miete**.',
      'c) Geld ist da, sehr lange Nutzung: **Kauf mit eigenem Geld**.',
      'd) Stark schwankende Nutzung: **Pay-per-Use**. Ohne Nutzung entstehen keine Kosten.',
      'e) Eigentum gewünscht, aber das Geld fehlt gerade: **Kauf auf Kredit**. Dafür kommen Zinsen dazu.',
    ],
  },
  {
    id: 'r2-10',
    art: 'schreiben',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K7'],
    titel: 'Kameras für ein junges Filmteam',
    text: 'Zwei Absolventinnen gründen eine kleine Filmfirma. Sie brauchen zwei Profikameras für zusammen 19.000 €. Auf dem Konto sind 6.000 €. Kameras in dieser Klasse veralten schnell, die Kunden erwarten aktuelle Technik. Sicherheiten für einen Kredit haben die beiden nicht.\nEntscheide dich für **Kauf, Kredit oder Leasing** und begründe deine Wahl mit **zwei** Angaben aus dem Fall. Nenne auch **einen Nachteil** deiner Wahl.',
    musterText:
      'Ich empfehle Leasing.\n- Die Firma hat nur 6.000 €. Beim Leasing zahlt sie Raten und nicht 19.000 € auf einmal.\n- Die Technik veraltet schnell. Nach der Laufzeit kann sie leicht auf neue Kameras wechseln.\n- Auch passend: Sicherheiten fehlen. Beim Leasing sind meist keine nötig, weil die Kameras dem Leasinggeber gehören. Einen Kredit bekäme die Firma nur schwer.\nNachteil: Die Kameras gehören ihr nicht, und über die ganze Laufzeit zahlt sie meist mehr als beim Kauf.',
    pruefliste: [
      'Ich habe mich klar für **eine** Form entschieden.',
      'Meine erste Begründung nutzt eine Angabe aus dem Fall (Geld, schnelles Veralten oder fehlende Sicherheiten).',
      'Meine zweite Begründung nutzt eine andere Angabe aus dem Fall.',
      'Es steht jeweils dabei, was die gewählte Form daran löst.',
      'Ich habe einen passenden Nachteil genannt.',
    ],
    hinweise: 'Kauf scheidet praktisch aus, weil das Geld fehlt. Ein Kredit ist nur schwer zu begründen, weil die Sicherheiten fehlen.',
  },
  {
    id: 'r2-11',
    art: 'fragen',
    raum: ['AP1'],
    sp: SP,
    k: ['K2', 'K3'],
    titel: 'Was stimmt über Leasing?',
    text: 'Ein Handwerksbetrieb sammelt Aussagen über Leasing. Richtig oder falsch?',
    felder: [
      ['a', '„Über die ganze Laufzeit ist Leasing immer günstiger als der Kauf.“', 'falsch'],
      ['b', '„Unser Konto wird am Anfang weniger belastet als beim Kauf.“', 'richtig'],
      ['c', '„Mit der letzten Rate gehört uns das Gerät automatisch.“', 'falsch'],
      ['d', '„Mit einer Kaufoption dürfen wir das Gerät am Ende zum Restwert kaufen, müssen aber nicht.“', 'richtig'],
      ['e', '„Am Ende können wir das Gerät auch einfach zurückgeben.“', 'richtig'],
      ['f', '„Verlängern geht nicht, wir müssen immer ein neues Gerät nehmen.“', 'falsch'],
    ].map(([id, label, e]) => wahl(id, label, ['richtig', 'falsch'], e)),
    loesung: [
      'a) Falsch. Leasing ist über die Laufzeit meistens teurer. Die Vorteile liegen woanders.',
      'b) Richtig. Es fallen nur die Raten an, die Liquidität bleibt.',
      'c) Falsch. Eigentümer bleibt der Leasinggeber, bis das Gerät wirklich gekauft wird.',
      'd) Richtig. Genau das bedeutet Kaufoption.',
      'e) Richtig. Zurückgeben ist der einfachste Weg.',
      'f) Falsch. Der Vertrag kann verlängert werden, meist mit angepasster Rate.',
    ],
  },
  {
    id: 'r2-12',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K6', 'K7'],
    titel: 'Schnittprogramm für sechs Plätze',
    text: 'Ein Regionalsender braucht für **sechs Arbeitsplätze** ein Schnittprogramm und plant mit **drei Jahren**.\n- **Abo:** 22 € im Monat je Arbeitsplatz\n- **Kauf:** einmalig 610 € je Arbeitsplatz, dazu 6 € im Monat je Arbeitsplatz für Updates',
    felder: [
      euro('a', 'Kosten im Abo für drei Jahre', 4752),
      euro('k', 'Kosten beim Kauf für drei Jahre', 4956),
      wahl('v', 'Was ist für drei Jahre günstiger?', ['das Abo, um 204 €', 'der Kauf, um 204 €', 'das Abo, um 1.092 €', 'der Kauf, um 1.092 €'], 'das Abo, um 204 €'),
      zahl('m', 'Ab dem wievielten Monat ist der Kauf insgesamt günstiger?', 39, 0),
      wahl('n', 'Der Sender kündigt das Abo nach zwei Jahren. Was gilt danach?', ['Er darf das Programm ohne Updates weiter nutzen.', 'Er darf das Programm nicht mehr nutzen.', 'Das Programm gehört ihm dann.'], 'Er darf das Programm nicht mehr nutzen.'),
    ],
    loesung: [
      'Abo: 6 × 22 € × 36 = **4.752 €**.',
      'Kauf: 6 × 610 € = 3.660 €, Updates 6 × 6 € × 36 = 1.296 €, zusammen **4.956 €**.',
      '4.956 € − 4.752 € = 204 €. Für drei Jahre ist das **Abo** günstiger.',
      'Je Platz spart der Kauf im Monat 22 € − 6 € = 16 €. 610 € ÷ 16 € = 38,125. Nach 38 Monaten ist der Kaufpreis noch nicht ganz hereingeholt, im **39. Monat** schon.',
      'Ein Abo gilt nur, solange du zahlst. Danach endet das Nutzungsrecht.',
    ],
    probe: () => {
      const a = 6 * 22 * 36;
      const k = 6 * 610 + 6 * 6 * 36;
      let m = 1;
      while (610 + 6 * m >= 22 * m) m++;
      return { a, k, v: a < k ? `das Abo, um ${k - a} €` : `der Kauf, um ${a - k} €`, m };
    },
  },
  {
    id: 'r2-13',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K8'],
    titel: 'Annuitätendarlehen für die Schreinerei',
    text: 'Eine Schreinerei nimmt für eine neue Maschine ein **Annuitätendarlehen** auf: 24.000 €, 5 % Zinsen im Jahr, Laufzeit 4 Jahre. Die Bank nennt die Annuität: **6.768,28 €** im Jahr, fällig jeweils am Jahresende.\nZum Vergleich bietet die Bank ein **Fälligkeitsdarlehen** über dieselbe Summe zu denselben Zinsen an.',
    felder: [
      euro('z1', 'Annuitätendarlehen: Zinsen im 1. Jahr', 1200),
      euro('t1', 'Annuitätendarlehen: Tilgung im 1. Jahr', 5568.28),
      euro('r1', 'Annuitätendarlehen: Restschuld nach dem 1. Jahr', 18431.72),
      euro('z2', 'Annuitätendarlehen: Zinsen im 2. Jahr', 921.59),
      euro('t2', 'Annuitätendarlehen: Tilgung im 2. Jahr', 5846.69),
      euro('fz', 'Fälligkeitsdarlehen: Zinsen in allen 4 Jahren zusammen', 4800),
      euro('fl', 'Fälligkeitsdarlehen: Zahlung im letzten Jahr', 25200),
      wahl('w', 'Bei welchem der beiden Darlehen zahlt die Schreinerei insgesamt mehr Zinsen?', ['beim Annuitätendarlehen', 'beim Fälligkeitsdarlehen', 'bei beiden gleich viel'], 'beim Fälligkeitsdarlehen'),
    ],
    loesung: [
      'Jahr 1: Zinsen 24.000 € × 5 % = **1.200,00 €**. Tilgung = Annuität − Zinsen = 6.768,28 € − 1.200,00 € = **5.568,28 €**.',
      'Restschuld: 24.000,00 € − 5.568,28 € = **18.431,72 €**.',
      'Jahr 2: Zinsen 18.431,72 € × 5 % = **921,59 €**. Tilgung: 6.768,28 € − 921,59 € = **5.846,69 €**. Die Zahlung bleibt gleich, die Tilgung steigt.',
      'Fälligkeitsdarlehen: jedes Jahr 1.200 € Zinsen, zusammen 4 × 1.200 € = **4.800 €**. Im letzten Jahr kommen die ganzen 24.000 € dazu: **25.200 €**.',
      'Beim Annuitätendarlehen sind es zusammen rund 3.073 €: 4 × 6.768,28 € − 24.000 €. Das **Fälligkeitsdarlehen** ist teurer, weil die ganze Summe vier Jahre lang verzinst wird.',
    ],
    probe: () => {
      const cent = (x) => Math.round(x * 100) / 100;
      const a = 6768.28;
      const z1 = 24000 * 0.05;
      const t1 = cent(a - z1);
      const r1 = cent(24000 - t1);
      const z2 = cent(r1 * 0.05);
      const fz = 4 * 24000 * 0.05;
      return { z1, t1, r1, z2, t2: cent(a - z2), fz, fl: 24000 + 24000 * 0.05, w: 4 * a - 24000 < fz ? 'beim Fälligkeitsdarlehen' : 'beim Annuitätendarlehen' };
    },
  },
  {
    id: 'r2-14',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K9'],
    titel: 'Konto überziehen, bis der Kunde zahlt',
    text: 'Ein Systemhaus muss eine Lieferantenrechnung über 18.000 € bezahlen. Das Geld eines Kunden kommt erst in 40 Tagen. So lange überzieht es sein Konto zu 9 % Zinsen im Jahr. Die Bank rechnet das Jahr mit 360 Tagen.\nFür eine andere Anschaffung liegt ein zweites Angebot vor: ein Kredit über 12.500 € für 5 Monate zu 6 % im Jahr.',
    felder: [
      euro('j', 'Was würden die 18.000 € für ein ganzes Jahr an Zinsen kosten?', 1620),
      euro('a', 'Zinsen für die 40 Tage', 180),
      euro('b', 'Zinsen für den Kredit über 5 Monate', 312.5),
      wahl(
        'w',
        'Der Lieferant gibt 2 % Skonto, wenn sofort gezahlt wird. Lohnt es sich, dafür das Konto 40 Tage zu überziehen?',
        ['Ja, das Skonto ist höher als die Zinsen.', 'Nein, die Zinsen sind höher als das Skonto.', 'Beides ist gleich hoch.'],
        'Ja, das Skonto ist höher als die Zinsen.',
      ),
    ],
    loesung: [
      'Ein ganzes Jahr: 18.000 € × 9 % = **1.620 €**.',
      '40 Tage: 18.000 × 9 × 40 ÷ 36.000 = **180 €**. Das ist ein Neuntel des Jahres.',
      '5 Monate: 12.500 × 6 × 5 ÷ 1.200 = **312,50 €**.',
      'Skonto: 2 % von 18.000 € = 360 €. Das ist doppelt so viel wie die 180 € Zinsen. Sofort zahlen **lohnt sich**.',
      'Genau genommen fehlen mit Skonto nur 17.640 €. Die Zinsen wären dann sogar etwas niedriger als 180 €.',
    ],
    probe: () => ({ j: 18000 * 0.09, a: (18000 * 9 * 40) / 36000, b: (12500 * 6 * 5) / 1200, w: 18000 * 0.02 > (18000 * 9 * 40) / 36000 ? 'Ja, das Skonto ist höher als die Zinsen.' : 'Nein, die Zinsen sind höher als das Skonto.' }),
  },
  {
    id: 'r2-15',
    art: 'rechnen',
    raum: ['AP1'],
    sp: SP,
    k: ['K5', 'K8', 'K9'],
    titel: 'Drei Wege für 30.000 €',
    text: 'Eine Druckerei braucht 30.000 € für 3 Jahre. Die Bank verlangt 6 % Zinsen im Jahr, gezahlt wird jeweils am Jahresende. Zur Wahl stehen ein **Ratendarlehen** und ein **Fälligkeitsdarlehen**.\nDas Geld der Bank kommt erst in 50 Tagen. So lange leiht sich die Druckerei die 30.000 € woanders zu 7,2 % im Jahr (360 Tage).',
    felder: [
      euro('e', 'Ratendarlehen: Zahlung im 1. Jahr (Tilgung und Zinsen)', 11800),
      euro('rz', 'Ratendarlehen: Zinsen in allen 3 Jahren zusammen', 3600),
      euro('fz', 'Fälligkeitsdarlehen: Zinsen in allen 3 Jahren zusammen', 5400),
      euro('d', 'Um so viel ist das Fälligkeitsdarlehen teurer', 1800),
      euro('t', 'Zinsen für die 50 Tage davor', 300),
      wahl('w', 'Die Bank bietet auch ein Annuitätendarlehen an. Was bleibt dabei von Jahr zu Jahr gleich?', ['die Tilgung', 'die Zinsen', 'die Zahlung', 'die Restschuld'], 'die Zahlung'),
    ],
    loesung: [
      'Ratendarlehen: Tilgung 30.000 € ÷ 3 = 10.000 € im Jahr. Zinsen im 1. Jahr: 30.000 € × 6 % = 1.800 €. Zahlung: **11.800 €**.',
      'Zinsen danach: 20.000 € × 6 % = 1.200 € und 10.000 € × 6 % = 600 €. Zusammen 1.800 + 1.200 + 600 = **3.600 €**.',
      'Fälligkeitsdarlehen: Die ganze Summe bleibt drei Jahre stehen. 3 × 1.800 € = **5.400 €**.',
      'Unterschied: 5.400 € − 3.600 € = **1.800 €**.',
      '50 Tage: 30.000 × 7,2 × 50 ÷ 36.000 = **300 €**.',
      'Beim Annuitätendarlehen ist die **Zahlung** jedes Jahr gleich. Der Anteil der Zinsen sinkt, der Anteil der Tilgung steigt.',
    ],
    probe: () => {
      const p = plan(30000, 3, 6);
      return { e: p.zeilen[0].zahlung, rz: p.zinsen, fz: 3 * 30000 * 0.06, d: 3 * 30000 * 0.06 - p.zinsen, t: (30000 * 7.2 * 50) / 36000 };
    },
  },
];
