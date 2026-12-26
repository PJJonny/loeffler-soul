import { leseDatei } from "@/lib/ideen-speicher";

/*
  GET /api/workshop/idee?k=<schlüssel>&n=0
  Liefert eine Datei, die bei der Buchung zur eigenen Idee angehängt wurde.
  Der Link steht nur in den Notizen der Buchung in cal.com. Nach Ablauf
  (30 Tage nach dem Workshop) ist die Datei gelöscht → 404.
*/
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const nichts = () =>
    new Response("Diese Datei gibt es nicht (mehr).", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
    });
  try {
    const d = await leseDatei(q.get("k") ?? "", Number(q.get("n")));
    if (!d) return nichts();
    return new Response(d.bytes, {
      headers: {
        "content-type": d.typ,
        "content-disposition": `inline; filename*=UTF-8''${encodeURIComponent(d.name)}`,
        "cache-control": "private, no-store",
        "x-robots-tag": "noindex",
        "x-content-type-options": "nosniff",
      },
    });
  } catch (e) {
    console.error("[workshop] Datei zur Idee nicht abrufbar:", e);
    return new Response("Fehler", { status: 502, headers: { "cache-control": "no-store" } });
  }
}
