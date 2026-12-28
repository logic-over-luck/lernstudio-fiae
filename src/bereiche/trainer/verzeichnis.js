// Verzeichnis der Trainer: wer welche Stichpunkte übt.
//
// Jeder Trainer hat Modi; jeder Modus nennt die Stichpunkte, die er übt. Daraus folgt:
// – In einem Lernraum erscheinen nur Trainer (und Modi), die dort Stichpunkte haben.
// – Der Knopf „Üben" an Block und Stichpunkt führt direkt in den passenden Modus.
// Ein neuer Trainer braucht nur einen Eintrag hier und eine Komponente in trainer/index.jsx.
// Rein und ohne Browser-Abhängigkeit (wird in den Tests geprüft).

export const TRAINER = [
  {
    id: 'rechnen',
    name: 'Rechnen wie in der Prüfung',
    kurz: 'Rechnen',
    icon: 'calculator',
    text: 'Kosten, Leasing, Angebote, Nutzwertanalyse, Datenmengen, Strom',
    modi: [
      // Feste Aufgaben zum Bereich „Rechnen“ (trainer/feste/rechnen/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'kosten', name: 'Kosten', sp: ['AP1-12-1-1'] },
      { id: 'leasing', name: 'Leasing & Finanzierung', sp: ['AP1-12-1-2'] },
      { id: 'belege', name: 'Angebot & Rechnung', sp: ['AP1-12-2-1'] },
      { id: 'nutzwertanalyse', name: 'Nutzwertanalyse', sp: ['AP1-12-2-2'] },
      { id: 'einheiten', name: 'Einheiten & Zahlen', sp: ['AP1-12-3-1'] },
      { id: 'datenmengen', name: 'Datenmengen & Dauer', sp: ['AP1-12-3-2'] },
      { id: 'elektrik', name: 'Strom', sp: ['AP1-12-3-3'] },
    ],
  },
  {
    id: 'sicherheit',
    name: 'Sicherheit wie in der Prüfung',
    kurz: 'Sicherheit',
    icon: 'lock',
    text: 'Schutzziele, Anmeldung, Verschlüsselung, Datensicherung, Phishing, VPN, Datenschutz',
    modi: [
      // Feste Aufgaben zum Bereich „Sicherheit und Datenschutz“ (trainer/feste/sicherheit/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'schutzbedarf', name: 'Schutzziele & Schutzbedarf', sp: ['AP1-13-1-1'] },
      { id: 'anmeldung', name: 'Anmeldung & Rechte', sp: ['AP1-13-1-2'] },
      { id: 'haerten', name: 'Härten & Schützen', sp: ['AP1-13-2-1'] },
      { id: 'krypto', name: 'Verschlüsselung & Signatur', sp: ['AP1-13-2-2'] },
      { id: 'sicherung', name: 'Datensicherung', sp: ['AP1-13-2-3'] },
      { id: 'angriffe', name: 'Schadsoftware & Phishing', sp: ['AP1-13-3-1'] },
      { id: 'unterwegs', name: 'Unterwegs & VPN', sp: ['AP1-13-3-2'] },
      { id: 'datenschutz', name: 'Datenschutz', sp: ['AP1-13-3-3'] },
    ],
  },
  {
    id: 'netzwerk',
    name: 'Netzwerk wie in der Prüfung',
    kurz: 'Netzwerk',
    icon: 'router',
    text: 'OSI-Modell, Geräte, Kabel, IPv4, IPv6, DHCP und ARP, Fehlersuche',
    modi: [
      // Feste Aufgaben zum Bereich „Netzwerk“ (trainer/feste/netzwerk/); auch die Wiederholung über Aufgaben zieht daraus.
      // Zufallsaufgaben zu Adressen stehen im Trainer „Subnetze“.
      { id: 'osi', name: 'OSI & Protokolle', sp: ['AP1-14-1-1'] },
      { id: 'netzgeraete', name: 'Geräte & WLAN', sp: ['AP1-14-1-2'] },
      { id: 'kabel', name: 'Kabel & Internetzugang', sp: ['AP1-14-1-3'] },
      { id: 'ipv4', name: 'IPv4', sp: ['AP1-14-2-1'] },
      { id: 'ipv6adressen', name: 'IPv6', sp: ['AP1-14-2-2'] },
      { id: 'dhcparp', name: 'DHCP, ARP & MAC', sp: ['AP1-14-2-3'] },
      { id: 'netzfehler', name: 'Fehlersuche', sp: ['AP1-14-3-1'] },
    ],
  },
  {
    id: 'projekt',
    name: 'Projekt wie in der Prüfung',
    kurz: 'Projekt',
    icon: 'list-checks',
    text: 'SMART-Ziele, Vorgehensmodelle, Netzplan, Gantt-Diagramm, Team, Qualität',
    modi: [
      // Feste Aufgaben zum Bereich „Projekt und Qualität“ (trainer/feste/projekt/); auch die Wiederholung über Aufgaben zieht daraus.
      // Zufallsaufgaben zu Netzplan und Gantt stehen im Trainer „Netzplan“.
      { id: 'projektstart', name: 'Projekt, SMART & Risiko', sp: ['AP1-15-1-1'] },
      { id: 'vorgehen', name: 'Wasserfall & Scrum', sp: ['AP1-15-1-2'] },
      { id: 'netzplanrechnen', name: 'Netzplan', sp: ['AP1-15-2-1'] },
      { id: 'zeitplan', name: 'Gantt, PSP & Termine', sp: ['AP1-15-2-2'] },
      { id: 'team', name: 'Team & Auswertung', sp: ['AP1-15-3-1'] },
      { id: 'qualitaet', name: 'Qualität & Testprotokoll', sp: ['AP1-15-3-2'] },
    ],
  },
  {
    id: 'software',
    name: 'Software wie in der Prüfung',
    kurz: 'Software',
    icon: 'monitor',
    text: 'KI, Software und Cloud, Betriebssystem, Server und Domäne, Kommandozeile',
    modi: [
      // Feste Aufgaben zum Bereich „Software und Betriebssystem“ (trainer/feste/software/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'ki', name: 'KI & digitale Abläufe', sp: ['AP1-16-1-1'] },
      { id: 'softwarewahl', name: 'Software & Cloud', sp: ['AP1-16-1-2'] },
      { id: 'betriebssystem', name: 'Betriebssystem einrichten', sp: ['AP1-16-2-1'] },
      { id: 'serverdienste', name: 'Server, Domäne, Remote-Desktop', sp: ['AP1-16-2-2'] },
      { id: 'konsole', name: 'Kommandozeile', sp: ['AP1-16-2-3'] },
    ],
  },
  {
    id: 'hardware',
    name: 'Hardware wie in der Prüfung',
    kurz: 'Hardware',
    icon: 'hard-drive',
    text: 'PC-Bauteile, SSD, Anschlüsse, Geräteauswahl, Ergonomie, Umwelt',
    modi: [
      // Feste Aufgaben zum Bereich „Hardware und Arbeitsplatz“ (trainer/feste/hardware/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'pcteile', name: 'PC-Bauteile', sp: ['AP1-17-1-1'] },
      { id: 'datentraeger', name: 'SSD & HDD', sp: ['AP1-17-1-2'] },
      { id: 'anschluesse', name: 'Anschlüsse & Monitore', sp: ['AP1-17-2-1'] },
      { id: 'geraetewahl', name: 'Geräte auswählen', sp: ['AP1-17-2-2'] },
      { id: 'ergonomie', name: 'Ergonomie & Barrierefreiheit', sp: ['AP1-17-3-1'] },
      { id: 'umwelt', name: 'Energie & Umwelt', sp: ['AP1-17-3-2'] },
    ],
  },
  {
    id: 'kunde',
    name: 'Kunde & Betrieb wie in der Prüfung',
    kurz: 'Kunde & Betrieb',
    icon: 'factory',
    text: 'Lastenheft, Angebot, Service, Umstellung, Organisation, Verträge, Lizenzen',
    modi: [
      // Feste Aufgaben zum Bereich „Kunde und Betrieb“ (trainer/feste/kunde/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'bedarf', name: 'Bedarf, Lasten- & Pflichtenheft', sp: ['AP1-18-1-1'] },
      { id: 'kundengespraech', name: 'Angebot & Gespräch', sp: ['AP1-18-1-2'] },
      { id: 'service', name: 'Service & Übergabe', sp: ['AP1-18-1-3'] },
      { id: 'umstellung', name: 'Veränderungen einführen', sp: ['AP1-18-2-1'] },
      { id: 'betrieb', name: 'Markt & Organisation', sp: ['AP1-18-2-2'] },
      { id: 'lizenzen', name: 'Lizenzen & Open Source', sp: ['AP1-18-3-1'] },
      { id: 'vertraege', name: 'Verträge & SLA', sp: ['AP1-18-3-2'] },
      { id: 'verzug', name: 'Mängel & Verzug', sp: ['AP1-18-3-3'] },
    ],
  },
  {
    id: 'pruefungstechnik',
    name: 'Prüfungstechnik und Englisch',
    kurz: 'Prüfungstechnik',
    icon: 'graduation-cap',
    text: 'Aufgaben genau lesen, Argumente zum Fall finden, englische Texte auswerten',
    modi: [
      // Feste Aufgaben zum Bereich „Prüfungstechnik und Englisch“ (trainer/feste/pruefungstechnik/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'operatoren', name: 'Aufgabe lesen', sp: ['AP1-19-1-1'] },
      { id: 'argumente', name: 'Argumente finden', sp: ['AP1-19-1-2'] },
      { id: 'englisch', name: 'Englische Texte', sp: ['AP1-19-1-3'] },
    ],
  },
  {
    id: 'zusatz',
    name: 'Könnte auch drankommen',
    kurz: 'Neue Fragen',
    icon: 'lightbulb',
    text: 'Noch nie gefragt, aber gut möglich: erst üben, wenn die anderen Themen sitzen',
    modi: [
      // Feste Aufgaben zum Bereich „Könnte auch drankommen“ (trainer/feste/zusatz/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'tabellenpreise', name: 'Array, Tabellen, Preis', sp: ['AP1-20-1-1'] },
      { id: 'cloudlizenzen', name: 'Cloud, Lizenz, E-Rechnung', sp: ['AP1-20-1-2'] },
      { id: 'geraeteschutz', name: 'Geräte und Daten schützen', sp: ['AP1-20-1-3'] },
    ],
  },
  {
    id: 'zahlen',
    name: 'Zahlen & IT-Rechnen',
    kurz: 'Zahlen',
    icon: 'binary',
    text: 'Zahlensysteme, Präfixe, Speicherbedarf, Übertragung, Strom, chmod, Parität',
    modi: [
      // Ein Modus je Thema (gleiche IDs wie in zahlen/themen.js); eigener Rahmen in zahlen/Zahlen.jsx.
      { id: 'zahlensysteme', name: 'Zahlensysteme', sp: ['AP1-12-3-1'] },
      { id: 'praefixe', name: 'Bit, Byte und Präfixe', sp: ['AP1-12-3-1'] },
      { id: 'speicher', name: 'Speicherbedarf', sp: ['AP1-12-3-2'] },
      { id: 'uebertragung', name: 'Übertragungsdauer', sp: ['AP1-12-3-2'] },
      { id: 'strom', name: 'Leistung und Stromkosten', sp: ['AP1-12-3-3'] },
      { id: 'rechte', name: 'Dateirechte (chmod)', sp: ['AP1-16-2-3'] },
      { id: 'paritaet', name: 'Paritätsbit', sp: ['PB1-9-1-2'] },
    ],
  },
  {
    id: 'subnetz',
    name: 'Subnetze',
    kurz: 'Subnetze',
    icon: 'network',
    text: 'Netzadresse, Broadcast, Hostbereich, Maske, IPv6',
    modi: [
      // Drei Räume (Feld bereich): verstehen (Lernweg), ueben (Aufgaben, nach Themen-Blöcken des Lernwegs: thema),
      // visualisieren (Visualizer). Eigener Rahmen in subnetz/Subnetz.jsx.
      { id: 'verstehen', name: 'Lernweg', bereich: 'verstehen', sp: ['AP1-14-2-1', 'AP1-14-2-2', 'AP1-14-2-3'] },
      { id: 'maske', name: 'Präfix und Subnetzmaske', bereich: 'ueben', thema: 'adresse', sp: ['AP1-14-2-1'] },
      { id: 'hosts', name: 'Adressen, Hosts, Blockgröße', bereich: 'ueben', thema: 'subnetting', sp: ['AP1-14-2-1'] },
      { id: 'analyse', name: 'Netz bestimmen', bereich: 'ueben', thema: 'subnetting', sp: ['AP1-14-2-1'] },
      { id: 'gleich', name: 'Gleiches Netz?', bereich: 'ueben', thema: 'subnetting', sp: ['AP1-14-2-1'] },
      {
        id: 'aufteilen',
        name: 'Netz aufteilen',
        bereich: 'ueben',
        thema: 'subnetting',
        sp: [],
        zusatzIn: ['AP1'],
        hinweis: 'Für AP1 laut Rahmen nicht belegt – zum Vertiefen.',
      },
      { id: 'privat', name: 'Private Adressen', bereich: 'ueben', thema: 'konfiguration', sp: ['AP1-14-2-1'] },
      { id: 'konfig', name: 'Konfiguration prüfen', bereich: 'ueben', thema: 'konfiguration', sp: ['AP1-14-2-1'] },
      { id: 'dhcp', name: 'DHCP und 169.254.x.x', bereich: 'ueben', thema: 'konfiguration', sp: ['AP1-14-2-3', 'AP1-14-2-1'] },
      { id: 'mac', name: 'MAC-Adresse und ARP', bereich: 'ueben', thema: 'lokal', sp: ['AP1-14-2-3'] },
      { id: 'ipv6', name: 'IPv6 kürzen & ausschreiben', bereich: 'ueben', thema: 'ipv6', sp: ['AP1-14-2-2'] },
      { id: 'visual', name: 'Visualizer', bereich: 'visualisieren', sp: ['AP1-14-2-1'] },
    ],
  },
  {
    id: 'kaufmaennisch',
    name: 'Kaufmännisches Rechnen',
    kurz: 'Kaufmännisch',
    icon: 'receipt-euro',
    text: 'Rechnung, Kostenvergleich, Nutzwertanalyse, Kennzahlen',
    modi: [
      { id: 'rechnung', name: 'Rechnung: Rabatt, USt, Skonto', sp: ['AP1-12-2-1'] },
      { id: 'nutzungsdauer', name: 'Kosten über die Nutzungsdauer', sp: ['AP1-12-1-1'] },
      { id: 'kalkulation', name: 'Budget, Vor- und Nachkalkulation', sp: ['AP1-12-1-1'] },
      { id: 'kostenvergleich', name: 'Kostenvergleich', sp: ['AP1-12-1-2'] },
      { id: 'eigenleistung', name: 'Eigenleistung oder Fremdvergabe', sp: ['AP1-12-1-1'] },
      { id: 'tilgung', name: 'Tilgungsplan', sp: ['AP1-12-1-2'] },
      { id: 'angebot', name: 'Angebotsvergleich', sp: ['AP1-12-2-1'] },
      { id: 'nutzwert', name: 'Nutzwertanalyse', sp: ['AP1-12-2-2'] },
      { id: 'sollist', name: 'Soll-Ist-Vergleich', sp: ['PB1-9-1-1', 'AP1-12-1-1'] },
      { id: 'sv', name: 'Sozialversicherung', sp: ['WISO-1-6-3'] },
      { id: 'gewinn', name: 'Gewinnverteilung GmbH', sp: ['WISO-2-2-3'] },
      { id: 'kennzahlen', name: 'Produktivität, Wirtschaftlichkeit, Rentabilität', sp: ['WISO-2-4-1'] },
    ],
  },
  {
    id: 'netzplan',
    name: 'Netzplan & Projektplanung',
    kurz: 'Netzplan',
    icon: 'workflow',
    text: 'Vorwärts- und Rückwärtsrechnung, Puffer, kritischer Weg, Gantt',
    modi: [
      { id: 'berechnen', name: 'Netzplan berechnen', sp: ['AP1-15-2-1'] },
      { id: 'aufbauen', name: 'Aus Vorgangsliste aufbauen', sp: ['AP1-15-2-1'] },
      { id: 'gantt', name: 'Gantt-Diagramm', sp: ['AP1-15-2-2'] },
      { id: 'psp', name: 'Projektstrukturplan', sp: ['AP1-15-2-2'] },
    ],
  },
  {
    id: 'code',
    name: 'Code & Pseudocode',
    kurz: 'Code',
    icon: 'code-xml',
    text: 'Grundlagen, Visualizer, Schreibtischtest, Puzzle, Fehlersuche',
    modi: [
      // Feste Aufgaben im Stil der AP1 (trainer/feste/); auch die Wiederholung über Aufgaben zieht daraus.
      { id: 'pruefungsnah', name: 'Wie in der Prüfung', sp: ['AP1-11-1-1'] },
      { id: 'erklaeren', name: 'Erklären & Schreiben', sp: ['AP1-11-1-2'] },
      { id: 'sprachen', name: 'Sprachen & OOP', sp: ['AP1-11-1-3'] },
      { id: 'grundlagen', name: 'Grundlagen', sp: ['AP1-11-1-1', 'AP1-11-1-2', 'PB2-1-1-1'] },
      { id: 'visualizer', name: 'Visualizer', sp: ['AP1-11-1-1', 'PB2-1-1-1', 'PB2-1-1-2'] },
      { id: 'schreibtisch', name: 'Schreibtischtest', sp: ['AP1-11-1-1', 'PB2-3-1-1'] },
      { id: 'puzzle', name: 'Code-Puzzle', sp: ['AP1-11-1-2', 'PB2-1-1-1', 'PB2-1-1-2', 'PB1-5-1-5', 'PB1-3-2-2'] },
      { id: 'fehler', name: 'Fehlersuche', sp: ['AP1-11-1-2', 'PB2-3-1-1'] },
      { id: 'sortieren', name: 'Suchen & Sortieren', sp: ['PB2-2-1-1'] },
    ],
  },
  {
    id: 'sql',
    name: 'SQL-Labor',
    kurz: 'SQL-Labor',
    icon: 'database',
    text: 'Echte Abfragen gegen eine Übungsdatenbank',
    modi: [
      { id: 'abfragen', name: 'Abfragen', sp: ['PB2-5-1-1', 'PB2-5-1-2', 'PB2-5-1-3', 'PB2-5-1-4'] },
      { id: 'aendern', name: 'Daten ändern', sp: ['PB2-6-1-2'] },
      { id: 'struktur', name: 'Tabellen & Index', sp: ['PB2-6-1-1'] },
      { id: 'rechte', name: 'Benutzer & Rechte', sp: ['PB2-6-1-3'] },
      { id: 'frei', name: 'Freies Labor', sp: ['PB2-5-1-1'] },
    ],
  },
  {
    id: 'modellieren',
    name: 'Modellieren',
    kurz: 'Modellieren',
    icon: 'shapes',
    text: 'UML, ER-Modell, Normalisierung, Prozesse, Masken',
    modi: [
      { id: 'anwendungsfall', name: 'Anwendungsfalldiagramm', sp: ['AP1-11-2-1', 'PB1-4-1-1'] },
      { id: 'klasse', name: 'Klassendiagramm', sp: ['AP1-11-2-2', 'PB1-4-1-2'] },
      { id: 'aktivitaet', name: 'Aktivitätsdiagramm', sp: ['AP1-11-2-3', 'PB1-4-1-5'] },
      { id: 'sequenz', name: 'Sequenzdiagramm', sp: ['PB1-4-1-3'] },
      { id: 'zustand', name: 'Zustandsdiagramm', sp: ['PB1-4-1-4'] },
      { id: 'er', name: 'ER-Modell', sp: ['AP1-11-3-1', 'PB1-6-1-1'] },
      { id: 'datenbank', name: 'Schlüssel & Datentypen', sp: ['AP1-11-3-2'] },
      { id: 'relational', name: 'Relationales Modell', sp: ['PB1-6-1-2', 'PB2-6-1-7'] },
      { id: 'normalisierung', name: 'Normalisierung', sp: ['PB1-6-1-3'] },
      { id: 'prozess', name: 'EPK & BPMN', sp: ['AP1-11-2-3'] },
      { id: 'masken', name: 'Masken & Mockups', sp: ['AP1-11-3-3', 'PB1-8-1-3'] },
      { id: 'dokumente', name: 'Lasten- & Pflichtenheft', sp: ['PB1-1-2-3'] },
    ],
  },
];

