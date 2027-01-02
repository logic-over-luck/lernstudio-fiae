# Arbeitsdateien zum Neubau der AP1 (kein App-Inhalt, der Build lädt sie nicht)

## Stand

| Bereich | Themen | In der App | Stand |
|---|---|---|---|
| Code und Daten | C1 bis C9 | `AP1-11` | fertig, geprüft |
| Rechnen | R1 bis R7 | `AP1-12` | fertig, geprüft (27.12.2026) |
| Sicherheit und Datenschutz | D1 bis D8 | `AP1-13` | fertig, geprüft (28.12.2026) |
| Netzwerk | N1 bis N7 | `AP1-14` | fertig, geprüft (28.12.2026) |
| Projekt und Qualität | P1 bis P6 | `AP1-15` | fertig, geprüft (28.12.2026) |
| Software und Betriebssystem | S1 bis S5 | `AP1-16` | fertig, geprüft (28.12.2026) |
| Hardware und Arbeitsplatz | H1 bis H6 | `AP1-17` | fertig, geprüft (28.12.2026) |
| Kunde, Betrieb und Verträge | K1 bis K8 | `AP1-18` | fertig, geprüft (28.12.2026) |
| Prüfungstechnik und Englisch | T1 bis T3 | `AP1-19` | fertig, geprüft (28.12.2026) |

Die AP1 ist damit fertig umgebaut, auf dem Branch `ap1-neu`. `main` erst nach Sebastians Ja. Alles Weitere hier ist Protokoll und
Vorlage für PB1, PB2 und WiSo.

## Wie ein Bereich gebaut wird

1. **Quellen holen.** Prüfungen und Katalog liegen auf Sebastians PC (`Desktop\00_quellen\pruefungen\ap1` und `Desktop\00_quellen\katalog`): um
   Lesezugriff bitten, nur die MD-Dateien lesen. Danach diesen Ordner nach `/home/claude/arbeit` kopieren und dort
   `python3 quellen.py D1 D2 …` laufen lassen. Es legt `pruefung/` (Wortlaut der echten Aufgaben) und `alt/` (bisheriger Stoff) an.
   **`pruefung/`, `alt/` und `uebungen/` kommen nie ins Repo**, es ist öffentlich.
2. **Bauen mit `bau_bereich.py`**, nicht mit `bau.py` (gesperrt, würde „Code und Daten“ überschreiben). In `BEREICHE` einen Eintrag nach dem
   Vorbild „Rechnen“ ergänzen: `basis` = letzter Commit vor dem Bau, Blöcke, alte Themen, `rang` (`'auto'` rechnet die Reihenfolge
   aus Punkten und Voraussetzungen), `merksatz`. An fertigen Themen ändert das Skript nur `rang`. Solange im Bereich nichts von Hand geändert wurde, darf es mehrmals laufen.
   Für „Rechnen“, „Sicherheit“, „Netzwerk“, „Software“, „Projekt“, „Hardware“, „Kunde“ und „Prüfungstechnik“ jetzt nicht mehr laufen lassen; ab hier gilt `inhalt/`. Weitere Schalter: `umbenannt` (alte Blöcke), `ordnerNeu` (alter
   Ordner bekommt einen neuen Namen), `bloeckeUm` (Verweis auf einen ganzen alten Block), `uebernommen` (früher Gestrichenes kommt zurück).
   Danach `python3 test_zahlen.py ALT NEU` für die Anzahlen in den Tests.
3. **Reste alter Themen.** In der AP1 gibt es keine mehr. War ein altes Thema nur zum Teil verbraucht, stand es verkleinert weiter im
   Lernplan: `rest` in `BEREICHE`, Text in `reste_<Bereich>.json`.
