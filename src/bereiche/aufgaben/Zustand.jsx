// „gelernt“ und „sitzt“ als Marke; offene Themen und Themen ohne Aufgaben-Wiederholung zeigen nichts.

import { inhalt } from '../../daten/inhalt.js';
import { themenZustand, sitztStand } from '../../lernstand/ableiten.js';
import { SITZT_NACH } from '../../lernstand/regeln.js';
import { Marke } from '../../ui/bausteine.jsx';

// nurSitzt: in Listen mit Haken – der Haken sagt schon „gelernt“
export function ZustandMarke({ stand, id, nurSitzt }) {
  if (!inhalt.sp.get(id)?.aufgabenWdh) return null;
  const z = themenZustand(stand, id);
  if (z === 'offen' || (nurSitzt && z !== 'sitzt')) return null;
  if (z === 'sitzt')
    return (
      <Marke ton="gut" icon="circle-check" tip={`Jede Aussage kam mindestens ${SITZT_NACH} Tage nach dem Abhaken in einer geschafften Aufgabe vor, und nichts wackelt.`}>
        Sitzt
      </Marke>
    );
  const s = sitztStand(stand, inhalt, id);
  return (
    <Marke ton="neutral" tip={`Abgehakt. Für „Sitzt“ fehlt der Nachweis bei ${s.offen.length} von ${s.gesamt} Aussagen: Jede muss mindestens ${SITZT_NACH} Tage nach dem Abhaken in einer geschafften Aufgabe vorkommen.`}>
      Gelernt
    </Marke>
  );
}
