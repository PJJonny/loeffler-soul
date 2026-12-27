/*
  WORKSHOP – alle Angaben an einer Stelle
  ---------------------------------------
  Preise, Startzeiten, Ablauf und Buchung für die Seite /workshops.
  Ändert sich etwas, nur hier anpassen. Die Texte sprechen in der Ich-Form:
  Alina gibt den Workshop allein.
*/

/*
  WORKSHOP-ARTEN
  --------------
  Jede Art bekommt eine Karte auf der Übersicht /workshops. Buchbare Arten
  haben eine eigene Seite (/workshops/<slug>) mit Buchung; Arten mit
  status "bald" erscheinen als „Coming soon“ (mit Vormerken über das
  Kontaktformular). Für eine neue buchbare Art: Preise und cal.com-Termintyp
  eintragen und eine Seite anlegen (Vorlage: app/workshops/accessoires/page.tsx).
*/

export type Preisstufe = { personen: number; titel: string; proPerson: number };

export type WorkshopArt = {
  slug: string;
  /** Name, z. B. auf Bewertungen und in der Buchungsanfrage */
  name: string;
  /** Überschrift der Karte auf der Übersicht */
  titel: string;
  status: "buchbar" | "bald";
  /** Text der Karte auf der Übersicht */
  text: string;
  dauer: string;
  stunden: string;
  dauerKurz: string;
  /** Dauer in Minuten (für die Pause zwischen zwei Terminen am selben Tag) */
  minuten: number;
  /**
   * Wie viele Termine dieser Art an einem Samstag/Sonntag stattfinden dürfen
   * (unter der Woche immer nur einer). Zwischen zwei Terminen liegt
   * mindestens PAUSE_MINUTEN Pause. Andere Workshops gibt es an so einem Tag nicht.
   */
  maxAmWochenende: number;
  /** Preise pro Person (Endpreise, § 19 UStG) – leer, solange noch nicht buchbar */
  preise: Preisstufe[];
  /**
   * Mögliche Startzeiten – werktags (Dienstag bis Freitag) und am Wochenende
   * (Samstag, Sonntag). Montags keine Workshops (RUHETAGE). Mit cal.com zeigt
   * die Website nur freie Zeiten aus diesen Listen.
   */
  startzeiten: { werktags: string[]; wochenende: string[] };
  /** cal.com: Benutzername/Termintyp (ohne https://cal.com/) – leer = ohne cal.com */
  calLink: string;
  /** Snack-Brett bei der Buchung dazuwählbar? */
  snack: boolean;
  /** Was im Preis enthalten ist – für „Endpreis inkl. …“ */
  inklusive: string;
  /** Feld „Eigene Idee“ im Buchungsformular (optional für die Teilnehmenden) */
  ideen: boolean;
};

export const PORTEMONNAIE: WorkshopArt = {
  slug: "portemonnaie",
  name: "Portemonnaie-Workshop",
  titel: "Dein eigenes Portemonnaie",
  status: "buchbar",
  text: "Aus verschiedenen Schnittmustern wählst du dein Portemonnaie – nur für Karten oder mit Münzfach – und nähst es vom Zuschnitt bis zur letzten Naht selbst.",
  dauer: "ca. 5 Stunden, je nach Modell",
  stunden: "5 Stunden",
  dauerKurz: "ca. 5 Std.",
  minuten: 300,
  maxAmWochenende: 1,
  preise: [
    { personen: 1, titel: "Allein", proPerson: 249 },
    { personen: 2, titel: "Zu zweit", proPerson: 149 },
  ],
  startzeiten: {
    werktags: ["14:00", "15:00"],
    wochenende: ["11:00", "12:00", "13:00", "14:00", "15:00"],
  },
  calLink: "alina-loeffler/workshop",
  snack: true,
  inklusive: "Material und Getränken",
  ideen: false,
};

