/*
  BEWERTUNGEN – Workshop-Bewertungen
  ----------------------------------
  Teilnehmende bewerten über loefflersoul.de/bewerten – Link und QR-Code
  bekommen sie von Alina im oder nach dem Workshop (die Seite ist nirgends
  verlinkt und nicht in Google). Pflicht: Sterne, Text, Name. Veröffentlicht
  wird erst nach Alinas Freigabe – mit Vornamen oder anonym, je nach Wahl.
  Den vollständigen Namen sieht nur Alina.

  Optional hängen Teilnehmende bis zu 3 Fotos an; Alina entscheidet bei der
  Freigabe für jedes Foto einzeln, ob es mit veröffentlicht wird.

  Angezeigt werden alle Bewertungen auf der Übersicht /workshops im Stil der
  Shop-Bewertungen (judge.me): Karten mit Text, Fotos, Sternen, Name und Workshop.
*/

/** Eine veröffentlichte Bewertung, so wie die Website sie zeigt */
export type Bewertung = {
  id: string;
  sterne: number; // 1–5
  text: string;
  name: string; // Vorname oder „Anonym“ – nie der vollständige Name
  datum: string; // ISO-Datum der Bewertung
  workshop: string; // Name des Workshops, z. B. „Portemonnaie-Workshop“
  fotos: string[]; // Adressen der freigegebenen Fotos (0–3)
};

/** Adresse des Formulars (Ziel von Link und QR-Code) */
export const BEWERTEN_PFAD = "/bewerten";

/** Schnittstelle: veröffentlichte Bewertungen lesen / neue Bewertung senden */
export const BEWERTUNGEN_API = "/api/bewertungen";

/** So erscheinen anonyme Bewertungen */
export const ANONYM = "Anonym";

/** Unterzeile auf jeder Karte, wenn bei einer Bewertung kein Workshop gespeichert ist (ältere Bewertungen) */
export const WORKSHOP_NAME = "Portemonnaie-Workshop";

/** Fotos: höchstens 3 pro Bewertung, im Browser verkleinert (längste Seite FOTO_PIXEL, JPEG) */
export const FOTOS_MAX = 3;
export const FOTO_PIXEL = 1600;
/** Obergrenze je Foto als Text (data:image/jpeg;base64,…) – entspricht gut 600 KB */
export const FOTO_ZEICHEN_MAX = 850_000;

/** Adresse eines freigegebenen Fotos */
export function fotoAdresse(id: string, n: number) {
  return `/api/bewertungen/foto?id=${encodeURIComponent(id)}&n=${n}`;
}

/** Beschriftung der Sterne (1 bis 5) – wie im Shop-Formular */
export const STERNE_TEXTE = ["Schlecht", "Nicht so gut", "Okay", "Gut", "Großartig"];

export const TEXT_MIN = 10;
export const TEXT_MAX = 2000;

/**
 * Pflichthinweis zur Echtheit von Bewertungen (§ 5b Abs. 3 UWG): Wie wird
 * sichergestellt, dass die Bewertungen von Teilnehmenden stammen?
 */
export const ECHTHEIT_TEXT =
  "Den Link zum Bewerten bekommen nur Teilnehmende von mir. Vor der Veröffentlichung prüfe ich, ob eine Bewertung zu einer Teilnahme passt – veröffentlicht werden alle echten Bewertungen, positive wie negative.";

/** Vorname aus dem eingegebenen Namen (erstes Wort) */
export function vorname(name: string) {
  return name.trim().split(/\s+/)[0] ?? "";
}

/** Durchschnitt der Sterne (0, wenn keine Bewertungen) */
export function durchschnitt(bewertungen: Bewertung[]) {
  if (!bewertungen.length) return 0;
  return bewertungen.reduce((summe, b) => summe + b.sterne, 0) / bewertungen.length;
}

/** 4.8 → „4,8“ */
export function kommazahl(n: number) {
  return n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

/** „1 Bewertung“ / „5 Bewertungen“ */
export function anzahlText(n: number) {
  return `${n} ${n === 1 ? "Bewertung" : "Bewertungen"}`;
}
