"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";
import Sterne from "../bewertung/Sterne";
import { useBewertungen } from "../bewertung/useBewertungen";
import {
  ECHTHEIT_TEXT,
  anzahlText,
  durchschnitt,
  kommazahl,
  type Bewertung,
} from "@/lib/bewertungen";

/*
  WORKSHOP-BEWERTUNGEN
  --------------------
  Im Stil der Shop-Bewertungen (judge.me, „Eure Erfahrungen mit Loeffler
  Soul“): Überschrift mittig, darunter Karten mit Text, Sternen, Name und
  Workshop, dazu freigegebene Fotos als kleine Vorschaubilder. Lange Texte
  werden gekürzt; „Weiterlesen“ bzw. ein Tipp aufs Foto öffnet die ganze
  Bewertung mit großen Fotos. Passen nicht alle Karten nebeneinander, lassen sie sich wischen
  bzw. mit den Pfeilen blättern.
  Solange es keine veröffentlichte Bewertung gibt, bleibt der Abschnitt
  unsichtbar.
*/

export default function WorkshopBewertungen() {
  const liste = useBewertungen();
  const [offen, setOffen] = useState<Bewertung | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (offen && d && !d.open) d.showModal();
  }, [offen]);

  if (!liste || liste.length === 0) return null;
  const schnitt = durchschnitt(liste);

  return (
    <section id="bewertungen" className="scroll-mt-36 border-t border-line bg-paper" aria-labelledby="bewertungen-titel">
      <div className="mx-auto max-w-container px-5 py-20 sm:px-8 lg:py-28">
        <Reveal className="text-center">
          <h2
            id="bewertungen-titel"
            className="font-display text-[2rem] font-normal leading-tight text-ink sm:text-[2.6rem]"
          >
            Eure Erfahrungen im Workshop
          </h2>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[0.9rem] text-stone">
            <Sterne wert={schnitt} className="h-[1.1rem] w-[1.1rem]" />
            <span>
              <span className="text-ink">{kommazahl(schnitt)}</span> von 5 · {anzahlText(liste.length)}
            </span>
          </p>
        </Reveal>

        <Reveal delay={120}>
          <Karussell bewertungen={liste} onMehr={setOffen} />
        </Reveal>

        <p className="mx-auto mt-10 max-w-prose text-center text-[0.78rem] leading-relaxed text-stone">
          {ECHTHEIT_TEXT}
        </p>
      </div>

      {/* Ganze Bewertung */}
      <dialog
        ref={dialogRef}
        onClose={() => setOffen(null)}
        onClick={(e: React.MouseEvent<HTMLDialogElement>) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        aria-labelledby="bewertung-voll-name"
        className="m-auto w-[min(92vw,34rem)] rounded-[10px] bg-paper p-0 text-ink shadow-2xl backdrop:bg-espresso/60"
      >
        {offen ? (
          <div className="max-h-[85vh] overflow-y-auto px-7 pb-8 pt-10 text-center sm:px-10">
            <Sterne wert={offen.sterne} className="h-7 w-7" label={`${offen.sterne} von 5 Sternen`} />
            <p className="mt-6 whitespace-pre-line text-left text-[1rem] leading-[1.7] text-ink/85 sm:text-center">
              {offen.text}
            </p>
            <p id="bewertung-voll-name" className="mt-6 text-[1.05rem] font-semibold">
              {offen.name}
            </p>
            <p className="mt-1 text-[0.95rem] text-stone">{offen.workshop}</p>
            {offen.fotos.length ? (
              <div className="mt-7 space-y-3">
                {offen.fotos.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt={`Foto ${i + 1} von ${offen.name} aus dem ${offen.workshop}`}
                    loading="lazy"
                    className="w-full rounded-[6px] bg-sand object-cover"
                  />
                ))}
              </div>
            ) : null}
            <form method="dialog" className="mt-8">
              <button
                type="submit"
                className="border border-ink/25 px-6 py-3 text-[0.7rem] uppercase tracking-eyebrow text-ink transition-colors hover:border-ink"
              >
                Schließen
              </button>
            </form>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}

/* ---------------------------- Karten ---------------------------- */

function Karussell({ bewertungen, onMehr }: { bewertungen: Bewertung[]; onMehr: (b: Bewertung) => void }) {
  const leiste = useRef<HTMLUListElement | null>(null);
  const [passt, setPasst] = useState(true);
  const [anfang, setAnfang] = useState(true);
  const [ende, setEnde] = useState(false);

  // Passen alle Karten nebeneinander? Dann mittig, sonst wischen/blättern.
  // Am Anfang bzw. Ende wird der jeweilige Pfeil blass.
  useEffect(() => {
    const el = leiste.current;
    if (!el) return;
    const pruefe = () => {
      setPasst(el.scrollWidth <= el.clientWidth + 2);
      setAnfang(el.scrollLeft <= 4);
      setEnde(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
    };
    pruefe();
    el.addEventListener("scroll", pruefe, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(pruefe) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener("scroll", pruefe);
      ro?.disconnect();
    };
  }, [bewertungen.length]);

  const blaettern = (richtung: number) => {
    const el = leiste.current;
    const karte = el?.querySelector("li");
    if (!el || !karte) return;
    el.scrollBy({ left: richtung * (karte.getBoundingClientRect().width + 20), behavior: "smooth" });
  };

  const pfeil =
    "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-sm transition-all hover:border-ink disabled:pointer-events-none disabled:opacity-0 lg:flex";

  return (
    <div className="relative mt-12">
      <ul
        ref={leiste}
        aria-label="Bewertungen"
        className={`-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden ${
          passt ? "justify-center" : ""
        }`}
      >
        {bewertungen.map((b) => (
          <li key={b.id} className="flex w-[85%] shrink-0 snap-center sm:w-[24rem] lg:w-[26rem]">
            <Karte bewertung={b} onMehr={() => onMehr(b)} />
          </li>
        ))}
      </ul>
      {!passt ? (
        <>
          <button type="button" aria-label="Vorherige Bewertungen" disabled={anfang} onClick={() => blaettern(-1)} className={`${pfeil} -left-2`}>
            ←
          </button>
          <button type="button" aria-label="Weitere Bewertungen" disabled={ende} onClick={() => blaettern(1)} className={`${pfeil} -right-2`}>
            →
          </button>
        </>
      ) : null}
    </div>
  );
}

function Karte({ bewertung, onMehr }: { bewertung: Bewertung; onMehr: () => void }) {
  const textRef = useRef<HTMLParagraphElement | null>(null);
  const [gekuerzt, setGekuerzt] = useState(false);

  // „Weiterlesen“ nur, wenn der Text wirklich abgeschnitten ist
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const pruefe = () => setGekuerzt(el.scrollHeight > el.clientHeight + 2);
    pruefe();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(pruefe) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);

  return (
    <article className="flex w-full flex-col items-center rounded-[10px] bg-sand/75 px-7 pb-8 pt-9 text-center sm:px-9">
      <p ref={textRef} className="line-clamp-[8] text-[1rem] leading-[1.6] text-ink/85">
        {bewertung.text}
      </p>
      {bewertung.fotos.length ? (
        <ul className="mt-5 flex justify-center gap-2" aria-label="Fotos zur Bewertung">
          {bewertung.fotos.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={onMehr}
                aria-label={`Foto ${i + 1} groß ansehen`}
                className="block h-16 w-16 overflow-hidden rounded-[6px] bg-paper transition-opacity hover:opacity-85 sm:h-[4.5rem] sm:w-[4.5rem]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {gekuerzt ? (
        <button
          type="button"
          onClick={onMehr}
          className="mt-2 text-[0.82rem] text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          Weiterlesen
        </button>
      ) : null}
      <div className="mt-auto pt-7">
        <Sterne wert={bewertung.sterne} className="h-7 w-7" label={`${bewertung.sterne} von 5 Sternen`} />
      </div>
      <p className="mt-4 text-[1.05rem] font-semibold text-ink">{bewertung.name}</p>
      <p className="mt-1 text-[0.95rem] text-stone">{bewertung.workshop}</p>
    </article>
  );
}

/* ---------------------------- Kurzhinweis im Einstieg ---------------------------- */

/** „★★★★★ 4,8 · 5 Bewertungen“ – springt zu den Bewertungen; unsichtbar ohne Bewertungen */
export function BewertungenKurz({ href = "#bewertungen" }: { href?: string }) {
  const liste = useBewertungen();
  if (!liste || liste.length === 0) return null;
  const schnitt = durchschnitt(liste);
  return (
    <a
      href={href}
      className="group mt-6 inline-flex items-center gap-2.5 text-[0.85rem] text-stone transition-colors hover:text-ink"
    >
      <Sterne wert={schnitt} className="h-4 w-4" />
      <span>
        <span className="text-ink">{kommazahl(schnitt)}</span> ·{" "}
        <span className="underline decoration-ink/25 underline-offset-4 group-hover:decoration-ink">
          {anzahlText(liste.length)}
        </span>
      </span>
    </a>
  );
}
