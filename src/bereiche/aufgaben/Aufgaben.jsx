// Wiederholung über Aufgaben: Übersicht (was heute fällig ist, was wann kommt) und die Runde.
// Jede Aufgabe ist eine feste Aufgabe aus den Trainern (trainer/wiederholung.js wählt aus); bewertet wird der erste Versuch.

import { useMemo, useState } from 'preact/hooks';
import { inhalt } from '../../daten/inhalt.js';
import { useLernstand, aktuellerStand } from '../../lernstand/store.js';
import { faelligeAufgaben, themenZustand, sitztStand } from '../../lernstand/ableiten.js';
import { AUFGABE_GESCHAFFT_AB, SITZT_NACH } from '../../lernstand/regeln.js';
import { relativ } from '../../lernstand/zeit.js';
import { geheZu, link } from '../../router.js';
import { Icon, Knopf, SymbolKnopf, Balken, Leer } from '../../ui/bausteine.jsx';
import { ZustandMarke } from './Zustand.jsx';
import { waehleAufgabe, poolFuer } from '../trainer/wiederholung.js';
import { trainerById } from '../trainer/verzeichnis.js';
import { Uebung } from '../trainer/rahmen/Uebung.jsx';
import { PapierAufgabe, AufgabenAnsicht, alsUebung, aufPapier } from '../trainer/rahmen/FesteAufgaben.jsx';

export function Aufgaben({ raum, unter, params }) {
  if (unter === 'runde') return <Runde key={`${raum}-${params.sp ?? ''}-${params.n ?? ''}`} raum={raum} nurSp={params.sp ?? null} />;
  return <Uebersicht raum={raum} />;
}

