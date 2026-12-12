/**
 * Blog posts in the page's language. SERVER ONLY (the registry holds every language): pass the
 * localized post to client components as props.
 */
import { getBlogsForLottery, type BlogPost } from "@/data/blogs";
import type { RelatedGuideLink } from "@/components/blog/RelatedBlogGuides";
import { getLotteryName } from "./lotteryNames";
import { getT } from "./server";
import { BLOG_TRANSLATIONS } from "@/data/blogI18n";
import { DEFAULT_LOCALE, type Locale } from "./config";

/** True when a post has translated metadata in this language (English always does). */
export const hasBlogTranslation = (locale: Locale, slug: string): boolean =>
  locale === DEFAULT_LOCALE || Boolean(BLOG_TRANSLATIONS[slug]?.[locale]);

/**
 * The post with its text fields in the page language. Slugs, dates, images, toc ids, hrefs and
 * lottery codes stay English; a post without a translation is returned unchanged.
 */
export const localizeBlogPost = (locale: Locale, post: BlogPost): BlogPost => {
  if (locale === DEFAULT_LOCALE) return post;
  const translation = BLOG_TRANSLATIONS[post.slug]?.[locale];
  if (!translation) return post;
  const { tableOfContents, primaryCta, howTo, coverAlt, ...text } = translation;
  return {
    ...post,
    ...text,
    ...(coverAlt ? { coverAlt } : {}),
    tableOfContents: post.tableOfContents.map((item, index) => ({ ...item, title: tableOfContents[index] ?? item.title })),
    ...(post.primaryCta && primaryCta ? { primaryCta: { ...post.primaryCta, ...primaryCta } } : {}),
    ...(post.howTo && howTo ? { howTo } : {}),
  };
};

/** Text and links for the "related guides" box on lottery pages (RelatedBlogGuides props), in the page language. */
export const getRelatedGuidesProps = (
  locale: Locale,
  lotteryCode: string,
  englishName: string,
): { guides: RelatedGuideLink[]; heading?: string; ariaLabel?: string } => {
  const guides = getBlogsForLottery(lotteryCode).map((post) => {
    const { slug, title, description } = localizeBlogPost(locale, post);
    return { slug, title, description };
  });
  if (locale === DEFAULT_LOCALE) return { guides };
  const t = getT(locale, "blog");
  const name = getLotteryName(locale, lotteryCode, englishName);
  return { guides, heading: t("lotteryGuideHeading", { name }), ariaLabel: t("lotteryGuidesLabel", { name }) };
};
