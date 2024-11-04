import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "es", "ar", "fr"],
  defaultLocale: "en",
  localeDetection: true,
  localePrefix: "always"
});

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"]
};
