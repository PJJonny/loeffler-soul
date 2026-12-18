import type { Metadata } from "next";
import Logo from "@/components/Logo";
import BewertungsFormular from "@/components/bewertung/BewertungsFormular";

/*
  BEWERTEN (/bewerten)
  --------------------
  Ziel von Link und QR-Code, die Teilnehmende im oder nach dem Workshop
  bekommen. Bewusst schlicht: Logo, Formular, Impressum/Datenschutz –
  keine Navigation, die ablenkt. Nicht in Google und nirgends verlinkt.
*/

export const metadata: Metadata = {
  title: "Wie war dein Workshop?",
  description: "Bewerte deinen Workshop bei LOEFFLER SOUL in Konstanz.",
  alternates: { canonical: "/bewerten" },
  robots: { index: false, follow: false },
};

export default function BewertenPage() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <header className="flex justify-center px-5 pb-2 pt-8 sm:pt-12">
        <a href="/" aria-label="LOEFFLER SOUL – zur Startseite">
          <Logo className="h-[4.5rem] w-auto sm:h-20" />
        </a>
      </header>
      <main id="hauptinhalt" className="flex-1 px-4 pb-14 pt-6 sm:px-6 sm:pt-10">
        <BewertungsFormular />
      </main>
      <footer className="flex justify-center gap-6 pb-8 text-[0.75rem] text-stone">
        <a href="/impressum" className="transition-colors hover:text-ink">
          Impressum
        </a>
        <a href="/datenschutz" className="transition-colors hover:text-ink">
          Datenschutz
        </a>
      </footer>
    </div>
  );
}
