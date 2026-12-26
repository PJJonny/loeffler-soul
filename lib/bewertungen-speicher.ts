/*
  BEWERTUNGEN – Speicher (läuft nur auf dem Server)
  -------------------------------------------------
  Die Bewertungen liegen in einer kleinen Redis-Datenbank von Upstash –
  kostenlos über Vercel → Storage → „Upstash for Redis“, Region Frankfurt.
  Vercel trägt die Zugangsdaten dabei selbst als Umgebungsvariablen ein:
  KV_REST_API_URL und KV_REST_API_TOKEN (je nach Konto auch
  UPSTASH_REDIS_REST_URL und UPSTASH_REDIS_REST_TOKEN – beides geht).

  Aufbau der Daten:
  - „bewertung:<id>“  eine Bewertung als JSON (inkl. vollständigem Namen)
  - „bewertung:<id>:foto:<n>“  Foto n (0–2) als data:image/jpeg;base64,…
  - „bewertungen“     Liste aller IDs, sortiert nach Eingang

  Die Freigabe-Seite (/bewertungen/freigabe) ist mit dem Passwort aus der
  Umgebungsvariable BEWERTUNGEN_PASSWORT (oder BEWERTUNG_PASSWORT) geschützt.
*/
import { ANONYM, WORKSHOP_NAME, fotoAdresse, vorname, type Bewertung } from "./bewertungen";
import { workshopNach } from "./workshop";

export type Status = "neu" | "frei";

/** So liegt eine Bewertung in der Datenbank */
export type GespeicherteBewertung = {
  id: string;
  sterne: number;
  text: string;
  name: string; // vollständig – sieht nur Alina
  anonym: boolean;
  /** slug des Workshops (lib/workshop.ts) – fehlt bei älteren Bewertungen (= Portemonnaie) */
  workshop?: string;
  /** Anzahl angehängter Fotos */
  fotos?: number;
  /** Pro Foto: mit veröffentlichen? (Alinas Entscheidung, anfangs nein) */
  fotosFrei?: boolean[];
  status: Status;
  erstellt: string; // ISO-Zeitpunkt, zugleich Zeitpunkt der Einwilligung
  freigegeben?: string;
};

const LISTE = "bewertungen";
const schluessel = (id: string) => `bewertung:${id}`;
const fotoSchluessel = (id: string, n: number) => `bewertung:${id}:foto:${n}`;

/**
  Sucht eine Umgebungsvariable – auch mit Vorsilbe, die Vercel beim Verbinden
  der Datenbank davorsetzen kann (z. B. WORKSHOP_KV_REST_API_URL).
*/
function umgebung(...endungen: string[]) {
  for (const endung of endungen) {
    if (process.env[endung]) return process.env[endung];
    const name = Object.keys(process.env)
      .sort()
      .find((k) => k.endsWith("_" + endung) && process.env[k]);
    if (name) return process.env[name];
  }
  return undefined;
}

function zugang() {
  const url = umgebung("KV_REST_API_URL", "UPSTASH_REDIS_REST_URL");
  const token = umgebung("KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN");
  if (!url || !token) {
    throw new Error("Datenbank nicht eingerichtet: KV_REST_API_URL und KV_REST_API_TOKEN fehlen");
  }
  return { url: url.replace(/\/+$/, ""), token };
}

/** Schickt mehrere Redis-Befehle auf einmal (Upstash-REST-Schnittstelle) */
export async function befehle(liste: (string | number)[][]): Promise<unknown[]> {
  const { url, token } = zugang();
  const res = await fetch(`${url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(liste.map((befehl) => befehl.map(String))),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Datenbank: ${res.status} ${text.slice(0, 200)}`);
  let antworten: { result?: unknown; error?: string }[];
  try {
    antworten = JSON.parse(text);
  } catch {
    throw new Error(`Datenbank: unerwartete Antwort ${text.slice(0, 200)}`);
  }
  const fehler = antworten.find((a) => a && a.error);
  if (fehler) throw new Error(`Datenbank: ${fehler.error}`);
  return antworten.map((a) => a?.result);
}

function lies(wert: unknown): GespeicherteBewertung | null {
  if (typeof wert !== "string") return null;
  try {
    const b = JSON.parse(wert);
    return b && typeof b.id === "string" ? (b as GespeicherteBewertung) : null;
  } catch {
    return null;
  }
}

/** Alle Bewertungen, neueste zuerst (für die Freigabe-Seite) */
export async function alleBewertungen(): Promise<GespeicherteBewertung[]> {
  const [ids] = await befehle([["ZREVRANGE", LISTE, 0, -1]]);
  if (!Array.isArray(ids) || ids.length === 0) return [];
  const [werte] = await befehle([["MGET", ...ids.map((id) => schluessel(String(id)))]]);
  return (Array.isArray(werte) ? werte : []).map(lies).filter((b): b is GespeicherteBewertung => !!b);
}

