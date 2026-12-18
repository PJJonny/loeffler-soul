"use client";

import { useEffect, useState } from "react";
import { BEWERTUNGEN_API, type Bewertung } from "@/lib/bewertungen";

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

function lade(): Promise<Bewertung[]> {
  if (!anfrage) {
    anfrage = fetch(BEWERTUNGEN_API, { headers: { Accept: "application/json" } })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (Array.isArray(j?.bewertungen) ? j.bewertungen.filter(gueltig) : []))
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
