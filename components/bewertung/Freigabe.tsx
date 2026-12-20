"use client";

import { useEffect, useState } from "react";
import Sterne from "./Sterne";
import { WORKSHOP_NAME } from "@/lib/bewertungen";
import { workshopNach } from "@/lib/workshop";

/*
  FREIGABE (/bewertungen/freigabe) – nur für Alina
  ------------------------------------------------
  Anmelden mit dem Passwort aus BEWERTUNGEN_PASSWORT (Vercel). Danach:
  neue Bewertungen freigeben oder löschen, veröffentlichte zurückziehen
  oder löschen. Angehängte Fotos erscheinen als Vorschau; für jedes Foto
  einzeln entscheidet Alina, ob es mit veröffentlicht wird (anfangs nein).
  Das Passwort bleibt nur in diesem Browser-Tab gespeichert.
*/

const API = "/api/bewertungen/admin";
const MERKER = "ls-bewertungen-passwort";

type Eintrag = {
  id: string;
  sterne: number;
  text: string;
  name: string;
  anonym: boolean;
  workshop?: string;
  fotos?: number;
  fotosFrei?: boolean[];
  status: "neu" | "frei";
  erstellt: string;
  anzeigename: string;
};

const feld =
  "w-full border border-line bg-cream px-4 py-3 text-[1rem] text-ink placeholder:text-stone/60 transition-colors focus:border-cognac focus:outline-none";
const knopf =
  "inline-flex items-center justify-center gap-2 bg-ink px-6 py-3 text-[0.7rem] uppercase tracking-eyebrow text-cream transition-colors hover:bg-espresso disabled:opacity-40";
const knopfHell =
  "inline-flex items-center justify-center gap-2 border border-ink/25 px-5 py-3 text-[0.7rem] uppercase tracking-eyebrow text-ink transition-colors hover:border-ink disabled:opacity-40";

function datum(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  } catch {
    return "";
  }
}

