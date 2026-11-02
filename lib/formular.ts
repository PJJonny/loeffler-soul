/*
  FORMULARE (Kontakt + Workshop-Buchung) – Versand über Web3Forms
  ----------------------------------------------------------------
  Web3Forms schickt alle Nachrichten an die Adresse, für die der Schlüssel
  angelegt wurde – hier loefflersoul@gmail.com. Für eine andere Adresse
  einen neuen Schlüssel anlegen. Den Schlüssel am besten in .env.local setzen:
      NEXT_PUBLIC_WEB3FORMS_KEY=dein-access-key
  Sonst gilt der Wert unten.
*/

const ACCESS_KEY_FALLBACK = "00beb058-fe7f-490b-a108-b20a3b24f92d";

export const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ACCESS_KEY_FALLBACK;

export type SendeErgebnis = { ok: true } | { ok: false; meldung: string };

/** Schickt ein Formular an Web3Forms. Gibt nie eine Ausnahme weiter. */
export async function sendeFormular(
  daten: Record<string, string | number | null | undefined>
): Promise<SendeErgebnis> {
  if (!WEB3FORMS_KEY) {
    return { ok: false, meldung: "Das Formular ist noch nicht verbunden. Bitte schreib uns per E-Mail." };
  }
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...daten }),
    });
    const result = await res.json();
    if (result.success) return { ok: true };
    return { ok: false, meldung: result.message || "Etwas ist schiefgelaufen. Bitte versuche es erneut." };
  } catch {
    return {
      ok: false,
      meldung: "Verbindung fehlgeschlagen. Bitte versuche es später noch einmal oder schreib uns direkt per E-Mail.",
    };
  }
}