function Uebersicht({ raum }) {
  const stand = useLernstand();
  const r = inhalt.raeume.get(raum);
  const faellig = faelligeAufgaben(stand, inhalt, raum);
  const geplant = [...stand.plan]
    .filter(([id, p]) => inhalt.sp.get(id)?.raum === raum && p.faellig > stand.heute)
    .sort((a, b) => (a[1].faellig < b[1].faellig ? -1 : 1));
  const themen = [...inhalt.sp.values()].filter((s) => s.raum === raum && s.aufgabenWdh);
  const sitzt = themen.filter((s) => themenZustand(stand, s.id) === 'sitzt').length;
  return (
    <div class="wdh">
      <header class="seitenkopf">
        <div>
          <div class="ueberschrift-klein ueberschrift-klein--akzent">{r.name} · Wiederholen</div>
          <h1 class="seitenkopf__titel">Aufgaben</h1>
          <p class="seitenkopf__text">
            Was du abhakst, gilt als gelernt. Danach bekommst du dazu in festen Abständen eine Aufgabe. Ein Thema <strong>sitzt</strong>, wenn jede Aussage
            mindestens {SITZT_NACH} Tage später in einer geschafften Aufgabe vorkam und nichts mehr wackelt. Geht eine daneben, kommt die nächste früher.
          </p>
        </div>
      </header>

      {!themen.length ? (
        <div class="flaeche">
          <Leer icon="target" titel="Hier gibt es noch keine Aufgaben-Wiederholung">
            In {r.name} wiederholst du bisher nur mit Lernkarten.
          </Leer>
        </div>
      ) : (
        <>
          <section class="flaeche flaeche--gross flaeche--akzent wdh__heute">
            <div class="wachsen">
              <div class="wdh__zahl tabellenziffern">{faellig.length}</div>
              <div>{faellig.length === 1 ? 'Aufgabe heute fällig' : 'Aufgaben heute fällig'}</div>
              <div class="gedaempft">
                {stand.plan.size} von {themen.length} Themen gelernt · {sitzt} {sitzt === 1 ? 'sitzt' : 'sitzen'}
              </div>
            </div>
            <Knopf variante="primaer" iconRechts="arrow-right" disabled={!faellig.length} onClick={() => geheZu(raum, 'aufgaben', 'runde', { n: Date.now() })}>
              Runde starten
            </Knopf>
          </section>
          {faellig.length > 0 && <Liste titel="Heute" ids={faellig} stand={stand} raum={raum} />}
          {geplant.length > 0 && <Liste titel="Geplant" ids={geplant.map(([id]) => id)} stand={stand} raum={raum} />}
          {stand.plan.size === 0 && (
            <div class="flaeche">
              <Leer icon="list-checks" titel="Noch nichts gelernt" aktion={<Knopf onClick={() => geheZu(raum, 'lernen')}>Zum Lernplan</Knopf>}>
                Hake im Lernplan ein Thema aus „{inhalt.ordner.get(themen[0].ordner).titel}“ ab, dann steht hier seine erste Aufgabe.
              </Leer>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Liste({ titel, ids, stand, raum }) {
  return (
    <section class="wdh__liste">
      <h2 class="ueberschrift-klein">{titel}</h2>
      <ul class="flaeche">
        {ids.map((id) => {
          const p = stand.plan.get(id);
          const sp = inhalt.sp.get(id);
          return (
            <li key={id} class="wdh__zeile">
              <a class="wachsen" href={link(raum, 'lernen', null, { sp: id })}>
                {sp.titel}
              </a>
              <ZustandMarke stand={stand} id={id} />
              <span class={p.faellig <= stand.heute ? 'text-warn' : 'gedaempft'}>{relativ(p.faellig, stand.heute)}</span>
              <SymbolKnopf icon="play" groesse="s" label={`Jetzt eine Aufgabe: ${sp.titel}`} onClick={() => geheZu(raum, 'aufgaben', 'runde', { sp: id, n: Date.now() })} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

// ---------- Runde ----------

function Runde({ raum, nurSp }) {
  // Themen und Aufgaben stehen zu Beginn fest
  const liste = useMemo(() => {
    const stand = aktuellerStand();
    const ids = nurSp ? [nurSp].filter((id) => inhalt.sp.has(id)) : faelligeAufgaben(stand, inhalt, raum);
    return ids.map((id) => ({ id, eintrag: waehleAufgabe(id, stand) })).filter((x) => x.eintrag);
  }, []);
  const [pos, setPos] = useState(0);
  const [ergebnisse, setErgebnisse] = useState([]);
  const zurueck = () => geheZu(raum, 'aufgaben');

  if (!liste.length)
    return (
      <div class="wdh">
        <div class="flaeche">
          <Leer icon="circle-check" titel="Heute ist keine Aufgabe fällig" aktion={<Knopf onClick={zurueck}>Zur Übersicht</Knopf>}>
            Die nächsten Termine stehen in der Übersicht.
          </Leer>
        </div>
      </div>
    );

  if (pos >= liste.length) {
    const gut = ergebnisse.filter((e) => e.ok).length;
    return (
      <div class="wdh">
        <div class="flaeche flaeche--gross sitzung-ende erscheinen">
          <div class="sitzung-ende__symbol">
            <Icon name={gut === ergebnisse.length ? 'party-popper' : 'circle-check'} groesse={28} />
          </div>
          <h2>Runde fertig</h2>
          <p class="gedaempft">
            {gut} von {ergebnisse.length} geschafft
          </p>
          <div class="zeile zeile--3" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <Knopf variante="primaer" onClick={zurueck}>
              Zur Übersicht
            </Knopf>
            <Knopf onClick={() => geheZu(raum, 'lernen')}>Zum Lernplan</Knopf>
          </div>
        </div>
      </div>
    );
  }

  const { id, eintrag } = liste[pos];
  return (
    <div class="wdh">
      <div class="sitzung-kopf">
        <SymbolKnopf icon="arrow-left" label="Runde beenden" onClick={zurueck} />
        <div class="wachsen">
          <div class="ueberschrift-klein">Aufgabe zu</div>
          <div class="sitzung-kopf__titel">{inhalt.sp.get(id).titel}</div>
        </div>
        {liste.length > 1 && (
          <div class="sitzung-kopf__stand">
            <span class="tabellenziffern">
              {pos + 1} / {liste.length}
            </span>
            <Balken wert={pos / liste.length} />
          </div>
        )}
      </div>
      <EinzelAufgabe
        key={`${id}-${pos}`}
        id={id}
        eintrag={eintrag}
        letzte={pos === liste.length - 1}
        onErgebnis={(e) => setErgebnisse((l) => [...l, e])}
        onWeiter={() => {
          setPos(pos + 1);
          window.scrollTo({ top: 0 });
        }}
      />
    </div>
  );
}

function EinzelAufgabe({ id, eintrag, letzte, onErgebnis, onWeiter }) {
  const stand = useLernstand();
  const { tr, modus, a } = eintrag;
  const [ergebnis, setErgebnis] = useState(null);
  const sassVorher = useMemo(() => themenZustand(aktuellerStand(), id) === 'sitzt', []);
  const erzeuge = useMemo(() => () => alsUebung(a), [a]);
  const modusObjekt = useMemo(() => trainerById(tr).modi.find((m) => m.id === modus), [tr, modus]);
  const melde = ({ p, max }) => {
    const e = { p, max, ok: p / max >= AUFGABE_GESCHAFFT_AB };
    setErgebnis(e);
    onErgebnis(e);
  };
  return (
    <>
      {aufPapier(a) ? (
        <PapierAufgabe a={a} trainerId={tr} modus={modusObjekt} onErgebnis={melde} />
      ) : (
        <Uebung erzeuge={erzeuge} trainerId={tr} modusId={modus} spIds={[id]} ansicht={AufgabenAnsicht} loesungName={tr === 'rechnen' ? 'Rechenweg' : 'Erklärung'} notizen={tr === 'rechnen' || !!a.code} onErgebnis={melde} />
      )}
      {ergebnis && <Urteil ergebnis={ergebnis} stand={stand} id={id} sassVorher={sassVorher} letzte={letzte} onWeiter={onWeiter} />}
    </>
  );
}

function Urteil({ ergebnis, stand, id, sassVorher, letzte, onWeiter }) {
  const p = stand.plan.get(id);
  const sitzt = !!p?.sitzt;
  const naechste = p ? `Nächste Aufgabe ${relativ(p.faellig, stand.heute)}.` : 'Das Thema ist noch nicht abgehakt, deshalb ist nichts geplant.';
  const s = sitztStand(stand, inhalt, id);
  // Was für „Sitzt“ noch fehlt, in einem Satz
  const fehlt = !s
    ? ''
    : s.ab && s.ab > stand.heute && s.offen.length === s.gesamt
      ? `Für „Sitzt“ zählen Aufgaben erst ${relativ(s.ab, stand.heute)}.`
      : `Für „Sitzt“ fehlt der Nachweis noch bei ${s.offen.length} von ${s.gesamt} Aussagen${s.wackelt ? `, ${s.wackelt} davon ${s.wackelt === 1 ? 'wackelt' : 'wackeln'}` : ''}.`;
  const satz = !ergebnis.ok
    ? `${sassVorher ? 'Das Thema sitzt nicht mehr sicher. ' : ''}${naechste}`
    : sitzt && !sassVorher
      ? `Das Thema sitzt jetzt. ${naechste}`
      : sitzt || !p
        ? naechste
        : `${fehlt} ${naechste}`;
  return (
    <section class={`flaeche flaeche--gross wdh__urteil wdh__urteil--${ergebnis.ok ? 'gut' : 'schlecht'} erscheinen`} role="status">
      <Icon name={ergebnis.ok ? 'circle-check' : 'refresh-cw'} groesse={22} />
      <div class="wachsen">
        <strong>
          {ergebnis.ok ? 'Geschafft' : 'Noch nicht geschafft'}: {ergebnis.p} von {ergebnis.max} Punkten
        </strong>
        <div class="gedaempft">
          {satz}
          {!ergebnis.ok && ` Geschafft ist eine Aufgabe ab ${Math.round(AUFGABE_GESCHAFFT_AB * 100)} % der Punkte.`}
        </div>
      </div>
      <Knopf variante="primaer" iconRechts="arrow-right" onClick={onWeiter}>
        {letzte ? 'Fertig' : 'Nächste Aufgabe'}
      </Knopf>
    </section>
  );
}

export const hatAufgaben = (id) => poolFuer(id).length > 0;
