"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/** So weit (in Pixeln) muss waagerecht gewischt werden */
const WISCH_MIN = 40;

/*
  Mehrere Fotos in einer Kachel (z. B. die drei Lesezeichen): oben groß das
  gewählte Foto, darunter kleine Vorschaubilder zum Antippen. Auf dem Handy
  lässt sich auch wischen: nach links → nächstes Foto, nach rechts →
  vorheriges (am Ende geht es wieder von vorne los). Senkrechtes Scrollen
  der Seite bleibt möglich (touch-action: pan-y).
*/
export type KachelFoto = { src: string; alt: string };

export default function FotoWechsel({ fotos, titel }: { fotos: KachelFoto[]; titel: string }) {
  const [aktiv, setAktiv] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const weiter = (schritt: number) => setAktiv((a) => (a + schritt + fotos.length) % fotos.length);

  return (
    <div
      className="absolute inset-0 touch-pan-y select-none"
      onTouchStart={(e) => {
        const t = e.touches[0];
        start.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const s = start.current;
        start.current = null;
        if (!s) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - s.x;
        const dy = t.clientY - s.y;
        if (Math.abs(dx) < WISCH_MIN || Math.abs(dx) < Math.abs(dy)) return;
        weiter(dx < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") weiter(1);
        if (e.key === "ArrowLeft") weiter(-1);
      }}
    >
      {fotos.map((f, i) => (
        <Image
          key={f.src}
          src={f.src}
          alt={f.alt}
          fill
          sizes="(max-width: 1024px) 50vw, 25vw"
          aria-hidden={i !== aktiv}
          draggable={false}
          className={`pointer-events-none object-cover transition-opacity duration-500 ${i === aktiv ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div
        role="group"
        aria-label={`${titel}: ${fotos.length} Fotos`}
        className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-gradient-to-t from-ink/35 to-transparent px-2 pb-2.5 pt-8 sm:gap-2"
      >
        {fotos.map((f, i) => (
          <button
            key={f.src}
            type="button"
            onClick={() => setAktiv(i)}
            aria-pressed={i === aktiv}
            aria-label={`Foto ${i + 1} von ${fotos.length} zeigen`}
            className={`relative h-10 w-8 overflow-hidden border-2 transition-colors sm:h-12 sm:w-10 ${
              i === aktiv ? "border-cream" : "border-cream/40 hover:border-cream/80"
            }`}
          >
            <Image src={f.src} alt="" fill sizes="48px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
