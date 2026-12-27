// „gelernt“ und „sitzt“ als Marke; offene Themen und Themen ohne Aufgaben-Wiederholung zeigen nichts.

import { inhalt } from '../../daten/inhalt.js';
import { themenZustand } from '../../lernstand/ableiten.js';
import { SITZT_NACH } from '../../lernstand/regeln.js';
import { Marke } from '../../ui/bausteine.jsx';

// nurSitzt: in Listen mit Haken – der Haken sagt schon „gelernt“
export function ZustandMarke({ stand, id, nurSitzt }) {
  if (!inhalt.sp.get(id)?.aufgabenWdh) return null;
  const z = themenZustand(stand, id);
  if (z === 'offen' || (nurSitzt && z !== 'sitzt')) return null;
  if (z === 'sitzt')
    return (
      <Marke ton="gut" icon="circle-check" tip={`Du hast mindestens ${SITZT_NACH} Tage nach dem Lernen noch eine Aufgabe dazu geschafft.`}>
        Sitzt
      </Marke>
    );
  return (
    <Marke ton="neutral" tip={`Abgehakt. „Sitzt“ gibt es für eine geschaffte Aufgabe mindestens ${SITZT_NACH} Tage später.`}>
      Gelernt
    </Marke>
  );
}
