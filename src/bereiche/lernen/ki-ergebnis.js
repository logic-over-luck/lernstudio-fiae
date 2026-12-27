// Zeilen aus einer KI-Sitzung („AP1-11-1-1-K2 wackelt“) – Auftrag an die KI und Lesen des Eingefügten.
// Rein, ohne Browser-Abhängigkeit (getestet in tests/ki-ergebnis.test.mjs).

// Abschnitt für den Lernprompt: steht nur in der kopierten Fassung, nicht in den Dateien unter inhalt/lernprompts/
export function abschnittFuerApp(sps) {
  const zeilen = sps.flatMap((sp) => sp.koennen.map(([k]) => `${k} ?`));
  return [
    '## Ganz zum Schluss: Zeilen für meine App',
    '',
    'Gib mir als Letztes einen Codeblock mit genau einer Zeile je Aussage. Ich füge ihn in meine Lern-App ein, sie plant danach die Wiederholung. Nimm genau diese Kennungen, ersetz jedes Fragezeichen durch „sitzt“ oder „wackelt“ und schreib sonst nichts hinein:',
    '',
    '```text',
    ...zeilen,
    '```',
    '',
    '- **sitzt:** Ich habe dazu in dieser Sitzung eine Aufgabe ohne Hilfe richtig gelöst.',
    '- **wackelt:** Es war ein Fehler drin, ich habe Hilfe gebraucht oder geraten, oder die Aussage kam nicht dran. Im Zweifel „wackelt“.',
    '- Der Block kommt auch, wenn wir vorher aufhören.',
  ].join('\n');
}

const ID = /\b(AP1|PB1|PB2|WISO)-(\d+)-(\d+)-(\d+)(?:-K(\d+))?/i;
const WERT = /(sitzt|wackelt)/gi;

// Liest eingefügten Text. Versteht auch drumherum stehenden Text, andere Bindestriche, Aufzählungszeichen, Emojis und
// Kurzformen wie „K2: wackelt“ unter einer Zeile mit der Kennung des Themas (oder beim offenen Thema `standardSp`).
// Ergebnis: { themen: [{ sp, k: { K1: 1, K2: 0 } }], unbekannt: [Zeile …] }
export function leseKiZeilen(text, index, standardSp = null) {
  const themen = new Map();
  const unbekannt = [];
  let sp = standardSp;
  for (const roh of String(text ?? '').split(/\r?\n/)) {
    const zeile = roh.replace(/[‐-―−]/g, '-').replace(/[*_`]/g, '').trim();
    if (!zeile) continue;
    const id = zeile.match(ID);
    if (id) sp = `${id[1].toUpperCase()}-${id[2]}-${id[3]}-${id[4]}`;
    const nr = id?.[5] ?? zeile.match(/(?:^|[^\w-])K(\d+)\b/i)?.[1];
    const werte = [...zeile.matchAll(WERT)];
    if (!nr || !werte.length) continue;
    // „sitzt / wackelt“ in einer Zeile ist die Vorlage, kein Ergebnis
    if (new Set(werte.map((w) => w[1].toLowerCase())).size > 1) {
      unbekannt.push(roh.trim());
      continue;
    }
    const thema = sp && index.sp.get(sp);
    if (!thema || !thema.koennen.some(([k]) => k === `${sp}-K${nr}`)) {
      unbekannt.push(roh.trim());
      continue;
    }
    if (!themen.has(sp)) themen.set(sp, {});
    themen.get(sp)[`K${nr}`] = werte[0][1].toLowerCase() === 'sitzt' ? 1 : 0;
  }
  return { themen: [...themen].map(([id, k]) => ({ sp: id, k })), unbekannt };
}
