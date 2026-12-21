import { NextResponse, type NextRequest } from "next/server";
import { ERLAUBTE_HOSTS, KOPIE_HINWEIS, istErlaubterHost } from "@/lib/schutz";

/*
  SCHUTZ GEGEN KOPIEN (Erklärung in lib/schutz.ts)
  - Abruf über Cloudflare → Hinweisseite mit Link zur echten Website (403)
  - Aufruf unter fremder Adresse → Umleitung auf www.loefflersoul.de
*/
export function middleware(request: NextRequest) {
  const h = request.headers;

  // Unsere Domain läuft direkt über Vercel. Diese Angaben setzt nur Cloudflare,
  // wenn es eine Seite für jemand anderen abruft (z. B. loefflersoul.live).
  const ueberCloudflare =
    h.has("cf-worker") ||
    h.has("cf-ray") ||
    h.has("cf-connecting-ip") ||
    /cloudflare/i.test(h.get("cdn-loop") ?? "");

  if (ueberCloudflare) {
    return new NextResponse(KOPIE_HINWEIS, {
      status: 403,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex",
      },
    });
  }

  const host = (h.get("x-forwarded-host") ?? h.get("host") ?? "").split(",")[0].trim().toLowerCase().replace(/:\d+$/, "");
  if (host && !istErlaubterHost(host)) {
    const ziel = new URL(request.nextUrl.pathname + request.nextUrl.search, `https://${ERLAUBTE_HOSTS[0]}`);
    return NextResponse.redirect(ziel, 308);
  }

  return NextResponse.next();
}

export const config = {
  // Alle Seiten und Schnittstellen – Bilder, Schriften und Skripte nicht (spart Aufrufe)
  matcher: ["/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:jpg|jpeg|png|svg|ico|webp|woff2?)$).*)"],
};
