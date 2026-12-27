// Bausteine für die Rechenaufgaben (R1 bis R7, AP1-12). Format der Aufgaben: ../../modellieren/README.md und ../code.js.
//
// `probe` rechnet jede Zahl aus den Angaben der Aufgabe neu aus. Der Test vergleicht sie mit `erwartet`; Aufgaben mit einem
// Zahlenfeld ohne `probe` lehnt er ab. `erwartet` deshalb nie aus `probe` übernehmen, sondern selbst rechnen.

import { runde } from '../../rahmen/pruefen.js';

export { runde };
export const ct = (x) => runde(x, 2);

// Zahlenfeld. Geldbeträge dürfen um einen Cent abweichen: Man darf je Schritt oder erst am Ende runden.
export const zahl = (id, label, erwartet, stellen = 0, einheit, extra) => ({ id, label, typ: 'zahl', erwartet, stellen, ...(einheit ? { einheit } : {}), ...extra });
export const euro = (id, label, erwartet, extra) => zahl(id, label, erwartet, 2, '€', { toleranz: 0.011, ...extra });
export const wahl = (id, label, optionen, erwartet) => ({ id, label, optionen, erwartet });

// Feld, das in einer Zelle des Rechenblatts steht, und die Zelle dazu
export const imBlatt = (feld) => ({ ...feld, imBlatt: true });
export const f = (id) => ({ feld: id });
