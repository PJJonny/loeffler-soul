import type { Metadata } from "next";
import LegalShell from "@/components/LegalShell";
import { CAL_LINK } from "@/lib/workshop";

// Die Abschnitte zur Workshop-Buchung passen sich automatisch an:
// mit cal.com-Link (lib/workshop.ts → CAL_LINK) die Texte zu cal.com und
// Google Kalender, ohne Link die Texte zum eigenen Anfrageformular.

// Für Besucher immer über den Footer erreichbar, aber nicht in Google;
// Links werden weiter verfolgt.
export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Datenschutzhinweise von LOEFFLER SOUL.",
  alternates: { canonical: "/datenschutz" },
  robots: { index: false, follow: true },
};

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-2 text-[0.68rem] uppercase tracking-eyebrow text-stone">
      {children}
    </p>
  );
}

export default function DatenschutzPage() {
  return (
    <LegalShell title="Datenschutz">
      <p className="text-ink/70">
        Der Schutz deiner Daten ist uns wichtig. Diese Seite arbeitet bewusst
        ohne Tracking, ohne Werbe-Cookies und ohne Analyse-Dienste. Nachfolgend
        erklären wir, welche Daten wann verarbeitet werden.
      </p>

      <section>
        <Label>Verantwortlicher</Label>
        <p>
          Alina Loeffler · Tägermoosstrasse 23a, 78462 Konstanz, Deutschland ·{" "}
          <a href="mailto:info@loefflersoul.de" className="link-underline text-ink">
            info@loefflersoul.de
          </a>
        </p>
      </section>

      <section>
        <Label>Allgemeines zur Datenverarbeitung</Label>
        <p>
          Wir verarbeiten personenbezogene Daten nur, soweit das für eine
          funktionsfähige Website und für die Bearbeitung deiner Anfragen
          erforderlich ist. Eine Weitergabe erfolgt ausschließlich an die unten
          genannten Dienstleister und nur im beschriebenen Umfang.
        </p>
      </section>

      <section>
        <Label>Hosting</Label>
        <p>
          Diese Website wird bei der Vercel Inc. (USA) gehostet. Vercel
          verarbeitet dabei in unserem Auftrag technische Daten, die dein
          Browser beim Aufruf übermittelt. Mit Vercel besteht ein Vertrag zur
          Auftragsverarbeitung; die Übermittlung in die USA wird auf geeignete
          Garantien (Standardvertragsklauseln) gestützt. Rechtsgrundlage ist
          unser berechtigtes Interesse an einem sicheren, stabilen Betrieb
          (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
      </section>

      <section>
        <Label>Server-Logfiles</Label>
        <p>
          Beim Aufruf der Seite werden automatisch Zugriffsdaten in
          Server-Logfiles erfasst: IP-Adresse, Datum und Uhrzeit, aufgerufene
          Seite, übertragene Datenmenge sowie Browser- und Systemangaben. Diese
          Daten dienen dem sicheren Betrieb und der Fehleranalyse, werden nicht
          mit anderen Quellen zusammengeführt und nur kurzfristig gespeichert
          (Art. 6 Abs. 1 lit. f DSGVO).
        </p>
      </section>

      <section>
        <Label>Kontaktaufnahme per E-Mail</Label>
        <p>
          Wenn du uns direkt schreibst, verarbeiten wir deine Angaben zur
          Beantwortung deiner Nachricht. Unser Postfach läuft über Gmail
          (Google). Rechtsgrundlage ist Art. 6 Abs. 1 lit. b und f DSGVO.
        </p>
      </section>

      <section>
        <Label>Kontaktformular & Web3Forms</Label>
        <p>
          Das Kontaktformular übermitteln wir über den Dienst Web3Forms, der die
          Anfrage an unsere E-Mail-Adresse weiterleitet. Verarbeitet werden die
          von dir eingegebenen Daten (Name, E-Mail, Interesse, Nachricht). Der
          Versand erfolgt verschlüsselt (HTTPS); Web3Forms speichert
          Übermittlungen nach eigenen Angaben für 30 Tage und löscht sie
          anschließend automatisch. Grundlage ist deine Einwilligung über die
          Datenschutz-Checkbox sowie unser Interesse an der Bearbeitung deiner
          Anfrage (Art. 6 Abs. 1 lit. a und b DSGVO).
        </p>
      </section>

      {CAL_LINK ? (
        <>
          <section>
            <Label>Workshop-Buchung über cal.com</Label>
            <p>
              Für die Terminverwaltung unserer Workshops nutzen wir den Dienst cal.com
              der Cal.com, Inc., 2261 Market Street #4382, San Francisco, CA 94114,
              USA. Die freien Termine im Buchungsformular fragt unser Server bei
              cal.com ab. Dabei werden keine Daten über dich übertragen, und dein
              Browser stellt keine Verbindung zu cal.com her.
            </p>
            <p className="mt-3">
              Erst wenn du eine Anfrage absendest, übermitteln wir deine Angaben an
              cal.com: Name und E-Mail-Adresse, den gewählten Workshop und Termin, ob
              du allein oder zu zweit kommst (ggf. mit dem Namen der zweiten Person),
              ob du ein Snack-Brett dazubuchst, eine freiwillig beschriebene eigene Idee, die gewünschte Zahlungsart,
              freiwillige Angaben zu Unverträglichkeiten oder veganer Ernährung sowie
              deine Nachricht. cal.com trägt die Anfrage in
              unseren Kalender ein und schickt dir und uns E-Mails zur Anfrage und zur
              Bestätigung. Wir nutzen diese Daten, um den Termin zu bestätigen und den
              Workshop vorzubereiten, durchzuführen und abzurechnen.
            </p>
            <p className="mt-3">
              Hängst du bei deiner eigenen Idee freiwillig Dateien an (Fotos, Skizzen
              oder PDF, bis zu drei), speichern wir sie in unserer Datenbank bei
              Upstash (siehe „Workshop-Bewertungen“). Fotos werden schon in deinem
              Browser verkleinert, dabei fallen eingebettete Zusatzdaten wie der
              Aufnahmeort weg. An cal.com geht nur ein Link zu jeder Datei, den nur
              wir kennen. Wir nutzen die Dateien, um zu prüfen, ob sich deine Idee im
              Workshop umsetzen lässt, und um ihn vorzubereiten. 30 Tage nach dem
              Workshoptermin werden sie automatisch gelöscht.
            </p>
            <p className="mt-3">
              Rechtsgrundlage ist die Durchführung des Vertrags bzw. vorvertraglicher
              Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO). cal.com verarbeitet die Daten in
              unserem Auftrag; der
              Vertrag zur Auftragsverarbeitung ist Teil der Nutzungsbedingungen von
              cal.com. Die Verarbeitung findet in den USA statt. Cal.com ist nach
              eigenen Angaben unter dem EU-U.S. Data Privacy Framework zertifiziert;
              ergänzend gelten die Standardvertragsklauseln der EU-Kommission. Mehr
              dazu in der{" "}
              <a
                href="https://cal.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-ink"
              >
                Datenschutzerklärung von cal.com
              </a>
              .
            </p>
          </section>

          <section>
            <Label>Google Kalender</Label>
            <p>
              Workshop-Buchungen werden in unseren Google Kalender eingetragen, und
              cal.com gleicht freie Zeiten mit diesem Kalender ab, damit es keine
              Doppelbuchungen gibt. Dabei werden insbesondere dein Name, deine
              E-Mail-Adresse und der Termin an Google übermittelt (Google Ireland
              Limited, Gordon House, Barrow Street, Dublin 4, Irland). Google kann
              Daten auch in den USA verarbeiten und ist unter dem EU-U.S. Data
              Privacy Framework zertifiziert. Rechtsgrundlage ist Art. 6 Abs. 1
              lit. b DSGVO.
            </p>
          </section>
        </>
      ) : (
        <section>
          <Label>Workshop-Anfrage per Formular</Label>
          <p>
            Workshop-Anfragen über das Formular auf der Workshop-Seite übermitteln
            wir ebenfalls über Web3Forms an unser E-Mail-Postfach. Verarbeitet
            werden der gewünschte Workshop und Termin, ob du allein oder zu zweit
            kommst, ob du ein Snack-Brett dazubuchst, eine freiwillig beschriebene eigene Idee, die Namen der Teilnehmenden, deine E-Mail-Adresse, die gewünschte
            Zahlungsart, freiwillige Angaben zu Unverträglichkeiten oder veganer
            Ernährung und deine Nachricht – zur Bestätigung, Vorbereitung,
            Durchführung und Abrechnung des Workshops (Art. 6 Abs. 1 lit. b DSGVO).
          </p>
        </section>
      )}

      <section>
        <Label>Angaben zu Unverträglichkeiten</Label>
        <p>
          Angaben zu Unverträglichkeiten oder veganer Ernährung sind freiwillig.
          Soweit es sich um Gesundheitsdaten handelt, verarbeiten wir sie nur mit
          deiner ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO), die du
          mit der freiwilligen Angabe erteilst. Wir nutzen sie ausschließlich, um
          dein Snack-Brett am Workshoptag darauf abzustimmen, und löschen sie, sobald sie
          dafür nicht mehr benötigt werden. Du kannst die Einwilligung jederzeit mit
          Wirkung für die Zukunft widerrufen.
        </p>
      </section>

      <section>
        <Label>Workshop-Bewertungen</Label>
        <p>
          Teilnehmende unserer Workshops können über einen Link, den sie von uns
          bekommen, eine Bewertung abgeben. Dabei verarbeiten wir die Sterne, den
          Text, den Namen, den Workshop, die Wahl, ob die Bewertung anonym
          erscheinen soll, freiwillig angehängte Fotos (bis zu drei) und den
          Zeitpunkt. Den Namen nutzen wir, um die Bewertung einer Teilnahme
          zuzuordnen. Nach unserer Prüfung veröffentlichen wir die Bewertung auf
          dieser Website – mit Vornamen oder, wenn gewünscht, als „Anonym“. Den
          vollständigen Namen veröffentlichen wir nicht. Fotos werden vor dem
          Hochladen verkleinert, dabei werden eingebettete Zusatzdaten wie
          Aufnahmeort entfernt. Ob wir ein Foto mit veröffentlichen, entscheiden wir
          für jedes Foto einzeln; nicht veröffentlichte Fotos sehen nur wir.
        </p>
        <p className="mt-3">
          Rechtsgrundlage ist deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Du
          kannst sie jederzeit mit Wirkung für die Zukunft widerrufen, zum Beispiel
          per E-Mail an info@loefflersoul.de; wir löschen deine Bewertung und deine
          Fotos dann.
          Bewertungen, die wir nicht veröffentlichen, löschen wir nach der Prüfung.
        </p>
        <p className="mt-3">
          Gespeichert werden die Bewertungen bei Upstash, Inc. (Kalifornien, USA)
          auf Servern in Frankfurt am Main. Upstash verarbeitet die Daten in unserem
          Auftrag auf Grundlage eines Vertrags zur Auftragsverarbeitung und ist nach
          eigenen Angaben unter dem EU-U.S. Data Privacy Framework zertifiziert.
          Über neue Bewertungen benachrichtigt uns Web3Forms per E-Mail (siehe
          „Kontaktformular & Web3Forms“).
        </p>
      </section>

      <section>
        <Label>Empfänger & Drittlandübermittlung</Label>
        <p>
          Eingesetzte Dienstleister sind Vercel (Hosting), Web3Forms
          (Formularversand) und Google (E-Mail-Postfach über Gmail
          {CAL_LINK ? " sowie Google Kalender" : ""})
          {CAL_LINK ? ", für Workshop-Buchungen außerdem cal.com (Terminbuchung)" : ""}
          {" "}und für Workshop-Bewertungen sowie Dateien zu Workshop-Ideen Upstash (Datenbank).
          Diese verarbeiten Daten ganz oder teilweise in den USA. Soweit eine
          Übermittlung in die USA stattfindet, stützt sie sich auf das EU-U.S.
          Data Privacy Framework, auf Standardvertragsklauseln bzw. – beim
          Formular – auf deine ausdrückliche Einwilligung (Art. 49 Abs. 1 lit. a
          DSGVO). Ein gleichwertiges Datenschutzniveau wie in der EU kann dabei
          nicht in jedem Fall garantiert werden.
        </p>
      </section>

      <section>
        <Label>Speicherdauer</Label>
        <p>
          Wir speichern personenbezogene Daten nur so lange, wie es für den
          jeweiligen Zweck erforderlich ist oder gesetzliche Aufbewahrungsfristen es verlangen. Anfragen werden gelöscht, sobald sie
          abschließend bearbeitet sind und keine Aufbewahrungspflicht besteht.
          Daten zu Workshop-Buchungen speichern wir, bis der Workshop
          stattgefunden hat und abgerechnet ist; Rechnungen bewahren wir so lange
          auf, wie es die gesetzlichen Aufbewahrungsfristen verlangen.
          Veröffentlichte Bewertungen bleiben gespeichert, bis du deine
          Einwilligung widerrufst oder wir sie von der Website nehmen.
        </p>
      </section>

      <section>
        <Label>Verschlüsselung</Label>
        <p>
          Die Website nutzt eine SSL-/TLS-Verschlüsselung. Eine aktive
          Verschlüsselung erkennst du am „https://" in der Adresszeile deines
          Browsers.
        </p>
      </section>

      <section>
        <Label>Cookies & Tracking</Label>
        <p>
          Diese Website setzt keine nicht notwendigen Cookies und verwendet
          weder Analyse- noch Tracking- oder Marketing-Dienste.
          Ein Cookie-Banner ist daher nicht erforderlich.
        </p>
      </section>

      <section>
        <Label>Deine Rechte</Label>
        <p>
          Dir stehen die Rechte auf Auskunft, Berichtigung, Löschung,
          Einschränkung der Verarbeitung, Datenübertragbarkeit sowie Widerspruch
          zu (Art. 15–21 DSGVO). Eine erteilte Einwilligung kannst du jederzeit
          mit Wirkung für die Zukunft widerrufen. Eine formlose Nachricht an uns
          genügt.
        </p>
      </section>

      <section>
        <Label>Beschwerderecht</Label>
        <p>
          Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu
          beschweren, etwa bei der Behörde deines gewöhnlichen Aufenthaltsorts.
        </p>
      </section>
    </LegalShell>
  );
}
