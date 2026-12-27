#!/usr/bin/env python3
"""Baut aus themen/<C>.md und verbleib/<C>.txt die App-Dateien des neuen Bereichs „Code und Daten“.
   bau.py pruef C1 [C2 …]  nur prüfen          bau.py  alles bauen (inhalt/AP1.json, Lernprompts, nachschlagewerk.json)
Grundlage ist immer der Stand von main, mehrfaches Bauen ist also unschädlich."""
import json,re,subprocess,sys,os,shutil
A=os.path.dirname(os.path.abspath(__file__)); W=os.environ.get('LERNSTUDIO','/home/claude/lernstudio-fiae')
ORDNER=('AP1-11','Code und Daten')
BLOECKE=[('AP1-11-1','Code lesen und verstehen','Code Schritt für Schritt durchspielen, erklären und Fehler finden – und das Wissen über Programmiersprachen dazu.',['C1','C2','C3']),
 ('AP1-11-2','UML-Diagramme','Anwendungsfall-, Klassen- und Aktivitätsdiagramm nach einem Text ergänzen oder zeichnen.',['C4','C5','C6']),
 ('AP1-11-3','Datenbank und Bildschirmmaske','ER-Modelle ergänzen, Schlüssel und Datentypen erklären, Masken entwerfen.',['C7','C8','C9'])]
ID={c:f'{b[0]}-{i+1}' for b in BLOECKE for i,c in enumerate(b[3])}
RANG=['C1','C7','C8','C2','C6','C3','C4','C5','C9']      # nach Punkten seit 2025; C3 (Klasse, Attribut, Methode) vor C5
ALT={'C1':['8-2-1','8-2-3','8-2-5','8-2-6'],'C2':['8-2-2','8-2-4'],'C3':['8-1-1','8-1-2','8-1-3'],'C4':['8-3-1'],'C5':['8-3-2'],
     'C6':['8-3-3','8-4-4'],'C7':['8-4-1'],'C8':['8-4-2','8-4-5'],'C9':['8-4-3']}
ALT={c:['AP1-'+x for x in l] for c,l in ALT.items()}
KLASSE={'Rechnen':'A','Zeichnen':'A','Schreiben':'A','Wissen':'B'}
STUFE={1:'Wiedergeben',2:'Verstehen',3:'Anwenden',4:'Beurteilen'}
NICHT_ZAEHLEN=set()
aus={a['id']:a for a in json.load(open(f'{A}/auswertung.json'))}; TA={t['id']:t for t in json.load(open(f'{A}/teilaufgaben.json'))}
main=lambda p: subprocess.run(['git','-C',W,'show',f'main:{p}'],capture_output=True,check=True).stdout.decode('utf-8')
roh=main('inhalt/AP1.json'); CR='\r\n' in roh; basis=json.loads(roh)
altK={kid:(sid,i) for sid,s in basis['stichpunkte'].items() for i,(kid,_) in enumerate(s['koennen'])}

def lies(c):
    t=open(f'{A}/themen/{c}.md',encoding='utf-8').read().replace('\r\n','\n'); f=[]
    d=dict(c=c,id=ID[c],buch=[],nichtImBuch=[],bautAuf=[],gegen=[],hinweis=None,k=[])
    kopf,_,rest=t.partition('\n## '); rest='## '+rest
    z=kopf.strip().split('\n'); d['titel']=re.sub(r'^#\s*','',z[0]).strip()
    for l in z[1:]:
        if not l.strip(): continue
        m=re.match(r'^(Art|Ziel|Kurz|Hinweis|BautAuf|Gegen|Buch|NichtImBuch):\s*(.*)$',l)
        if not m: f.append(f'Kopf: Zeile unbekannt: {l[:60]}'); continue
        k,v=m[1],m[2].strip()
        if k=='Buch':
            if v and v!='-':
                b=[x.strip() for x in v.split('|')]
                if len(b)!=5: f.append('Buch: 5 Felder mit | nötig')
                else: d['buch'].append(dict(buch=int(b[0]),abschnitt=b[1],titel=b[2],von=int(b[3]),bis=int(b[4])))
        elif k=='NichtImBuch': d['nichtImBuch']=[] if v in('','-') else [x.strip() for x in v.split(';')]
        elif k in('BautAuf','Gegen'): d['bautAuf' if k=='BautAuf' else 'gegen']=[ID.get(x,x) for x in re.split(r'[,\s]+',v) if x and x!='-']
        elif k=='Hinweis': d['hinweis']=None if v in('','-') else v
        else: d[k.lower()]=v
    teile=re.split(r'\n(?=## )',rest)
    d['notiz']=None
    for p in teile:
        if p.startswith('## Lehrnotiz'): d['notiz']=p.split('\n',1)[1].strip(); continue
        m=re.match(r'^## (K\d+) – (.+) \(Stufe ([1-4])\)\n',p)
        if not m: f.append(f'Abschnitt nicht lesbar: {p[:70]!r}'); continue
        k=dict(nr=m[1],kurz=m[2].strip(),stufe=int(m[3]),karten=[],vorgegeben=None); r=p[m.end():]
        kt=re.split(r'\n(?=Karte:\n)',r); kopfteil=kt[0]
        for l in ('Herkunft','Satz','Vorgegeben'):
            mm=re.search(rf'^{l}:\s*(.+)$',kopfteil,re.M)
            if mm: k[l.lower()]=mm[1].strip()
        mm=re.search(r'^Erklärung:\n([\s\S]*)$',kopfteil,re.M)
        k['erklaerung']=mm[1].strip() if mm else ''
        k['herkunft']=[x.strip() for x in k.get('herkunft','').split(',') if x.strip()]
        for x in kt[1:]:
            mm=re.match(r'^Karte:\nV: ([\s\S]*?)\nH: ?([\s\S]*)$',x.strip())
            if not mm: f.append(f'{k["nr"]}: Karte nicht lesbar: {x[:60]!r}'); continue
            k['karten'].append((mm[1].strip(),mm[2].strip()))
        d['k'].append(k)
    return d,f

