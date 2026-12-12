# i18n conventions (Kerala Lottery Results Today)

Languages: `en` (default, no URL prefix), `ml`, `ta`, `hi`, `te`, `kn`, `bn` (`/ml/...` etc., same English slugs).

## Routing

- Public pages live in `app/[lang]/...`. `proxy.ts` rewrites English URLs (`/karunya`) to `/en/karunya` internally. `/ml/karunya` is served as is, and `/en/...` 308-redirects to the root.
- The root layout `app/[lang]/layout.tsx` sets `<html lang>`, fonts, and an `<I18nProvider>` with the global namespaces (`common`, `nav`, `footer`, `widgets`, `ai`).
- `app/admin` has its own root layout (English). API routes, `sitemap.xml`, `feed.xml`, `robots`, `llms*.txt` stay at `app/`.
- Cache refresh: use `revalidatePageInAllLocales(path)` from `lib/i18n/revalidate.ts` for pages, never a bare `revalidatePath("/x")` (that path no longer matches a route).

## Files

| File | Use from | Purpose |
|---|---|---|
| `config.ts` | anywhere | `LOCALES`, `Locale`, `LOCALE_META` (nativeName, hreflang, bcp47, ogLocale), `SITE_URL` |
| `paths.ts` | anywhere | `localizePath(locale, "/karunya")`, `stripLocale`, `localizedUrl(locale, path)`, `buildLanguageAlternates(path)` |
| `format.ts` | anywhere | `formatMessage`, `formatIsoDate(locale, iso, opts)`, `formatWeekday`, `formatIstTime`, `formatNumber`, `intlLocale(locale)` (Western digits) |
| `lotteryNames.ts` | anywhere | `getLotteryName(locale, codeOrDrawCode, englishFallback)` |
| `server.ts` | **server only** | `resolveLocale(params)`, `getT(locale, ns)`, `getMessages(locale, [ns…])` |
| `metadata.ts` | **server only** | `buildPageMetadata({ locale, path, title, description, robots?, openGraph?, … })` |
| `client.tsx` | client | `I18nProvider`, `useLocale()`, `useT(ns)`, `useLocalizePath()`, `usePathWithoutLocale()`, `useLocalizedRouter()` |
| `messages/<ns>.ts` | registry only | one namespace, all 7 languages, via `defineMessages({ en: {...}, ml: {...}, … })` |
| `components/i18n/LocaleLink.tsx` | anywhere | drop-in `next/link` that keeps the current language |
| `components/i18n/LanguageSwitcher.tsx` | client | header dropdown (`default`) and drawer list (`LanguageLinkList`) |

## Messages

- Flat keys, camelCase, values are plain strings. Placeholders use `{name}` (`"Updated {time}"`). No functions: the strings are passed to client components.
- `en` is the source of truth. Every language must have exactly the same keys (otherwise `tsc` fails).
- Reuse `common` keys (prize tiers `prize1st` … `prize9th`, `prizeConsolation`, `live`, `resultOut`, `viewFullResult`, `share`, `loading`, …) instead of repeating them.
- Never translate ticket numbers (`KD 465734`), draw codes (`KR-779`), series letters, ₹ amounts written as numbers, URLs, the brand name in the logo image, or `PDF`, `IST`, `AI`. Use Western digits 0-9 everywhere (`intlLocale` already does).
- Lottery names: `getLotteryName(locale, code, fallback)`. Weekdays, months, dates: `formatIsoDate` / `formatWeekday` (never `toLocaleDateString("en-IN")` in UI text).
- Translate naturally, as a native Kerala/Tamil Nadu/… reader would write. Prefer short words. Search phrases people actually type:
  - ml "കേരള ലോട്ടറി ഫലം ഇന്ന്", ta "கேரளா லாட்டரி ரிசல்ட் இன்று", hi "केरल लॉटरी रिजल्ट आज", te "కేరళ లాటరీ ఫలితం ఈరోజు", kn "ಕೇರಳ ಲಾಟರಿ ಫಲಿತಾಂಶ ಇಂದು", bn "কেরালা লটারি রেজাল্ট আজ".
- Indic strings run 30–80% longer than English. Where space is tight (nav items, chips, tabs, buttons, table headers on phones), add a short variant key (`fooShort`), and remove `whiteSpace: "nowrap"`, fixed widths and `textOverflow: ellipsis` traps unless the text is guaranteed short. Never set `textTransform: "uppercase"` or wide `letterSpacing` on translated text in a way that breaks it (globals.css already resets these for non-English pages).

