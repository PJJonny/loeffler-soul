/*
  DATEIEN ZUR EIGENEN IDEE (Buchungsformular, z. B. Accessoire-Workshop)
  ----------------------------------------------------------------------
  Wer bei der Buchung eine eigene Idee beschreibt, kann bis zu 3 Dateien
  anhängen (JPG, PNG oder PDF). Fotos werden schon im Browser verkleinert.
  Die Dateien liegen in derselben Datenbank wie die Bewertungen (Upstash,
  siehe lib/bewertungen-speicher.ts). In cal.com steht in den Notizen nur ein
  Link je Datei – mit einem zufälligen, nicht erratbaren Schlüssel.
  Gelöscht werden die Dateien automatisch 30 Tage nach dem Workshoptermin.

  Aufbau der Daten:
  - „idee:<schlüssel>“            Liste der Dateien (Name, Art, Anzahl Teile)
  - „idee:<schlüssel>:<n>:<t>“   Datei n, Teil t (Base64, je höchstens TEIL_ZEICHEN)
*/
import { befehle } from "./bewertungen-speicher";

export const IDEE_DATEIEN_MAX = 3;
/** PDF höchstens 2 MB (Fotos werden ohnehin verkleinert) */
export const IDEE_PDF_BYTES_MAX = 2_000_000;
/** Alle Dateien zusammen höchstens so viele Zeichen (Base64) – die Anfrage an die Website darf nicht größer als 4,5 MB sein */
export const IDEE_GESAMT_ZEICHEN_MAX = 4_000_000;
/** So lange nach dem Workshop bleiben die Dateien gespeichert */
export const IDEE_AUFBEWAHRUNG_TAGE = 30;

export const IDEE_ARTEN: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "application/pdf": "pdf",
};

/** Kleine Teile, damit keine einzelne Anfrage an die Datenbank zu groß wird */
const TEIL_ZEICHEN = 700_000;

export type IdeeDatei = { name: string; typ: string; daten: string };
type Gespeichert = { dateien: { name: string; typ: string; teile: number }[] };

const kopf = (k: string) => `idee:${k}`;
const teil = (k: string, n: number, t: number) => `idee:${k}:${n}:${t}`;

/** Prüft Dateien aus dem Formular; liefert sie bereinigt oder null */
export function pruefeDateien(wert: unknown): IdeeDatei[] | null {
  if (wert === undefined) return [];
  if (!Array.isArray(wert) || wert.length > IDEE_DATEIEN_MAX) return null;
  let gesamt = 0;
  const liste: IdeeDatei[] = [];
  for (const d of wert) {
    const typ = typeof d?.typ === "string" ? d.typ : "";
    const daten = typeof d?.daten === "string" ? d.daten : "";
    if (!IDEE_ARTEN[typ] || !/^[A-Za-z0-9+/]+=*$/.test(daten)) return null;
    if (typ === "application/pdf" && (daten.length * 3) / 4 > IDEE_PDF_BYTES_MAX * 1.01) return null;
    gesamt += daten.length;
    const name = (typeof d?.name === "string" ? d.name : "")
      .replace(/[^A-Za-z0-9ÄÖÜäöüßÀ-ÿ ._()-]/g, "")
      .trim()
      .slice(0, 80) || `datei.${IDEE_ARTEN[typ]}`;
    liste.push({ name, typ, daten });
  }
  return gesamt <= IDEE_GESAMT_ZEICHEN_MAX ? liste : null;
}

function neuerSchluessel() {
  return `${crypto.randomUUID()}${crypto.randomUUID()}`.replace(/-/g, "");
}

/** Speichert die Dateien bis 30 Tage nach `workshopStart`; liefert den Schlüssel */
export async function speichereDateien(dateien: IdeeDatei[], workshopStart: Date) {
  const k = neuerSchluessel();
  const ablauf = Math.max(
    3600,
    Math.round((workshopStart.getTime() + IDEE_AUFBEWAHRUNG_TAGE * 86_400_000 - Date.now()) / 1000)
  );
  const info: Gespeichert = { dateien: [] };
  for (let n = 0; n < dateien.length; n++) {
    const { name, typ, daten } = dateien[n];
    const teile = Math.max(1, Math.ceil(daten.length / TEIL_ZEICHEN));
    for (let t = 0; t < teile; t++) {
      await befehle([["SET", teil(k, n, t), daten.slice(t * TEIL_ZEICHEN, (t + 1) * TEIL_ZEICHEN), "EX", ablauf]]);
    }
    info.dateien.push({ name, typ, teile });
  }
  await befehle([["SET", kopf(k), JSON.stringify(info), "EX", ablauf]]);
  return k;
}

/** Löscht die Dateien wieder (z. B. wenn die Buchung nicht geklappt hat) */
export async function loescheDateien(k: string, dateien: IdeeDatei[]) {
  const schluessel = [kopf(k)];
  dateien.forEach((d, n) => {
    const teile = Math.max(1, Math.ceil(d.daten.length / TEIL_ZEICHEN));
    for (let t = 0; t < teile; t++) schluessel.push(teil(k, n, t));
  });
  await befehle([["DEL", ...schluessel]]);
}

/** Eine Datei lesen – oder null */
export async function leseDatei(k: string, n: number) {
  if (!/^[a-f0-9]{64}$/.test(k) || !Number.isInteger(n) || n < 0 || n >= IDEE_DATEIEN_MAX) return null;
  const [wert] = await befehle([["GET", kopf(k)]]);
  if (typeof wert !== "string") return null;
  let info: Gespeichert;
  try {
    info = JSON.parse(wert);
  } catch {
    return null;
  }
  const d = info.dateien?.[n];
  if (!d) return null;
  const teile = await befehle([["MGET", ...Array.from({ length: d.teile }, (_, t) => teil(k, n, t))]]);
  const liste = Array.isArray(teile[0]) ? (teile[0] as unknown[]) : [];
  if (liste.length !== d.teile || liste.some((x) => typeof x !== "string")) return null;
  return { name: d.name, typ: d.typ, bytes: Buffer.from((liste as string[]).join(""), "base64") };
}
