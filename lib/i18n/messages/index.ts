/**
 * Registry of all message namespaces. SERVER ONLY at runtime: client components must not
 * import this file (it holds every language). They receive the strings they need through
 * <I18nProvider> and read them with useT() from lib/i18n/client.
 */
import { ai } from "./ai";
import { support } from "./support";
import { legal } from "./legal";
import { contact } from "./contact";
import { blog } from "./blog";
import { analytics } from "./analytics";
import { about } from "./about";
import { appPage } from "./appPage";
import { chart } from "./chart";
import { claim } from "./claim";
import { common } from "./common";
import { draw } from "./draw";
import { faq } from "./faq";
import { footer } from "./footer";
import { guide } from "./guide";
import { home } from "./home";
import { homeViews } from "./homeViews";
import { lotteries } from "./lotteries";
import { lottery } from "./lottery";
import { nav } from "./nav";
import { search } from "./search";
import { seo } from "./seo";
import { taxCalculator } from "./taxCalculator";
import { widgets } from "./widgets";
import { yesterday } from "./yesterday";

export const MESSAGES = {
  support,
  legal,
  contact,
  blog,
  analytics,
  about,
  ai,
  appPage,
  chart,
  claim,
  common,
  draw,
  faq,
  footer,
  guide,
  home,
  homeViews,
  lotteries,
  lottery,
  nav,
  search,
  seo,
  taxCalculator,
  widgets,
  yesterday,
};

export type Namespace = keyof typeof MESSAGES;

/** English strings of a namespace (the key set every language shares). */
export type NamespaceMessages<N extends Namespace> = (typeof MESSAGES)[N]["en"];

export type MessageKey<N extends Namespace> = Extract<keyof NamespaceMessages<N>, string>;

/** The strings handed to the client: a subset of namespaces, in one language. */
export type MessageBundle = { [N in Namespace]?: Record<string, string> };

/** Namespaces every page gets (header, footer, bottom nav, global widgets). */
export const GLOBAL_NAMESPACES = ["common", "nav", "footer", "widgets", "ai"] as const satisfies readonly Namespace[];
