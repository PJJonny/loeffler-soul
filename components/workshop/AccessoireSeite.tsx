import Image from "next/image";
import Reveal from "../Reveal";
import { BewertungenKurz } from "./WorkshopBewertungen";
import { FotoFolgt, Skizze } from "./Skizzen";
import FotoWechsel from "./FotoWechsel";
import type { Frage } from "./WorkshopSeite";
import {
  ACCESSOIRE_ARTEN,
  ACCESSOIRES,
  ALLGEMEIN,
  ANFRAGE_EMAIL,
  BESTAETIGUNG_TEXT,
  IDEEN_TEXT,
  KONTAKT_WORKSHOP_LINK,
  MINDESTALTER,
  MINDESTALTER_TEXT,
  SICHERHEIT_TEXT,
  STORNO,
  ZAHLUNG_TEXT,
  abPreis,
  euro,
  startzeitenText,
  type AccessoireArt,
} from "@/lib/workshop";

const W = ACCESSOIRES;

/*
  ACCESSOIRE-WORKSHOP (/workshops/accessoires) – Abschnitte
  ----------------------------------------------------------
  Texte in der Ich-Form (Alina gibt den Workshop allein). Zahlen und
  wiederkehrende Texte kommen aus lib/workshop.ts.
  FOTOS: Solange es keine eigenen Fotos gibt, zeigen Einstieg und Galerie
  Zeichnungen (components/workshop/Skizzen.tsx).
  - Galerie: in lib/workshop.ts bei ACCESSOIRE_ARTEN je ein foto eintragen (4:5)
  - Einstieg: unten bei HERO_FOTO eintragen (3:4, Hochformat)
*/

/** Foto oben auf der Seite, z. B. "/accessoires-hero.jpg" – leer = Zeichnungen */
const HERO_FOTO: { src: string; alt: string } | null = {
  src: "/accessoires-hero.jpg",
  alt: "Eck-Lesezeichen aus cognacfarbenem Leder in Fuchsform mit heller Handnaht auf einem karierten Notizbuch",
};

const eyebrow = "mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone";
const h2 = "font-display text-3xl font-normal leading-tight text-ink sm:text-4xl";
const linkKlasse = "text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink";

/* ---------------------------- Einstieg ---------------------------- */

