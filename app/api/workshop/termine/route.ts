import { BUCHBAR_MONATE, CAL_LINK } from "@/lib/workshop";
import { antwort, belegteTage, freieTermine, ortszeit, plusTage } from "@/lib/calcom";

/*
  GET /api/workshop/termine?monat=JJJJ-MM
  Freie Workshop-Termine eines Monats, live aus cal.com:
    { "tage": { "2026-11-05": [{ "zeit": "11:00", "start": "2026-11-05T10:00:00.000Z" }, …] } }
  Ohne ?monat: die nächsten 60 Tage – praktisch, um die Verbindung zu
  cal.com im Browser zu prüfen (www.loefflersoul.de/api/workshop/termine).
*/
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!CAL_LINK) return antwort({ fehler: "cal.com ist nicht eingerichtet" }, 404);

  const heute = ortszeit(new Date()).datum;
  const monat = new URL(request.url).searchParams.get("monat");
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
    const tage = await freieTermine(von, bis);
    try {
      // Ein Workshop pro Tag: Tage mit Buchung oder offener Anfrage ausblenden (nur mit API-Schlüssel)
      for (const tag of Array.from(await belegteTage(von, bis))) delete tage[tag];
    } catch (e) {
      console.error("[workshop] Belegte Tage nicht abrufbar:", e);
    }
    return antwort({ tage });
  } catch (e) {
    console.error("[workshop] Freie Termine nicht abrufbar:", e);
    return antwort({ fehler: "Die freien Termine sind gerade nicht abrufbar." }, 502);
  }
}
