// Feste Aufgaben: gemeinsame Oberfläche für „Modellieren“ und die festen Aufgaben der Trainer „Code“ und „Rechnen“ (../feste/).
//
// – Üben: Felder ausfüllen oder auswählen, automatisch geprüft (mit Diagramm oder Quelltext)
// – Papier: zeichnen oder schreiben wie in der Prüfung, dann Musterlösung und Prüfliste zum Selbstvergleich
// Dieselben Bausteine nutzt die Wiederholung über Aufgaben (src/bereiche/aufgaben/).

import { useCallback, useMemo, useState } from 'preact/hooks';
import { Uebung, Tabelle } from './Uebung.jsx';
import { CodeBlock } from './CodeBlock.jsx';
import { Icon, Knopf, Rich, Reiter, Haken, Marke, Aufklapp, Leer } from '../../../ui/bausteine.jsx';
import { erfasse, useLernstand } from '../../../lernstand/store.js';
import { Diagramm } from '../modellieren/diagramm.jsx';
import { FestesNetz, FestesGantt } from '../netzplan/Netzplan.jsx';
import { Buchsen } from '../hardware/Buchsen.jsx';

export const aufPapier = (a) => a.art === 'zeichnen' || a.art === 'schreiben';

// rechnen: Notizfeld für den Rechenweg zeigen und die Erklärung „Rechenweg“ nennen
export function FesteAufgaben({ trainerId, modus, aufgaben, spickzettel, notation, ansicht, rechnen = false }) {
  // Nach jeder Wertung zeichnet der Trainer neu und übergibt eine neue Liste mit denselben Aufgaben. Deshalb nach den IDs
  // merken, sonst springt die Übung beim Klick auf „Prüfen“ zu einer anderen Aufgabe.
  const inhalt = aufgaben.map((a) => a.id).join('|');
  const ueben = useMemo(() => aufgaben.filter((a) => !aufPapier(a)), [inhalt]);
  const papier = useMemo(() => aufgaben.filter(aufPapier), [inhalt]);
  const eintraege = [
    ueben.length && { id: 'ueben', text: 'Üben', icon: 'target', zahl: ueben.length },
    papier.length && { id: 'zeichnen', text: papier.every((a) => a.muster) ? 'Zeichnen' : papier.some((a) => a.muster) ? 'Zeichnen & Schreiben' : papier.some((a) => a.art === 'schreiben') ? 'Schreiben' : 'Ausarbeiten', icon: 'pencil', zahl: papier.length },
    notation && { id: 'notation', text: 'Notation', icon: 'shapes' },
  ].filter(Boolean);
  const [reiter, setReiter] = useState(ansicht && eintraege.some((e) => e.id === ansicht) ? ansicht : eintraege[0]?.id);
  if (!eintraege.length) return <Leer icon="shapes" titel="Noch keine Aufgaben">Für diesen Bereich gibt es hier noch keine Aufgaben.</Leer>;
  return (
    <div class="modell">
      {eintraege.length > 1 && <Reiter eintraege={eintraege} aktiv={reiter} onWahl={setReiter} label="Art der Übung" />}
      {reiter === 'ueben' && <Ueben key={modus.id} aufgaben={ueben} trainerId={trainerId} modus={modus} spickzettel={spickzettel} rechnen={rechnen} />}
      {reiter === 'zeichnen' && <Papier aufgaben={papier} trainerId={trainerId} modus={modus} />}
      {reiter === 'notation' && notation}
    </div>
  );
}

// ---------- Üben: Lücken, Fehler, Fragen ----------

export function alsUebung(a) {
  const mitBild = Boolean(a.diagramm);
  return {
    ...a,
    titel: `${artName(a) ?? 'Aufgabe'} · ${a.titel}`,
    felder: a.felder.map((f) => ({ ...f, typ: f.typ ?? 'auswahl', label: mitBild && /^\d+$/.test(f.id) ? `**[${f.id}]** ${f.label}` : f.label, breit: true })),
  };
}

