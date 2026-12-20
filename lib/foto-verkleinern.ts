/*
  FOTOS VERKLEINERN (im Browser, vor dem Hochladen)
  -------------------------------------------------
  Längste Seite höchstens FOTO_PIXEL, als JPEG. Dabei fallen eingebettete
  Zusatzdaten (z. B. Aufnahmeort) weg. Ist das Ergebnis noch zu groß, wird
  die Qualität schrittweise verringert.
*/
import { FOTO_PIXEL, FOTO_ZEICHEN_MAX } from "./bewertungen";

function ladeBild(datei: File): Promise<HTMLImageElement> {
  return new Promise((ok, fehler) => {
    const url = URL.createObjectURL(datei);
    const bild = new Image();
    bild.onload = () => {
      URL.revokeObjectURL(url);
      ok(bild);
    };
    bild.onerror = () => {
      URL.revokeObjectURL(url);
      fehler(new Error("Bild nicht lesbar"));
    };
    bild.src = url;
  });
}

/** Liefert das Foto als data:image/jpeg;base64,… – oder wirft einen Fehler */
export async function verkleinereFoto(datei: File): Promise<string> {
  const bild = await ladeBild(datei);
  let pixel = FOTO_PIXEL;
  for (let versuch = 0; versuch < 6; versuch++) {
    const faktor = Math.min(1, pixel / Math.max(bild.naturalWidth, bild.naturalHeight));
    const breite = Math.max(1, Math.round(bild.naturalWidth * faktor));
    const hoehe = Math.max(1, Math.round(bild.naturalHeight * faktor));
    const leinwand = document.createElement("canvas");
    leinwand.width = breite;
    leinwand.height = hoehe;
    const ctx = leinwand.getContext("2d");
    if (!ctx) throw new Error("Kein Canvas");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, breite, hoehe);
    ctx.drawImage(bild, 0, 0, breite, hoehe);
    const qualitaet = [0.82, 0.75, 0.7, 0.7, 0.65, 0.6][versuch];
    const daten = leinwand.toDataURL("image/jpeg", qualitaet);
    if (daten.startsWith("data:image/jpeg") && daten.length <= FOTO_ZEICHEN_MAX) return daten;
    if (versuch >= 2) pixel = Math.round(pixel * 0.8);
  }
  throw new Error("Foto zu groß");
}
