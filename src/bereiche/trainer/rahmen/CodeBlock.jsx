// Code-Anzeige mit Zeilennummern und Hervorhebung

import { hervorheben } from '../code/pseudo.js';

export function CodeBlock({ code, aktiv, markiere = [], fehler, klickbar, onZeile, gewaehlt }) {
  const zeilen = code.split('\n');
  const python = /^\s*(def \w+\(|for \w+ in .*:|print\()/m.test(code);
  return (
    <pre class="codeblock" aria-label="Quelltext">
      {zeilen.map((z, i) => {
        const nr = i + 1;
        const Tag = klickbar ? 'button' : 'div';
        return (
          <Tag
            key={i}
            type={klickbar ? 'button' : undefined}
            class={`codezeile ${aktiv === nr ? 'codezeile--aktiv' : ''} ${markiere.includes(nr) ? 'codezeile--markiert' : ''} ${fehler === nr ? 'codezeile--fehler' : ''} ${gewaehlt === nr ? 'codezeile--gewaehlt' : ''}`}
            onClick={klickbar ? () => onZeile(nr) : undefined}
          >
            <span class="codezeile__nr">{nr}</span>
            <span class="codezeile__text">
              {hervorheben(z, python).map((t, j) => (
                <span key={j} class={`hl-${t.art}`}>
                  {t.text}
                </span>
              ))}
              {z === '' ? ' ' : null}
            </span>
          </Tag>
        );
      })}
    </pre>
  );
}
