// Welche Aufgabe ein Thema in der Wiederholung bekommt. Rein, ohne Browser-Abhängigkeit.
//
// In die Wiederholung kommen nur feste Aufgaben mit dem Feld `k` (Aussagen, die sie prüft), in der AP1.
// Gewählt wird: zuerst, was wackelnde Aussagen prüft; dann, was die meisten Aussagen prüft, denen der Nachweis für „Sitzt“ noch
// fehlt (sobald er zählt); dann, was noch nie dran war; dann, was am längsten her ist. Beim Nachweis (ab der zweiten Aufgabe)
// kommen Aufgaben auf Papier und Rechenaufgaben vor Auswahlaufgaben, weil sie der Prüfung am nächsten sind.

import { AUFGABEN } from './modellieren/aufgaben/index.js';
import { FESTE } from './feste/index.js';
import { TRAINER } from './verzeichnis.js';
import { nachweisAb } from '../../lernstand/regeln.js';
import { tagVon } from '../../lernstand/zeit.js';

const trainerVon = (modus) => TRAINER.find((t) => t.modi.some((m) => m.id === modus))?.id;

const POOL = new Map();
for (const [modus, liste] of [...Object.entries(AUFGABEN), ...Object.entries(FESTE)])
  for (const a of liste) {
    if (!a.k || !a.raum.includes('AP1')) continue;
    if (!POOL.has(a.sp)) POOL.set(a.sp, []);
    POOL.get(a.sp).push({ tr: trainerVon(modus), modus, a });
  }

export const poolFuer = (spId) => POOL.get(spId) ?? [];
const FRISCH = 14 * 86400000;
const wieInDerPruefung = (a) => ['zeichnen', 'schreiben', 'rechnen'].includes(a.art);

export function waehleAufgabe(spId, stand, jetzt = Date.now()) {
  const pool = poolFuer(spId);
  if (!pool.length) return null;
  const plan = stand.plan.get(spId);
  const nachweis = (plan?.stufe ?? 0) >= 1;
  const heute = tagVon(jetzt);
  const fehlt = (k) => plan && !plan.belegt.has(k) && heute >= nachweisAb(plan, k);
  const wert = ({ tr, a }) => {
    const t = stand.gemacht.get(`${tr}:${a.id}`) ?? 0;
    return [
      t && jetzt - t < FRISCH ? 1 : 0, // gerade erst gemacht: nur, wenn nichts anderes da ist
      -a.k.filter((k) => stand.wackelt.has(`${spId}-${k}`)).length,
      -a.k.filter((k) => fehlt(`${spId}-${k}`)).length,
      nachweis && !wieInDerPruefung(a) ? 1 : 0,
      t,
    ];
  };
  const mit = pool.map((e, i) => ({ e, w: [...wert(e), i] }));
  mit.sort((x, y) => {
    for (let i = 0; i < x.w.length; i++) if (x.w[i] !== y.w[i]) return x.w[i] - y.w[i];
    return 0;
  });
  return mit[0].e;
}
