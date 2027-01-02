// Eine Block-Karte im Lernplan: zugeklappt Kopfzeile, aufgeklappt links die Stichpunkte,
// rechts die Details des gewählten Stichpunkts. Wiederholt wird mit den Lernkarten (offene Karten).

import { useState } from 'preact/hooks';
import { inhalt } from '../../daten/inhalt.js';
import { erfasse } from '../../lernstand/store.js';
import { kartenZustand, sitztStand } from '../../lernstand/ableiten.js';
import { useEinstellung } from '../../lernstand/einstellungen.js';
import { geheZu, link } from '../../router.js';
import { Icon, Knopf, SymbolKnopf, Haken, StufenMarke, BlockMarke, Marke, Aufklapp, Ring, Rich, Treffer } from '../../ui/bausteine.jsx';
import { pruefungenText, punkteText, terminName } from '../../daten/wichtigkeit.js';
import { melde, bestaetige } from '../../ui/dialog.jsx';
import { uebungenFuer, uebungenFuerBlock } from '../trainer/verzeichnis.js';
import { kopiere } from './lernprompt.js';
import { ZustandMarke } from '../aufgaben/Zustand.jsx';
import { poolFuer } from '../trainer/wiederholung.js';
import { kiErgebnisOeffnen } from './KiErgebnis.jsx';
import { relativ } from '../../lernstand/zeit.js';
import { promptStichpunkt, promptBlock, hatFesteBlockPrompts } from './lernprompt-neu.js';

export const ART_ICON = { Wissen: 'book-open', Rechnen: 'calculator', Zeichnen: 'shapes', Schreiben: 'code-xml' };

async function promptKopieren(text, was = 'Lernprompt') {
  const ok = await kopiere(text);
  melde(ok ? `${was} kopiert – füge ihn in deinen KI-Chat ein.` : 'Kopieren hat nicht geklappt. Bitte erneut versuchen.', { icon: 'copy', fehler: !ok });
}

// Block-Prompt: AP1 der feste Prompt des nächsten offenen Stichpunkts, sonst nur offene Stichpunkte;
// ist alles abgehakt, ein Wiederholungs-Prompt (lernprompt-neu.js)
function blockPromptKopieren(block, stand) {
  const { text, was } = promptBlock(block, inhalt, stand);
  promptKopieren(text, was);
}

