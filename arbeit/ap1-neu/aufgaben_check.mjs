// node aufgaben_check.mjs D1 …: prüft Format der Übungen und ob k alle Aussagen aus themen/<C>.md abdeckt
import fs from 'node:fs';
const W='/home/claude/lernstudio-fiae/';
const { pruefeAufgabe } = await import(W+'tests/hilfen/aufgabe-pruefen.mjs');
const M={"D1": ["sicherheit/schutzbedarf", "AP1-13-1-1"], "D2": ["sicherheit/anmeldung", "AP1-13-1-2"], "D8": ["sicherheit/haerten", "AP1-13-2-1"], "D3": ["sicherheit/krypto", "AP1-13-2-2"], "D6": ["sicherheit/sicherung", "AP1-13-2-3"], "D4": ["sicherheit/angriffe", "AP1-13-3-1"], "D5": ["sicherheit/unterwegs", "AP1-13-3-2"], "D7": ["sicherheit/datenschutz", "AP1-13-3-3"], "N1": ["netzwerk/osi", "AP1-14-1-1"], "N2": ["netzwerk/netzgeraete", "AP1-14-1-2"], "N7": ["netzwerk/kabel", "AP1-14-1-3"], "N3": ["netzwerk/ipv4", "AP1-14-2-1"], "N4": ["netzwerk/ipv6adressen", "AP1-14-2-2"], "N5": ["netzwerk/dhcparp", "AP1-14-2-3"], "N6": ["netzwerk/netzfehler", "AP1-14-3-1"], "S4": ["software/ki", "AP1-16-1-1"], "S3": ["software/softwarewahl", "AP1-16-1-2"], "S1": ["software/betriebssystem", "AP1-16-2-1"], "S5": ["software/serverdienste", "AP1-16-2-2"], "S2": ["software/konsole", "AP1-16-2-3"], "P1": ["projekt/projektstart", "AP1-15-1-1"], "P2": ["projekt/vorgehen", "AP1-15-1-2"], "P3": ["projekt/netzplanrechnen", "AP1-15-2-1"], "P4": ["projekt/zeitplan", "AP1-15-2-2"], "P5": ["projekt/team", "AP1-15-3-1"], "P6": ["projekt/qualitaet", "AP1-15-3-2"], "H1": ["hardware/pcteile", "AP1-17-1-1"], "H2": ["hardware/datentraeger", "AP1-17-1-2"], "H4": ["hardware/anschluesse", "AP1-17-2-1"], "H3": ["hardware/geraetewahl", "AP1-17-2-2"], "H5": ["hardware/ergonomie", "AP1-17-3-1"], "H6": ["hardware/umwelt", "AP1-17-3-2"], "K1": ["kunde/bedarf", "AP1-18-1-1"], "K2": ["kunde/kundengespraech", "AP1-18-1-2"], "K3": ["kunde/service", "AP1-18-1-3"], "K5": ["kunde/umstellung", "AP1-18-2-1"], "K4": ["kunde/betrieb", "AP1-18-2-2"], "K8": ["kunde/lizenzen", "AP1-18-3-1"], "K6": ["kunde/vertraege", "AP1-18-3-2"], "K7": ["kunde/verzug", "AP1-18-3-3"], "T1": ["pruefungstechnik/operatoren", "AP1-19-1-1"], "T2": ["pruefungstechnik/argumente", "AP1-19-1-2"], "T3": ["pruefungstechnik/englisch", "AP1-19-1-3"], "Z1": ["zusatz/tabellenpreise", "AP1-20-1-1"], "Z2": ["zusatz/cloudlizenzen", "AP1-20-1-2"], "Z3": ["zusatz/geraeteschutz", "AP1-20-1-3"]};
let schlecht=0;
for(const c of process.argv.slice(2)){
  const [m,sp]=M[c]; const l=(await import(W+'src/bereiche/trainer/feste/'+m+'.js?'+Date.now())).default;
  const ks=[...fs.readFileSync('/home/claude/arbeit/themen/'+c+'.md','utf8').matchAll(/^## (K\d+) – /gm)].map(x=>x[1]); const ids=new Set(), da={}; const f=[];
  for(const a of l){ try{ pruefeAufgabe(a,a.id) }catch(e){ f.push(e.message.split('\n')[0]) }
    if(ids.has(a.id)) f.push(a.id+' doppelt'); ids.add(a.id); if(a.sp!==sp) f.push(a.id+': sp muss '+sp+' sein');
    if(a.art==='rechnen'){const w=a.probe?.()??{}; for(const x of a.felder) if(x.typ==='zahl'&&typeof w[x.id]!=='number') f.push(a.id+': Zahlenfeld '+x.id+' fehlt in probe')}
    for(const k of a.k??[]){ if(!ks.includes(k)) f.push(a.id+': '+k+' gibt es nicht'); (da[k]??=[]).push(a.id) } }
  const mit=l.filter(a=>a.k); if(mit.length<6) f.push('nur '+mit.length+' Aufgaben mit k'); for(const k of ks) if(!da[k]) f.push(k+' ohne Aufgabe');
  if(!mit.some(a=>['zeichnen','schreiben','rechnen'].includes(a.art))) f.push('keine Aufgabe zum Schreiben oder Rechnen');
  const schnitt=(mit.reduce((n,a)=>n+a.k.length,0)/Math.max(1,mit.length)).toFixed(1);
  console.log(c,l.length,'Aufgaben, Ø',schnitt,'Aussagen je Aufgabe',f.length?'':'· OK'); f.forEach(x=>console.log('  '+x)); schlecht+=f.length;
}
process.exit(schlecht?1:0);
