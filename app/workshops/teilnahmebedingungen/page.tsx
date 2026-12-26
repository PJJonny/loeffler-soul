import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";
import {
  ANFRAGE_EMAIL,
  BUCHBARE_WORKSHOPS,
  KONTAKT_WORKSHOP_LINK,
  MINDESTALTER,
  RUHETAG_TEXT,
  SICHERHEIT_TEXT,
  SNACK,
  STORNO,
  ZAHLUNG_TEXT,
  euro,
  startzeitenText,
} from "@/lib/workshop";

/*
  TEILNAHMEBEDINGUNGEN FÜR WORKSHOPS
  ----------------------------------
  Wird bei der Buchung bestätigt (Häkchen im Buchungsformular auf der
  Workshop-Seite). Preise, Zahlung, Storno und Sicherheit kommen aus
  lib/workshop.ts – ändern sich dort Werte, stimmt diese Seite automatisch.
  Nicht in Google (wie Impressum und Datenschutz). Ersetzt keine
  Rechtsberatung: vor dem Start bitte prüfen lassen.
*/

export const metadata: Metadata = {
  title: "Teilnahmebedingungen für Workshops",
  description: "Teilnahmebedingungen für die Leder-Workshops von LOEFFLER SOUL in Konstanz.",
  alternates: { canonical: "/workshops/teilnahmebedingungen" },
  robots: { index: false, follow: true },
};

