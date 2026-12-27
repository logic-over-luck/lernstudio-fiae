// Dialog: Zeilen aus der KI-Sitzung einfügen („… sitzt“ / „… wackelt“). Zeigt vor dem Speichern, was erkannt wurde.
// Öffnen von überall: kiErgebnisOeffnen(spId?) – die Hülle hängt einmal in app.jsx.

import { useMemo, useState } from 'preact/hooks';
import { inhalt } from '../../daten/inhalt.js';
import { erfasse, useLernstand } from '../../lernstand/store.js';
import { Icon, Knopf, Haken } from '../../ui/bausteine.jsx';
import { Dialog, melde } from '../../ui/dialog.jsx';
import { leseKiZeilen } from './ki-ergebnis.js';

let oeffnen = null;
export const kiErgebnisOeffnen = (spId = null) => oeffnen?.({ sp: spId });

export function KiErgebnisDialog() {
  const [offen, setOffen] = useState(null);
  oeffnen = setOffen;
  return offen ? <Inhalt sp={offen.sp} onSchliessen={() => setOffen(null)} /> : null;
}

function Inhalt({ sp, onSchliessen }) {
  const stand = useLernstand();
  const [text, setText] = useState('');
  const [haken, setHaken] = useState(null); // null = Vorschlag übernehmen
  const { themen, unbekannt } = useMemo(() => leseKiZeilen(text, inhalt, sp), [text, sp]);
  const offene = themen.filter((t) => !stand.spErledigt.has(t.sp));
  // Hat die KI den Abhak-Satz mit eingefügt, ist der Haken vorgeschlagen; sonst entscheidet man selbst
  const abhaken = haken ?? /Kannst du abhaken/i.test(text);
  const speichern = () => {
    erfasse(...themen.map((t) => ({ e: 'ki', sp: t.sp, k: t.k })), ...(abhaken ? offene.map((t) => ({ e: 'sp', id: t.sp, an: true })) : []));
    const wackelt = themen.reduce((n, t) => n + Object.values(t.k).filter((x) => !x).length, 0);
    melde(wackelt ? `Gespeichert. ${wackelt} ${wackelt === 1 ? 'Aussage kommt' : 'Aussagen kommen'} früher wieder.` : 'Gespeichert. Alles sitzt fürs Erste.');
    onSchliessen();
  };
  const einfuegen = async () => {
    try {
      setText(await navigator.clipboard.readText());
    } catch {
      melde('Der Browser gibt die Zwischenablage nicht frei. Bitte selbst einfügen (lange drücken oder Strg V).', { fehler: true });
    }
  };
  return (
    <Dialog
      offen
      titel="KI-Ergebnis einfügen"
      icon="sparkles"
      onSchliessen={onSchliessen}
      aktionen={
        <>
          <Knopf variante="geist" onClick={onSchliessen}>
            Abbrechen
          </Knopf>
          <Knopf variante="primaer" disabled={!themen.length} onClick={speichern}>
            Übernehmen
          </Knopf>
        </>
      }
    >
      <p>
        Kopier den Block vom Ende deiner KI-Sitzung hierher: je Aussage eine Zeile mit <strong>sitzt</strong> oder <strong>wackelt</strong>.
      </p>
      <textarea class="feld feld--mono ki-feld" rows={5} value={text} spellcheck={false} placeholder={`${sp ?? 'AP1-11-1-1'}-K1 sitzt\n${sp ?? 'AP1-11-1-1'}-K2 wackelt`} onInput={(e) => setText(e.currentTarget.value)} autoFocus />
      {!text && (
        <Knopf groesse="s" icon="copy" onClick={einfuegen}>
          Aus der Zwischenablage
        </Knopf>
      )}
      {themen.map((t) => {
        const s = inhalt.sp.get(t.sp);
        return (
          <div key={t.sp} class="ki-thema">
            <strong>{s.titel}</strong>
            <ul>
              {s.neu.koennen.map((k) => {
                const wert = t.k[k.id.split('-').at(-1)];
                return (
                  <li key={k.id} class={wert === undefined ? 'gedaempft' : ''}>
                    <Icon name={wert === undefined ? 'circle-dashed' : wert ? 'circle-check' : 'refresh-cw'} groesse={14} class={wert === undefined ? '' : wert ? 'text-gut' : 'text-warn'} />
                    <span class="wachsen">{k.kurz}</span>
                    <span>{wert === undefined ? 'fehlt' : wert ? 'sitzt' : 'wackelt'}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
      {offene.length > 0 && (
        <label class="modell__punkt ki-haken">
          <Haken an={abhaken} label="Als gelernt abhaken" onWechsel={setHaken} />
          <span>{offene.length === 1 ? `„${inhalt.sp.get(offene[0].sp).titel}“ als gelernt abhaken` : `${offene.length} Themen als gelernt abhaken`}</span>
        </label>
      )}
      {text.trim() && !themen.length && <p class="text-warn">Darin steht keine Zeile, die ich zuordnen kann.</p>}
      {unbekannt.length > 0 && (
        <p class="gedaempft">
          Nicht zugeordnet: {unbekannt.slice(0, 3).join(' · ')}
          {unbekannt.length > 3 ? ` und ${unbekannt.length - 3} weitere` : ''}
        </p>
      )}
    </Dialog>
  );
}
