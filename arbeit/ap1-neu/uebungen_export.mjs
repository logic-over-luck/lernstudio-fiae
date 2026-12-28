// Schreibt je Thema die Übungen der Wiederholung als Text für die Prüfer: erst alle Aufgaben, dann alle Lösungen.
import fs from 'node:fs';
// Aufruf: node uebungen_export.mjs [C1 R3 …]   (Ziel: uebungen/ neben dieser Datei, gehört nicht ins Repo)
const W=process.env.LERNSTUDIO??'/home/claude/lernstudio-fiae/'; const A=new URL('./uebungen/',import.meta.url).pathname;
const { poolFuer } = await import(W+'src/bereiche/trainer/wiederholung.js?'+Date.now());
const ID={C1:'AP1-11-1-1',C2:'AP1-11-1-2',C3:'AP1-11-1-3',C4:'AP1-11-2-1',C5:'AP1-11-2-2',C6:'AP1-11-2-3',C7:'AP1-11-3-1',C8:'AP1-11-3-2',C9:'AP1-11-3-3',
  R1:'AP1-12-1-1',R2:'AP1-12-1-2',R3:'AP1-12-2-1',R4:'AP1-12-2-2',R6:'AP1-12-3-1',R5:'AP1-12-3-2',R7:'AP1-12-3-3',
  D1:'AP1-13-1-1',D2:'AP1-13-1-2',D8:'AP1-13-2-1',D3:'AP1-13-2-2',D6:'AP1-13-2-3',D4:'AP1-13-3-1',D5:'AP1-13-3-2',D7:'AP1-13-3-3',
  N1:'AP1-14-1-1',N2:'AP1-14-1-2',N7:'AP1-14-1-3',N3:'AP1-14-2-1',N4:'AP1-14-2-2',N5:'AP1-14-2-3',N6:'AP1-14-3-1',
  S4:'AP1-16-1-1',S3:'AP1-16-1-2',S1:'AP1-16-2-1',S5:'AP1-16-2-2',S2:'AP1-16-2-3',
  P1:'AP1-15-1-1',P2:'AP1-15-1-2',P3:'AP1-15-2-1',P4:'AP1-15-2-2',P5:'AP1-15-3-1',P6:'AP1-15-3-2'};
