import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSessionToken } from "@/lib/admin-auth";
import { LOTTERY_SLUGS, SLUG_TO_LOTTERY_CODE } from "@/lib/lotterySlugs";
import { getBlogBySlug, getBlogPath } from "@/data/blogs";
import { DEFAULT_LOCALE } from "@/lib/i18n/config";
import { localizePath, splitLocale } from "@/lib/i18n/paths";

/**
 * Top-level app routes that are NOT lottery slugs. Anything else with 1–2 path
 * segments is handled by app/[code] and app/[code]/[date].
 */
const RESERVED_ROUTES = new Set([
  "about",
  "about-us",
  "admin",
  "analytics",
  "api",
  "blog",
  "buy-me-a-coffee",
  "chart",
  "claim",
  "contact",
  "disclaimer",
  "faq",
  "guide",
  "kerala-lottery-app",
  "kerala-lottery-result-yesterday",
  "kerala-lottery-tax-calculator",
  "lotteries",
  "news",
  "privacy-policy",
  "search",
  "support",
  "terms-conditions",
]);

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const MIN_DRAW_DATE = "2000-01-01";
const MAX_DAYS_AHEAD = 400; // bumper draws are announced months in advance

const NOT_FOUND_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page Not Found | Kerala Lottery Results Today</title></head><body style="font-family:system-ui,sans-serif;text-align:center;padding:64px 16px;color:#0F172A"><h1>404 – Page not found</h1><p>This lottery page does not exist.</p><p><a href="/" style="color:#0B3C5D;font-weight:700">Kerala Lottery Results Today</a> · <a href="/lotteries" style="color:#0B3C5D;font-weight:700">All Lotteries</a></p></body></html>`;

/** Real HTTP 404 — page-level notFound() streams a 200 because of app/loading.tsx. */
const notFoundResponse = () =>
  new NextResponse(NOT_FOUND_HTML, {
    status: 404,
    headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" },
  });

const resolveLotteryCode = (segment: string): string | null => {
  const lower = segment.toLowerCase();
  const upper = segment.toUpperCase();
  return SLUG_TO_LOTTERY_CODE[lower] ?? (LOTTERY_SLUGS[upper] ? upper : null);
};

const isValidDrawDate = (value: string): boolean => {
  if (!ISO_DATE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) return false;
  const maxDate = new Date(Date.now() + MAX_DAYS_AHEAD * 86_400_000).toISOString().slice(0, 10);
  return value >= MIN_DRAW_DATE && value <= maxDate;
};

const CHART_FIRST_YEAR = 2015; // keep in step with lib/chartData.ts

/** Valid chart paths after "/chart": [], [YYYY], [YYYY, MM], [YYYY, MM, "csv"]; no future months. */
const isValidChartPath = ([year, month, extra, ...rest]: string[]): boolean => {
  if (year === undefined) return true;
  const [currentYear, currentMonth] = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" })
    .format(new Date())
    .split("-")
    .map(Number);
  if (!/^\d{4}$/.test(year) || Number(year) < CHART_FIRST_YEAR || Number(year) > currentYear) return false;
  if (month === undefined) return true;
  if (!/^(0[1-9]|1[0-2])$/.test(month)) return false;
  if (Number(year) === currentYear && Number(month) > currentMonth) return false;
  if (extra === undefined) return true;
  return extra === "csv" && rest.length === 0;
};

/** Where a request ends up: rewritten into app/[lang] (English) or passed through (/ml/...). */
type Outcome =
  | { kind: "serve"; path: string }
  | { kind: "redirect"; path: string }
  | { kind: "response"; response: NextResponse };

const serve = (path: string): Outcome => ({ kind: "serve", path });
const redirectTo = (path: string): Outcome => ({ kind: "redirect", path });
const respond = (response: NextResponse): Outcome => ({ kind: "response", response });

/** Canonicalise /{lottery}[/{date}] paths (locale prefix already removed) with real 308s / 404s. */
const handleLotteryRoute = (segments: string[]): Outcome => {
  const isLegacyPrefix = segments[0] === "lottery";
  const [slugSegment, dateSegment, ...rest] = isLegacyPrefix ? segments.slice(1) : segments;

  if (isLegacyPrefix && !slugSegment) return redirectTo("/lotteries");
  if (rest.length > 0 || !slugSegment) return respond(notFoundResponse());

  const code = resolveLotteryCode(slugSegment);
  if (!code) return respond(notFoundResponse());

  const date = dateSegment ? decodeURIComponent(dateSegment) : undefined;
  if (date !== undefined && !isValidDrawDate(date)) return respond(notFoundResponse());

  const canonicalSlug = LOTTERY_SLUGS[code];
  if (isLegacyPrefix || slugSegment !== canonicalSlug) {
    return redirectTo(date ? `/${canonicalSlug}/${date}` : `/${canonicalSlug}`);
  }
  return serve(`/${segments.join("/")}`);
};

/** Routing for a public path without its locale prefix ("/karunya", "/faq", "/"). */
const routePublicPath = (path: string): Outcome => {
  const segments = path.split("/").filter(Boolean);

  // Legacy /blog/{slug}: 308 to the root-level post URL, real 404 for unknown posts
  if (segments[0] === "blog" && segments.length > 1) {
    if (segments.length !== 2 || !getBlogBySlug(segments[1])) return respond(notFoundResponse());
    return redirectTo(getBlogPath(segments[1]));
  }

  // Root-level /{post-slug}: served by app/[lang]/blog/[slug] (app/[lang]/[code] would otherwise claim it)
  if (segments.length === 1 && getBlogBySlug(segments[0])) return serve(`/blog/${segments[0]}`);

  // /chart/{year}[/{month}[/csv]]: real 404 for bad params (page-level notFound() streams a 200)
  if (segments[0] === "chart" && !isValidChartPath(segments.slice(1))) return respond(notFoundResponse());

  // Admin and API exist only once, unprefixed: /ml/admin, /ta/api/... are real 404s.
  if (segments[0] === "admin" || segments[0] === "api") return respond(notFoundResponse());

  if (segments.length === 0 || RESERVED_ROUTES.has(segments[0])) return serve(path);

  return handleLotteryRoute(segments);
};

// Proxy runs on the Node.js runtime in Next 16, so node:crypto (used by admin-auth) is available.
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // Protect /admin routes (except /admin/login). Admin is English only, outside app/[lang].
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    if (pathname !== "/admin/login" && !isValidAdminSessionToken(request.cookies.get(ADMIN_SESSION_COOKIE)?.value)) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  // English lives at the root: /en/... would duplicate it, so 308 to the unprefixed URL.
  if (pathname === `/${DEFAULT_LOCALE}` || pathname.startsWith(`/${DEFAULT_LOCALE}/`)) {
    const target = new URL(pathname.slice(DEFAULT_LOCALE.length + 1) || "/", request.url);
    target.search = search;
    return NextResponse.redirect(target, 308);
  }

  // "kn" is both Kannada and the Karunya Plus code. Old /kn/{date} result links (shared in social
  // posts) keep redirecting to the draw; Kannada has no date-only page, so nothing clashes.
  const [, firstSegment, dateSegment, ...extra] = pathname.split("/");
  if (firstSegment === "kn" && dateSegment && extra.length === 0 && isValidDrawDate(decodeURIComponent(dateSegment))) {
    const target = new URL(`/${LOTTERY_SLUGS.KN}/${dateSegment}`, request.url);
    target.search = search;
    return NextResponse.redirect(target, 308);
  }

  const { locale, path } = splitLocale(pathname);
  const outcome = routePublicPath(path);

  if (outcome.kind === "response") return outcome.response;

  if (outcome.kind === "redirect") {
    const target = new URL(localizePath(locale, outcome.path), request.url);
    target.search = search;
    return NextResponse.redirect(target, 308);
  }

  // Every public page is rendered by app/[lang]/...; English URLs carry no prefix.
  const internalPath = outcome.path === "/" ? `/${locale}` : `/${locale}${outcome.path}`;
  if (internalPath === pathname) return NextResponse.next();
  const target = request.nextUrl.clone();
  target.pathname = internalPath;
  return NextResponse.rewrite(target);
}

export const config = {
  // Everything except Next internals, API routes, /.well-known and files with an extension
  matcher: ["/((?!_next/|api/|\\.well-known/|[^?]*\\.[A-Za-z0-9]+$).*)"],
};
