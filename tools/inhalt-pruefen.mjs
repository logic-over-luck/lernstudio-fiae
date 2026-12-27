#!/usr/bin/env node
// Prüft die Lerninhalte in inhalt/ auf Stimmigkeit. Aufruf: npm run pruefen
// Nach jeder Änderung an inhalt/*.json laufen lassen – 0 Fehler, sonst nicht committen.

import { ladeDaten, ladeLernprompts, erklaerungImPrompt, aussageUeberschrift, RAEUME } from './inhalt.mjs';
import { pruefeRegelblock, regelblockPfad } from './regelblock.mjs';
import { pruefeHinweis } from './hinweis.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const d = ladeDaten(wurzel);
const fehler = [];
const f = (text) => fehler.push(text);

const sp = new Map(Object.entries(d.sp));
const koennen = new Map(); // Können-ID → Stichpunkt-ID
const bloecke = new Map();
const ordner = new Set();

// Gliederung: jeder Stichpunkt steht in genau einem Block, Raum/Ordner/Block passen zusammen
const imBlock = new Map();
// Alte ID eines umgebauten Themas → neue (src/daten/umleitung.js schreibt beim Laden genauso um)
const ziel = (id) => d.umleitung[id] ?? id;
for (const r of d.raeume) {
  if (!RAEUME.includes(r.id)) f(`Raum ${r.id} unbekannt`);
  for (const o of r.ordner) {
    ordner.add(o.id);
    for (const b of o.bloecke) {
      bloecke.set(b.id, b);
      for (const id of b.sp) {
        if (imBlock.has(id)) f(`${id} steht in ${imBlock.get(id)} und ${b.id}`);
        imBlock.set(id, b.id);
        const s = sp.get(id);
        if (!s) f(`Block ${b.id}: Stichpunkt ${id} fehlt`);
        else if (s.raum !== r.id || s.ordner !== o.id || s.block !== b.id) f(`${id}: raum/ordner/block passen nicht zu ${r.id}/${o.id}/${b.id}`);
      }
    }
  }
}
for (const id of sp.keys()) if (!imBlock.has(id)) f(`${id} steht in keinem Block`);

// Stichpunkte und Können-Aussagen
for (const [id, s] of sp) {
  if (!s.titel) f(`${id}: Titel fehlt`);
  if (!s.neu?.ziel) f(`${id}: Ziel fehlt`);
  const ids = s.koennen.map(([k]) => k);
  if (!ids.length) f(`${id}: keine Können-Aussage`);
  for (const [k, text] of s.koennen) {
    if (!new RegExp(`^${id}-K\\d+$`).test(k)) f(`${k}: ID passt nicht zu ${id}`);
    if (koennen.has(k)) f(`${k} doppelt`);
    if (!text) f(`${k}: Text fehlt`);
    koennen.set(k, id);
  }
  const neuIds = (s.neu?.koennen ?? []).map((k) => k.id);
  if (JSON.stringify(neuIds) !== JSON.stringify(ids)) f(`${id}: koennen und neu.koennen haben verschiedene IDs`);
}

// Karten: gehören zu einer Aussage ihres Stichpunkts, ID = <Können-ID>-<Nummer>
const kartenIds = new Set();
for (const k of d.karten) {
  if (kartenIds.has(k.id)) f(`Karte ${k.id} doppelt`);
  kartenIds.add(k.id);
  if (koennen.get(k.k) !== k.sp) f(`Karte ${k.id}: Aussage ${k.k} gehört nicht zu ${k.sp}`);
  if (!new RegExp(`^${k.k}-\\d+$`).test(k.id)) f(`Karte ${k.id}: ID passt nicht zu ${k.k}`);
  if (!k.v || !k.h) f(`Karte ${k.id}: Vorder- oder Rückseite leer`);
}