export function BlockKarte({ block, zustand: z, stand, offen, onUmschalten, auswahl, onAuswahl, suche, treffer, raum }) {
  const kartenIds = inhalt.kartenJeBlock.get(block.id) ?? [];
  const uebungen = uebungenFuerBlock(block.sp).filter((u) => u.modus.sp.some((id) => block.sp.includes(id)));
  const gewaehlt = auswahl && block.sp.includes(auswahl) ? auswahl : (block.sp.find((id) => !stand.spErledigt.has(id)) ?? block.sp[0]);

  const blockHaken = async (an) => {
    if (an) {
      const offeneSp = block.sp.filter((id) => !stand.spErledigt.has(id));
      erfasse(...offeneSp.map((id) => ({ e: 'sp', id, an: true })));
      if (offeneSp.length > 1)
        melde(`${offeneSp.length} Stichpunkte abgehakt.`, {
          aktion: { text: 'Rückgängig', ausfuehren: () => erfasse(...offeneSp.map((id) => ({ e: 'sp', id, an: false }))) },
        });
    } else {
      const ok = await bestaetige({
        titel: 'Block wieder öffnen?',
        text: `Alle ${block.sp.length} Stichpunkte von „${block.titel}" werden wieder als offen markiert, die Punkte dafür werden abgezogen. Schon bewertete Lernkarten behalten ihren Stand.`,
        ja: 'Wieder öffnen',
      });
      if (ok) erfasse(...block.sp.map((id) => ({ e: 'sp', id, an: false })));
    }
  };

  return (
    <article
      id={`block-${block.id}`}
      class={`block ${offen ? 'block--offen' : ''} ${z.fertig ? 'block--fertig' : ''}`}
    >
      <div class="block__kopf" onClick={onUmschalten}>
        <Haken an={z.fertig} teil={z.angefangen} gross onWechsel={blockHaken} label={`Block ${block.titel} abhaken`} />
        <div class="block__titelbereich">
          <div class="block__titelzeile">
            <h3 class="block__titel">
              <button
                class="block__titelknopf"
                aria-expanded={offen}
                aria-controls={`block-inhalt-${block.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onUmschalten();
                }}
              >
                <Treffer text={block.titel} suche={suche} />
              </button>
            </h3>
            <BlockMarke w={block.wichtig} />
          </div>
          {block.satz && <p class="block__satz">{block.satz}</p>}
        </div>
        <div class="block__aktionen" onClick={(e) => e.stopPropagation()}>
          <span class="block__stand" data-tip={`${z.erledigt} von ${z.gesamt} Stichpunkten erledigt`}>
            <Ring wert={z.anteil} groesse={18} />
            <span class="tabellenziffern">
              {z.erledigt}/{z.gesamt}
            </span>
          </span>
          {uebungen.length > 0 ? (
            <SymbolKnopf icon="target" label="Üben" onClick={() => geheZu(raum, 'trainer', uebungen[0].trainer.id, { modus: uebungen[0].modus.id })} />
          ) : (
            <span class="symbolknopf-platz" aria-hidden="true" />
          )}
          <SymbolKnopf
            icon="copy"
            label={z.fertig ? 'Wiederholungs-Prompt kopieren' : hatFesteBlockPrompts(block, inhalt) ? 'Lernprompt kopieren (nächster offener Stichpunkt)' : 'Lernprompt kopieren (nur offene Stichpunkte)'}
            onClick={() => blockPromptKopieren(block, stand)}
          />
          <Knopf
            groesse="s"
            variante="akzent"
            icon="layers"
            zahl={kartenIds.length}
            disabled={!kartenIds.length}
            onClick={() => geheZu(raum, 'karten', 'sitzung', { quelle: `block:${block.id}` })}
          >
            Lernkarten
          </Knopf>
          <SymbolKnopf icon="chevron-down" label={offen ? 'Zuklappen' : 'Aufklappen'} class="block__pfeil" onClick={onUmschalten} />
        </div>
      </div>

      <Aufklapp offen={offen}>
        <div class="block__inhalt" id={`block-inhalt-${block.id}`}>
          <div class="block__links">
            <div class="ueberschrift-klein block__spalte-titel">
              <Icon name="list-checks" groesse={13} /> Stichpunkte
            </div>
            <ul class="sp-liste">
              {block.sp.map((id) => (
                <SpZeile key={id} sp={inhalt.sp.get(id)} an={stand.spErledigt.has(id)} gewaehlt={id === gewaehlt} onWahl={() => onAuswahl(id)} suche={suche} treffer={treffer.has(id)} stand={stand} />
              ))}
            </ul>
          </div>
          <div class="block__rechts">
            <SpDetail key={gewaehlt} sp={inhalt.sp.get(gewaehlt)} stand={stand} raum={raum} />
          </div>
        </div>
      </Aufklapp>
    </article>
  );
}

function SpZeile({ sp, an, gewaehlt, onWahl, suche, treffer, stand }) {
  const notiz = stand.notizen.has(sp.id);
  return (
    <li class={`sp ${gewaehlt ? 'sp--gewaehlt' : ''} ${an ? 'sp--erledigt' : ''} ${treffer && suche ? 'sp--treffer' : ''}`}>
      <Haken
        an={an}
        onWechsel={(neu) => {
          erfasse({ e: 'sp', id: sp.id, an: neu });
          const offen = (inhalt.kartenJeSp.get(sp.id) ?? []).filter((k) => !stand.karten.has(k)).length;
          const erste = sp.aufgabenWdh ? ' Die erste Aufgabe dazu kommt in ein paar Tagen.' : '';
          if (neu && (offen || erste)) melde(`${offen ? `${offen} Lernkarten sind jetzt offen.` : ''}${erste}`.trim(), { icon: 'layers' });
        }}
        label={`${sp.titel} abhaken`}
      />
      <button class="sp__knopf" aria-pressed={gewaehlt} onClick={onWahl}>
        <span class="sp__titel">
          <Treffer text={sp.titel} suche={suche} />
        </span>
        <span class="sp__info">
          {notiz && <Icon name="notebook-pen" groesse={13} />}
          <ZustandMarke stand={stand} id={sp.id} nurSitzt />
          <StufenMarke w={sp.wichtig} />
          {/* fester Platz, auch ohne Symbol – so stehen die Abzeichen aller Zeilen genau untereinander */}
          <span class="sp__art" data-tip={sp.art !== 'Wissen' ? sp.art : undefined}>
            {sp.art !== 'Wissen' && <Icon name={ART_ICON[sp.art]} groesse={13} />}
          </span>
          <Icon name="chevron-right" groesse={14} class="sp__pfeil" />
        </span>
      </button>
      <SymbolKnopf icon="copy" groesse="s" label={`Lernprompt kopieren: ${sp.titel}`} class="sp__kopie" onClick={() => promptKopieren(promptStichpunkt(sp, inhalt, stand))} />
    </li>
  );
}

function SpDetail({ sp, stand, raum }) {
  const [notizOffen, setNotizOffen] = useState(stand.notizen.has(sp.id));
  const kartenIds = inhalt.kartenJeSp.get(sp.id) ?? [];
  const kz = kartenZustand(stand, kartenIds);
  const uebungen = uebungenFuer(sp.id);
  const gegen = sp.gegen.map((id) => inhalt.sp.get(id)).filter(Boolean);
  const aufgaben = stand.aufgaben.get(sp.id);
  const plan = stand.plan.get(sp.id);
  const wackelt = sp.koennen.filter(([k]) => stand.wackelt.has(k)).length;
  const nachschlagen = inhalt.nachschlagenJeSp.get(sp.id) ?? [];

  return (
    <div class="sp-detail erscheinen">
      <div class="sp-detail__kopf">
        <div class="ueberschrift-klein block__spalte-titel">
          <Icon name={ART_ICON[sp.art]} groesse={13} /> {sp.art === 'Wissen' ? 'Stichpunkt' : `Stichpunkt · ${sp.art}`}
        </div>
      </div>
      <h4 class="sp-detail__titel">{sp.titel}</h4>
      <Wichtigkeit sp={sp} raum={raum} />
      <div class="kurz">
        <p class="kurz__ziel">{sp.neu.ziel}</p>
        {sp.neu.kurz && <Rich text={sp.neu.kurz} />}
        {sp.neu.hinweis && (
          <p class="np-hinweis">
            <Icon name="info" groesse={13} /> {sp.neu.hinweis}
          </p>
        )}
        <ImBuch neu={sp.neu} />
      </div>

      <div class="sp-detail__knoepfe">
        <Knopf groesse="s" variante="akzent" icon="layers" zahl={kartenIds.length} disabled={!kartenIds.length} onClick={() => geheZu(raum, 'karten', 'sitzung', { quelle: `sp:${sp.id}` })}>
          Lernkarten
        </Knopf>
        {uebungen.map((u) => (
          <Knopf key={u.trainer.id + u.modus.id} groesse="s" icon="target" onClick={() => geheZu(raum, 'trainer', u.trainer.id, { modus: u.modus.id })}>
            Üben: {u.modus.name}
          </Knopf>
        ))}
        <Knopf groesse="s" variante="geist" icon="copy" onClick={() => promptKopieren(promptStichpunkt(sp, inhalt, stand))}>
          {sp.aufgabenWdh && stand.spErledigt.has(sp.id) ? 'Wiederholungs-Prompt' : 'Lernprompt'}
        </Knopf>
        {sp.aufgabenWdh && (
          <Knopf groesse="s" variante="geist" icon="sparkles" onClick={() => kiErgebnisOeffnen(sp.id)}>
            KI-Ergebnis einfügen
          </Knopf>
        )}
        <Knopf groesse="s" variante="geist" icon="notebook-pen" onClick={() => setNotizOffen(!notizOffen)} aria-pressed={notizOffen}>
          Notiz
        </Knopf>
      </div>

      {plan && (
        <div class="sp-detail__plan">
          <ZustandMarke stand={stand} id={sp.id} />
          <span class="wachsen">
            Nächste Aufgabe <strong>{relativ(plan.faellig, stand.heute)}</strong>
            {!plan.sitzt && (
              <span class="gedaempft">
                {' '}
                · für „Sitzt“ {sp.koennen.length - sitztStand(stand, inhalt, sp.id).offen.length} von {sp.koennen.length} Aussagen nachgewiesen
              </span>
            )}
          </span>
          {poolFuer(sp.id).length > 0 && (
            <Knopf groesse="s" icon="target" onClick={() => geheZu(raum, 'aufgaben', 'runde', { sp: sp.id, n: Date.now() })}>
              Jetzt machen
            </Knopf>
          )}
        </div>
      )}
      {(kz.antworten > 0 || aufgaben || wackelt > 0) && (
        <div class="sp-detail__stand">
          {kz.antworten > 0 && (
            <span>
              Karten: <strong>{kz.sicher}</strong>/{kz.gesamt} sicher
              {kz.faellig ? <span class="text-warn"> · {kz.faellig} fällig</span> : null}
            </span>
          )}
          {aufgaben && (
            <span>
              Aufgaben: <strong>{aufgaben.ok}</strong>/{aufgaben.n} richtig
            </span>
          )}
          {wackelt > 0 && (
            <span class="text-warn">
              {wackelt} {wackelt === 1 ? 'Aussage wackelt' : 'Aussagen wackeln'}
            </span>
          )}
        </div>
      )}

      {notizOffen && <Notiz sp={sp} text={stand.notizen.get(sp.id) ?? ''} />}

      <NeuerRahmen sp={sp} stand={stand} />

      {nachschlagen.length > 0 && (
        <a class="sp-detail__nachschlagen" href={link(raum, 'nachschlagewerk', null, { eintrag: nachschlagen[0].id })}>
          <Icon name="book-open" groesse={13} /> {nachschlagen.length} {nachschlagen.length === 1 ? 'gestrichener Punkt' : 'gestrichene Punkte'} im Nachschlagewerk
        </a>
      )}

      {gegen.length > 0 && (
        <div class="gegen">
          {gegen.map((g) => (
            <a key={g.id} class="gegen__link" href={link(g.raum, 'lernen', null, { sp: g.id })}>
              <Icon name="arrow-left-right" groesse={14} />
              <span>
                Auch in {inhalt.raeume.get(g.raum).name}: <strong>{g.titel}</strong>
              </span>
              <Icon name="arrow-right" groesse={13} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

// Wichtigkeit des Stichpunkts: Stufe, wie oft geprüft, plausibler Bereich; dazu das Fundament (wer darauf aufbaut)
function Wichtigkeit({ sp, raum }) {
  const w = sp.wichtig;
  const fundament = sp.grundlageFuer.map((id) => inhalt.sp.get(id)).filter(Boolean);
  return (
    <div class="sp-wichtig">
      <a class="sp-wichtig__marke" href={link(raum, 'wichtigkeit')} aria-label="Was die Stufen bedeuten">
        <StufenMarke w={w} />
      </a>
      <span class="sp-wichtig__text">
        {pruefungenText(w)}
        {w.system === 'klassen' && w.punkte ? ` · ${punkteText(w)}` : ''}
      </span>
      {w.hinweis && w.x > 0 && <span class="sp-wichtig__text sp-wichtig__hinweis">{w.hinweis}</span>}
      {(w.quer ?? []).map((q) => (
        <Marke key={q.raum} ton="neutral" icon="arrow-left-right" tip={`Der Stoff kam auch in Prüfungen von ${q.name} vor: ${q.termine.map(terminName).join(', ')}. Das zählt nicht zur Stufe hier.`}>
          auch in {q.x} von {q.n} {q.name}
        </Marke>
      ))}
      {fundament.length > 0 && (
        <Marke ton="neutral" icon="layers" tip={`Darauf bauen auf: ${fundament.map((f) => f.titel).join(' · ')}`}>
          Grundlage für {fundament.length}
        </Marke>
      )}
    </div>
  );
}

// Neuer Lernplan: „Baut auf“, Können-Aussagen (einklappbar, P29) und Kür;
// Stufe, Herkunft und Begründungen klein zum Aufklappen.
const STUFE_NAME = { 1: 'Wiedergeben', 2: 'Verstehen', 3: 'Anwenden', 4: 'Beurteilen' };

// Bücher „IT-Berufe“ (Hrsg. Gratzke): GS = Buch 1, FS = Buch 2, FS2 = Buch 3. Seiten sind Druckseiten.
const BUCH_NR = { GS: 1, FS: 2, FS2: 3 };
const BUCH_NAME = { 1: 'IT-Berufe, Grundstufe LF 1–5', 2: 'IT-Berufe, Fachstufe LF 6–9', 3: 'IT-Berufe, Fachstufe LF 10–12' };
const seitenText = (von, bis) => (bis && bis !== von ? `S. ${von}–${bis}` : `S. ${von}`);

// buch:GS-2.4.3-S119 → „Buch 1, 2.4.3, S. 119“; buch:GS-2.4.3-S119-121 → „…, S. 119–121“
function buchText(wert) {
  const m = wert.match(/^(GS|FS2|FS)-([\d.]+?)(?:-S(\d+)(?:-(\d+))?)?$/);
  return m ? `Buch ${BUCH_NR[m[1]]}, ${m[2]}${m[3] ? `, ${seitenText(m[3], m[4])}` : ''}` : wert;
}

// lehrplan:LF2 → „Rahmenlehrplan, Lernfeld 2“ (seit 01.01.2027: Stoff, den der Rahmenlehrplan für das 1. Jahr nennt, der Katalog aber nicht)
function herkunftText(h) {
  const [art, wert] = h.split(':');
  if (art === 'lehrplan') return `Rahmenlehrplan, Lernfeld ${wert.replace(/^LF/, '')}`;
  return art === 'vermutung' ? 'ohne Fundstelle, Vermutung' : art === 'katalog' ? `Katalog ${wert}` : art === 'beleg' ? `Prüfung ${wert}` : art === 'regel' ? `Puffer-Regel ${wert}` : art === 'buch' ? buchText(wert) : h;
}

// „Im Buch“: wo der Stoff des Themas im Lehrbuch steht (neu.buch), sonst was in keinem Buch steht (neu.nichtImBuch)
function ImBuch({ neu }) {
  const stellen = neu.buch ?? [];
  const fehlt = neu.nichtImBuch ?? [];
  if (!stellen.length && !fehlt.length) return null;
  return (
    <p class="np-hinweis np-buch">
      <Icon name="book-open" groesse={13} />
      <span>
        {stellen.length > 0 && (
          <>
            Im Buch:{' '}
            {stellen.map((s, i) => (
              <span key={i} class="np-buch__stelle" data-tip={`${BUCH_NAME[s.buch]} · ${s.titel}`}>
                {i > 0 && ' · '}Buch {s.buch}, {s.abschnitt}, {seitenText(s.von, s.bis)}
              </span>
            ))}
          </>
        )}
        {fehlt.length > 0 && (
          <span class="np-buch__fehlt">
            {stellen.length > 0 ? ' · ' : ''}Nicht im Buch: {fehlt.join(', ')}
          </span>
        )}
      </span>
    </p>
  );
}


// E2: Sprung zu einem Stichpunkt eines früheren Raums (wie Gegenstücke und Befehlspalette)
function spLink(z) {
  return link(z.raum, 'lernen', null, { sp: z.id });
}

// „Baut auf“: Stichpunkte früherer Räume, die hier vorausgesetzt werden, mit Häkchen aus dem Lernstand
function BautAuf({ ids, stand }) {
  const ziele = ids.map((id) => inhalt.sp.get(id)).filter(Boolean);
  if (!ziele.length) return null;
  return (
    <div class="voll__abschnitt np-bautauf">
      <div class="ueberschrift-klein">
        <Icon name="layers" groesse={12} /> Baut auf
      </div>
      <p class="np-bautauf__satz">Das kennst du schon – hier kommt nur das Neue dazu.</p>
      <ul class="np-bautauf__liste">
        {ziele.map((z) => {
          const an = stand.spErledigt.has(z.id);
          return (
            <li key={z.id}>
              <a class={`np-bautauf__link ${an ? 'np-bautauf__link--an' : ''}`} href={spLink(z)}>
                <span class="np-bautauf__status" data-tip={an ? 'Im Lernstand abgehakt' : 'Noch offen'} aria-label={an ? 'abgehakt' : 'offen'}>
                  {an ? <Icon name="check" groesse={11} strich={3} /> : null}
                </span>
                <span class="np-bautauf__titel">{z.titel}</span>
                <span class="np-marke np-bautauf__raum">{inhalt.raeume.get(z.raum)?.name ?? z.raum}</span>
                <Icon name="arrow-right" groesse={13} class="np-bautauf__pfeil" />
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// „neu gegenüber …“ an einer Aussage zu importierten Bausteinen (P36): steht aufgeklappt unter dem Satz
function NeuText({ neu }) {
  const ziele = neu.gegenueber.map((id) => inhalt.sp.get(id)).filter(Boolean);
  return (
    <div class="np-neu">
      {neu.was && <p>{neu.was}</p>}
      {ziele.length > 0 && (
        <p class="np-neu__grundlage">
          Grundlage:{' '}
          {ziele.map((z, i) => (
            <span key={z.id}>
              {i > 0 && ', '}
              <a href={spLink(z)}>{z.titel}</a> <span class="gedaempft">({inhalt.raeume.get(z.raum)?.name ?? z.raum})</span>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

// v2.2: eine Zeile je Aussage mit dem Stichwort `kurz`; antippen klappt Satz, Erklärung, Stufe und Herkunft auf
function Zeile({ kurz, offen, onUmschalten, marken, children }) {
  return (
    <li class={`np-zeile ${offen ? 'np-zeile--offen' : ''}`}>
      <div class="np-zeile__kopf">
        <button type="button" class="np-zeile__knopf" aria-expanded={offen} onClick={onUmschalten}>
          <span class="np-zeile__kurz">{kurz}</span>
        </button>
        {marken && <span class="np-zeile__marken">{marken}</span>}
      </div>
      {offen && (
        <div class="np-zeile__auf">
          {children}
          {/* schmale Bildschirme: die Marken passen nicht immer hinter das Stichwort, hier stehen sie vollständig */}
          {marken && <div class="np-zeile__marken-auf">{marken}</div>}
        </div>
      )}
    </li>
  );
}

function KoennenZeile({ k, text, offen, onUmschalten, marken }) {
  return (
    <>
      <Zeile kurz={k.kurz ?? text} offen={offen} onUmschalten={onUmschalten} marken={marken}>
        <p class="np-zeile__satz">{text}</p>
        {k.neu && <NeuText neu={k.neu} />}
        {k.erklaerung && <Rich class="np-erkl__text" text={k.erklaerung} />}
        <div class="np__meta">
          Stufe {k.stufe} {STUFE_NAME[k.stufe]} · {k.herkunft.map(herkunftText).join(', ')} · <span class="mono">{k.id}</span>
          {k.vorgegeben && <div>In der Prüfung vorgegeben: {k.vorgegeben}</div>}
        </div>
      </Zeile>
    </>
  );
}

const KUER_QUELLE = { podcast: 'IT-Berufe-Podcast', lernzettel: 'Lernzettel', gegenpruefung: 'Gegenprüfung', pruefer: 'Prüfer-Hinweis' };
function kuerQuelle(q) {
  if (q.startsWith('buch:')) return buchText(q.slice(5));
  return KUER_QUELLE[q.split(':')[0]] ?? q;
}

function NeuerRahmen({ sp, stand }) {
  const [offen, setOffen] = useEinstellung('lernen.koennenOffen', true);
  // nur eine Zeile zugleich offen, nicht gespeichert; Kür standardmäßig zu
  const [auf, setAuf] = useState(null);
  const [kuerOffen, setKuerOffen] = useState(false);
  const umschalten = (schluessel) => () => setAuf(auf === schluessel ? null : schluessel);
  const texte = new Map(sp.koennen);
  const { koennen, kuer } = sp.neu;
  return (
    <div class="voll np">
      {sp.neu.bautAuf?.length > 0 && <BautAuf ids={sp.neu.bautAuf} stand={stand} />}
      <div class="voll__abschnitt">
        <div class="ueberschrift-klein np__kopf">
          <button class="np__klapp" aria-expanded={offen} onClick={() => setOffen(!offen)}>
            <span class="np__klapp-titel">
              <Icon name="chevron-right" groesse={12} class="np__klapp-pfeil" />
              Das musst du können
            </span>
            {!offen && (
              <span class="np__zahl">
                {koennen.length} {koennen.length === 1 ? 'Aussage' : 'Aussagen'}
              </span>
            )}
          </button>
        </div>
        <Aufklapp offen={offen}>
          <ol class="koennen np-zeilen">
            {koennen.map((k) => (
              <KoennenZeile key={k.id} k={k} text={texte.get(k.id)} offen={auf === k.id} onUmschalten={umschalten(k.id)} marken={stand.wackelt.has(k.id) ? <Marke ton="warn" tip="In der letzten KI-Sitzung noch unsicher">wackelt</Marke> : null} />
            ))}
          </ol>
        </Aufklapp>
      </div>
      {kuer.length > 0 && (
        <div class="voll__abschnitt np__kuer">
          <div class="ueberschrift-klein np__kopf">
            <button class="np__klapp" aria-expanded={kuerOffen} onClick={() => setKuerOffen(!kuerOffen)}>
              <span class="np__klapp-titel">
                <Icon name="chevron-right" groesse={12} class="np__klapp-pfeil" />
                <Icon name="sparkles" groesse={12} /> Kür ({kuer.length})
              </span>
            </button>
          </div>
          <Aufklapp offen={kuerOffen}>
            <p class="np__kuer-satz">Freiwillig, zählt nicht zum Fortschritt.</p>
            <ul class="np-zeilen np-zeilen--kuer">
              {kuer.map((k, i) => (
                <Zeile key={i} kurz={k.kurz ?? k.text} offen={auf === `kuer#${i}`} onUmschalten={umschalten(`kuer#${i}`)}>
                  <p class="np-zeile__satz">{k.text}</p>
                  <div class="np__meta">
                    {k.quellen?.length > 0 && <div>Quelle: {k.quellen.map(kuerQuelle).join(', ')}</div>}
                  </div>
                </Zeile>
              ))}
            </ul>
          </Aufklapp>
        </div>
      )}
    </div>
  );
}

function Notiz({ sp, text }) {
  const [wert, setWert] = useState(text);
  const speichern = () => {
    if (wert.trim() !== text.trim()) {
      erfasse({ e: 'notiz', id: sp.id, text: wert.trim() });
      melde(wert.trim() ? 'Notiz gespeichert.' : 'Notiz gelöscht.', { icon: 'notebook-pen', dauer: 2000 });
    }
  };
  return (
    <div class="notiz">
      <textarea class="feld" value={wert} placeholder="Eigene Notiz, Eselsbrücke, offene Frage …" onInput={(e) => setWert(e.currentTarget.value)} onBlur={speichern} maxLength={2000} />
      <div class="notiz__fuss gedaempft">Wird beim Verlassen des Feldes gespeichert.</div>
    </div>
  );
}
