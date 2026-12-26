"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Reveal from "../Reveal";
import { sendeFormular } from "@/lib/formular";
import { verkleinereFoto } from "@/lib/foto-verkleinern";

/** Dateien zur eigenen Idee – Grenzen wie in lib/ideen-speicher.ts (dort serverseitig geprüft) */
const DATEIEN_MAX = 3;
const PDF_BYTES_MAX = 2_000_000;
const DATEIEN_ZEICHEN_MAX = 4_000_000;
type Anhang = { name: string; typ: string; daten: string; vorschau?: string };

/** Datei als Base64 (ohne „data:…;base64,“) */
function alsBase64(datei: File): Promise<string> {
  return new Promise((ok, fehler) => {
    const leser = new FileReader();
    leser.onload = () => ok(String(leser.result).replace(/^data:[^,]*,/, ""));
    leser.onerror = () => fehler(new Error("Datei nicht lesbar"));
    leser.readAsDataURL(datei);
  });
}
import {
  ANFRAGE_EMAIL,
  BEDINGUNGEN_LINK,
  BUCHBAR_MONATE,
  BUCHEN_API,
  GESPERRTE_TAGE,
  KONTAKT_WORKSHOP_LINK,
  MAX_PERSONEN,
  SICHERHEIT_TEXT,
  SNACK,
  STORNO,
  TERMINE_API,
  VORLAUF_TAGE,
  ZAHLUNG_TEXT,
  ZAHLUNGSARTEN,
  euro,
  MINDESTALTER,
  istRuhetag,
  preisFuer,
  startzeitenAm,
  startzeitenText,
  type WorkshopArt,
} from "@/lib/workshop";

/*
  BUCHUNG
  -------
  Eigenes Formular für eine Workshop-Art (lib/workshop.ts): Tag, Startzeit,
  allein oder zu zweit, Namen, E-Mail, Snack-Brett (optional, mit
  Unverträglichkeiten), Zahlung und Sonstiges.
  Mit cal.com (calLink des Workshops): Die freien Tage und Startzeiten
  kommen live aus cal.com (Schnittstelle app/api/workshop/termine), und die
  Anfrage wird direkt in cal.com eingetragen (app/api/workshop/buchen) – ein
  vergebener Termin lässt sich nicht noch einmal buchen. In cal.com ist
  „Bestätigung erforderlich“ aktiv: Die Anfrage bleibt offen, bis Alina sie
  annimmt, und hält den Termin so lange frei.
  Ohne cal.com: feste Regeln aus lib/workshop.ts; die Anfrage kommt per
  E-Mail (Web3Forms, lib/formular.ts) an loefflersoul@gmail.com.
*/

/** So läuft die Buchung – macht klar, dass der Termin erst nach der Bestätigung fest ist */
const SO_LAEUFTS = [
  {
    wann: "Jetzt",
    titel: "Wunschtermin anfragen",
    text: "Tag, Startzeit und Personen wählen. Noch keine Zahlung nötig.",
  },
  {
    wann: "Meist innerhalb von 2 Tagen",
    titel: "Bestätigung per E-Mail",
    text: "Ich prüfe den Termin und bestätige ihn dir – erst dann ist er fest.",
  },
  {
    wann: "Innerhalb von 7 Tagen",
    titel: "Bezahlen",
    text: "Per Überweisung oder PayPal, spätestens vor dem Workshop.",
  },
];

