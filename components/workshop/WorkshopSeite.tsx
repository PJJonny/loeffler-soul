import Image from "next/image";
import Reveal from "../Reveal";
import { ZoomImage, type LightboxItem } from "../Lightbox";
import { BewertungenKurz } from "./WorkshopBewertungen";
import {
  ABLAUF,
  ALLGEMEIN,
  ANFRAGE_EMAIL,
  BEDINGUNGEN_LINK,
  BESTAETIGUNG_TEXT,
  KONTAKT_WORKSHOP_LINK,
  MINDESTALTER,
  MINDESTALTER_TEXT,
  MODELL_TEXT,
  PORTEMONNAIE,
  SICHERHEIT_TEXT,
  SNACK,
  STORNO,
  ZAHLUNG_TEXT,
  abPreis,
  euro,
  startzeitenText,
  type WorkshopArt,
} from "@/lib/workshop";

const W = PORTEMONNAIE;

/*
  PORTEMONNAIE-WORKSHOP (/workshops/portemonnaie) – Abschnitte
  ----------------------------------------
  Texte in der Ich-Form (Alina gibt den Workshop allein). Zahlen und
  wiederkehrende Texte kommen aus lib/workshop.ts. Fotos in /public:
  workshop-hero.jpg (zugeklappt, 3:4), Galerie „Dein Ergebnis“:
  workshop-karten.jpg, workshop-offen.jpg, workshop-innen.jpg (je 3:2) und
  workshop-naht.jpg (Detail, 3:4 – in der Galerie als 3:2-Ausschnitt).
*/

const eyebrow = "mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone";
const h2 = "font-display text-3xl font-normal leading-tight text-ink sm:text-4xl";
const linkKlasse = "text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

/* ---------------------------- Einstieg ---------------------------- */

const HERO_BILD: LightboxItem = {
  src: "/workshop-hero.jpg",
  alt: "Zugeklapptes, handgenähtes Portemonnaie aus braunem, strukturiertem Leder mit heller Handnaht",
  caption: "Das Portemonnaie aus dem Workshop",
  width: 1086,
  height: 1448,
};

