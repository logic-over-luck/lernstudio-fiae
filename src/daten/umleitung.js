// Verweise auf umgebaute Themen. Beim Neubau der AP1 bekommen Themen neue IDs; PB1, PB2, WiSo, Glossar und die noch
// nicht umgebauten AP1-Themen nennen weiter die alten. Statt diese Dateien zu ändern, steht in inhalt/AP1.json unter
// `umleitung`, wohin jede alte ID führt (Thema und Können-Aussage). Hier werden Verweise und Texte beim Laden umgeschrieben.
// Rein, ohne Browser-Abhängigkeit.

// Thema, Aussage oder ganzer Block (AP1-7-3)
const ID_IM_TEXT = /(?<![\w-])(AP1-\d+-\d+(?:-\d+)?)(-K\d+)?(?![\w-])/g;

export const textUmleiten = (t, u) => (typeof t === 'string' && t.includes('AP1-') ? t.replace(ID_IM_TEXT, (alles, sp, k) => u[alles] ?? (k ? u[sp] : null) ?? alles) : t);

export function leiteUm(daten) {
  const u = daten.umleitung ?? {};
  if (!Object.keys(u).length) return daten;
  const eine = (id) => u[id] ?? id;
  const liste = (ids) => [...new Set(ids.map(eine))];
  const text = (t) => textUmleiten(t, u);
  for (const s of Object.values(daten.sp)) {
    if (s.gegen) s.gegen = liste(s.gegen);
    for (const paar of s.koennen ?? []) paar[1] = text(paar[1]);
    const n = s.neu;
    if (!n) continue;
    // Zwei alte Voraussetzungen können zum selben neuen Thema führen; ein Thema baut nie auf sich selbst auf
    if (n.bautAuf) n.bautAuf = liste(n.bautAuf).filter((id) => id !== s.id);
    for (const f of ['ziel', 'kurz', 'hinweis']) n[f] = text(n[f]);
    for (const k of n.kuer ?? []) k.text = text(k.text);
    for (const k of n.koennen ?? []) {
      k.erklaerung = text(k.erklaerung);
      if (k.neu?.gegenueber) k.neu.gegenueber = liste(k.neu.gegenueber);
      if (k.neu?.was) k.neu.was = text(k.neu.was);
    }
  }
  for (const k of daten.karten) {
    k.v = text(k.v);
    k.h = text(k.h);
  }
  for (const g of daten.glossar ?? []) if (g.sp) g.sp = liste(g.sp);
  for (const id of Object.keys(daten.lernprompts ?? {})) daten.lernprompts[id] = text(daten.lernprompts[id]);
  return daten;
}
