"""Schreibt pruefung/<C>.md (Wortlaut der echten Aufgaben mit Musterlösung) und alt/<C>.md (alter Stoff der App), dazu
alt/<C>_kurz.md ohne Lehrnotizen. Aufruf im Ordner dieser Datei: python3 quellen.py R1 R2 …
Prüfungen und Katalog liegen auf Sebastians PC und müssen erst nach U kopiert werden. pruefung/, alt/ und uebungen/ NIE ins Repo."""
import json,re,subprocess,sys
import os
U=os.environ.get('PRUEFUNGEN','/mnt/user-data/uploads/pruefungen/ap1/')  # Ordner mit 2021H_AP1.md usw.
W='/home/claude/lernstudio-fiae'
aus=json.load(open('auswertung.json')); ta={t['id']:t for t in json.load(open('teilaufgaben.json'))}
th={}; exec(open('themen.py').read(),th)
ALT={t[0]:['AP1-'+x for x in t[5]] for t in th['TH']}
soll={}; c=None
for l in open('soll.txt',encoding='utf-8'):
    m=re.match(r'^## (\w+)',l)
    if m: c=m[1]; soll[c]=[]; continue
    if '|' in l: soll[c].append([x.strip() for x in l.split('|')])
def lang(k):
    m=re.match(r'^(\d\d)([FH])A(\d)(\w*)$',k)
    return f'20{m[1]}{m[2]}-A{m[3]}'+(f'-{m[4]}' if m[4] else '') if m else None
cache={}
def abschnitte(ex):
    if ex in cache: return cache[ex]
    t=open(f'{U}{ex}_AP1.md',encoding='utf-8').read().replace('\r\n','\n')
    teile=re.split(r'\n(?=#{1,4} )',t); d={}
    for p in teile:
        m=re.match(r'^(#{1,4}) (20\d\d[FH]-A\d(?:-\w+)?)',p)
        if m: d[m[2]]=p
        elif p.startswith('# Ausgangssituation'): d['sit']=p
    cache[ex]=d; return d
def eltern(i):
    ex,a,*r=i.split('-'); l=[f'{ex}-{a}']
    if r:
        for n in range(1,len(r[0])): l.append(f'{ex}-{a}-{r[0][:n]}')
    return l
import os
for x in ('pruefung','alt'): os.makedirs(x,exist_ok=True)
for r in sys.argv[1:]:
    eigen=[a['id'] for a in aus if a['thema']==r and a['heute']!='teil2']
    fremd=[]
    for z in soll[r]:
        for k in z[1].split():
            i=lang(k)
            if i and i not in eigen and i not in fremd:
                assert i in ta,i
                fremd.append(i)
    o=[f'# Echte Prüfungsaufgaben zu {r}\n','Eigene Aufgaben des Themas: '+', '.join(f"{i} ({ta[i]['punkte']:g} P)" for i in eigen),'Weitere Fundstellen aus anderen Themen (nur teilweise nötig): '+(', '.join(f"{i} ({ta[i]['punkte']:g} P)" for i in fremd) or '–')+'\n']
    gezeigt=set()
    for i in sorted(eigen+fremd):
        d=abschnitte(i[:5])
        if i[:5] not in gezeigt: gezeigt.add(i[:5]); o.append(f'\n\n==================== {i[:5]} ====================\n'+d.get('sit','').strip())
        for e in eltern(i):
            if e in d and e not in gezeigt: gezeigt.add(e); o.append('\n'+d[e].strip())
        # Vorgänger, von denen die Aufgabe abhängt
        if i in gezeigt: continue
        t=d[i]; m=re.search(r'abhängig_von: *(.+)',t)
        for v in re.findall(r'20\d\d[FH]-A\d-\w+',m[1] if m else ''):
            if v not in gezeigt and v not in eigen+fremd and v in d: gezeigt.add(v); o.append(f'\n(Vorgängeraufgabe, gehört zu einem anderen Thema)\n'+d[v].strip())
        gezeigt.add(i); o.append(('\n(aus einem anderen Thema)\n' if i in fremd else '\n')+t.strip())
    open(f'pruefung/{r}.md','w').write('\n'.join(o)+'\n')
    # alter Stoff
    ap=json.loads(subprocess.run(['git','-C',W,'show','HEAD:inhalt/AP1.json'],capture_output=True,check=True).stdout)
    lp={}
    ls=subprocess.run(['git','-C',W,'ls-tree','-r','--name-only','-z','HEAD','inhalt/lernprompts/AP1'],capture_output=True).stdout.decode().split('\0')
    o=[f'# Alter Stoff zu {r}\n']; kurz=list(o); weg=0
    for sid in ALT[r]:
        s=ap['stichpunkte'][sid]; n=s['neu']; ks={}
        for k in ap['karten']:
            if k['sp']==sid: ks.setdefault(k['k'],[]).append(k)
        o.append(f"\n# {sid} {s['titel']} (Art {s['art']}, Klasse {s['klasse']}, {s['punkte']} P, gewicht {s['gewicht']})\nZiel: {n['ziel']}\nKurz: {n['kurz']}\nHinweis: {n['hinweis']}\nBautAuf: {n['bautAuf']} Gegen: {s.get('gegen')} Quer: {s.get('quer')}\nBuch: {n.get('buch')} NichtImBuch: {n.get('nichtImBuch')}")
        saetze=dict(s['koennen'])
        for k in n['koennen']:
            o.append(f"\n## {k['id']} – {k['kurz']} (Stufe {k['stufe']}; Herkunft {', '.join(k['herkunft'])}; vorgegeben {k.get('vorgegeben')})\n{saetze[k['id']]}\nErklärung:\n{k['erklaerung']}")
            for x in ks.get(k['id'],[]): o.append(f"KARTE V: {x['v']}\n      H: {x['h']}")
        for i,k in enumerate(n['kuer']): o.append(f"\n## KÜR {i+1} {k.get('kurz')}\n{k['text']}")
        kurz+=o[len(kurz)+weg:]; weg+=1   # alles außer der Lehrnotiz
        f=next(x for x in ls if f'/{sid} ' in x); t=subprocess.run(['git','-C',W,'show',f'HEAD:{f}'],capture_output=True).stdout.decode().replace('\r\n','\n')
        o.append('\n## LEHRNOTIZ\n'+t.split('## Lehrnotiz',1)[1])
    open(f'alt/{r}.md','w').write('\n'.join(o)+'\n'); open(f'alt/{r}_kurz.md','w').write('\n'.join(kurz)+'\n')
    print(r,len(eigen),len(fremd),ALT[r])
