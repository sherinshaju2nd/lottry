import type { Metadata } from "next";
import { AdContainer, MultiplexAd } from "@/components/ads/Ads";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { localizeBlogPost } from "@/lib/i18n/blog";
import { getAllBlogs } from "@/data/blogs";
import PostsFeedClient from "@/components/posts/PostsFeedClient";
import { fetchFeaturedArticle, fetchPublishedArticles } from "@/lib/articles";
import {
  POSTS_PATH,
  POSTS_TITLE,
  POSTS_URL,
  articleToPostCard,
  guideToPostCard,
  mergePostFeed,
  type PostCardItem,
} from "@/lib/posts";

// Merged "Articles & News" listing. Admin article saves revalidate "/blog" in every language;
// the timer also picks up scheduled articles once their publish time passes.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

// English metadata exactly as before the language work (only hreflang is added).
const EN_TITLE = `Kerala Lottery ${POSTS_TITLE} | Claim Guides, Bumper Updates & Tips`;
const EN_DESCRIPTION =
  "Kerala lottery guides and news in one place: step-by-step prize claim instructions, bumper lottery updates, announcements, tax rules and anti-scam safety tips.";

const EN_METADATA: Metadata = {
  title: EN_TITLE,
  description: EN_DESCRIPTION,
  keywords: [
    "Kerala lottery news",
    "Kerala lottery blog",
    "How to claim Kerala lottery",
    "Kerala bumper lottery update",
    "Kerala lottery prize claim guide",
  ],
  alternates: {
    canonical: POSTS_URL,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    title: EN_TITLE,
    description: EN_DESCRIPTION,
    url: POSTS_URL,
    siteName: "Kerala Lottery Results Today",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: EN_TITLE, description: EN_DESCRIPTION },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, POSTS_PATH);

  const t = getT(locale, "blog");
  const metadata = buildPageMetadata({
    locale,
    path: POSTS_PATH,
    // The listing UI and the guide cards are translated (database news cards stay English).
    translated: true,
    title: t("metaTitle"),
    description: t("metaDescription"),
    keywords: t("metaKeywords")
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean),
  });
  // buildPageMetadata sets canonical + hreflang; keep the RSS feed link next to them.
  return {
    ...metadata,
    alternates: { ...metadata.alternates, types: { "application/rss+xml": `${SITE_URL}/feed.xml` } },
  };
}

/** Breadcrumb + CollectionPage JSON-LD. English keeps the pre-language-work schema unchanged. */
const buildListingSchema = (locale: Locale, feed: PostCardItem[]) => {
  if (locale === DEFAULT_LOCALE) {
    return [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: POSTS_TITLE, item: POSTS_URL },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `Kerala Lottery ${POSTS_TITLE}`,
        url: POSTS_URL,
        description: EN_DESCRIPTION,
        inLanguage: "en-IN",
        isPartOf: { "@type": "WebSite", name: "Kerala Lottery Results Today", url: SITE_URL },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: feed.map(({ href, title }, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${SITE_URL}${href}`,
            name: title,
          })),
        },
      },
    ];
  }

  const t = getT(locale, "blog");
  const tc = getT(locale, "common");
  const tn = getT(locale, "nav");
  const pageUrl = localizedUrl(locale, POSTS_PATH);
  const homeUrl = localizedUrl(locale, "/");
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("home"), item: homeUrl },
        { "@type": "ListItem", position: 2, name: tn("articlesLabel"), item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      name: t("pageTitle"),
      url: pageUrl,
      description: t("metaDescription"),
      inLanguage: LOCALE_META[locale].bcp47,
      // Same WebSite id as the home page JSON-LD (lib/homeSeo.ts).
      isPartOf: { "@type": "WebSite", "@id": `${homeUrl}#website`, name: getT(locale, "seo")("siteName"), url: homeUrl },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: feed.map(({ href, title }, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          url: localizedUrl(locale, href),
          name: title,
        })),
      },
    },
  ];
};

export default async function ArticlesAndNewsPage({ params }: Props) {
  const locale = await resolveLocale(params);

  const guides = getAllBlogs().map((post) => guideToPostCard(localizeBlogPost(locale, post)));
  const [{ articles, total, error }, pinned] = await Promise.all([
    fetchPublishedArticles({ page: 0 }),
    fetchFeaturedArticle(),
  ]);
  const articleCards = articles.map(articleToPostCard);
  const initialFeed = mergePostFeed({ guides, articles: articleCards, hasMoreArticles: articles.length < total });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildListingSchema(locale, initialFeed)).replace(/</g, "\\u003c") }}
      />
      <I18nProvider messages={getMessages(locale, ["blog"])}>
        <PostsFeedClient
          guides={guides}
          initialArticles={articleCards}
          initialArticleTotal={total}
          pinnedArticle={pinned ? articleToPostCard(pinned) : null}
          initialError={error}
        />
      </I18nProvider>
      <AdContainer>
        <MultiplexAd />
      </AdContainer>
    </>
  );
}
