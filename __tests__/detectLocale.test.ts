import { detectLocale, isRTL, localeFromPathname } from "../lib/detectLocale";
import { NextRequest } from "next/server";

function makeRequest(acceptLanguage: string) {
  return new NextRequest("http://localhost:3000/", {
    headers: { "accept-language": acceptLanguage },
  });
}

describe("detectLocale", () => {
  it("returns best matching supported locale", () => {
    expect(detectLocale(makeRequest("es-MX,es;q=0.9"))).toBe("es");
  });

  it("falls back to default when no match", () => {
    expect(detectLocale(makeRequest("ja,zh;q=0.9"))).toBe("en");
  });

  it("handles empty accept-language header", () => {
    expect(detectLocale(makeRequest(""))).toBe("en");
  });
});

describe("isRTL", () => {
  it("returns true for ar", () => expect(isRTL("ar")).toBe(true));
  it("returns false for en", () => expect(isRTL("en")).toBe(false));
});

describe("localeFromPathname", () => {
  it("extracts locale from path", () => expect(localeFromPathname("/fr/about")).toBe("fr"));
  it("returns null for unknown segment", () => expect(localeFromPathname("/about")).toBeNull());
});
