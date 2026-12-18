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
import WorkshopBewertungen from "@/components/workshop/WorkshopBewertungen";
import WorkshopStickyCta from "@/components/workshop/WorkshopStickyCta";
import { OPEN_GRAPH } from "@/lib/site";
import { AB_PREIS_WORKSHOP } from "@/lib/workshop";

const TITEL = "Leder-Workshop in Konstanz: Portemonnaie selbst nähen";
const BESCHREIBUNG = `Näh dein eigenes Leder-Portemonnaie von Hand – allein oder zu zweit, mit Alina Loeffler am Münsterplatz in Konstanz. Material und Snacks inklusive, ab ${AB_PREIS_WORKSHOP} € p. P.`;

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
      <Header current="/workshops" />
      <main id="hauptinhalt">
        <LightboxProvider>
          <WorkshopEinstieg />
          <WorkshopErgebnis />
          <WorkshopAblauf />
          <WorkshopBewertungen />
          <WorkshopPreise />
          <WorkshopBuchung />
          <WorkshopFragen />
        </LightboxProvider>
      </main>
      <Footer />
      <WorkshopStickyCta />
    </>
  );
}