export function AccessoireEinstieg() {
  const fakten = [
    W.dauer,
    "Allein oder zu zweit",
    "Eigene Ideen willkommen",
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
              Kleine Accessoires, <span className="text-cognac-deep">von Hand</span> gemacht.
            </h1>
          </Reveal>
          <Reveal delay={150}>
            <BewertungenKurz href="/workshops#bewertungen" />
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              In rund zwei Stunden machst du aus Leder kleine Dinge für jeden Tag, zum Beispiel einen
              Schlüsselanhänger, ein Täschchen oder einen Kartenhalter. Ich bin Alina, Gründerin von LOEFFLER SOUL,
              und zeige dir in meinem Atelier am Münsterplatz jeden Schritt. Du kannst allein oder zu zweit kommen
              und brauchst keine Vorkenntnisse.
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
                <a href="#auswahl" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/70 hover:text-ink">
                  Was du machen kannst
                </a>
                <a href="#preise" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/70 hover:text-ink">
                  Preise ab {euro(abPreis(W))}
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="order-1 lg:order-2">
          <figure className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:aspect-[3/4]">
            {HERO_FOTO ? (
              <Image
                src={HERO_FOTO.src}
                alt={HERO_FOTO.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-[50%_38%]"
              />
            ) : (
              <>
                <div className="grid h-full grid-cols-2 place-items-center gap-2 p-6 lg:p-10">
                  {["anhaenger", "taeschchen", "kartenhalter", "kabel"].map((id) => (
                    <Skizze key={id} id={id} className="h-full max-h-[85%] w-auto" />
                  ))}
                </div>
                <FotoFolgt />
              </>
            )}
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Was du machen kannst ---------------------------- */

/** Letzte Kachel: eigene Idee (führt zum Kasten „Eigene Idee?“) */
const IDEE_KACHEL: AccessoireArt = {
  id: "idee",
  titel: "Deine eigene Idee",
  text: "Bring sie mit oder schick sie mir vorab.",
  foto: "/accessoires-idee.jpg",
  alt: "Zeichnung: Glühbirne über einem Stück Leder mit Ahle, dazu der Satz „Bringe deine eigene Idee mit“",
};

/** Kachelbreite: 2 pro Reihe, ab Desktop 4 pro Reihe – die letzte Reihe steht mittig */
const kachelBreite =
  "w-[calc((100%-1rem)/2)] sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-6rem)/4)]";

function Kachel({ art }: { art: AccessoireArt }) {
  return (
    <figure className="h-full">
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        {art.fotos && art.fotos.length > 1 ? (
          <FotoWechsel fotos={art.fotos} titel={art.titel} />
        ) : art.foto ? (
          <Image src={art.foto} alt={art.alt ?? art.titel} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
        ) : (
          <>
            <Skizze id={art.id} className="absolute inset-0 h-full w-full p-[12%]" />
            {art.id === "idee" ? null : <FotoFolgt />}
          </>
        )}
      </div>
      <figcaption className="mt-4">
        <span className="block font-display text-lg text-ink sm:text-xl">{art.titel}</span>
        <span className="mt-1 block text-[0.88rem] leading-relaxed text-stone">{art.text}</span>
      </figcaption>
    </figure>
  );
}

export function AccessoireAuswahl() {
  return (
    <section id="auswahl" className="scroll-mt-36 border-t border-line bg-paper">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <div className="mb-12 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <p className={eyebrow}>
              <span className="h-px w-8 bg-cognac" />
              Was du machen kannst
            </p>
            <h2 className={h2}>Kleine Dinge für jeden Tag, ganz nach deinem Geschmack.</h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              Du suchst dir aus, was du machen möchtest. Je nach Stück nähst du von Hand oder setzt Nieten und
              Druckknöpfe. Du arbeitest in deinem eigenen Tempo, und wenn am Ende noch Zeit ist, kannst du gern ein
              zweites Stück anfangen.
            </p>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-x-8">
            {ACCESSOIRE_ARTEN.map((a) => (
              <li key={a.id} className={kachelBreite}>
                <Kachel art={a} />
              </li>
            ))}
            <li className={kachelBreite}>
              <a href="#ideen" className="block transition-opacity hover:opacity-90">
                <Kachel art={IDEE_KACHEL} />
              </a>
            </li>

          </ul>
        </Reveal>

        {/* Eigene Ideen */}
        <Reveal delay={150}>
          <div id="ideen" className="mt-16 grid scroll-mt-36 gap-6 border border-line bg-cream p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <p className="text-[0.7rem] uppercase tracking-eyebrow text-cognac-deep">Eigene Idee?</p>
              <h3 className="mt-3 font-display text-2xl text-ink">Bring sie mit.</h3>
            </div>
            <div className="text-[0.98rem] leading-relaxed text-ink/80">
              <p>
                Hast du etwas Bestimmtes im Kopf, das hier nicht dabei ist? Dann bring deine Idee gern mit. Soll es
                etwas Konkretes sein, schick sie mir am besten vorab. Das geht bei der Buchung im Feld „Eigene Idee“,
                gern mit Foto, Skizze oder PDF, oder per E-Mail an{" "}
                <a href={`mailto:${ANFRAGE_EMAIL}?subject=${encodeURIComponent("Idee für den Accessoire-Workshop")}`} className={linkKlasse}>
                  {ANFRAGE_EMAIL}
                </a>
                . Ich prüfe dann, ob sie sich im Workshop umsetzen lässt, und bereite alles vor.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------- Gut zu wissen ---------------------------- */

export const GUT_ZU_WISSEN_ACCESSOIRES: [string, string][] = [
  ["Dauer", W.dauer],
  ["Personen", "Allein oder zu zweit. Der Termin gehört nur dir bzw. euch, Gruppen auf Anfrage."],
  ["Was du machst", "Kleine Accessoires nach deiner Wahl"],
  ["Eigene Ideen", "Willkommen! Schick sie mir am besten vorab, dann prüfe ich, ob sie machbar sind."],
  ["Techniken", "Handnaht, Nieten und Druckknöpfe, je nach Stück"],
  ["Vorkenntnisse", "Keine nötig, ich zeige dir jeden Schritt"],
  ["Material", "Alle Materialien und das Werkzeug stelle ich"],
  ["Leder", "Verschiedene Leder zur Auswahl vor Ort, je nach Verfügbarkeit"],
  ["Startzeiten", `Start ${startzeitenText(W)}, jeweils zur vollen Stunde. Montags finden keine Workshops statt.`],
  ["Mindestalter", MINDESTALTER_TEXT],
  ["Ort", `${ALLGEMEIN.ort}. Die genaue Adresse bekommst du mit der Terminbestätigung.`],
];

/* ---------------------------- Fragen ---------------------------- */

export const FRAGEN_ACCESSOIRES: Frage[] = [
  {
    f: "Brauche ich Vorkenntnisse?",
    a: "Nein. Ich zeige dir jeden Schritt, und du arbeitest in deinem eigenen Tempo.",
  },
  {
    f: "Was kann ich im Workshop machen?",
    a: "Kleine Accessoires wie Schlüssel- und Taschenanhänger, kleine Täschchen, Kartenhalter, Brillenetuis, Handyhüllen oder Lesezeichen. Gern setzen wir auch deine eigene Idee um, wenn sie sich im Workshop machen lässt.",
  },
  {
    f: "Kann ich eine eigene Idee umsetzen?",
    a: (
      <>
        {IDEEN_TEXT} Schreib sie bei der Buchung ins Feld „Eigene Idee“ und häng gern ein Foto, eine Skizze
        oder ein PDF an. Du kannst sie mir auch per E-Mail an{" "}
        <a href={`mailto:${ANFRAGE_EMAIL}`} className={linkKlasse}>
          {ANFRAGE_EMAIL}
        </a>{" "}
        schicken.
      </>
    ),
  },
  {
    f: "Was ist im Preis enthalten?",
    a: "Alle Materialien und das Werkzeug. Was du machst, nimmst du direkt mit nach Hause.",
  },
  {
    f: "Mit wie vielen Personen kann ich kommen?",
    a: (
      <>
        Allein oder zu zweit, denn mehr Platz ist in meinem Atelier leider nicht. Der Termin gehört dann nur dir
        bzw. euch. Gruppenworkshops biete ich auf Anfrage in einem größeren Raum an. Frag einfach über das{" "}
        <a href={KONTAKT_WORKSHOP_LINK} className={linkKlasse}>
          Kontaktformular
        </a>{" "}
        an.
      </>
    ),
  },
  { f: "Ist mein Termin nach der Anfrage schon fest?", a: BESTAETIGUNG_TEXT },
  {
    f: "Kann ich mir das Leder aussuchen?",
    a: "Ja, am Workshoptag wählst du vor Ort aus den Ledern, die gerade verfügbar sind.",
  },
  {
    f: "Wie lange dauert der Workshop?",
    a: `Etwa ${W.stunden}. Start ist ${startzeitenText(W)}, jeweils zur vollen Stunde. Montags finden keine Workshops statt.`,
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
];
