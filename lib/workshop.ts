/*
  WORKSHOP – alle Angaben an einer Stelle
  ---------------------------------------
  Preise, Startzeiten, Ablauf und Buchung für die Seite /workshops.
  Ändert sich etwas, nur hier anpassen. Die Texte sprechen in der Ich-Form:
  Alina gibt den Workshop allein.
*/

/** Preise pro Person (Endpreise, § 19 UStG). Im Atelier sind höchstens 2 Personen möglich. */
export const PREISE: { personen: number; titel: string; proPerson: number }[] = [
  { personen: 1, titel: "Allein", proPerson: 199 },
  { personen: 2, titel: "Zu zweit", proPerson: 129 },
];

export const MAX_PERSONEN = 2;

/** Günstigster Preis pro Person (für „ab … €“) */
export const AB_PREIS_WORKSHOP = Math.min(...PREISE.map((p) => p.proPerson));

export function preisFuer(personen: number) {
  const stufe = PREISE.find((p) => p.personen === personen) ?? PREISE[0];
  return { proPerson: stufe.proPerson, gesamt: stufe.proPerson * stufe.personen };
}

export function euro(betrag: number) {
  return `${betrag.toLocaleString("de-DE")} €`;
}

/**
 * Gruppen (mehr als 2 Personen) nur auf Anfrage – das Atelier ist zu klein,
 * dafür wird in einen größeren Raum ausgewichen. Der Link führt zum
 * Kontaktformular der Startseite, dort ist das Anliegen „Workshop /
 * Gruppenanfrage“ schon ausgewählt (siehe components/Contact.tsx).
 */
export const KONTAKT_WORKSHOP_LINK = "/?anliegen=workshop#kontakt";

/** E-Mail für Workshop-Fragen (und Ausweichweg, falls das Formular nicht sendet) */
export const ANFRAGE_EMAIL = "info@loefflersoul.de";

/** Mögliche Startzeiten (jeden Tag, im Stundentakt). Mit cal.com zeigt die Website nur freie Zeiten aus dieser Liste. */
export const STARTZEITEN = ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

export const ECKDATEN = {
  dauer: "ca. 4 Stunden",
  stunden: "4 Stunden",
  dauerKurz: "4 Std.",
  pause: "kleine Pause, wann immer du möchtest",
  ort: "Mein Atelier in Konstanz, am Münsterplatz",
};

/** Modellwahl – Text für „Dein Ergebnis“ und die Fragen (Ablauf-Schritt 02 und Teilnahmebedingungen erwähnen sie mit eigenen Worten) */
export const MODELL_TEXT =
  "Du wählst aus verschiedenen Schnittmustern das Portemonnaie aus, das am besten zu dir passt. Ob nur für Karten oder mit Münzfach – das entscheidest du.";

/** Ablauf – Schritt 1 bis 6 */
export const ABLAUF: { n: string; titel: string; text: string }[] = [
  {
    n: "01",
    titel: "Einführung",
    text: "Ich zeige dir die Grundlagen der Arbeit mit Leder: Material, Werkzeug und die wichtigsten Handgriffe – und wie du sicher mit dem scharfen Werkzeug arbeitest.",
  },
  {
    n: "02",
    titel: "Modell und Leder",
    text: "Aus verschiedenen Schnittmustern wählst du das Portemonnaie, das am besten zu dir passt – nur für Karten oder mit Münzfach. Dazu suchst du dir dein Leder aus, verschiedene Farben je nach Verfügbarkeit.",
  },
  {
    n: "03",
    titel: "Zuschnitt",
    text: "Du überträgst das Schnittmuster auf das Leder und schneidest die Teile von Hand aus.",
  },
  {
    n: "04",
    titel: "Nahtlöcher",
    text: "Mit einer Stanzmaschine kommen die Nahtlöcher exakt an ihre Stelle auf den Zuschnitten.",
  },
  {
    n: "05",
    titel: "Von Hand nähen",
    text: "Stich für Stich nähst du dein Portemonnaie zusammen – in Ruhe und mit meiner Anleitung.",
  },
  {
    n: "06",
    titel: "Feinschliff",
    text: "Letzte Korrekturen, dann werden die Kanten versiegelt. Fertig ist dein Portemonnaie.",
  },
];

/** Zahlungsarten im Buchungsformular */
export const ZAHLUNGSARTEN = [
  {
    wert: "Überweisung (Vorkasse)",
    titel: "Überweisung",
    text: "Du bekommst eine Rechnung mit Bankverbindung.",
  },
  {
    wert: "PayPal",
    titel: "PayPal",
    text: "Du bekommst einen PayPal-Link zum Bezahlen.",
  },
];

