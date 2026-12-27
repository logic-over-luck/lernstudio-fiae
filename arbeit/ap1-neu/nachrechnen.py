#!/usr/bin/env python3
"""Rechnet jede Gleichung in Texten nach: „570 € ÷ 0,95 = 600 €“, „3 × 16 = 48 Bit“, auch Ketten „a = b = c“.

Aufruf: python3 nachrechnen.py themen/R1.md …      (Themen-Quelltexte)
        python3 nachrechnen.py --tsv datei.tsv     (Zeilen „Stelle<TAB>Text“, z. B. Lösungen der Aufgaben)
Meldet, was nicht aufgeht, und zählt, was geprüft wurde. Rundungen sind erlaubt (letzte gezeigte Stelle)."""
import re, sys

ZAHL = r'\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?'
HOCH = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789')
EINHEIT = r'(?:[ \u00a0]?(?:€|Euro|Cent|Bit/s|Byte/s|Mbit/s|MBit/s|Gbit/s|kbit/s|Mbps|MB/s|Bit|Byte|KiB|MiB|GiB|TiB|kB|MB|GB|TB|kWh|kW|Wh|W|V|mA|A|h|s|min|Hz|GHz|MHz|cm|m|Zoll|dpi|Pixel|Punkte|Punkt|Fotos|Stunden|Stunde|Tage|Monate|Monat|Jahre|Jahr|Wochen|Personen|Lizenzen|Stück|Raten|Bilder|Sekunden|Minuten|Nutzer|Arbeitstage|Geräte|Kameras|Seiten|Messwerte|Plätze|Farben|Werte)(?![\w]))?'


def z(t):
    return float(t.replace('.', '').replace(',', '.'))


def stellen(t):
    return len(t.split(',')[1]) if ',' in t else 0


TERM = rf'\(?(?:{ZAHL})(?:[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?(?:[ \u00a0]?%)?{EINHEIT}\)?'
KETTE = re.compile(rf'({TERM}(?:\s*[×·÷/+−]\s*{TERM})*)((?:\s*(?:=|≈)\s*{TERM}(?:\s*[×·÷/+−]\s*{TERM})*)+)')


def wert(t):
    t = re.sub(rf'({ZAHL})([⁰¹²³⁴⁵⁶⁷⁸⁹]+)', lambda m: f'({z(m[1])}**{m[2].translate(HOCH)})', t)
    t = re.sub(rf'(?<![\d.*(])({ZAHL})[ \u00a0]?%', lambda m: f'({z(m[1])}/100)', t)
    raus = ''
    t = re.sub(r'(?:Bit|Byte|Mbit|MBit|Gbit)/s', '', t)
    for m in re.finditer(rf'\([\d.]+\*\*\d+\)|\([\d.]+/100\)|{ZAHL}|[×·÷/+−()]', t):
        s = m[0]
        if s[0] == '(' and len(s) > 1:
            raus += s
        elif re.fullmatch(ZAHL, s):
            raus += str(z(s))
        else:
            raus += {'×': '*', '·': '*', '÷': '/', '−': '-'}.get(s, s)
    if raus.count('(') != raus.count(')'):
        raus = raus.replace('(', '').replace(')', '') if '**' not in raus else raus
    return eval(raus, {'__builtins__': {}})


FAKTOR = {1, 100, 1000, 1024, 8, 60, 3600, 12, 1e6, 1e9, 1024 ** 2, 1024 ** 3, 1024 ** 4, 230}


def pruefe(stelle, text, stat):
    text = re.sub(r'(%) (?:von|des|der) (?=\(?\d)', r'\1 × ', text.replace('**', '').replace('\u202f', ' '))
    # Zeile beginnt mit einem Rechenzeichen („- ÷ 8 = 40.000 Byte“): weiter mit dem Ergebnis der Zeile davor
    zeile = re.match(r'\s*(?:[-–] )?[×÷]', text)
    letzter = stat.get('letzter') if zeile else None
    for m in KETTE.finditer(text):
        teile = [m[1]] + [x.strip() for x in re.split(r'=|≈', m[2]) if x.strip()]
        # „570 × 2 = 1.140, ÷ 12 = 95“: Beginnt es mit einem Rechenzeichen, geht es mit dem Ergebnis davor weiter
        vor = re.search(r'([×÷·+−])\s*$', text[:m.start()])
        try:
            if vor and re.search(r'(^|^[-–] |[,;.)] |\d )$', text[:vor.start()]):
                davor = re.findall(rf'(?:{ZAHL})(?![\d%])', text[:vor.start()])
                start = letzter if letzter is not None else (z(davor[-1]) if davor else None)
                if start is not None:
                    teile[0] = f'{format(start, ".10f").rstrip("0").rstrip(".").replace(".", ",")} {vor[1]} {teile[0]}'
            w = [wert(x) for x in teile]
            letzter = stat['letzter'] = w[-1]
        except Exception as e:  # nicht lesbar: zeigen, nicht verschweigen
            stat['unlesbar'].append((stelle, m[0], str(e)))
            continue
        for a, b, tb in zip(w, w[1:], teile[1:]):
            zahlen = re.findall(ZAHL, tb)
            tol = 0.5 * 10 ** -stellen(zahlen[-1]) + 1e-9
            stat['n'] += 1
            if abs(a - b) <= tol * (1 if len(zahlen) == 1 else 20):
                continue
            if any(abs(a * f - b) <= tol or abs(a / f - b) <= tol for f in FAKTOR):
                stat['einheit'].append((stelle, m[0].strip()))
                continue
            stat['falsch'].append((stelle, m[0].strip(), a, b))


if __name__ == '__main__':
    stat = dict(n=0, falsch=[], einheit=[], unlesbar=[])
    args = sys.argv[1:]
    if args[:1] == ['--tsv']:
        for l in open(args[1], encoding='utf-8'):
            s, _, t = l.rstrip('\n').partition('\t')
            pruefe(s, t, stat)
    else:
        for p in args:
            for i, l in enumerate(open(p, encoding='utf-8'), 1):
                pruefe(f'{p}:{i}', l, stat)
    print('geprüft', stat['n'], '· anders', len(stat['falsch']), '· nur mit Einheitenwechsel', len(stat['einheit']), '· unlesbar', len(stat['unlesbar']))
    for x in stat['falsch'] + stat['unlesbar']:
        print('?', *x, sep=' | ')
    if '-v' in args:
        for x in stat['einheit']:
            print('Einheit', *x, sep=' | ')