// Lernreihenfolge A / B / C (src/daten/wichtigkeit.js): ganz oder gar nicht je Prüfungsteil
for (const r of RAEUME) {
  const liste = [...sp.values()].filter((s) => s.raum === r);
  const mit = liste.filter((s) => 'klasse' in s || 'punkte' in s || 'rang' in s);
  if (!mit.length) continue;
  if (mit.length !== liste.length) f(`${r}: nur ${mit.length} von ${liste.length} Stichpunkten haben klasse/punkte/rang`);
  for (const s of mit) {
    if (!['A', 'B', 'C'].includes(s.klasse)) f(`${s.id}: klasse „${s.klasse}“ ungültig (A, B oder C)`);
    if (typeof s.punkte !== 'number' || s.punkte < 0) f(`${s.id}: punkte fehlt oder negativ`);
    if (!Number.isInteger(s.rang)) f(`${s.id}: rang fehlt`);
    // A = Rechnen/Zeichnen und ihre Grundlagen; B = schon geprüft; C = nie geprüft
    if (s.klasse !== 'A' && ['Rechnen', 'Zeichnen'].includes(s.art)) f(`${s.id}: ${s.art}, aber nicht in A`);
    if (s.aufgabenWdh) continue; // neu gebaut: feste Reihenfolge nach Punkten, siehe unten
    if (s.klasse === 'B' && !(s.punkte > 0)) f(`${s.id}: B ohne Prüfungspunkte`);
    if (s.klasse === 'C' && s.punkte > 0) f(`${s.id}: C, hat aber Prüfungspunkte`);
  }
  // Rang: 1 … n, lückenlos. Neu gebaute Themen (aufgabenWdh) stehen in einer einzigen Reihenfolge vorn, Voraussetzungen
  // davor. Für die übrigen gilt weiter: A vor B vor C; Voraussetzungen eines A-Stichpunkts stehen davor und ebenfalls in A
  const raenge = mit.map((s) => s.rang).sort((a, b) => a - b);
  if (raenge.some((x, i) => x !== i + 1)) f(`${r}: rang ist nicht lückenlos 1 bis ${mit.length}`);
  const ord = { A: 0, B: 1, C: 2 };
  const neue = mit.filter((s) => s.aufgabenWdh);
  const alte = mit.filter((s) => !s.aufgabenWdh);
  for (const s of neue) {
    if (s.rang > neue.length) f(`${s.id}: neu gebaut, steht aber nicht vorn (rang ${s.rang})`);
    for (const v of s.neu?.bautAuf ?? []) if (sp.get(v)?.raum === r && sp.get(v).rang > s.rang) f(`${s.id}: Voraussetzung ${v} muss davor stehen`);
  }
  for (const s of alte)
    for (const t of alte) if (ord[s.klasse] < ord[t.klasse] && s.rang > t.rang) f(`${r}: ${s.id} (${s.klasse}) steht hinter ${t.id} (${t.klasse})`);
  for (const s of alte.filter((x) => x.klasse === 'A'))
    for (const v of s.neu?.bautAuf ?? []) {
      const vs = sp.get(ziel(v));
      if (vs && vs.raum === r && !vs.aufgabenWdh && (vs.klasse !== 'A' || vs.rang > s.rang)) f(`${s.id}: Voraussetzung ${v} muss in A und davor stehen`);
    }
}

