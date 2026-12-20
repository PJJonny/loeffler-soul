"use client";

import { useEffect, useState } from "react";
import { BEWERTUNGEN_API, WORKSHOP_NAME, type Bewertung } from "@/lib/bewertungen";

/*
  Lädt die veröffentlichten Bewertungen einmal pro Seitenaufruf – der
  Abschnitt und der kurze Hinweis oben im Einstieg teilen sich die Anfrage.
*/
let anfrage: Promise<Bewertung[]> | null = null;

function gueltig(b: any): b is Bewertung {
  return (
    b &&
    typeof b.id === "string" &&
    typeof b.text === "string" &&
    typeof b.name === "string" &&
    Number.isInteger(b.sterne) &&
    b.sterne >= 1 &&
    b.sterne <= 5
  );
}

/** Ältere Antworten ohne Workshop/Fotos ergänzen */
function vervollstaendige(b: any): Bewertung {
  return {
    ...b,
    workshop: typeof b.workshop === "string" && b.workshop ? b.workshop : WORKSHOP_NAME,
    fotos: Array.isArray(b.fotos) ? b.fotos.filter((f: unknown) => typeof f === "string").slice(0, 3) : [],
  };
}

function lade(): Promise<Bewertung[]> {
  if (!anfrage) {
    anfrage = fetch(BEWERTUNGEN_API, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (Array.isArray(j?.bewertungen) ? j.bewertungen.filter(gueltig).map(vervollstaendige) : []))
      .catch(() => []);
  }
  return anfrage;
}

/** null = lädt noch, [] = keine Bewertungen */
export function useBewertungen(): Bewertung[] | null {
  const [liste, setListe] = useState<Bewertung[] | null>(null);
  useEffect(() => {
    let aktiv = true;
    lade().then((l) => {
      if (aktiv) setListe(l);
    });
    return () => {
      aktiv = false;
    };
  }, []);
  return liste;
}
