// Trainer „… wie in der Prüfung“: feste Aufgaben zu einem neu gebauten AP1-Bereich, je Thema eine Übungsart (../feste/).
// Gebaut in ../index.jsx mit dem Spickzettel des Bereichs: wieInDerPruefung(SPICKZETTEL, { rechnen: true })

import { TrainerSeite } from './Uebung.jsx';
import { FesteAufgaben, Galerie } from './FesteAufgaben.jsx';
import { passtRaum } from './raum.js';
import { FESTE } from '../feste/index.js';

// rechnen: Notizfeld für den Rechenweg zeigen
export const wieInDerPruefung = (spickzettel, { rechnen = false } = {}) =>
  function WieInDerPruefung({ raum, trainer, modi, params }) {
    return (
      <TrainerSeite raum={raum} trainer={trainer} modi={modi} modus={params.modus}>
        {(m) => {
          const aufgaben = FESTE[m.id].filter((a) => passtRaum(a.raum, raum));
          if (params.galerie) return <Galerie key={m.id} aufgaben={aufgaben} />;
          return <FesteAufgaben key={m.id} trainerId={trainer.id} modus={m} aufgaben={aufgaben} spickzettel={spickzettel[m.id]} ansicht={params.ansicht} rechnen={rechnen} />;
        }}
      </TrainerSeite>
    );
  };
