# Multi-language App — Next.js + next-intl

Internationalized Next.js app with locale routing, type-safe translations, RTL support, and SEO.

## Supported Locales
- `en` — English (default)
- `es` — Spanish
- `ar` — Arabic (RTL)
- `fr` — French

## URL Structure
- `/en/dashboard`
- `/es/dashboard`
- `/ar/dashboard` (RTL layout)

## Features
- Locale detection from browser/cookie
- Type-safe translations with ICU message format
- Pluralization, date/number formatting
- SEO: hreflang + canonical

## Setup
```bash
npm install && npm run dev
```
