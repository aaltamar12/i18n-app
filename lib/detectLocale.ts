import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { NextRequest } from "next/server";

const SUPPORTED = ["en", "es", "ar", "fr"] as const;
const DEFAULT = "en" as const;

export type Locale = (typeof SUPPORTED)[number];

export function detectLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const headers = { "accept-language": acceptLanguage };
  const languages = new Negotiator({ headers }).languages();

  try {
    const matched = match(languages, [...SUPPORTED], DEFAULT) as Locale;
    return matched;
  } catch {
    return DEFAULT;
  }
}

export function isRTL(locale: Locale): boolean {
  return locale === "ar";
}

export function localeFromPathname(pathname: string): Locale | null {
  const segment = pathname.split("/")[1];
  return (SUPPORTED as readonly string[]).includes(segment)
    ? (segment as Locale)
    : null;
}
