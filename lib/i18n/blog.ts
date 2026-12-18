/** Blog post helpers. SERVER ONLY: pass the results to client components as props. */
import { getBlogsForLottery, type BlogPost } from "@/data/blogs";
import type { RelatedGuideLink } from "@/components/blog/RelatedBlogGuides";
import type { Locale } from "./config";

export const localizeBlogPost = (_locale: Locale, post: BlogPost): BlogPost => post;

/** Text and links for the "related guides" box on lottery pages (RelatedBlogGuides props). */
export const getRelatedGuidesProps = (
  _locale: Locale,
  lotteryCode: string,
  _englishName: string,
): { guides: RelatedGuideLink[]; heading?: string; ariaLabel?: string } => ({
  guides: getBlogsForLottery(lotteryCode).map(({ slug, title, description }) => ({ slug, title, description })),
});