const ART_NAME = { ergaenzen: 'Ergänzen', fehler: 'Fehler finden', fragen: 'Verstehen', zuordnen: 'Zuordnen', rechnen: 'Rechnen', zeichnen: 'Zeichnen', schreiben: 'Schreiben' };
const artName = (a) => (a.art === 'rechnen' && a.code ? 'Schreibtischtest' : ART_NAME[a.art]);

function Ueben({ aufgaben, trainerId, modus, spickzettel, rechnen }) {
  const erzeuge = useCallback(
    (rng) => {
      // nicht zweimal hintereinander dieselbe Aufgabe
      const zuletzt = Ueben.zuletzt?.[modus.id];
      const auswahl = aufgaben.length > 1 ? aufgaben.filter((a) => a.id !== zuletzt) : aufgaben;
      const a = rng.wahl(auswahl);
      Ueben.zuletzt = { ...Ueben.zuletzt, [modus.id]: a.id };
      return alsUebung(a);
    },
    [aufgaben, modus.id],
  );
  return <Uebung erzeuge={erzeuge} trainerId={trainerId} modusId={modus.id} spIds={modus.sp} spickzettel={spickzettel} ansicht={AufgabenAnsicht} loesungName={rechnen ? 'Rechenweg' : 'Erklärung'} notizen={rechnen || aufgaben.some((a) => a.code)} />;
}

export function lueckenFuer(aufgabe, eingaben, ergebnis, loesung) {
  const l = {};
  for (const f of aufgabe.felder ?? []) {
    const zeige = (w) => f.anzeige?.[w] ?? w;
    if (loesung) l[f.id] = { text: zeige(f.erwartet), zustand: 'loesung' };
    else if (eingaben?.[f.id]) l[f.id] = { text: zeige(eingaben[f.id]), zustand: ergebnis ? (ergebnis[f.id]?.ok ? 'richtig' : 'falsch') : 'gewaehlt' };
  }
  return l;
}

// Was zwischen Aufgabentext und Feldern steht: Quelltext, Netzplan, Gantt-Diagramm, Buchsen oder UML-Diagramm
export function AufgabenAnsicht({ aufgabe, eingaben, setze, ergebnis, loesung }) {
  if (aufgabe.netzplan) return <FestesNetz aufgabe={aufgabe} eingaben={eingaben ?? {}} setze={setze} ergebnis={ergebnis} loesung={loesung} />;
  if (aufgabe.gantt) return <FestesGantt aufgabe={aufgabe} loesung={loesung} />;
  if (aufgabe.buchsen) return <Buchsen arten={aufgabe.buchsen} loesung={loesung} />;
  if (!aufgabe.diagramm) return aufgabe.code ? <CodeBlock code={aufgabe.code} /> : null;
  return (
    <div class="modell__bild">
      <Diagramm d={aufgabe.diagramm} luecken={lueckenFuer(aufgabe, eingaben, ergebnis, loesung)} />
      {loesung && aufgabe.muster && (
        <div class="modell__muster erscheinen">
          <div class="ueberschrift-klein">So ist es richtig</div>
          <Diagramm d={aufgabe.muster} marken={false} />
        </div>
      )}
    </div>
  );
}

// ---------- Auf Papier zeichnen oder schreiben: Musterlösung + Prüfliste ----------

function Papier({ aufgaben, trainerId, modus }) {
  const stand = useLernstand();
  const [id, setId] = useState(() => (aufgaben.find((a) => !stand.geloest.has(`${trainerId}:${a.id}`)) ?? aufgaben[0]).id);
  const a = aufgaben.find((x) => x.id === id) ?? aufgaben[0];
  const i = aufgaben.indexOf(a);
  return (
    <div class="sql__raster">
      <nav class="flaeche sql-liste" aria-label="Aufgaben">
        {aufgaben.map((x, n) => (
          <button key={x.id} class={`sql-liste__punkt ${x.id === a.id ? 'sql-liste__punkt--aktiv' : ''}`} aria-current={x.id === a.id ? 'true' : undefined} onClick={() => setId(x.id)}>
            <span class="sql-liste__nr">{stand.geloest.has(`${trainerId}:${x.id}`) ? <Icon name="check" groesse={13} strich={2.6} /> : n + 1}</span>
            <span class="sql-liste__titel">{x.titel}</span>
          </button>
        ))}
      </nav>
      <PapierAufgabe key={a.id} a={a} trainerId={trainerId} modus={modus} weiter={i < aufgaben.length - 1 ? () => setId(aufgaben[i + 1].id) : null} />
    </div>
  );
}

