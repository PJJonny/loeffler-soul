/*
  SCHUTZ GEGEN KOPIEN DER WEBSITE
  -------------------------------
  Im Dezember 2026 ist unter loefflersoul.live eine fremde Live-Kopie der
  Website aufgetaucht: Ein Server hinter Cloudflare holt jede Seite von
  www.loefflersoul.de und ersetzt dabei „loefflersoul.de“ durch seine eigene
  Adresse (auch E-Mail und Shop-Links). Zwei Schutzschichten:

  1. middleware.ts (auf dem Server): Abrufe, die über Cloudflare kommen
     (unsere Domain läuft direkt über Vercel, nie über Cloudflare), bekommen
     eine kurze Seite mit dem Link zur echten Website statt des Inhalts.
     Aufrufe unter einer fremden Adresse werden auf www.loefflersoul.de
     umgeleitet.
  2. KOPIE_UMLEITEN (im Browser): Wird die Seite trotzdem unter einer
     fremden Adresse angezeigt, leitet sie Besucher und Google sofort auf
     www.loefflersoul.de um.

  Die echte Adresse steht in beiden Fällen verschlüsselt bzw. als
  HTML-Zeichen im Code – sonst würde die Kopie sie beim Ersetzen mit
  austauschen.

  WICHTIG: Wird die Domain einmal über Cloudflare geleitet (orangene Wolke
  in Cloudflare-DNS), muss die Cloudflare-Prüfung in middleware.ts raus –
  sonst sperrt sich die Website selbst aus.
*/

/** Adressen, unter denen die Website angezeigt werden darf (Vorschauen auf *.vercel.app und lokal zusätzlich) */
export const ERLAUBTE_HOSTS = ["www.loefflersoul.de", "loefflersoul.de"];

export function istErlaubterHost(host: string) {
  return (
    ERLAUBTE_HOSTS.includes(host) ||
    host.endsWith(".vercel.app") ||
    host === "localhost" ||
    host === "127.0.0.1"
  );
}

/**
 * Läuft als erstes Skript im Browser. "d3d3LmxvZWZmbGVyc291bC5kZQ==" ist
 * www.loefflersoul.de in Base64 – so findet die Kopie die Adresse nicht.
 */
export const KOPIE_UMLEITEN = `(function(){try{var e=atob("d3d3LmxvZWZmbGVyc291bC5kZQ=="),h=location.hostname;if(h===e||h===e.slice(4)||h==="localhost"||h==="127.0.0.1"||/\\.vercel\\.app$/.test(h))return;location.replace("https://"+e+location.pathname+location.search+location.hash)}catch(x){}})();`;

/** Kurze Seite für Abrufe über eine Kopie – die Adresse als HTML-Zeichen (&#46; = Punkt) */
export const KOPIE_HINWEIS = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>LOEFFLER SOUL</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f3eee5;color:#211c17;font-family:Georgia,serif;text-align:center;padding:2rem;box-sizing:border-box"><div><p style="font-size:1.5rem;letter-spacing:.15em">LOEFFLER SOUL</p><p style="font-family:system-ui,sans-serif;line-height:1.6">Diese Adresse ist nicht die Website von LOEFFLER SOUL.<br>Die echte Website findest du unter</p><p style="font-size:1.2rem"><a href="https://www&#46;loefflersoul&#46;de/" style="color:#7a4a26">www&#46;loefflersoul&#46;de</a></p></div></body></html>`;