4. **Gestrichenes, das ein späteres Thema braucht**, steht bis dahin im Nachschlagewerk und kommt mit `uebernommen` zurück.
5. **Alte IDs im Code.** Nach dem Einbau stehen in Trainern, Probeprüfungen und Tests noch alte IDs. Suchen mit
   `grep -rnE "AP1-7-" src tests` (Beispiel Sicherheit) und umstellen: `trainer/verzeichnis.js`, Aufgabenlisten der Trainer,
   `pruefung/saetze/ap1/`, Tests. PB1, PB2, WiSo und fertige Lernprompts **nicht** anfassen, die laufen über die Umleitung.
6. **Übungen** eines Bereichs: Dateien in `src/bereiche/trainer/feste/`, Eintrag in `feste/index.js` (Schlüssel = Übungsart in `verzeichnis.js`,
   jede ID nur einmal). Eigene Seite je Bereich: Eintrag in `trainer/index.jsx` mit `wieInDerPruefung(SPICKZETTEL)`, Vorbild „Sicherheit“.
   `node aufgaben_check.mjs D1 …` prüft Format und Abdeckung schon vor dem Einbau.
7. **Prüfen.** Je Thema ein Agent, der nicht mitgebaut hat, mit `PRUEFANLEITUNG.md`. Vorher `node uebungen_export.mjs D1 …`. Befunde an der
   Quelle nachsehen, nicht blind übernehmen; danach neue Runde, bis nichts Falsches mehr kommt. Bei „Rechnen“ waren es drei bis vier Runden:
   kein Rechenfehler, aber viele zweideutige Fragen, zu absolute Sätze und Lücken. Auch zwei Korrekturen waren selbst wieder ungenau, deshalb
   nach jeder Änderung noch einmal prüfen lassen.
8. **Im Browser durchklicken.** Tests sehen nicht alles: So fiel erst beim Klicken auf, dass die Übung im Code-Trainer nach „Prüfen“ zu einer
   anderen Aufgabe sprang (behoben in `rahmen/FesteAufgaben.jsx`).
9. **„Sitzt“** verlangt für jede Aussage eine geschaffte Aufgabe. Je weniger Aussagen eine Aufgabe prüft, desto länger dauert das. Deshalb
   Aufgaben bauen, die zwei bis vier Aussagen zusammen prüfen; `tests/umbau.test.mjs` lehnt ein Thema ab, das mit den fälligen Aufgaben allein
   nicht in fünf Monaten sitzt.

## Dateien

**Plan**

- `auswertung.json`: alle 306 Teilaufgaben der elf AP1-Prüfungen, je Aufgabe Typ, was verlangt ist, nötiges Wissen, Tiefe, Katalogpunkt, Auffälligkeiten, neues Thema
- `teilaufgaben.json`: ID, Punkte und Operator je Teilaufgabe
- `themen.py`: neue Gliederung (59 Themen) mit den alten Themen, die darin aufgehen
- `soll.txt`: Soll-Liste: `Aussage | Fundstellen | Karten`. `25HA4b` = Herbst 2025, Aufgabe 4 b; `k04.08` = Katalog Kapitel 04, Fragenkomplex 08; `V` = Vermutung
- `kritik_soll.md`: Prüfbericht zur ersten Fassung der Soll-Liste (Zeilennummern beziehen sich auf diese erste Fassung)

**Je Bereich**

- `themen/`: Quelltext der Themen. `verbleib/`: je alte Aussage, wohin sie ging, und bei Gestrichenem der Grund
- `reste_Rechnen.json`: neue Titel, Ziele und Lehrnotizen der zwei verkleinerten alten Themen

**Werkzeuge**

- `quellen.py`: legt `pruefung/` und `alt/` an. `bau_bereich.py`: prüft und baut einen Bereich ein. `bau.py`: nur noch zum Nachlesen, wie „Code und Daten“ entstand
- `nachrechnen.py`: rechnet alle Gleichungen in Texten nach (Themen und Lösungen)
- `BAUANLEITUNG.md`, `PRUEFANLEITUNG.md`: Aufträge an die Bau- und Prüf-Agenten
- `aufgaben_check.mjs`: prüft die Übungen eines Themas vor dem Einbau. `test_zahlen.py`: zieht die Anzahlen in den Tests nach
- `uebungen_export.mjs`, `bilder.sh`: schreiben die Übungen als Text und als Bilder für die Prüfer

