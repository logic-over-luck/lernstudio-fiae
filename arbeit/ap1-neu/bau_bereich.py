#!/usr/bin/env python3
"""Baut EINEN Bereich der neuen AP1 in die App ein, ohne die schon fertigen Bereiche anzufassen.

   bau_bereich.py pruef R1 [R2 …]   nur prüfen (Format, Herkunft, Verbleib)
   bau_bereich.py bauen Rechnen     prüfen und einbauen

Grundlage ist der in BEREICH['basis'] genannte Commit: der Stand, bevor der Bereich dazukam. Mehrfaches Bauen ist deshalb
unschädlich, solange der Bereich noch nicht von Hand in inhalt/ geändert wurde. Danach nicht mehr laufen lassen.
An fertigen Themen ändert sich nur `rang` (gemeinsame Reihenfolge nach Punkten seit 2025, Voraussetzungen davor).
Nächster Bereich: einen Eintrag in BEREICHE ergänzen, themen/<C>.md und verbleib/<C>.txt schreiben, `basis` = letzter Commit.
Schwester-Skript bau.py: nur für „Code und Daten“, nicht mehr benutzen."""
import json, os, re, subprocess, sys

A = os.path.dirname(os.path.abspath(__file__))
W = os.environ.get('LERNSTUDIO', '/home/claude/lernstudio-fiae')
BEREICHE = {
    'Rechnen': dict(
        id='AP1-12', titel='Rechnen', basis='f3cd4b0089fda304ac23f8759fbe8627070bc325', nach='AP1-11',
        bloecke=[
            ('AP1-12-1', 'Kosten und Finanzierung', 'Kosten zusammenstellen, Varianten vergleichen, Leasing und Kredit durchrechnen.', ['R1', 'R2']),
            ('AP1-12-2', 'Angebote und Rechnungen', 'Bezugspreis, Umsatzsteuer und Skonto rechnen, Angebote mit der Nutzwertanalyse vergleichen.', ['R3', 'R4']),
            ('AP1-12-3', 'Daten und Strom', 'Mit Bit, Byte und Präfixen, Datenmengen, Übertragungszeiten und elektrischer Leistung rechnen.', ['R6', 'R5', 'R7']),
        ],
        alt={'R1': ['3-1-1', '3-1-2', '3-1-3', '3-2-4'], 'R2': ['3-2-1', '3-3-1'], 'R3': ['3-1-4', '3-1-6', '3-2-2'], 'R4': ['3-2-3'],
             'R5': ['4-2-2', '4-2-4'], 'R6': ['4-2-1', '4-2-5'], 'R7': ['4-2-3']},
        # Alte Themen, von denen ein Rest stehen bleibt, weil er zu einem noch nicht gebauten Thema gehört (reste_<Bereich>.json)
        rest={'AP1-3-1-6': ['K4', 'K5'], 'AP1-3-3-1': ['K4', 'K5', 'K6', 'K7', 'K8', 'K10']},
        # Alte Blöcke, deren Titel zum verbliebenen Rest nicht mehr passt: neuer Titel und Satz
        umbenannt={'AP1-3-1': ('Wertschöpfung und digitale Rechnung', 'Was Wertschöpfung ist und wie digitale Rechnungen verarbeitet werden.')},
        # Gemeinsame Reihenfolge aller neu gebauten Themen
        rang=['AP1-11-1-1', 'AP1-11-3-1', 'R3', 'R1', 'R6', 'R5', 'AP1-11-3-2', 'AP1-11-1-2', 'R7', 'AP1-11-2-3', 'AP1-11-1-3', 'R4', 'AP1-11-2-1', 'AP1-11-2-2', 'R2', 'AP1-11-3-3'],
        merksatz='„Code und Daten“ und „Rechnen“ sind neu gebaut und stehen deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.',
    ),
    'Sicherheit': dict(
        id='AP1-13', titel='Sicherheit und Datenschutz', basis='a2c92df4eadd4980e49ae9dfe314dd0f9f7a9ccc', nach='AP1-12',
        bloecke=[
            ('AP1-13-1', 'Schutzziele und Zugang', 'Was geschützt werden soll, wie viel Schutz es braucht und wer was darf.', ['D1', 'D2']),
            ('AP1-13-2', 'Technisch schützen', 'Systeme härten, Daten verschlüsseln und signieren, Datensicherungen planen.', ['D8', 'D3', 'D6']),
            ('AP1-13-3', 'Gefahren im Alltag und Datenschutz', 'Schadsoftware und Phishing erkennen, unterwegs sicher arbeiten, personenbezogene Daten schützen.', ['D4', 'D5', 'D7']),
        ],
        alt={'D1': ['7-1-1', '7-1-4', '7-2-1', '7-2-2'], 'D2': ['7-1-3', '7-3-3'], 'D3': ['7-3-1', '7-3-2'], 'D4': ['7-4-1', '7-4-2'],
             'D5': ['7-4-3', '6-3-3'], 'D6': ['7-3-5'], 'D7': ['7-5-1', '7-5-2', '7-5-3'], 'D8': ['7-1-2', '7-3-4']},
        rest={},
        umbenannt={'AP1-7-2': ('Risiken einstufen', 'Risiken nach Wahrscheinlichkeit und Schaden einordnen.'),
                   'AP1-6-3': ('WLAN einrichten und Fehler finden', 'Einen Arbeitsplatz ins WLAN bringen und Netzwerkfehler systematisch eingrenzen.')},
        # Alte Ordner, die fast leer sind und sonst fast so heißen würden wie der neue Bereich
        ordnerNeu={'AP1-7': 'Risiken'},
        # Verweis auf einen ganzen Block, den es nicht mehr gibt (WISO-5-2-2 „Verschlüsselung in AP1-7-3“)
        bloeckeUm={'AP1-7-3': 'D3'},
        rang=['AP1-11-1-1', 'AP1-11-3-1', 'AP1-12-2-1', 'AP1-12-1-1', 'AP1-12-3-1', 'AP1-12-3-2', 'D1', 'D7', 'D3', 'AP1-11-3-2', 'D2', 'AP1-11-1-2', 'AP1-12-3-3',
              'AP1-11-2-3', 'D5', 'AP1-11-1-3', 'D8', 'AP1-12-2-2', 'AP1-11-2-1', 'AP1-11-2-2', 'D4', 'D6', 'AP1-12-1-2', 'AP1-11-3-3'],
        merksatz='„Code und Daten“, „Rechnen“ und „Sicherheit und Datenschutz“ sind neu gebaut und stehen deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.',
    ),
    'Netzwerk': dict(
        id='AP1-14', titel='Netzwerk', basis='5635e45702d601610b70eef856fce1267902b837', nach='AP1-13',
        bloecke=[
            ('AP1-14-1', 'Schichten, Geräte und Leitungen', 'Schichten und Protokolle zuordnen, Netzwerkgeräte und Kabel auswählen.', ['N1', 'N2', 'N7']),
            ('AP1-14-2', 'Adressen', 'IPv4 rechnen und eintragen, IPv6 lesen und kürzen, Ausgaben von DHCP und ARP lesen.', ['N3', 'N4', 'N5']),
            ('AP1-14-3', 'Fehler finden', 'Netzwerkfehler mit den passenden Befehlen eingrenzen.', ['N6']),
        ],
        alt={'N1': ['6-1-1', '6-1-2'], 'N2': ['6-1-3', '6-1-5', '6-1-6', '6-3-1'], 'N7': ['6-1-4'], 'N3': ['6-2-1', '6-2-2'], 'N4': ['6-2-3', '6-2-5'],
             'N5': ['6-2-4'], 'N6': ['6-3-2', '6-3-4']},
        uebernommen={'AP1-7-3-1-K8': 'N1-K6'},
        rest={},
        umbenannt={},
        rang=['AP1-11-1-1', 'AP1-11-3-1', 'AP1-12-2-1', 'AP1-12-3-1', 'N1', 'N3', 'N6', 'AP1-12-1-1', 'AP1-12-3-2', 'AP1-13-1-1', 'AP1-13-3-3', 'AP1-13-2-2',
              'AP1-11-3-2', 'AP1-13-1-2', 'AP1-11-1-2', 'AP1-12-3-3', 'AP1-11-2-3', 'AP1-13-3-2', 'AP1-11-1-3', 'AP1-13-2-1', 'N4', 'N7', 'AP1-12-2-2', 'AP1-11-2-1',
              'AP1-11-2-2', 'AP1-13-3-1', 'N5', 'N2', 'AP1-13-2-3', 'AP1-12-1-2', 'AP1-11-3-3'],
        merksatz='„Code und Daten“, „Rechnen“, „Sicherheit und Datenschutz“ und „Netzwerk“ sind neu gebaut und stehen deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.',
    ),
    'Software': dict(
        id='AP1-16', titel='Software und Betriebssystem', basis='9b8791dc0fb3700942bf2da501d6ea6b8f4b8a67', nach='AP1-14',
        bloecke=[
            ('AP1-16-1', 'Software auswählen und einsetzen', 'KI und digitale Abläufe beurteilen, Software und Cloud-Angebote auswählen.', ['S4', 'S3']),
            ('AP1-16-2', 'Betriebssystem und Server', 'Einen PC einrichten, Server und Domäne einordnen, Befehle in der Kommandozeile lesen.', ['S1', 'S5', 'S2']),
        ],
        alt={'S1': ['5-2-1', '5-2-2'], 'S2': ['5-2-3'], 'S3': ['5-1-1', '5-1-2', '5-1-3', '5-1-5', '5-2-4'], 'S4': ['1-3-3', '5-1-4', '3-1-6'], 'S5': ['5-2-5']},
        rest={},
        umbenannt={'AP1-3-1': ('Wertschöpfung', 'Was Wertschöpfung ist und wie sie entsteht.')},
        rang='auto',
        merksatz='„Code und Daten“, „Rechnen“, „Sicherheit und Datenschutz“, „Netzwerk“ und „Software und Betriebssystem“ sind neu gebaut und stehen deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.',
    ),
    'Projekt': dict(
        id='AP1-15', titel='Projekt und Qualität', basis='2a941d71876bb4c8d998ab68ae049e7bb216933f', nach='AP1-14',
        bloecke=[
            ('AP1-15-1', 'Projekt starten', 'Projekt, Ziele, Beteiligte und Risiken beschreiben, ein Vorgehensmodell wählen.', ['P1', 'P2']),
            ('AP1-15-2', 'Termine planen', 'Netzplan rechnen, Gantt-Diagramm und Projektstrukturplan lesen und ergänzen.', ['P3', 'P4']),
            ('AP1-15-3', 'Team, Abschluss und Qualität', 'Im Team arbeiten, Soll und Ist vergleichen, Qualität planen und prüfen.', ['P5', 'P6']),
        ],
        alt={'P1': ['1-1-1', '1-1-3', '7-2-3'], 'P2': ['1-1-2'], 'P3': ['1-2-2'], 'P4': ['1-2-1', '1-2-3'], 'P5': ['1-1-4', '1-4-3'], 'P6': ['1-5-1', '1-5-2', '1-5-3']},
        rest={},
        umbenannt={},
        ordnerNeu={'AP1-1': 'Service und Übergabe'},
        rang='auto',
        merksatz='„Code und Daten“, „Rechnen“, „Sicherheit und Datenschutz“, „Netzwerk“, „Projekt und Qualität“ und „Software und Betriebssystem“ sind neu gebaut und stehen deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.',
    ),
    'Hardware': dict(
        id='AP1-17', titel='Hardware und Arbeitsplatz', basis='47caaacfdbaf7e76118a37590edb0d3d92694da0', nach='AP1-16',
        bloecke=[
            ('AP1-17-1', 'PC und Speicher', 'Bauteile auswählen, einbauen und prüfen, Datenträger vergleichen.', ['H1', 'H2']),
            ('AP1-17-2', 'Geräte und Anschlüsse', 'Anschlüsse und Symbole erkennen, Geräte für einen Arbeitsplatz auswählen.', ['H4', 'H3']),
            ('AP1-17-3', 'Mensch und Umwelt', 'Arbeitsplätze ergonomisch und barrierefrei einrichten, Strom und Material sparen.', ['H5', 'H6']),
        ],
        alt={'H1': ['4-1-2', '4-1-5', '4-1-7', '4-1-8'], 'H2': ['4-1-3'], 'H3': ['4-1-1', '4-1-6'], 'H4': ['4-1-4'], 'H5': ['4-3-1', '4-3-2'], 'H6': ['4-3-3']},
        rest={},
        uebernommen={'AP1-1-5-3-K6': 'H1-K8'},
        umbenannt={},
        rang='auto',
        merksatz='„Kunde und Betrieb“ und „Englisch“ haben noch den alten Stand und kommen später dran. Alle anderen Bereiche sind neu gebaut und stehen deshalb vorn.',
    ),
    'Kunde': dict(
        id='AP1-18', titel='Kunde und Betrieb', basis='73a8329cb57685383048f87d0b3d572392c6cab0', nach='AP1-17',
        bloecke=[
            ('AP1-18-1', 'Kunden beraten und betreuen', 'Bedarf ermitteln, Angebote und Gespräche vorbereiten, Störungen bearbeiten, Arbeit übergeben.', ['K1', 'K2', 'K3']),
            ('AP1-18-2', 'Betrieb und Veränderung', 'Mitarbeiter bei einer Umstellung mitnehmen, Markt, Ziele und Aufbau eines Betriebs einordnen.', ['K5', 'K4']),
            ('AP1-18-3', 'Verträge und Lizenzen', 'Lizenzen unterscheiden, Verträge schließen und wissen, was bei Mängeln und Verzug gilt.', ['K8', 'K6', 'K7']),
        ],
        alt={'K1': ['2-2-1', '2-2-2', '2-1-2'], 'K2': ['2-2-3', '2-2-4', '2-3-2', '2-3-3'], 'K3': ['1-3-1', '1-3-2', '1-4-1', '1-4-2'],
             'K4': ['2-1-1', '2-1-3', '2-4-1', '2-4-2', '2-4-3', '3-1-5'], 'K5': ['2-5-1', '2-5-2', '2-5-3'], 'K6': ['3-3-1', '3-3-2'], 'K7': ['3-3-3'],
             'K8': ['3-4-1', '3-4-2', '3-4-3']},
        rest={},
        uebernommen={'AP1-3-1-4-K10': 'K7-K5'},
        umbenannt={'AP1-2-3': ('Englische Texte', 'Englische Fachtexte lesen und auswerten.')},
        ordnerNeu={'AP1-2': 'Englisch'},
        rang='auto',
        merksatz='Fast die ganze AP1 ist neu gebaut. Nur „Englisch“ hat noch den alten Stand.',
    ),
    'Prüfungstechnik': dict(
        id='AP1-19', titel='Prüfungstechnik und Englisch', basis='82b6d63de98ea022624fde384a61360d7300e226', nach='AP1-18',
        bloecke=[
            ('AP1-19-1', 'Aufgaben richtig lösen', 'Aufgaben genau lesen, Vor- und Nachteile zum Fall finden, englische Texte auswerten.', ['T1', 'T2', 'T3']),
        ],
        alt={'T1': [], 'T2': [], 'T3': ['2-3-1']},
        rest={},
        umbenannt={},
        uebernommen={'AP1-3-3-3-K7': 'T2-K4', 'AP1-2-4-1-K7': 'T2-K4', 'AP1-2-4-1-K6': 'T2-K2', 'AP1-3-2-2-K6': 'T3-K2', 'AP1-3-2-2-K7': 'T3-K2'},
        rang='auto',
        merksatz='Zuerst lernst du, wie man Aufgaben richtig liest. Danach stehen vorn die Themen, die seit 2025 viele Punkte gebracht haben.',
        vorn=['T1'],  # hat keine eigenen Punkte, hilft aber in jeder Aufgabe
        prioHinweis={'T1': 'Eigene Aufgaben gibt es dazu nicht, du brauchst es aber in jeder Aufgabe.'},
    ),
    'Zusatz': dict(
        id='AP1-20', titel='Könnte auch drankommen', basis='6f5bd8be31c4ebf75fc705dc1a5b54ce5dc783fc', nach='AP1-19',
        bloecke=[
            ('AP1-20-1', 'Für neue Fragen', 'Noch nie gefragt, aber gut möglich. Lern das erst, wenn die 59 Themen davor sitzen.', ['Z1', 'Z2', 'Z3']),
        ],
        alt={'Z1': [], 'Z2': [], 'Z3': []},
        rest={},
        umbenannt={},
        uebernommen={'AP1-3-1-3-K14': 'Z1-K3', 'AP1-3-1-6-K5': 'Z2-K4', 'AP1-3-1-6-Z1': 'Z2-K4', 'AP1-3-4-1-K7': 'Z2-K3', 'AP1-5-1-3-K9': 'Z2-K1',
                     'AP1-7-3-3-K8': 'Z3-K1', 'AP1-7-4-2-Z1': 'Z3-K2', 'AP1-7-4-2-Z2': 'Z3-K2'},
        rang='hinten',  # fertige Reihenfolge bleibt, die neuen Themen kommen ans Ende
        merksatz='Zuerst lernst du, wie man Aufgaben richtig liest. Danach stehen vorn die Themen, die seit 2025 viele Punkte gebracht haben. Ganz hinten steht, was noch nie dran war, aber kommen könnte.',
        prioHinweis={c: 'War noch nie dran, könnte aber kommen. Lern es erst, wenn die 59 Themen davor sitzen.' for c in ('Z1', 'Z2', 'Z3')},
    ),
}
STUFE = {1: 'Wiedergeben', 2: 'Verstehen', 3: 'Anwenden', 4: 'Beurteilen'}
KLASSE = {'Rechnen': 'A', 'Zeichnen': 'A', 'Schreiben': 'A', 'Wissen': 'B'}
KOPF = 'Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).'
aus = {a['id']: a for a in json.load(open(f'{A}/auswertung.json'))}
TA = {t['id']: t for t in json.load(open(f'{A}/teilaufgaben.json'))}
ID = {c: f'{b[0]}-{i + 1}' for B in BEREICHE.values() for b in B['bloecke'] for i, c in enumerate(b[3])}
ID.update(C1='AP1-11-1-1', C2='AP1-11-1-2', C3='AP1-11-1-3', C4='AP1-11-2-1', C5='AP1-11-2-2', C6='AP1-11-2-3', C7='AP1-11-3-1', C8='AP1-11-3-2', C9='AP1-11-3-3')  # gebaut mit bau.py
def auto_rang(gebaut, vorn=()):
    """Reihenfolge der neu gebauten Themen: Punkte seit 2025, dann Punkte davor; was ein Thema voraussetzt (BautAuf), kommt direkt davor"""
    th = {}; exec(open(f'{A}/themen.py', encoding='utf-8').read(), th)
    P = {t[0]: [0, 0] for t in th['TH']}
    for a in aus.values():
        if a['heute'] != 'teil2' and a['thema'] in P:
            P[a['thema']][0 if a['id'][:4] >= '2025' else 1] += TA[a['id']]['punkte']
    folge = []
    def rein(c, davor=()):
        if c in folge or c in davor or ID[c] not in gebaut: return
        m = re.search(r'^BautAuf: (.*)$', open(f'{A}/themen/{c}.md', encoding='utf-8').read(), re.M)
        for v in re.findall(r'\b[A-Z]\d\b', m[1] if m else ''): rein(v, davor + (c,))
        folge.append(c)
    for c in [*vorn, *sorted(P, key=lambda c: (-P[c][0], -P[c][1]))]:
        if c in ID: rein(c)
    return folge