export default function WorkshopBuchung({ workshop }: { workshop: WorkshopArt }) {
  const live = !!workshop.calLink;
  return (
    <section id="buchen" className="scroll-mt-36 border-t border-line bg-paper">
      <div className="mx-auto max-w-container px-5 py-24 sm:px-8 lg:py-28">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <Reveal>
            <p className="mb-5 flex items-center gap-3 text-[0.7rem] uppercase tracking-eyebrow text-stone">
              <span className="h-px w-8 bg-cognac" />
              Termin anfragen
            </p>
            <h2 className="font-display text-3xl font-normal leading-tight text-ink sm:text-4xl">
              Wähl deinen Wunschtermin.
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-prose text-base leading-relaxed text-stone sm:text-lg">
              {live
                ? `Im Kalender siehst du alle freien Termine. Start ist ${startzeitenText(workshop)}, jeweils zur vollen Stunde. Du kannst allein oder zu zweit kommen.`
                : `Start ist ${startzeitenText(workshop)}, jeweils zur vollen Stunde. Du kannst allein oder zu zweit kommen.`}
            </p>
          </Reveal>
        </div>

        {/* So läuft's */}
        <Reveal delay={120}>
          <ol className="mb-10 grid gap-6 sm:grid-cols-3 sm:gap-8">
            {SO_LAEUFTS.map((s, i) => (
              <li key={s.titel} className={`border-t pt-4 ${i === 0 ? "border-cognac" : "border-line"}`}>
                <span className="block text-[0.66rem] uppercase tracking-eyebrow text-cognac-deep">{s.wann}</span>
                <span className="mt-2 block font-display text-lg text-ink">{s.titel}</span>
                <span className="mt-1 block text-sm leading-relaxed text-stone">{s.text}</span>
              </li>
            ))}
          </ol>
        </Reveal>

        <AnfrageFormular workshop={workshop} />

        {/* Zahlung, Storno, Sicherheit */}
        <div className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          <div>
            <h3 className="text-[0.7rem] uppercase tracking-eyebrow text-stone">Zahlung</h3>
            <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-ink/80">{ZAHLUNG_TEXT}</p>
          </div>
          <div id="storno" className="scroll-mt-36">
            <h3 className="text-[0.7rem] uppercase tracking-eyebrow text-stone">Stornierung</h3>
            <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed text-ink/80">
              {STORNO.map((s) => (
                <li key={s} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.65rem] h-px w-3 shrink-0 bg-cognac" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div id="sicherheit" className="scroll-mt-36">
            <h3 className="text-[0.7rem] uppercase tracking-eyebrow text-stone">Sicherheit</h3>
            <p className="mt-3 max-w-prose text-[0.95rem] leading-relaxed text-ink/80">{SICHERHEIT_TEXT}</p>
          </div>
        </div>
        <p className="mt-10 text-[0.95rem] text-ink/80">
          Alles Weitere regeln die{" "}
          <a
            href={BEDINGUNGEN_LINK}
            className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
          >
            Teilnahmebedingungen
          </a>
          .
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Buchungsformular                                                    */
/* ------------------------------------------------------------------ */

const WOCHENTAGE = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];

type Slot = { zeit: string; start: string };
type Monatsdaten = { status: "laedt" | "fertig" | "fehler"; tage: Record<string, Slot[]> };

function iso(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const t = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${t}`;
}

/** "JJJJ-MM" eines Datums */
function monatVon(d: Date) {
  return iso(d).slice(0, 7);
}

function datumLang(isoDatum: string) {
  const [j, m, t] = isoDatum.split("-").map(Number);
  return new Date(j, m - 1, t).toLocaleDateString("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function datumKurz(isoDatum: string) {
  const [j, m, t] = isoDatum.split("-").map(Number);
  return new Date(j, m - 1, t).toLocaleDateString("de-DE", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function personenText(n: number) {
  return n === 1 ? "1 Person (allein)" : `${n} Personen (zu zweit)`;
}

type Status = "idle" | "loading" | "success" | "error";

function AnfrageFormular({ workshop }: { workshop: WorkshopArt }) {
  /** Mit cal.com: freie Termine live, Anfrage direkt in cal.com */
  const LIVE = !!workshop.calLink;
  // „Heute“ erst im Browser bestimmen – sonst stünde das Datum vom Bau der Seite drin
  const [heute, setHeute] = useState<Date | null>(null);
  const [monat, setMonat] = useState<Date | null>(null);
  const [datum, setDatum] = useState("");
  const [zeit, setZeit] = useState("");
  const [personen, setPersonen] = useState(0);
  const [namen, setNamen] = useState<string[]>([""]);
  const [email, setEmail] = useState("");
  const [zahlung, setZahlung] = useState("");
  const [snack, setSnack] = useState(false);
  const [ernaehrung, setErnaehrung] = useState("");
  const [sonstiges, setSonstiges] = useState("");
  const [idee, setIdee] = useState("");
  const [anhaenge, setAnhaenge] = useState<Anhang[]>([]);
  const [anhangLaeuft, setAnhangLaeuft] = useState(false);
  const [anhangFehler, setAnhangFehler] = useState("");
  const [dateienFehler, setDateienFehler] = useState(false);
  const anhangInput = useRef<HTMLInputElement | null>(null);
  const [zustimmung, setZustimmung] = useState(false);
  const [fehler, setFehler] = useState<string[]>([]);
  const [versucht, setVersucht] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [meldung, setMeldung] = useState("");
  const [monate, setMonate] = useState<Record<string, Monatsdaten>>({});
  const [hinweis, setHinweis] = useState("");
  const fehlerRef = useRef<HTMLDivElement | null>(null);
  const hinweisRef = useRef<HTMLDivElement | null>(null);
  const geblaettert = useRef(false); // selbst geblättert → nicht mehr automatisch weiter
  const automatisch = useRef(0);

  useEffect(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    setHeute(d);
    // Kalender startet im Monat des frühesten buchbaren Tages
    const frueh = new Date(d);
    if (!LIVE) frueh.setDate(frueh.getDate() + VORLAUF_TAGE);
    setMonat(new Date(frueh.getFullYear(), frueh.getMonth(), 1));
  }, []);

  const grenzen = useMemo(() => {
    if (!heute) return null;
    const frueh = new Date(heute);
    if (!LIVE) frueh.setDate(frueh.getDate() + VORLAUF_TAGE);
    const spaet = new Date(heute);
    spaet.setMonth(spaet.getMonth() + BUCHBAR_MONATE);
    return { frueh, spaet };
  }, [heute]);

  const tage = useMemo(() => {
    if (!monat) return [];
    const erster = new Date(monat.getFullYear(), monat.getMonth(), 1);
    const versatz = (erster.getDay() + 6) % 7; // Montag zuerst
    const anzahl = new Date(monat.getFullYear(), monat.getMonth() + 1, 0).getDate();
    const liste: (Date | null)[] = Array.from({ length: versatz }, () => null);
    for (let t = 1; t <= anzahl; t++) liste.push(new Date(monat.getFullYear(), monat.getMonth(), t));
    return liste;
  }, [monat]);

  // Freie Termine eines Monats live laden ("JJJJ-MM")
  const ladeMonat = (m: string) => {
    setMonate((alt) => ({ ...alt, [m]: { status: "laedt", tage: alt[m]?.tage ?? {} } }));
    fetch(`${TERMINE_API}?workshop=${workshop.slug}&monat=${m}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { tage?: Record<string, Slot[]> }) =>
        setMonate((alt) => ({ ...alt, [m]: { status: "fertig", tage: j?.tage ?? {} } }))
      )
      .catch(() => setMonate((alt) => ({ ...alt, [m]: { status: "fehler", tage: {} } })));
  };

  useEffect(() => {
    if (!LIVE || !monat) return;
    const m = monatVon(monat);
    if (!monate[m]) ladeMonat(m);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monat]);

  const aktuell = LIVE && monat ? monate[monatVon(monat)] : undefined;
  const slotsAm = (tag: string): Slot[] => (tag ? monate[tag.slice(0, 7)]?.tage[tag] ?? [] : []);

  // Ist der gewählte Tag inzwischen ganz vergeben, Auswahl zurücksetzen
  useEffect(() => {
    if (!LIVE || !datum) return;
    if (monate[datum.slice(0, 7)]?.status === "fertig" && slotsAm(datum).length === 0) {
      setDatum("");
      setZeit("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monate]);

  const buchbar = (d: Date) =>
    LIVE
      ? aktuell?.status === "fertig" && slotsAm(iso(d)).length > 0
      : !!grenzen && d >= grenzen.frueh && d <= grenzen.spaet && !GESPERRTE_TAGE.includes(iso(d)) && !istRuhetag(iso(d));

  const waehleTag = (tag: string) => {
    setDatum(tag);
    setHinweis("");
    if (LIVE) setZeit((z) => (slotsAm(tag).some((s) => s.zeit === z) ? z : ""));
  };

  const blaettern = (schritt: number) => {
    if (!monat) return;
    geblaettert.current = true;
    setMonat(new Date(monat.getFullYear(), monat.getMonth() + schritt, 1));
  };

  const kannZurueck =
    !!monat &&
    !!grenzen &&
    new Date(monat.getFullYear(), monat.getMonth(), 1) >
      new Date(grenzen.frueh.getFullYear(), grenzen.frueh.getMonth(), 1);
  const kannVor =
    !!monat && !!grenzen && new Date(monat.getFullYear(), monat.getMonth() + 1, 1) <= grenzen.spaet;

  // Ist im ersten Monat nichts mehr frei, automatisch weiterblättern (höchstens zweimal)
  useEffect(() => {
    if (!LIVE || !monat || geblaettert.current || automatisch.current >= 2) return;
    if (aktuell?.status === "fertig" && Object.keys(aktuell.tage).length === 0 && kannVor) {
      automatisch.current += 1;
      setMonat(new Date(monat.getFullYear(), monat.getMonth() + 1, 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aktuell?.status, monat]);

  const waehlePersonen = (n: number) => {
    setPersonen(n);
    setNamen((alt) => Array.from({ length: n }, (_, i) => alt[i] ?? ""));
  };

  async function anhaengeHinzufuegen(e: React.ChangeEvent<HTMLInputElement>) {
    const liste = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!liste.length) return;
    setAnhangFehler("");
    const frei = DATEIEN_MAX - anhaenge.length;
    if (liste.length > frei) setAnhangFehler(`Du kannst höchstens ${DATEIEN_MAX} Dateien anhängen.`);
    setAnhangLaeuft(true);
    const neu: Anhang[] = [];
    for (const datei of liste.slice(0, Math.max(0, frei))) {
      try {
        if (datei.type === "application/pdf" || /\.pdf$/i.test(datei.name)) {
          if (datei.size > PDF_BYTES_MAX) {
            setAnhangFehler(`„${datei.name}“ ist zu groß. PDFs dürfen höchstens 2 MB haben.`);
            continue;
          }
          neu.push({ name: datei.name, typ: "application/pdf", daten: await alsBase64(datei) });
        } else if (/^image\/(jpeg|png)$/.test(datei.type) || /\.(jpe?g|png)$/i.test(datei.name)) {
          const url = await verkleinereFoto(datei);
          neu.push({
            name: datei.name.replace(/\.(png|jpe?g)$/i, "") + ".jpg",
            typ: "image/jpeg",
            daten: url.replace(/^data:[^,]*,/, ""),
            vorschau: url,
          });
        } else {
          setAnhangFehler("Bitte nur Dateien im Format JPG, PNG oder PDF anhängen.");
        }
      } catch {
        setAnhangFehler(`„${datei.name}“ konnte ich leider nicht lesen. Probier bitte eine andere Datei.`);
      }
    }
    setAnhaenge((alt) => {
      const alle = [...alt, ...neu].slice(0, DATEIEN_MAX);
      let summe = 0;
      const passt = alle.filter((a) => (summe += a.daten.length) <= DATEIEN_ZEICHEN_MAX);
      if (passt.length < alle.length) setAnhangFehler("Zusammen sind die Dateien zu groß. Schick mir weitere bitte per E-Mail.");
      return passt;
    });
    setAnhangLaeuft(false);
  }

  const preis = personen ? preisFuer(personen, workshop, snack) : null;

  // Startzeiten: mit cal.com nur die freien des gewählten Tages
  const zeiten = LIVE ? slotsAm(datum).map((s) => s.zeit) : startzeitenAm(workshop, datum);

  const pruefe = () => {
    const f: string[] = [];
    if (!datum) f.push("Bitte wähle einen Tag.");
    if (!zeit) f.push("Bitte wähle eine Startzeit.");
    if (!personen) f.push("Bitte wähle, ob du allein oder zu zweit kommst.");
    else if (namen.some((n) => !n.trim()))
      f.push(personen === 2 ? "Bitte trag beide Namen ein." : "Bitte trag deinen Namen ein.");
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) f.push("Bitte gib eine gültige E-Mail-Adresse an.");
    if (!zahlung) f.push("Bitte wähle, wie du bezahlen möchtest.");
    if (!zustimmung) f.push("Bitte bestätige die Teilnahmebedingungen und die Datenschutzhinweise.");
    return f;
  };

  // Nach dem ersten Absenden: Hinweise verschwinden, sobald sie erledigt sind
  useEffect(() => {
    if (versucht) setFehler(pruefe());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [versucht, datum, zeit, personen, namen, email, zahlung, zustimmung]);

  const details = () => {
    const p = preisFuer(personen, workshop, snack);
    return {
      Workshop: workshop.name,
      Datum: datum ? datumLang(datum) : "–",
      Startzeit: zeit ? `${zeit} Uhr` : "–",
      Personen: personen ? personenText(personen) : "–",
      Namen: namen.map((n) => n.trim()).filter(Boolean).join(", ") || "–",
      "Preis Workshop": personen === 2 ? `${euro(p.workshop)} (${euro(p.proPerson)} pro Person)` : euro(p.workshop),
      ...(workshop.snack ? { [SNACK.titel]: snack ? `ja – ${euro(p.snack)}` : "nein" } : {}),
      Gesamt: euro(p.gesamt),
      Zahlungsart: zahlung || "–",
      ...(workshop.snack ? { "Unverträglichkeiten / vegan": snack ? ernaehrung.trim() || "–" : "–" } : {}),
      ...(workshop.ideen ? { "Eigene Idee": idee.trim() || "–" } : {}),
      ...(workshop.ideen && anhaenge.length ? { "Angehängte Dateien": anhaenge.map((a) => a.name).join(", ") } : {}),
      Sonstiges: sonstiges.trim() || "–",
    };
  };

  // Ausweichweg, falls das Formular nicht senden kann: E-Mail mit allen Angaben
  const mailtoAnfrage = () => {
    const d = details();
    const text =
      "Hallo Alina,\n\nich möchte gern einen Workshop-Termin anfragen:\n\n" +
      Object.entries(d)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n") +
      `\nE-Mail: ${email.trim()}\n\nViele Grüße\n`;
    return `mailto:${ANFRAGE_EMAIL}?subject=${encodeURIComponent(`Anfrage ${workshop.name}`)}&body=${encodeURIComponent(text)}`;
  };

  // Mit cal.com: Anfrage direkt in cal.com eintragen (über die eigene Schnittstelle)
  async function sendeAnCalcom(botcheck: boolean) {
    const slot = slotsAm(datum).find((s) => s.zeit === zeit);
    if (!slot) {
      setStatus("idle");
      setFehler(["Bitte wähle eine Startzeit."]);
      return;
    }
    try {
      const res = await fetch(BUCHEN_API, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          workshop: workshop.slug,
          start: slot.start,
          personen,
          namen: namen.map((n) => n.trim()),
          email: email.trim(),
          zahlung,
          snack: workshop.snack && snack,
          ernaehrung: workshop.snack && snack ? ernaehrung.trim() : "",
          idee: workshop.ideen ? idee.trim() : "",
          dateien: workshop.ideen ? anhaenge.map(({ name, typ, daten }) => ({ name, typ, daten })) : [],
          sonstiges: sonstiges.trim(),
          zustimmung,
          botcheck,
        }),
      });
      const j: { ok?: boolean; grund?: string; dateienFehler?: boolean } | null = await res.json().catch(() => null);
      if (res.ok && j?.ok) {
        setDateienFehler(!!j.dateienFehler);
        setStatus("success");
        return;
      }
      if (res.status === 409 || j?.grund === "vergeben") {
        // Jemand war schneller: Termine neu laden, übrige Angaben bleiben stehen
        setStatus("idle");
        setVersucht(false);
        setFehler([]);
        setZeit("");
        setHinweis(
          `${datumKurz(datum)}, ${zeit} Uhr ist leider gerade vergeben worden. Bitte wähl einen anderen Termin – deine übrigen Angaben bleiben erhalten.`
        );
        ladeMonat(datum.slice(0, 7));
        window.requestAnimationFrame(() =>
          hinweisRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
        );
        return;
      }
      setStatus("error");
      setMeldung(
        "Das hat gerade leider nicht geklappt. Versuch es bitte gleich noch einmal – oder schick mir deine Anfrage per E-Mail."
      );
    } catch {
      setStatus("error");
      setMeldung("Verbindung fehlgeschlagen. Versuch es bitte gleich noch einmal – oder schick mir deine Anfrage per E-Mail.");
    }
  }

  async function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setVersucht(true);
    const f = pruefe();
    setFehler(f);
    if (f.length) {
      window.requestAnimationFrame(() => fehlerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
      return;
    }

    setStatus("loading");
    const botcheck = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement | null)?.checked;
    if (LIVE) {
      await sendeAnCalcom(!!botcheck);
      return;
    }
    const ergebnis = await sendeFormular({
      subject: `${workshop.name}: ${datumLang(datum)}, ${zeit} Uhr – ${personenText(personen)}`,
      from_name: "loefflersoul.de – Workshop",
      replyto: email.trim(),
      name: namen[0].trim(),
      email: email.trim(),
      ...details(),
      Hinweis: "Anfrage – bitte den Termin per E-Mail bestätigen.",
      botcheck: botcheck ? "true" : "",
    });
    if (ergebnis.ok) {
      setStatus("success");
    } else {
      setStatus("error");
      setMeldung(ergebnis.meldung);
    }
  }

  const neu = () => {
    if (LIVE && datum) ladeMonat(datum.slice(0, 7)); // der eben angefragte Termin ist jetzt belegt
    setHinweis("");
    setDatum("");
    setZeit("");
    setPersonen(0);
    setNamen([""]);
    setEmail("");
    setZahlung("");
    setSnack(false);
    setErnaehrung("");
    setSonstiges("");
    setIdee("");
    setAnhaenge([]);
    setAnhangFehler("");
    setDateienFehler(false);
    setZustimmung(false);
    setFehler([]);
    setVersucht(false);
    setStatus("idle");
  };

  const feld =
    "mt-2 w-full border border-line bg-cream px-4 py-3 text-[0.95rem] text-ink placeholder:text-stone/60 transition-colors focus:border-cognac focus:outline-none";
  const label = "text-[0.68rem] uppercase tracking-eyebrow text-stone";
  const schritt = "flex items-center gap-3 font-display text-xl text-ink";
  const nummer =
    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cognac/50 font-sans text-[0.72rem] text-cognac-deep";
  const link = "text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink";

  if (status === "success") {
    const p = preisFuer(personen, workshop, snack);
    return (
      <div className="border border-line bg-cream p-7 sm:p-12" role="status">
        <p className="font-display text-3xl text-ink">Danke, {namen[0].trim().split(" ")[0]}!</p>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-stone">
          Deine Anfrage ist bei mir angekommen:{" "}
          <span className="text-ink">
            {workshop.name} · {datumLang(datum)}, {zeit} Uhr · {personen === 1 ? "allein" : "zu zweit"}
            {snack ? ` · mit ${SNACK.titel}` : ""} · {euro(p.gesamt)}
          </span>
          .{LIVE ? " Eine Eingangsbestätigung ist per E-Mail unterwegs zu dir." : ""}
        </p>
        <p className="mt-6 max-w-prose border-l-2 border-cognac bg-sand/50 px-4 py-3 text-[0.95rem] leading-relaxed text-ink">
          Noch ist der Termin nicht fest: Ich prüfe ihn und bestätige ihn dir per E-Mail – meist innerhalb
          von 2 Tagen.{LIVE ? " Bis dahin halte ich ihn für dich frei." : ""}
        </p>
        {dateienFehler ? (
          <p className="mt-4 max-w-prose text-[0.95rem] leading-relaxed text-ink">
            Deine Dateien konnte ich leider nicht mitschicken. Schick sie mir bitte per E-Mail an{" "}
            <a href={`mailto:${ANFRAGE_EMAIL}?subject=${encodeURIComponent(`Meine Idee für den ${workshop.name}`)}`} className={link}>
              {ANFRAGE_EMAIL}
            </a>
            .
          </p>
        ) : null}
        <ol className="mt-8 grid gap-5 text-[0.95rem] leading-relaxed text-ink/80 md:grid-cols-3">
          <li className="border-t border-line pt-4">
            <span className="block text-[0.68rem] uppercase tracking-eyebrow text-stone">1 · Bestätigung</span>
            Mit der Bestätigung bekommst du die Rechnung bzw. den PayPal-Link.
          </li>
          <li className="border-t border-line pt-4">
            <span className="block text-[0.68rem] uppercase tracking-eyebrow text-stone">2 · Zahlung</span>
            Bitte bezahle innerhalb von 7 Tagen, spätestens vor dem Workshop.
          </li>
          <li className="border-t border-line pt-4">
            <span className="block text-[0.68rem] uppercase tracking-eyebrow text-stone">3 · Workshop</span>
            Die genaue Adresse meines Ateliers am Münsterplatz steht in der Bestätigung.
          </li>
        </ol>
        <button
          type="button"
          onClick={neu}
          className="link-underline mt-10 text-[0.78rem] uppercase tracking-wide text-ink"
        >
          Weiteren Termin anfragen
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={absenden} noValidate className="grid gap-px border border-line bg-line lg:grid-cols-[1fr_1.1fr]">
      {/* Spamschutz (unsichtbar) */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      {/* ---------- 1 · Datum & Uhrzeit ---------- */}
      <div className="bg-cream p-6 sm:p-9">
        <p className={schritt}>
          <span className={nummer}>1</span>
          Tag und Startzeit
        </p>

        {/* Kalender */}
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => blaettern(-1)}
              disabled={!kannZurueck}
              aria-label="Vorheriger Monat"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-25"
            >
              <Pfeil richtung="links" />
            </button>
            <p className="font-display text-lg text-ink" aria-live="polite">
              {monat ? monat.toLocaleDateString("de-DE", { month: "long", year: "numeric" }) : " "}
            </p>
            <button
              type="button"
              onClick={() => blaettern(1)}
              disabled={!kannVor}
              aria-label="Nächster Monat"
              className="flex h-10 w-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-25"
            >
              <Pfeil richtung="rechts" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-7 gap-1 text-center" role="group" aria-label="Kalender">
            {WOCHENTAGE.map((w) => (
              <span key={w} aria-hidden="true" className="pb-2 text-[0.66rem] uppercase tracking-wide text-stone">
                {w}
              </span>
            ))}
            {tage.map((d, i) =>
              d ? (
                <button
                  key={iso(d)}
                  type="button"
                  disabled={!buchbar(d)}
                  onClick={() => waehleTag(iso(d))}
                  aria-pressed={datum === iso(d)}
                  aria-label={d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" })}
                  className={`mx-auto flex aspect-square w-full max-w-[2.9rem] items-center justify-center rounded-full text-[0.92rem] transition-colors duration-200 ${
                    datum === iso(d)
                      ? "bg-ink text-cream"
                      : buchbar(d)
                        ? "text-ink hover:bg-sand"
                        : "cursor-not-allowed text-stone/40"
                  }`}
                >
                  {d.getDate()}
                </button>
              ) : (
                <span key={`leer-${i}`} aria-hidden="true" />
              )
            )}
          </div>
          {LIVE ? (
            <p className="mt-3 min-h-[1.5rem] text-[0.8rem] leading-relaxed text-stone" aria-live="polite">
              {!aktuell || aktuell.status === "laedt" ? (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cognac motion-safe:animate-pulse" />
                  Freie Termine werden geladen …
                </span>
              ) : aktuell.status === "fehler" ? (
                <span>
                  Die freien Termine konnten gerade nicht geladen werden.{" "}
                  <button type="button" onClick={() => monat && ladeMonat(monatVon(monat))} className={link}>
                    Nochmal versuchen
                  </button>{" "}
                  oder schreib mir an{" "}
                  <a href={`mailto:${ANFRAGE_EMAIL}`} className={link}>
                    {ANFRAGE_EMAIL}
                  </a>
                  .
                </span>
              ) : Object.keys(aktuell.tage).length === 0 ? (
                <span>In diesem Monat ist leider nichts mehr frei{kannVor ? " – schau gern in den nächsten." : "."}</span>
              ) : (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cognac" />
                  Live aus meinem Kalender – wählbar sind nur freie Tage.
                </span>
              )}
            </p>
          ) : !heute ? (
            <p className="mt-3 text-sm text-stone">Kalender wird geladen …</p>
          ) : null}
          {hinweis ? (
            <div
              ref={hinweisRef}
              role="alert"
              className="mt-4 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] leading-relaxed text-ink"
            >
              {hinweis}
            </div>
          ) : null}
        </div>

        {/* Startzeiten */}
        <div className="mt-8">
          <p className={label}>Startzeit {datum ? `· ${datumKurz(datum)}` : ""}</p>
          {zeiten.length ? (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-4 xl:grid-cols-7">
              {zeiten.map((z) => (
                <button
                  key={z}
                  type="button"
                  disabled={!datum}
                  onClick={() => {
                    setZeit(z);
                    setHinweis("");
                  }}
                  aria-pressed={zeit === z}
                  className={`border py-2.5 text-[0.85rem] tabular-nums transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-40 ${
                    zeit === z ? "border-ink bg-ink text-cream" : "border-line bg-paper text-ink hover:border-ink"
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          ) : null}
          <p className="mt-3 text-[0.8rem] leading-relaxed text-stone">
            {datum ? `Dauer ${workshop.dauer}, kleine Pause nach Wunsch.` : "Wähl zuerst einen Tag im Kalender."}
          </p>
        </div>
      </div>

      {/* ---------- 2 · Personen & Kontakt ---------- */}
      <div className="bg-cream p-6 sm:p-9">
        <p className={schritt}>
          <span className={nummer}>2</span>
          Wer ist dabei?
        </p>

        {/* Allein oder zu zweit */}
        <div className="mt-6">
          <p className={label} id="personen-label">
            Personen
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-labelledby="personen-label">
            {workshop.preise.slice(0, MAX_PERSONEN).map((p) => (
              <button
                key={p.personen}
                type="button"
                onClick={() => waehlePersonen(p.personen)}
                aria-pressed={personen === p.personen}
                className={`border px-4 py-3.5 text-left transition-colors duration-200 ${
                  personen === p.personen ? "border-ink bg-ink text-cream" : "border-line bg-paper text-ink hover:border-ink"
                }`}
              >
                <span className="block text-[1rem]">{p.titel}</span>
                <span className={`mt-0.5 block text-[0.8rem] ${personen === p.personen ? "text-cream/75" : "text-stone"}`}>
                  {p.personen === 1 ? euro(p.proPerson) : `${euro(p.proPerson)} pro Person`}
                </span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-[0.8rem] leading-relaxed text-stone">
            Teilnahme ab {MINDESTALTER} Jahren. Mehr als zwei?{" "}
            <a href={KONTAKT_WORKSHOP_LINK} className={link}>
              Gruppenworkshop anfragen
            </a>
          </p>
        </div>

        {/* Namen – bei „Zu zweit“ erscheint ein zweites Feld */}
        <div className={`mt-6 grid gap-4 ${namen.length > 1 ? "sm:grid-cols-2" : ""}`}>
          {namen.map((n, i) => (
            <label key={i} className="block">
              <span className={label}>{i === 0 ? "Dein Name" : "Name der zweiten Person"}</span>
              <input
                type="text"
                value={n}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setNamen((alt) => alt.map((x, j) => (j === i ? e.target.value : x)))
                }
                autoComplete={i === 0 ? "name" : "off"}
                placeholder="Vor- und Nachname"
                className={feld}
              />
            </label>
          ))}
        </div>

        {/* E-Mail */}
        <label className="mt-4 block">
          <span className={label}>E-Mail</span>
          <input
            type="email"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="name@beispiel.de"
            className={feld}
          />
        </label>

        {/* Zahlung */}
        <fieldset className="mt-6">
          <legend className={label}>Zahlung</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {ZAHLUNGSARTEN.map((z) => (
              <label
                key={z.wert}
                className={`flex cursor-pointer items-start gap-3 border px-4 py-3 transition-colors duration-200 ${
                  zahlung === z.wert ? "border-ink bg-paper" : "border-line bg-paper hover:border-ink/50"
                }`}
              >
                <input
                  type="radio"
                  name="zahlung"
                  value={z.wert}
                  checked={zahlung === z.wert}
                  onChange={() => setZahlung(z.wert)}
                  className="mt-1 h-4 w-4 accent-[#211c17]"
                />
                <span>
                  <span className="block text-[0.95rem] text-ink">{z.titel}</span>
                  <span className="block text-[0.78rem] leading-snug text-stone">{z.text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Snack-Brett (optional, kostet extra) – nur bei Workshops mit Snack-Brett */}
        {workshop.snack ? (
        <div className="mt-6">
          <p className={label}>Verpflegung</p>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-stone">Getränke sind inklusive.</p>
          <label
            className={`mt-3 flex cursor-pointer items-start gap-3 border px-4 py-3.5 transition-colors duration-200 ${
              snack ? "border-ink bg-paper" : "border-line bg-paper hover:border-ink/50"
            }`}
          >
            <input
              type="checkbox"
              checked={snack}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSnack(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#211c17]"
            />
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-[0.95rem] text-ink">{SNACK.titel} dazu</span>
                <span className="text-[0.9rem] text-ink">
                  + {euro(SNACK.proPerson * (personen || 1))}
                  {personen === 2 ? " für euch beide" : personen === 1 ? "" : " pro Person"}
                </span>
              </span>
              <span className="mt-0.5 block text-[0.78rem] leading-snug text-stone">{SNACK.text}.</span>
            </span>
          </label>
          {snack ? (
            <label className="mt-4 block">
              <span className={label}>Unverträglichkeiten oder vegan? (optional)</span>
              <input
                type="text"
                value={ernaehrung}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setErnaehrung(e.target.value)}
                placeholder={personen === 2 ? "z. B. vegan, laktosefrei – gern für beide" : "z. B. vegan, laktosefrei, Nussallergie"}
                className={feld}
              />
              <span className="mt-1.5 block text-[0.75rem] leading-relaxed text-stone">
                Freiwillige Angabe – ich nutze sie nur für dein Snack-Brett.
              </span>
            </label>
          ) : null}
        </div>
        ) : null}

        {/* Eigene Idee (optional) – nur bei Workshops, in denen man eigene Ideen umsetzen kann */}
        {workshop.ideen ? (
          <div className="mt-6">
            <label className="block">
              <span className={label}>Eigene Idee (optional)</span>
              <textarea
                rows={3}
                value={idee}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setIdee(e.target.value)}
                placeholder="Hast du etwas Bestimmtes im Kopf? Beschreib es kurz."
                maxLength={1500}
                className={`${feld} resize-none`}
              />
            </label>
            {/* Anhänge: JPG, PNG oder PDF */}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {anhaenge.map((a, i) => (
                <span
                  key={`${a.name}-${i}`}
                  className="inline-flex max-w-full items-center gap-2 border border-line bg-cream py-1.5 pl-1.5 pr-2 text-[0.8rem] text-ink"
                >
                  {a.vorschau ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.vorschau} alt="" className="h-8 w-8 shrink-0 object-cover" />
                  ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-sand text-[0.62rem] uppercase tracking-wide text-stone">
                      PDF
                    </span>
                  )}
                  <span className="min-w-0 truncate">{a.name}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setAnhaenge((alt) => alt.filter((_, j) => j !== i));
                      setAnhangFehler("");
                    }}
                    aria-label={`${a.name} entfernen`}
                    className="ml-1 shrink-0 text-[1rem] leading-none text-stone hover:text-ink"
                  >
                    ×
                  </button>
                </span>
              ))}
              {anhaenge.length < DATEIEN_MAX ? (
                <button
                  type="button"
                  onClick={() => anhangInput.current?.click()}
                  disabled={anhangLaeuft}
                  className="inline-flex items-center gap-2 border border-dashed border-ink/30 bg-cream px-3.5 py-2 text-[0.8rem] text-ink transition-colors hover:border-ink disabled:opacity-50"
                >
                  {anhangLaeuft ? "Lädt …" : <><span aria-hidden="true">+</span> Datei anhängen</>}
                </button>
              ) : null}
              <input
                ref={anhangInput}
                type="file"
                accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                multiple
                onChange={anhaengeHinzufuegen}
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
              />
            </div>
            {anhangFehler ? (
              <p role="alert" className="mt-2 text-[0.78rem] text-cognac-deep">
                {anhangFehler}
              </p>
            ) : null}
            <span className="mt-2 block text-[0.75rem] leading-relaxed text-stone">
              Du kannst bis zu {DATEIEN_MAX} Fotos, Skizzen oder PDFs anhängen (JPG, PNG oder PDF, PDFs bis 2 MB). Ich
              prüfe vorab, ob sich deine Idee im Workshop umsetzen lässt. Du kannst sie mir auch per E-Mail an{" "}
              <a href={`mailto:${ANFRAGE_EMAIL}`} className={link}>
                {ANFRAGE_EMAIL}
              </a>{" "}
              schicken oder einfach mitbringen.
            </span>
          </div>
        ) : null}

        {/* Sonstiges */}
        <label className="mt-5 block">
          <span className={label}>Sonstiges (optional)</span>
          <textarea
            rows={2}
            value={sonstiges}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setSonstiges(e.target.value)}
            placeholder="Möchtest du mir noch etwas mitteilen?"
            className={`${feld} resize-none`}
          />
        </label>

        {/* Zusammenfassung */}
        <div className="mt-7 border-t border-line pt-5">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.92rem]">
            <dt className="text-stone">Termin</dt>
            <dd className="text-right text-ink">{datum ? `${datumKurz(datum)}${zeit ? `, ${zeit} Uhr` : ""}` : "–"}</dd>
            <dt className="text-stone">{workshop.name}</dt>
            <dd className="text-right text-ink">
              {personen === 1
                ? `allein · ${euro(preis!.workshop)}`
                : personen === 2
                  ? `zu zweit · 2 × ${euro(preis!.proPerson)}`
                  : "–"}
            </dd>
            {snack ? (
              <>
                <dt className="text-stone">{SNACK.titel}</dt>
                <dd className="text-right text-ink">
                  {personen === 2 ? `2 × ${euro(SNACK.proPerson)}` : euro(SNACK.proPerson)}
                </dd>
              </>
            ) : null}
            <dt className="font-display text-lg text-ink">Gesamt</dt>
            <dd className="text-right font-display text-lg text-ink">{preis ? euro(preis.gesamt) : "–"}</dd>
          </dl>
          <p className="mt-2 text-[0.72rem] leading-relaxed text-stone">
            Endpreis inkl. {workshop.inklusive}. Gemäß §&nbsp;19 UStG wird keine Umsatzsteuer berechnet.
          </p>
        </div>

        {/* Zustimmung */}
        <label className="mt-5 flex cursor-pointer items-start gap-3 text-[0.82rem] leading-relaxed text-stone">
          <input
            type="checkbox"
            checked={zustimmung}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setZustimmung(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-[#211c17]"
          />
          <span>
            Ich habe die{" "}
            <a href={BEDINGUNGEN_LINK} target="_blank" rel="noopener" className={link}>
              Teilnahmebedingungen
            </a>{" "}
            (inkl. Zahlung, Stornierung und Sicherheitshinweisen) und die{" "}
            <a href="/datenschutz" target="_blank" rel="noopener" className={link}>
              Datenschutzhinweise
            </a>{" "}
            gelesen und bin einverstanden.
          </span>
        </label>

        {fehler.length ? (
          <div ref={fehlerRef} role="alert" className="mt-5 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] text-ink">
            <ul className="space-y-1">
              {fehler.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {status === "error" ? (
          <div role="alert" className="mt-5 border-l-2 border-cognac bg-sand/60 px-4 py-3 text-[0.85rem] leading-relaxed text-ink">
            <p>{meldung}</p>
            <a href={mailtoAnfrage()} className={`mt-2 inline-block ${link}`}>
              Anfrage stattdessen per E-Mail senden
            </a>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-6 inline-flex w-full items-center justify-center gap-3 bg-ink px-8 py-4 text-[0.74rem] uppercase tracking-eyebrow text-cream transition-colors duration-300 hover:bg-espresso disabled:opacity-60 sm:w-auto"
        >
          {status === "loading" ? "Wird gesendet …" : "Termin anfragen"}
          <span aria-hidden="true">→</span>
        </button>
        <p className="mt-3 text-[0.78rem] leading-relaxed text-stone">
          Noch keine Zahlung nötig. Fest ist dein Termin erst mit meiner Bestätigung per E-Mail – meist innerhalb
          von 2 Tagen.
        </p>
      </div>
    </form>
  );
}

function Pfeil({ richtung }: { richtung: "links" | "rechts" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4">
      <path d={richtung === "links" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
    </svg>
  );
}
