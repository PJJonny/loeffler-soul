"use client";

import { useEffect, useState } from "react";
import InstagramIcon from "./InstagramIcon";
import { sendeFormular } from "@/lib/formular";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, SHOP_LINKS } from "@/lib/shop";

/*
  KONTAKTFORMULAR — Versand über Web3Forms (kein Backend nötig)
  ------------------------------------------------------------
  Zugangsschlüssel und Versand stehen in lib/formular.ts (gemeinsam mit
  dem Anfrageformular der Workshops). Alle Anfragen gehen an die Adresse,
  für die der Web3Forms-Schlüssel angelegt ist (loefflersoul@gmail.com).
  Eine Formspree-Alternative findest du in der README.
*/

/** Anliegen für Workshops – wird über /?anliegen=workshop#kontakt vorausgewählt */
const WORKSHOP_ANLIEGEN = "Workshop / Gruppenanfrage";
/** Für Workshops, die noch nicht buchbar sind – /?anliegen=vormerken#kontakt
    (derzeit sind alle Workshops buchbar; alte Links landen beim Workshop-Anliegen) */
const VORMERKEN_ANLIEGEN = WORKSHOP_ANLIEGEN;

const INTERESSEN = [
  "Sonderanfertigung",
  "Frage zu einer Tasche",
  WORKSHOP_ANLIEGEN,
  "Presse / Kooperation",
  "Feedback zu neuen Entwürfen",
  "Sonstiges",
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [anliegen, setAnliegen] = useState("");

  // Kommt man von der Workshop-Seite (…?anliegen=workshop#kontakt), ist
  // das passende Anliegen schon ausgewählt.
  useEffect(() => {
    const wunsch = new URLSearchParams(window.location.search).get("anliegen");
    if (wunsch === "workshop") setAnliegen(WORKSHOP_ANLIEGEN);
    if (wunsch === "vormerken") setAnliegen(VORMERKEN_ANLIEGEN);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const ergebnis = await sendeFormular({
      subject: `Neue Anfrage über loefflersoul.de — ${data.get("interesse")}`,
      from_name: "loefflersoul.de",
      replyto: data.get("email") as string,
      name: data.get("name") as string,
      email: data.get("email") as string,
      interesse: data.get("interesse") as string,
      message: data.get("message") as string,
      botcheck: data.get("botcheck") as string,
    });

    if (ergebnis.ok) {
      setStatus("success");
      form.reset();
      setAnliegen("");
    } else {
      setStatus("error");
      setErrorMsg(ergebnis.meldung);
    }
  }

  const fieldClass =
    "mt-2 w-full border border-line bg-cream px-4 py-3 text-[0.95rem] text-ink placeholder:text-stone/60 transition-colors focus:border-cognac focus:outline-none";
  const labelClass =
    "text-[0.68rem] uppercase tracking-eyebrow text-stone";

  return (
    <section id="kontakt" className="scroll-mt-36 border-t border-line bg-cream">
      <div className="mx-auto grid max-w-container gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-32">
        {/* Einleitung / direkter Kontakt */}
        <div>
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone">
            <span className="h-px w-8 bg-cognac" />
            Kontakt
          </p>
          <h2 className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
            Schreib uns.
          </h2>
          <p className="mt-6 max-w-prose text-base leading-relaxed text-stone">
            Fertige Taschen findest du direkt{" "}
            <a
              href={SHOP_LINKS.kontakt}
              className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-300 hover:decoration-ink"
            >
              im Shop
            </a>
            . Für Sonderanfertigungen, Fragen zu einer Tasche oder zu{" "}
            <a
              href="/workshops"
              className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-300 hover:decoration-ink"
            >
              Workshops
            </a>
            , Presse oder einfach ein paar Worte zur Marke — wir freuen uns über
            jede Nachricht und antworten persönlich.
          </p>
          <div className="mt-10 border-t border-line pt-6">
            <p className={labelClass}>Direkt per E-Mail</p>
            <a
              href="mailto:info@loefflersoul.de"
              className="link-underline mt-2 inline-block font-display text-xl text-ink"
            >
              info@loefflersoul.de
            </a>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <p className={labelClass}>Instagram</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="link-group mt-2 inline-flex items-center gap-3 font-display text-xl text-ink"
            >
              <InstagramIcon className="h-6 w-6 shrink-0" />
              <span className="link-underline">{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>

        {/* Formular */}
        <div className="border border-line bg-paper p-6 sm:p-10">
          {status === "success" ? (
            <div className="flex min-h-[20rem] flex-col items-start justify-center">
              <span className="font-display text-3xl font-normal text-ink">
                Danke für deine Nachricht.
              </span>
              <p className="mt-4 max-w-md text-base leading-relaxed text-stone">
                Sie ist bei uns angekommen. Wir melden uns persönlich bei dir.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="link-underline mt-8 text-[0.78rem] uppercase tracking-wide text-ink"
              >
                Weitere Nachricht senden
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Pflichtfelder prüft der Browser (required) */}
              {/* Honeypot gegen Spam – für Menschen unsichtbar */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                className="absolute left-[-9999px]"
                aria-hidden="true"
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name <span aria-hidden="true" className="text-cognac">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className={fieldClass}
                    placeholder="Vor- und Nachname"
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    E-Mail <span aria-hidden="true" className="text-cognac">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    className={fieldClass}
                    placeholder="name@beispiel.de"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label htmlFor="interesse" className={labelClass}>
                  Dein Anliegen <span aria-hidden="true" className="text-cognac">*</span>
                </label>
                <select
                  id="interesse"
                  name="interesse"
                  required
                  value={anliegen}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setAnliegen(e.target.value)}
                  className={`${fieldClass} appearance-none`}
                >
                  <option value="" disabled>
                    Bitte wählen
                  </option>
                  {INTERESSEN.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-6">
                <label htmlFor="message" className={labelClass}>
                  Nachricht <span aria-hidden="true" className="text-cognac">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className={`${fieldClass} resize-none`}
                  placeholder={
                    anliegen === WORKSHOP_ANLIEGEN
                      ? "z. B. wie viele ihr seid, Wunschtermine und deine Fragen zum Workshop"
                      : anliegen === VORMERKEN_ANLIEGEN
                        ? "z. B. welches Accessoire dich interessiert und ob du allein oder zu zweit kommen möchtest"
                        : "Worum geht es?"
                  }
                />
              </div>

              <div className="mt-6 flex items-start gap-3">
                <input
                  id="datenschutz"
                  name="datenschutz"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-cognac"
                />
                <label
                  htmlFor="datenschutz"
                  className="text-[0.82rem] leading-relaxed text-stone"
                >
                  Ich habe die{" "}
                  <a
                    href="/datenschutz"
                    className="link-underline text-ink"
                    target="_blank"
                    rel="noopener"
                  >
                    Datenschutzhinweise
                  </a>{" "}
                  gelesen und bin einverstanden, dass meine Angaben zur
                  Bearbeitung meiner Anfrage verarbeitet werden.
                </label>
              </div>

              <p className="mt-5 text-[0.72rem] text-stone/80">
                <span aria-hidden="true" className="text-cognac">*</span> Pflichtfeld
              </p>

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-6 border border-cognac/40 bg-cognac/5 px-4 py-3 text-sm text-cognac-deep"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="mt-8 inline-flex w-full items-center justify-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === "loading" ? "Wird gesendet …" : "Nachricht senden"}
              </button>

              <p className="mt-4 text-[0.75rem] leading-relaxed text-stone/80">
                Anfragen sind unverbindlich. Wir melden uns persönlich bei dir.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