bereich_von = {c: B for B in BEREICHE.values() for b in B['bloecke'] for c in b[3]}
ganz = lambda x: int(x) if x == int(x) else x
_basis = {}


def git(commit, pfad):
    return subprocess.run(['git', '-C', W, 'show', f'{commit}:{pfad}'], capture_output=True, check=True).stdout.decode('utf-8')


def basis(B):
    if B['id'] not in _basis:
        roh = git(B['basis'], 'inhalt/AP1.json')
        _basis[B['id']] = (json.loads(roh), '\r\n' in roh, json.loads(git(B['basis'], 'inhalt/nachschlagewerk.json')))
    return _basis[B['id']]


def alte(c):
    return ['AP1-' + x for x in bereich_von[c]['alt'][c]]


def lies(c):
    t = open(f'{A}/themen/{c}.md', encoding='utf-8').read().replace('\r\n', '\n')
    f = []
    d = dict(c=c, id=ID[c], buch=[], nichtImBuch=[], bautAuf=[], gegen=[], hinweis=None, k=[], notiz=None)
    kopf, _, rest = t.partition('\n## ')
    z = kopf.strip().split('\n')
    d['titel'] = re.sub(r'^#\s*', '', z[0]).strip()
    for l in z[1:]:
        if not l.strip():
            continue
        m = re.match(r'^(Art|Ziel|Kurz|Hinweis|BautAuf|Gegen|Buch|NichtImBuch):\s*(.*)$', l)
        if not m:
            f.append(f'Kopf: Zeile unbekannt: {l[:60]}')
            continue
        k, v = m[1], m[2].strip()
        leer = v in ('', '-')
        if k == 'Buch':
            if not leer:
                b = [x.strip() for x in v.split('|')]
                if len(b) != 5:
                    f.append('Buch: 5 Felder mit | nötig')
                else:
                    d['buch'].append(dict(buch=int(b[0]), abschnitt=b[1], titel=b[2], von=int(b[3]), bis=int(b[4])))
        elif k == 'NichtImBuch':
            d['nichtImBuch'] = [] if leer else [x.strip() for x in v.split(';')]
        elif k in ('BautAuf', 'Gegen'):
            d['bautAuf' if k == 'BautAuf' else 'gegen'] = [ID.get(x, x) for x in re.split(r'[,\s]+', v) if x and x != '-']
        elif k == 'Hinweis':
            d['hinweis'] = None if leer else v
        else:
            d[k.lower()] = v
    for p in re.split(r'\n(?=## )', '## ' + rest):
        if p.startswith('## Lehrnotiz'):
            d['notiz'] = p.split('\n', 1)[1].strip()
            continue
        m = re.match(r'^## (K\d+) – (.+) \(Stufe ([1-4])\)\n', p)
        if not m:
            f.append(f'Abschnitt nicht lesbar: {p[:70]!r}')
            continue
        k = dict(nr=m[1], kurz=m[2].strip(), stufe=int(m[3]), karten=[], vorgegeben=None, satz='', herkunft='')
        kt = re.split(r'\n(?=Karte:\n)', p[m.end():])
        for l in ('Herkunft', 'Satz', 'Vorgegeben'):
            mm = re.search(rf'^{l}:\s*(.+)$', kt[0], re.M)
            if mm:
                k[l.lower()] = mm[1].strip()
        mm = re.search(r'^Erklärung:\n([\s\S]*)$', kt[0], re.M)
        k['erklaerung'] = mm[1].strip() if mm else ''
        k['herkunft'] = [x.strip() for x in k['herkunft'].split(',') if x.strip()]
        for x in kt[1:]:
            mm = re.match(r'^Karte:\nV: ([\s\S]*?)\nH: ?([\s\S]*)$', x.strip())
            if not mm:
                f.append(f"{k['nr']}: Karte nicht lesbar: {x[:60]!r}")
                continue
            k['karten'].append((mm[1].strip(), mm[2].strip()))
        d['k'].append(k)
    return d, f


