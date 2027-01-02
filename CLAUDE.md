# Hinweise für die Arbeit an diesem Repo

## Wo was liegt

- **Lerninhalte: nur in `inhalt/`.** Eine Datei je Prüfungsteil (`AP1.json`, `PB1.json`, `PB2.json`, `WISO.json`)
  mit `raum` (Gliederung: Ordner → Blöcke → Stichpunkt-IDs), `stichpunkte` (je ID) und `karten`. Dazu `glossar.json`.
  Es gibt keine weitere Quelle und keinen alten Stand. Beim Umbau der AP1 (seit 27.12.2026) kommen zwei Dinge dazu:
  `umleitung` in `AP1.json` (alte ID → neue ID) und `nachschlagewerk.json` (gestrichener Stoff), siehe „Umbau der AP1“.
- **Lernprompts (alle vier Räume): `inhalt/lernprompts/<RAUM>/<Ordner>/`**, je Stichpunkt eine Datei `<ID> <Titel>.md`
  (AP1 59, PB1 76, PB2 23, WiSo 70). **Alle vier Räume seit 11.11.2026: Kopf + Regelblock + Stoff + Lehrnotiz** (kein
  Drehbuch mehr). Der Build lädt sie über `tools/inhalt.mjs`;
  `src/bereiche/lernen/lernprompt-neu.js` wählt aus: neu lernen = feste Datei; abgehakt/Wiederholen = Kopf, Stoff und
  Lehrnotiz derselben Datei mit den Wiederholungs-Regeln aus `wiederholRegeln` (seit 12.11.2026; `lernprompt.js` ist
  nur noch Rückfall). **Prüfungskürzel:** In `inhalt/` stehen Kürzel wie `2024F`; `terminText` in
  `src/daten/wichtigkeit.js` schreibt sie für Anzeige und kopierte Prompts aus („Frühjahr 2024“). **Keine Prüfung
  ist aufgehoben** (seit 14.11.2026): Alle elf AP1-Prüfungen werden genannt, geöffnet und in Lehrnotizen, Stoff und
  Lernplan verwendet. `npm run pruefen` meldet, wenn in der Datei die Zeile „Thema:“, die Zeile „Ziel:“ oder bei
  einer Aussage Überschrift (Kurztitel, Stufe, „in der Prüfung vorgegeben“), Wortlaut oder Erklärung nicht mehr zu
  `inhalt/<RAUM>.json` passen, der Regelblock nicht mehr zu `_regelblock.md` oder der Hinweis aus dem Lernplan nicht
  mehr zu `neu.hinweis`, und verlangt je Raum alle Prompts oder keinen.
  - **Das Repo ist die einzige Quelle** (seit 15.11.2026): Prompts und `inhalt/<RAUM>.json` werden direkt hier
    geändert. Die frühere Arbeitsmappe mit ihren Skripten und der Sicherung der Drehbuch-Prompts gibt es nicht mehr;
    `inhalt/lernprompts/_FORTSCHRITT_LEHRNOTIZ.md` ist nur noch das Protokoll dazu.
  - **Stoff ändern:** Datei und `inhalt/<RAUM>.json` von Hand gleich ändern – Ziel, Überschrift, Können-Satz und
    Erklärung jeder Aussage stehen in beiden wortgleich, das prüft `npm run pruefen`. Die Lehrnotiz steht nur in der
    Datei und wird dort geändert.
  - **Regelblock ändern** (Abschnitt „## So läuft unsere Sitzung“ bis vor „## Stoff“, in allen Prompts eines Raums
    gleich): `inhalt/lernprompts/<RAUM>/_regelblock.md` ändern, dann `npm run regelblock einsetzen <RAUM>` – schreibt
    ihn in alle Prompts des Raums; Kopf, Stoff, Lehrnotiz und Material bleiben zeichengleich.
    `npm run regelblock pruefen [RAUM]` nennt Prompts, die abweichen (ohne Raum oder mit `ALLE`: alle vier). Die vier
    Fassungen sind eigenständig: Was für alle Räume gelten soll, in allen vier `_regelblock.md` ändern. Die Regeln
    für die Wiederholung stehen nicht dort, sondern im Code (`wiederholRegeln` in
    `src/bereiche/lernen/lernprompt-neu.js`) und wiederholen einzelne Sätze des Regelblocks – bei Bedarf dort
    mit ändern.
  - **Der Regelblock ist seit 26.11.2026 eingefroren.** Bis dahin wurde er nach einzelnen Sitzungen viermal
    umgeschrieben, und jede Fassung behob die Nebenwirkung der vorigen. Deshalb gilt: Fällt in einer Lernsitzung
    etwas auf, zuerst prüfen, ob die Ursache in Stoff, Lehrnotiz oder Hinweis dieses einen Stichpunkts liegt – dann
    nur diese Datei ändern. Am Regelblock wird erst etwas geändert, wenn dasselbe Problem in zwei Sitzungen zu
    verschiedenen Stichpunkten aufgetreten ist, und dann nur die eine Zeile dazu. Anlass und Probe der Fassung vom
    26.11.2026 stehen im Commit-Text; was noch beobachtet wird, in `OFFENE_PUNKTE.md`.
  - **Hinweis aus dem Lernplan** (seit 26.11.2026): Was die App am Stichpunkt als Hinweis zeigt (`neu.hinweis`), steht
    Wort für Wort als erste Zeile der Lehrnotiz: „**Hinweis aus dem Lernplan:** …“. Dort steht, was zu einem anderen
    Stichpunkt gehört und wo das Lehrbuch abweicht. Ändern: `neu.hinweis` in `inhalt/<RAUM>.json` bearbeiten, dann
    `npm run hinweis einsetzen <RAUM>`; `npm run hinweis pruefen [RAUM]` nennt Prompts, die abweichen (ohne
    Hinweis gibt es keine Zeile).
  - **Abläufe in der Lehrnotiz** (seit 25.11.2026): Der Abschnitt „**Abläufe zum Verstehen (Hintergrund, mehr als die
    IHK verlangt):**“ hinter den Kerngedanken beschreibt Schritt für Schritt, was der Stoff nur aufzählt. Er kommt aus
    `tools/ablauf-ergaenzen.mjs`: `npm run ablauf start [ALLE|RAUM|Ordner wie AP1-4|Stichpunkt] [neu]`, dann
    `npm run ablauf weiter warten`, Bericht ansehen, dann `npm run ablauf einarbeiten`. Für Tests mit wenigen
    Stichpunkten `npm run ablauf direkt <FILTER>` (ohne Batch: sofort fertig, voller Preis). Sonst läuft es über die Batch-API
    (Schreiber Fable 5.2, Prüfer Opus 5.5, braucht `ANTHROPIC_API_KEY`); eingearbeitet wird nur, was der Prüfer
    freigibt. Der Bericht mit Abgelehntem, übersehenen Stellen und Stoff-Meldungen liegt als
    `_Ablauf-Bericht_<Datum>_<Filter>.md` in `inhalt/lernprompts/`, Zwischenstände in `.ablauf/` (nicht im Repo).
    Von Hand ändern geht auch: Zeilen im Abschnitt bearbeiten oder löschen; Stoff und JSON sind nicht betroffen.
  - **SQL-Stichpunkte in PB2** (PB2-5-1-1 bis -5, PB2-6-1-1, -2, -3, -6): ein festes Tabellenmodell, das in allen neun
    Dateien zeichengleich als „Material“ am Ende der Lehrnotiz steht. Ändern: in allen neun Dateien gleich.
  - In WiSo ist die Abschlussrunde gebunden (Auswahl, Zuordnung, Reihenfolge, Zahl eintragen) wie in der Prüfung.
  - Lehrnotizen für PB1, PB2, WiSo kamen über die Claude-API (Schreiber Fable 5.2, Prüfer Opus 5.5, Einarbeiten
    Fable 5.2). Den Schlüssel `ANTHROPIC_API_KEY` setzt nur Sebastian.
  - Dateien mit `_` und `LIES_MICH.md` dort lädt der Build nicht: `<RAUM>/_regelblock.md` ist die Vorlage des
    Regelblocks, alles andere sind Arbeitslisten und Hinweise, kein Inhalt. Geblieben sind nur die, die noch gebraucht
    werden: `_Buch-Abweichungen_2026-11-10.md`, `_Stoff-Meldungen_Drehbuch_2026-11-10.md` (offen, vor der AP2),
    `_FORTSCHRITT_LEHRNOTIZ.md` (historisch), `WISO/_Faktencheck_2026-11-09.md`. Die Protokolle der Stoffprüfungen
    und alles Ältere liegen außerhalb des Repos in `Desktop\lernstudio_archiv\2026-11-12\`.
- **Prüfen vor jedem Hochladen:** `npm run pruefen`, `npm test`, `npm run saetze`, `npm run build`.
- **Trainer-Aufgaben und Probeprüfungen** stehen im Code unter `src/bereiche/trainer/` und `src/bereiche/pruefung/saetze/`
  und verweisen über Stichpunkt-IDs auf `inhalt/`.
- **Build:** `tools/build.mjs` liest `inhalt/` über `tools/inhalt.mjs` und schreibt alles in eine Datei `Lernstudio.html`.

## Umbau der AP1 (seit 27.12.2026, Branch `ap1-neu`)

Die AP1 ist neu zugeschnitten: 59 statt 124 Themen, jede Aussage mit Fundstelle. Alle neun Bereiche sind fertig. `main` bleibt
unverändert, bis Sebastian zustimmt. Die Bereiche: „Code und Daten“ (`AP1-11`, neun Themen), „Rechnen“ (`AP1-12`, sieben Themen), „Sicherheit und
Datenschutz“ (`AP1-13`, acht Themen), „Netzwerk“ (`AP1-14`, sieben Themen), „Projekt und Qualität“ (`AP1-15`, sechs Themen), „Software und Betriebssystem“ (`AP1-16`, fünf Themen), „Hardware und Arbeitsplatz“ (`AP1-17`, sechs Themen), „Kunde und Betrieb“ (`AP1-18`, acht Themen) und „Prüfungstechnik und Englisch“ (`AP1-19`, drei Themen), erkennbar am Feld `aufgabenWdh: true`. Plan, Auswertung aller 306 Teilaufgaben, Soll-Liste und Quelltexte der neuen Themen liegen in
`arbeit/ap1-neu/`; der Ablauf steht in `arbeit/ap1-neu/LIESMICH.md` und taugt als Vorlage für PB1, PB2 und WiSo.

- **Neue IDs:** Die umgebauten Bereiche haben die Ordnernummern 11 bis 19, die alten (1 bis 10) gibt es nicht mehr. So kann alter Lernstand
  nichts verfälschen; er wird für die AP1 nicht übernommen.
- **Entweder oder** (Vorgabe von Sebastian, 28.12.2026): Was im Lernplan steht, wird gelernt. Kein freiwilliger Zusatzteil, kein „wenn du
  fertig bist“, keine geratenen Themen. Rein kommt nur, was in den Prüfungen oder dem AP1-Teil des Katalogs steht oder zu einem Punkt dort
  gehört. Die IDs `AP1-20-…` gab es nur kurz auf dem Branch, sie stehen in `umleitung` und werden nicht wieder vergeben.
- **Ergänzungen vom 01.01.2027:** Eine unabhängige Prüfung gegen Katalog, elf Prüfungen und Rahmenlehrplan (Lernfelder 1 bis 6) hat Lücken
  gezeigt. Dazugekommen sind 19 Aussagen mit 39 Karten, 89 einzelne Sätze und 25 Übungen, darunter „größter Wert im Array“ und „Verkaufspreis
  mit Zuschlägen“ mit neuen Nummern. Als Fundstelle zählt seither auch der Rahmenlehrplan (`lehrplan:LFn`). „Entweder oder“ gilt weiter, alles
  davon ist Lernstoff. Diese Ergänzungen nicht ohne Rückfrage bei Sebastian wieder streichen. Liste und Gründe: Nachtrag vom 01.01.2027 in
  `arbeit/ap1-neu/LIESMICH.md`.
- **Umleitung:** PB1, PB2, WiSo und Glossar nennen weiter die alten IDs. `src/daten/umleitung.js`
  schreibt sie beim Laden um, auch in Texten und Lernprompts (Thema, Aussage oder ganzer Block wie `AP1-7-3`). Diese Dateien deshalb nicht von Hand anpassen.
- **Nachschlagewerk:** Gestrichenes wird nicht gelöscht, sondern steht mit Grund in `inhalt/nachschlagewerk.json`
  (`id` = alte Können-ID, `thema` = neues Thema). Findbar über Strg K, die Lernplan-Suche und eine eigene Seite; keine Karten,
  kein Einfluss auf den Fortschritt.
- **Ändern:** Quelle ist `inhalt/` wie bei allen anderen. `arbeit/ap1-neu/bau_bereich.py` und `bau.py` haben die Bereiche aus
  `arbeit/ap1-neu/themen/` eingebaut und dürfen für die AP1 nicht mehr laufen, sie würden spätere Änderungen überschreiben.
- **Reihenfolge:** `rang`. Vorn steht „Aufgabe lesen und Punkte holen“ (`AP1-19-1-1`), es hat keine eigenen Punkte, hilft aber überall
  (`prioHinweis`). Danach nach Punkten seit 2025, bei Gleichstand nach den Punkten davor, Voraussetzungen davor.
  „Dein nächster Schritt“ folgt in der AP1 genau diesem `rang`, nicht mehr den Blöcken.
- **Wiederholung über Aufgaben:** siehe „Lernkarten und Wiederholung“. Eine feste Aufgabe kommt nur hinein, wenn sie das Feld
  `k` mit den geprüften Aussagen hat (`src/bereiche/trainer/wiederholung.js`). Je Thema mindestens sechs, zusammen alle Aussagen
  (`tests/umbau.test.mjs`). Feste Aufgaben ohne Diagramm liegen in `src/bereiche/trainer/feste/`; Code mit Zahlenergebnis und jedes
  Zahlenfeld einer Rechenaufgabe brauchen `probe`, damit der Test nachrechnet. Die Aufgaben zu „Rechnen“ (`feste/rechnen/`) zeigt der
  Trainer „Rechnen wie in der Prüfung“ (Spickzettel in `trainer/rechnen/`), je Thema eine Übungsart; genauso die anderen
  umgebauten Bereiche („Sicherheit …“, „Netzwerk …“, „Projekt …“, „Software …“, „Hardware …“, „Kunde & Betrieb wie in der Prüfung“, „Prüfungstechnik und Englisch“), Aufgaben in `feste/<Bereich>/`. Zufallsaufgaben zu Adressen bleiben im Trainer „Subnetze“. Die Seite dazu ist für alle dieselbe: `trainer/rahmen/WieInDerPruefung.jsx`.

## IDs

- Stichpunkt `AP1-14-2-3` = Raum-Ordner-Block-Nummer. Können-Aussage `AP1-14-2-3-K1`. Karte `AP1-14-2-3-K1-2`.
- IDs nie umbenennen oder wiederverwenden, nur neue vergeben. Fällt eine ID weg, kommt sie in `umleitung`.
- In Trainern steht `raum: ['AP2']` für „PB1 und PB2“ (siehe `src/bereiche/trainer/rahmen/raum.js`).

## Inhalte ändern

1. `inhalt/<RAUM>.json` bearbeiten.
2. `npm run pruefen` – muss „Keine Fehler.“ melden.
3. `npm test` und `npm run build`.
4. Die gebaute `Lernstudio.html` **mit committen** – GitHub Pages zeigt genau diese Datei aus dem Repo. Ohne
   Commit bleibt die Online-Version auf dem alten Stand.

## Felder eines Stichpunkts

- `koennen`: `[[ID, Text], …]` – die Pflicht-Aussagen
- `neu`: Ziel, Kurzfassung, Hinweis, `bautAuf` (Stichpunkte, die vorausgesetzt werden), `koennen` (Erklärung, Stufe,
  Herkunft je Aussage), `kuer` (freiwillig)
- `pruef` / `ta`: in welchen Prüfungen und Teilaufgaben der Stichpunkt vorkam – daraus rechnet die App die Wichtigkeit
- `quer`: Prüfungen eines anderen Prüfungsteils (nur Hinweis), `gegen`: Gegenstück in einem anderen Prüfungsteil
- `gewicht`: Gewicht für die Zusammenstellung der Probeprüfungen
- `klasse`, `punkte`, `rang` (nur AP1): Lernreihenfolge. `A` = alles mit `art` Rechnen/Zeichnen, dazu deren
  Voraussetzungen (`neu.bautAuf`) und Englisch als Fertigkeit; `B` = übriges Wissen mit Prüfungspunkten; `C` = nie geprüft.
  `punkte` = Punkte der Teilaufgaben (ungewichtet, geteilt bei mehreren Stichpunkten), `rang` = empfohlene Reihenfolge.
  Gerechnet mit `ap1/werkzeuge/klassen_lernstudio.py` (außerhalb dieses Repos; Aufruf mit dem Pfad dieses Repos). Seit
  12.11.2026 stehen auch in B Voraussetzungen direkt davor, und Block 6-3 steht per Regel `NACH` hinter AP1-7-3-1.
  Nach Änderungen an `ta`, `art` oder `neu.bautAuf` neu laufen lassen. Ein Rückwärtstest über die
  Altprüfungen ergab: Nur „Rechnen und Zeichnen zuerst“ sagt die nächste Prüfung besser voraus als Zufall.
  `prioHinweis`: Satz am Stichpunkt.
  **Seit dem Umbau gilt das Skript nicht mehr:** `rang` steht fest, `klasse` ist nur noch A = üben, B = Wissen, C gibt es nicht.
  Die App zeigt dann statt „Wichtigkeit“ die Seite „Lernreihenfolge“; `npm run pruefen` prüft die Regeln.
- `neu.buch` (alle Räume; PB1, PB2 und WiSo am 10.11.2026 gegen den Buchtext geprüft): bis zu 3 Buchstellen `{buch, abschnitt, titel, von, bis}` (Bücher „IT-Berufe“, Hrsg. Gratzke:
  1 = Grundstufe LF 1–5, 2 = Fachstufe LF 6–9, 3 = Fachstufe LF 10–12; Druckseiten). `neu.nichtImBuch`: was in keinem
  Buch steht. Die App zeigt beides als Zeile „Im Buch: …“. Quelle: swag-Zuordnung, am 29.10.2026 für alle 124 AP1-Themen
  gegen den Buchtext geprüft (17 swag-Verweise waren falsch, viele zu breit oder unvollständig). Wo das Buch etwas anderes
  sagt als der Stoff (24 Stellen, vor allem WiSo): `inhalt/lernprompts/_Buch-Abweichungen_2026-11-10.md`. In `herkunft` heißt `buch:GS|FS|FS2-…` Buch 1/2/3.
- `raum.merksatz` (alle Räume): ein Satz, warum die Reihenfolge so ist – oben im Lernplan und auf der Seite.
  PB1, PB2 und WiSo bleiben bei den Stufen nach Häufigkeit (dort kommen geprüfte Themen deutlich öfter wieder).

## Lernkarten und Wiederholung

Der Lernstand ist ein Ereignisprotokoll im Browser (`src/lernstand/store.js`); `ableiten.js` rechnet daraus alles
Weitere, die Konstanten stehen in `regeln.js`.

- **Offene Karten statt Block-Phasen:** Es gibt keine Wiederholungs-Phasen für Blöcke mehr. Wer einen Stichpunkt
  abhakt, bekommt dessen Karten als „offen“ (nie bewertet, nach Abhak-Zeit sortiert, `offeneKarten`). Alte
  `wdh`-Ereignisse zählen nur noch für die Punkte.
- **Planung:** feste Leiter `[0,1,3,7,16,35,75]` Tage, drei Knöpfe; 1 Punkt je Kartenantwort.
- **Bewertungsregel** steht an der Karte: Gewusst = alles Verlangte ohne Zögern, Unsicher = im Kern richtig, aber
  lückenhaft oder geraten, Nicht gewusst = falsch, leer oder weniger als die Hälfte.
- **Kartenkopf:** zeigt den Blocktitel, den Stichpunkt-Titel erst nach dem Aufdecken.
- **Prüfungsrunde** (`mitPruefungsrunde`): Ist ein Prüfungstermin eingetragen, kommt jede Karte in den letzten
  42 Tagen davor noch einmal dran, spätestens 3 Tage vorher, über das Fenster verteilt.
- **Fällige Karten** werden gemischt; bei mehr als 150 fälligen Karten (Rückstau) kommen die mit der niedrigsten
  Stufe zuerst. Der Zufallsmix nimmt nur schon bewertete Karten.
- **Problemkarten:** ab 4× „nicht gewusst“; im Stapel „Schwierige Karten“ stehen sie vorn.
- **Karten-Kachel** auf der Startseite: groß die Summe für heute (fällig + offen), darunter „X Wiederholungen ·
  Y neu“, unten „Z angefangen“.
- Ändert sich die Zahl der Karten einer Aussage, das Feld `karten` in `neu.koennen` mit anpassen.

### Umgebaute Themen: gelernt, sitzt, Aufgaben, KI-Zeilen

Alles rechnet `ableiten.js`, die Konstanten stehen in `regeln.js`. Gilt nur für Themen mit `aufgabenWdh`, also für die ganze AP1.

- **Gelernt** = abgehakt. **Sitzt** (seit 27.12.2026) = **jede** Aussage des Themas kam mindestens 7 Tage nach dem Abhaken in einer
  geschafften Aufgabe vor (ab 80 % der Punkte im ersten Versuch), und nichts wackelt mehr. Der Nachweis zählt je Aussage: Das Ereignis
  `aufgabe` trägt dafür das Feld `k` der Aufgabe. Geht eine Aufgabe daneben, brauchen nur ihre Aussagen einen neuen Nachweis, wieder
  mindestens 7 Tage später. Aufgaben ohne `k` (Zufallsaufgaben, Probeprüfung) zählen nur für den Termin; geht eine daneben, ruht „sitzt“ bis
  zur nächsten geschafften. `sitztStand` liefert, wie viele Aussagen noch fehlen.
- **Wackelt** verschwindet nur, wenn genau diese Aussage in einer geschafften Aufgabe dran war oder eine spätere KI-Zeile „sitzt“ meldet.
- **Auswahl der Aufgabe** (`wiederholung.js`): zuerst, was wackelt, dann, was die meisten Aussagen ohne Nachweis prüft.
- **Aufgaben-Leiter:** `[2,8,21,45,75]` Tage; solange einer Aussage der Nachweis fehlt, höchstens 21 (`STUFE_BIS_NACHWEIS`). Danebengegangen: nach 2 Tagen wieder, „sitzt“ fällt weg. Vorzeitig geschafft
  schiebt nichts hinaus. Die Prüfungsrunde gilt auch hier. Runde und Übersicht: `src/bereiche/aufgaben/`.
- **KI-Zeilen:** Beim Kopieren kommt vor „## Stoff“ der Auftrag dazu, am Ende je Aussage „<ID> sitzt“ oder „<ID> wackelt“
  auszugeben (`ki-ergebnis.js`). Er steht nicht in den Dateien, der Regelblock bleibt unberührt. Eingefügt wird am Thema oder
  über Strg K; gespeichert als Ereignis `ki`. „Wackelt“ zieht die Karten der Aussage und die nächste Aufgabe auf morgen vor.
- **Neue Ereignisarten** gehören auch in `ERLAUBTE_TYPEN` (`speicher.js`), sonst gehen sie beim Neuladen verloren.

## Offene Punkte

Stehen in [`OFFENE_PUNKTE.md`](OFFENE_PUNKTE.md).