// Verweise zwischen Stichpunkten
for (const [id, s] of sp) {
  for (const g of s.gegen ?? []) if (!sp.has(ziel(g))) f(`${id}: Gegenstück ${g} gibt es nicht`);
  for (const g of s.neu?.bautAuf ?? []) if (!sp.has(ziel(g))) f(`${id}: baut auf ${g} auf, den gibt es nicht`);
  for (const k of s.neu?.koennen ?? []) for (const g of k.neu?.gegenueber ?? []) if (!sp.has(ziel(g))) f(`${k.id}: Grundlage ${g} gibt es nicht`);
  // Buchstellen (neu.buch): Buch 1–3, Abschnitt wie „3.4.5“, Druckseiten von ≤ bis, höchstens 3 Stellen
  const buch = s.neu?.buch ?? [];
  if (buch.length > 3) f(`${id}: mehr als 3 Buchstellen`);
  for (const b of buch)
    if (![1, 2, 3].includes(b.buch) || !/^\d+(\.\d+)*$/.test(b.abschnitt ?? '') || !b.titel || !(b.von > 0) || !(b.bis >= b.von) || b.bis - b.von > 12)
      f(`${id}: Buchstelle ungültig ${JSON.stringify(b)}`);
  for (const k of s.neu?.koennen ?? [])
    for (const h of k.herkunft ?? []) if (h.startsWith('buch:') && !/^buch:(GS|FS2|FS)-[\d.]+(-S\d+(-\d+)?)?$/.test(h)) f(`${k.id}: Buchverweis ungültig ${h}`);
}
// Umleitung: führt von einer ID, die es nicht mehr gibt, zu einer, die es gibt
for (const [alt, neu] of Object.entries(d.umleitung)) {
  if (sp.has(alt) || koennen.has(alt)) f(`Umleitung ${alt}: die ID gibt es noch`);
  if (!sp.has(neu) && !koennen.has(neu)) f(`Umleitung ${alt} → ${neu}: das Ziel gibt es nicht`);
}
// Nachschlagewerk: gestrichener Stoff mit Grund, hängt an einem Thema, trägt die alte ID
const nachIds = new Set();
for (const e of d.nachschlagen) {
  if (nachIds.has(e.id)) f(`Nachschlagewerk ${e.id} doppelt`);
  nachIds.add(e.id);
  if (!e.titel || !e.text || !e.grund) f(`Nachschlagewerk ${e.id}: Titel, Text oder Grund fehlt`);
  if (!sp.has(e.thema)) f(`Nachschlagewerk ${e.id}: Thema ${e.thema} gibt es nicht`);
  if (koennen.has(e.id)) f(`Nachschlagewerk ${e.id}: die Aussage steht noch im Lernplan`);
}
for (const b of d.glossar) {
  if (!b.b || !b.e) f(`Glossar: Eintrag ohne Begriff oder Erklärung`);
  for (const id of b.sp ?? []) if (!sp.has(ziel(id))) f(`Glossar „${b.b}“: Stichpunkt ${id} gibt es nicht`);
}

// Jede ID im Text muss es geben (fängt Verweise ins Leere ab)
const ID = /(?<![\w-])((?:AP1|AP2|PB1|PB2|WISO)-\d+(?:-\d+){1,3}(?:-K\d+)?)(?![\w-])/g;
const bekannt = (x) => sp.has(x) || koennen.has(x) || bloecke.has(x) || ordner.has(x) || x in d.umleitung;
for (const [id, s] of sp)
  for (const x of JSON.stringify(s.neu).matchAll(ID)) if (!bekannt(x[1])) f(`${id}: Text verweist auf ${x[1]}, das gibt es nicht`);

// Feste Lernprompts (inhalt/lernprompts/): ganz oder gar nicht je Prüfungsteil, und passend zum Stoff in inhalt/*.json.
// Fängt ab, dass eine Aussage in der JSON geändert wird, der Prompt aber noch den alten Wortlaut lehrt –
// und umgekehrt: Zeile „Thema:“, Zeile „Ziel:“ und je Aussage Überschrift (Kurztitel, Stufe, „in der Prüfung
// vorgegeben“), Können-Satz und Erklärung müssen in Datei und JSON Zeichen für Zeichen gleich sein.
const ordnerTitel = new Map(d.raeume.flatMap((r) => r.ordner.map((o) => [o.id, o.titel])));
const { prompts, doppelt } = ladeLernprompts(wurzel);
for (const [id, a, b] of doppelt) f(`Lernprompt ${id} doppelt: ${a} und ${b}`);
for (const [id, p] of Object.entries(prompts)) {
  const s = sp.get(id);
  if (!s) {
    f(`${p.datei}: Stichpunkt ${id} gibt es nicht`);
    continue;
  }
  const zeilen = p.text.split('\n');
  const thema = `Thema: ${ordnerTitel.get(s.ordner)} › ${bloecke.get(s.block)?.titel} › ${s.titel}`;
  if (!zeilen.includes(thema)) f(`${p.datei}: Zeile „Thema:“ fehlt oder lautet nicht „${thema}“`);
  if (!zeilen.includes(`Ziel: ${s.neu?.ziel}`)) f(`${p.datei}: Zeile „Ziel:“ weicht von inhalt/${s.raum}.json ab`);
  if (!p.text.includes('✅ Kannst du abhaken')) f(`${p.datei}: Abhak-Satz „✅ Kannst du abhaken“ fehlt`);
  for (const [k, text] of s.koennen) {
    const nr = k.slice(id.length + 1);
    if (!p.text.includes(`\n### ${nr} – `)) f(`${p.datei}: Abschnitt „### ${nr} – …“ fehlt`);
    else {
      if (!p.text.includes(`\n${text}\n`)) f(`${p.datei}: Wortlaut von ${k} weicht von inhalt/${s.raum}.json ab`);
      const neu = s.neu?.koennen?.find((x) => x.id === k);
      if (neu && !zeilen.includes(aussageUeberschrift(nr, neu)))
        f(`${p.datei}: Überschrift von ${k} (Kurztitel, Stufe, „in der Prüfung vorgegeben“) weicht von inhalt/${s.raum}.json ab`);
      const erklaerung = neu?.erklaerung ?? '';
      if ((erklaerungImPrompt(p.text, nr) ?? '') !== erklaerung) f(`${p.datei}: Erklärung von ${k} weicht von inhalt/${s.raum}.json ab`);
    }
  }
}
for (const r of RAEUME) {
  const liste = [...sp.values()].filter((s) => s.raum === r);
  const mit = liste.filter((s) => prompts[s.id]);
  if (mit.length && mit.length < liste.length) f(`${r}: ${liste.length - mit.length} Stichpunkte ohne Lernprompt, z. B. ${liste.find((s) => !prompts[s.id]).id}`);
}

