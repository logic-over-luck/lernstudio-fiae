// Formeln und Regeln je Übungsart des Trainers „Rechnen wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-12).

export const SPICKZETTEL = {
  kosten:
    '- Kosten im Monat = Jahreskosten ÷ 12, Kosten im Jahr = Monatskosten × 12\n- **Ab wann lohnt es sich?** Anschaffung ÷ Ersparnis je Monat, dann aufrunden\n- Intern gegen extern: beide Wege für dieselbe Zeit rechnen, dann vergleichen\n- Vor dem Rechnen klären: je Person, je Paket oder für alle? Je Monat oder je Jahr? Netto oder brutto?',
  leasing:
    '- **Leasing gesamt** = Rate × Zahl der Monate + Sonderzahlung + Kaufoption (falls übernommen)\n- **Darlehen gesamt** = Rate × Zahl der Raten, Kosten der Finanzierung = gesamt − Kaufpreis\n- Eigentümer beim Leasing: Leasinggeber. Besitzer: Leasingnehmer\n- **Ratendarlehen:** Tilgung gleich. **Annuitätendarlehen:** Zahlung gleich, Tilgung = Annuität − Zinsen. **Fälligkeitsdarlehen:** nur Zinsen, Tilgung am Ende\n- **Zinsen für Tage:** Betrag × Zinssatz × Tage ÷ 36.000. Für Monate: × Monate ÷ 1.200',
  belege:
    '- Listenpreis − Rabatt = Zieleinkaufspreis\n- − Skonto = Bareinkaufspreis\n- + Lieferkosten = **Bezugspreis**\n- **Verkaufspreis:** Bezugspreis + Handlungskosten = Selbstkosten, + Gewinn = Barverkaufspreis, Kundenskonto 2 %: ÷ 0,98\n- Umsatzsteuer: netto × 0,19 oder × 0,07\n- Zahlbetrag mit Skonto: brutto × (100 % − Skonto)\n- **Pflichtangaben:** Name und Anschrift von beiden, Steuernummer, Datum, Rechnungsnummer, Ware und Menge, Zeitpunkt der Lieferung, netto, Steuersatz, Steuerbetrag',
  nutzwertanalyse:
    '- Gewichtete Punkte = Punkte × Gewichtung\n- Alle Gewichtungen zusammen ergeben 100 %\n- Preis, Gewicht, Lieferzeit: **wenig** ist gut\n- Rückwärts: gewichtete Punkte ÷ Gewichtung = Punkte\n- K.-o.-Kriterium nicht erfüllt: raus, egal wie viele Punkte',
  einheiten:
    '- 8 Bit = 1 Byte\n- Ohne i (kB, MB, GB, TB): Schritte von 1.000\n- Mit i (KiB, MiB, GiB, TiB): Schritte von 1.024\n- n Bit ergeben 2ⁿ Werte, der größte ist 2ⁿ − 1\n- Stellen einer Binärzahl: 128, 64, 32, 16, 8, 4, 2, 1\n- **CSV:** Zeilen mit Trennzeichen. **XML:** Werte zwischen Tags. **JSON:** Name und Wert in geschweiften Klammern',
  datenmengen:
    '- **Bild:** Breite × Höhe × Farbtiefe in Bit, ÷ 8 = Byte\n- **Scan:** cm ÷ 2,54 × dpi = Pixel\n- **Video:** Bild in Bit × Bilder je Sekunde = Bit/s\n- **Ton:** Abtastrate in Hz × Bit je Messwert × Kanäle × Sekunden = Bit\n- **Zeit:** Datenmenge in Bit ÷ Rate in Bit/s, aufrunden\n- **Auf** 30 %: × 0,3. **Um** 30 %: × 0,7\n- Mehrbedarf in % = neuer Teil ÷ alter Wert × 100',
  elektrik:
    '- P = U × I, also I = P ÷ U und U = P ÷ I\n- Steckdose: 230 V. Eine Leiste mit 16 A trägt 3.680 W\n- Energie in kWh = Watt × Stunden ÷ 1.000\n- Aufgenommene Leistung = abgegebene Leistung ÷ Wirkungsgrad\n- Netzteil: Summe der Bauteile + Puffer, dann das kleinste, das reicht',
};