## Server components and pages

```tsx
import { resolveLocale, getT, getMessages } from "@/lib/i18n/server";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { I18nProvider } from "@/lib/i18n/client";

export async function generateMetadata({ params }: PageProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "faq");
  return buildPageMetadata({ locale, path: "/faq", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function Page({ params }: PageProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "faq");
  return (
    <I18nProvider messages={getMessages(locale, ["faq"])}>
      <FaqClient />
    </I18nProvider>
  );
}
```

- A static `export const metadata` must become `generateMetadata({ params })`. `buildPageMetadata` adds a self-canonical, hreflang for all 7 languages plus x-default, and the og:locale tags. Pass page-specific `robots` (e.g. noindex for old draws) and `openGraph` extras (type, images, publishedTime) to it; don't build `alternates` yourself.
- Every client component tree that calls `useT("x")` needs namespace `x` from an `I18nProvider` above it. The global ones are always there; page namespaces come from the page's (or route layout's) server component.
- Existing `params` types gain `lang`: `params: Promise<{ lang: string; code: string }>`.

## JSON-LD

- `inLanguage: LOCALE_META[locale].bcp47`. URLs: `localizedUrl(locale, path)`. Translate `name`, `headline`, `description`, breadcrumb names, and FAQ questions and answers.
- Keep shared entity ids language-neutral: Organization `${SITE_URL}/#organization`. Per-page ids use the localized URL (`${localizedUrl(locale, path)}#webpage`).

## Client components

- `import Link from "next/link"` → `import Link from "@/components/i18n/LocaleLink"` (same props, MUI `component={Link}` works).
- `router.push("/x")` → `const router = useLocalizedRouter()`. Raw `<a href="/x">` for internal pages → `LocaleLink` or `useLocalizePath()`.
- `usePathname()` used for active-link checks → `usePathWithoutLocale()`.
- `window.location.href = "/x"` → `window.location.href = lp("/x")`.

## Checks before you finish

- `npx tsc --noEmit` shows no errors in your files (other workers are editing in parallel, so ignore errors in files you do not own).
- `npx eslint <your files>` is clean.
- `grep -n '"[A-Z][a-z]\+ [a-z]' <your files>`: no user-visible English left, except brand names, admin-only or dev-only strings, aria labels (which should be translated too), and data from the database.

## Blog posts (code-based guides)

- **Metadata** (title, metaTitle, description, category, tags, readTime, coverAlt, toc titles, FAQs, CTA text, HowTo): `data/blogI18n/<slug>.ts`, one file per post, typed `BlogTranslations` (`lib/i18n/blogTypes.ts`). `data/blogs.ts` stays the English source; do not edit it. `localizeBlogPost(locale, post)` in `lib/i18n/blog.ts` merges the translation over English. Keep `{{drawDate}}`-style tokens as they are. A post counts as translated (indexable in that language) once its file has a non-null entry for the language.
- **Body:** `components/blog/<Name>GuideContent.tsx` receives `locale: Locale` (the registry `components/blog/blogContentRegistry.tsx` already passes it). Move every English sentence of the body into `components/blog/copy/<Name>.copy.ts`:
  ```ts
  import type { Locale } from "@/lib/i18n/config";
  const en = { lead: "…", printedDetails: ["…", "…"], steps: [{ title: "…", desc: "…" }] };
  export type TicketPrintingCopy = typeof en;
  export const TICKET_PRINTING_COPY: Record<Locale, TicketPrintingCopy> = { en, ml: { … }, ta: { … }, hi: { … }, te: { … }, kn: { … }, bn: { … } };
  ```
  The component picks `const c = TICKET_PRINTING_COPY[locale]` and keeps its JSX structure, section ids (the table of contents links to them) and links. Inline links or bold inside a sentence: put `<b>…</b>` or a named tag such as `<claim>…</claim>` in the string and render it with `renderRich` from `components/i18n/RichText` (`tags: { claim: (children) => <InlineLink href="/claim">{children}</InlineLink> }`). English output must stay as it is.
- Bodies are server components rendered by `app/[lang]/blog/[slug]/page.tsx` and passed to the client layout, so the copy modules never reach the browser. Never import a copy module from a "use client" file.
