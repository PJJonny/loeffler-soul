import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LightboxProvider } from "@/components/Lightbox";
import {
  AblaufAllgemein,
  FRAGEN_ALLGEMEIN,
  GutZuWissen,
  UebersichtEinstieg,
  WorkshopAuswahl,
} from "@/components/workshop/WorkshopUebersicht";
import { WorkshopFragen } from "@/components/workshop/WorkshopSeite";
import WorkshopBewertungen from "@/components/workshop/WorkshopBewertungen";
import AlteLinks from "@/components/workshop/AlteLinks";
import { OPEN_GRAPH } from "@/lib/site";
import { AB_PREIS_WORKSHOP } from "@/lib/workshop";

/*
  WORKSHOP-ÜBERSICHT (/workshops)
  Allgemeines, Auswahl der Workshops, Ablauf, alle Bewertungen, Fragen.
  Jeder buchbare Workshop hat seine eigene Seite, z. B. /workshops/portemonnaie.
*/

const TITEL = "Leder-Workshops in Konstanz";
const BESCHREIBUNG = `Leder-Workshops mit Alina Loeffler in ihrem Atelier am Münsterplatz in Konstanz: Portemonnaie von Hand nähen, bald auch kleine Accessoires. Allein oder zu zweit, ab ${AB_PREIS_WORKSHOP} € p. P.`;

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: "/workshops" },
  openGraph: {
    ...OPEN_GRAPH,
    url: "/workshops",
    title: `${TITEL} — LOEFFLER SOUL`,
    description: BESCHREIBUNG,
    images: [{ url: "/workshop-og.jpg", width: 1200, height: 630, alt: "Handgenähtes Portemonnaie aus Leder, aufgeklappt mit Karten" }],
  },
};

export default function WorkshopsPage() {
  return (
    <>
      <AlteLinks />
      <Header current="/workshops" />
      <main id="hauptinhalt">
        <LightboxProvider>
          <UebersichtEinstieg />
          <WorkshopAuswahl />
          <AblaufAllgemein />
          <WorkshopBewertungen />
          <GutZuWissen />
          <WorkshopFragen fragen={FRAGEN_ALLGEMEIN} titel="Gut vorbereitet." />
        </LightboxProvider>
      </main>
      <Footer />
    </>
  );
}