**„Rechnen“: Abweichungen von der Soll-Liste**

- R1 hat 9 statt 8 Aussagen (intern oder extern: rechnen und begründen getrennt), R5 hat 8 statt 7 (Datenmenge und Bildgröße getrennt)
- R6-K5 (dezimal und binär umrechnen) ist eine Vermutung. R1-K9, R2-K6 und R2-K7 stehen im Katalog, kamen aber in keiner der elf Prüfungen vor
- Zusammen 50 Aussagen, 65 Karten, 78 Übungen mit `k`
- Ungenaue Musterlösungen der IHK sind in der Lehrnotiz des jeweiligen Themas vermerkt. 2026H hat keine amtliche Lösung

**„Sicherheit und Datenschutz“: Abweichungen von der Soll-Liste**

- D6 hat 6 statt 5 Aussagen (Redundanz und NAS getrennt), D4 hat 4 (wie in der Soll-Liste). Zusammen 52 Aussagen, 98 Karten, 83 Übungen mit `k`
- Kein amtlicher Beleg: 3-2-1-Regel (D6-K3), nur in der nicht amtlichen Lösung zu 2026H als Zusatz genannt
- D7 sagt an zwei Stellen mehr als die Musterlösung: Die Einwilligung ist nur eine von mehreren Rechtsgrundlagen, und 72 Stunden bei Videos sind ein
  Richtwert der Aufsichtsbehörden, keine gesetzliche Frist
- Zwei Prüfrunden: zusammen eine falsche Musterantwort und zwei unwahre Gründe im Verbleib, sonst zu strenge Prüflisten und fehlende Annahmen. Die
  häufigsten Fehler stehen jetzt in `BAUANLEITUNG.md`

**„Netzwerk“: Abweichungen von der Soll-Liste**

- N4 hat 8 statt 6 Aussagen: Die Zahl der Teilnetze (2022H-A3-c) fehlte in der Soll-Liste, Vergleich und Dual Stack/Tunnel sind getrennt. N2 hat 5 statt 4
  (Aufgabe der Geräte und Symbole getrennt). Zusammen 44 Aussagen, 87 Karten, 76 Übungen mit `k`
- SSH statt Telnet (`AP1-7-3-1-K8`) ist aus dem Nachschlagewerk zurück (N1-K6). Hexadezimalziffern stehen in N4-K1, das Umrechnen bleibt im Nachschlagewerk
- 2026H hat keine amtliche Lösung, das betrifft fast alle Prüfungspunkte von N7
- Der Lernweg im Trainer „Subnetze“ zeigt auf die neuen Aussagen; N4-K4, -K5, -K8 und N5-K6 haben dort keine Lektion

**„Software“: Abweichungen von der Soll-Liste**

- Zusammen 31 Aussagen, 58 Karten, 51 Übungen mit `k`. S2 und S5 hatten in den elf Prüfungen keine eigene Aufgabe, nur der Katalog nennt sie
- exFAT (S1-K4) steht als Ausweg bei großen Dateien im Stoff, hat aber keine Fundstelle in Prüfung oder Katalog
- Den Trainer „Zahlen“ nutzt S2 weiter für beliebig viele Aufgaben zu chmod (S2-K3)
- Softwareverteilung als englischer Begriff (2022F-A4-a, alt `AP1-5-2-2-K11`) → T3, Testprotokoll (`AP1-5-2-2-K9`) → P6

**„Projekt“: Abweichungen von der Soll-Liste**

- P1-K7 nennt die vier Wege vermeiden, vermindern, übertragen, akzeptieren als Ideenhilfe. Der Katalog sagt nur „Risikoanalyse“
- P5 und fast alles in P6 stehen nur im Katalog, in den elf Prüfungen gab es dazu keine eigene Aufgabe
- Der Trainer „Netzplan“ bleibt für Zufallsaufgaben; feste Aufgaben mit Netzplan und Gantt-Diagramm nutzen dieselben Zeichnungen
  (`trainer/netzplan/Netzplan.jsx`: `FestesNetz`, `FestesGantt`; Bausteine in `feste/projekt/netz.js`)
