import type { Metadata } from "next";
import Logo from "@/components/Logo";
import Freigabe from "@/components/bewertung/Freigabe";

/*
  FREIGABE (/bewertungen/freigabe) – nur für Alina, mit Passwort.
  Nicht in Google, nirgends verlinkt (den Link gibt es in jeder
  Benachrichtigungs-E-Mail über eine neue Bewertung).
*/

export const metadata: Metadata = {
  title: "Bewertungen freigeben",
  robots: { index: false, follow: false },
};

export default function FreigabePage() {
  return (
    <div className="min-h-screen bg-cream">
      <header className="flex justify-center px-5 pb-2 pt-8">
        <a href="/" aria-label="LOEFFLER SOUL – zur Startseite">
          <Logo className="h-14 w-auto" />
        </a>
      </header>
      <main id="hauptinhalt" className="px-4 pb-16 pt-8 sm:px-6">
        <Freigabe />
      </main>
    </div>
  );
}
