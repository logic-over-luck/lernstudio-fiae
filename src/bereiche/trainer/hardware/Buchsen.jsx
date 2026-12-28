// Buchsen von vorn, einfach gezeichnet und untereinander maßstäblich (4 Einheiten je Millimeter), für feste Aufgaben mit dem
// Feld `buchsen: ['usb-c', 'hdmi', …]`. Vor der Lösung stehen nur Nummern darunter, danach auch die Namen.

const reihe = (n, x0, dx, y, r = 1.6) => Array.from({ length: n }, (_, i) => <circle key={`${y}-${i}`} class="buchse__stift" cx={x0 + i * dx} cy={y} r={r} />);
const kontakte = (n, x0, dx, y, b, h) => Array.from({ length: n }, (_, i) => <rect key={`${y}-${i}`} class="buchse__stift" x={x0 + i * dx} y={y} width={b} height={h} />);

// b, h = Platzbedarf; bild = Zeichnung in diesem Feld
export const BUCHSEN = {
  'usb-a': {
    name: 'USB-A',
    b: 56,
    h: 26,
    bild: (
      <>
        <rect class="buchse__rand" x="2" y="2" width="52" height="22" rx="1.5" />
        <rect class="buchse__zunge" x="7" y="5" width="42" height="7" />
        {kontakte(4, 11, 10, 9, 5, 3)}
      </>
    ),
  },
  'usb-b': {
    name: 'USB-B',
    b: 40,
    h: 36,
    bild: (
      <>
        <path class="buchse__rand" d="M10 2 H30 L38 10 V34 H2 V10 Z" />
        <rect class="buchse__zunge" x="12" y="14" width="16" height="12" />
        {kontakte(2, 14, 8, 12, 4, 2)}
        {kontakte(2, 14, 8, 26, 4, 2)}
      </>
    ),
  },
  'usb-c': {
    name: 'USB-C',
    b: 40,
    h: 17,
    bild: (
      <>
        <rect class="buchse__rand" x="2" y="2" width="36" height="13" rx="6.5" />
        <rect class="buchse__zunge" x="8" y="7" width="24" height="3" rx="1" />
      </>
    ),
  },
  rj45: {
    name: 'RJ45',
    b: 54,
    h: 48,
    bild: (
      <>
        <rect class="buchse__rand" x="2" y="2" width="50" height="44" rx="2" />
        <path class="buchse__zunge" d="M7 7 H47 V32 H38 V37 H33 V41 H21 V37 H16 V32 H7 Z" />
        {kontakte(8, 11.5, 4, 7, 2, 9)}
      </>
    ),
  },
  hdmi: {
    name: 'HDMI',
    b: 62,
    h: 26,
    bild: (
      <>
        <path class="buchse__rand" d="M2 2 H60 V14 L52 20 V24 H10 V20 L2 14 Z" />
        <rect class="buchse__zunge" x="10" y="9" width="42" height="5" />
      </>
    ),
  },
  displayport: {
    name: 'DisplayPort',
    b: 70,
    h: 25,
    bild: (
      <>
        <path class="buchse__rand" d="M2 2 H68 V23 H12 L2 14 Z" />
        <rect class="buchse__zunge" x="13" y="8" width="48" height="5" />
      </>
    ),
  },
  dvi: {
    name: 'DVI',
    b: 154,
    h: 40,
    bild: (
      <>
        <circle class="buchse__schraube" cx="10" cy="20" r="7" />
        <circle class="buchse__schraube" cx="144" cy="20" r="7" />
        <path class="buchse__rand" d="M25 3 H129 Q133 3 132 7 L127 33 Q126 37 122 37 H32 Q28 37 27 33 L22 7 Q21 3 25 3 Z" />
        {reihe(8, 60, 8, 12, 1.9)}
        {reihe(8, 60, 8, 20, 1.9)}
        {reihe(8, 60, 8, 28, 1.9)}
        <rect class="buchse__stift" x="32" y="18.5" width="17" height="3" />
      </>
    ),
  },
  vga: {
    name: 'VGA',
    b: 122,
    h: 38,
    bild: (
      <>
        <circle class="buchse__schraube" cx="10" cy="19" r="7" />
        <circle class="buchse__schraube" cx="112" cy="19" r="7" />
        <path class="buchse__rand" d="M28 2 H94 Q99 2 98 7 L93 31 Q92 36 88 36 H34 Q30 36 29 31 L24 7 Q23 2 28 2 Z" />
        {reihe(5, 41, 10, 11, 1.9)}
        {reihe(5, 36, 10, 19, 1.9)}
        {reihe(5, 41, 10, 27, 1.9)}
      </>
    ),
  },
  kaltgeraet: {
    name: 'Kaltgeräteanschluss (Strom)',
    b: 106,
    h: 74,
    bild: (
      <>
        <path class="buchse__rand" d="M20 2 H86 L104 18 V72 H2 V18 Z" />
        <rect class="buchse__stift" x="49" y="16" width="8" height="18" />
        <rect class="buchse__stift" x="23" y="36" width="8" height="18" />
        <rect class="buchse__stift" x="75" y="36" width="8" height="18" />
      </>
    ),
  },
  klinke: {
    name: 'Klinke 3,5 mm',
    b: 30,
    h: 30,
    bild: (
      <>
        <circle class="buchse__rand" cx="15" cy="15" r="13" />
        <circle class="buchse__loch" cx="15" cy="15" r="7" />
      </>
    ),
  },
};

export function Buchsen({ arten, loesung }) {
  return (
    <ol class="buchsen" aria-label="Buchsen von vorn">
      {arten.map((art, i) => {
        const { name, b, h, bild } = BUCHSEN[art];
        return (
          <li key={i} class="buchse">
            <svg viewBox={`0 0 ${b} ${h}`} width={b} height={h} role="img" aria-label={loesung ? name : `Buchse ${i + 1}`}>
              {bild}
            </svg>
            <span class="buchse__nr">{i + 1}</span>
            {loesung && <span class="buchse__name">{name}</span>}
          </li>
        );
      })}
    </ol>
  );
}
