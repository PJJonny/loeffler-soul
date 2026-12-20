"use client";

import { useEffect, useRef, useState } from "react";
import Sterne, { STERN_PFAD } from "./Sterne";
import InstagramIcon from "../InstagramIcon";
import { INSTAGRAM_URL } from "@/lib/shop";
import { SITE_URL } from "@/lib/site";
import { ANFRAGE_EMAIL, BUCHBARE_WORKSHOPS, workshopNach } from "@/lib/workshop";
import { verkleinereFoto } from "@/lib/foto-verkleinern";
import { sendeFormular } from "@/lib/formular";
import {
  ANONYM,
  BEWERTUNGEN_API,
  FOTOS_MAX,
  STERNE_TEXTE,
  TEXT_MAX,
  TEXT_MIN,
  vorname,
} from "@/lib/bewertungen";

/*
  BEWERTUNGSFORMULAR (/bewerten)
  ------------------------------
  In drei kurzen Schritten wie das Formular im Shop (judge.me):
  1 Sterne (ein Tipp genügt, es geht automatisch weiter)
  2 Text und bis zu 3 Fotos (optional, werden im Browser verkleinert)
  3 Name (Pflicht), Wahl „anonym veröffentlichen“, Einwilligung
  Workshop: Gibt es mehrere buchbare Workshops, wählt man ihn in Schritt 1
  (oder er steht schon fest über den Link, z. B. /bewerten?workshop=portemonnaie).
  Danach: Dankeschön. Veröffentlicht wird erst nach Alinas Freigabe.
  Fürs Handy gebaut – die meisten kommen über den QR-Code.
*/

type Schritt = 1 | 2 | 3 | 4;

const feld =
  "w-full border border-line bg-cream px-4 py-3 text-[1rem] text-ink placeholder:text-stone/60 transition-colors focus:border-cognac focus:outline-none";
const link = "text-ink underline decoration-ink/30 underline-offset-2 transition-colors hover:decoration-ink";
const knopf =
  "inline-flex items-center justify-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso disabled:cursor-not-allowed disabled:opacity-40";
const zurueck = "text-[0.74rem] uppercase tracking-wide text-ink/60 transition-colors hover:text-ink";