def lies_verbleib(c):
    v,f={},[]
    for l in open(f'{A}/verbleib/{c}.txt',encoding='utf-8'):
        l=l.strip()
        if not l or l.startswith('#'): continue
        m=re.match(r'^(AP1-8-\d-\d-K\d+)\s*->\s*(.+)$',l)
        if not m: f.append(f'Verbleib nicht lesbar: {l[:70]}'); continue
        ziel,_,grund=m[2].partition('|'); teile=[x.strip() for x in ziel.split('+')]
        if m[1] in v: f.append(f'Verbleib {m[1]} doppelt')
        v[m[1]]=dict(k=[x for x in teile if re.match(r'^(C\d-)?K\d+$',x)],nach='nachschlagen' in teile,grund=grund.strip())
        if [x for x in teile if x!='nachschlagen' and not re.match(r'^(C\d-)?K\d+$',x)]: f.append(f'{m[1]}: Ziel unklar: {ziel}')
        if v[m[1]]['nach'] and not v[m[1]]['grund']: f.append(f'{m[1]}: Grund fehlt')
    return v,f

STUB=os.environ.get('BAU_STUB')
def platzhalter(c):
    return dict(c=c,id=ID[c],titel=f'Platzhalter {c}',art='Zeichnen' if c in('C4','C5','C6','C9') else 'Wissen' if c in('C3','C8') else 'Rechnen',ziel='Platzhalter',kurz='Platzhalter',hinweis=None,bautAuf=[],gegen=[],buch=[],nichtImBuch=[],notiz='Platzhalter',k=[dict(nr=f'K{i}',kurz='Platzhalter',stufe=2,satz='Du kannst Platzhalter lesen.',erklaerung='Platzhalter',herkunft=['vermutung'],vorgegeben=None,karten=[]) for i in range(1,10)]),{k:dict(k=['K1'],nach=False,grund='') for s in ALT[c] for k,_ in basis['stichpunkte'][s]['koennen']},[]
