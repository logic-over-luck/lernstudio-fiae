// Trainer „Rechnen wie in der Prüfung“: feste Aufgaben zu den sieben Themen des AP1-Bereichs „Rechnen“ (../feste/rechnen/).
// Aufgaben mit immer neuen Zahlen gibt es in „Zahlen & IT-Rechnen“ und „Kaufmännisches Rechnen“.

import { TrainerSeite } from '../rahmen/Uebung.jsx';
import { FesteAufgaben, Galerie } from '../rahmen/FesteAufgaben.jsx';
import { passtRaum } from '../rahmen/raum.js';
import { FESTE } from '../feste/index.js';
import { SPICKZETTEL } from './spickzettel.js';

export function RechnenTrainer({ raum, trainer, modi, params }) {
  return (
    <TrainerSeite raum={raum} trainer={trainer} modi={modi} modus={params.modus}>
      {(m) => {
        const aufgaben = FESTE[m.id].filter((a) => passtRaum(a.raum, raum));
        if (params.galerie) return <Galerie key={m.id} aufgaben={aufgaben} />;
        return <FesteAufgaben key={m.id} trainerId={trainer.id} modus={m} aufgaben={aufgaben} spickzettel={SPICKZETTEL[m.id]} ansicht={params.ansicht} rechnen />;
      }}
    </TrainerSeite>
  );
}