export default function Freigabe() {
  const [passwort, setPasswort] = useState("");
  const [angemeldet, setAngemeldet] = useState(false);
  const [liste, setListe] = useState<Eintrag[]>([]);
  const [laeuft, setLaeuft] = useState(false);
  const [meldung, setMeldung] = useState("");
  const [loeschFrage, setLoeschFrage] = useState("");

  async function anfrage(aktion: string, id?: string, pw = passwort, extra: Record<string, unknown> = {}) {
    setLaeuft(true);
    setMeldung("");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ passwort: pw, aktion, id, ...extra }),
      });
      const j: { ok?: boolean; grund?: string; bewertungen?: Eintrag[] } | null = await res.json().catch(() => null);
      if (res.ok && j?.ok) {
        setListe(j.bewertungen ?? []);
        setAngemeldet(true);
        try {
          sessionStorage.setItem(MERKER, pw);
        } catch {
          /* ohne Speicher: dann eben neu anmelden */
        }
        return true;
      }
      if (j?.grund === "passwort") {
        setAngemeldet(false);
        setMeldung("Das Passwort stimmt nicht.");
      } else if (j?.grund === "kein-passwort") {
        setMeldung("Es ist noch kein Passwort eingerichtet (BEWERTUNGEN_PASSWORT in Vercel).");
      } else {
        setMeldung("Das hat gerade nicht geklappt. Bitte versuch es gleich noch einmal.");
      }
    } catch {
      setMeldung("Keine Verbindung. Bitte versuch es gleich noch einmal.");
    } finally {
      setLaeuft(false);
    }
    return false;
  }

  // Im selben Tab angemeldet bleiben
  useEffect(() => {
    let gemerkt = "";
    try {
      gemerkt = sessionStorage.getItem(MERKER) || "";
    } catch {
      /* nichts gemerkt */
    }
    if (gemerkt) {
      setPasswort(gemerkt);
      anfrage("liste", undefined, gemerkt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const abmelden = () => {
    try {
      sessionStorage.removeItem(MERKER);
    } catch {
      /* egal */
    }
    setAngemeldet(false);
    setPasswort("");
    setListe([]);
  };

  if (!angemeldet) {
    return (
      <form
        onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          if (passwort) anfrage("liste");
        }}
        className="mx-auto w-full max-w-sm border border-line bg-paper px-6 pb-8 pt-8 sm:px-8"
      >
        <h1 className="text-center font-display text-[1.8rem] font-normal leading-tight text-ink">Bewertungen freigeben</h1>
        <label htmlFor="freigabe-passwort" className="mt-7 block text-[0.68rem] uppercase tracking-eyebrow text-stone">
          Passwort
        </label>
        <input
          id="freigabe-passwort"
          type="password"
          autoComplete="current-password"
          value={passwort}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPasswort(e.target.value)}
          className={`${feld} mt-2`}
        />
        {meldung ? (
          <p role="alert" className="mt-4 text-[0.85rem] text-cognac-deep">
            {meldung}
          </p>
        ) : null}
        <button type="submit" disabled={laeuft || !passwort} className={`${knopf} mt-6 w-full py-4`}>
          {laeuft ? "Einen Moment …" : "Anmelden"}
        </button>
      </form>
    );
  }

  const neu = liste.filter((b) => b.status === "neu");
  const frei = liste.filter((b) => b.status === "frei");

  const karte = (b: Eintrag) => (
    <li key={b.id} className="border border-line bg-paper p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Sterne wert={b.sterne} className="h-5 w-5" label={`${b.sterne} von 5 Sternen`} />
        <span className="text-[0.78rem] text-stone">{datum(b.erstellt)}</span>
      </div>
      <p className="mt-4 whitespace-pre-line text-[0.98rem] leading-relaxed text-ink/90">{b.text}</p>
      <p className="mt-4 text-[0.85rem] text-stone">
        <span className="font-semibold text-ink">{b.name}</span> · erscheint als „{b.anzeigename}“ ·{" "}
        {workshopNach(b.workshop ?? "portemonnaie")?.name ?? WORKSHOP_NAME}
      </p>
      {b.fotos ? (
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-[0.68rem] uppercase tracking-eyebrow text-stone">
            {b.fotos === 1 ? "1 Foto" : `${b.fotos} Fotos`} – mit veröffentlichen?
          </p>
          <ul className="mt-3 flex flex-wrap gap-4">
            {Array.from({ length: b.fotos }, (_, n) => (
              <li key={n} className="w-[8.5rem]">
                <FotoVorschau id={b.id} n={n} passwort={passwort} />
                <label className="mt-2 flex cursor-pointer items-center gap-2 text-[0.85rem] text-ink">
                  <input
                    type="checkbox"
                    checked={b.fotosFrei?.[n] === true}
                    disabled={laeuft}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      anfrage("foto-frei", b.id, passwort, { n, frei: e.target.checked })
                    }
                    className="h-4 w-4 accent-[#211c17]"
                  />
                  Veröffentlichen
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.78rem] leading-relaxed text-stone">
            Fotos erscheinen nur, wenn die Bewertung freigegeben ist und das Häkchen gesetzt ist.
          </p>
        </div>
      ) : null}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {loeschFrage === b.id ? (
          <>
            <span className="text-[0.85rem] text-ink">Wirklich endgültig löschen?</span>
            <button
              type="button"
              disabled={laeuft}
              onClick={async () => {
                await anfrage("loeschen", b.id);
                setLoeschFrage("");
              }}
              className={knopf}
            >
              Ja, löschen
            </button>
            <button type="button" onClick={() => setLoeschFrage("")} className={knopfHell}>
              Abbrechen
            </button>
          </>
        ) : (
          <>
            {b.status === "neu" ? (
              <button type="button" disabled={laeuft} onClick={() => anfrage("freigeben", b.id)} className={knopf}>
                Freigeben
              </button>
            ) : (
              <button type="button" disabled={laeuft} onClick={() => anfrage("zurueckziehen", b.id)} className={knopfHell}>
                Zurückziehen
              </button>
            )}
            <button type="button" disabled={laeuft} onClick={() => setLoeschFrage(b.id)} className={knopfHell}>
              Löschen
            </button>
          </>
        )}
      </div>
    </li>
  );

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-[2rem] font-normal leading-tight text-ink">Bewertungen freigeben</h1>
        <div className="flex gap-3">
          <button type="button" disabled={laeuft} onClick={() => anfrage("liste")} className={knopfHell}>
            Aktualisieren
          </button>
          <button type="button" onClick={abmelden} className={knopfHell}>
            Abmelden
          </button>
        </div>
      </div>
      <p className="mt-4 max-w-prose text-[0.85rem] leading-relaxed text-stone">
        Veröffentlicht werden alle echten Bewertungen – positive wie negative. Löschen nur bei Spam, Beleidigungen,
        wenn jemand nicht im Workshop war oder seine Einwilligung widerruft. Freigegebene erscheinen nach spätestens
        einer Minute auf der Workshop-Seite.
      </p>
      {meldung ? (
        <p role="alert" className="mt-4 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] text-ink">
          {meldung}
        </p>
      ) : null}

      <h2 className="mt-10 text-[0.7rem] uppercase tracking-eyebrow text-stone">Neu – wartet auf Freigabe ({neu.length})</h2>
      {neu.length ? (
        <ul className="mt-4 space-y-4">{neu.map(karte)}</ul>
      ) : (
        <p className="mt-4 text-[0.9rem] text-stone">Gerade wartet keine Bewertung auf dich.</p>
      )}

      <h2 className="mt-12 text-[0.7rem] uppercase tracking-eyebrow text-stone">Veröffentlicht ({frei.length})</h2>
      {frei.length ? (
        <ul className="mt-4 space-y-4">{frei.map(karte)}</ul>
      ) : (
        <p className="mt-4 text-[0.9rem] text-stone">Noch keine veröffentlicht.</p>
      )}
    </div>
  );
}