ZIEL = re.compile(r'^([A-Z]\d-)?K\d+$')


def lies_verbleib(c):
    v, f = {}, []
    for l in open(f'{A}/verbleib/{c}.txt', encoding='utf-8'):
        l = l.strip()
        if not l or l.startswith('#'):
            continue
        m = re.match(r'^(AP1-\d+-\d+-\d+-K\d+)\s*->\s*(.+)$', l)
        if not m:
            f.append(f'Verbleib nicht lesbar: {l[:70]}')
            continue
        ziel, _, grund = m[2].partition('|')
        teile = [x.strip() for x in ziel.split('+')]
        if m[1] in v:
            f.append(f'Verbleib {m[1]} doppelt')
        v[m[1]] = dict(k=[x for x in teile if ZIEL.match(x)], nach='nachschlagen' in teile, grund=grund.strip())
        if [x for x in teile if x != 'nachschlagen' and not ZIEL.match(x)]:
            f.append(f'{m[1]}: Ziel unklar: {ziel}')
        if v[m[1]]['nach'] and not v[m[1]]['grund']:
            f.append(f'{m[1]}: Grund fehlt')
    return v, f


def pruef(c):
    B = bereich_von[c]
    alt = basis(B)[0]['stichpunkte']
    d, f = lies(c)
    v, fv = lies_verbleib(c)
    f += fv
    for x in ('titel', 'art', 'ziel', 'kurz'):
        if not d.get(x):
            f.append(f'{x} fehlt')
    if d.get('art') not in KLASSE:
        f.append('Art: Rechnen, Zeichnen, Schreiben oder Wissen')
    nrs = [k['nr'] for k in d['k']]
    if nrs != [f'K{i + 1}' for i in range(len(nrs))]:
        f.append(f'Aussagen nicht K1…Kn der Reihe nach: {nrs}')
    for k in d['k']:
        w, e = k['nr'], k['erklaerung']
        if not k['satz'].startswith('Du kannst '):
            f.append(f'{w}: Satz muss mit „Du kannst “ beginnen')
        if len(k['kurz']) > 60:
            f.append(f'{w}: Kurztitel über 60 Zeichen')
        if not e:
            f.append(f'{w}: Erklärung fehlt')
        if re.search(r'^#{1,3} |^Karte|^Satz:|^Herkunft:', e, re.M):
            f.append(f'{w}: Steuerzeile in der Erklärung')
        if '\n\n' in e:
            f.append(f'{w}: Leerzeile in der Erklärung')
        if not k['herkunft']:
            f.append(f'{w}: Herkunft fehlt')
        for h in k['herkunft']:
            if h.startswith('beleg:'):
                if h[6:] not in TA:
                    f.append(f'{w}: Beleg {h} gibt es nicht')
            elif not re.match(r'^(katalog:AP1\.\d\d\.\d\d|katalog:ANH\.[a-z0-9-]+|buch:(GS|FS2|FS)-[\d.]+(-S\d+(-\d+)?)?|vermutung)$', h):
                f.append(f'{w}: Herkunft {h} ungültig')
        for a, b in k['karten']:
            if not a or not b:
                f.append(f'{w}: Karte leer')
    n = d['notiz'] or ''
    for x in ('**Aufteilung:**', '**Schon geprüft:**', '**Kerngedanken:**', '**So fragt die IHK:**', '**Fallen:**'):
        if x not in n:
            f.append(f'Lehrnotiz: {x} fehlt')
    bleibt = {f'{s}-{k}' for s, l in B['rest'].items() for k in l}
    soll = {k for s in alte(c) for k, _ in alt[s]['koennen']} - bleibt
    f += [f'Verbleib fehlt: {k}' for k in sorted(soll - set(v))]
    f += [f'Verbleib zu fremdem Thema: {k}' for k in sorted(set(v) - soll)]
    for k, x in v.items():
        for z in x['k']:
            cc, kk = z.split('-') if '-' in z else (c, z)
            if cc not in ID or not re.search(rf'^## {kk} – ', open(f'{A}/themen/{cc}.md', encoding='utf-8').read(), re.M):
                f.append(f'{k} -> {z}: gibt es nicht')
        if not x['k'] and not x['nach']:
            f.append(f'{k}: ohne Ziel')
    return d, v, f