// Regelblock („## So läuft unsere Sitzung“ bis vor „## Stoff“): in jedem Prompt wie in <RAUM>/_regelblock.md.
// Ändern: _regelblock.md bearbeiten, dann `npm run regelblock einsetzen <RAUM>` (tools/regelblock.mjs).
for (const e of pruefeRegelblock(wurzel)) {
  for (const t of e.fehler) f(t);
  if (e.abweichler.length <= 5) for (const datei of e.abweichler) f(`${datei}: Regelblock weicht von ${regelblockPfad(e.raum)} ab`);
  else f(`${e.raum}: Regelblock von ${e.abweichler.length} Prompts weicht von ${regelblockPfad(e.raum)} ab, z. B. ${e.abweichler[0]} (alle: npm run regelblock pruefen ${e.raum})`);
}

// Hinweis aus dem Lernplan (neu.hinweis): steht Wort für Wort als „**Hinweis aus dem Lernplan:** …“ oben in der Lehrnotiz
// des Prompts; ohne Hinweis gibt es die Zeile nicht. Ändern: neu.hinweis in inhalt/<RAUM>.json bearbeiten, dann
// `npm run hinweis einsetzen <RAUM>` (tools/hinweis.mjs).
for (const e of pruefeHinweis(wurzel)) {
  for (const t of e.fehler) f(t);
  if (e.abweichler.length <= 5) for (const datei of e.abweichler) f(`${datei}: Hinweis aus dem Lernplan weicht von neu.hinweis in inhalt/${e.raum}.json ab`);
  else f(`${e.raum}: Hinweis aus dem Lernplan weicht in ${e.abweichler.length} Prompts von neu.hinweis ab, z. B. ${e.abweichler[0]} (alle: npm run hinweis pruefen ${e.raum})`);
}

const zahl = (n, wort) => `${n} ${wort}`;
console.log(
  [zahl(d.raeume.length, 'Prüfungsteile'), zahl(sp.size, 'Stichpunkte'), zahl(koennen.size, 'Können-Aussagen'), zahl(d.karten.length, 'Karten'), zahl(d.glossar.length, 'Glossarbegriffe'), zahl(Object.keys(prompts).length, 'feste Lernprompts'), zahl(d.nachschlagen.length, 'Einträge im Nachschlagewerk')].join(' · '),
);
if (fehler.length) {
  console.log(`\n${fehler.length} Fehler:`);
  for (const t of fehler.slice(0, 50)) console.log('  ' + t);
  if (fehler.length > 50) console.log(`  … und ${fehler.length - 50} weitere`);
  process.exit(1);
}
console.log('Keine Fehler.');