/** Lädt ein Foto mit dem Passwort (nicht veröffentlichte Fotos sind sonst nicht abrufbar); Tipp öffnet es groß */
function FotoVorschau({ id, n, passwort }: { id: string; n: number; passwort: string }) {
  const [src, setSrc] = useState("");
  const [fehler, setFehler] = useState(false);
  useEffect(() => {
    let aktiv = true;
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ passwort, aktion: "foto", id, n }),
    })
      .then((r) => r.json())
      .then((j: { ok?: boolean; foto?: string }) => {
        if (!aktiv) return;
        if (j?.ok && j.foto) setSrc(j.foto);
        else setFehler(true);
      })
      .catch(() => aktiv && setFehler(true));
    return () => {
      aktiv = false;
    };
  }, [id, n, passwort]);

  const oeffnen = () => {
    const fenster = window.open("", "_blank");
    if (fenster) {
      fenster.document.title = `Foto ${n + 1}`;
      fenster.document.body.style.cssText = "margin:0;background:#211c17;display:flex;align-items:center;justify-content:center;min-height:100vh";
      const bild = fenster.document.createElement("img");
      bild.src = src;
      bild.style.cssText = "max-width:100%;max-height:100vh";
      fenster.document.body.appendChild(bild);
    }
  };

  return (
    <button
      type="button"
      onClick={oeffnen}
      disabled={!src}
      aria-label={`Foto ${n + 1} groß ansehen`}
      className="block aspect-square w-full overflow-hidden rounded-[6px] bg-sand"
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Foto ${n + 1}`} className="h-full w-full object-cover" />
      ) : (
        <span className="flex h-full items-center justify-center text-[0.75rem] text-stone">
          {fehler ? "Nicht ladbar" : "Lädt …"}
        </span>
      )}
    </button>
  );
}
