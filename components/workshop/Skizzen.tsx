/*
  SKIZZEN – Platzhalter für Fotos auf der Seite des Accessoire-Workshops
  ---------------------------------------------------------------------
  Schlichte Zeichnungen in den Farben der Website, solange es noch keine
  eigenen Fotos gibt. Sobald ein Foto da ist: Datei nach /public legen und
  in lib/workshop.ts bei ACCESSOIRE_ARTEN als foto eintragen – dann
  erscheint das Foto statt der Skizze.
*/

const LEDER = "#e3cdb0";
const LEDER_DUNKEL = "#c9a47c";
const LINIE = "rgb(138 90 55)"; // cognac
const NAHT = "rgb(109 69 39)"; // cognac-deep
const METALL = "rgb(120 109 95)"; // stone
const PAPIER = "#fffdf8";

const strich = { stroke: LINIE, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const naht = { stroke: NAHT, strokeWidth: 1.6, strokeDasharray: "4 4", fill: "none", strokeLinecap: "round" as const };
const metall = { stroke: METALL, strokeWidth: 3, fill: "none" };

function Anhaenger() {
  return (
    <>
      {/* Schlüssel */}
      <circle cx="74" cy="84" r="13" {...strich} fill={PAPIER} stroke={METALL} />
      <path d="M71 97 V162 M71 142 H82 M71 154 H86" {...strich} stroke={METALL} fill="none" />
      {/* Ring */}
      <circle cx="100" cy="58" r="22" {...metall} />
      {/* Lederband */}
      <rect x="80" y="78" width="40" height="122" rx="20" {...strich} fill={LEDER} />
      <rect x="86" y="84" width="28" height="110" rx="14" {...naht} />
      <circle cx="100" cy="96" r="5" fill={METALL} />
      {/* kleiner Taschenanhänger */}
      <path d="M140 96 c-10 -14 -30 -4 -18 14 l18 20 l18 -20 c12 -18 -8 -28 -18 -14 z" {...strich} fill={LEDER_DUNKEL} />
      <path d="M140 104 c-6 -8 -18 -2 -11 8 l11 12 l11 -12 c7 -10 -5 -16 -11 -8 z" {...naht} />
      <path d="M140 96 V70 a8 8 0 0 0 -8 -8" {...metall} />
    </>
  );
}

function Taeschchen() {
  return (
    <>
      {/* Karabiner */}
      <circle cx="58" cy="70" r="9" {...metall} />
      <path d="M58 79 V96" {...metall} />
      {/* Körper */}
      <rect x="40" y="92" width="120" height="96" rx="10" {...strich} fill={LEDER} />
      <rect x="47" y="99" width="106" height="82" rx="6" {...naht} />
      {/* Klappe */}
      <path d="M40 104 Q40 92 52 92 H148 Q160 92 160 104 V128 Q100 150 40 128 Z" {...strich} fill={LEDER_DUNKEL} />
      <path d="M47 104 Q47 99 54 99 H146 Q153 99 153 104 V124 Q100 143 47 124 Z" {...naht} />
      {/* Druckknopf */}
      <circle cx="100" cy="132" r="7" fill={METALL} />
      <circle cx="100" cy="132" r="3" fill={PAPIER} />
    </>
  );
}

function Kartenhalter() {
  return (
    <>
      <rect x="45" y="72" width="110" height="128" rx="7" {...strich} fill={LEDER_DUNKEL} />
      {/* Karte */}
      <rect x="58" y="56" width="84" height="62" rx="5" {...strich} stroke={METALL} fill={PAPIER} />
      <path d="M58 72 H142" stroke={METALL} strokeWidth="6" />
      <path d="M68 98 H100" stroke={METALL} strokeWidth="2" />
      {/* vordere Tasche */}
      <rect x="45" y="118" width="110" height="82" rx="7" {...strich} fill={LEDER} />
      <path d="M52 125 H148 M52 125 V193 H148 V125" {...naht} />
      <path d="M85 118 q15 10 30 0" {...strich} fill="none" />
    </>
  );
}

function Kabel() {
  return (
    <>
      {/* aufgerolltes Kabel */}
      <ellipse cx="100" cy="128" rx="58" ry="34" {...metall} />
      <ellipse cx="100" cy="134" rx="52" ry="30" {...metall} />
      <ellipse cx="100" cy="122" rx="52" ry="30" {...metall} />
      <path d="M150 140 q20 10 18 40" {...metall} />
      <rect x="160" y="178" width="16" height="22" rx="3" fill={PAPIER} stroke={METALL} strokeWidth="2.5" />
      {/* Lederband um das Kabel */}
      <rect x="82" y="76" width="36" height="106" rx="18" {...strich} fill={LEDER} />
      <rect x="88" y="82" width="24" height="94" rx="12" {...naht} />
      <circle cx="100" cy="98" r="7" fill={METALL} />
      <circle cx="100" cy="98" r="3" fill={PAPIER} />
    </>
  );
}

function Lesezeichen() {
  return (
    <>
      {/* Buchseite */}
      <rect x="34" y="58" width="132" height="150" rx="3" {...strich} stroke={METALL} fill={PAPIER} />
      {[82, 96, 110, 124, 138, 152, 166, 180].map((y, i) => (
        <path key={y} d={`M48 ${y} H${i < 3 ? 108 : 152}`} stroke={METALL} strokeOpacity="0.45" strokeWidth="2" />
      ))}
      {/* Eck-Lesezeichen */}
      <path d="M100 58 H166 V124 Z" {...strich} fill={LEDER} />
      <path d="M112 64 H160 V112" {...naht} />
    </>
  );
}

function Feuerzeug() {
  return (
    <>
      {/* Feuerzeug-Kopf */}
      <rect x="82" y="58" width="36" height="34" rx="4" fill={PAPIER} stroke={METALL} strokeWidth="2.5" />
      <rect x="90" y="50" width="12" height="10" rx="2" fill={PAPIER} stroke={METALL} strokeWidth="2.5" />
      {/* Hülle */}
      <rect x="72" y="82" width="56" height="120" rx="12" {...strich} fill={LEDER} />
      <path d="M79 90 V194 M121 90 V194" {...naht} />
      {/* Schlaufe mit Ring */}
      <path d="M72 96 H58 a8 8 0 0 0 0 16 H72" {...strich} fill={LEDER_DUNKEL} />
      <circle cx="46" cy="104" r="10" {...metall} />
    </>
  );
}

function Brillenetui() {
  return (
    <>
      {/* Brille, halb im Etui */}
      <circle cx="80" cy="102" r="20" {...metall} />
      <circle cx="122" cy="102" r="20" {...metall} />
      <path d="M100 100 q1 -6 2 0" {...metall} />
      {/* Etui */}
      <rect x="40" y="108" width="122" height="64" rx="32" {...strich} fill={LEDER} />
      <rect x="47" y="115" width="108" height="50" rx="25" {...naht} />
      <path d="M40 130 Q101 150 162 130" {...strich} fill="none" />
      <circle cx="101" cy="141" r="6" fill={METALL} />
      <circle cx="101" cy="141" r="2.5" fill={PAPIER} />
    </>
  );
}

function Idee() {
  return (
    <>
      {/* Blatt mit Skizze */}
      <rect x="44" y="52" width="112" height="146" rx="3" {...strich} stroke={METALL} fill={PAPIER} />
      <path d="M72 96 H128 Q134 96 134 102 V146 Q134 152 128 152 H72 Q66 152 66 146 V102 Q66 96 72 96 Z" {...naht} stroke={LINIE} />
      <path d="M66 112 Q100 128 134 112" {...naht} stroke={LINIE} />
      <circle cx="100" cy="122" r="4" fill="none" stroke={LINIE} strokeWidth="1.6" />
      <path d="M60 172 H112 M60 182 H96" stroke={METALL} strokeOpacity="0.45" strokeWidth="2" />
      {/* Bleistift */}
      <g transform="rotate(-38 150 178)">
        <rect x="112" y="171" width="64" height="14" rx="2" {...strich} fill={LEDER_DUNKEL} />
        <path d="M112 171 L98 178 L112 185 Z" {...strich} fill={PAPIER} />
        <path d="M98 178 L103 175.5 L103 180.5 Z" fill={METALL} />
      </g>
    </>
  );
}

const SKIZZEN: Record<string, () => JSX.Element> = {
  anhaenger: Anhaenger,
  taeschchen: Taeschchen,
  kartenhalter: Kartenhalter,
  brillenetui: Brillenetui,
  kabel: Kabel,
  lesezeichen: Lesezeichen,
  feuerzeug: Feuerzeug,
  idee: Idee,
};

/** Zeichnung eines Accessoires (Seitenverhältnis 4:5) */
export function Skizze({ id, className = "" }: { id: string; className?: string }) {
  const Inhalt = SKIZZEN[id];
  return (
    <svg viewBox="0 0 200 250" className={className} aria-hidden="true" focusable="false">
      {Inhalt ? <Inhalt /> : null}
    </svg>
  );
}

/** Kleiner Hinweis auf einem Platzhalter */
export function FotoFolgt() {
  return (
    <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[0.6rem] uppercase tracking-eyebrow text-stone">
      Foto folgt
    </span>
  );
}
