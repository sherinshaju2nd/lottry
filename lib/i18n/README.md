# Site text (English only)

The site is English only. The old language versions (`/ml`, `/ta`, `/hi`, `/te`, `/kn`, `/bn`) were
removed; `proxy.ts` 308-redirects those prefixes to the English URL.

The helpers below stay so every page reads its text the same way:

- Public pages live in `app/[lang]/...`. `proxy.ts` rewrites `/karunya` to `/en/karunya` internally; `/en/...` 308-redirects to the root.
- Text lives in `messages/<ns>.ts` as `defineMessages({ en: { ... } })`. Server: `getT(locale, ns)` / `getMessages` (`server.ts`). Client: `useT(ns)` inside an `<I18nProvider>` (`client.tsx`).
- Page metadata: `buildPageMetadata` (`metadata.ts`) adds the canonical and Open Graph defaults.
- Cache refresh: `revalidatePageInAllLocales(path)` (`revalidate.ts`), never a bare `revalidatePath("/x")` (that path does not match a route).
