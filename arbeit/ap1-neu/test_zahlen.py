#!/usr/bin/env python3
"""Zieht nach dem Einbau eines Bereichs die Anzahlen in den Tests nach (Themen AP1, Themen gesamt, Blöcke, neue Themen).
Aufruf: python3 test_zahlen.py ALT NEU  (Themen der AP1 vorher und nachher). Danach npm test."""
import json, os, re, sys
W = os.environ.get('LERNSTUDIO', '/home/claude/lernstudio-fiae')
alt, neu = int(sys.argv[1]), int(sys.argv[2])
R = [json.load(open(f'{W}/inhalt/{r}.json', encoding='utf-8')) for r in ('AP1', 'PB1', 'PB2', 'WISO')]
sp = sum(len(r['stichpunkte']) for r in R); bl = sum(len(o['bloecke']) for r in R for o in r['raum']['ordner'])
fertig = sum(1 for s in R[0]['stichpunkte'].values() if s.get('aufgabenWdh'))
assert len(R[0]['stichpunkte']) == neu
ges = sp - neu + alt
def in_datei(f, regeln):
    p = f'{W}/tests/{f}'; t = open(p, encoding='utf-8', newline='').read()
    for a, b in regeln:
        t, n = re.subn(a, b, t); assert n, (f, a)
    open(p, 'w', encoding='utf-8', newline='').write(t)
in_datei('hinweis.test.mjs', [(rf"\['AP1', {alt},", f"['AP1', {neu},")])
in_datei('lernprompt-neu.test.mjs', [(rf'ap1\.length, {alt}\)', f'ap1.length, {neu})')])
in_datei('lernstand.test.mjs', [(r'\d+ Blöcke, \d+ Stichpunkte', f'{bl} Blöcke, {sp} Stichpunkte'), (r'bloecke\.size, \d+', f'bloecke.size, {bl}'), (r'index\.sp\.size, \d+', f'index.sp.size, {sp}'),
                                (rf't\.offen, {alt}\)', f't.offen, {neu})'), (r't\.jeWoche, \d+', f't.jeWoche, {-(-neu // 10)}')])
in_datei('regelblock.test.mjs', [(rf"\['AP1', {alt},", f"['AP1', {neu},"), (rf'length, {ges}\)', f'length, {sp})'), (rf'\[true, {alt}, ', f'[true, {neu}, '), (rf'{alt - 1} von {alt} Prompts', f'{neu - 1} von {neu} Prompts')])
in_datei('wichtigkeit.test.mjs', [(r'neue\.length, \d+\)', f'neue.length, {fertig})')])
print('AP1', neu, '· gesamt', sp, '· Blöcke', bl, '· neu gebaut', fertig)
