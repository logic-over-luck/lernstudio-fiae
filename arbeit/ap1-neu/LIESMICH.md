# Arbeitsdateien zum Neubau der AP1 (kein App-Inhalt, der Build lädt sie nicht)

**Plan**

- `auswertung.json`: alle 306 Teilaufgaben der elf AP1-Prüfungen, je Aufgabe Typ, was verlangt ist, nötiges Wissen, Tiefe, Katalogpunkt, Auffälligkeiten, neues Thema
- `teilaufgaben.json`: ID, Punkte und Operator je Teilaufgabe
- `themen.py`: neue Gliederung (59 Themen) mit den alten Themen, die darin aufgehen
- `soll.txt`: Soll-Liste: `Aussage | Fundstellen | Karten`. `25HA4b` = Herbst 2025, Aufgabe 4 b; `k04.08` = Katalog Kapitel 04, Fragenkomplex 08; `V` = Vermutung
- `kritik_soll.md`: Prüfbericht zur ersten Fassung der Soll-Liste (Zeilennummern beziehen sich auf diese erste Fassung)

**Etappe 1 „Code und Daten“ (C1 bis C9 = AP1-11-1-1 bis AP1-11-3-3)**

- `themen/`: Quelltext der neun Themen. `verbleib/`: je alte Aussage, wohin sie ging, und bei Gestrichenem der Grund
- `bau.py`: hat daraus einmalig `inhalt/AP1.json`, die Lernprompts und `inhalt/nachschlagewerk.json` erzeugt, immer auf Grundlage von `main`.
  **Nicht noch einmal laufen lassen**, sobald in `inhalt/` von Hand geändert wurde: Die Änderungen wären weg. `python3 bau.py pruef C1` prüft nur
- `BAUANLEITUNG.md`, `PRUEFANLEITUNG.md`: Aufträge an die Bau- und Prüf-Agenten, Vorlage für die nächsten Bereiche
- `uebungen_export.mjs`, `bilder.sh`: schreiben die Übungen als Text und als Bilder für die Prüfer

Die Aufträge und Skripte nennen Pfade der damaligen Arbeitsumgebung (`/home/claude/arbeit`). Nicht im Repo: der Wortlaut der Prüfungen
und Musterlösungen, weil das Repo öffentlich ist.
