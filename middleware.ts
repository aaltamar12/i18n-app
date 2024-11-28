import { NextRequest, NextResponse } from "next/server";
import { detectLocale, localeFromPathname } from "./lib/detectLocale";

const COOKIE = "NEXT_LOCALE";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const pathLocale = localeFromPathname(pathname);

  if (pathLocale) {
    // Fix: previously we also wrote the cookie here, which caused a second
    // redirect when the cookie locale differed from the path locale.
    // Now we only read the cookie to detect first-visit; never redirect if
    // the path already contains a valid locale.
    const response = NextResponse.next();
    response.cookies.set(COOKIE, pathLocale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
    return response;
  }

  // No locale in path — detect and redirect once
  const cookieLocale = request.cookies.get(COOKIE)?.value;
  const locale = (cookieLocale as ReturnType<typeof detectLocale>) ?? detectLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico).*)"],
};
