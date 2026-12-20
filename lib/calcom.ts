/*
  CAL.COM – Anbindung für die Workshop-Buchung (läuft nur auf dem Server)
  ------------------------------------------------------------------------
  Wird von den Schnittstellen in app/api/workshop/… benutzt:
  - freieTermine(): freie Startzeiten aus cal.com (öffentlich, ohne Schlüssel)
  - gebuchteTermine() + passtZuBuchungen(): schon gebuchte oder angefragte
    Workshops – nur mit API-Schlüssel (Umgebungsvariable CAL_API_KEY). Regel:
    ein Workshop pro Tag; nur Accessoire-Workshops dürfen samstags und
    sonntags zweimal stattfinden, mit mindestens 1 Stunde Pause dazwischen
    (lib/workshop.ts → maxAmWochenende, PAUSE_MINUTEN). Ohne Schlüssel
    sperrt cal.com „nur“ Zeiten, die sich überschneiden.
  - bucheTermin(): trägt die Anfrage in cal.com ein. cal.com prüft dabei
    selbst noch einmal, ob der Termin frei ist – doppelt geht nicht.

  Dokumentation: https://cal.com/docs/api-reference/v2
*/
import {
  ALLE_TERMINTYPEN,
  PAUSE_MINUTEN,
  VORLAUF_TAGE,
  WORKSHOPS,
  ZEITZONE,
  calDaten,
  istRuhetag,
  istWochenende,
  type WorkshopArt,
} from "./workshop";

const API = "https://api.cal.com/v2";

/** Ein freier Starttermin: Uhrzeit in Konstanzer Zeit + genauer Zeitpunkt (UTC) */
export type Slot = { zeit: string; start: string };
/** Freie Termine je Tag ("JJJJ-MM-TT") */
export type FreieTage = Record<string, Slot[]>;