export const ACCESSOIRES: WorkshopArt = {
  slug: "accessoires",
  name: "Accessoire-Workshop",
  titel: "Kleine Accessoires",
  status: "buchbar",
  text: "Schlüsselanhänger, kleine Täschchen, Kartenhalter, Brillenetuis und mehr. Du suchst dir aus, was du machen möchtest, und gern auch nach deiner eigenen Idee.",
  dauer: "ca. 2 Stunden",
  stunden: "2 Stunden",
  dauerKurz: "ca. 2 Std.",
  minuten: 120,
  maxAmWochenende: 2,
  preise: [
    { personen: 1, titel: "Allein", proPerson: 109 },
    { personen: 2, titel: "Zu zweit", proPerson: 59 },
  ],
  startzeiten: {
    werktags: ["14:00", "15:00", "16:00", "17:00"],
    wochenende: ["11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
  },
  // Termintyp in cal.com: https://cal.com/alina-loeffler/accessoire-workshop (120 Minuten)
  calLink: "alina-loeffler/accessoire-workshop",
  snack: false,
  inklusive: "Material",
  ideen: true,
};

/*
  ACCESSOIRES – was man im Workshop machen kann (Galerie auf
  /workshops/accessoires). foto: Datei in /public (Seitenverhältnis 4:5).
  Ohne foto zeigt die Seite eine Zeichnung als Platzhalter (components/workshop/Skizzen.tsx).
*/
export type AccessoireArt = {
  id: string;
  titel: string;
  text: string;
  foto?: string;
  alt?: string;
  /** Mehrere Fotos in einer Kachel (mit kleinen Vorschaubildern zum Umschalten) */
  fotos?: { src: string; alt: string }[];
};

export const ACCESSOIRE_ARTEN: AccessoireArt[] = [
  {
    id: "anhaenger",
    titel: "Schlüssel- und Taschenanhänger",
    text: "Für deinen Schlüsselbund oder als Schmuck an der Tasche.",
    foto: "/accessoires-anhaenger.jpg",
    alt: "Herzförmiger Schlüsselanhänger aus rotem Leder mit umlaufender Handnaht und gesticktem Herz, mit Schlüsselring und Karabiner",
  },
  {
    id: "taeschchen",
    titel: "Kleine Täschchen",
    text: "Mit Druckknopf, für Kleingeld, Kopfhörer oder was sonst lose herumfliegt.",
    fotos: [
      { src: "/accessoires-taeschchen.jpg", alt: "Kleines Täschchen aus braunem Leder mit runder Klappe und Druckknopf" },
      { src: "/accessoires-taeschchen-farben.jpg", alt: "Drei kleine Ledertäschchen mit Druckknopf in Dunkelbraun, Cognac und Beige" },
      { src: "/accessoires-taeschchen-offen.jpg", alt: "Geöffnetes Täschchen aus braunem Leder mit Münzen und Druckknopf" },
    ],
  },
  {
    id: "kartenhalter",
    titel: "Kartenhalter",
    text: "Schmal und flach, für die Karten, die du wirklich brauchst.",
    foto: "/accessoires-kartenhalter.jpg",
    alt: "Flacher Kartenhalter aus Leder in Rot, Rosa und Beige mit heller Naht",
  },
  {
    id: "brillenetui",
    titel: "Brillenetuis",
    text: "Eine weiche Hülle, in der deine Brille gut aufgehoben ist.",
    fotos: [
      { src: "/accessoires-brillenetui.jpg", alt: "Geöffnetes Brillenetui aus olivgrünem Leder mit Sonnenbrille und heller Naht" },
      { src: "/accessoires-brillenetui-zu.jpg", alt: "Geschlossenes Brillenetui aus olivgrünem Leder mit umgewickeltem Lederband" },
    ],
  },
  {
    id: "handyhuelle",
    titel: "Handyhüllen",
    text: "Zum Reinschieben, mit Lasche und Druckknopf, damit nichts herausrutscht.",
    fotos: [
      { src: "/accessoires-handyhuelle.jpg", alt: "Handyhülle aus braunem Leder mit heller Naht und Lasche mit Druckknopf" },
      { src: "/accessoires-handyhuelle-seite.jpg", alt: "Handyhülle aus braunem Leder von der Seite, mit Handy darin und geschlossener Lasche" },
      { src: "/accessoires-handyhuelle-offen.jpg", alt: "Handyhülle aus braunem Leder mit geöffneter Lasche, das Handy schaut oben heraus" },
    ],
  },
  {
    id: "lesezeichen",
    titel: "Lesezeichen",
    text: "Als Ecke, die über die Seite rutscht, oder ganz klassisch.",
    fotos: [
      { src: "/accessoires-lesezeichen.jpg", alt: "Lesezeichen aus senfgelbem Leder in Hasenform mit Ohren, Niete und Naht" },
      {
        src: "/accessoires-lesezeichen-fuchs.jpg",
        alt: "Eck-Lesezeichen aus cognacfarbenem Leder in Fuchsform mit heller Handnaht auf einem Notizbuch",
      },
      {
        src: "/accessoires-lesezeichen-herz.jpg",
        alt: "Herzförmiges Eck-Lesezeichen aus rotem Leder mit Handnaht an der Ecke eines Notizbuchs",
      },
    ],
  },
];

/** Eigene Ideen – erscheint auf der Seite, in den Fragen und beim Formularfeld */
export const IDEEN_TEXT =
  "Du hast eine eigene Idee? Bring sie gern mit oder schick sie mir vorab. Dann prüfe ich, ob sie sich im Workshop umsetzen lässt.";

/** Reihenfolge auf der Übersicht */
export const WORKSHOPS: WorkshopArt[] = [PORTEMONNAIE, ACCESSOIRES];

export const BUCHBARE_WORKSHOPS = WORKSHOPS.filter((w) => w.status === "buchbar");

export function workshopNach(slug: unknown): WorkshopArt | undefined {
  return WORKSHOPS.find((w) => w.slug === slug);
}

export function workshopPfad(w: WorkshopArt) {
  return `/workshops/${w.slug}`;
}

/** Im Atelier sind höchstens 2 Personen möglich. */
export const MAX_PERSONEN = 2;

/** Günstigster Preis pro Person eines Workshops (für „ab … €“) */
export function abPreis(w: WorkshopArt = PORTEMONNAIE) {
  return Math.min(...w.preise.map((p) => p.proPerson));
}

/** Günstigster Preis über alle buchbaren Workshops */
export const AB_PREIS_WORKSHOP = Math.min(...BUCHBARE_WORKSHOPS.map((w) => abPreis(w)));

/**
 * Snack-Brett – nicht im Preis enthalten, bei der Buchung dazu wählbar.
 * Preis pro Person (allein 25 €, zu zweit 50 €). Getränke sind inklusive.
 */
export const SNACK = {
  titel: "Snack-Brett",
  proPerson: 25,
  text: "Vegetarisch, z. B. Brot mit Dips, Rohkost, Käse und Oliven",
};

export function preisFuer(personen: number, w: WorkshopArt = PORTEMONNAIE, snack = false) {
  const stufe = w.preise.find((p) => p.personen === personen) ?? w.preise[0];
  const workshop = stufe.proPerson * stufe.personen;
  const snackPreis = snack && w.snack ? SNACK.proPerson * stufe.personen : 0;
  return { proPerson: stufe.proPerson, workshop, snack: snackPreis, gesamt: workshop + snackPreis };
}

export function euro(betrag: number) {
  return `${betrag.toLocaleString("de-DE")} €`;
}

/** Pause zwischen zwei Workshops am selben Tag (nur Accessoires am Wochenende) */
export const PAUSE_MINUTEN = 60;

/** Ist dieser Tag ("JJJJ-MM-TT") ein Samstag oder Sonntag? */
export function istWochenende(datum: string) {
  const tag = new Date(`${datum}T12:00:00Z`).getUTCDay();
  return tag === 0 || tag === 6;
}

/** Ruhetage (0 = Sonntag, 1 = Montag …) – montags finden keine Workshops statt */
export const RUHETAGE = [1];
export const RUHETAG_TEXT = "Dienstag bis Sonntag";

/** Startzeiten eines Tages ("JJJJ-MM-TT") – leer an Ruhetagen */
export function startzeitenAm(w: WorkshopArt, datum: string) {
  if (!datum || istRuhetag(datum)) return [];
  return istWochenende(datum) ? w.startzeiten.wochenende : w.startzeiten.werktags;
}

/** „um 14 Uhr“, „um 14 oder 15 Uhr“, „zwischen 11 und 17 Uhr“ */
function spanne(zeiten: string[]) {
  const h = zeiten.map((z) => parseInt(z, 10));
  if (h.length === 1) return `um ${h[0]} Uhr`;
  if (h.length === 2) return `um ${h[0]} oder ${h[1]} Uhr`;
  return `zwischen ${h[0]} und ${h[h.length - 1]} Uhr`;
}

/** Startzeiten als Text, z. B. „dienstags bis freitags um 14 oder 15 Uhr, samstags und sonntags zwischen 11 und 15 Uhr“ */
export function startzeitenText(w: WorkshopArt) {
  return `dienstags bis freitags ${spanne(w.startzeiten.werktags)}, samstags und sonntags ${spanne(w.startzeiten.wochenende)}`;
}

/** Mindestalter für alle Workshops – es wird mit sehr scharfem Werkzeug gearbeitet */
export const MINDESTALTER = 18;
export const MINDESTALTER_TEXT = `Teilnahme ab ${MINDESTALTER} Jahren, weil du mit sehr scharfem Werkzeug arbeitest.`;

/** Ist dieser Tag ("JJJJ-MM-TT") ein Ruhetag? */
export function istRuhetag(datum: string) {
  return RUHETAGE.includes(new Date(`${datum}T12:00:00Z`).getUTCDay());
}

/**
 * Gruppen (mehr als 2 Personen) nur auf Anfrage – das Atelier ist zu klein,
 * dafür wird in einen größeren Raum ausgewichen. Der Link führt zum
 * Kontaktformular der Startseite, dort ist das Anliegen „Workshop /
 * Gruppenanfrage“ schon ausgewählt (siehe components/Contact.tsx).
 */
export const KONTAKT_WORKSHOP_LINK = "/?anliegen=workshop#kontakt";

/** Vormerken für einen Workshop, der noch nicht buchbar ist (Kontaktformular, Anliegen vorausgewählt) */
export const VORMERKEN_LINK = "/?anliegen=vormerken#kontakt";

/** E-Mail für Workshop-Fragen (und Ausweichweg, falls das Formular nicht sendet) */
export const ANFRAGE_EMAIL = "info@loefflersoul.de";

/** Gilt für alle Workshops */
export const ALLGEMEIN = {
  pause: "kleine Pause, wann immer du möchtest",
  ort: "Mein Atelier in Konstanz, am Münsterplatz",
};

/** Modellwahl beim Portemonnaie – Text für „Dein Ergebnis“ und die Fragen */
export const MODELL_TEXT =
  "Du wählst aus verschiedenen Schnittmustern das Portemonnaie aus, das am besten zu dir passt. Ob nur für Karten oder mit Münzfach – das entscheidest du.";

/** So läuft ein Workshop ab – allgemein, für die Übersicht */
export const ABLAUF_ALLGEMEIN: { n: string; titel: string; text: string }[] = [
  {
    n: "01",
    titel: "Ankommen und Einführung",
    text: "Ich zeige dir Material, Werkzeug und die wichtigsten Handgriffe und wie du sicher mit dem scharfen Werkzeug arbeitest.",
  },
  {
    n: "02",
    titel: "Modell und Leder",
    text: "Du wählst, was du machen möchtest, und suchst dir dein Leder aus – verschiedene Farben, je nach Verfügbarkeit.",
  },
  {
    n: "03",
    titel: "Zuschnitt",
    text: "Du überträgst das Schnittmuster auf das Leder und schneidest die Teile von Hand aus.",
  },
  {
    n: "04",
    titel: "Von Hand fertigen",
    text: "Nahtlöcher stanzen, nähen, Druckknopf setzen – Schritt für Schritt, in Ruhe und mit meiner Anleitung.",
  },
  {
    n: "05",
    titel: "Feinschliff",
    text: "Letzte Korrekturen, die Kanten werden versiegelt – und dein Stück ist fertig.",
  },
  {
    n: "06",
    titel: "Mitnehmen",
    text: "Was du gemacht hast, nimmst du direkt mit nach Hause.",
  },
];

/** Ablauf des Portemonnaie-Workshops – Schritt 1 bis 6 */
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

/** Ablauf des Accessoire-Workshops – Schritt 1 bis 6 */
export const ABLAUF_ACCESSOIRES: { n: string; titel: string; text: string }[] = [
  {
    n: "01",
    titel: "Einführung",
    text: "Ich zeige dir Material, Werkzeug und die wichtigsten Handgriffe und wie du sicher mit dem scharfen Werkzeug arbeitest.",
  },
  {
    n: "02",
    titel: "Aussuchen",
    text: "Du entscheidest, was du machen möchtest, ob aus meinen Schnittmustern oder nach deiner eigenen Idee. Dazu wählst du dein Leder aus dem, was gerade da ist.",
  },
  {
    n: "03",
    titel: "Zuschnitt",
    text: "Du überträgst das Schnittmuster auf das Leder und schneidest die Teile von Hand aus.",
  },
  {
    n: "04",
    titel: "Verbinden",
    text: "Je nach Stück nähst du von Hand oder setzt Nieten und Druckknöpfe. Ich zeige dir jeden Handgriff.",
  },
  {
    n: "05",
    titel: "Feinschliff",
    text: "Zum Schluss glättest und versiegelst du die Kanten. Dann ist dein Stück fertig.",
  },
  {
    n: "06",
    titel: "Mitnehmen",
    text: "Was du gemacht hast, nimmst du direkt mit nach Hause.",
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

  Pro Workshop-Art steht der cal.com-Termintyp in calLink (oben), z. B.
  "alina-loeffler/workshop". Die Dauer des Termintyps in cal.com muss zur
  Dauer des Workshops passen (Portemonnaie 5 Stunden), sonst stimmen die
  freien Zeiten nicht. Ist calLink leer (""), gelten die festen Regeln
  (Startzeiten, Ruhetage, Vorlauf, gesperrte Tage) und die Anfrage kommt
  nur per E-Mail an loefflersoul@gmail.com (über Web3Forms, siehe
  lib/formular.ts) – dann ohne Abgleich mit dem Kalender.
  Einrichtung: README, Abschnitt „Workshops & cal.com“.
*/

/** Nutzt irgendein Workshop cal.com? (für die Datenschutzerklärung) */
export const CAL_LINK = WORKSHOPS.map((w) => w.calLink).find(Boolean) ?? "";

/** cal.com-Benutzername und Termintyp eines Workshops */
export function calDaten(w: WorkshopArt) {
  const [benutzer = "", termintyp = ""] = w.calLink.split("/");
  return { benutzer, termintyp };
}

/** Termintypen aller Workshops (ein Workshop pro Tag – egal welcher) */
export const ALLE_TERMINTYPEN = WORKSHOPS.map((w) => calDaten(w).termintyp).filter(Boolean);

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