export default function BewertungsFormular() {
  const [schritt, setSchritt] = useState<Schritt>(1);
  const [sterne, setSterne] = useState(0);
  const [hover, setHover] = useState(0);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [anonym, setAnonym] = useState(false);
  const [workshop, setWorkshop] = useState(BUCHBARE_WORKSHOPS.length === 1 ? BUCHBARE_WORKSHOPS[0].slug : "");
  const [fotos, setFotos] = useState<string[]>([]);
  const [fotoLaeuft, setFotoLaeuft] = useState(false);
  const [fotoFehler, setFotoFehler] = useState("");
  const fotoInput = useRef<HTMLInputElement | null>(null);
  const [zustimmung, setZustimmung] = useState(false);
  const [fehler, setFehler] = useState("");
  const [senden, setSenden] = useState<"idle" | "laeuft" | "fehler">("idle");
  const kopf = useRef<HTMLHeadingElement | null>(null);
  const weiterTimer = useRef<number | undefined>(undefined);
  const ersterSchritt = useRef(true);

  // Bei jedem neuen Schritt: nach oben und Überschrift für Screenreader
  // fokussieren (nicht beim Öffnen der Seite)
  useEffect(() => {
    setFehler("");
    if (ersterSchritt.current) {
      ersterSchritt.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
    kopf.current?.focus({ preventScroll: true });
  }, [schritt]);

  useEffect(() => () => window.clearTimeout(weiterTimer.current), []);

  // Workshop aus dem Link übernehmen (z. B. QR-Code für einen bestimmten Workshop)
  useEffect(() => {
    const w = workshopNach(new URLSearchParams(window.location.search).get("workshop"));
    if (w && BUCHBARE_WORKSHOPS.includes(w)) setWorkshop(w.slug);
  }, []);

  const workshopName = workshopNach(workshop)?.name ?? "Workshop";
  const mehrereWorkshops = BUCHBARE_WORKSHOPS.length > 1;

  async function fotosHinzufuegen(e: React.ChangeEvent<HTMLInputElement>) {
    const dateien = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!dateien.length) return;
    setFotoFehler("");
    const frei = FOTOS_MAX - fotos.length;
    if (dateien.length > frei) setFotoFehler(`Du kannst höchstens ${FOTOS_MAX} Fotos anhängen.`);
    setFotoLaeuft(true);
    const neu: string[] = [];
    for (const datei of dateien.slice(0, Math.max(0, frei))) {
      try {
        neu.push(await verkleinereFoto(datei));
      } catch {
        setFotoFehler("Ein Foto konnte ich leider nicht lesen. Probier bitte ein anderes (JPG oder PNG).");
      }
    }
    setFotos((alt) => [...alt, ...neu].slice(0, FOTOS_MAX));
    setFotoLaeuft(false);
  }

  const anzeigename = anonym ? ANONYM : vorname(name) || "Dein Vorname";
  const angezeigt = hover || sterne;

  const waehleSterne = (n: number) => {
    setSterne(n);
    window.clearTimeout(weiterTimer.current);
    // Mit Workshop-Auswahl geht es erst weiter, wenn auch der Workshop gewählt ist
    if (workshop) weiterTimer.current = window.setTimeout(() => setSchritt(2), 450);
  };

  const waehleWorkshop = (slug: string) => {
    setWorkshop(slug);
    if (sterne) {
      window.clearTimeout(weiterTimer.current);
      weiterTimer.current = window.setTimeout(() => setSchritt(2), 450);
    }
  };

  const weiterZuName = () => {
    if (text.trim().length < TEXT_MIN) {
      setFehler(`Schreib mir bitte ein paar Worte (mindestens ${TEXT_MIN} Zeichen).`);
      return;
    }
    setSchritt(3);
  };

  async function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim()) return setFehler("Bitte gib deinen Namen an.");
    if (!zustimmung) return setFehler("Bitte bestätige, dass deine Bewertung veröffentlicht werden darf.");
    setFehler("");
    setSenden("laeuft");
    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    try {
      const res = await fetch(BEWERTUNGEN_API, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          sterne,
          text: text.trim(),
          name: name.trim(),
          anonym,
          workshop,
          fotos,
          zustimmung,
          botcheck: !!botcheck,
        }),
      });
      const j: { ok?: boolean } | null = await res.json().catch(() => null);
      if (res.ok && j?.ok) {
        // Benachrichtigung an Alina (per E-Mail über Web3Forms) – kein Spam-Fall, kein Warten darauf
        if (!botcheck) {
          void sendeFormular({
            subject: `Neue Bewertung (${workshopName}): ${sterne} von 5 Sternen`,
            from_name: "LOEFFLER SOUL – Bewertungen",
            Workshop: workshopName,
            Sterne: `${"★".repeat(sterne)}${"☆".repeat(5 - sterne)} (${sterne} von 5)`,
            Name: name.trim(),
            Veroeffentlichen: anonym ? "anonym" : `mit Vornamen (${vorname(name)})`,
            Bewertung: text.trim(),
            Fotos: fotos.length ? `${fotos.length} – ansehen und freigeben auf der Freigabe-Seite` : "keine",
            Freigeben: `${SITE_URL}/bewertungen/freigabe`,
          });
        }
        setSenden("idle");
        setSchritt(4);
        return;
      }
      setSenden("fehler");
    } catch {
      setSenden("fehler");
    }
  }

  const mailto = `mailto:${ANFRAGE_EMAIL}?subject=${encodeURIComponent("Meine Workshop-Bewertung")}&body=${encodeURIComponent(
    `Workshop: ${workshopName}\nSterne: ${sterne} von 5\n\n${text.trim()}\n\nName: ${name.trim()}\nVeröffentlichen: ${anonym ? "anonym" : "mit Vornamen"}`
  )}`;

  return (
    <div className="mx-auto w-full max-w-[34rem]">
      {schritt < 4 ? <Fortschritt schritt={schritt} /> : null}

      <div className="border border-line bg-paper px-6 pb-9 pt-8 sm:px-10 sm:pb-11 sm:pt-10">
        {/* ---------- 1 · Sterne ---------- */}
        {schritt === 1 ? (
          <div className="text-center">
            {!mehrereWorkshops ? (
              <p className="text-[0.68rem] uppercase tracking-eyebrow text-stone">{workshopName}</p>
            ) : null}
            <h1 ref={kopf} tabIndex={-1} className="mt-4 font-display text-[2rem] font-normal leading-tight text-ink outline-none focus:outline-none focus-visible:outline-none sm:text-[2.4rem]">
              Wie war dein Workshop?
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-[0.95rem] leading-relaxed text-stone">
              Danke, dass du bei mir warst! Ich freue mich über deine ehrliche Meinung.
            </p>
            <div
              role="radiogroup"
              aria-label="Sterne vergeben"
              className="mt-9 flex justify-center gap-1 sm:gap-2"
              onMouseLeave={() => setHover(0)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  role="radio"
                  aria-checked={sterne === n}
                  aria-label={`${n} von 5 Sternen – ${STERNE_TEXTE[n - 1]}`}
                  onMouseEnter={() => setHover(n)}
                  onFocus={() => setHover(n)}
                  onBlur={() => setHover(0)}
                  onClick={() => waehleSterne(n)}
                  className="rounded-full p-1 transition-transform duration-200 ease-soft hover:scale-110 active:scale-95"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-11 w-11 transition-colors duration-150 sm:h-12 sm:w-12 ${angezeigt >= n ? "text-ink" : "text-ink/15"}`}>
                    <path d={STERN_PFAD} fill="currentColor" />
                  </svg>
                </button>
              ))}
            </div>
            <p className="mt-3 h-6 text-[0.95rem] text-ink" aria-live="polite">
              {angezeigt ? STERNE_TEXTE[angezeigt - 1] : ""}
            </p>
            {mehrereWorkshops ? (
              <div className="mt-8">
                <p className="text-[0.68rem] uppercase tracking-eyebrow text-stone" id="workshop-wahl">
                  Welcher Workshop war es?
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2" role="radiogroup" aria-labelledby="workshop-wahl">
                  {BUCHBARE_WORKSHOPS.map((w) => (
                    <button
                      key={w.slug}
                      type="button"
                      role="radio"
                      aria-checked={workshop === w.slug}
                      onClick={() => waehleWorkshop(w.slug)}
                      className={`border px-4 py-2.5 text-[0.9rem] transition-colors ${
                        workshop === w.slug ? "border-ink bg-ink text-cream" : "border-line bg-cream text-ink hover:border-ink"
                      }`}
                    >
                      {w.name}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
            <p className="mt-6 text-[0.8rem] text-stone">
              {mehrereWorkshops ? "Tipp auf die Sterne und wähl deinen Workshop." : "Tipp einfach auf die Sterne."}
            </p>
          </div>
        ) : null}

        {/* ---------- 2 · Text ---------- */}
        {schritt === 2 ? (
          <div>
            <div className="text-center">
              <Sterne wert={sterne} className="h-6 w-6" label={`${sterne} von 5 Sternen`} />
              <h1 ref={kopf} tabIndex={-1} className="mt-5 font-display text-[1.9rem] font-normal leading-tight text-ink outline-none focus:outline-none focus-visible:outline-none sm:text-[2.2rem]">
                Erzähl mir davon
              </h1>
              <p className="mx-auto mt-3 max-w-sm text-[0.95rem] leading-relaxed text-stone">
                Was hat dir gefallen? Wie war die Atmosphäre, was nimmst du mit?
              </p>
            </div>
            <label htmlFor="bewertung-text" className="sr-only">
              Deine Bewertung
            </label>
            <textarea
              id="bewertung-text"
              rows={7}
              maxLength={TEXT_MAX}
              value={text}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                setText(e.target.value);
                if (fehler) setFehler("");
              }}
              placeholder="Schreib hier deine Bewertung …"
              aria-invalid={!!fehler}
              aria-describedby="bewertung-text-hinweis"
              className={`${feld} mt-7 resize-y leading-relaxed`}
            />
            <div id="bewertung-text-hinweis" className="mt-2 flex items-start justify-between gap-4 text-[0.78rem]">
              <span className="text-cognac-deep" role={fehler ? "alert" : undefined}>
                {fehler}
              </span>
              <span className="shrink-0 tabular-nums text-stone">
                {text.length}/{TEXT_MAX}
              </span>
            </div>
            {/* Fotos (optional) */}
            <div className="mt-7">
              <p className="text-[0.68rem] uppercase tracking-eyebrow text-stone">Fotos (optional)</p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-stone">
                Zeig gern dein fertiges Stück oder einen Moment aus dem Workshop – bis zu {FOTOS_MAX} Fotos.
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {fotos.map((src, i) => (
                  <div key={i} className="relative h-24 w-24 overflow-hidden rounded-[6px] bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`Dein Foto ${i + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setFotos((alt) => alt.filter((_, j) => j !== i));
                        setFotoFehler("");
                      }}
                      aria-label={`Foto ${i + 1} entfernen`}
                      className="absolute right-1 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-ink/80 text-[0.9rem] leading-none text-cream transition-colors hover:bg-ink"
                    >
                      ×
                    </button>
                  </div>
                ))}
                {fotos.length < FOTOS_MAX ? (
                  <button
                    type="button"
                    onClick={() => fotoInput.current?.click()}
                    disabled={fotoLaeuft}
                    className="flex h-24 w-24 flex-col items-center justify-center gap-1 rounded-[6px] border border-dashed border-ink/30 bg-cream text-ink transition-colors hover:border-ink disabled:opacity-50"
                  >
                    {fotoLaeuft ? (
                      <span className="text-[0.75rem] text-stone">Lädt …</span>
                    ) : (
                      <>
                        <span aria-hidden="true" className="text-[1.6rem] leading-none">+</span>
                        <span className="text-[0.72rem]">Foto</span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>
              <input
                ref={fotoInput}
                type="file"
                accept="image/*"
                multiple
                onChange={fotosHinzufuegen}
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              />
              {fotoFehler ? (
                <p role="alert" className="mt-2 text-[0.8rem] text-cognac-deep">
                  {fotoFehler}
                </p>
              ) : null}
              {fotos.length ? (
                <p className="mt-2 text-[0.78rem] leading-relaxed text-stone">
                  Ob ein Foto mit veröffentlicht wird, entscheide ich bei der Freigabe.
                </p>
              ) : null}
            </div>

            <div className="mt-8 flex items-center justify-between gap-4">
              <button type="button" onClick={() => setSchritt(1)} className={zurueck}>
                ← Zurück
              </button>
              <button type="button" onClick={weiterZuName} className={knopf}>
                Weiter <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        ) : null}

        {/* ---------- 3 · Name & Einwilligung ---------- */}
        {schritt === 3 ? (
          <form onSubmit={absenden} noValidate>
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
            <div className="text-center">
              <h1 ref={kopf} tabIndex={-1} className="font-display text-[1.9rem] font-normal leading-tight text-ink outline-none focus:outline-none focus-visible:outline-none sm:text-[2.2rem]">
                Fast geschafft
              </h1>
              <p className="mx-auto mt-3 max-w-sm text-[0.95rem] leading-relaxed text-stone">
                Noch dein Name – dann ist deine Bewertung unterwegs zu mir.
              </p>
            </div>

            <label htmlFor="bewertung-name" className="mt-8 block text-[0.68rem] uppercase tracking-eyebrow text-stone">
              Dein Name
            </label>
            <input
              id="bewertung-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              value={name}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setName(e.target.value);
                if (fehler) setFehler("");
              }}
              placeholder="Vor- und Nachname"
              className={`${feld} mt-2`}
            />
            <p className="mt-2 text-[0.78rem] leading-relaxed text-stone">
              Damit ich deine Bewertung deinem Workshop zuordnen kann. Öffentlich erscheint höchstens dein Vorname.
            </p>

            <label className="mt-6 flex cursor-pointer items-center gap-3 text-[0.95rem] text-ink">
              <input
                type="checkbox"
                checked={anonym}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAnonym(e.target.checked)}
                className="h-5 w-5 shrink-0 accent-[#211c17]"
              />
              Anonym veröffentlichen (ohne Namen)
            </label>

            {/* So erscheint die Bewertung auf der Website */}
            <p className="mt-7 text-[0.68rem] uppercase tracking-eyebrow text-stone">So erscheint deine Bewertung</p>
            <div className="mt-3 flex flex-col items-center rounded-[10px] bg-sand/75 px-6 pb-6 pt-6 text-center">
              <p className="line-clamp-3 text-[0.9rem] leading-relaxed text-ink/80">{text.trim()}</p>
              <div className="pt-4">
                <Sterne wert={sterne} className="h-5 w-5" label={`${sterne} von 5 Sternen`} />
              </div>
              {fotos.length ? (
                <div className="mt-4 flex justify-center gap-2">
                  {fotos.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={src} alt="" className="h-12 w-12 rounded-[4px] object-cover" />
                  ))}
                </div>
              ) : null}
              <p className="mt-3 font-semibold text-ink">{anzeigename}</p>
              <p className="text-[0.85rem] text-stone">{workshopName}</p>
            </div>

            <label className="mt-7 flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-stone">
              <input
                type="checkbox"
                checked={zustimmung}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setZustimmung(e.target.checked);
                  if (fehler) setFehler("");
                }}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#211c17]"
              />
              <span>
                Ich bin einverstanden, dass meine Bewertung ({anonym ? "Sterne und Text" : "Sterne, Text und mein Vorname"}
                {fotos.length ? (fotos.length === 1 ? ", dazu mein Foto, falls Alina es auswählt" : ", dazu meine Fotos, soweit Alina sie auswählt") : ""}
                {anonym ? ", ohne Namen" : ""}) auf loefflersoul.de veröffentlicht wird. Meinen vollständigen Namen sieht nur Alina.
                {fotos.length
                  ? fotos.length === 1
                    ? " Das Foto habe ich selbst gemacht, und wer darauf zu erkennen ist, ist mit der Veröffentlichung einverstanden."
                    : " Die Fotos habe ich selbst gemacht, und wer darauf zu erkennen ist, ist mit der Veröffentlichung einverstanden."
                  : ""} Widerrufen kann ich
                das jederzeit per E-Mail an {ANFRAGE_EMAIL}. Mehr in den{" "}
                <a href="/datenschutz" target="_blank" rel="noopener" className={link}>
                  Datenschutzhinweisen
                </a>
                .
              </span>
            </label>

            {fehler ? (
              <p role="alert" className="mt-5 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] text-ink">
                {fehler}
              </p>
            ) : null}
            {senden === "fehler" ? (
              <div role="alert" className="mt-5 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] leading-relaxed text-ink">
                Das hat gerade leider nicht geklappt. Versuch es bitte gleich noch einmal – oder{" "}
                <a href={mailto} className={link}>
                  schick mir deine Bewertung per E-Mail
                </a>
                .
              </div>
            ) : null}

            <div className="mt-8 flex flex-col-reverse items-stretch gap-5 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setSchritt(2)} className={`${zurueck} self-center`}>
                ← Zurück
              </button>
              <button type="submit" disabled={senden === "laeuft"} className={knopf}>
                {senden === "laeuft" ? "Wird gesendet …" : "Bewertung abschicken"}
              </button>
            </div>
          </form>
        ) : null}

        {/* ---------- Danke ---------- */}
        {schritt === 4 ? (
          <div className="text-center" role="status">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sand text-ink" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h1 ref={kopf} tabIndex={-1} className="mt-6 font-display text-[2rem] font-normal leading-tight text-ink outline-none focus:outline-none focus-visible:outline-none">
              Danke{vorname(name) ? `, ${vorname(name)}` : ""}!
            </h1>
            <p className="mx-auto mt-4 max-w-sm text-[0.95rem] leading-relaxed text-stone">
              Deine Bewertung ist bei mir angekommen. Sobald ich sie freigegeben habe, erscheint sie auf der
              Workshop-Seite.
            </p>
            <div className="mt-9 flex flex-col items-center gap-5">
              <a href="/workshops" className={knopf}>
                Zur Workshop-Seite <span aria-hidden="true">→</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[0.85rem] text-ink/75 transition-colors hover:text-ink"
              >
                <InstagramIcon className="h-[1.1rem] w-[1.1rem]" />
                Folge LOEFFLER SOUL auf Instagram
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function Fortschritt({ schritt }: { schritt: number }) {
  return (
    <div className="mb-4 flex items-center gap-4" aria-label={`Schritt ${schritt} von 3`}>
      <div className="grid flex-1 grid-cols-3 gap-1.5" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`h-[3px] transition-colors duration-500 ${n <= schritt ? "bg-ink" : "bg-ink/15"}`} />
        ))}
      </div>
      <span className="shrink-0 text-[0.7rem] uppercase tracking-eyebrow text-stone">
        Schritt {schritt} von 3
      </span>
    </div>
  );
}
