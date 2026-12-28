// Kurze Merkregeln je Übungsart des Trainers „Software wie in der Prüfung“. Ausführlich steht alles im Lernplan (AP1-16).

export const SPICKZETTEL = {
  ki: '- **Beschreiben** heißt: Was bekommt die KI, und was liefert sie? Dazu die **Wirkung**, nicht nur ein Stichwort\n- **Automatisch erfassen:** erkennen → zuordnen → handeln\n- **Argumente für KI:** weniger Zeit, weniger Fehler, weniger Kosten, lernt Muster, wächst mit\n- **Chatbot:** wirtschaftlich = Geld, Arbeit, Aufträge; sozial = wie es den Menschen damit geht\n- KI kann etwas **erfinden** (Halluzination). Ein Mensch prüft und entscheidet',
  softwarewahl:
    '- **Systemsoftware** lässt den Rechner laufen, **Anwendungssoftware** erledigt eine Aufgabe des Benutzers\n- **ERP** ganzer Betrieb, **CRM** Kunden, **SCM** Lieferkette\n- **Kriterien:** Anpassbarkeit, Wartbarkeit, Schnittstellen\n- **On-premises** = eigene Server im Betrieb. **SaaS** = Anwendung aus der Cloud, **DaaS** = ganzer Arbeitsplatz aus der Cloud\n- Bei einer Auswahl immer den Grund **aus dem Fall** dazuschreiben',
  betriebssystem:
    '- **Schichten** von oben: Anwendung, Betriebssystem, UEFI/BIOS, Hardware\n- **Erst partitionieren** (Bereiche), **dann formatieren** (Dateisystem). Daten vorher sichern\n- **Laufwerk größer als 2 TiB:** GPT statt MBR\n- **FAT32:** läuft fast überall, aber höchstens 4 GiB je Datei und keine Rechte\n- **Freigabe und NTFS:** Über das Netz zählt die strengere Berechtigung\n- **Gruppenrichtlinien:** zentral vorgegebene Einstellungen, Anwender können sie nicht ändern',
  serverdienste:
    '- Der **Client** fragt an, der **Server** antwortet. Das sind Rollen, keine Gerätearten\n- **DHCP** vergibt Adressen, **DNS** findet zu einem Namen die Adresse\n- **Domäne:** Konten, Rechte und Regeln an einer Stelle, geprüft vom **Domänencontroller**\n- **Remote-Desktop:** nie direkt aus dem Internet erreichbar machen, zuerst **VPN**',
  konsole:
    '- **Windows · Linux:** `dir` · `ls`, `copy` · `cp`, `move` · `mv`, `del` · `rm`, `cd` und `mkdir` gleich\n- Erst die **Quelle**, dann das **Ziel**\n- `..` eine Ebene höher, `~` eigener Ordner, `*` beliebig viele Zeichen\n- **chmod:** r = 4, w = 2, x = 1, Reihenfolge Besitzer, Gruppe, andere\n- **Skript:** Variable merken, Zeile für Zeile lesen, mit dem Kommentar vergleichen',
};