/** Datum und Uhrzeit eines Zeitpunkts in Konstanzer Zeit */
export function ortszeit(d: Date) {
  const teile: Record<string, string> = {};
  for (const t of new Intl.DateTimeFormat("en-GB", {
    timeZone: ZEITZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(d)) {
    teile[t.type] = t.value;
  }
  return { datum: `${teile.year}-${teile.month}-${teile.day}`, zeit: `${teile.hour}:${teile.minute}` };
}

/** Tag ("JJJJ-MM-TT") plus n Tage */
export function plusTage(datum: string, n: number) {
  const d = new Date(`${datum}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * Sicherheitsnetz: nur Termine, die zur Website passen – Startzeit aus den
 * Startzeiten des Workshops, kein Ruhetag (montags) und frühestens
 * VORLAUF_TAGE Tage im Voraus. So stimmen die Texte der Website auch dann,
 * wenn in cal.com etwas anders eingestellt ist.
 */
export function passtZurWebsite(w: WorkshopArt, datum: string, zeit: string, heute = ortszeit(new Date()).datum) {
  return datum >= plusTage(heute, VORLAUF_TAGE) && !istRuhetag(datum) && w.startzeiten.includes(zeit);
}

async function holeJson(url: string, init: RequestInit = {}) {
  const res = await fetch(url, {
    ...init,
    headers: { accept: "application/json", ...(init.headers as Record<string, string>) },
    cache: "no-store",
  });
  const text = await res.text();
  let json: any = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* keine JSON-Antwort */
  }
  return { ok: res.ok && json?.status !== "error", status: res.status, json, text };
}

/** Alle Startzeitpunkte aus einer Slots-Antwort (neues und älteres Antwortformat) */
function startzeiten(json: any): string[] {
  const daten = json?.data?.slots ?? json?.data;
  const liste: string[] = [];
  if (!daten || typeof daten !== "object") return liste;
  for (const tag of Object.values(daten)) {
    if (!Array.isArray(tag)) continue;
    for (const s of tag) {
      const iso = typeof s === "string" ? s : s?.start ?? s?.time;
      if (typeof iso === "string" && !Number.isNaN(Date.parse(iso))) liste.push(iso);
    }
  }
  return liste;
}

/** Freie Startzeiten von Tag `von` bis Tag `bis` (je "JJJJ-MM-TT", einschließlich) */
export async function freieTermine(w: WorkshopArt, von: string, bis: string): Promise<FreieTage> {
  const { benutzer, termintyp } = calDaten(w);
  const q = new URLSearchParams({
    eventTypeSlug: termintyp,
    username: benutzer,
    start: von,
    end: bis,
    timeZone: ZEITZONE,
  });
  let r = await holeJson(`${API}/slots?${q}`, { headers: { "cal-api-version": "2024-09-04" } });
  if (!r.ok) {
    // Ausweichweg: ältere Fassung derselben Schnittstelle
    const alt =
      `eventTypeSlug=${encodeURIComponent(termintyp)}&usernameList[]=${encodeURIComponent(benutzer)}` +
      `&startTime=${von}T00:00:00Z&endTime=${bis}T23:59:59Z&timeZone=${encodeURIComponent(ZEITZONE)}`;
    const r2 = await holeJson(`${API}/slots/available?${alt}`);
    if (!r2.ok) throw new Error(`cal.com Termine: ${r.status} ${r.text.slice(0, 200)} | ${r2.status} ${r2.text.slice(0, 200)}`);
    r = r2;
  }

  const tage: FreieTage = {};
  const jetzt = Date.now();
  for (const iso of startzeiten(r.json)) {
    const d = new Date(iso);
    if (d.getTime() <= jetzt) continue;
    const { datum, zeit } = ortszeit(d);
    if (datum < von || datum > bis || !passtZurWebsite(w, datum, zeit)) continue;
    const slots = (tage[datum] = tage[datum] || []);
    if (!slots.some((s) => s.zeit === zeit)) slots.push({ zeit, start: d.toISOString() });
  }
  for (const slots of Object.values(tage)) slots.sort((a, b) => a.start.localeCompare(b.start));
  return tage;
}

/** Ein schon gebuchter oder angefragter Workshop */
export type Gebucht = { start: number; ende: number; slug: string };

/**
 * Gebuchte oder angefragte Workshops je Tag – egal welcher Art (nur mit
 * CAL_API_KEY). Ohne Schlüssel: leere Liste.
 */
export async function gebuchteTermine(von: string, bis: string): Promise<Map<string, Gebucht[]>> {
  const tage = new Map<string, Gebucht[]>();
  const schluessel = process.env.CAL_API_KEY;
  if (!schluessel) return tage;

  let cursor = "";
  for (let seite = 0; seite < 10; seite++) {
    const q = new URLSearchParams({
      afterStart: `${von}T00:00:00.000Z`,
      beforeEnd: `${bis}T23:59:59.999Z`,
      limit: "100",
    });
    if (cursor) q.set("cursor", cursor);
    const r = await holeJson(`${API}/bookings?${q}`, {
      headers: { Authorization: `Bearer ${schluessel}`, "cal-api-version": "2026-05-01" },
    });
    if (!r.ok) throw new Error(`cal.com Buchungen: ${r.status} ${r.text.slice(0, 200)}`);

    const liste = Array.isArray(r.json?.data) ? r.json.data : [];
    for (const b of liste) {
      const status = String(b?.status ?? "").toLowerCase();
      if (status !== "accepted" && status !== "pending") continue;
      const slug = typeof b?.eventType?.slug === "string" ? b.eventType.slug : "";
      if (slug && !ALLE_TERMINTYPEN.includes(slug)) continue;
      if (typeof b?.start !== "string" || Number.isNaN(Date.parse(b.start))) continue;
      const start = Date.parse(b.start);
      const art = WORKSHOPS.find((w) => w.calLink && calDaten(w).termintyp === slug);
      const ende =
        typeof b?.end === "string" && !Number.isNaN(Date.parse(b.end))
          ? Date.parse(b.end)
          : start + (art?.minuten ?? 300) * 60_000;
      const datum = ortszeit(new Date(start)).datum;
      const eintraege = tage.get(datum) ?? [];
      // Unbekannte Art (kein slug) zählt wie ein ganzer Workshop-Tag
      eintraege.push({ start, ende, slug: art ? art.slug : "" });
      tage.set(datum, eintraege);
    }
    const p = r.json?.pagination;
    if (p?.hasMore && typeof p?.nextCursor === "string" && p.nextCursor) cursor = p.nextCursor;
    else break;
  }
  return tage;
}

/**
 * Darf ein Workshop `w` am Tag `datum` um `startIso` stattfinden, wenn dort
 * schon `gebucht` ist? Ein Workshop pro Tag – außer Workshops mit
 * maxAmWochenende > 1 (Accessoires) am Samstag/Sonntag: dann bis zu so
 * vielen Terminen dieser Art, mit mindestens PAUSE_MINUTEN Pause dazwischen.
 */
export function passtZuBuchungen(w: WorkshopArt, datum: string, startIso: string, gebucht: Gebucht[] = []) {
  if (gebucht.length === 0) return true;
  if (!istWochenende(datum) || w.maxAmWochenende < 2) return false;
  if (gebucht.some((g) => g.slug !== w.slug)) return false;
  if (gebucht.length >= w.maxAmWochenende) return false;
  const start = Date.parse(startIso);
  const ende = start + w.minuten * 60_000;
  const pause = PAUSE_MINUTEN * 60_000;
  return gebucht.every((g) => start >= g.ende + pause || ende + pause <= g.start);
}

export type BuchungsErgebnis =
  | { ok: true; status: string }
  | { ok: false; vergeben: boolean; meldung: string };

/** Trägt die Anfrage in cal.com ein (mit „Bestätigung erforderlich“ bleibt sie offen, bis Alina annimmt) */
export async function bucheTermin(w: WorkshopArt, b: {
  start: string;
  name: string;
  email: string;
  notizen: string;
}): Promise<BuchungsErgebnis> {
  const { benutzer, termintyp } = calDaten(w);
  const daten = JSON.stringify({
    start: b.start,
    eventTypeSlug: termintyp,
    username: benutzer,
    attendee: { name: b.name, email: b.email, timeZone: ZEITZONE, language: "de" },
    bookingFieldsResponses: { notes: b.notizen },
  });
  const senden = (version: string) =>
    holeJson(`${API}/bookings`, {
      method: "POST",
      headers: { "content-type": "application/json", "cal-api-version": version },
      body: daten,
    });

  let r = await senden("2026-02-25");
  // Passt das Format nicht (Versionsänderung bei cal.com), mit der älteren Fassung versuchen.
  // Bei 4xx wurde nichts eingetragen – ein zweiter Versuch ist also sicher.
  if (!r.ok && (r.status === 400 || r.status === 422) && !istVergeben(meldungAus(r)) && /should not exist|must be|validation|property|version/i.test(meldungAus(r))) {
    r = await senden("2024-08-13");
  }
  if (r.ok) return { ok: true, status: String(r.json?.data?.status ?? "") };
  const meldung = meldungAus(r);
  return { ok: false, vergeben: r.status === 409 || istVergeben(meldung), meldung };
}

function meldungAus(r: { json: any; text: string; status: number }) {
  const m = r.json?.error?.message ?? r.json?.message ?? r.text;
  return `${r.status} ${typeof m === "string" ? m : JSON.stringify(m)}`.slice(0, 500);
}

function istVergeben(meldung: string) {
  return /not available|no.?available|already has booking|already booked|unavailable|booking.?limit|out.of.bounds|minimum.?(booking.?)?notice|in the past|taken|conflict/i.test(
    meldung
  );
}

/** JSON-Antwort der Schnittstellen (nie zwischenspeichern – Termine ändern sich laufend) */
export function antwort(daten: unknown, status = 200) {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}