def ziel(c, z):
    if '-' in z:
        c, z = z.split('-')
    return f'{ID[c]}-{z}'


def prompt(ordner, block, titel, zielsatz, koennen, notiz, hinweis, regel):
    teil = []
    for k in koennen:
        vg = f" · in der Prüfung vorgegeben: {k['vorgegeben']}" if k['vorgegeben'] else ''
        teil.append(f"### {k['nr']} – {k['kurz']} (Stufe {k['stufe']} {STUFE[k['stufe']]}{vg})\n{k['satz']}\n\nErklärung:\n{k['erklaerung']}")
    notiz = (f'**Hinweis aus dem Lernplan:** {hinweis}\n\n' if hinweis else '') + notiz
    return (f'{KOPF}\nThema: {ordner} › {block} › {titel}\n\n{regel}\n\n## Stoff: {titel}\n\nZiel: {zielsatz}\n\nDas muss ich können:\n\n'
            + '\n\n'.join(teil) + f'\n\n## Lehrnotiz: {titel}\n\n{notiz}\n')


def dateiname(i, titel):
    return i + ' ' + re.sub(r'[\\/:*?"<>|]', '', titel)[:90].strip() + '.md'


def bauen(name):
    B = BEREICHE[name]
    cs = [c for b in B['bloecke'] for c in b[3]]
    T, V, fehler = {}, {}, []
    for c in cs:
        T[c], V[c], f = pruef(c)
        fehler += [f'{c}: {x}' for x in f]
    if fehler:
        print('\n'.join(fehler))
        sys.exit(1)
    alt, crlf, nach = basis(B)
    d = json.loads(json.dumps(alt))
    nach = list(nach)
    sp = d['stichpunkte']
    um = d.get('umleitung', {})
    reste = json.load(open(f'{A}/reste_{name}.json', encoding='utf-8')) if B['rest'] else {}
    weg = []
    for c in cs:
        for a in alte(c):
            s = alt['stichpunkte'][a]
            saetze = dict(s['koennen'])
            bleibt = B['rest'].get(a, [])
            if not bleibt:
                um[a] = ID[c]
                weg.append(a)
            for k in s['neu']['koennen']:
                if k['id'].split('-')[-1] in bleibt:
                    continue
                x = V[c][k['id']]
                um[k['id']] = ziel(c, x['k'][0]) if x['k'] else ID[c]
                if x['nach']:
                    text = re.sub(r' \(K\d+\)', '', k['erklaerung'] or saetze[k['id']])
                    nach.append(dict(id=k['id'], raum='AP1', titel=k['kurz'], text=text, thema=ID[c], aus=s['titel'], grund=x['grund']))
            if not bleibt:
                for i, k in enumerate(s['neu']['kuer']):
                    nach.append(dict(id=f'{a}-Z{i + 1}', raum='AP1', titel=k.get('kurz') or k['text'][:60], text=k['text'], thema=ID[c], aus=s['titel'],
                                     grund='War schon bisher freiwillig (Kür) und kam in keiner der elf Prüfungen vor.'))
    # Früher Gestrichenes, das dieser Bereich wieder aufnimmt: raus aus dem Nachschlagewerk, Verweis auf die neue Aussage
    for k, z in B.get('uebernommen', {}).items():
        assert any(e['id'] == k for e in nach), k
        nach = [e for e in nach if e['id'] != k]
        um[k] = ziel(None, z)
    for b, c in B.get('bloeckeUm', {}).items():
        um[b] = ID[c]
    # Reste alter Themen: gleiche ID, weniger Aussagen
    for a, l in B['rest'].items():
        s, r = sp[a], reste[a]
        behalten = {f'{a}-{k}' for k in l}
        s['titel'], s['neu']['ziel'], s['neu']['kurz'], s['neu']['hinweis'] = r['titel'], r['ziel'], r['kurz'], r['hinweis']
        s['neu']['buch'] = [b for b in s['neu']['buch'] if b['abschnitt'] in r['buch']]
        if 'nichtImBuch' in r:
            s['neu']['nichtImBuch'] = r['nichtImBuch']
        s['koennen'] = [x for x in s['koennen'] if x[0] in behalten]
        s['neu']['koennen'] = [x for x in s['neu']['koennen'] if x['id'] in behalten]
        # Korrekturen aus der Prüfung: neuer Satz, Ersetzungen in der Erklärung, Karten
        for k, neu in r.get('aussagen', {}).items():
            if 'satz' in neu:
                next(x for x in s['koennen'] if x[0] == f'{a}-{k}')[1] = neu['satz']
            e = next(x for x in s['neu']['koennen'] if x['id'] == f'{a}-{k}')
            for alt_, neu_ in neu.get('erklaerung', []):
                assert e['erklaerung'].count(alt_) == 1, (a, k, alt_)
                e['erklaerung'] = e['erklaerung'].replace(alt_, neu_)
        for i, neu in r.get('karten', {}).items():
            next(x for x in d['karten'] if x['id'] == i).update(neu)
        s['ta'] = [t for t in s['ta'] if aus[t]['thema'] not in cs]
        s['punkte'] = ganz(sum(TA[t]['punkte'] for t in s['ta']))
        s['pruef'] = [p for p in s['pruef'] if any(t.startswith(p[0]) for t in s['ta'])]
    for a in weg:
        del sp[a]
    # Gliederung
    raum = d['raum']
    neuer = dict(id=B['id'], titel=B['titel'], bloecke=[dict(id=b[0], titel=b[1], satz=b[2], sp=[ID[c] for c in b[3]]) for b in B['bloecke']])
    ordner = []
    for o in raum['ordner']:
        for b in o['bloecke']:
            b['sp'] = [i for i in b['sp'] if i in sp]
        o['bloecke'] = [b for b in o['bloecke'] if b['sp']]
        for b in o['bloecke']:
            for i, x in enumerate(b['sp']):
                sp[x]['pos'] = i + 1
        if o['bloecke']:
            ordner.append(o)
        if o['id'] == B['nach']:
            ordner.append(neuer)
    raum['ordner'] = ordner
    altBlock = {}
    for o in ordner:
        for b in o['bloecke']:
            if b['id'] in B['umbenannt']:
                altBlock[b['id']] = b['titel']
                b['titel'], b['satz'] = B['umbenannt'][b['id']]
    altOrdner = {}
    for o in ordner:
        if o['id'] in B.get('ordnerNeu', {}):
            altOrdner[o['id']] = o['titel']
            o['titel'] = B['ordnerNeu'][o['id']]
    raum['merksatz'] = B['merksatz']
    # Neue Themen
    neu, karten = {}, []
    for b in B['bloecke']:
        for pos, c in enumerate(b[3]):
            t, i = T[c], ID[c]
            vor = [alt['stichpunkte'][a] for a in alte(c)]
            ta = [a['id'] for a in aus.values() if a['thema'] == c and a['heute'] != 'teil2']
            ex = sorted({x[:5] for x in ta}, key=lambda e: (e[:4], e[4] != 'F'))
            quer = {}
            for s in vor:
                for r, x in (s.get('quer') or {}).items():
                    quer.setdefault(r, {}).update(x)
            n = dict(ziel=t['ziel'], hinweis=t['hinweis'], kurz=t['kurz'], bautAuf=t['bautAuf'],
                     koennen=[dict(id=f"{i}-{k['nr']}", kurz=k['kurz'], stufe=k['stufe'], herkunft=k['herkunft'], vorgegeben=k['vorgegeben'], erklaerung=k['erklaerung'], karten=len(k['karten']), neu=None) for k in t['k']],
                     kuer=[], buch=t['buch'])
            if t['nichtImBuch']:
                n['nichtImBuch'] = t['nichtImBuch']
            neu[i] = dict(id=i, raum='AP1', ordner=B['id'], block=b[0], pos=pos + 1, titel=t['titel'], art=t['art'],
                          koennen=[[f"{i}-{k['nr']}", k['satz']] for k in t['k']], gewicht=max((s['gewicht'] for s in vor), default=1), klasse=KLASSE[t['art']],
                          punkte=ganz(sum(TA[x]['punkte'] for x in ta)), punkteNeu=ganz(sum(TA[x]['punkte'] for x in ta if x[:4] >= '2025')), rang=0,
                          pruef=[[e, 1 if e >= '2025' else 0.6] for e in ex], ta=ta, quer=quer or None, gegen=t['gegen'], aufgabenWdh=True, neu=n)
            if c in B.get('prioHinweis', {}):
                neu[i]['prioHinweis'] = B['prioHinweis'][c]
            for k in t['k']:
                for j, (vv, h) in enumerate(k['karten']):
                    karten.append(dict(id=f"{i}-{k['nr']}-{j + 1}", sp=i, k=f"{i}-{k['nr']}", v=vv, h=h))
    fertige = {i: s for i, s in sp.items() if s.get('aufgabenWdh')}
    uebrige = {i: s for i, s in sp.items() if not s.get('aufgabenWdh')}
    d['stichpunkte'] = {**fertige, **neu, **uebrige}
    da = {k for s in d['stichpunkte'].values() for k, _ in s['koennen']}
    alteKarten = [k for k in d['karten'] if k['k'] in da]
    d['karten'] = [k for k in alteKarten if k['sp'] in fertige] + karten + [k for k in alteKarten if k['sp'] not in fertige]
    d['umleitung'] = {k: um.get(z, z) for k, z in um.items()}
    # Reihenfolge
    folge = sorted(fertige, key=lambda i: fertige[i]['rang']) + list(neu) if B['rang'] == 'hinten' else [ID.get(x, x) for x in (auto_rang({*fertige, *neu}, B.get('vorn', ())) if B['rang'] == 'auto' else B['rang'])]
    assert sorted(folge) == sorted([*fertige, *neu]), 'rang: jedes neu gebaute Thema genau einmal'
    for i, x in enumerate(folge):
        d['stichpunkte'][x]['rang'] = i + 1
    for i, s in enumerate(sorted(uebrige.values(), key=lambda s: s['rang'])):
        s['rang'] = len(folge) + 1 + i

    def schreib(p, x, cr):
        open(f'{W}/{p}', 'w', encoding='utf-8', newline='\r\n' if cr else '\n').write(json.dumps(x, ensure_ascii=False, indent=2) + '\n')
    schreib('inhalt/AP1.json', d, crlf)
    schreib('inhalt/nachschlagewerk.json', nach, False)
    # Lernprompts
    lp = f'{W}/inhalt/lernprompts/AP1'
    regel = open(f'{lp}/_regelblock.md', encoding='utf-8').read().replace('\r\n', '\n').strip()
    zo = f"{lp}/{B['id'][4:]} {B['titel']}"
    for ort, _, dateien in os.walk(lp):
        for x in dateien:
            i = x.split(' ')[0]
            if ort == zo or i in weg or i in B['rest']:
                os.remove(f'{ort}/{x}')
    os.makedirs(zo, exist_ok=True)
    for b in B['bloecke']:
        for c in b[3]:
            t = T[c]
            open(f"{zo}/{dateiname(ID[c], t['titel'])}", 'w', encoding='utf-8', newline='\n').write(
                prompt(B['titel'], b[1], t['titel'], t['ziel'], t['k'], t['notiz'], t['hinweis'], regel))
    otitel = {o['id']: o['titel'] for o in raum['ordner']}
    btitel = {b['id']: b['titel'] for o in raum['ordner'] for b in o['bloecke']}
    # Umbenannte Ordner: Verzeichnis und Zeile „Thema:“
    for o, vorher in altOrdner.items():
        von, nach_ = f'{lp}/{o[4:]} {vorher}', f'{lp}/{o[4:]} {otitel[o]}'
        if os.path.isdir(von):
            os.rename(von, nach_)
        for x in os.listdir(nach_):
            y = open(f'{nach_}/{x}', encoding='utf-8', newline='').read()
            open(f'{nach_}/{x}', 'w', encoding='utf-8', newline='').write(y.replace(f'\nThema: {vorher} › ', f'\nThema: {otitel[o]} › ', 1))
    # Umbenannte Blöcke: Zeile „Thema:“ in den Prompts, die sonst unverändert bleiben
    for i, s in uebrige.items():
        if s['block'] in altBlock and i not in B['rest']:
            p = next(f'{ort}/{x}' for ort, _, dateien in os.walk(lp) for x in dateien if x.startswith(i + ' '))
            x = open(p, encoding='utf-8', newline='').read()
            vorn, neuerTitel = f" › {altBlock[s['block']]} › ", f" › {btitel[s['block']]} › "
            if vorn in x:
                open(p, 'w', encoding='utf-8', newline='').write(x.replace(vorn, neuerTitel, 1))
    for a in B['rest']:
        s, r = sp[a], reste[a]
        saetze = dict(s['koennen'])
        ks = [dict(nr=k['id'].split('-')[-1], satz=saetze[k['id']], **{x: k.get(x) for x in ('kurz', 'stufe', 'vorgegeben', 'erklaerung')}) for k in s['neu']['koennen']]
        ort = next(o for o in os.listdir(lp) if o.startswith(s['ordner'][4:] + ' '))
        open(f"{lp}/{ort}/{dateiname(a, s['titel'])}", 'w', encoding='utf-8', newline='\n').write(
            prompt(otitel[s['ordner']], btitel[s['block']], s['titel'], s['neu']['ziel'], ks, '\n'.join(r['notiz']), s['neu']['hinweis'], regel))
    print('Themen', len(neu), '· Aussagen', sum(len(t['k']) for t in T.values()), '· Karten', len(karten), '· Nachschlagewerk', len(nach), '· Umleitungen', len(um))


if __name__ == '__main__':
    if sys.argv[1:2] == ['pruef']:
        schlecht = 0
        for c in sys.argv[2:]:
            d, v, f = pruef(c)
            schlecht += len(f)
            print(c, d.get('titel'), '·', len(d['k']), 'Aussagen ·', sum(len(k['karten']) for k in d['k']), 'Karten ·', sum(1 for x in v.values() if x['nach']), 'Nachschlagen', '· OK' if not f else '')
            print(*('  ' + x for x in f), sep='\n', end='\n' if f else '')
        sys.exit(1 if schlecht else 0)
    if sys.argv[1:2] == ['bauen'] and len(sys.argv) == 3:
        bauen(sys.argv[2])
    else:
        print(__doc__)