function Abschnitt({ titel, children }: { titel: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-[0.68rem] uppercase tracking-eyebrow text-stone">{titel}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

const linkKlasse = "link-underline text-ink";

export default function TeilnahmebedingungenPage() {
  // STORNO: [0–3] gelten für Teilnehmende, [4] für eine Absage durch Alina
  const stornoTeilnehmende = STORNO.slice(0, 4);
  const absageDurchMich = STORNO[4];

  return (
    <LegalShell
      title="Teilnahmebedingungen für Workshops"
      zurueck={{ href: "/workshops", label: "Workshops" }}
      stand="Dezember 2026"
    >
      <p className="text-ink/70">
        Diese Bedingungen gelten für meine Workshops, derzeit{" "}
        {BUCHBARE_WORKSHOPS.map((w) => `„${w.name}“`).join(", ")}. Mit deiner Buchung erklärst du dich mit
        ihnen einverstanden.
      </p>

      <Abschnitt titel="1. Anbieterin">
        <p>
          Alina Loeffler · LOEFFLER SOUL · Tägermoosstrasse 23a, 78462 Konstanz ·{" "}
          <a href={`mailto:${ANFRAGE_EMAIL}`} className={linkKlasse}>
            {ANFRAGE_EMAIL}
          </a>
        </p>
      </Abschnitt>

      <Abschnitt titel="2. Leistung">
        <p>
          Workshops in meinem Atelier in Konstanz am Münsterplatz, {RUHETAG_TEXT.replace("Dienstag bis Sonntag", "dienstags bis sonntags")},
          mit einer Pause nach Wunsch. Teilnehmen können eine oder zwei Personen – der Termin gehört nur dir
          bzw. euch.
        </p>
        <p>
          Teilnehmen kann, wer mindestens {MINDESTALTER} Jahre alt ist, weil im Workshop mit sehr scharfem Werkzeug
          gearbeitet wird.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {BUCHBARE_WORKSHOPS.map((w) => (
            <li key={w.slug}>
              {w.name}: Dauer {w.dauer}, Start {startzeitenText(w)}, jeweils zur vollen Stunde
            </li>
          ))}
        </ul>
        <p>
          Im Preis enthalten sind meine Anleitung, das Material und die Nutzung des Werkzeugs, beim
          Portemonnaie-Workshop außerdem alkoholfreie Getränke. Was du fertigst, nimmst du mit. Beim Portemonnaie
          wählst du das Modell aus den verfügbaren Schnittmustern (nur für Karten oder mit Münzfach), die
          Lederfarbe vor Ort aus den verfügbaren Farben. Beim Accessoire-Workshop wählst du aus meinen
          Schnittmustern, was du machen möchtest, und das Leder vor Ort aus den verfügbaren Ledern. Eigene Ideen
          setze ich um, soweit sie sich im Workshop machen lassen.
        </p>
        <p>
          Gruppenworkshops für mehr als zwei Personen biete ich{" "}
          <a href={KONTAKT_WORKSHOP_LINK} className={linkKlasse}>
            auf Anfrage
          </a>{" "}
          an; dafür gelten gesonderte Absprachen.
        </p>
      </Abschnitt>

      <Abschnitt titel="3. Buchung und Vertragsschluss">
        <p>
          Deine Buchung über das Formular auf der Workshop-Seite ist zunächst eine Anfrage. Der Vertrag kommt
          erst zustande, wenn ich dir den Termin per E-Mail bestätige – meist innerhalb von 2 Tagen. Mit der
          Bestätigung bekommst du auch die genaue Adresse des Ateliers.
        </p>
      </Abschnitt>

      <Abschnitt titel="4. Preise und Zahlung">
        {BUCHBARE_WORKSHOPS.map((w) => (
          <div key={w.slug}>
            <p>{w.name}:</p>
            <ul className="list-disc space-y-1 pl-5">
              {w.preise.map((p) => (
                <li key={p.personen}>
                  {p.titel}: {euro(p.proPerson)}
                  {p.personen > 1 ? ` pro Person (zusammen ${euro(p.proPerson * p.personen)})` : ""}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          {SNACK.titel} (nur beim Portemonnaie-Workshop, optional bei der Buchung wählbar):{" "}
          {euro(SNACK.proPerson)} pro Person, zu zweit {euro(SNACK.proPerson * 2)}.
        </p>
        <p>
          Alle Preise sind Endpreise inklusive Material, beim Portemonnaie-Workshop auch inklusive Getränken.
          Gemäß §&nbsp;19 UStG wird keine Umsatzsteuer berechnet.
        </p>
        <p>{ZAHLUNG_TEXT}</p>
      </Abschnitt>

      <Abschnitt titel="5. Stornierung und Umbuchung durch dich">
        <ul className="list-disc space-y-1 pl-5">
          {stornoTeilnehmende.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          Bitte sag mir dafür per E-Mail an{" "}
          <a href={`mailto:${ANFRAGE_EMAIL}`} className={linkKlasse}>
            {ANFRAGE_EMAIL}
          </a>{" "}
          Bescheid. Maßgeblich ist, wann deine Nachricht bei mir eingeht.
        </p>
      </Abschnitt>

      <Abschnitt titel="6. Absage durch mich">
        <p>{absageDurchMich}</p>
      </Abschnitt>

      <Abschnitt titel="7. Sicherheit">
        <p>{SICHERHEIT_TEXT}</p>
      </Abschnitt>

      <Abschnitt titel="8. Verpflegung">
        <p>
          Beim Portemonnaie-Workshop sind alkoholfreie Getränke inklusive. Ein {SNACK.titel} (
          {SNACK.text.replace(/^Vegetarisch/, "vegetarisch")}) kannst du dort bei der Buchung gegen Aufpreis
          dazunehmen. Beim Accessoire-Workshop ist kein {SNACK.titel} buchbar. Unverträglichkeiten oder vegane Ernährung
          berücksichtige ich dabei, wenn du sie bei der Buchung angibst. Bei schweren Lebensmittelallergien
          sprich mich bitte vor dem Workshop an.
        </p>
      </Abschnitt>

      <Abschnitt titel="9. Haftung">
        <p>Ich hafte nach den gesetzlichen Vorschriften.</p>
      </Abschnitt>

      {/* Hinweis zum Widerrufsrecht (§ 312g Abs. 2 Nr. 9 BGB: Freizeit-
          Dienstleistung mit festem Termin) erst nach rechtlicher Prüfung
          hier als eigenen Abschnitt ergänzen. */}

      <Abschnitt titel="10. Datenschutz">
        <p>
          Wie ich deine Angaben verarbeite – auch bei der Buchung über cal.com –, steht in den{" "}
          <a href="/datenschutz" className={linkKlasse}>
            Datenschutzhinweisen
          </a>
          .
        </p>
      </Abschnitt>

      <p className="text-ink/70">
        Fragen zu diesen Bedingungen? Schreib mir an{" "}
        <a href={`mailto:${ANFRAGE_EMAIL}`} className={linkKlasse}>
          {ANFRAGE_EMAIL}
        </a>
        .
      </p>
    </LegalShell>
  );
}
