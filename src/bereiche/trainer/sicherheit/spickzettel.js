// Kurze Merkregeln je Übungsart des Trainers „Sicherheit wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-13).

export const SPICKZETTEL = {
  schutzbedarf:
    '- **Vertraulichkeit:** nur Berechtigte sehen die Daten\n- **Integrität:** die Daten sind richtig und unverändert\n- **Verfügbarkeit:** man kommt an die Daten, wenn man sie braucht\n- **Schutzbedarf** nach dem möglichen Schaden: normal = begrenzt, hoch = beträchtlich, sehr hoch = existenzbedrohend\n- Begründen heißt: Was passiert, wenn das Schutzziel verletzt ist?',
  anmeldung:
    '- **Faktoren:** Wissen (Passwort, PIN), Besitz (Token, Smartphone), Biometrie (Fingerabdruck)\n- Zwei Faktoren zählen nur, wenn sie aus **zwei verschiedenen** Gruppen kommen\n- **Zutritt:** Raum. **Zugang:** Rechner oder Konto. **Zugriff:** Daten\n- Jeder bekommt nur die Rechte, die er für seine Aufgabe braucht',
  haerten:
    '- **Härten:** Angriffsmöglichkeiten verringern, also weg mit allem, was nicht gebraucht wird\n- **Update:** schließt bekannte Lücken, vor der Inbetriebnahme und danach automatisch\n- **Personal Firewall:** ein Programm vom Internet trennen = ausgehend, dieses Programm, blockieren\n- **Technisch:** Hardware, Software, Bauliches. **Organisatorisch:** Regeln. **Personell:** Schulung',
  krypto:
    '- **Verschlüsseln:** Schlüsselpaar des **Empfängers**, öffentlich zu, privat auf\n- **Signieren:** Schlüsselpaar des **Absenders**, privat erstellen, öffentlich prüfen\n- **Hybrid:** Daten symmetrisch, nur der Sitzungsschlüssel asymmetrisch\n- **Hashwert:** neu berechnen und vergleichen, zeigt Veränderungen\n- **Zertifikat:** sagt, wem ein öffentlicher Schlüssel gehört',
  sicherung:
    '- **Voll:** alles\n- **Differenziell:** alles, was sich seit der letzten **Vollsicherung** geändert hat\n- **Inkrementell:** alles, was sich seit der letzten **Sicherung** (egal welcher) geändert hat\n- **Wiederherstellen:** differenziell braucht Vollsicherung + letzte, inkrementell braucht Vollsicherung + alle seitdem\n- **3-2-1:** drei Kopien, zwei verschiedene Medien, eine außer Haus\n- **Image:** ganzer Datenträger mit Betriebssystem und Programmen. **Dateien:** nur ausgewählte Daten',
  angriffe:
    '- **Virus:** hängt an einer Datei. **Wurm:** verbreitet sich allein übers Netz. **Trojaner:** tarnt sich als nützliches Programm\n- **Ransomware:** sperrt und fordert Lösegeld. **Spyware:** späht aus. **Scareware:** macht Angst, damit du etwas kaufst oder lädst\n- **Phishing:** Absender, Link, Anrede, Zeitdruck und verlangte Daten prüfen\n- Genau lesen: Soll der **Betrieb** etwas tun oder der **Mitarbeiter**?',
  unterwegs:
    '- **VPN:** verschlüsselter Tunnel durch das Internet ins Firmennetz\n- Zu jeder Maßnahme gehören **Grund** und **Folge**\n- Unterwegs: Blickschutzfilter, Gerät sperren und nicht liegen lassen, fremdes WLAN nur mit VPN\n- Zu Hause: abschließbarer Raum, sichere Anmeldung, verschlüsselte Übertragung, Datenträger verschlüsselt transportieren',
  datenschutz:
    '- **Datenschutz** schützt Menschen, **Datensicherheit** schützt alle Daten und Systeme\n- **Gesetze:** DSGVO (EU), BDSG (Deutschland)\n- **Einwilligung:** freiwillig, informiert, für einen bestimmten Zweck, jederzeit widerrufbar\n- **Grundsätze:** nur nötige Daten, nur für den Zweck, nach der Frist löschen\n- **Anonym:** Person nicht mehr zu ermitteln. **Pseudonym:** mit Liste wieder zu ermitteln',
};
