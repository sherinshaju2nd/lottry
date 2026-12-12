"use client";

import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { getRelatedBlogs } from "@/data/blogs";
import PostCard, { getPostCtaKey } from "@/components/posts/PostCard";
import { POSTS_PATH, guideToPostCard, type PostCardItem } from "@/lib/posts";
import { useT } from "@/lib/i18n/client";

/** Keep in sync with RELATED_LIMIT in app/[lang]/blog/[slug]/page.tsx. */
const RELATED_BLOG_LIMIT = 3;

interface Props {
  slug: string;
  /** Related cards in the page language, built on the server; defaults to the English ones. */
  posts?: PostCardItem[];
}

/** "More guides" grid at the bottom of every editorial guide: 3 related posts + a "View all" button. */
const RelatedBlogPosts = ({ slug, posts }: Props) => {
  const t = useT("blog");
  const tc = useT("common");
  const related = posts ?? getRelatedBlogs(slug, RELATED_BLOG_LIMIT).map(guideToPostCard);

  return (
    <Box component="section" aria-labelledby="related-guides-heading" sx={{ mt: { xs: 6, md: 8 } }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 2.5 }}>
        <Typography
          id="related-guides-heading"
          component="h2"
          sx={{ fontWeight: 900, color: "#0B3C5D", fontSize: { xs: "1.3rem", md: "1.55rem" }, minWidth: 0 }}
        >
          {t("moreGuides")}
        </Typography>
        <Button
          component={Link}
          href={POSTS_PATH}
          endIcon={<ArrowForwardIcon />}
          sx={{ fontWeight: 800, textTransform: "none", borderRadius: "10px", color: "#0B3C5D", bgcolor: "#EBF5FF", px: 2, flexShrink: 0, "&:hover": { bgcolor: "#DBEAFE" } }}
        >
          {tc("viewAll")}
        </Button>
      </Box>
      <Box
        component="ul"
        sx={{
          listStyle: "none",
          p: 0,
          m: 0,
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", md: "repeat(3, minmax(0, 1fr))" },
          "& > li": { display: "flex" },
          "& > li > *": { flex: 1 },
        }}
      >
        {related.map((post) => (
          <li key={post.id}>
            <PostCard post={post} ctaLabel={t(getPostCtaKey(post))} />
          </li>
        ))}
      </Box>
    </Box>
  );
};

export default RelatedBlogPosts;
