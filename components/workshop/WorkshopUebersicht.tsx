import Image from "next/image";
import Reveal from "../Reveal";
import { ZoomImage, type LightboxItem } from "../Lightbox";
import { BewertungenKurz } from "./WorkshopBewertungen";
import { FotoFolgt, Skizze } from "./Skizzen";
import type { Frage } from "./WorkshopSeite";
import {
  ABLAUF_ALLGEMEIN,
  ALLGEMEIN,
  BESTAETIGUNG_TEXT,
  KONTAKT_WORKSHOP_LINK,
  MINDESTALTER,
  MINDESTALTER_TEXT,
  RUHETAG_TEXT,
  SICHERHEIT_TEXT,
  STORNO,
  VORMERKEN_LINK,
  WORKSHOPS,
  ZAHLUNG_TEXT,
  abPreis,
  euro,
  workshopPfad,
  type WorkshopArt,
} from "@/lib/workshop";

/*
  WORKSHOP-ÜBERSICHT (/workshops) – Abschnitte
  --------------------------------------------
  Allgemeines zu allen Workshops, dann die Auswahl der Workshop-Arten
  (Karten aus lib/workshop.ts → WORKSHOPS). Buchbare Arten führen auf ihre
  eigene Seite, Arten mit status "bald" zeigen „Coming soon“ und
  „Vormerken“ (Kontaktformular).
  Fotos der Karten: BILDER unten (nur für Arten mit eigenem Foto).
*/

const eyebrow = "mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone";
const h2 = "font-display text-3xl font-normal leading-tight text-ink sm:text-4xl";

const HERO_BILD: LightboxItem = {
  src: "/workshop-innen.jpg",
  alt: "Aufgeklapptes, handgenähtes Portemonnaie aus braunem, strukturiertem Leder mit Handnaht",
  caption: "Im Workshop von Hand genäht",
  width: 1536,
  height: 1024,
};

/** Foto je Workshop-Art (Arten ohne Foto bekommen eine ruhige Fläche) */
const BILDER: Record<string, LightboxItem> = {
  portemonnaie: {
    src: "/workshop-offen.jpg",
    alt: "Handgenähtes Portemonnaie aus braunem Leder, halb aufgeklappt, mit Karten in den Fächern",
    caption: "Das Portemonnaie aus dem Workshop",
    width: 1536,
    height: 1024,
  },
  accessoires: {
    src: "/workshop-accessoires.jpg",
    alt: "Zwei Brillenetuis aus olivgrünem Leder, eines geöffnet mit Sonnenbrille, eines mit Lederband verschlossen",
    caption: "Brillenetuis aus dem Accessoire-Workshop",
    width: 1448,
    height: 965,
  },
};

/* ---------------------------- Einstieg ---------------------------- */

