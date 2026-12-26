import { PORTEMONNAIE, SNACK, ZAHLUNGSARTEN, euro, preisFuer, workshopNach } from "@/lib/workshop";
import { SITE_URL } from "@/lib/site";
import { loescheDateien, pruefeDateien, speichereDateien } from "@/lib/ideen-speicher";
import { antwort, bucheTermin, gebuchteTermine, ortszeit, passtZuBuchungen, passtZurWebsite } from "@/lib/calcom";

/*
  POST /api/workshop/buchen
  Trägt eine Workshop-Anfrage aus dem Formular direkt in cal.com ein.
  cal.com prüft dabei, ob der Termin noch frei ist – doppelt buchen geht nicht.
  Antwort: { ok: true } oder { ok: false, grund: "vergeben" | "ungueltig" | "fehler" }
*/
export const dynamic = "force-dynamic";

const text = (wert: unknown, max: number) => (typeof wert === "string" ? wert.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let d: any;
  try {
    d = await request.json();
  } catch {
    return antwort({ ok: false, grund: "ungueltig" }, 400);
  }

  const w = d?.workshop === undefined ? PORTEMONNAIE : workshopNach(d.workshop);
  if (!w || w.status !== "buchbar" || !w.calLink) return antwort({ ok: false, grund: "ungueltig" }, 400);

  // Spamschutz: unsichtbares Feld ausgefüllt → so tun, als hätte alles geklappt
  if (d?.botcheck) return antwort({ ok: true });

  const start = new Date(typeof d?.start === "string" ? d.start : Number.NaN);
  const personen = d?.personen === 2 ? 2 : d?.personen === 1 ? 1 : 0;
  const namen: string[] = Array.isArray(d?.namen) ? d.namen.map((n: unknown) => text(n, 100)) : [];
  const email = text(d?.email, 200);
  const zahlung = text(d?.zahlung, 100);
  const ernaehrung = text(d?.ernaehrung, 300);
  const sonstiges = text(d?.sonstiges, 2000);
  const idee = w.ideen ? text(d?.idee, 1500) : "";
  // Dateien zur eigenen Idee (JPG, PNG, PDF) – nur, wo es das Feld gibt
  const dateien = w.ideen ? pruefeDateien(d?.dateien) : [];
  // Snack-Brett nur, wo es angeboten wird
  const snack = w.snack && d?.snack === true;

  const gueltig =
    !Number.isNaN(start.getTime()) &&
    start.getTime() > Date.now() &&
    personen > 0 &&
    namen.length === personen &&
    namen.every(Boolean) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
    ZAHLUNGSARTEN.some((z) => z.wert === zahlung) &&
    typeof d?.snack === "boolean" &&
    dateien !== null &&
    d?.zustimmung === true;
  if (!gueltig) return antwort({ ok: false, grund: "ungueltig" }, 400);

  // Nur Startzeiten und Vorlauf wie auf der Website beschrieben
  const { datum: tag, zeit } = ortszeit(start);
  if (!passtZurWebsite(w, tag, zeit)) return antwort({ ok: false, grund: "ungueltig" }, 400);

  // Ein Workshop pro Tag (Accessoires am Wochenende bis zu zwei, mit Pause) – auch solange
  // eine Anfrage noch nicht bestätigt ist (nur mit API-Schlüssel prüfbar)
  try {
    const gebucht = (await gebuchteTermine(tag, tag)).get(tag) ?? [];
    if (!passtZuBuchungen(w, tag, start.toISOString(), gebucht)) return antwort({ ok: false, grund: "vergeben" }, 409);
  } catch (e) {
    console.error("[workshop] Belegte Tage nicht abrufbar:", e);
  }

  // Dateien speichern, damit der Link in die Notizen kann. Klappt das nicht,
  // geht die Anfrage trotzdem raus – die Person wird gebeten, die Dateien zu mailen.
  let dateiSchluessel = "";
  let dateienFehler = false;
  if (dateien && dateien.length) {
    try {
      dateiSchluessel = await speichereDateien(dateien, start);
    } catch (e) {
      dateienFehler = true;
      console.error("[workshop] Dateien zur Idee nicht gespeichert:", e);
    }
  }
  const anhaenge = dateien && dateien.length
    ? dateiSchluessel
      ? [
          "Angehängte Dateien (30 Tage nach dem Workshop gelöscht):",
          ...dateien.map((x, n) => `- ${x.name}: ${SITE_URL}/api/workshop/idee?k=${dateiSchluessel}&n=${n}`),
        ]
      : [`Angehängte Dateien: ${dateien.length}, konnten aber nicht gespeichert werden (Person schickt sie per E-Mail).`]
    : [];

  const p = preisFuer(personen, w, snack);
  const notizen = [
    `Workshop: ${w.name}`,
    personen === 1
      ? `Personen: allein – ${euro(p.workshop)}`
      : `Personen: zu zweit – ${euro(p.workshop)} (${euro(p.proPerson)} pro Person)`,
    ...(w.snack ? [`${SNACK.titel}: ${snack ? `ja – ${euro(p.snack)}` : "nein"}`] : []),
    `Gesamt: ${euro(p.gesamt)}`,
    `Teilnehmende: ${namen.join(", ")}`,
    `Zahlung: ${zahlung}`,
    ...(snack ? [`Unverträglichkeiten / vegan: ${ernaehrung || "–"}`] : []),
    ...(w.ideen ? [`Eigene Idee: ${idee || "–"}`, ...anhaenge] : []),
    `Sonstiges: ${sonstiges || "–"}`,
    "Teilnahmebedingungen und Datenschutzhinweise bestätigt.",
    "Angefragt über loefflersoul.de",
  ].join("\n");

  try {
    const r = await bucheTermin(w, { start: start.toISOString(), name: namen[0], email, notizen });
    if (r.ok) return antwort({ ok: true, dateienFehler });
    console.error("[workshop] cal.com hat die Anfrage nicht angenommen:", r.meldung);
    await raeumeAuf();
    return antwort({ ok: false, grund: r.vergeben ? "vergeben" : "fehler" }, r.vergeben ? 409 : 502);
  } catch (e) {
    console.error("[workshop] cal.com nicht erreichbar:", e);
    await raeumeAuf();
    return antwort({ ok: false, grund: "fehler" }, 502);
  }

  // Ist die Buchung gescheitert, die eben gespeicherten Dateien wieder löschen
  async function raeumeAuf() {
    if (!dateiSchluessel || !dateien) return;
    await loescheDateien(dateiSchluessel, dateien).catch((e) => console.error("[workshop] Aufräumen fehlgeschlagen:", e));
  }
}
