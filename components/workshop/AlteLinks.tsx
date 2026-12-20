"use client";

import { useEffect } from "react";

/*
  Früher lag der Portemonnaie-Workshop direkt auf /workshops. Alte Links wie
  /workshops#buchen oder #preise führen jetzt zur passenden Stelle auf
  /workshops/portemonnaie.
*/
const PORTEMONNAIE_ABSCHNITTE = ["buchen", "preise", "ergebnis", "gruppen", "storno", "sicherheit"];

export default function AlteLinks() {
  useEffect(() => {
    const ziel = window.location.hash.slice(1);
    if (PORTEMONNAIE_ABSCHNITTE.includes(ziel)) window.location.replace(`/workshops/portemonnaie#${ziel}`);
  }, []);
  return null;
}
