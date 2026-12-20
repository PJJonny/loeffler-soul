import { BUCHBAR_MONATE, PORTEMONNAIE, workshopNach } from "@/lib/workshop";
import { antwort, freieTermine, gebuchteTermine, ortszeit, passtZuBuchungen, plusTage } from "@/lib/calcom";

/*
  GET /api/workshop/termine?workshop=portemonnaie&monat=JJJJ-MM
  (ohne ?workshop: Portemonnaie)
  Freie Workshop-Termine eines Monats, live aus cal.com:
    { "tage": { "2026-11-05": [{ "zeit": "11:00", "start": "2026-11-05T10:00:00.000Z" }, …] } }
  Ohne ?monat: die nächsten 60 Tage – praktisch, um die Verbindung zu
  cal.com im Browser zu prüfen (www.loefflersoul.de/api/workshop/termine).
*/
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const w = params.has("workshop") ? workshopNach(params.get("workshop")) : PORTEMONNAIE;
  if (!w || w.status !== "buchbar" || !w.calLink) return antwort({ fehler: "Für diesen Workshop gibt es keine Online-Termine" }, 404);

  const heute = ortszeit(new Date()).datum;
  const monat = params.get("monat");
  let von = heute;
  let bis = plusTage(heute, 60);

  if (monat) {
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(monat)) return antwort({ fehler: "Format: ?monat=JJJJ-MM" }, 400);
    const [jahr, mon] = monat.split("-").map(Number);
    const erster = `${monat}-01`;
    const letzter = new Date(Date.UTC(jahr, mon, 0)).toISOString().slice(0, 10);
    const grenze = plusTage(heute, BUCHBAR_MONATE * 31 + 31);
    if (letzter < heute || erster > grenze) return antwort({ tage: {} });
    von = erster < heute ? heute : erster;
    bis = letzter;
  }

  try {
    const tage = await freieTermine(w, von, bis);
    try {
      // Ein Workshop pro Tag (Accessoires am Wochenende bis zu zwei, mit Pause) –
      // Termine mit Buchung oder offener Anfrage ausblenden (nur mit API-Schlüssel)
      const gebucht = await gebuchteTermine(von, bis);
      for (const [tag, liste] of Array.from(gebucht)) {
        if (!tage[tag]) continue;
        tage[tag] = tage[tag].filter((slot) => passtZuBuchungen(w, tag, slot.start, liste));
        if (tage[tag].length === 0) delete tage[tag];
      }
    } catch (e) {
      console.error("[workshop] Belegte Tage nicht abrufbar:", e);
    }
    return antwort({ tage });
  } catch (e) {
    console.error("[workshop] Freie Termine nicht abrufbar:", e);
    return antwort({ fehler: "Die freien Termine sind gerade nicht abrufbar." }, 502);
  }
}
