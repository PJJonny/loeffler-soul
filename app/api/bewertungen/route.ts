import { TEXT_MAX, TEXT_MIN } from "@/lib/bewertungen";
import { json, speichere, veroeffentlichte } from "@/lib/bewertungen-speicher";

/*
  /api/bewertungen
  GET  → freigegebene Bewertungen für die Workshop-Seite (Vorname bzw. „Anonym“,
         nie der vollständige Name). Wird bis zu 60 Sekunden zwischengespeichert.
  POST → neue Bewertung aus dem Formular /bewerten; sie wartet auf Freigabe.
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
  const gueltig =
    Number.isInteger(sterne) &&
    sterne >= 1 &&
    sterne <= 5 &&
    inhalt.length >= TEXT_MIN &&
    name.length >= 2 &&
    typeof d?.anonym === "boolean" &&
    d?.zustimmung === true;
  if (!gueltig) return json({ ok: false, grund: "ungueltig" }, 400);

  try {
    await speichere({ sterne, text: inhalt, name, anonym: d.anonym });
    return json({ ok: true });
  } catch (e) {
    console.error("[bewertungen] Speichern fehlgeschlagen:", e);
    return json({ ok: false, grund: "fehler" }, 502);
  }
}