def pruef(c):
    if STUB and not (os.path.exists(f'{A}/themen/{c}.md') and os.path.exists(f'{A}/verbleib/{c}.txt')): return platzhalter(c)
    d,f=lies(c); v,fv=lies_verbleib(c); f+=fv
    for x in('titel','art','ziel','kurz'):
        if not d.get(x): f.append(f'{x} fehlt')
    if d.get('art') not in KLASSE: f.append('Art: Rechnen, Zeichnen, Schreiben oder Wissen')
    nrs=[k['nr'] for k in d['k']]
    if nrs!=[f'K{i+1}' for i in range(len(nrs))]: f.append(f'Aussagen nicht K1…Kn der Reihe nach: {nrs}')
    for k in d['k']:
        w=k['nr']
        if not k.get('satz','').startswith('Du kannst '): f.append(f'{w}: Satz muss mit „Du kannst “ beginnen')
        if len(k['kurz'])>60: f.append(f'{w}: Kurztitel über 60 Zeichen')
        if not k['erklaerung']: f.append(f'{w}: Erklärung fehlt')
        if re.search(r'^#{1,3} |^Karte|^Satz:|^Herkunft:',k['erklaerung'],re.M): f.append(f'{w}: Steuerzeile in der Erklärung')
        if re.search(r'\n\n',k['erklaerung']): f.append(f'{w}: Leerzeile in der Erklärung')
        if not k['herkunft']: f.append(f'{w}: Herkunft fehlt')
        for h in k['herkunft']:
            if h.startswith('beleg:'):
                if h[6:] not in TA: f.append(f'{w}: Beleg {h} gibt es nicht')
            elif not re.match(r'^(katalog:AP1\.\d\d\.\d\d|katalog:ANH\.[a-z0-9-]+|buch:(GS|FS2|FS)-[\d.]+(-S\d+(-\d+)?)?|vermutung)$',h): f.append(f'{w}: Herkunft {h} ungültig')
        for a,b in k['karten']:
            if not a or not b: f.append(f'{w}: Karte leer')
    n=d['notiz'] or ''
    for x in('**Aufteilung:**','**Schon geprüft:**','**Kerngedanken:**','**So fragt die IHK:**','**Fallen:**'):
        if x not in n: f.append(f'Lehrnotiz: {x} fehlt')
    soll={k for s in ALT[c] for k,_ in basis['stichpunkte'][s]['koennen']}
    for k in sorted(soll-set(v)): f.append(f'Verbleib fehlt: {k}')
    for k in sorted(set(v)-soll): f.append(f'Verbleib zu fremdem Thema: {k}')
    for k,x in v.items():
        for z in x['k']:
            if '-' not in z and z not in nrs: f.append(f'{k} -> {z}: gibt es nicht')
        if not x['k'] and not x['nach']: f.append(f'{k}: ohne Ziel')
    return d,v,f

def ziel(c,z):
    if '-' in z: c,z=z.split('-')
    return f'{ID[c]}-{z}'
