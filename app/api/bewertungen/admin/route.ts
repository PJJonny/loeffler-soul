import {
  alleBewertungen,
  foto,
  json,
  loesche,
  oeffentlich,
  passwort,
  passwortRichtig,
  setzeFotoFrei,
  setzeStatus,
} from "@/lib/bewertungen-speicher";

/*
  /api/bewertungen/admin (nur für Alina, Passwort: BEWERTUNGEN_PASSWORT)
  POST { passwort, aktion: "liste" | "freigeben" | "zurueckziehen" | "loeschen", id? }
  Antwort: alle Bewertungen (mit vollständigem Namen) nach der Aktion.
  POST { passwort, aktion: "foto-frei", id, n, frei } → Foto n mit veröffentlichen ja/nein
  POST { passwort, aktion: "foto", id, n } → { ok, foto: data-URL } (Vorschau für Alina)
*/
export const dynamic = "force-dynamic";

const warte = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(request: Request) {
  let d: any;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, grund: "ungueltig" }, 400);
  }
  if (!passwort()) return json({ ok: false, grund: "kein-passwort" }, 503);
  if (!passwortRichtig(d?.passwort)) {
    await warte(800); // bremst Rateversuche
    return json({ ok: false, grund: "passwort" }, 401);
  }

  const aktion = d?.aktion;
  const id = typeof d?.id === "string" ? d.id : "";
  const n = Number(d?.n);
  try {
    if (aktion === "foto") {
      if (!id || !Number.isInteger(n)) return json({ ok: false, grund: "ungueltig" }, 400);
      const daten = await foto(id, n);
      return daten ? json({ ok: true, foto: daten }) : json({ ok: false, grund: "fehlt" }, 404);
    }
    if (aktion === "foto-frei") {
      if (!id || !Number.isInteger(n) || typeof d?.frei !== "boolean") return json({ ok: false, grund: "ungueltig" }, 400);
      await setzeFotoFrei(id, n, d.frei);
    } else if (aktion === "freigeben" || aktion === "zurueckziehen") {
      if (!id) return json({ ok: false, grund: "ungueltig" }, 400);
      await setzeStatus(id, aktion === "freigeben" ? "frei" : "neu");
    } else if (aktion === "loeschen") {
      if (!id) return json({ ok: false, grund: "ungueltig" }, 400);
      await loesche(id);
    } else if (aktion !== "liste") {
      return json({ ok: false, grund: "ungueltig" }, 400);
    }
    const bewertungen = (await alleBewertungen()).map((b) => ({ ...b, anzeigename: oeffentlich(b).name }));
    return json({ ok: true, bewertungen });
  } catch (e) {
    console.error("[bewertungen] Freigabe fehlgeschlagen:", e);
    return json({ ok: false, grund: "fehler" }, 502);
  }
}
