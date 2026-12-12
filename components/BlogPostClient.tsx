"use client";

import React from "react";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import type { BlogPost } from "@/data/blogs";
import PostDetailLayout from "@/components/posts/PostDetailLayout";
import RelatedBlogPosts from "@/components/blog/RelatedBlogPosts";
import { formatArticleDateIn } from "@/lib/articles";
import { guideToPostCard, type PostCardItem } from "@/lib/posts";
import { useLocale, useT } from "@/lib/i18n/client";
import { isFounderAuthor } from "@/lib/siteAuthor";

interface Props {
  /** The post in the page language (lib/i18n/blog localizeBlogPost). */
  post: BlogPost;
  /** Article body, rendered on the server (renderBlogContent) so other languages never ship. */
  content: ReactNode;
  /**
   * "More guides" cards in the page language (server: getRelatedBlogs + localizeBlogPost +
   * guideToPostCard). Without it the English related posts are shown.
   */
  related?: PostCardItem[];
}

/** Post details (author, dates, read time, category, tags) shown at the top of every guide body. */
const GuideDetails = ({ post, readMinutes }: { post: BlogPost; readMinutes: number }) => {
  const t = useT("blog");
  const locale = useLocale();
  const { author, category, publishedDate, updatedDate, tags = [] } = post;
  const details = [
    t("byAuthor", { name: author.name }),
    t("publishedDate", { date: formatArticleDateIn(locale, publishedDate) }),
    ...(updatedDate !== publishedDate ? [t("updatedDate", { date: formatArticleDateIn(locale, updatedDate) })] : []),
    t("minRead", { count: readMinutes }),
    category,
  ];

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, pb: 2.5, mb: 4, borderBottom: "1px solid #F1F5F9" }}>
      <Typography component="p" sx={{ width: "100%", fontSize: "0.85rem", color: "#475569", fontWeight: 600, mb: 0.5 }}>
        {details.join(" · ")}
      </Typography>
      {tags.map((tag) => (
        <Chip
          key={tag}
          label={tag}
          size="small"
          sx={{
            height: "auto",
            maxWidth: "100%",
            bgcolor: "#EFF6FF",
            color: "#0B3C5D",
            fontWeight: 700,
            fontSize: "0.72rem",
            "& .MuiChip-label": { whiteSpace: "normal", py: 0.4 },
          }}
        />
      ))}
    </Box>
  );
};

/** Editorial guide page: guide content rendered in the shared Articles & News detail layout. */
export default function BlogPostClient({ post, content, related }: Props) {
  const t = useT("blog");
  const locale = useLocale();
  const { publishedAt, readMinutes } = guideToPostCard(post);

  return (
    <PostDetailLayout
      title={post.title}
      description={post.description}
      categoryLabel={post.category}
      readMinutes={readMinutes}
      publishedLabel={formatArticleDateIn(locale, publishedAt)}
      publishedIso={publishedAt}
      author={{ ...post.author, role: isFounderAuthor(post.author.name) ? t("founderRole") : post.author.role }}
      toc={post.tableOfContents.map(({ id, title }) => ({ id, title }))}
      faqs={post.faqs}
      cta={post.primaryCta}
      authorBioLabel="writtenBy"
      reviewedDate={post.updatedDate}
      kind="guide"
      footer={<RelatedBlogPosts slug={post.slug} posts={related} />}
    >
      <GuideDetails post={post} readMinutes={readMinutes} />
      {content}
    </PostDetailLayout>
  );
}