def bauen():
    T={};V={};fehler=[]
    for c in ID:
        d,v,f=pruef(c); T[c]=d; V[c]=v; fehler+=[f'{c}: {x}' for x in f]
    if fehler: print('\n'.join(fehler)); sys.exit(1)
    d=json.loads(roh); raum=d['raum']; sp=d['stichpunkte']; altSp=[i for i in sp if i.startswith('AP1-8-')]
    um={}; nach=[]
    for c in ID:
        for a in ALT[c]:
            um[a]=ID[c]; s=basis['stichpunkte'][a]; saetze=dict(s['koennen'])
            for k in s['neu']['koennen']:
                x=V[c][k['id']]; um[k['id']]=ziel(c,x['k'][0]) if x['k'] else ID[c]
                if x['nach']:
                    nach.append(dict(id=k['id'],raum='AP1',titel=k['kurz'],text=k['erklaerung'] or saetze[k['id']],thema=ID[c],aus=s['titel'],grund=x['grund']))
            for i,k in enumerate(s['neu']['kuer']):
                nach.append(dict(id=f'{a}-Z{i+1}',raum='AP1',titel=k.get('kurz') or k['text'][:60],text=k['text'],thema=ID[c],aus=s['titel'],grund='War schon bisher freiwillig (Kür) und kam in keiner der elf Prüfungen vor.'))
    ord0=dict(id=ORDNER[0],titel=ORDNER[1],bloecke=[dict(id=b[0],titel=b[1],satz=b[2],sp=[ID[c] for c in b[3]]) for b in BLOECKE])
    raum['ordner']=[ord0]+[o for o in raum['ordner'] if o['id']!='AP1-8']
    for i in altSp: del sp[i]
    rest=sorted(sp.values(),key=lambda s:s['rang'])
    for i,s in enumerate(rest): s['rang']=len(RANG)+1+i
    neu={}; karten=[]
    for b in BLOECKE:
        for pos,c in enumerate(b[3]):
            t=T[c]; i=ID[c]; vor=[basis['stichpunkte'][a] for a in ALT[c]]
            ta=[a['id'] for a in aus.values() if a['thema']==c and a['heute']!='teil2' and a['id'] not in NICHT_ZAEHLEN]
            ex=sorted({x[:5] for x in ta},key=lambda e:(e[:4],e[4]!='F'))
            quer={}
            for s in vor:
                for r,x in (s.get('quer') or {}).items(): quer.setdefault(r,{}).update(x)
            kl=KLASSE[t['art']]; pkt=sum(TA[x]['punkte'] for x in ta); pkt=int(pkt) if pkt==int(pkt) else pkt
            n=dict(ziel=t['ziel'],hinweis=t['hinweis'],kurz=t['kurz'],bautAuf=t['bautAuf'],
              koennen=[dict(id=f"{i}-{k['nr']}",kurz=k['kurz'],stufe=k['stufe'],herkunft=k['herkunft'],vorgegeben=k['vorgegeben'],erklaerung=k['erklaerung'],karten=len(k['karten']),neu=None) for k in t['k']],kuer=[],buch=t['buch'])
            if t['nichtImBuch']: n['nichtImBuch']=t['nichtImBuch']
            neu[i]=dict(id=i,raum='AP1',ordner=ORDNER[0],block=b[0],pos=pos+1,titel=t['titel'],art=t['art'],koennen=[[f"{i}-{k['nr']}",k['satz']] for k in t['k']],
              gewicht=max(s['gewicht'] for s in vor),klasse=kl,punkte=pkt,punkteNeu=(lambda x:int(x) if x==int(x) else x)(sum(TA[x]['punkte'] for x in ta if x[:4]>='2025')),rang=RANG.index(c)+1,pruef=[[e,1 if e>='2025' else 0.6] for e in ex],ta=ta,quer=quer or None,
              gegen=t['gegen'],aufgabenWdh=True,neu=n)
            for k in t['k']:
                for j,(vv,h) in enumerate(k['karten']): karten.append(dict(id=f"{i}-{k['nr']}-{j+1}",sp=i,k=f"{i}-{k['nr']}",v=vv,h=h))
    d['stichpunkte']={**neu,**sp}; d['karten']=karten+[k for k in d['karten'] if not k['sp'].startswith('AP1-8-')]
    d['umleitung']=um
    d['raum']['merksatz']=MERKSATZ
    schreib=lambda p,x,cr: open(f'{W}/{p}','w',encoding='utf-8',newline='\r\n' if cr else '\n').write(json.dumps(x,ensure_ascii=False,indent=2)+'\n')
    schreib('inhalt/AP1.json',d,CR); schreib('inhalt/nachschlagewerk.json',nach,False)
    lp=f'{W}/inhalt/lernprompts/AP1'
    for o in os.listdir(lp):
        if o.startswith('8 ') or o.startswith('11 '): shutil.rmtree(f'{lp}/{o}')
    regel=open(f'{lp}/_regelblock.md',encoding='utf-8').read().replace('\r\n','\n').strip()
    kopf1=next(l for l in main('inhalt/lernprompts/AP1/1 Projektarbeit im Betrieb/'+DATEI1).replace('\r\n','\n').split('\n') if l.strip()) if DATEI1 else KOPF
    zo=f'{lp}/{ORDNER[0][4:]} {ORDNER[1]}'; os.makedirs(zo)
    for b in BLOECKE:
        for c in b[3]:
            t=T[c]; teil=[]
            for k in t['k']:
                vg=f" · in der Prüfung vorgegeben: {k['vorgegeben']}" if k['vorgegeben'] else ''
                teil.append(f"### {k['nr']} – {k['kurz']} (Stufe {k['stufe']} {STUFE[k['stufe']]}{vg})\n{k['satz']}\n\nErklärung:\n{k['erklaerung']}")
            notiz=(f"**Hinweis aus dem Lernplan:** {t['hinweis']}\n\n" if t['hinweis'] else '')+t['notiz']
            text=f"{kopf1}\nThema: {ORDNER[1]} › {b[1]} › {t['titel']}\n\n{regel}\n\n## Stoff: {t['titel']}\n\nZiel: {t['ziel']}\n\nDas muss ich können:\n\n"+'\n\n'.join(teil)+f"\n\n## Lehrnotiz: {t['titel']}\n\n{notiz}\n"
            name=re.sub(r'[\\/:*?"<>|]','',t['titel'])[:90].strip()
            open(f'{zo}/{ID[c]} {name}.md','w',encoding='utf-8',newline='\n').write(text)
    print('Themen',len(neu),'Aussagen',sum(len(t['k']) for t in T.values()),'Karten',len(karten),'Nachschlagewerk',len(nach),'Umleitungen',len(um))
KOPF='Ich bereite mich auf die IHK-Abschlussprüfung Teil 1 (AP1) „Einrichten eines IT-gestützten Arbeitsplatzes“ vor (Umschulung Fachinformatiker Anwendungsentwicklung).'
DATEI1=None
MERKSATZ='„Code und Daten“ ist neu gebaut und steht deshalb vorn. Alle anderen Bereiche haben noch den alten Stand und kommen später dran.'
if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='pruef':
        schlecht=0
        for c in sys.argv[2:]:
            d,v,f=pruef(c); schlecht+=len(f)
            print(c,d.get('titel'),'·',len(d['k']),'Aussagen ·',sum(len(k['karten']) for k in d['k']),'Karten ·',sum(1 for x in v.values() if x['nach']),'Nachschlagen','· OK' if not f else ''); print('\n'.join('  '+x for x in f))
        sys.exit(1 if schlecht else 0)
    sys.exit('Gesperrt: bau.py würde die fertigen Themen überschreiben. Weitere Bereiche baut bau_bereich.py.')