- Fehlersuche durch Tauschen von Speicherriegeln (alt `AP1-1-5-3-K6`, 2026H-A2-bb) → H1

**„Hardware“: Abweichungen von der Soll-Liste**

- 2023H-A2-b (Tablet am Bildschirmarbeitsplatz, 4 Punkte) zählt jetzt zu H3 statt zu H5, dort steht auch der Stoff
- H4-K1 nimmt die USB-Buchse für das BIOS-Update dazu (2022F-A2-fa fehlte in der Soll-Liste)
- Feste Aufgaben können Buchsen zeigen: Feld `buchsen`, Zeichnungen in `trainer/hardware/Buchsen.jsx`. Symbole werden nur beschrieben
- „Für PCs und Notebooks gibt es noch kein EU-Energielabel“ (H6-K3, h6-4): Stand Ende 2026, die EU bereitet eins vor

**„Kunde“: Abweichungen von der Soll-Liste**

- 2023H-A2-f (kostenpflichtige Hotline begründen, 4 Punkte) zählt jetzt zu K2 statt zu K3, dort steht auch der Stoff
- Zahlungsverzug (`AP1-3-1-4-K10`) ist aus dem Nachschlagewerk zurück (K7-K5). Lieferfähigkeit (`AP1-3-1-3-K13`) bleibt dort: nie gefragt, nicht im Katalog
- 2026H (GPL) hat keine amtliche Lösung. Die Zuordnung Ursache → Maßnahme (K5-K2) und die Folgen der Schwachstellen (K3-K4) sind Denkhilfen, keine IHK-Vorgaben

**„Prüfungstechnik“: Abweichungen von der Soll-Liste**

- Die Einteilung nennen, beschreiben, erläutern, begründen (T1-K1) und die sechs Blickwinkel (T2-K1) sind aus Aufgaben und Lösungen abgelesen,
  keine Vorgabe der IHK. So steht es auch in der Lehrnotiz
- Homeoffice, wirtschaftliche Folgen und Imageschaden (`AP1-2-4-1-K6`, `-K7`, `AP1-3-3-3-K7`) sind aus dem Nachschlagewerk zurück (T2)
- T1 hat keine eigene Prüfungsaufgabe und deshalb keine Punkte

**Nachtrag vom 28.12.2026: gestrichene Aussagen noch einmal geprüft**

- Alle 72 Einträge im Nachschlagewerk, zu denen der Katalog wenigstens ein Stichwort nennt, einzeln mit Katalog, Anhang, elf Prüfungen und
  Stoff verglichen: 20 stehen im Kern schon im Stoff, 42 bleiben draußen, 10 sind zurück
- Zurück als eigene Aussage: Rauten, `0..1` und `1..*` (`AP1-11-2-2-K6`), Pflichtangaben einer Rechnung (`AP1-12-2-1-K9`), Image oder Dateien
  (`AP1-13-2-3-K7`). Zurück in `AP1-11-2-1-K1`: fremdes System als Akteur
- Zurück als Satz: `switch`, UND vor ODER, maschinelles Lernen, Gliederung des Projektstrukturplans, Auftragsbestätigung
- Diese Änderungen stehen nur in `inhalt/` und in den Übungen, nicht in den Quelltexten unter `themen/`

**Nachtrag vom 01.01.2027: Lücken aus einer unabhängigen Prüfung geschlossen**

- Geprüft wurde der Stoff Punkt für Punkt gegen den Katalog, gegen alle elf Prüfungen, gegen den Rahmenlehrplan (Lernfelder 1 bis 6) und
  gegen alle 446 Einträge im Nachschlagewerk. Die alten Prüfungen deckt der Stoff ab. In den sechs Prüfungen 2024F bis 2026H waren aber
  je 8 bis 19 Punkte neu: vorher nie gefragt und im Katalog nicht ausdrücklich genannt. Darauf bereitet nur Stoff vor, der zu einem Punkt
  in Katalog oder Rahmenlehrplan gehört und bisher noch nicht dran war
