import Image from "next/image";
import Reveal from "./Reveal";
import { ZoomImage, type LightboxItem } from "./Lightbox";
import { AB_PREIS_WORKSHOP, euro } from "@/lib/workshop";

/*
  HINWEIS AUF DIE WORKSHOPS (Startseite, nach „Handwerk“)
  Führt zur Übersicht /workshops. Angaben zu den Workshops: lib/workshop.ts.
*/

const BILD: LightboxItem = {
  src: "/workshop-offen.jpg",
  alt: "Handgenähtes Portemonnaie aus braunem Leder, halb aufgeklappt, mit Karten in den Fächern",
  caption: "Das Portemonnaie aus dem Workshop",
  width: 1536,
  height: 1024,
};

export default function WorkshopTeaser() {
  return (
    <section id="workshop-hinweis" className="border-t border-line bg-sand">
      <div className="mx-auto grid max-w-container items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden bg-paper">
            <ZoomImage items={[BILD]}>
              <Image
                src={BILD.src}
                alt={BILD.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="img-zoom object-cover"
              />
            </ZoomImage>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-cognac-deep">
            <span className="h-px w-8 bg-cognac" />
            Workshops mit Alina in Konstanz
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
            Mach es selbst – mit Leder, von Hand.
          </h2>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-ink/75 sm:text-lg">
            Allein oder zu zweit zeige ich dir in meinem Atelier, wie aus einem Stück Leder etwas Eigenes
            wird, ob ein eigenes Portemonnaie oder kleine Accessoires wie Schlüsselanhänger, Täschchen und
            Kartenhalter. Keine Vorkenntnisse nötig, Material inklusive.
          </p>
          <p className="mt-5 text-sm text-ink/70">
            Allein oder zu zweit · ab {euro(AB_PREIS_WORKSHOP)} pro Person
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href="/workshops"
              className="group inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-[0.72rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso"
            >
              Zu den Workshops
              <span aria-hidden="true" className="transition-transform duration-300 ease-soft group-hover:translate-x-1">
                →
              </span>
            </a>
            <a href="/workshops/portemonnaie" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/75 hover:text-ink">
              Portemonnaie-Workshop
            </a>
            <a href="/workshops/accessoires" className="link-underline text-[0.74rem] uppercase tracking-wide text-ink/75 hover:text-ink">
              Accessoire-Workshop
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
