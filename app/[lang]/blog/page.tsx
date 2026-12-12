import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { localizeBlogPost } from "@/lib/i18n/blog";
import { getAllBlogs } from "@/data/blogs";
import PostsFeedClient from "@/components/posts/PostsFeedClient";
import { fetchFeaturedArticle, fetchPublishedArticles } from "@/lib/articles";
import { POSTS_PATH, articleToPostCard, guideToPostCard, mergePostFeed } from "@/lib/posts";

// Merged "Articles & News" listing. Admin article saves revalidate "/blog" in every language;
// the timer also picks up scheduled articles once their publish time passes.
export const revalidate = 300;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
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

export default async function ArticlesAndNewsPage({ params }: Props) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "blog");
  const tc = getT(locale, "common");
  const tn = getT(locale, "nav");
  const pageUrl = localizedUrl(locale, POSTS_PATH);
  const homeUrl = localizedUrl(locale, "/");
  const homeIdBase = locale === DEFAULT_LOCALE ? `${SITE_URL}/` : homeUrl;

  const guides = getAllBlogs().map((post) => guideToPostCard(localizeBlogPost(locale, post)));
  const [{ articles, total, error }, pinned] = await Promise.all([
    fetchPublishedArticles({ page: 0 }),
    fetchFeaturedArticle(),
  ]);
  const articleCards = articles.map(articleToPostCard);
  const initialFeed = mergePostFeed({ guides, articles: articleCards, hasMoreArticles: articles.length < total });

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: tc("home"), item: homeUrl },
      { "@type": "ListItem", position: 2, name: tn("articlesLabel"), item: pageUrl },
    ],
  };

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    name: t("pageTitle"),
    url: pageUrl,
    description: t("metaDescription"),
    inLanguage: LOCALE_META[locale].bcp47,
    // Same WebSite id as the home page JSON-LD (lib/homeSeo.ts).
    isPartOf: { "@type": "WebSite", "@id": `${homeIdBase}#website`, name: getT(locale, "seo")("siteName"), url: homeUrl },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: initialFeed.map(({ href, title }, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: localizedUrl(locale, href),
        name: title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, collectionSchema]).replace(/</g, "\\u003c") }}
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
    </>
  );
}
