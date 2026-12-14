import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LANG_COOKIE, LANG_COOKIE_MAX_AGE, isLang } from "@/lib/i18n/config";

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/api/tracking/config") {
    const accept = request.headers.get("accept") || "";
    if (accept.includes("text/html")) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // `?lang=fr` picks the language, so ads and shared links can open in it.
  const lang = request.nextUrl.searchParams.get("lang");
  if (!isLang(lang)) return NextResponse.next();

  // Also on the request, so this first render is already translated.
  request.cookies.set(LANG_COOKIE, lang);
  const response = NextResponse.next({ request: { headers: request.headers } });
  response.cookies.set(LANG_COOKIE, lang, {
    path: "/",
    maxAge: LANG_COOKIE_MAX_AGE,
    sameSite: "lax",
  });
  return response;
}

export const config = {
  matcher: [
    "/api/tracking/config",
    {
      source: "/((?!api|_next).*)",
      has: [{ type: "query", key: "lang" }],
    },
  ],
};
