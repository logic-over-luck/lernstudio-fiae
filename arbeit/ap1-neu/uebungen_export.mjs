// Schreibt je Thema die Übungen der Wiederholung als Text für die Prüfer: erst alle Aufgaben, dann alle Lösungen.
import fs from 'node:fs';
const W='/home/claude/lernstudio-fiae/'; const A='/home/claude/arbeit/uebungen/';
const { poolFuer } = await import(W+'src/bereiche/trainer/wiederholung.js?'+Date.now());
const ID={C1:'AP1-11-1-1',C2:'AP1-11-1-2',C3:'AP1-11-1-3',C4:'AP1-11-2-1',C5:'AP1-11-2-2',C6:'AP1-11-2-3',C7:'AP1-11-3-1',C8:'AP1-11-3-2',C9:'AP1-11-3-3'};
fs.mkdirSync(A,{recursive:true});
const tab=(t)=>t?[t.kopf?.join(' | '),...t.zeilen.map(z=>z.join(' | '))].filter(Boolean).join('\n'):'';
for(const c of (process.argv.slice(2).length?process.argv.slice(2):Object.keys(ID))){
  const p=poolFuer(ID[c]); const o=[`# Übungen zu ${c}: ${p.length} Aufgaben (Bilder in uebungen/${c}/, sie zeigen auch die Lösung)\n`,'# TEIL 1: Aufgaben – erst selbst lösen'];
  for(const {a} of p){ o.push(`\n## ${a.id} · ${a.art} · ${a.titel} · prüft ${a.k.join(', ')} · ${a.raum.join('+')}\n${a.text}`);
    if(a.code) o.push('```\n'+a.code.split('\n').map((z,i)=>String(i+1).padStart(2)+'  '+z).join('\n')+'\n```');
    if(a.tabelle) o.push('Tabelle:\n'+tab(a.tabelle)); if(a.diagramm) o.push('(mit Diagramm, siehe Bild)'); if(a.vorlage) o.push('(mit Vorlage, siehe Bild)');
    for(const f of a.felder??[]) o.push(`- [${f.id}] ${f.label}${f.optionen?' — Auswahl: '+f.optionen.join(' | '):` — frei (${f.typ}${f.stellen!=null?`, ${f.stellen} Nachkommastellen`:''}${f.einheit?`, ${f.einheit}`:''})`}`); }
  o.push('\n\n# TEIL 2: Lösungen');
  for(const {a} of p){ o.push(`\n## Lösung ${a.id}`); for(const f of a.felder??[]) o.push(`- [${f.id}] = ${f.erwartet}${f.erlaubt?' (auch erlaubt: '+f.erlaubt.join(' | ')+')':''}`);
    if(a.loesung) o.push('Erklärung:\n'+a.loesung.map((s,i)=>`${i+1}. ${s}`).join('\n')); if(a.musterTabelle) o.push('Mustertabelle:\n'+tab(a.musterTabelle)); if(a.musterText) o.push('Musterantwort:\n'+a.musterText); if(a.muster) o.push('(Musterlösung als Bild)');
    if(a.pruefliste) o.push('Prüfliste:\n'+a.pruefliste.map(x=>'- '+x).join('\n')); if(a.hinweise) o.push('Hinweis unter der Prüfliste: '+a.hinweise); }
  fs.writeFileSync(A+c+'.md',o.join('\n')+'\n'); console.log(c,p.length,p.map(x=>x.a.id).join(' '));
}
