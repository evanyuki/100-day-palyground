import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isValidLocale, LOCALE_COOKIE, LOCALES } from "@/data/site";

function detectPreferredLocale(request: NextRequest): "zh" | "en" {
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  const acceptLang = request.headers.get("accept-language")?.toLowerCase() ?? "";
  if (acceptLang.includes("zh")) {
    return "zh";
  }
  if (acceptLang.includes("en")) {
    return "en";
  }

  return DEFAULT_LOCALE;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets, API routes, Next internals, sitemap, robots, and metadata image routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/games") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/favicon.ico" ||
    pathname === "/icon" ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Already has a valid locale prefix (/zh or /en)
  const firstSegment = pathname.split("/")[1];
  if (LOCALES.includes(firstSegment as "zh" | "en")) {
    const response = NextResponse.next();
    response.headers.set("x-arcade-locale", firstSegment);
    return response;
  }

  // Redirect root or unlocalized paths (e.g. / or /play/pokequiz) to localized URL for SEO
  const locale = detectPreferredLocale(request);
  const targetUrl = request.nextUrl.clone();
  targetUrl.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return NextResponse.redirect(targetUrl, 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon|apple-icon|games/|.*\\..*).*)"],
};
