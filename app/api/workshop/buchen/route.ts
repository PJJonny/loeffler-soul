import { CAL_LINK, ZAHLUNGSARTEN, euro, preisFuer } from "@/lib/workshop";
import { antwort, belegteTage, bucheTermin, ortszeit, passtZurWebsite } from "@/lib/calcom";

/*
  POST /api/workshop/buchen
  Trägt eine Workshop-Anfrage aus dem Formular direkt in cal.com ein.
  cal.com prüft dabei, ob der Termin noch frei ist – doppelt buchen geht nicht.
  Antwort: { ok: true } oder { ok: false, grund: "vergeben" | "ungueltig" | "fehler" }
*/
export const dynamic = "force-dynamic";

const text = (wert: unknown, max: number) => (typeof wert === "string" ? wert.trim().slice(0, max) : "");

export async function POST(request: Request) {
  if (!CAL_LINK) return antwort({ ok: false, grund: "fehler" }, 404);

  let d: any;
  try {
    d = await request.json();
  } catch {
    return antwort({ ok: false, grund: "ungueltig" }, 400);
  }

  // Spamschutz: unsichtbares Feld ausgefüllt → so tun, als hätte alles geklappt
  if (d?.botcheck) return antwort({ ok: true });

  const start = new Date(typeof d?.start === "string" ? d.start : Number.NaN);
  const personen = d?.personen === 2 ? 2 : d?.personen === 1 ? 1 : 0;
  const namen: string[] = Array.isArray(d?.namen) ? d.namen.map((n: unknown) => text(n, 100)) : [];
  const email = text(d?.email, 200);
  const zahlung = text(d?.zahlung, 100);
  const ernaehrung = text(d?.ernaehrung, 300);
  const sonstiges = text(d?.sonstiges, 2000);

  const gueltig =
    !Number.isNaN(start.getTime()) &&
    start.getTime() > Date.now() &&
    personen > 0 &&
    namen.length === personen &&
    namen.every(Boolean) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    ZAHLUNGSARTEN.some((z) => z.wert === zahlung) &&
    d?.zustimmung === true;
  if (!gueltig) return antwort({ ok: false, grund: "ungueltig" }, 400);

  // Nur Startzeiten und Vorlauf wie auf der Website beschrieben
  const { datum: tag, zeit } = ortszeit(start);
  if (!passtZurWebsite(tag, zeit)) return antwort({ ok: false, grund: "ungueltig" }, 400);

  // Ein Workshop pro Tag – auch solange eine Anfrage noch nicht bestätigt ist (nur mit API-Schlüssel prüfbar)
  try {
    if ((await belegteTage(tag, tag)).has(tag)) return antwort({ ok: false, grund: "vergeben" }, 409);
  } catch (e) {
    console.error("[workshop] Belegte Tage nicht abrufbar:", e);
  }

  const p = preisFuer(personen);
  const notizen = [
    personen === 1
      ? `Personen: allein – ${euro(p.gesamt)}`
      : `Personen: zu zweit – ${euro(p.gesamt)} (${euro(p.proPerson)} pro Person)`,
    `Teilnehmende: ${namen.join(", ")}`,
    `Zahlung: ${zahlung}`,
    `Unverträglichkeiten / vegan: ${ernaehrung || "–"}`,
    `Sonstiges: ${sonstiges || "–"}`,
    "Teilnahmebedingungen und Datenschutzhinweise bestätigt.",
    "Angefragt über loefflersoul.de",
  ].join("\n");

  try {
    const r = await bucheTermin({ start: start.toISOString(), name: namen[0], email, notizen });
    if (r.ok) return antwort({ ok: true });
    console.error("[workshop] cal.com hat die Anfrage nicht angenommen:", r.meldung);
    return antwort({ ok: false, grund: r.vergeben ? "vergeben" : "fehler" }, r.vergeben ? 409 : 502);
  } catch (e) {
    console.error("[workshop] cal.com nicht erreichbar:", e);
    return antwort({ ok: false, grund: "fehler" }, 502);
  }
}
