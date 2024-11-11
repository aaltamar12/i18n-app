"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

const LOCALES = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "fr", label: "Français", flag: "🇫🇷" }
];

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border hover:bg-accent">
        <span>{LOCALES.find(l => l.code === locale)?.flag}</span>
        <span className="text-sm font-medium">{locale.toUpperCase()}</span>
      </button>
      <div className="absolute right-0 mt-1 w-40 bg-popover border rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
        {LOCALES.map(l => (
          <button key={l.code} onClick={() => switchLocale(l.code)}
            className={`w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent ${l.code === locale ? "font-semibold" : ""}`}>
            <span>{l.flag}</span>
            <span>{l.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