/** Was die Website zeigt: nie der vollständige Name */
export function oeffentlich(b: GespeicherteBewertung): Bewertung {
  return {
    id: b.id,
    sterne: b.sterne,
    text: b.text,
    name: b.anonym ? ANONYM : vorname(b.name) || ANONYM,
    datum: b.erstellt,
    workshop: workshopNach(b.workshop ?? "portemonnaie")?.name ?? WORKSHOP_NAME,
    fotos: Array.from({ length: b.fotos ?? 0 }, (_, n) => n)
      .filter((n) => b.fotosFrei?.[n] === true)
      .map((n) => fotoAdresse(b.id, n)),
  };
}

/** Freigegebene Bewertungen, neueste zuerst */
export async function veroeffentlichte(): Promise<Bewertung[]> {
  return (await alleBewertungen()).filter((b) => b.status === "frei").map(oeffentlich);
}

function neueId() {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  return c && typeof c.randomUUID === "function"
    ? c.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/** Neue Bewertung speichern – sie wartet auf Freigabe. Fotos (data-URLs) einzeln, damit keine Anfrage zu groß wird. */
export async function speichere(daten: {
  sterne: number;
  text: string;
  name: string;
  anonym: boolean;
  workshop: string;
  fotos: string[];
}) {
  const { fotos, ...rest } = daten;
  const eintrag: GespeicherteBewertung = {
    id: neueId(),
    ...rest,
    fotos: fotos.length,
    fotosFrei: fotos.map(() => false),
    status: "neu",
    erstellt: new Date().toISOString(),
  };
  for (let n = 0; n < fotos.length; n++) {
    await befehle([["SET", fotoSchluessel(eintrag.id, n), fotos[n]]]);
  }
  await befehle([
    ["SET", schluessel(eintrag.id), JSON.stringify(eintrag)],
    ["ZADD", LISTE, Date.now(), eintrag.id],
  ]);
  return eintrag;
}

/** Freigeben („frei“) oder zurückziehen („neu“) */
export async function setzeStatus(id: string, status: Status) {
  const [wert] = await befehle([["GET", schluessel(id)]]);
  const b = lies(wert);
  if (!b) return false;
  b.status = status;
  if (status === "frei") b.freigegeben = new Date().toISOString();
  else delete b.freigegeben;
  await befehle([["SET", schluessel(id), JSON.stringify(b)]]);
  return true;
}

/** Eine Bewertung lesen */
export async function bewertung(id: string) {
  const [wert] = await befehle([["GET", schluessel(id)]]);
  return lies(wert);
}

/** Ein Foto lesen (data-URL) – oder null */
export async function foto(id: string, n: number): Promise<string | null> {
  const [wert] = await befehle([["GET", fotoSchluessel(id, n)]]);
  return typeof wert === "string" && wert.startsWith("data:image/") ? wert : null;
}

/** Foto n mit veröffentlichen – ja oder nein */
export async function setzeFotoFrei(id: string, n: number, frei: boolean) {
  const b = await bewertung(id);
  if (!b || !Number.isInteger(n) || n < 0 || n >= (b.fotos ?? 0)) return false;
  const liste = Array.from({ length: b.fotos ?? 0 }, (_, i) => b.fotosFrei?.[i] === true);
  liste[n] = frei;
  b.fotosFrei = liste;
  await befehle([["SET", schluessel(id), JSON.stringify(b)]]);
  return true;
}

/** Endgültig löschen (z. B. Spam oder widerrufene Einwilligung) – samt Fotos */
export async function loesche(id: string) {
  await befehle([
    ["DEL", schluessel(id), fotoSchluessel(id, 0), fotoSchluessel(id, 1), fotoSchluessel(id, 2)],
    ["ZREM", LISTE, id],
  ]);
}

/** Passwort der Freigabe-Seite (BEWERTUNGEN_PASSWORT oder BEWERTUNG_PASSWORT) */
export function passwort() {
  return process.env.BEWERTUNGEN_PASSWORT || process.env.BEWERTUNG_PASSWORT || "";
}

/** Passwort der Freigabe-Seite prüfen (Vergleich in gleicher Zeit) */
export function passwortRichtig(eingabe: unknown) {
  const soll = passwort();
  if (!soll || typeof eingabe !== "string") return false;
  let unterschied = soll.length ^ eingabe.length;
  for (let i = 0; i < Math.max(soll.length, eingabe.length); i++) {
    unterschied |= (soll.charCodeAt(i) || 0) ^ (eingabe.charCodeAt(i) || 0);
  }
  return unterschied === 0;
}

/** JSON-Antwort mit eigener Cache-Regel */
export function json(daten: unknown, status = 200, cache = "no-store") {
  return new Response(JSON.stringify(daten), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": cache },
  });
}
