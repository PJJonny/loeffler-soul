import { kommazahl } from "@/lib/bewertungen";

/*
  STERNE
  ------
  Gefüllte Sterne wie in den Shop-Bewertungen (judge.me), in der
  Textfarbe der Website. Auch Zwischenwerte (z. B. 4,8 im Durchschnitt)
  werden anteilig gefüllt.
*/

export const STERN_PFAD =
  "M12 2.6l2.82 5.93 6.5.84-4.77 4.5 1.22 6.45L12 17.17l-5.77 3.15 1.22-6.45-4.77-4.5 6.5-.84z";

function Reihe({ className }: { className: string }) {
  return (
    <span className="flex w-max gap-[0.14em]">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
          <path d={STERN_PFAD} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

export default function Sterne({
  wert,
  className = "h-5 w-5",
  label,
}: {
  wert: number;
  className?: string;
  label?: string;
}) {
  const anteil = (Math.max(0, Math.min(5, wert)) / 5) * 100;
  return (
    <span role="img" aria-label={label ?? `${kommazahl(wert)} von 5 Sternen`} className="relative inline-flex align-middle">
      <span className="text-ink/15">
        <Reihe className={className} />
      </span>
      <span className="absolute inset-y-0 left-0 overflow-hidden text-ink" style={{ width: `${anteil}%` }}>
        <Reihe className={className} />
      </span>
    </span>
  );
}
