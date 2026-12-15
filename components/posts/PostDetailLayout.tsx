"use client";

import React, { useState } from "react";
import Link from "@/components/i18n/LocaleLink";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import VerifiedIcon from "@mui/icons-material/Verified";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AssignmentIcon from "@mui/icons-material/Assignment";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PrintIcon from "@mui/icons-material/Print";
import AuthorBio, { type AuthorBioLabel } from "@/components/AuthorBio";
import { POSTS_PATH, type PostKind } from "@/lib/posts";
import { useT } from "@/lib/i18n/client";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";

export interface PostTocItem {
  id: string;
  title: string;
  /** 2 = section, 3+ = sub-section (indented). */
  level?: number;
}

export interface PostFaq {
  question: string;
  answer: string;
}

export interface PostCta {
  href: string;
  label: string;
  heading: string;
  description: string;
}

export interface PostDetailLayoutProps {
  title: string;
  description: string;
  /** Already translated category name. */
  categoryLabel: string;
  readMinutes: number;
  /** Already-formatted publish date in the page language, e.g. "5 Nov 2026". */
  publishedLabel: string;
  publishedIso?: string;
  author: { name: string; role: string; avatar?: string };
  toc: PostTocItem[];
  faqs: PostFaq[];
  /** Sidebar call to action; defaults to the translated ticket-checker card. */
  cta?: PostCta;
  /** "writtenBy" for the founder's posts, "reviewedBy" for other contributors. */
  authorBioLabel?: AuthorBioLabel;
  reviewedDate?: string;
  /** Used in the print button and share text. */
  kind?: PostKind;
  /** Optional hero image shown at the top of the content card (admin uploads). */
  coverImage?: { src: string; alt: string };
  /** id on the content card, e.g. for a reading-progress bar. */
  bodyId?: string;
  /** Rendered after the content, before the FAQ (e.g. tags). */
  afterBody?: React.ReactNode;
  /** Rendered below the two-column layout (e.g. related posts). */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

const DEFAULT_CTA_HREF = "/search";

/** Chip whose label may wrap (long translated category names). */
const WRAPPING_CHIP_SX = { height: "auto", maxWidth: "100%", "& .MuiChip-label": { whiteSpace: "normal", py: 0.5 } } as const;

const headerButtonSx = {
  color: "#FFFFFF",
  borderColor: "rgba(255, 255, 255, 0.3)",
  bgcolor: "rgba(255, 255, 255, 0.1)",
  fontWeight: 700,
  textTransform: "none",
  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" },
} as const;

/**
 * Shared detail-page design for every post in "Articles & News": editorial guides (data/blogs.ts)
 * and admin-published articles (Supabase) render with the same header, sticky table of contents,
 * ticket-checker card, FAQ accordion, author bio and back link.
 */
export default function PostDetailLayout({
  title,
  description,
  categoryLabel,
  readMinutes,
  publishedLabel,
  publishedIso,
  author,
  toc,
  faqs,
  cta: ctaProp,
  authorBioLabel = "writtenBy",
  reviewedDate,
  kind = "guide",
  coverImage,
  bodyId,
  afterBody,
  footer,
  children,
}: PostDetailLayoutProps) {
  const t = useT("blog");
  const tc = useT("common");
  const tn = useT("nav");
  const [copied, setCopied] = useState(false);
  const cta: PostCta = ctaProp ?? {
    href: DEFAULT_CTA_HREF,
    label: t("ctaLabel"),
    heading: t("ctaHeading"),
    description: t("ctaDescription"),
  };
  const isGuide = kind === "guide";
  // "Published: {date}" with the date in a <time> element.
  const [publishedBefore, publishedAfter = ""] = t("publishedOn").split("{date}");

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err: unknown) {
      console.error("[post] copy link failed:", err instanceof Error ? err.message : String(err));
    }
  };

  const handleShareWhatsApp = () => {
    const text = `${t(isGuide ? "shareTextGuide" : "shareTextArticle", { title })}:\n${window.location.href}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", pb: 10 }}>
      {/* Header Banner */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #0B3C5D 0%, #0F2C59 60%, #1E3A8A 100%)",
          color: "#FFFFFF",
          pt: { xs: 4, md: 6 },
          pb: { xs: 6, md: 8 },
        }}
      >
        <Container maxWidth="lg">
          {/* Breadcrumbs */}
          <Box component="nav" aria-label={t("breadcrumbLabel")} sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1, mb: 3, fontSize: "0.85rem", overflowWrap: "anywhere" }}>
            <Link href="/" style={{ color: "#93C5FD", textDecoration: "none", fontWeight: 600 }}>
              {tc("home")}
            </Link>
            <span style={{ color: "#64748B" }}>/</span>
            <Link href={POSTS_PATH} style={{ color: "#93C5FD", textDecoration: "none", fontWeight: 600 }}>
              {tn("articlesLabel")}
            </Link>
            <span style={{ color: "#64748B" }}>/</span>
            <span aria-current="page" style={{ color: "#E2E8F0" }}>
              {title}
            </span>
          </Box>

          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5, mb: 2 }}>
            <Chip label={categoryLabel} sx={{ ...WRAPPING_CHIP_SX, bgcolor: "#FDE68A", color: "#92400E", fontWeight: 800, fontSize: "0.75rem" }} />
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "#BFDBFE", fontSize: "0.85rem" }}>
              <AccessTimeIcon sx={{ fontSize: 16 }} />
              <span>{t("minRead", { count: readMinutes })}</span>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "#BFDBFE", fontSize: "0.85rem" }}>
              <CalendarTodayIcon sx={{ fontSize: 16 }} />
              <span>
                {publishedBefore}
                <time dateTime={publishedIso}>{publishedLabel}</time>
                {publishedAfter}
              </span>
            </Box>
            <Chip
              icon={<VerifiedIcon sx={{ "&&": { color: "#34D399", fontSize: 16 } }} />}
              label={t("editorReviewed")}
              sx={{
                ...WRAPPING_CHIP_SX,
                bgcolor: "rgba(52, 211, 153, 0.15)",
                color: "#A7F3D0",
                fontWeight: 700,
                fontSize: "0.75rem",
                border: "1px solid rgba(52, 211, 153, 0.3)",
              }}
            />
          </Box>

          <Typography
            variant="h2"
            component="h1"
            sx={{ fontWeight: 900, fontSize: { xs: "1.85rem", sm: "2.6rem", md: "3.2rem" }, lineHeight: 1.25, mb: 2.5, maxWidth: 950 }}
          >
            {title}
          </Typography>

          {description && (
            <Typography
              variant="h6"
              sx={{ color: "#E2E8F0", fontWeight: 400, fontSize: { xs: "1rem", sm: "1.15rem" }, lineHeight: 1.6, maxWidth: 900, mb: 3.5 }}
            >
              {description}
            </Typography>
          )}

          {/* Author & Action Bar */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              pt: 2.5,
              borderTop: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              {author.avatar ? (
                <Box
                  component="img"
                  src={author.avatar}
                  alt={author.name}
                  width={44}
                  height={44}
                  sx={{ width: 44, height: 44, borderRadius: "50%", border: "2px solid rgba(255, 255, 255, 0.3)", objectFit: "cover" }}
                />
              ) : (
                <Box aria-hidden sx={{ width: 44, height: 44, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.15)", display: "grid", placeItems: "center", fontWeight: 900 }}>
                  {author.name.charAt(0).toUpperCase()}
                </Box>
              )}
              <Box>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: "0.95rem", color: "#FFFFFF" }}>{author.name}</Typography>
                  <VerifiedIcon sx={{ fontSize: 16, color: "#60A5FA" }} />
                </Box>
                <Typography sx={{ fontSize: "0.75rem", color: "#93C5FD" }}>{author.role}</Typography>
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<WhatsAppIcon />}
                onClick={handleShareWhatsApp}
                sx={{ ...headerButtonSx, bgcolor: "rgba(37, 211, 102, 0.2)", "&:hover": { bgcolor: "rgba(37, 211, 102, 0.35)", borderColor: "#25D366" } }}
              >
                {tc("share")}
              </Button>
              <Button variant="outlined" size="small" startIcon={copied ? <CheckCircleIcon /> : <ContentCopyIcon />} onClick={handleCopyLink} sx={headerButtonSx}>
                <span aria-live="polite">{copied ? tc("copied") : t("copyLink")}</span>
              </Button>
              <Button
                variant="outlined"
                size="small"
                startIcon={<PrintIcon />}
                onClick={() => window.print()}
                sx={{ ...headerButtonSx, display: { xs: "none", sm: "inline-flex" } }}
              >
                {t(isGuide ? "printGuide" : "printArticle")}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Main Content Layout with Sticky Sidebar */}
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Grid container spacing={4}>
          {/* Table of Contents Sticky Sidebar (Desktop) */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Box
              sx={{
                position: { md: "sticky" },
                top: { md: 90 },
                zIndex: 10,
                maxHeight: { md: "calc(100vh - 110px)" },
                overflowY: { md: "auto" },
                scrollbarWidth: "thin",
              }}
            >
              {toc.length > 0 && (
                <Paper
                  elevation={0}
                  sx={{ p: 3, borderRadius: "18px", bgcolor: "#FFFFFF", border: "1.5px solid #E2E8F0", boxShadow: "0 4px 16px rgba(0,0,0,0.03)", mb: 3 }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#0B3C5D", mb: 2, display: "flex", alignItems: "center", gap: 1 }}>
                    <AssignmentIcon sx={{ fontSize: 20 }} />
                    {t("tocHeading")}
                  </Typography>
                  <Box component="nav" aria-label={t("tocHeading")} sx={{ display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }}>
                    {toc.map((item, idx) => (
                      <Box
                        key={item.id}
                        component="a"
                        href={`#${item.id}`}
                        sx={{
                          display: "flex",
                          alignItems: "baseline",
                          gap: 1,
                          minWidth: 0,
                          overflowWrap: "anywhere",
                          color: "#475569",
                          textDecoration: "none",
                          fontSize: "0.85rem",
                          fontWeight: (item.level ?? 2) > 2 ? 500 : 600,
                          py: 0.5,
                          px: 1,
                          ml: (item.level ?? 2) > 2 ? 2 : 0,
                          borderRadius: "6px",
                          transition: "all 0.15s ease",
                          "&:hover": { color: "#0B3C5D", bgcolor: "#EFF6FF" },
                        }}
                      >
                        <span style={{ color: "#94A3B8", fontSize: "0.75rem", minWidth: 16, flexShrink: 0 }}>{idx + 1}.</span>
                        <span>{item.title}</span>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              )}

              {/* Quick Ticket Checker Banner */}
              <Paper
                elevation={0}
                sx={{ p: 2.5, borderRadius: "16px", background: "linear-gradient(135deg, #0F2C59 0%, #1E3A8A 100%)", color: "#FFFFFF", textAlign: "center" }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: "#FDE68A", mb: 0.5 }}>
                  {cta.heading}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: "0.8rem", color: "#E2E8F0", mb: 2 }}>
                  {cta.description}
                </Typography>
                <Button
                  component={Link}
                  href={cta.href}
                  variant="contained"
                  fullWidth
                  sx={{ bgcolor: "#D9B310", color: "#0F172A", fontWeight: 800, textTransform: "none", borderRadius: "8px", "&:hover": { bgcolor: "#EAB308" } }}
                >
                  {cta.label}
                </Button>
              </Paper>

              {/* Desktop (≥1200 px) sidebar ad, below the TOC & CTA; not rendered or requested on smaller screens */}
              <DisplayAd variant="vertical" sx={{ mt: 4, mb: 0 }} />
            </Box>
          </Grid>

          {/* Article Main Body */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper
              component="article"
              id={bodyId}
              elevation={0}
              sx={{ p: { xs: 3, sm: 4.5 }, borderRadius: "20px", bgcolor: "#FFFFFF", border: "1px solid #E2E8F0", lineHeight: 1.8, minWidth: 0 }}
            >
              {coverImage && (
                <Box component="figure" sx={{ m: 0, mb: 4, borderRadius: "16px", overflow: "hidden", bgcolor: "#E2E8F0" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- admin-uploaded remote images */}
                  <img
                    src={coverImage.src}
                    alt={coverImage.alt}
                    fetchPriority="high"
                    style={{ display: "block", width: "100%", height: "auto", maxHeight: "min(60vh, 520px)", objectFit: "cover" }}
                  />
                </Box>
              )}

              {children}

              {/* After the article body, never inside a paragraph */}
              <DisplayAd variant="square" />

              {afterBody}

              {/* Frequently Asked Questions */}
              {faqs.length > 0 && (
                <Box id="faqs" sx={{ scrollMarginTop: 100, mt: 5 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                    <HelpOutlineIcon sx={{ color: "#0B3C5D", fontSize: 28 }} />
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 800, color: "#0B3C5D", fontSize: { xs: "1.6rem", sm: "2.125rem" }, overflowWrap: "break-word", minWidth: 0 }}>
                      {t("faqHeading")}
                    </Typography>
                  </Box>

                  <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                    {faqs.map((faq, index) => (
                      <Accordion
                        key={faq.question}
                        defaultExpanded={index === 0}
                        sx={{ borderRadius: "12px !important", border: "1px solid #E2E8F0", boxShadow: "none", "&:before": { display: "none" }, overflow: "hidden" }}
                      >
                        <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "#0B3C5D" }} />} sx={{ bgcolor: "#F8FAFC", "&:hover": { bgcolor: "#EFF6FF" } }}>
                          <Typography component="h3" sx={{ fontWeight: 800, color: "#0F172A", fontSize: "0.98rem" }}>
                            {faq.question}
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{ bgcolor: "#FFFFFF", p: 2.5 }}>
                          <Typography sx={{ color: "#475569", lineHeight: 1.7, fontSize: "0.92rem", whiteSpace: "pre-line" }}>{faq.answer}</Typography>
                        </AccordionDetails>
                      </Accordion>
                    ))}
                  </Box>
                </Box>
              )}

              {/* Author bio (E-E-A-T) */}
              <AuthorBio label={authorBioLabel} reviewedDate={reviewedDate} />

              {/* Back to listing */}
              <Box sx={{ mt: 6, pt: 3, borderTop: "1px solid #F1F5F9" }}>
                <Button component={Link} href={POSTS_PATH} startIcon={<ArrowBackIcon />} sx={{ color: "#0B3C5D", fontWeight: 800, textTransform: "none", borderRadius: "8px" }}>
                  {t("backToPosts")}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {footer}

        <MultiplexAd />
      </Container>
    </Box>
  );
}
