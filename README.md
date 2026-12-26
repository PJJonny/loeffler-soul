# LOEFFLER SOUL — Landingpage

Handgefertigte Landingpage für die Marke LOEFFLER SOUL.
Gebaut mit **Next.js 14 (App Router) · TypeScript · Tailwind CSS**.
Ohne Backend, ohne externe UI-Bibliotheken — direkt auf Vercel deploybar.

---

## 1. Lokal starten

Du brauchst **Node.js 18.17 oder neuer**. Prüfen mit `node -v`.

```bash
npm install      # Pakete installieren (einmalig)
npm run dev      # Entwicklungsserver starten
```

Danach im Browser öffnen: <http://localhost:3000>

Weitere Befehle:

```bash
npm run build    # Produktions-Build erzeugen
npm run start    # Produktions-Build lokal testen
```

> Hinweis: Beim ersten `npm run dev` / `npm run build` lädt Next.js die
> Schriften **Fraunces** und **Hanken Grotesk** automatisch von Google.
> Dafür ist beim Build eine Internetverbindung nötig — auf Vercel läuft das
> ohne dein Zutun.

---

## 2. Bilder & Logo einfügen

Alle Bilder liegen im Ordner **`/public`**. Du musst nichts im Code ändern —
**ersetze einfach die Dateien durch neue Fotos und behalte die Dateinamen
bei.** Jedes Foto lässt sich auf der Seite anklicken und groß ansehen
(Großansicht, `components/Lightbox.tsx`). Hat ein neues Foto andere Pixelmaße,
im jeweiligen Abschnitt `width`/`height` anpassen (sonst stimmt nur das
Seitenverhältnis in der Großansicht nicht ganz).

### Welches Foto gehört wohin?

| Datei in `/public`   | Bereich der Seite              | Empfohlenes Format | Empfohlenes Foto                              |
| -------------------- | ------------------------------ | ------------------ | --------------------------------------------- |
| `hero.jpg`           | Großes Bild ganz oben (Hero)   | Hochformat ~3:4    | Tasche am Körper getragen, Motiv mittig (Tablets zeigen einen Querformat-Ausschnitt) |
| `sling-beige.jpg`    | Kollektion: Karte „Kompakt"    | Querformat 4:3     | Freigestelltes Produktfoto auf Creme          |
| `sling-braun.jpg`    | Kollektion: Karte „Standard"   | Querformat 4:3     | Freigestelltes Produktfoto auf Creme          |
| `kenia.jpg`          | Geschichte                     | Hochformat ~4:5    | Foto zur Gründungsgeschichte                  |
| `entwurf-*.jpg`      | Neue Entwürfe („Aus dem Atelier“) | Quadrat 1:1     | Entwurfsbild je neuem Modell                  |
| `getragen-mann-see.jpg`, `getragen-see-bank.jpg`, `getragen-ruecken.jpg`, `getragen-huefte.jpg` | Getragen (Galerie) | Hochformat 3:4 | Tasche am Körper, Männer und Frauen |
| `detail-praegung.jpg`, `detail-gurt.jpg`, `detail-innen.jpg` | Materialien: Details | Querformat 4:3 | Nahaufnahmen von Prägung, Gurtansatz, Innenleben (Fotos aus dem Shop) |
| `og-image.jpg`       | Vorschaubild beim Teilen       | Querformat 1200×630| Stärkstes Produktfoto (wird bei Links gezeigt)|

So gehst du vor:

1. Foto passend zuschneiden (siehe Format oben).
2. Als `.jpg` exportieren und **exakt** so benennen wie in der Tabelle.
3. Die gleichnamige Datei in `/public` überschreiben.
4. Seite neu laden — fertig.

> Nicht mehr verwendet (können im Repository gelöscht werden):
> `getragen-see.jpg`, `getragen.jpg`, `getragen-wiese.jpg`, `getragen2.jpg`,
> `innen.jpg`, `futter.jpg`, `segel.jpg`, `farben.jpg`, `groessen.jpg`,
> `kollektion-gruppe.jpg`, `kompakt-deck2.jpg`, `kompakt-deck3.jpg`, `luna.jpg`,
> `produkt-front.jpg` sowie – falls schon hochgeladen – `getragen-brust.jpg` und
> `detail-karabiner.jpg`.

> Tipp: Halte die JPGs unter ~300 KB (Breite max. 1600 px), das hält die
> Seite schnell. Tools wie <https://squoosh.app> komprimieren ohne sichtbaren
> Qualitätsverlust.

