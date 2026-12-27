// Trainer „Modellieren": UML, ER- und Tabellenmodell, Normalisierung, Prozesse, Masken, Lasten-/Pflichtenheft.
//
// Zeichnungen lassen sich nicht ehrlich automatisch bewerten. Deshalb drei Arten:
// – Üben: Lücken im Diagramm ergänzen, Fehler finden, Fragen zu Tabellen – automatisch geprüft
// – Zeichnen: auf Papier zeichnen, dann Musterlösung und Prüfliste zum Selbstvergleich
// – Notation: alle Sinnbilder auf einen Blick

import { useMemo } from 'preact/hooks';
import { TrainerSeite } from '../rahmen/Uebung.jsx';
import { Rich } from '../../../ui/bausteine.jsx';
import { FesteAufgaben, Galerie } from '../rahmen/FesteAufgaben.jsx';
import { Diagramm } from './diagramm.jsx';
import { AUFGABEN, NOTATION, SPICKZETTEL, NOTATION_AP1, SPICKZETTEL_AP1 } from './aufgaben/index.js';
import { FESTE } from '../feste/index.js';
import { passtRaum } from '../rahmen/raum.js';

export function ModellierenTrainer({ raum, trainer, modi, params }) {
  return (
    <TrainerSeite raum={raum} trainer={trainer} modi={modi} modus={params.modus}>
      {(m) => <Modus key={m.id} raum={raum} modus={m} params={params} />}
    </TrainerSeite>
  );
}

const fuerRaum = (liste, raum) => (liste ?? []).filter((a) => passtRaum(a.raum, raum));

function Modus({ raum, modus, params }) {
  const alle = useMemo(() => fuerRaum(AUFGABEN[modus.id] ?? FESTE[modus.id], raum), [modus.id, raum]);
  const notation = (raum === 'AP1' && NOTATION_AP1[modus.id]) || NOTATION[modus.id];
  const spickzettel = (raum === 'AP1' && SPICKZETTEL_AP1[modus.id]) || SPICKZETTEL[modus.id];
  const notationAnsicht = notation ? <Notation n={notation} /> : null;
  if (params.galerie) return <Galerie aufgaben={alle} notation={notationAnsicht} />;
  return <FesteAufgaben trainerId="modellieren" modus={modus} aufgaben={alle} spickzettel={spickzettel} notation={notationAnsicht} ansicht={params.ansicht} />;
}

// ---------- Notation ----------

function Notation({ n }) {
  return (
    <section class="flaeche flaeche--gross modell__notation">
      {n.text && <Rich text={n.text} class="text-2" />}
      {(n.bilder ?? [n]).map((b, i) =>
        b.diagramm ? (
          <div key={i} class="modell__bild">
            {b.titel && <div class="ueberschrift-klein">{b.titel}</div>}
            <Diagramm d={b.diagramm} marken={false} />
          </div>
        ) : null,
      )}
      {n.punkte && (
        <ul class="modell__notationsliste">
          {n.punkte.map((p, i) => (
            <li key={i}>
              <Rich text={p} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