// Raum eines Stichpunkts. Ohne Inhalt (Tests) aus dem ID-Präfix; die App setzt beim Start die Auflösung über den
// Inhalt (src/daten/inhalt.js).
let raumVon = (id) => (id.startsWith('WISO') ? 'WISO' : id.slice(0, 3));
export function setzeAufloesung({ raum }) {
  if (raum) raumVon = raum;
}

export function trainerById(id) {
  return TRAINER.find((t) => t.id === id) ?? null;
}

// Modi eines Trainers, die im Lernraum gebraucht werden
export function modiIn(trainer, raum) {
  return trainer.modi.filter((m) => m.sp.some((id) => raumVon(id) === raum) || m.zusatzIn?.includes(raum));
}

export function trainerIn(raum) {
  return TRAINER.filter((t) => t.modi.some((m) => m.sp.some((id) => raumVon(id) === raum)));
}

// Für einen Stichpunkt: [{ trainer, modus }] – wo er geübt werden kann
export function uebungenFuer(spId) {
  const ergebnis = [];
  for (const t of TRAINER) for (const m of t.modi) if (m.sp.includes(spId)) ergebnis.push({ trainer: t, modus: m });
  return ergebnis;
}

export function uebungenFuerBlock(spIds) {
  const gesehen = new Map();
  for (const id of spIds) for (const u of uebungenFuer(id)) if (!gesehen.has(u.trainer.id + u.modus.id)) gesehen.set(u.trainer.id + u.modus.id, u);
  return [...gesehen.values()];
}