### Logo

Im Header und Footer wird standardmäßig eine **schlanke Flammen-Grafik als
Inline-SVG** plus der Schriftzug „LOEFFLER SOUL" gezeigt. Vorteil: gestochen
scharf in jeder Größe und passt sich hell/dunkel automatisch an — kein weißer
Kasten um ein Logo-Bild.

Willst du dein eigenes Logo-Bild verwenden:

1. Exportiere dein Logo mit **transparentem Hintergrund** als PNG oder SVG
   (das mitgelieferte Logo ist schwarz auf weiß — auf cremefarbenem/dunklem
   Grund bräuchtest du je eine helle und eine dunkle Variante).
2. Lege es als `/public/logo.png` ab.
3. Öffne `components/Logo.tsx` — oben im Datei-Kommentar steht der fertige
   Code-Schnipsel zum Einkleben.

### Favicon

Das Browser-Tab-Icon liegt als `/public/favicon.ico`, `/public/icon.png` und
`/public/apple-touch-icon.png` bereit (Cognac-Flamme auf Creme). Zum Ändern
einfach diese Dateien überschreiben.

---

## 3. Kontaktformular verbinden (Web3Forms)

Das Formular funktioniert **ohne eigenen Server**. Empfohlen ist **Web3Forms**
(kostenlos, anfängerfreundlich). Anfragen landen automatisch in deinem
E-Mail-Postfach.

1. Auf <https://web3forms.com> die Empfängeradresse eingeben – der
   **Access Key** kommt per E-Mail an genau diese Adresse. Web3Forms schickt
   alle Formulare an die Adresse, für die der Schlüssel angelegt wurde.
   Der Schlüssel im Projekt gehört zu **loefflersoul@gmail.com**.
2. Den **Access Key** kopieren (nur nötig, wenn du ihn wechseln willst).
3. Im Projekt eine Datei **`.env.local`** anlegen (neben `package.json`) mit:

   ```bash
   NEXT_PUBLIC_WEB3FORMS_KEY=dein-access-key-hier
   ```

4. Entwicklungsserver neu starten (`npm run dev`). Fertig — Anfragen kommen
   per E-Mail an.

> Ohne `.env.local` gilt der Schlüssel in `lib/formular.ts`. Dort steht der
> Versand für beide Formulare (Kontakt und Workshop-Anfrage) – beide kommen
> bei loefflersoul@gmail.com an.

**Auf Vercel:** den Key dort unter *Settings → Environment Variables*
eintragen (Name `NEXT_PUBLIC_WEB3FORMS_KEY`), siehe Abschnitt 4.

### Alternative: Formspree

Falls du lieber Formspree nutzt:

1. Konto auf <https://formspree.io>, neues Formular anlegen → du erhältst eine
   Endpunkt-URL wie `https://formspree.io/f/xxxxxx`.
2. In `lib/formular.ts` die `fetch`-Adresse in `sendeFormular` auf deine
   Formspree-URL ändern und im Body den Eintrag `access_key` weglassen.
   Das gilt dann für beide Formulare.

---

## 4. Auf Vercel deployen

1. **Code zu GitHub pushen** (oder GitLab/Bitbucket):

   ```bash
   git init
   git add .
   git commit -m "LOEFFLER SOUL Landingpage"
   git branch -M main
   git remote add origin https://github.com/DEIN-KONTO/loeffler-soul.git
   git push -u origin main
   ```

2. Auf <https://vercel.com> einloggen → **Add New… → Project** →
   dein Repository importieren. Vercel erkennt Next.js automatisch; alle
   Build-Einstellungen passen out of the box.

3. **Umgebungsvariable setzen:** unter *Settings → Environment Variables*
   `NEXT_PUBLIC_WEB3FORMS_KEY` mit deinem Access Key hinzufügen. Optional
   `CAL_API_KEY` für „ein Workshop pro Tag“ (siehe Abschnitt 7). Für die
   Workshop-Bewertungen: Datenbank und `BEWERTUNGEN_PASSWORT` (Abschnitt 8).

4. **Deploy** klicken. Nach wenigen Minuten ist die Seite unter einer
   `*.vercel.app`-Adresse live.

5. **Eigene Domain verbinden:** unter *Settings → Domains* `loefflersoul.de`
   hinzufügen und die angezeigten DNS-Einträge bei deinem Domain-Anbieter
   eintragen.

> Jeder neue `git push` löst automatisch ein neues Deployment aus.