export function UebersichtEinstieg() {
  const fakten = ["Allein oder zu zweit", "Keine Vorkenntnisse nötig", "Material inklusive", `Ab ${MINDESTALTER} Jahren`];
  return (
    <section id="workshop" className="relative overflow-hidden bg-cream pt-36 sm:pt-44">
      <div className="mx-auto grid max-w-container items-center gap-12 px-5 pb-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24">
        <div className="order-2 lg:order-1">
          <Reveal>
            <p className="mb-7 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone">
              <span className="h-px w-8 bg-cognac" />
              Workshops mit Alina in Konstanz
            </p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display text-[2.2rem] font-normal leading-[1.1] text-ink sm:text-[2.8rem] lg:text-[3.3rem]">
              Mit Leder arbeiten, <span className="text-cognac-deep">von Hand</span> – in meinem Atelier.
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <BewertungenKurz />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              Ich bin Alina, Gründerin von LOEFFLER SOUL. In meinem Atelier am Münsterplatz zeige ich dir, wie aus
              einem Stück Leder etwas Eigenes wird – allein oder zu zweit, in Ruhe und ganz ohne Vorkenntnisse.
              Such dir aus, was du machen möchtest.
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
                href="#auswahl"
                className="group inline-flex items-center justify-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso"
              >
                Workshop wählen
                <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
              <a
                href="#ablauf"
                className="link-underline self-center text-[0.74rem] uppercase tracking-wide text-ink/70 hover:text-ink sm:self-auto"
              >
                So läuft ein Workshop ab
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="order-1 lg:order-2">
          <figure className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:aspect-[4/5]">
            <ZoomImage items={[HERO_BILD]}>
              <Image
                src={HERO_BILD.src}
                alt={HERO_BILD.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="img-zoom object-cover"
              />
            </ZoomImage>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Auswahl ---------------------------- */

export function WorkshopAuswahl() {
  return (
    <section id="auswahl" className="scroll-mt-28 border-t border-line bg-paper">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <Reveal>
          <p className={eyebrow}>
            <span className="h-px w-8 bg-cognac" />
            Workshops
          </p>
          <h2 className={h2}>Was möchtest du machen?</h2>
        </Reveal>
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:gap-8">
          {WORKSHOPS.map((w, i) => (
            <Reveal key={w.slug} delay={i * 100} as="li" className="flex">
              <WorkshopKarte workshop={w} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 max-w-prose text-[0.95rem] leading-relaxed text-stone">
          Ihr seid mehr als zwei?{" "}
          <a
            href={KONTAKT_WORKSHOP_LINK}
            className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            Gruppenworkshop anfragen
          </a>{" "}
          – dafür weiche ich in einen größeren Raum aus.
        </p>
      </div>
    </section>
  );
}

function WorkshopKarte({ workshop: w }: { workshop: WorkshopArt }) {
  const bald = w.status === "bald";
  const bild = BILDER[w.slug];
  const fakten = [w.dauer.replace(/, je nach Modell$/, ""), "allein oder zu zweit"];
  if (!bald) fakten.push(`ab ${euro(abPreis(w))} p. P.`);

  return (
    <article className="flex w-full flex-col border border-line bg-cream">
      <div className="relative aspect-[3/2] overflow-hidden bg-sand">
        {bild ? (
          <Image
            src={bild.src}
            alt={bild.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover ${bald ? "" : "img-zoom"}`}
          />
        ) : bald ? (
          <div aria-hidden="true" className="flex h-full items-center justify-center">
            <span className="font-display text-[2.4rem] italic text-cognac-deep/50 sm:text-[3rem]">Coming soon</span>
          </div>
        ) : (
          // Noch kein Foto: Zeichnungen als Platzhalter (components/workshop/Skizzen.tsx)
          <>
            <div className="grid h-full grid-cols-3 place-items-center gap-2 px-6 py-4">
              {["anhaenger", "taeschchen", "kartenhalter"].map((id) => (
                <Skizze key={id} id={id} className="h-[85%] w-auto" />
              ))}
            </div>
            <FotoFolgt />
          </>
        )}
        {bald && bild ? (
          <span className="absolute left-4 top-4 rounded-full bg-ink px-4 py-1.5 text-[0.62rem] uppercase tracking-eyebrow text-cream">
            Coming soon
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <p className="text-[0.66rem] uppercase tracking-eyebrow text-stone">{w.name}</p>
        <h3 className="mt-2 font-display text-2xl text-ink sm:text-[1.7rem]">{w.titel}</h3>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-stone">{w.text}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {fakten.map((f) => (
            <li key={f} className="rounded-full border border-line bg-paper px-3.5 py-1 text-[0.8rem] text-ink/85">
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-8">
          {bald ? (
            <>
              <p className="mb-4 text-[0.88rem] leading-relaxed text-stone">
                Diesen Workshop entwickle ich gerade. Magst du dabei sein, sobald es losgeht? Dann merke ich dich
                gern vor. Gruppen auf Anfrage.
              </p>
              <a
                href={VORMERKEN_LINK}
                className="group inline-flex items-center gap-3 border border-ink px-6 py-3 text-[0.72rem] uppercase tracking-eyebrow text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
              >
                Vormerken lassen
                <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                  →
                </span>
              </a>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={workshopPfad(w)}
                className="group inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-[0.72rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso"
              >
                Mehr erfahren
                <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href={`${workshopPfad(w)}#buchen`}
                className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/75 hover:text-ink"
              >
                Termin anfragen
              </a>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ---------------------------- Ablauf (allgemein) ---------------------------- */

export function AblaufAllgemein() {
  return (
    <section id="ablauf" className="scroll-mt-36 border-t border-line bg-cream">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-8 bg-cognac" />
              Ablauf
            </p>
            <h2 className={h2}>So läuft ein Workshop ab.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-6 max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              Egal, was du machst: Ich begleite dich bei jedem Handgriff, und du arbeitest in deinem eigenen
              Tempo.
            </p>
          </Reveal>
        </div>
        <ol className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {ABLAUF_ALLGEMEIN.map((s, i) => (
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

/* ---------------------------- Gut zu wissen (allgemein) ---------------------------- */

const GUT_ZU_WISSEN: [string, string][] = [
  ["Personen", "Allein oder zu zweit – der Termin gehört nur dir bzw. euch. Gruppen auf Anfrage."],
  ["Vorkenntnisse", "Keine nötig, ich zeige dir jeden Schritt"],
  ["Material", "Alle Materialien und das Werkzeug sind inklusive"],
  [
    "Termine",
    `${RUHETAG_TEXT} – die Startzeiten stehen beim jeweiligen Workshop. Montags finden keine Workshops statt.`,
  ],
  ["Lederfarben", "Verschiedene Farben zur Auswahl vor Ort, je nach Verfügbarkeit"],
  ["Mindestalter", MINDESTALTER_TEXT],
  ["Sicherheit", "Du arbeitest mit scharfem Werkzeug – zu Beginn zeige ich dir den sicheren Umgang damit"],
  ["Ort", `${ALLGEMEIN.ort} – die genaue Adresse kommt mit der Terminbestätigung`],
];

export function GutZuWissen() {
  return (
    <section id="gut-zu-wissen" className="scroll-mt-36 border-t border-line bg-sand">
      <div className="mx-auto grid max-w-container gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-cognac-deep">
            <span className="h-px w-8 bg-cognac" />
            Gut zu wissen
          </p>
          <h2 className={h2}>Für alle Workshops.</h2>
        </Reveal>
        <Reveal delay={100}>
          <dl className="divide-y divide-ink/10 border-y border-ink/10">
            {GUT_ZU_WISSEN.map(([term, wert]) => (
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

/* ---------------------------- Fragen (allgemein) ---------------------------- */

export const FRAGEN_ALLGEMEIN: Frage[] = [
  {
    f: "Brauche ich Vorkenntnisse?",
    a: "Nein. Ich zeige dir jeden Schritt, und du arbeitest in deinem eigenen Tempo.",
  },
  {
    f: "Mit wie vielen Personen kann ich kommen?",
    a: "Allein oder zu zweit – mehr Platz ist in meinem Atelier leider nicht. Der Termin gehört dann nur dir bzw. euch. Gruppenworkshops biete ich auf Anfrage in einem größeren Raum an.",
  },
  {
    f: "Gibt es ein Mindestalter?",
    a: `Ja, du musst mindestens ${MINDESTALTER} Jahre alt sein. Im Workshop arbeitest du mit sehr scharfem Werkzeug.`,
  },
  {
    f: "An welchen Tagen finden Workshops statt?",
    a: `${RUHETAG_TEXT}. Montags finden keine Workshops statt. Die möglichen Startzeiten hängen vom Workshop ab und stehen jeweils dabei.`,
  },
  { f: "Ist mein Termin nach der Anfrage schon fest?", a: BESTAETIGUNG_TEXT },
  { f: "Wie bezahle ich?", a: ZAHLUNG_TEXT },
  { f: "Was passiert, wenn ich absagen muss?", a: STORNO },
  { f: "Ist die Arbeit mit dem Werkzeug sicher?", a: SICHERHEIT_TEXT },
  {
    f: "Wo findet der Workshop statt?",
    a: "In meinem Atelier in Konstanz am Münsterplatz. Die genaue Adresse schicke ich dir mit der Terminbestätigung.",
  },
];
