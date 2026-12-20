import { FOTOS_MAX, FOTO_ZEICHEN_MAX, TEXT_MAX, TEXT_MIN } from "@/lib/bewertungen";
import { BUCHBARE_WORKSHOPS, PORTEMONNAIE, workshopNach } from "@/lib/workshop";
import { json, speichere, veroeffentlichte } from "@/lib/bewertungen-speicher";

/*
  /api/bewertungen
  GET  → freigegebene Bewertungen für die Workshop-Seite (Vorname bzw. „Anonym“,
         nie der vollständige Name). Wird bis zu 60 Sekunden zwischengespeichert.
  POST → neue Bewertung aus dem Formular /bewerten (mit bis zu 3 Fotos);
         sie wartet auf Freigabe.
*/
export const dynamic = "force-dynamic";

const text = (wert: unknown, max: number) => (typeof wert === "string" ? wert.trim().slice(0, max) : "");

export async function GET() {
  try {
    const bewertungen = await veroeffentlichte();
    return json({ bewertungen }, 200, "public, s-maxage=60, stale-while-revalidate=600");
  } catch (e) {
    console.error("[bewertungen] Lesen fehlgeschlagen:", e);
    // Die Workshop-Seite zeigt dann einfach keine Bewertungen
    return json({ bewertungen: [] });
  }
}

export async function POST(request: Request) {
  let d: any;
  try {
    d = await request.json();
  } catch {
    return json({ ok: false, grund: "ungueltig" }, 400);
  }

  // Spamschutz: unsichtbares Feld ausgefüllt → so tun, als hätte alles geklappt
  if (d?.botcheck) return json({ ok: true });

  const sterne = Number(d?.sterne);
  const inhalt = text(d?.text, TEXT_MAX);
  const name = text(d?.name, 80);
  const workshop = d?.workshop === undefined ? PORTEMONNAIE : workshopNach(d.workshop);
  const fotos: unknown[] = d?.fotos === undefined ? [] : Array.isArray(d.fotos) ? d.fotos : [null];
  const fotosOk =
    fotos.length <= FOTOS_MAX &&
    fotos.every(
      (f) => typeof f === "string" && f.length <= FOTO_ZEICHEN_MAX && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(f)
    );
  const gueltig =
    Number.isInteger(sterne) &&
    sterne >= 1 &&
    sterne <= 5 &&
    inhalt.length >= TEXT_MIN &&
    name.length >= 2 &&
    typeof d?.anonym === "boolean" &&
    !!workshop &&
    BUCHBARE_WORKSHOPS.includes(workshop) &&
    fotosOk &&
    d?.zustimmung === true;
  if (!gueltig) return json({ ok: false, grund: "ungueltig" }, 400);

  try {
    await speichere({ sterne, text: inhalt, name, anonym: d.anonym, workshop: workshop!.slug, fotos: fotos as string[] });
    return json({ ok: true });
  } catch (e) {
    console.error("[bewertungen] Speichern fehlgeschlagen:", e);
    return json({ ok: false, grund: "fehler" }, 502);
  }
}