// Mit onErgebnis (Wiederholung über Aufgaben) zählt nur die erste Bewertung.
export function PapierAufgabe({ a, trainerId, modus, weiter, onErgebnis }) {
  const [offen, setOffen] = useState(false);
  const [haken, setHaken] = useState(() => a.pruefliste.map(() => false));
  const [gespeichert, setGespeichert] = useState(null);
  const n = haken.filter(Boolean).length;
  const speichern = () => {
    const ok = n === haken.length;
    erfasse({ e: 'aufgabe', tr: trainerId, m: modus.id, sp: a.sp, a: a.id, k: a.k, ok, p: n, max: haken.length });
    setGespeichert({ ok, n });
    onErgebnis?.({ p: n, max: haken.length });
  };
  return (
    <section class="flaeche flaeche--gross aufgabe">
      <div class="ueberschrift-klein ueberschrift-klein--akzent">{a.muster ? 'Zeichnen' : a.art === 'schreiben' ? 'Schreiben' : 'Ausarbeiten'} · {a.titel}</div>
      <div class="aufgabe__text">
        <Rich text={a.text} />
      </div>
      {a.tabelle && <Tabelle {...a.tabelle} />}
      {a.code && <CodeBlock code={a.code} />}
      {(a.netzplan || a.gantt || a.buchsen) && <AufgabenAnsicht aufgabe={{ ...a, felder: a.felder ?? [] }} loesung={offen} />}
      {a.vorlage && (
        <div class="modell__bild">
          <div class="ueberschrift-klein">Vorlage</div>
          <Diagramm d={a.vorlage} marken={false} />
        </div>
      )}
      <p class="trainer-hinweis">
        <Icon name="pencil" groesse={14} />{' '}
        {a.muster
          ? 'Zeichne auf Papier – so wie in der Prüfung. Danach vergleichst du mit der Musterlösung und hakst ab, was du richtig hast.'
          : 'Schreib deine Antwort auf Papier – in ganzen Sätzen, so wie in der Prüfung. Danach vergleichst du mit der Musterlösung und hakst ab, was du drin hast.'}
      </p>
      <div class="aufgabe__knoepfe">
        <Knopf variante={offen ? 'zweit' : 'primaer'} icon={offen ? 'eye-off' : 'eye'} onClick={() => setOffen(!offen)} aria-expanded={offen}>
          {offen ? 'Musterlösung ausblenden' : a.muster ? 'Fertig gezeichnet – Musterlösung zeigen' : 'Fertig – Musterlösung zeigen'}
        </Knopf>
      </div>
      <Aufklapp offen={offen}>
        <div class="modell__loesung">
          <div class="ueberschrift-klein">Musterlösung</div>
          {a.muster && <Diagramm d={a.muster} marken={false} />}
          {a.musterTabelle && <Tabelle {...a.musterTabelle} />}
          {a.musterText && <Rich text={a.musterText} class="text-2" />}
          <div class="modell__pruefliste">
            <div class="zeile">
              <div class="ueberschrift-klein wachsen">Prüfliste – was hast du drin?</div>
              <span class="gedaempft tabellenziffern">
                {n}/{haken.length}
              </span>
            </div>
            {a.art === 'schreiben' && <p class="gedaempft">Sinngemäß reicht. Hast du statt eines Punktes etwas anderes genannt, das auch stimmt und zur Frage passt, setz den Haken trotzdem.</p>}
            {a.pruefliste.map((p, i) => (
              <label key={i} class="modell__punkt">
                <Haken an={haken[i]} label={p} onWechsel={(v) => setHaken(haken.map((h, j) => (j === i ? v : h)))} />
                <span>
                  <Rich text={p} />
                </span>
              </label>
            ))}
            {a.hinweise && (
              <div class="modell__hinweise">
                <Rich text={a.hinweise} />
              </div>
            )}
            <div class="aufgabe__knoepfe">
              <Knopf variante="primaer" icon="check" disabled={!!onErgebnis && !!gespeichert} onClick={speichern}>
                Selbstbewertung speichern
              </Knopf>
              {weiter && (
                <Knopf variante="geist" iconRechts="arrow-right" onClick={weiter}>
                  Nächste Aufgabe
                </Knopf>
              )}
            </div>
            {gespeichert && (
              <div class={`sql-urteil ${gespeichert.ok ? 'sql-urteil--gut' : 'sql-urteil--falsch'} erscheinen`} role="status">
                <Icon name={gespeichert.ok ? 'party-popper' : 'notebook-pen'} groesse={18} />
                <span>
                  {gespeichert.ok
                    ? 'Alles drin – stark!'
                    : `${gespeichert.n} von ${haken.length} Punkten. Schau dir die fehlenden Punkte an und mach die Aufgabe später noch einmal.`}
                </span>
              </div>
            )}
          </div>
        </div>
      </Aufklapp>
    </section>
  );
}