- Neu als eigene Aussage (19, mit 39 Karten): Python-Schleifen (`AP1-11-1-1-K9`), größten Wert suchen (`AP1-11-1-2-K9`), EPK und BPMN
  lesen (`AP1-11-2-3-K6`), Fälligkeits- und Annuitätendarlehen (`AP1-12-1-2-K8`), Zinsen für Tage und Monate (`AP1-12-1-2-K9`),
  Verkaufspreis mit Zuschlägen (`AP1-12-2-1-K11`), CSV, XML und JSON (`AP1-12-3-1-K7`), Tonaufnahme (`AP1-12-3-2-K9`), Ports
  (`AP1-14-1-1-K7`), TCP und UDP (`AP1-14-1-1-K8`), gleich große Teilnetze (`AP1-14-2-1-K8`), Unique Local und Multicast
  (`AP1-14-2-2-K9`), DHCP-Ablauf (`AP1-14-2-3-K7`), rückwärts planen (`AP1-15-2-2-K7`), CE, GS und IP-Schutzart (`AP1-17-2-2-K10`),
  verärgerten Kunden beruhigen (`AP1-18-1-2-K8`), Fragearten (`AP1-18-1-2-K9`), stufenweise Einführung und Pilotbetrieb
  (`AP1-18-2-1-K7`), englische Fachwörter aus Handbuch und Datenblatt (`AP1-19-1-3-K5`)
- „Größter Wert“ und „Verkaufspreis mit Zuschlägen“ waren am 28.12.2026 gestrichen worden. Sie sind mit neuen Nummern zurück (K9 und K11),
  die alten Nummern stehen in `umleitung`. Ihre Übungen c2-16, c2-17, r3-15, r3-16 und r3-17 sind wieder da, ebenso die Aufgaben 1c und 4d
  der Probeprüfung `ap1-03` in der Fassung davor
- Neu als Satz: 89 Sätze in 85 Aussagen, jeder zu einem Punkt, den Katalog oder Rahmenlehrplan nennen. Bei zwölf Themen nennt das Ziel
  jetzt auch das neue Können
- Berichtigt: `AP1-11-2-3-K5` (EPK und BPMN: „erkennen reicht“ gestrichen), `AP1-17-3-2-K3` (TCO), `AP1-13-3-3-K7` (72 Stunden), die
  Herkunft von `AP1-13-2-2-K3` und `AP1-14-2-1-K7`
- Neue Herkunft `lehrplan:LFn`: Der Rahmenlehrplan nennt den Punkt für das erste Ausbildungsjahr. Die App zeigt „Rahmenlehrplan, Lernfeld n“
- Nachschlagewerk: 14 Einträge sind wieder Stoff und entfallen, bei 6 ist der Grund angepasst. Es bleiben 432
- 20 neue feste Aufgaben, jede neue Aussage hat mindestens eine. Die Tests `subnetz` und `zahlen` führen die neuen Aussagen als „ohne
  Lektion“ und „nicht im Trainer“, weil feste Aufgaben sie üben. Die Spickzettel der Trainer haben je eine Merkzeile dazu
- Vor der Prüfung noch einmal nachsehen: Die Pflicht zum Datenschutzbeauftragten ab 20 Personen (§ 38 BDSG, `AP1-13-1-1-K8`) soll
  gestrichen werden, Stand Anfang 2027 gilt sie noch
- „Entweder oder“ gilt weiter: Alles davon ist Lernstoff, einen Zusatzteil gibt es nicht. Was eine Vermutung ist, sagt die Herkunft
- Diese Änderungen stehen nur in `inhalt/` und in den Übungen, nicht in den Quelltexten unter `themen/`

Die Aufträge und Skripte nennen Pfade der Arbeitsumgebung (`/home/claude/arbeit`).
