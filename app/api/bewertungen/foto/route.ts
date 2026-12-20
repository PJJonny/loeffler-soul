import { bewertung, foto } from "@/lib/bewertungen-speicher";

/*
  GET /api/bewertungen/foto?id=…&n=0
  Liefert ein Foto einer Bewertung – nur wenn die Bewertung veröffentlicht
  ist und Alina genau dieses Foto freigegeben hat. Sonst 404.
*/
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const id = q.get("id") ?? "";
  const n = Number(q.get("n"));
  const nichts = () => new Response("Nicht gefunden", { status: 404, headers: { "cache-control": "no-store" } });
  if (!id || !Number.isInteger(n) || n < 0 || n > 2) return nichts();

  try {
    const b = await bewertung(id);
    if (!b || b.status !== "frei" || b.fotosFrei?.[n] !== true) return nichts();
    const daten = await foto(id, n);
    const treffer = daten?.match(/^data:(image\/[a-z+]+);base64,(.+)$/);
    if (!treffer) return nichts();
    const bytes = Buffer.from(treffer[2], "base64");
    return new Response(bytes, {
      headers: {
        "content-type": treffer[1],
        // kurz zwischenspeichern – nimmt Alina ein Foto zurück, verschwindet es nach wenigen Minuten
        "cache-control": "public, max-age=300, s-maxage=300",
      },
    });
  } catch (e) {
    console.error("[bewertungen] Foto nicht abrufbar:", e);
    return new Response("Fehler", { status: 502, headers: { "cache-control": "no-store" } });
  }
}