---

## 5. Inhalte anpassen

| Was                         | Wo                                            |
| --------------------------- | --------------------------------------------- |
| Texte der Abschnitte        | jeweilige Datei in `components/`              |
| Signatur der Gründerin      | `components/Story.tsx`                        |
| Navigation / CTA            | `components/Header.tsx`                       |
| Shop- & Instagram-Links, Tracking | `lib/shop.ts`                           |
| „ab"-Preis der Kollektion   | `lib/shop.ts` (`AB_PREIS`)                    |
| Kollektion (Karten, Maße)   | `components/Collection.tsx`                   |
| Neue Entwürfe („Aus dem Atelier“) | `components/Innovation.tsx`             |
| Galerie „Getragen“          | `components/Worn.tsx`                         |
| Workshops (Seite, Preise, Buchung) | `lib/workshop.ts`, `components/workshop/` – siehe Abschnitt 7 |
| Großansicht der Fotos       | `components/Lightbox.tsx`                     |
| Instagram-Logo              | `components/InstagramIcon.tsx`                |
| Google: Titel, Beschreibung, Vorschaubild, strukturierte Daten | `lib/site.ts` |
| Farben & Schriften          | `app/globals.css` + `tailwind.config.ts`      |
| Impressum / Datenschutz     | `app/impressum/`, `app/datenschutz/`          |

> **Rechtstexte aktuell halten:** Impressum und Datenschutz sind ausgefüllt.
> Ändert sich etwas (Anschrift, Mitarbeitende, Umsatzsteuer-Status), dort und
> im Shop anpassen.

### Wenn weitere Hände mitfertigen

Heute fertigt Alina jede Tasche selbst. Das sagt die Seite auch, aber bewusst
nur an **zwei Stellen**. Alle anderen Aussagen („von Hand gefertigt“, „am
Bodensee“, „kleine Chargen“, „Unikat“) bleiben wahr, solange in Handarbeit in
der Region gefertigt wird. An dem Tag, an dem jemand anderes mitfertigt (Team
oder Partnerwerkstatt), diese beiden Stellen anpassen:

| Stelle | Heute | Dann |
| ------ | ----- | ---- |
| `components/Craft.tsx`, Satz unter den sechs Schritten | „Jede Tasche fertigt Alina Loeffler selbst …“ | z. B. „Gefertigt in Handarbeit am Bodensee – von Alina Loeffler und ihrem Team.“ |
| `components/Craft.tsx`, Überschrift | „Sechs bis acht Stunden, ein Paar Hände.“ | Bleibt, wenn weiterhin jede Tasche komplett von einer Person gefertigt wird – sonst „Sechs bis acht Stunden reine Handarbeit.“ |

Außerdem:

- Schritt 06 („bevor sie das Atelier verlässt“) stimmt, solange Endkontrolle
  und Versand bei euch bleiben.
- Shop-Texte und Instagram auf gleichlautende Aussagen durchsehen.
- Wird die Kleinunternehmergrenze überschritten: Hinweis „§ 19 UStG“ in
  `components/Collection.tsx` und im Shop entfernen, Preisangaben prüfen.

---

## 6. Google & Tracking

**Suchmaschinen.** Titel, Beschreibung, Vorschaubild und strukturierte Daten
stehen zentral in `lib/site.ts`. Die Seite liefert automatisch
`/robots.txt` und `/sitemap.xml` aus. Impressum und Datenschutz sind für
Besucher erreichbar, aber bewusst nicht in Google (noindex).