// ---------- Galerie: alle Aufgaben mit Lösung (zur Durchsicht) ----------

export function Galerie({ aufgaben, notation }) {
  return (
    <div class="modell modell--galerie">
      {notation}
      {aufgaben.map((a) => (
        <section key={a.id} class="flaeche flaeche--gross aufgabe" data-aufgabe={a.id}>
          <div class="zeile">
            <div class="ueberschrift-klein ueberschrift-klein--akzent wachsen">
              {a.id} · {artName(a) ?? 'Zeichnen'} · {a.titel}
            </div>
            <Marke>{(a.raum ?? ['AP1', 'AP2']).join(' · ')}</Marke>
          </div>
          <Rich text={a.text} />
          {a.tabelle && <Tabelle {...a.tabelle} />}
          {a.code && <CodeBlock code={a.code} />}
          {(a.netzplan || a.gantt || a.buchsen) && <AufgabenAnsicht aufgabe={{ ...a, felder: a.felder ?? [] }} eingaben={{}} setze={() => {}} />}
          {(a.netzplan || a.gantt || a.buchsen) && a.felder && <AufgabenAnsicht aufgabe={{ ...a, felder: a.felder ?? [] }} eingaben={{}} setze={() => {}} loesung />}
          {a.diagramm && <Diagramm d={a.diagramm} />}
          {a.diagramm && a.felder && <Diagramm d={a.diagramm} luecken={lueckenFuer(a, {}, null, true)} marken={false} />}
          {a.vorlage && <Diagramm d={a.vorlage} marken={false} />}
          {a.rechenblatt && <Tabelle kopf={a.rechenblatt.kopf} zeilen={a.rechenblatt.zeilen.map((z) => (z.zellen ?? z).map((c) => (c?.feld ? `[${c.feld}]` : (c?.text ?? c))))} />}
          {a.felder && (
            <ol class="modell__galerie-felder">
              {a.felder.map((f) => (
                <li key={f.id}>
                  <strong>[{f.id}]</strong> {f.label} → <span class="text-gut">{f.erwartet}</span>
                  {f.optionen && <span class="gedaempft"> (Auswahl: {f.optionen.join(' | ')})</span>}
                </li>
              ))}
            </ol>
          )}
          {a.loesung && (
            <ol class="rechenweg__schritte">
              {a.loesung.map((s, i) => (
                <li key={i}>
                  <Rich text={s} />
                </li>
              ))}
            </ol>
          )}
          {a.muster && <Diagramm d={a.muster} marken={false} />}
          {a.musterTabelle && <Tabelle {...a.musterTabelle} />}
          {a.musterText && <Rich text={a.musterText} />}
          {a.pruefliste && (
            <ul>
              {a.pruefliste.map((p, i) => (
                <li key={i}>
                  <Rich text={p} />
                </li>
              ))}
            </ul>
          )}
          {a.hinweise && <Rich text={a.hinweise} class="text-2" />}
        </section>
      ))}
    </div>
  );
}