export function WorkshopEinstieg() {
  const fakten = [
    "ca. 5 Stunden",
    "Allein oder zu zweit",
    "Modell nach Wahl",
    "Material inklusive",
    "Keine Vorkenntnisse nötig",
  ];
  return (
    <section id="workshop" className="relative overflow-hidden bg-cream pt-36 sm:pt-44">
      <div className="mx-auto grid max-w-container items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
        <div className="order-2 lg:order-1">
          <Reveal>
            <a
              href="/workshops"
              className="mb-6 inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-wide text-ink/70 transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span> Alle Workshops
            </a>
            <p className="mb-7 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone">
              <span className="h-px w-8 bg-cognac" />
              {W.name} in Konstanz
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-[2.2rem] font-normal leading-[1.1] text-ink sm:text-[2.8rem] lg:text-[3.3rem]">
              Dein eigenes Portemonnaie, <span className="text-cognac-deep">von Hand</span> genäht.
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <BewertungenKurz href="/workshops#bewertungen" />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              In rund fünf Stunden – je nach Modell – wird aus einem Stück Leder dein eigenes Portemonnaie. Ich bin Alina, Gründerin
              von LOEFFLER SOUL, und zeige dir in meinem Atelier am Münsterplatz jeden Schritt – allein oder
              zu zweit, ganz ohne Vorkenntnisse.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <ul className="mt-7 flex flex-wrap gap-2">
              {fakten.map((f) => (
                <li key={f} className="rounded-full border border-line bg-paper px-4 py-1.5 text-[0.82rem] text-ink/85">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={320}>
            <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
              <a
                href="#buchen"
                className="group inline-flex items-center justify-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso"
              >
                Termin anfragen
                <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                  →
                </span>
              </a>
              <div className="flex items-center justify-center gap-7 sm:justify-start">
                <a href="#ablauf" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/70 hover:text-ink">
                  Ablauf
                </a>
                <a href="#preise" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/70 hover:text-ink">
                  Preise ab {euro(abPreis(W))}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="order-1 lg:order-2">
          {/* Handy und Tablet: Querformat, damit Überschrift und Button früh
              sichtbar sind; Desktop: Hochformat neben dem Text */}
          <figure className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:aspect-[3/4]">
            <ZoomImage items={[HERO_BILD]}>
              <Image
                src={HERO_BILD.src}
                alt={HERO_BILD.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="img-zoom object-cover object-[50%_65%]"
              />
            </ZoomImage>
            <figcaption className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-cream/85 px-4 py-1.5 text-[0.62rem] uppercase tracking-eyebrow text-ink backdrop-blur-[4px]">
              Von dir genäht
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Ergebnis ---------------------------- */

// position: Bildausschnitt in der Galerie (das Detailfoto ist Hochformat)
const ERGEBNIS: (LightboxItem & { position?: string })[] = [
  {
    src: "/workshop-karten.jpg",
    alt: "Aufgeklapptes, handgenähtes Portemonnaie aus braunem Leder mit Karten in den Fächern",
    caption: "Platz für deine Karten",
    width: 1536,
    height: 1024,
  },
  {
    src: "/workshop-offen.jpg",
    alt: "Halb aufgeklapptes Portemonnaie, aufgestellt, mit Karten in den Fächern auf beiden Seiten",
    caption: "Kartenfächer auf beiden Seiten",
    width: 1536,
    height: 1024,
  },
  {
    src: "/workshop-innen.jpg",
    alt: "Aufgeklapptes Portemonnaie aus braunem, strukturiertem Leder, Innenseite mit Handnaht",
    caption: "Aufgeklappt",
    width: 1536,
    height: 1024,
  },
  {
    src: "/workshop-naht.jpg",
    alt: "Nahaufnahme der Handnaht und der Kartenfächer im Portemonnaie",
    caption: "Handnaht im Detail",
    width: 1086,
    height: 1448,
    position: "object-[50%_54%]",
  },
];

export function WorkshopErgebnis() {
  return (
    <section id="ergebnis" className="scroll-mt-36 border-t border-line bg-paper">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-8 bg-cognac" />
              Dein Ergebnis
            </p>
            <h2 className={h2}>Ein Portemonnaie, das du selbst gemacht hast.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              {MODELL_TEXT} Weil jedes Leder seine eigene Struktur hat, wird jedes Portemonnaie ein Unikat –
              und du nimmst es am Ende direkt mit.
            </p>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <ul
            aria-label="Fotos: das Portemonnaie aus dem Workshop"
            className="scrollbar-none -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:gap-8"
          >
            {ERGEBNIS.map((b, i) => (
              <li key={b.src} className="w-[84%] shrink-0 snap-start sm:w-auto">
                <figure>
                  <div className="relative aspect-[3/2] overflow-hidden bg-sand">
                    <ZoomImage items={ERGEBNIS} index={i}>
                      <Image
                        src={b.src}
                        alt={b.alt}
                        fill
                        sizes="(max-width: 640px) 84vw, (max-width: 1400px) 48vw, 660px"
                        className={`img-zoom object-cover ${b.position ?? ""}`}
                      />
                    </ZoomImage>
                  </div>
                  <figcaption className="mt-3 text-sm text-stone">{b.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-stone">Die Fotos zeigen eines der Modelle.</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Ablauf ---------------------------- */

type Schritt = { n: string; titel: string; text: string };

export function WorkshopAblauf({
  schritte = ABLAUF,
  titel = "In sechs Schritten zu deinem Portemonnaie.",
  text = "Ich begleite dich bei jedem Handgriff. Zwischendurch gibt es Getränke – und eine Pause, wann immer du möchtest. Auf Wunsch stelle ich dir ein Snack-Brett dazu.",
}: {
  schritte?: Schritt[];
  titel?: string;
  text?: string;
}) {
  return (
    <section id="ablauf" className="scroll-mt-36 border-t border-line bg-cream">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-8 bg-cognac" />
              Ablauf
            </p>
            <h2 className={h2}>{titel}</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-stone sm:text-lg">{text}</p>
          </Reveal>
        </div>
        <ol className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {schritte.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 100} as="li">
              <div className="h-full border-b border-r border-line bg-cream p-8 transition-colors duration-500 hover:bg-paper">
                <span className="font-display text-3xl font-normal text-cognac/70">{s.n}</span>
                <h3 className="mt-4 font-display text-xl text-ink">{s.titel}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------- Preise & Leistungen ---------------------------- */

const GUT_ZU_WISSEN: [string, string][] = [
  ["Dauer", `${W.dauer}, ${ALLGEMEIN.pause}`],
  ["Personen", "Allein oder zu zweit – der Termin gehört nur dir bzw. euch. Gruppen auf Anfrage."],
  ["Modell", "Verschiedene Schnittmuster zur Wahl – nur für Karten oder mit Münzfach"],
  ["Vorkenntnisse", "Keine nötig, ich zeige dir jeden Schritt"],
  ["Material", "Leder, Garn und Werkzeug sind inklusive"],
  ["Getränke", "Alkoholfreie Getränke sind inklusive"],
  [
    SNACK.titel,
    `Auf Wunsch dazu: ${euro(SNACK.proPerson)} pro Person (zu zweit ${euro(SNACK.proPerson * 2)}). ${SNACK.text}. Unverträglichkeiten oder vegan? Gib es bei der Buchung an.`,
  ],
  ["Lederfarben", "Verschiedene Farben zur Auswahl vor Ort, je nach Verfügbarkeit"],
  ["Startzeiten", `Start ${startzeitenText(W)}, jeweils zur vollen Stunde. Montags finden keine Workshops statt.`],
  ["Mindestalter", MINDESTALTER_TEXT],
  ["Sicherheit", "Du arbeitest mit scharfem Werkzeug – zu Beginn zeige ich dir den sicheren Umgang damit"],
  ["Ort", `${ALLGEMEIN.ort} – die genaue Adresse kommt mit der Terminbestätigung`],
];

export function WorkshopPreise({
  workshop = W,
  gutZuWissen = GUT_ZU_WISSEN,
  hinweis,
}: {
  workshop?: WorkshopArt;
  gutZuWissen?: [string, string][];
  /** Kleingedrucktes unter den Preisen (Standard: Portemonnaie mit Snack-Brett) */
  hinweis?: React.ReactNode;
}) {
  const [allein, zuZweit] = workshop.preise;
  return (
    <section id="preise" className="scroll-mt-36 border-t border-line bg-sand">
      <div className="mx-auto grid max-w-container gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:py-28">
        <div>
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-cognac-deep">
              <span className="h-px w-8 bg-cognac" />
              Preise
            </p>
            <h2 className={h2}>Allein oder zu zweit.</h2>
            <p className="mt-5 max-w-prose text-base leading-relaxed text-ink/75">
              Zu zweit zahlt ihr {euro(zuZweit.proPerson)} pro Person statt {euro(allein.proPerson)}.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-9 grid gap-4 sm:grid-cols-2">
              {[allein, zuZweit].map((p) => (
                <li key={p.personen} className="flex flex-col border border-ink/10 bg-paper p-6 sm:p-7">
                  <span className="text-[0.68rem] uppercase tracking-eyebrow text-stone">
                    {p.personen === 1 ? "1 Person" : `${p.personen} Personen`}
                  </span>
                  <span className="mt-2 font-display text-2xl text-ink">{p.titel}</span>
                  <span className="mt-5 font-display text-4xl text-ink">{euro(p.proPerson)}</span>
                  <span className="mt-1.5 text-sm text-stone">
                    {p.personen === 1
                      ? "für deinen Workshop"
                      : `pro Person · zusammen ${euro(p.proPerson * p.personen)}`}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-ink/60">
              {hinweis ?? (
                <>
                  Endpreise inklusive {workshop.inklusive}.
                  {workshop.snack
                    ? ` Das ${SNACK.titel} kannst du bei der Buchung für ${euro(SNACK.proPerson)} pro Person dazunehmen.`
                    : ""}{" "}
                  Gemäß §&nbsp;19 UStG wird keine Umsatzsteuer berechnet.
                </>
              )}
            </p>
            <a
              href="#buchen"
              className="group mt-8 inline-flex items-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso"
            >
              Termin anfragen
              <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                →
              </span>
            </a>
          </Reveal>

          {/* Gruppen auf Anfrage */}
          <Reveal delay={150}>
            <div id="gruppen" className="mt-12 scroll-mt-36 border-t border-ink/10 pt-8">
              <h3 className="font-display text-xl text-ink">Ihr seid mehr als zwei?</h3>
              <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-ink/75">
                Gruppenworkshops biete ich gern auf Anfrage an. Mein Atelier ist dafür zu klein – für eure
                Gruppe weiche ich in einen größeren Raum aus.
              </p>
              <a
                href={KONTAKT_WORKSHOP_LINK}
                className="group mt-5 inline-flex items-center gap-3 border border-ink px-6 py-3 text-[0.72rem] uppercase tracking-eyebrow text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
              >
                Gruppenworkshop anfragen
                <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-cognac-deep">
            <span className="h-px w-8 bg-cognac" />
            Gut zu wissen
          </p>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {gutZuWissen.map(([term, wert]) => (
              <div key={term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-[0.66rem] uppercase tracking-eyebrow text-stone sm:pt-1">{term}</dt>
                <dd className="text-[0.95rem] leading-relaxed text-ink">{wert}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Fragen ---------------------------- */

export type Frage = { f: string; a: React.ReactNode | string[] };

const FRAGEN: Frage[] = [
  {
    f: "Brauche ich Vorkenntnisse?",
    a: "Nein. Ich zeige dir jeden Schritt, und du arbeitest in deinem eigenen Tempo.",
  },
  {
    f: "Was ist im Preis enthalten?",
    a: `Leder, Garn und Werkzeug, dazu alkoholfreie Getränke. Dein fertiges Portemonnaie nimmst du direkt mit. Ein ${SNACK.titel} kannst du für ${euro(SNACK.proPerson)} pro Person dazubuchen.`,
  },
  { f: "Welches Portemonnaie nähe ich?", a: MODELL_TEXT },
  {
    f: "Mit wie vielen Personen kann ich kommen?",
    a: (
      <>
        Allein oder zu zweit – mehr Platz ist in meinem Atelier leider nicht. Der Termin gehört dann nur dir
        bzw. euch. Gruppenworkshops biete ich auf Anfrage in einem größeren Raum an – frag einfach über das{" "}
        <a href={KONTAKT_WORKSHOP_LINK} className={linkKlasse}>
          Kontaktformular
        </a>{" "}
        an.
      </>
    ),
  },
  { f: "Ist mein Termin nach der Anfrage schon fest?", a: BESTAETIGUNG_TEXT },
  {
    f: "Kann ich mir die Lederfarbe aussuchen?",
    a: "Ja – am Workshoptag wählst du vor Ort aus den Farben, die gerade verfügbar sind.",
  },
  {
    f: "Wie lange dauert der Workshop?",
    a: `Etwa ${W.stunden}, je nach Modell. Eine kleine Pause gibt es, wann immer du möchtest. Start ist ${startzeitenText(W)}, jeweils zur vollen Stunde. Montags finden keine Workshops statt.`,
  },
  {
    f: "Gibt es ein Mindestalter?",
    a: `Ja, du musst mindestens ${MINDESTALTER} Jahre alt sein. Im Workshop arbeitest du mit sehr scharfem Werkzeug.`,
  },
  { f: "Wie bezahle ich?", a: ZAHLUNG_TEXT },
  { f: "Was passiert, wenn ich absagen muss?", a: STORNO },
  { f: "Ist die Arbeit mit dem Werkzeug sicher?", a: SICHERHEIT_TEXT },
  {
    f: "Wo findet der Workshop statt?",
    a: "In meinem Atelier in Konstanz am Münsterplatz. Die genaue Adresse schicke ich dir mit der Terminbestätigung.",
  },
  {
    f: "Gibt es etwas zu essen?",
    a: `Alkoholfreie Getränke sind inklusive. Ein ${SNACK.titel} (${SNACK.text}) kannst du bei der Buchung dazunehmen – ${euro(SNACK.proPerson)} pro Person, zu zweit ${euro(SNACK.proPerson * 2)}. Hast du eine Unverträglichkeit oder isst du vegan, gib es dabei an.`,
  },
];

export function WorkshopFragen({
  fragen = FRAGEN,
  titel = "Gut vorbereitet.",
}: {
  fragen?: Frage[];
  titel?: string;
}) {
  return (
    <section id="fragen" className="scroll-mt-36 border-t border-line bg-cream">
      <div className="mx-auto grid max-w-container gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <Reveal>
          <p className={eyebrow}>
            <span className="h-px w-8 bg-cognac" />
            Fragen
          </p>
          <h2 className={h2}>{titel}</h2>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-stone">
            Deine Frage ist nicht dabei? Schreib mir an{" "}
            <a href={`mailto:${ANFRAGE_EMAIL}`} className={linkKlasse}>
              {ANFRAGE_EMAIL}
            </a>{" "}
            oder über das{" "}
            <a href={KONTAKT_WORKSHOP_LINK} className={linkKlasse}>
              Kontaktformular
            </a>
            . Alle Details stehen in den{" "}
            <a href={BEDINGUNGEN_LINK} className={linkKlasse}>
              Teilnahmebedingungen
            </a>
            .
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="border-t border-line">
            {fragen.map((q) => (
              <details key={q.f} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-display text-lg text-ink [&::-webkit-details-marker]:hidden">
                  {q.f}
                  <span
                    aria-hidden="true"
                    className="relative h-3.5 w-3.5 shrink-0 before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-ink after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-ink after:transition-transform after:duration-300 group-open:after:scale-y-0"
                  />
                </summary>
                <div className="pb-6 pr-8 text-[0.95rem] leading-relaxed text-stone">
                  {Array.isArray(q.a) ? (
                    <ul className="space-y-1.5">
                      {q.a.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{q.a}</p>
                  )}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
