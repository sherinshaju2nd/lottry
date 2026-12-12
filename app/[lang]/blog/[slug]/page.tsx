import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllBlogs, getBlogBySlug, getBlogPath, getBlogUrl, getRelatedBlogs, resolveBlogPost } from "@/data/blogs";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getMessages, getT, resolveLocale } from "@/lib/i18n/server";
import { I18nProvider } from "@/lib/i18n/client";
import { guideToPostCard } from "@/lib/posts";
import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { hasBlogTranslation, localizeBlogPost } from "@/lib/i18n/blog";
import { renderBlogContent } from "@/components/blog/blogContentRegistry";
import { NOINDEX_BLOG_SLUGS } from "@/lib/sitemapBuilder";
import BlogPostClient from "@/components/BlogPostClient";
import { getBlogDrawContext, getBlogRecentDraws } from "@/lib/blogDraw";
import { founderPersonSchema, isFounderAuthor } from "@/lib/siteAuthor";

// Draw dates come from the DB (lotteries.draw_date) — refresh hourly
export const revalidate = 3600;
// Unknown slugs get a real 404 instead of a streamed notFound()
export const dynamicParams = false;

// Noindex posts: one list, shared with the sitemaps (lib/sitemapBuilder.ts), applied in every language.

/** Loads a post in the page language with its {{drawDate}} tokens filled from the database. */
const loadPost = async (slug: string, locale: Locale) => {
  const post = getBlogBySlug(slug);
  if (!post) return null;
  const [draw, recentDraws] = await Promise.all([
    post.drawLotteryCode ? getBlogDrawContext(post.drawLotteryCode) : Promise.resolve(null),
    post.showRecentDraws ? getBlogRecentDraws() : Promise.resolve([]),
  ]);
  return { post: resolveBlogPost(localizeBlogPost(locale, post), draw), draw, recentDraws };
};

interface Props {
  params: Promise<{
    lang: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const blogs = getAllBlogs();
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  const loaded = await loadPost(slug, locale);

  if (!loaded) {
    return {
      title: "Article Not Found | Kerala Lottery",
    };
  }

  const { post } = loaded;

  const path = getBlogPath(post.slug);
  const robotsMeta = NOINDEX_BLOG_SLUGS.has(post.slug) ? { robots: { index: false, follow: true } } : {};
  const articleOpenGraph = {
    type: "article" as const,
    publishedTime: post.publishedDate,
    modifiedTime: post.updatedDate,
    authors: [post.author.name],
    tags: post.tags,
    ...(post.coverImage && {
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    }),
  };
  const twitterImages = post.coverImage ? { images: [post.coverImage] } : {};

  // English: the metadata exactly as before the language work, plus hreflang.
  if (locale === DEFAULT_LOCALE) {
    const url = getBlogUrl(post.slug);
    return withLanguageAlternates(
      {
        // The root layout's title template already appends " | Kerala Lottery".
        title: post.metaTitle,
        description: post.description,
        keywords: post.tags,
        ...robotsMeta,
        alternates: { canonical: url },
        openGraph: {
          title: `${post.title} | Kerala Lottery`,
          description: post.description,
          url,
          siteName: "Kerala Lottery Results Today",
          ...articleOpenGraph,
        },
        twitter: {
          card: "summary_large_image",
          title: post.title,
          description: post.description,
          ...twitterImages,
        },
      },
      path,
    );
  }

  // A language copy without a translation yet is noindex and canonical to the English URL.
  return buildPageMetadata({
    locale,
    path,
    translated: hasBlogTranslation(locale, post.slug),
    // The root layout's title template already appends " | Kerala Lottery".
    title: post.metaTitle,
    description: post.description,
    keywords: post.tags,
    ...robotsMeta,
    openGraph: articleOpenGraph,
    twitter: twitterImages,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const locale = await resolveLocale(params);
  const loaded = await loadPost(slug, locale);

  if (!loaded) {
    notFound();
  }
  const { post, draw, recentDraws } = loaded;
  const aboutUrl = draw ? `https://www.keralalotteryresultstoday.in${draw.url}` : undefined;

  const translated = hasBlogTranslation(locale, post.slug);
  // JSON-LD describes the page in its language; an untranslated copy describes the English page.
  const pageUrl = translated ? localizedUrl(locale, getBlogPath(post.slug)) : getBlogUrl(post.slug);
  const tc = getT(locale, "common");
  const tn = getT(locale, "nav");

  // 1. Article / BlogPosting Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    url: pageUrl,
    datePublished: `${post.publishedDate}T09:00:00+05:30`,
    dateModified: `${post.updatedDate}T12:00:00+05:30`,
    author: isFounderAuthor(post.author.name)
      ? founderPersonSchema
      : { "@type": "Organization", name: post.author.name, url: "https://www.keralalotteryresultstoday.in" },
    editor: founderPersonSchema,
    publisher: {
      "@type": "Organization",
      name: "Kerala Lottery Results Today",
      url: "https://www.keralalotteryresultstoday.in",
      logo: {
        "@type": "ImageObject",
        url: "https://www.keralalotteryresultstoday.in/logo-master-1024.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
    keywords: post.tags.join(", "),
    inLanguage: LOCALE_META[translated ? locale : "en"].bcp47,
    image: `https://www.keralalotteryresultstoday.in${post.coverImage ?? "/logo-master-1024.png"}`,
    // AEO: point voice assistants / answer engines at the summary blocks
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "#quick-answer", "#faqs"],
    },
    ...(aboutUrl && {
      about: { "@type": "WebPage", "@id": aboutUrl, url: aboutUrl },
      mentions: [{ "@type": "WebPage", url: aboutUrl }],
    }),
  };

  // 4. HowTo Schema (optional, per post)
  const howToSchema = post.howTo && {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: post.howTo.name,
    step: post.howTo.steps.map((text, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: text,
      text,
    })),
  };

  // 2. Breadcrumbs Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: tc("home"),
        item: localizedUrl(locale, "/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tn("articlesLabel"),
        item: localizedUrl(locale, "/blog"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  // 3. FAQPage Schema for Google Rich Snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: post.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {howToSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
        />
      )}
      <I18nProvider messages={getMessages(locale, ["blog"])}>
        <BlogPostClient
          post={post}
          content={renderBlogContent(post.slug, { draw, recentDraws, locale })}
          related={getRelatedBlogs(post.slug, 3).map((related) => guideToPostCard(localizeBlogPost(locale, related)))}
        />
      </I18nProvider>
    </>
  );
}