// Bereiche mit eigener Aufgabendatei je Thema: direkt lesen, dann geht der Export auch vor dem Einbau
const DATEI={"D1": ["sicherheit/schutzbedarf", "AP1-13-1-1"], "D2": ["sicherheit/anmeldung", "AP1-13-1-2"], "D8": ["sicherheit/haerten", "AP1-13-2-1"], "D3": ["sicherheit/krypto", "AP1-13-2-2"], "D6": ["sicherheit/sicherung", "AP1-13-2-3"], "D4": ["sicherheit/angriffe", "AP1-13-3-1"], "D5": ["sicherheit/unterwegs", "AP1-13-3-2"], "D7": ["sicherheit/datenschutz", "AP1-13-3-3"], "N1": ["netzwerk/osi", "AP1-14-1-1"], "N2": ["netzwerk/netzgeraete", "AP1-14-1-2"], "N7": ["netzwerk/kabel", "AP1-14-1-3"], "N3": ["netzwerk/ipv4", "AP1-14-2-1"], "N4": ["netzwerk/ipv6adressen", "AP1-14-2-2"], "N5": ["netzwerk/dhcparp", "AP1-14-2-3"], "N6": ["netzwerk/netzfehler", "AP1-14-3-1"], "S4": ["software/ki", "AP1-16-1-1"], "S3": ["software/softwarewahl", "AP1-16-1-2"], "S1": ["software/betriebssystem", "AP1-16-2-1"], "S5": ["software/serverdienste", "AP1-16-2-2"], "S2": ["software/konsole", "AP1-16-2-3"], "P1": ["projekt/projektstart", "AP1-15-1-1"], "P2": ["projekt/vorgehen", "AP1-15-1-2"], "P3": ["projekt/netzplanrechnen", "AP1-15-2-1"], "P4": ["projekt/zeitplan", "AP1-15-2-2"], "P5": ["projekt/team", "AP1-15-3-1"], "P6": ["projekt/qualitaet", "AP1-15-3-2"], "H1": ["hardware/pcteile", "AP1-17-1-1"], "H2": ["hardware/datentraeger", "AP1-17-1-2"], "H4": ["hardware/anschluesse", "AP1-17-2-1"], "H3": ["hardware/geraetewahl", "AP1-17-2-2"], "H5": ["hardware/ergonomie", "AP1-17-3-1"], "H6": ["hardware/umwelt", "AP1-17-3-2"], "K1": ["kunde/bedarf", "AP1-18-1-1"], "K2": ["kunde/kundengespraech", "AP1-18-1-2"], "K3": ["kunde/service", "AP1-18-1-3"], "K5": ["kunde/umstellung", "AP1-18-2-1"], "K4": ["kunde/betrieb", "AP1-18-2-2"], "K8": ["kunde/lizenzen", "AP1-18-3-1"], "K6": ["kunde/vertraege", "AP1-18-3-2"], "K7": ["kunde/verzug", "AP1-18-3-3"], "T1": ["pruefungstechnik/operatoren", "AP1-19-1-1"], "T2": ["pruefungstechnik/argumente", "AP1-19-1-2"], "T3": ["pruefungstechnik/englisch", "AP1-19-1-3"]};
fs.mkdirSync(A,{recursive:true});
const tab=(t)=>t?[t.kopf?.join(' | '),...t.zeilen.map(z=>(z.zellen??z).map(x=>x?.feld?`[${x.feld}]`:(x?.text??x)).join(' | '))].filter(Boolean).join('\n'):'';
for(const c of (process.argv.slice(2).length?process.argv.slice(2):Object.keys(ID))){
  const p=DATEI[c]?(await import(W+'src/bereiche/trainer/feste/'+DATEI[c][0]+'.js?'+Date.now())).default.filter(a=>a.k).map(a=>({a})):poolFuer(ID[c]); const o=[`# Übungen zu ${c}: ${p.length} Aufgaben${c[0]==='C'?` (Bilder in uebungen/${c}/, sie zeigen auch die Lösung)`:''}\n`,'# TEIL 1: Aufgaben – erst selbst lösen'];
  for(const {a} of p){ o.push(`\n## ${a.id} · ${a.art} · ${a.titel} · prüft ${a.k.join(', ')} · ${a.raum.join('+')}\n${a.text}`);
    if(a.code) o.push('```\n'+a.code.split('\n').map((z,i)=>String(i+1).padStart(2)+'  '+z).join('\n')+'\n```');
    if(a.netzplan) o.push('Netzplan (Vorgaben im Bild): '+JSON.stringify(a.netzplan)); if(a.buchsen) o.push('Buchsen von vorn im Bild, der Reihe nach 1 bis '+a.buchsen.length+': '+a.buchsen.join(', ')); if(a.gantt) o.push('Gantt-Diagramm (Balken von `verdeckt` fehlen): '+JSON.stringify(a.gantt));
    if(a.tabelle) o.push('Tabelle:\n'+tab(a.tabelle)); if(a.rechenblatt) o.push('Rechenblatt zum Ausfüllen, [x] = Lücke:\n'+tab(a.rechenblatt)); if(a.diagramm) o.push('(mit Diagramm, siehe Bild)'); if(a.vorlage) o.push('(mit Vorlage, siehe Bild)');
    for(const f of a.felder??[]) o.push(`- [${f.id}] ${f.label}${f.optionen?' — Auswahl: '+f.optionen.join(' | '):` — frei (${f.typ}${f.stellen!=null?`, ${f.stellen} Nachkommastellen`:''}${f.einheit?`, ${f.einheit}`:''}${f.toleranz?`, Abweichung bis ${f.toleranz} erlaubt`:''})`}`); }
  o.push('\n\n# TEIL 2: Lösungen');
  for(const {a} of p){ o.push(`\n## Lösung ${a.id}`); for(const f of a.felder??[]) o.push(`- [${f.id}] = ${f.erwartet}${f.erlaubt?' (auch erlaubt: '+f.erlaubt.join(' | ')+')':''}`);
    if(a.loesung) o.push('Erklärung:\n'+a.loesung.map((s,i)=>`${i+1}. ${s}`).join('\n')); if(a.musterTabelle) o.push('Mustertabelle:\n'+tab(a.musterTabelle)); if(a.musterText) o.push('Musterantwort:\n'+a.musterText); if(a.muster) o.push('(Musterlösung als Bild)');
    if(a.pruefliste) o.push('Prüfliste:\n'+a.pruefliste.map(x=>'- '+x).join('\n')); if(a.hinweise) o.push('Hinweis unter der Prüfliste: '+a.hinweise); }
  fs.writeFileSync(A+c+'.md',o.join('\n')+'\n'); console.log(c,p.length,p.map(x=>x.a.id).join(' '));
}
