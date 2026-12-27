// Nachschlagewerk: gestrichener Stoff, der nicht mehr gelernt wird. Nur zum Nachlesen – ohne Karten, Haken und Punkte.

import { useEffect, useMemo, useState } from 'preact/hooks';
import { inhalt } from '../../daten/inhalt.js';
import { link } from '../../router.js';
import { Icon, Suchfeld, Leer, Knopf, Rich, Treffer } from '../../ui/bausteine.jsx';

// Treffer im Titel vor Treffern im Text
export function sucheNachschlagen(suche, raum) {
  const s = suche.trim().toLowerCase();
  if (!s) return [];
  const imRaum = inhalt.nachschlagen.filter((e) => e.raum === raum);
  const titel = imRaum.filter((e) => e.titel.toLowerCase().includes(s));
  return [...titel, ...imRaum.filter((e) => !titel.includes(e) && e.text.toLowerCase().includes(s))];
}

export function Eintrag({ e, suche = '', offen, onUmschalten, mitThema = true }) {
  const thema = inhalt.sp.get(e.thema);
  return (
    <li class={`np-zeile ${offen ? 'np-zeile--offen' : ''}`} id={`nach-${e.id}`}>
      <div class="np-zeile__kopf">
        <button type="button" class="np-zeile__knopf" aria-expanded={offen} onClick={onUmschalten}>
          <span class="np-zeile__kurz">
            <Treffer text={e.titel} suche={suche} />
          </span>
        </button>
      </div>
      {offen && (
        <div class="np-zeile__auf">
          <Rich class="np-erkl__text" text={e.text} />
          <div class="np__meta">
            <div>Warum nicht im Lernplan: {e.grund}</div>
            {mitThema && thema && (
              <div>
                Gehört zu <a href={link(thema.raum, 'lernen', null, { sp: thema.id })}>{thema.titel}</a>
              </div>
            )}
          </div>
        </div>
      )}
    </li>
  );
}

export function Nachschlagewerk({ raum, params }) {
  const [suche, setSuche] = useState('');
  const [auf, setAuf] = useState(params.eintrag ?? null);
  useEffect(() => {
    if (!params.eintrag) return;
    setSuche('');
    setAuf(params.eintrag);
    setTimeout(() => document.getElementById(`nach-${params.eintrag}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  }, [params]);
  const alle = inhalt.nachschlagen.filter((e) => e.raum === raum);
  const liste = useMemo(() => (suche.trim() ? sucheNachschlagen(suche, raum) : alle), [suche, raum]);
  const gruppen = new Map();
  for (const e of liste) gruppen.set(e.thema, [...(gruppen.get(e.thema) ?? []), e]);
  return (
    <div class="nachschlagen">
      <header class="seitenkopf">
        <div>
          <div class="ueberschrift-klein ueberschrift-klein--akzent">Nachschlagen</div>
          <h1 class="seitenkopf__titel">Nachschlagewerk</h1>
          <p class="seitenkopf__text">
            Stoff, der beim Umbau aus dem Lernplan geflogen ist. Du musst ihn nicht lernen: Er hat keine Karten und zählt nicht zum Fortschritt. Die Texte sind
            die alten Erklärungen, unverändert.
          </p>
        </div>
      </header>
      <div class="lernen__leiste">
        <span class="gedaempft">
          {liste.length} {liste.length === 1 ? 'Eintrag' : 'Einträge'}
        </span>
        <span class="wachsen" />
        <Suchfeld wert={suche} onEingabe={setSuche} platzhalter="Im Nachschlagewerk suchen …" />
      </div>
      {!liste.length ? (
        <div class="flaeche">
          <Leer icon="search" titel={alle.length ? 'Nichts gefunden' : 'Hier ist noch nichts abgelegt'} aktion={suche ? <Knopf onClick={() => setSuche('')}>Suche leeren</Knopf> : null} />
        </div>
      ) : (
        [...gruppen].map(([thema, eintraege]) => (
          <section key={thema} class="flaeche nachschlagen__gruppe">
            <h2 class="ueberschrift-klein">
              <Icon name="book-open" groesse={13} /> {inhalt.sp.get(thema)?.titel}
            </h2>
            <ul class="np-zeilen">
              {eintraege.map((e) => (
                <Eintrag key={e.id} e={e} suche={suche.trim()} offen={auf === e.id} onUmschalten={() => setAuf(auf === e.id ? null : e.id)} mitThema={false} />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