/** Die Buchung ist eine Anfrage – fest wird der Termin erst mit Alinas Bestätigung */
export const BESTAETIGUNG_TEXT =
  "Deine Buchung ist zunächst eine Anfrage. Fest ist dein Termin erst, wenn ich ihn dir per E-Mail bestätige – meist innerhalb von 2 Tagen.";

/** Zahlung, Storno und Sicherheit – erscheinen auf der Seite und im Formular */
export const ZAHLUNG_TEXT =
  "Mit der Terminbestätigung schicke ich dir die Rechnung – je nach Wahl mit Bankverbindung oder PayPal-Link. Bitte bezahle innerhalb von 7 Tagen, spätestens aber vor dem Workshop.";

export const STORNO: string[] = [
  "Bis 14 Tage vor dem Termin kannst du kostenlos stornieren.",
  "Bis 7 Tage vorher erstatte ich dir 50 % des Preises.",
  "Danach ist leider keine Erstattung mehr möglich.",
  "Bis 7 Tage vorher kannst du den Termin verschieben oder eine andere Person für dich schicken.",
  "Muss ich absagen, bekommst du dein Geld vollständig zurück oder einen neuen Termin.",
];

export const SICHERHEIT_TEXT =
  "Im Workshop arbeitest du mit scharfem Werkzeug und einer Stanzmaschine. Zu Beginn zeige ich dir, wie du sicher damit umgehst, und bin die ganze Zeit an deiner Seite. Bitte folge meinen Hinweisen und sag Bescheid, wenn dir etwas unsicher vorkommt.";

/*
  BUCHUNG
  -------
  Gebucht wird über das eigene Formular auf der Workshop-Seite. Die freien
  Tage und Startzeiten kommen live aus cal.com (Termintyp „Workshop“ von
  Alina, verbunden mit ihrem Google Kalender), und jede Anfrage wird direkt
  in cal.com eingetragen – ein vergebener Termin lässt sich nicht noch
  einmal buchen. Das erledigen die Schnittstellen der Website
  (app/api/workshop/…, lib/calcom.ts); die Besucher selbst haben keinen
  Kontakt zu cal.com.

  CAL_LINK = Benutzername/Termintyp bei cal.com (ohne https://cal.com/).
  Wird CAL_LINK geleert (""), gelten die festen Regeln unten (Startzeiten,
  Vorlauf, gesperrte Tage) und die Anfrage kommt nur per E-Mail an
  loefflersoul@gmail.com (über Web3Forms, siehe lib/formular.ts) – dann
  ohne Abgleich mit dem Kalender. Die Datenschutzerklärung passt sich
  automatisch an. Einrichtung: README, Abschnitt „Workshops & cal.com“.
*/
export const CAL_LINK = "alina-loeffler/workshop";

/** Volle Adresse der Buchungsseite bei cal.com */
export const CAL_URL = CAL_LINK ? `https://cal.com/${CAL_LINK}` : "";

/** cal.com-Benutzername und Termintyp (aus CAL_LINK) */
export const CAL_BENUTZER = CAL_LINK.split("/")[0] ?? "";
export const CAL_TERMINTYP = CAL_LINK.split("/")[1] ?? "";

/** Zeitzone des Ateliers – alle Termine gelten in Konstanzer Zeit */
export const ZEITZONE = "Europe/Berlin";

/** Schnittstellen der Website (siehe app/api/workshop/…) */
export const TERMINE_API = "/api/workshop/termine";
export const BUCHEN_API = "/api/workshop/buchen";

/** Teilnahmebedingungen für Workshops (eigene Seite) */
export const BEDINGUNGEN_LINK = "/workshops/teilnahmebedingungen";

/** Frühester Termin in X Tagen (mit cal.com dort zusätzlich als „Mindestvorlauf“ einstellen) */
export const VORLAUF_TAGE = 2;

/** Wie weit im Voraus gebucht werden kann (Monate) – so weit lässt sich im Kalender blättern */
export const BUCHBAR_MONATE = 6;

/**
 * Nur ohne cal.com: gesperrte Tage im Format "JJJJ-MM-TT",
 * z. B. ["2026-12-24", "2026-12-25"]. (Mit cal.com regelt das der Kalender.)
 */
export const GESPERRTE_TAGE: string[] = [];
