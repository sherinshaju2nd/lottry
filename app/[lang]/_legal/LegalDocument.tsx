/**
 * Shared layout for the legal pages (/privacy-policy, /terms-conditions, /disclaimer).
 * Server component: the per-language copy modules (`*.copy.ts` next to each page) are only
 * imported by the pages and this file, so the long texts never reach the browser.
 * The `_legal` folder is private (not a route).
 */
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Link from "@/components/i18n/LocaleLink";
import { renderRich } from "@/components/i18n/RichText";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL, type Locale } from "@/lib/i18n/config";
import { formatIsoDate } from "@/lib/i18n/format";
import { localizedUrl } from "@/lib/i18n/paths";
import { getT } from "@/lib/i18n/server";
import { CONTACT_EMAIL, FOUNDER } from "@/lib/siteAuthor";

/** A paragraph (string), a bullet list (string[]) or a highlighted warning box ({ note }). */
export type LegalBlock = string | readonly string[] | { note: string };

export interface LegalSection {
  /** Optional anchor id (e.g. "advertising"). */
  id?: string;
  /** Heading without its number; the number is added from the section order. */
  heading: string;
  blocks: readonly LegalBlock[];
}

/**
 * The text of one legal page in one language. Strings may use <b>…</b>, the link tags the
 * page passes in `tags`, <contact>…</contact> (the /contact page), and the placeholders
 * {founder}, {location} and {email}. "\n" is a line break.
 */
export interface LegalCopy {
  intro: readonly LegalBlock[];
  sections: readonly LegalSection[];
  /** Bold, centred line under the last section. */
  closing?: string;
}

type ChunkRenderer = (children: ReactNode) => ReactNode;

const NAVY = "#0B3C5D";
const linkStyle: CSSProperties = { color: NAVY, fontWeight: 700 };
const bodySx = { color: "#374151", lineHeight: 1.7, whiteSpace: "pre-line" } as const;
const h2Sx = { fontWeight: 800, mb: 1.5, color: NAVY, fontSize: { xs: "1.25rem", md: "1.5rem" }, lineHeight: 1.35 } as const;
const listSx = { pl: "20px", m: 0, color: "#374151", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: 0.5 } as const;
const noteSx = {
  ...bodySx,
  fontWeight: 700,
  bgcolor: "#FFFBEB",
  p: 2,
  borderRadius: "12px",
  border: "1px solid #FEF3C7",
} as const;

interface LegacyLegalMetadataInput {
  /** Unprefixed path of the page ("/privacy-policy"). */
  path: string;
  title: string;
  description: string;
  /** Shorter Open Graph / Twitter description, where the old page had one. */
  socialDescription?: string;
}

/** English metadata of a legal page exactly as before the language work (hreflang is added by the page). */
export const legacyLegalMetadata = ({
  path,
  title,
  description,
  socialDescription = description,
}: LegacyLegalMetadataInput): Metadata => {
  const url = `${SITE_URL}${path}`;
  const socialTitle = `${title} | Kerala Lottery`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: "Kerala Lottery Result Today",
      type: "website",
    },
    twitter: { card: "summary", title: socialTitle, description: socialDescription },
  };
};

/** Link renderer for an external page (new tab). */
export const externalLink = (href: string): ChunkRenderer => {
  const renderExternalLink: ChunkRenderer = (children) => (
    <a href={href} target="_blank" rel="noopener noreferrer" style={linkStyle}>
      {children}
    </a>
  );
  return renderExternalLink;
};

const BASE_TAGS: Record<string, ChunkRenderer> = {
  contact: (children) => (
    <Link href="/contact" prefetch={false} style={linkStyle}>
      {children}
    </Link>
  ),
};

const RICH_VALUES: Record<string, ReactNode> = {
  founder: FOUNDER.name,
  location: FOUNDER.location,
  email: (
    <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
      {CONTACT_EMAIL}
    </a>
  ),
};

