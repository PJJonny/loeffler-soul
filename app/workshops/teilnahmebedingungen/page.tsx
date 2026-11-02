import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";
import {
  ANFRAGE_EMAIL,
  ECKDATEN,
  KONTAKT_WORKSHOP_LINK,
  PREISE,
  SICHERHEIT_TEXT,
  STORNO,
  ZAHLUNG_TEXT,
  euro,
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
  const [allein, zuZweit] = PREISE;
  // STORNO: [0–3] gelten für Teilnehmende, [4] für eine Absage durch Alina
  const stornoTeilnehmende = STORNO.slice(0, 4);
  const absageDurchMich = STORNO[4];

  return (
    <LegalShell
      title="Teilnahmebedingungen für Workshops"
      zurueck={{ href: "/workshops", label: "Workshops" }}
      stand="November 2026"
    >
      <p className="text-ink/70">
        Diese Bedingungen gelten für meine Workshops, derzeit „Dein eigenes Portemonnaie von Hand nähen“.
        Mit deiner Buchung erklärst du dich mit ihnen einverstanden.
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
          Workshop „Dein eigenes Portemonnaie von Hand nähen“ in meinem Atelier in Konstanz am Münsterplatz.
          Dauer {ECKDATEN.dauer}, mit einer Pause nach Wunsch. Teilnehmen können eine oder zwei Personen – der
          Termin gehört nur dir bzw. euch.
        </p>
        <p>
          Im Preis enthalten sind meine Anleitung, Leder, Garn und die Nutzung des Werkzeugs sowie alkoholfreie
          Getränke und vegetarische Snacks. Dein fertiges Portemonnaie nimmst du mit. Das Modell wählst du aus
          den verfügbaren Schnittmustern (nur für Karten oder mit Münzfach), die Lederfarbe vor Ort aus den
          verfügbaren Farben.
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
        <ul className="list-disc space-y-1 pl-5">
          <li>
            {allein.titel}: {euro(allein.proPerson)}
          </li>
          <li>
            {zuZweit.titel}: {euro(zuZweit.proPerson)} pro Person (zusammen {euro(zuZweit.proPerson * zuZweit.personen)})
          </li>
        </ul>
        <p>
          Alle Preise sind Endpreise inklusive Material, Getränken und Snacks. Gemäß §&nbsp;19 UStG wird keine
          Umsatzsteuer berechnet.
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
          Es gibt alkoholfreie Getränke und vegetarische Snacks, zum Beispiel Brot mit Dips, Rohkost, Käse und
          Oliven. Unverträglichkeiten oder vegane Ernährung berücksichtige ich bei den Snacks, wenn du sie bei der
          Buchung angibst. Bei schweren Lebensmittelallergien sprich mich bitte vor dem Workshop an.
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