Einmalig in der [Google Search Console](https://search.google.com/search-console):

1. Property-Typ **Domain** wählen, `loefflersoul.de` eintragen und per
   DNS-Eintrag (TXT) beim Domain-Anbieter bestätigen. Das deckt Website
   *und* Shop ab.
2. Unter *Sitemaps* `https://www.loefflersoul.de/sitemap.xml` und
   `https://shop.loefflersoul.de/sitemap.xml` einreichen.

**Tracking (UTM).** Jeder Link von der Website in den Shop trägt
`utm_source=loefflersoul.de` und mit `utm_content` die Stelle, an der
geklickt wurde (z. B. `hero-button`, `kollektion-kompakt`). In Shopify
erscheinen diese Besuche unter der Quelle „loefflersoul.de". Alle Links
entstehen in `lib/shop.ts` (`SHOP_LINKS`).

---

### Schutz gegen Kopien der Website

Unter `loefflersoul.live` lief eine fremde Live-Kopie der Website (sie ersetzt
`loefflersoul.de` überall durch ihre eigene Adresse, auch E-Mail und
Shop-Links). Dagegen schützen `middleware.ts` und `lib/schutz.ts`:

- Abrufe über Cloudflare bekommen nur eine Hinweisseite mit dem Link zu
  www.loefflersoul.de; Aufrufe unter fremder Adresse werden dorthin umgeleitet.
- Wird die Seite trotzdem unter fremder Adresse angezeigt, leitet sie im
  Browser sofort auf www.loefflersoul.de um.

**Wichtig:** Die Domain läuft direkt über Vercel. Würde sie einmal über
Cloudflare geleitet, muss die Cloudflare-Prüfung in `middleware.ts` raus.
Kommt eine weitere eigene Domain dazu, in `lib/schutz.ts` bei
`ERLAUBTE_HOSTS` eintragen (sonst wird sie auf www.loefflersoul.de umgeleitet).

## 7. Workshops & cal.com

**`/workshops`** ist die Übersicht: allgemeine Infos (Einstieg, „So läuft ein
Workshop ab“, „Gut zu wissen“, Fragen), die **Auswahl der Workshops** als
Karten und **alle Bewertungen**. Jeder buchbare Workshop hat seine eigene
Seite mit Preisen und Buchung: **`/workshops/portemonnaie`** und
**`/workshops/accessoires`**. Alte Links wie `/workshops#buchen` führen
automatisch zur Portemonnaie-Seite. **Mindestalter 18 Jahre** für alle
Workshops (`MINDESTALTER` in `lib/workshop.ts`).

| Was | Wo |
| --- | --- |
| Workshop-Arten (Name, Dauer, Preise, Startzeiten, cal.com), Snack-Brett, Ruhetag, Zahlung, Storno | `lib/workshop.ts` |
| Übersicht `/workshops` | `app/workshops/page.tsx`, `components/workshop/WorkshopUebersicht.tsx` |
| Portemonnaie-Seite | `app/workshops/portemonnaie/page.tsx`, `components/workshop/WorkshopSeite.tsx` |
| Accessoire-Seite | `app/workshops/accessoires/page.tsx`, `components/workshop/AccessoireSeite.tsx`; Accessoire-Arten der Galerie: `ACCESSOIRE_ARTEN` in `lib/workshop.ts` |
| Buchungsformular (für jede Workshop-Art) | `components/workshop/WorkshopBuchung.tsx` |
| Anbindung an cal.com (freie Termine, Buchung) | `lib/calcom.ts`, `app/api/workshop/termine`, `app/api/workshop/buchen` |
| Teilnahmebedingungen | `app/workshops/teilnahmebedingungen/page.tsx` |
| Hinweis auf der Startseite | `components/WorkshopTeaser.tsx` |
| Fotos | `public/workshop-hero.jpg` (zugeklappt, 3:4), Galerie: `workshop-karten.jpg`, `workshop-offen.jpg`, `workshop-innen.jpg` (je 3:2), `workshop-naht.jpg` (Detail, 3:4); Vorschaubild beim Teilen: `workshop-og.jpg` (1200 × 630). |

**Portemonnaie:** ca. 5 Stunden (je nach Modell), allein 249 €, zu zweit
149 € pro Person (298 €). Start dienstags bis freitags um 14 oder 15 Uhr,
samstags und sonntags um 11, 12, 13, 14 oder 15 Uhr. Montags keine Workshops
(`RUHETAGE` in `lib/workshop.ts`). Getränke sind inklusive; das
**Snack-Brett** wird bei der Buchung optional dazugewählt: 25 € pro Person
(zu zweit 50 €), `SNACK` in `lib/workshop.ts`. Nur wer es wählt, sieht das
Feld „Unverträglichkeiten“.

**Accessoire-Workshop:** ca. 2 Stunden, allein 109 €, zu zweit 59 € pro
Person (118 €). Start dienstags bis freitags zwischen 14 und 17 Uhr,
samstags und sonntags zwischen 11 und 17 Uhr. Kleine Accessoires nach Wahl;
eigene Ideen per optionalem Feld „Eigene Idee“ im Buchungsformular (mit
bis zu 3 Dateien: JPG, PNG oder PDF bis 2 MB; Fotos werden im Browser
verkleinert) oder per E-Mail. Die Dateien liegen in der Upstash-Datenbank
(`lib/ideen-speicher.ts`); in den Notizen der Buchung in cal.com steht je
Datei ein Link (`/api/workshop/idee?k=…`). 30 Tage nach dem Workshop werden
sie automatisch gelöscht. Kein Snack-Brett. **Fotos:** Bis
eigene Fotos da sind, zeigt die Seite Zeichnungen (`components/workshop/Skizzen.tsx`).
Fotos (Hochformat 4:5) nach `/public` legen und bei `ACCESSOIRE_ARTEN` als
`foto` eintragen; das große Bild oben bei `HERO_FOTO` in
`components/workshop/AccessoireSeite.tsx` (3:4).

**Wie viele Workshops pro Tag?** Grundsätzlich einer. Ausnahme: Samstags und
sonntags dürfen **zwei Accessoire-Workshops** stattfinden, mit mindestens
**1 Stunde Pause** dazwischen (`maxAmWochenende`, `PAUSE_MINUTEN` in
`lib/workshop.ts`). Ist an einem Tag ein Portemonnaie-Workshop gebucht, ist
der Tag voll – und umgekehrt. Die Website kann das nur mit dem
**cal.com-API-Schlüssel** (`CAL_API_KEY`, siehe unten) prüfen; sobald der
Accessoire-Workshop buchbar wird, ist er deshalb nötig. Im
Accessoire-Termintyp bei cal.com außerdem „Puffer vor“ und „Puffer nach dem
Termin“ je **60 Minuten** einstellen und „Buchungshäufigkeit begrenzen“
auf **2 pro Tag** (Einstellungen siehe unten). Weil es zwei buchbare
Workshops gibt, fragt das Bewertungsformular, welcher Workshop es war.

Mehr als zwei Personen passen nicht ins Atelier – Gruppen fragen über das
Kontaktformular der Startseite an (`KONTAKT_WORKSHOP_LINK`).

### Buchung: eigenes Formular mit Live-Terminen aus cal.com

Gebucht wird über das Formular auf der Seite des Workshops: Tag, Startzeit,
allein oder zu zweit (bei zwei Personen beide Namen), E-Mail, Snack-Brett
(optional, dann mit Unverträglichkeiten/vegan), Zahlung und Sonstiges.

- **Freie Termine kommen live aus cal.com** (Termintyp
  **https://cal.com/alina-loeffler/workshop** für das Portemonnaie, in
  `lib/workshop.ts` als `calLink` der Workshop-Art). cal.com ist mit Alinas Google Kalender verbunden: Im Formular
  sind nur Tage und Uhrzeiten wählbar, die dort frei sind.
- **Jede Anfrage wird direkt in cal.com eingetragen.** cal.com prüft dabei
  noch einmal, ob der Termin frei ist – ein vergebener Termin lässt sich nicht
  noch einmal buchen. War jemand schneller, sagt das Formular Bescheid, lädt
  die freien Termine neu, und die übrigen Angaben bleiben stehen.
- Alle Angaben aus dem Formular stehen in cal.com in den **Notizen** der
  Buchung (Workshop, Personen, Snack-Brett, Gesamtpreis, Namen, Zahlung,
  Unverträglichkeiten, Sonstiges).
  cal.com schickt der Kundin eine Eingangsbestätigung und Alina eine E-Mail
  zum Annehmen oder Ablehnen. Erst mit dem Annehmen ist der Termin fest.
- Technisch fragt die Website cal.com über eigene Schnittstellen ab
  (`app/api/workshop/termine`, `app/api/workshop/buchen`, Code in
  `lib/calcom.ts`). Besucher haben keinen direkten Kontakt zu cal.com; ihre
  Daten gehen erst beim Absenden dorthin. Ein Einwilligungs-Hinweis vorab ist
  deshalb nicht nötig.
- **Verbindung prüfen:** Nach dem Hochladen
  `www.loefflersoul.de/api/workshop/termine` im Browser öffnen. Dort stehen
  die freien Termine der nächsten 60 Tage, z. B.
  `{"tage":{"2026-11-05":[{"zeit":"11:00",…}]}}`. Steht dort ein Fehler: in
  Vercel unter **Logs** nach „[workshop]“ suchen.
- **Teilnahmebedingungen:** eigene Seite `/workshops/teilnahmebedingungen`
  (`app/workshops/teilnahmebedingungen/page.tsx`), verlinkt im Formular, in
  den Fragen und im Footer. Preise, Zahlung, Storno und Sicherheit kommen aus
  `lib/workshop.ts`.
- **Datenschutz:** `app/datenschutz/page.tsx` enthält Abschnitte zu cal.com,
  Google Kalender und zu Angaben über Unverträglichkeiten. Sie schalten sich
  automatisch passend zu `CAL_LINK` um.
- Der Vertrag zur Auftragsverarbeitung mit cal.com ist laut cal.com Teil der
  Nutzungsbedingungen jedes Kontos (auch kostenlos); eine Kopie gibt es unter
  <https://cal.com/dpa>.

#### Einstellungen im cal.com-Termintyp „Workshop“ (Portemonnaie)

Wichtig, sonst passen die angebotenen Zeiten nicht zu den Texten der Website.
(Stand 2. November 2026 liefen noch die Standard-Einstellungen: Montag bis
Freitag, Start 9 und 13 Uhr, kein Mindestvorlauf, keine Tagesgrenze, buchbar
61 Tage im Voraus, „Zusätzliche Notizen“ ausgeblendet.)

1. Dauer **300 Minuten** (5 Stunden); Ort: „Mein Atelier in Konstanz am Münsterplatz –
   die genaue Adresse folgt mit der Bestätigung“.
2. Verfügbarkeit: eigener Zeitplan **Dienstag bis Freitag 14:00–20:00,
   Samstag und Sonntag 11:00–20:00** (letzter Start 15 Uhr + 5 Stunden).
   Montag ohne Zeiten.
3. Unter **Grenzen** (engl. „Limits“):
   - Zeitfenster-Intervall (engl. „Time-slot intervals“) **60 Minuten** →
     Start zur vollen Stunde
   - Mindestvorlauf **2 Tage**
   - Buchungshäufigkeit begrenzen: **1 pro Tag**
   - Zukünftige Buchungen begrenzen: **6 Monate**
4. Unter **Erweitert** (engl. „Advanced“): **„Bestätigung erforderlich“
   einschalten**. Die Option, dass unbestätigte Buchungen das Zeitfenster
   weiter blockieren, **eingeschaltet lassen** (Standard) – so hält eine
   offene Anfrage den Termin frei.
5. Buchungsfragen: **keine zusätzlichen Pflichtfragen anlegen** – die
   Website schickt alle Angaben in den Notizen. Falls Fragen aus einer
   früheren Anleitung schon angelegt sind (Personen, Zahlung, Zustimmung …):
   löschen oder auf „optional“ stellen, sonst lehnt cal.com die Anfragen von
   der Website ab. Das Feld **„Zusätzliche Notizen“ einblenden** (nicht
   ausgeblendet) – dort stehen Personen, Namen, Zahlung, Unverträglichkeiten
   und Sonstiges.

#### Einstellungen im cal.com-Termintyp „Accessoire-Workshop“

Termintyp mit der Adresse **cal.com/alina-loeffler/accessoire-workshop**
(in `lib/workshop.ts` als `calLink` bei `ACCESSOIRES`):

1. Dauer **120 Minuten**; Ort wie beim Portemonnaie.
2. Verfügbarkeit: eigener Zeitplan **Dienstag bis Freitag 14:00–19:00,
   Samstag und Sonntag 11:00–19:00** (letzter Start 17 Uhr + 2 Stunden).
   Montag ohne Zeiten.
3. Grenzen: Zeitfenster-Intervall **60 Minuten**, Mindestvorlauf **2 Tage**,
   Buchungshäufigkeit **2 pro Tag**, Puffer vor und nach dem Termin je
   **60 Minuten**, zukünftige Buchungen **6 Monate**.
4. Erweitert: **„Bestätigung erforderlich“** einschalten; keine
   Pflicht-Buchungsfragen; „Zusätzliche Notizen“ einblenden.

Ändern sich Preise oder Zeiten, beides anpassen: `lib/workshop.ts` **und**
die Einstellungen in cal.com. Zur Sicherheit zeigt die Website nur
Startzeiten aus `startzeiten` der Workshop-Art (werktags und Wochenende getrennt),
nie montags und frühestens in `VORLAUF_TAGE` Tagen – auch wenn cal.com mehr
anbietet. „Ein Workshop pro Tag“ gilt über alle Workshop-Arten hinweg.

#### Ein Workshop pro Tag – auch vor der Bestätigung (optional)

Eine offene Anfrage sperrt in cal.com nur die gleiche Uhrzeit. Die Grenze
„1 pro Tag“ zählt in cal.com erst bestätigte Buchungen. Bis Alina eine
Anfrage annimmt, könnte also am selben Tag noch eine zweite Anfrage zu einer
anderen Uhrzeit kommen (die sie dann ablehnt). Damit ein Tag schon mit der
Anfrage ganz belegt ist:

1. In cal.com unter **Einstellungen → Entwickler → API-Schlüssel** einen
   Schlüssel anlegen („Läuft nie ab“).
2. In Vercel unter **Settings → Environment Variables** die Variable
   `CAL_API_KEY` mit diesem Schlüssel anlegen und neu deployen.

Der Schlüssel bleibt auf dem Server und wird nur zum Lesen der Buchungen
benutzt. Ohne Schlüssel funktioniert alles andere genauso.

### Ausweichlösung: ohne cal.com

Wird `CAL_LINK` geleert (`""`), zeigt die Seite dasselbe Formular, aber mit
festen Regeln statt Live-Terminen: Startzeiten 11–17 Uhr (`STARTZEITEN`),
frühester Termin, Zeitraum und gesperrte Tage in `VORLAUF_TAGE`,
`BUCHBAR_MONATE` und `GESPERRTE_TAGE` (`lib/workshop.ts`). Die Anfrage kommt
dann nur per E-Mail an **loefflersoul@gmail.com** (über Web3Forms) – ohne
Abgleich mit dem Kalender.

Angaben zu Unverträglichkeiten sind Gesundheitsdaten: nur für die Snacks
nutzen und danach löschen – in beiden Varianten.

---

## 8. Workshop-Bewertungen

Teilnehmende bewerten den Workshop über **www.loefflersoul.de/bewerten** –
Link und QR-Code gibt Alina ihnen im oder nach dem Workshop (die Seite ist
nirgends verlinkt und nicht in Google). Drei kurze Schritte: Sterne (1–5),
Text mit bis zu 3 Fotos (optional), Name (Pflicht) mit der Wahl „anonym
veröffentlichen“ und Einwilligung. Fotos werden im Browser verkleinert
(längste Seite 1600 Pixel, JPEG, ohne Standortdaten) und in der Datenbank
gespeichert.

- **Freigabe:** Jede neue Bewertung wartet, bis Alina sie freigibt. Bei jeder
  neuen Bewertung kommt eine E-Mail an loefflersoul@gmail.com (über
  Web3Forms) mit dem Link zur Freigabe-Seite
  **www.loefflersoul.de/bewertungen/freigabe** (Passwort, siehe unten). Dort:
  Freigeben, Zurückziehen, Löschen – und für jedes Foto einzeln ein Häkchen
  „Veröffentlichen“ (anfangs aus). Ein Foto erscheint nur, wenn die Bewertung
  freigegeben **und** das Häkchen gesetzt ist.
- **Anzeige:** Freigegebene Bewertungen erscheinen nach spätestens einer
  Minute auf der Übersicht `/workshops` (`#bewertungen`) als Karten im Stil
  der Shop-Bewertungen (judge.me): Text, freigegebene Fotos, Sterne, Vorname
  bzw. „Anonym“ und der Workshop. Dazu oben unter der Überschrift
  „★★★★★ 4,8 · 5 Bewertungen“. **Ohne freigegebene Bewertung ist beides
  unsichtbar** – kein „Noch keine Bewertungen“.
- Der vollständige Name ist nur auf der Freigabe-Seite zu sehen, nie auf der
  Website.

### Einrichtung (einmalig)

1. **Datenbank anlegen:** In Vercel im Projekt auf **Storage → Create
   Database → Upstash for Redis** (kostenloser Tarif). Als Region
   **Frankfurt (eu-central-1)** wählen – so steht es in der
   Datenschutzerklärung. Mit dem Projekt verbinden; Vercel trägt die
   Zugangsdaten (`KV_REST_API_URL`, `KV_REST_API_TOKEN`) selbst ein.
2. **Passwort festlegen:** unter **Settings → Environment Variables**
   `BEWERTUNGEN_PASSWORT` (oder `BEWERTUNG_PASSWORT`) mit einem eigenen,
   langen Passwort anlegen. Die Datenbank-Zugangsdaten werden auch mit
   Vorsilbe erkannt (z. B. `WORKSHOP_KV_REST_API_URL`).
3. **Neu deployen** (Deployments → … → Redeploy).
4. **Test:** einmal selbst über www.loefflersoul.de/bewerten bewerten, auf der
   Freigabe-Seite anmelden, freigeben – nach einer Minute steht die Karte auf
   der Workshop-Seite. Danach den Test wieder löschen.

Der kostenlose Upstash-Tarif reicht bei Weitem (250 MB, 500.000 Befehle im
Monat; ein Foto belegt etwa 0,2–0,6 MB, Platz ist also für einige Hundert Fotos). Ohne Datenbank bleibt der Bereich auf der Workshop-Seite einfach
unsichtbar, und das Formular meldet beim Absenden einen Fehler mit
E-Mail-Ausweg.

### Link & QR-Code

- Link: **www.loefflersoul.de/bewerten**
- QR-Code im Ordner `druck/`: `qr-bewerten.png` (zum Drucken, 1312 × 1312
  Pixel) und `qr-bewerten.svg` (beliebig groß) – zeigt auf
  https://www.loefflersoul.de/bewerten. Nicht kleiner als etwa 2 × 2 cm drucken.

### Rechtliches

- Unter den Bewertungen steht, wie Alina die Echtheit prüft (Pflicht nach
  § 5b Abs. 3 UWG, Text in `lib/bewertungen.ts` → `ECHTHEIT_TEXT`). Daran
  halten: **alle echten Bewertungen veröffentlichen, positive wie negative.**
  Löschen nur bei Spam, Beleidigungen, wenn jemand nicht im Workshop war oder
  seine Einwilligung widerruft.
- Datenschutzerklärung: Abschnitt „Workshop-Bewertungen“ (Einwilligung,
  Upstash als Auftragsverarbeiter, Web3Forms für die E-Mail).
- Den Vertrag zur Auftragsverarbeitung stellt Upstash bereit
  (https://upstash.com/trust/dpa.pdf).

| Was | Datei |
| --- | --- |
| Texte, Sterne-Beschriftung, Echtheits-Hinweis | `lib/bewertungen.ts` |
| Speicherung (Upstash), Passwort-Prüfung | `lib/bewertungen-speicher.ts` |
| Schnittstellen | `app/api/bewertungen` (lesen/senden), `app/api/bewertungen/admin` (Freigabe), `app/api/bewertungen/foto` (freigegebene Fotos) |
| Formular `/bewerten` | `app/bewerten/page.tsx`, `components/bewertung/BewertungsFormular.tsx` |
| Freigabe-Seite | `app/bewertungen/freigabe/page.tsx`, `components/bewertung/Freigabe.tsx` |
| Anzeige auf der Workshop-Seite | `components/workshop/WorkshopBewertungen.tsx` |

---

## Projektstruktur

```
app/
  layout.tsx          Grundgerüst, Schriften, SEO/OG, strukturierte Daten
  page.tsx            Setzt alle Abschnitte zusammen
  globals.css         Designtokens (Farben), Basis-Styles, Animationen
  workshops/page.tsx  Workshop-Seite (/workshops)
  workshops/teilnahmebedingungen/page.tsx  Teilnahmebedingungen (noindex)
  api/workshop/       Schnittstellen: freie Termine + Buchung über cal.com
  api/bewertungen/    Schnittstellen: Bewertungen lesen, senden, freigeben
  bewerten/page.tsx   Bewertungsformular (Ziel von Link & QR-Code, noindex)
  bewertungen/freigabe/page.tsx  Freigabe der Bewertungen (Passwort, noindex)
  impressum/page.tsx  Impressum (noindex)
  datenschutz/page.tsx Datenschutz (noindex)
  robots.ts           Erzeugt /robots.txt
  sitemap.ts          Erzeugt /sitemap.xml
components/            Alle Seitenabschnitte (Header, Hero, … , Footer)
components/workshop/  Abschnitte, Buchung und Bewertungen der Workshop-Seite
components/bewertung/ Bewertungsformular, Freigabe, Sterne
lib/shop.ts           Shop- & Instagram-Links, Tracking, „ab"-Preis
lib/workshop.ts       Workshop: Preise, Personen, Startzeiten, Ablauf, Storno, cal.com-Link
lib/calcom.ts         Anbindung an cal.com (nur auf dem Server)
lib/bewertungen.ts    Workshop-Bewertungen: Texte und Regeln
lib/bewertungen-speicher.ts  Speicherung der Bewertungen (nur auf dem Server)
lib/formular.ts       Versand der Formulare (Web3Forms-Schlüssel)
lib/site.ts           Google-Angaben: Titel, Beschreibung, strukturierte Daten
public/               Bilder, Logo-Optionen, Favicon
```