/** English keeps its "November 14, 2026" style; other languages use their own month names. */
const formatUpdated = (locale: Locale, isoDate: string): string =>
  locale === DEFAULT_LOCALE
    ? new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Kolkata" }).format(
        new Date(`${isoDate}T12:00:00+05:30`),
      )
    : formatIsoDate(locale, isoDate);

interface LegalDocumentProps {
  locale: Locale;
  /** Unprefixed path of the page ("/privacy-policy"). */
  path: string;
  title: string;
  /** "Last Updated" date, YYYY-MM-DD. */
  updated: string;
  copy: LegalCopy;
  /** Renderers for page-specific link tags used in the copy. */
  tags?: Record<string, ChunkRenderer>;
  /** Emit BreadcrumbList JSON-LD (Home > page). */
  breadcrumb?: boolean;
}

export const LegalDocument = ({ locale, path, title, updated, copy, tags = {}, breadcrumb = false }: LegalDocumentProps) => {
  const t = getT(locale, "legal");
  const tCommon = getT(locale, "common");
  const richTags = { ...BASE_TAGS, ...tags };
  const rich = (text: string): ReactNode[] => renderRich(text, { tags: richTags, values: RICH_VALUES });
  const { intro, sections, closing } = copy;

  const renderBlock = (block: LegalBlock, key: number): ReactNode => {
    if (typeof block === "string") {
      return (
        <Typography key={key} sx={bodySx}>
          {rich(block)}
        </Typography>
      );
    }
    if (Array.isArray(block)) {
      return (
        <Box component="ul" key={key} sx={listSx}>
          {block.map((item: string, index: number) => (
            <li key={index}>{rich(item)}</li>
          ))}
        </Box>
      );
    }
    const { note } = block as { note: string };
    return (
      <Typography key={key} sx={noteSx}>
        {rich(note)}
      </Typography>
    );
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    // English JSON-LD stays as it was before the language work (no inLanguage).
    ...(locale === DEFAULT_LOCALE ? {} : { inLanguage: LOCALE_META[locale].bcp47 }),
    itemListElement: [
      { "@type": "ListItem", position: 1, name: tCommon("home"), item: localizedUrl(locale, "/") },
      { "@type": "ListItem", position: 2, name: title, item: localizedUrl(locale, path) },
    ],
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 8 }, px: { xs: 2, sm: 3 } }}>
      {breadcrumb && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      )}
      <Paper
        component="article"
        elevation={0}
        sx={{
          p: { xs: 2.5, md: 6 },
          borderRadius: "24px",
          border: "1px solid #E5E7EB",
          bgcolor: "#FFFFFF",
          overflowWrap: "break-word",
        }}
      >
        <Typography component="h1" sx={{ fontWeight: 900, mb: 1, color: "#111827", fontSize: { xs: "2rem", md: "3rem" }, lineHeight: 1.2 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: "#6B7280", mb: 4, fontWeight: 500 }}>
          {t("lastUpdated", { date: formatUpdated(locale, updated) })}
        </Typography>

        {locale !== DEFAULT_LOCALE && (
          <Typography
            role="note"
            variant="body2"
            sx={{ mb: 3, p: 1.5, borderRadius: "12px", bgcolor: "#F3F4F6", color: "#374151", lineHeight: 1.6 }}
          >
            {renderRich(t("englishPrevails"), {
              tags: {
                en: (children) => (
                  <a href={path} hrefLang="en" lang="en" style={linkStyle}>
                    {children}
                  </a>
                ),
              },
            })}
          </Typography>
        )}

        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 3 }}>{intro.map(renderBlock)}</Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3.5 }}>
          {sections.map(({ id, heading, blocks }, index) => (
            <Box component="section" key={index} id={id}>
              <Typography component="h2" sx={h2Sx}>
                {`${index + 1}. ${heading}`}
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>{blocks.map(renderBlock)}</Box>
            </Box>
          ))}
        </Box>

        {closing && (
          <Typography sx={{ ...bodySx, mt: 5, fontWeight: 700, textAlign: "center" }}>{rich(closing)}</Typography>
        )}
      </Paper>
    </Container>
  );
};
