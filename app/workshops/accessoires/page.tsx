import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LightboxProvider } from "@/components/Lightbox";
import { WorkshopAblauf, WorkshopFragen, WorkshopPreise } from "@/components/workshop/WorkshopSeite";
import {
  AccessoireAuswahl,
  AccessoireEinstieg,
  FRAGEN_ACCESSOIRES,
  GUT_ZU_WISSEN_ACCESSOIRES,
} from "@/components/workshop/AccessoireSeite";
import WorkshopBuchung from "@/components/workshop/WorkshopBuchung";
import WorkshopStickyCta from "@/components/workshop/WorkshopStickyCta";
import { OPEN_GRAPH } from "@/lib/site";
import { ABLAUF_ACCESSOIRES, ACCESSOIRES, abPreis } from "@/lib/workshop";

const TITEL = "Accessoire-Workshop in Konstanz: kleine Lederaccessoires selbst machen";
const BESCHREIBUNG = `Schlüsselanhänger, Täschchen, Kartenhalter und mehr aus Leder – in zwei Stunden selbst gemacht, allein oder zu zweit, mit Alina Loeffler am Münsterplatz in Konstanz. Material inklusive, ab ${abPreis(ACCESSOIRES)} € p. P.`;

export const metadata: Metadata = {
  title: TITEL,
  description: BESCHREIBUNG,
  alternates: { canonical: "/workshops/accessoires" },
  openGraph: {
    ...OPEN_GRAPH,
    url: "/workshops/accessoires",
    title: `${TITEL} — LOEFFLER SOUL`,
    description: BESCHREIBUNG,
    images: [{ url: "/workshop-accessoires-og.jpg", width: 1200, height: 630, alt: "Herzförmiges Lesezeichen aus rotem Leder an der Ecke eines Notizbuchs" }],
  },
};

export default function AccessoiresPage() {
  return (
    <>
      <Header current="/workshops" />
      <main id="hauptinhalt">
        <LightboxProvider>
          <AccessoireEinstieg />
          <AccessoireAuswahl />
          <WorkshopAblauf
            schritte={ABLAUF_ACCESSOIRES}
            titel="In sechs Schritten zu deinen Accessoires."
            text="Ich begleite dich bei jedem Handgriff, und du arbeitest in deinem eigenen Tempo."
          />
          <WorkshopPreise workshop={ACCESSOIRES} gutZuWissen={GUT_ZU_WISSEN_ACCESSOIRES} />
          <WorkshopBuchung workshop={ACCESSOIRES} />
          <WorkshopFragen fragen={FRAGEN_ACCESSOIRES} />
        </LightboxProvider>
      </main>
      <Footer />
      <WorkshopStickyCta workshop={ACCESSOIRES} />
    </>
  );
}
