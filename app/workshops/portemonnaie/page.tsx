import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LightboxProvider } from "@/components/Lightbox";
import {
  WorkshopAblauf,
  WorkshopEinstieg,
  WorkshopErgebnis,
  WorkshopFragen,
  WorkshopPreise,
} from "@/components/workshop/WorkshopSeite";
import WorkshopBuchung from "@/components/workshop/WorkshopBuchung";
import WorkshopStickyCta from "@/components/workshop/WorkshopStickyCta";
import { OPEN_GRAPH } from "@/lib/site";
import { PORTEMONNAIE, abPreis } from "@/lib/workshop";

const TITEL = "Portemonnaie-Workshop in Konstanz: Portemonnaie selbst nähen";
const BESCHREIBUNG = `Näh dein eigenes Leder-Portemonnaie von Hand – allein oder zu zweit, mit Alina Loeffler am Münsterplatz in Konstanz. Material und Getränke inklusive, ab ${abPreis(PORTEMONNAIE)} € p. P.`;

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: "/workshops/portemonnaie" },
  openGraph: {
    ...OPEN_GRAPH,
    url: "/workshops/portemonnaie",
    title: `${TITEL} — LOEFFLER SOUL`,
    description: BESCHREIBUNG,
    images: [{ url: "/workshop-og.jpg", width: 1200, height: 630, alt: "Handgenähtes Portemonnaie aus Leder, aufgeklappt mit Karten" }],
  },
};

export default function PortemonnaiePage() {
  return (
    <>
      <Header current="/workshops" />
      <main id="hauptinhalt">
        <LightboxProvider>
          <WorkshopEinstieg />
          <WorkshopErgebnis />
          <WorkshopAblauf />
          <WorkshopPreise />
          <WorkshopBuchung workshop={PORTEMONNAIE} />
          <WorkshopFragen />
        </LightboxProvider>
      </main>
      <Footer />
      <WorkshopStickyCta workshop={PORTEMONNAIE} />
    </>
  );
}
