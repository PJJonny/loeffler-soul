"use client";

import { useEffect, useState } from "react";
import { abPreis, euro, type WorkshopArt } from "@/lib/workshop";

/*
  BUCHUNGSLEISTE (nur Handy und Tablet)
  -------------------------------------
  Erscheint unten am Bildschirm, sobald der Einstieg weggescrollt ist,
  und verschwindet wieder, wenn die Buchung im Bild ist. So ist „Termin
  anfragen“ auf der langen Seite immer nur einen Daumen entfernt.
*/
export default function WorkshopStickyCta({ workshop }: { workshop: WorkshopArt }) {
  const [sichtbar, setSichtbar] = useState(false);

  useEffect(() => {
    const einstieg = document.getElementById("workshop");
    const buchung = document.getElementById("buchen");
    if (!einstieg || !buchung || !("IntersectionObserver" in window)) return;
    let einstiegImBild = true;
    let buchungImBild = false;
    const update = () => setSichtbar(!einstiegImBild && !buchungImBild);
    const obs = new IntersectionObserver((eintraege) => {
      eintraege.forEach((e) => {
        if (e.target === einstieg) einstiegImBild = e.isIntersecting;
        if (e.target === buchung) buchungImBild = e.isIntersecting;
      });
      update();
    });
    obs.observe(einstieg);
    obs.observe(buchung);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!sichtbar}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 backdrop-blur-md transition-transform duration-500 ease-soft lg:hidden ${
        sichtbar ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-8">
        <p className="min-w-0 text-[0.82rem] leading-snug text-stone">
          <span className="block truncate font-display text-[1.02rem] text-ink">{workshop.name}</span>
          ab {euro(abPreis(workshop))} p. P. · {workshop.dauerKurz}
        </p>
        <a
          href="#buchen"
          tabIndex={sichtbar ? 0 : -1}
          className="shrink-0 bg-ink px-4 py-3 text-[0.7rem] uppercase tracking-wide text-cream transition-colors duration-300 hover:bg-espresso sm:px-5 sm:tracking-eyebrow"
        >
          Termin anfragen
        </a>
      </div>
    </div>
  );
}
