import type { Metadata } from "next";
import React from "react";
import Link from "@/components/i18n/LocaleLink";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import EventNoteIcon from "@mui/icons-material/EventNote";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import VerifiedIcon from "@mui/icons-material/Verified";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import TabletMacIcon from "@mui/icons-material/TabletMac";
import ComputerIcon from "@mui/icons-material/Computer";
import BalanceIcon from "@mui/icons-material/Balance";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { CONTACT_EMAIL, FOUNDER, founderPersonSchema } from "@/lib/siteAuthor";
import { DEFAULT_LOCALE, LOCALE_META, SITE_URL } from "@/lib/i18n/config";
import { localizedUrl } from "@/lib/i18n/paths";
import { buildPageMetadata, withLanguageAlternates } from "@/lib/i18n/metadata";
import { getT, resolveLocale } from "@/lib/i18n/server";
import type { MessageKey } from "@/lib/i18n/messages";
import { renderRich } from "@/components/i18n/RichText";

const PATH = "/about";

type AboutKey = MessageKey<"about">;

// ---------- Design tokens ----------
const NAVY = "#0B3C5D";
const INK = "#111827";
const BODY = "#374151";
const MUTED = "#6B7280";
const BORDER = "#E5E7EB";

const bodySx = { color: BODY, lineHeight: 1.75, fontSize: { xs: "0.975rem", md: "1.02rem" } } as const;
const h2Sx = {
  fontWeight: 900,
  color: INK,
  fontSize: { xs: "1.5rem", md: "1.9rem" },
  letterSpacing: "-0.02em",
  overflowWrap: "break-word",
  mb: 2,
} as const;
const cardSx = {
  p: { xs: 3, md: 4 },
  borderRadius: "24px",
  border: `1px solid ${BORDER}`,
  bgcolor: "#FFFFFF",
} as const;
const linkStyle = { color: NAVY, fontWeight: 700, overflowWrap: "anywhere" } as const;

// ---------- Content (message keys; text lives in lib/i18n/messages/about.ts) ----------
const PRINCIPLES: AboutKey[] = ["principleClarity", "principleAccuracy", "principleConvenience", "principleResponsible"];

const OFFERINGS: { title: AboutKey; text: AboutKey; icon: React.ReactNode; tint: { bg: string; fg: string } }[] = [
  { title: "offer1Title", text: "offer1Text", icon: <EmojiEventsIcon />, tint: { bg: "#FEF3C7", fg: "#B45309" } },
  { title: "offer2Title", text: "offer2Text", icon: <CalendarMonthIcon />, tint: { bg: "#DBEAFE", fg: "#1D4ED8" } },
  { title: "offer3Title", text: "offer3Text", icon: <EventNoteIcon />, tint: { bg: "#EDE9FE", fg: "#6D28D9" } },
  { title: "offer4Title", text: "offer4Text", icon: <ConfirmationNumberIcon />, tint: { bg: "#DCFCE7", fg: "#15803D" } },
];

const WE_ARE: AboutKey[] = ["weAre1", "weAre2", "weAre3"];
const WE_ARE_NOT: AboutKey[] = ["weAreNot1", "weAreNot2", "weAreNot3"];

const DEVICES: { label: AboutKey; icon: React.ReactNode }[] = [
  { label: "deviceMobile", icon: <SmartphoneIcon /> },
  { label: "deviceTablet", icon: <TabletMacIcon /> },
  { label: "deviceDesktop", icon: <ComputerIcon /> },
];

const TOC: { id: string; label: AboutKey }[] = [
  { id: "founder", label: "founderHeading" },
  { id: "mission", label: "missionHeading" },
  { id: "what-we-offer", label: "tocOffer" },
  { id: "sourcing", label: "tocSourcing" },
  { id: "corrections", label: "correctionsHeading" },
  { id: "accuracy", label: "tocAccuracy" },
  { id: "independent", label: "tocIndependent" },
  { id: "responsible-use", label: "tocResponsible" },
  { id: "contact", label: "tocContact" },
];

const SOURCING_STEPS: AboutKey[] = ["sourcingLive", "sourcingOfficial", "sourcingCheck", "sourcingGazette"];
const FOUNDER_BIO: AboutKey[] = ["founderBio1", "founderBio2", "founderBio3"];

// ---------- Inline renderers for translated sentences ----------
const mailLink = (children: React.ReactNode): React.ReactNode => (
  <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
    {children}
  </a>
);

const correctionMailLink = (children: React.ReactNode): React.ReactNode => (
  <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Correction request")}`} style={linkStyle}>
    {children}
  </a>
);

const officialSiteLink = (children: React.ReactNode): React.ReactNode => (
  <a href="https://statelottery.kerala.gov.in/" target="_blank" rel="noopener noreferrer" style={linkStyle}>
    {children}
  </a>
);

const disclaimerLink = (children: React.ReactNode): React.ReactNode => (
  <Link href="/disclaimer" prefetch={false} style={linkStyle}>
    {children}
  </Link>
);

// ---------- Small presentational helpers ----------
const IconBadge = ({
  children,
  bg,
  fg,
  size = 48,
}: {
  children: React.ReactNode;
  bg: string;
  fg: string;
  size?: number;
}) => (
  <Box
    aria-hidden
    sx={{
      width: size,
      height: size,
      flexShrink: 0,
      borderRadius: "14px",
      bgcolor: bg,
      color: fg,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </Box>
);

const CtaLink = ({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) => (
  <Link href={href} prefetch={false} style={{ textDecoration: "none", maxWidth: "100%" }}>
    <Box
      component="span"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
        px: 2.5,
        py: 1.25,
        borderRadius: "12px",
        fontWeight: 800,
        fontSize: "0.95rem",
        maxWidth: "100%",
        transition: "transform 0.15s ease, background-color 0.15s ease",
        ...(variant === "primary"
          ? { bgcolor: "#FFFFFF", color: NAVY, "&:hover": { bgcolor: "#F1F5F9", transform: "translateY(-1px)" } }
          : {
              color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.4)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.1)", transform: "translateY(-1px)" },
            }),
      }}
    >
      {children}
    </Box>
  </Link>
);

// ---------- Metadata ----------
const EN_PAGE_URL = `${SITE_URL}${PATH}`;
const EN_DESCRIPTION =
  "About Kerala Lottery Result Today: an independent information website that makes Kerala lottery results, winning numbers, draw schedules and prize details simple to find and understand.";

/** English metadata exactly as before the language work (only hreflang is added). */
const EN_METADATA: Metadata = {
  title: "About Us",
  description: EN_DESCRIPTION,
  alternates: { canonical: EN_PAGE_URL },
  openGraph: {
    title: "About Us | Kerala Lottery",
    description: EN_DESCRIPTION,
    url: EN_PAGE_URL,
    siteName: "Kerala Lottery Result Today",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "About Us | Kerala Lottery",
    description: EN_DESCRIPTION,
  },
};

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  if (locale === DEFAULT_LOCALE) return withLanguageAlternates(EN_METADATA, PATH);
  const t = getT(locale, "about");
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("metaTitle"),
    description: t("metaDescription"),
    twitter: { card: "summary" },
  });
}

// ---------- Page ----------
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "about");
  const tc = getT(locale, "common");
  const isEnglish = locale === DEFAULT_LOCALE;
  const pageUrl = localizedUrl(locale, PATH);
  // English JSON-LD stays as it was before the language work (no inLanguage).
  const inLanguage = isEnglish ? {} : { inLanguage: LOCALE_META[locale].bcp47 };
  const founderRole = t("founderRole");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: t("metaTitle"),
      url: pageUrl,
      description: t("metaDescription"),
      ...inLanguage,
      isPartOf: { "@type": "WebSite", name: "Kerala Lottery Result Today", url: SITE_URL },
      mainEntity: { "@id": founderPersonSchema["@id"] },
    },
    {
      "@context": "https://schema.org",
      ...founderPersonSchema,
      jobTitle: founderRole,
      description: t("founderShortBio"),
      homeLocation: { ...founderPersonSchema.homeLocation, name: t("founderLocation") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("home"), item: localizedUrl(locale, "/") },
        { "@type": "ListItem", position: 2, name: t("metaTitle"), item: pageUrl },
      ],
    },
  ];

  const mailValues = { email: CONTACT_EMAIL, name: FOUNDER.name, locality: FOUNDER.locality };

  return (
    <Box sx={{ bgcolor: "#F8FAFC", pb: { xs: 6, md: 10 } }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <Box
        component="header"
        sx={{
          background: `linear-gradient(135deg, ${NAVY} 0%, #1E5A85 60%, #0F766E 100%)`,
          color: "#FFFFFF",
          pt: { xs: 6, md: 10 },
          pb: { xs: 8, md: 12 },
        }}
      >
        <Container maxWidth="md">
          <Box
            component="span"
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.5,
              py: 0.5,
              borderRadius: "999px",
              bgcolor: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.25)",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              mb: 2.5,
            }}
          >
            <VerifiedIcon sx={{ fontSize: 16 }} /> {t("heroBadge")}
          </Box>
          <Typography
            component="h1"
            sx={{
              fontWeight: 900,
              fontSize: { xs: isEnglish ? "2.4rem" : "2rem", md: "3.5rem" },
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              overflowWrap: "break-word",
              mb: 2.5,
            }}
          >
            {t("heading")}
          </Typography>
          <Typography sx={{ fontSize: { xs: "1.05rem", md: "1.2rem" }, lineHeight: 1.7, opacity: 0.92, maxWidth: 720 }}>
            {t("heroIntro")}
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, mt: 4 }}>
            <CtaLink href="/">
              {t("ctaTodayResults")} <ArrowForwardIcon sx={{ fontSize: 18 }} />
            </CtaLink>
            <CtaLink href="/search" variant="ghost">
              {t("ctaCheckTicket")}
            </CtaLink>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: { xs: -5, md: -7 } }}>
        {/* Why we exist */}
        <Box sx={{ ...cardSx, boxShadow: "0 20px 40px -24px rgba(15,23,42,0.25)" }}>
          <Typography sx={bodySx}>{t("whyIntro")}</Typography>
        </Box>

        {/* On this page */}
        <Box component="nav" aria-label={t("tocAria")} sx={{ mt: 3, display: "flex", flexWrap: "wrap", gap: 1 }}>
          {TOC.map(({ id, label }) => (
            <Box
              key={id}
              component="a"
              href={`#${id}`}
              sx={{
                px: 1.75,
                py: 0.75,
                borderRadius: "999px",
                border: `1px solid ${BORDER}`,
                bgcolor: "#FFFFFF",
                color: NAVY,
                fontSize: "0.85rem",
                fontWeight: 700,
                textDecoration: "none",
                maxWidth: "100%",
                "&:hover": { bgcolor: "#EFF6FF", borderColor: "#BFDBFE" },
              }}
            >
              {t(label)}
            </Box>
          ))}
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: { xs: 5, md: 7 }, mt: { xs: 5, md: 7 } }}>
          {/* Founder / who runs this site (E-E-A-T) */}
          <Box component="section" id="founder" sx={{ ...cardSx, scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("founderHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2.5, sm: 4 }, alignItems: { sm: "flex-start" } }}>
              <Box
                component="img"
                src={FOUNDER.photo}
                alt={t("founderPhotoAlt", { name: FOUNDER.name, role: founderRole })}
                width={240}
                height={300}
                sx={{
                  width: { xs: 160, sm: 200 },
                  height: "auto",
                  aspectRatio: "4 / 5",
                  objectFit: "cover",
                  borderRadius: "20px",
                  border: `1px solid ${BORDER}`,
                  flexShrink: 0,
                }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography component="h3" sx={{ fontWeight: 900, color: INK, fontSize: { xs: "1.3rem", md: "1.5rem" } }}>
                  {FOUNDER.name}
                </Typography>
                <Typography sx={{ fontWeight: 700, color: NAVY, mb: 0.5 }}>
                  {founderRole} · {t("founderExpertise")}
                </Typography>
                <Typography sx={{ color: MUTED, fontSize: "0.92rem", mb: 2 }}>{t("founderLocation")}</Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                  {FOUNDER_BIO.map((key) => (
                    <Typography key={key} sx={bodySx}>
                      {t(key)}
                    </Typography>
                  ))}
                  <Typography sx={bodySx}>
                    {t("emailLabel")}{" "}
                    <a href={`mailto:${CONTACT_EMAIL}`} style={linkStyle}>
                      {CONTACT_EMAIL}
                    </a>
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Sourcing & verification process */}
          <Box component="section" id="sourcing" sx={{ scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("sourcingHeading")}
            </Typography>
            <Box component="ol" sx={{ ...bodySx, pl: 3, m: 0, display: "flex", flexDirection: "column", gap: 1.5 }}>
              {SOURCING_STEPS.map((key) => (
                <li key={key}>{renderRich(t(key), { tags: { site: officialSiteLink } })}</li>
              ))}
            </Box>
          </Box>

          {/* Corrections policy */}
          <Box component="section" id="corrections" sx={{ ...cardSx, scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("correctionsHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography sx={bodySx}>
                {renderRich(t("corrections1", mailValues), { tags: { mail: correctionMailLink } })}
              </Typography>
              <Typography sx={bodySx}>{t("corrections2")}</Typography>
              <Typography sx={bodySx}>{t("correctionsHandledBy", { name: FOUNDER.name })}</Typography>
            </Box>
          </Box>

          {/* Mission */}
          <Box component="section" id="mission" sx={{ scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("missionHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography sx={bodySx}>{t("mission1")}</Typography>
              <Typography sx={bodySx}>{t("mission2")}</Typography>
            </Box>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, mt: 3, display: "flex", flexWrap: "wrap", gap: 1.25 }}>
              {PRINCIPLES.map((principle) => (
                <Box
                  component="li"
                  key={principle}
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.75,
                    px: 1.75,
                    py: 1,
                    borderRadius: "12px",
                    bgcolor: "#ECFDF5",
                    color: "#047857",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    maxWidth: "100%",
                  }}
                >
                  <CheckCircleIcon sx={{ fontSize: 18, flexShrink: 0 }} /> {t(principle)}
                </Box>
              ))}
            </Box>
          </Box>

          {/* What we offer */}
          <Box component="section" id="what-we-offer" sx={{ scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("offerHeading")}
            </Typography>
            <Typography sx={{ ...bodySx, mb: 3 }}>{t("offerIntro")}</Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2.5,
              }}
            >
              {OFFERINGS.map(({ title, text, icon, tint }, index) => (
                <Box
                  component="article"
                  key={title}
                  sx={{
                    ...cardSx,
                    p: 3,
                    minWidth: 0,
                    transition: "box-shadow 0.2s ease, transform 0.2s ease",
                    "&:hover": { boxShadow: "0 16px 32px -20px rgba(15,23,42,0.3)", transform: "translateY(-2px)" },
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2 }}>
                    <IconBadge bg={tint.bg} fg={tint.fg}>
                      {icon}
                    </IconBadge>
                    <Typography aria-hidden sx={{ fontWeight: 900, fontSize: "1.75rem", color: "#E2E8F0" }}>
                      {`0${index + 1}`}
                    </Typography>
                  </Box>
                  <Typography component="h3" sx={{ fontWeight: 800, color: INK, fontSize: "1.1rem", mb: 1, overflowWrap: "break-word" }}>
                    {`${index + 1}. ${t(title)}`}
                  </Typography>
                  <Typography sx={{ ...bodySx, fontSize: "0.95rem" }}>{t(text)}</Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Accuracy */}
          <Box component="section" id="accuracy" sx={{ ...cardSx, scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("accuracyHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography sx={bodySx}>{t("accuracy1")}</Typography>
              <Typography sx={bodySx}>{t("accuracy2")}</Typography>
            </Box>
            <Box
              role="note"
              sx={{
                mt: 3,
                p: { xs: 2, md: 2.5 },
                display: "flex",
                gap: 1.5,
                borderRadius: "16px",
                bgcolor: "#FFFBEB",
                border: "1px solid #FDE68A",
              }}
            >
              <WarningAmberIcon sx={{ color: "#D97706", mt: 0.25, flexShrink: 0 }} />
              <Typography sx={{ ...bodySx, fontWeight: 600, color: "#78350F", minWidth: 0 }}>{t("accuracyNote")}</Typography>
            </Box>
          </Box>

          {/* Independence */}
          <Box component="section" id="independent" sx={{ scrollMarginTop: 96 }}>
            <Typography component="h2" sx={h2Sx}>
              {t("independentHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}>
              <Typography sx={bodySx}>{t("independent1")}</Typography>
              <Typography sx={bodySx}>{t("independent2")}</Typography>
              <Typography sx={bodySx}>{t("independent3")}</Typography>
            </Box>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 2.5 }}>
              {[
                { label: t("weAre"), items: WE_ARE, Icon: CheckCircleIcon, fg: "#15803D", bg: "#F0FDF4", border: "#BBF7D0" },
                { label: t("weAreNot"), items: WE_ARE_NOT, Icon: CancelIcon, fg: "#B91C1C", bg: "#FEF2F2", border: "#FECACA" },
              ].map(({ label, items, Icon, fg, bg, border }) => (
                <Box key={label} sx={{ p: 3, minWidth: 0, borderRadius: "20px", bgcolor: bg, border: `1px solid ${border}` }}>
                  <Typography sx={{ fontWeight: 800, color: fg, mb: 1.5, textTransform: "uppercase", fontSize: "0.8rem", letterSpacing: "0.06em" }}>
                    {label}
                  </Typography>
                  <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 1.25 }}>
                    {items.map((item) => (
                      <Box component="li" key={item} sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
                        <Icon sx={{ fontSize: 20, color: fg, mt: 0.25, flexShrink: 0 }} />
                        <Typography sx={{ ...bodySx, fontSize: "0.95rem", minWidth: 0 }}>{t(item)}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          {/* User experience */}
          <Box component="section" sx={{ ...cardSx }}>
            <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: { xs: 3, md: 5 }, alignItems: { md: "center" } }}>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography component="h2" sx={h2Sx}>
                  {t("uxHeading")}
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Typography sx={bodySx}>{t("ux1")}</Typography>
                  <Typography sx={bodySx}>{t("ux2")}</Typography>
                </Box>
              </Box>
              <Box sx={{ display: "flex", flexDirection: { xs: "row", md: "column" }, flexWrap: "wrap", gap: 1.5, justifyContent: "center" }}>
                {DEVICES.map(({ label, icon }) => (
                  <Box
                    key={label}
                    sx={{
                      display: "flex",
                      flexDirection: { xs: "column", md: "row" },
                      alignItems: "center",
                      gap: 1,
                      px: 2,
                      py: 1.5,
                      borderRadius: "14px",
                      bgcolor: "#F1F5F9",
                      color: NAVY,
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      textAlign: "center",
                      minWidth: { md: 140 },
                    }}
                  >
                    {icon}
                    {t(label)}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Responsible use */}
          <Box component="section" id="responsible-use" sx={{ scrollMarginTop: 96 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <IconBadge bg="#E0F2FE" fg="#0369A1">
                <BalanceIcon />
              </IconBadge>
              <Typography component="h2" sx={{ ...h2Sx, mb: 0, minWidth: 0 }}>
                {t("responsibleHeading")}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography sx={bodySx}>{t("responsible1")}</Typography>
              <Typography sx={bodySx}>{t("responsible2")}</Typography>
              <Typography sx={{ ...bodySx, color: MUTED, fontSize: "0.92rem" }}>
                {renderRich(t("readDisclaimer"), { tags: { link: disclaimerLink } })}
              </Typography>
            </Box>
          </Box>

          {/* Contact */}
          <Box
            component="section"
            id="contact"
            sx={{
              scrollMarginTop: 96,
              p: { xs: 3, md: 5 },
              borderRadius: "28px",
              bgcolor: "#EFF6FF",
              border: "1px solid #BFDBFE",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
              <IconBadge bg="#FFFFFF" fg={NAVY}>
                <ChatBubbleOutlineIcon />
              </IconBadge>
              <Typography component="h2" sx={{ ...h2Sx, mb: 0, minWidth: 0 }}>
                {t("contactHeading")}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <Typography sx={bodySx}>{renderRich(t("contact1", mailValues), { tags: { mail: mailLink } })}</Typography>
              <Typography sx={bodySx}>{t("contact2")}</Typography>
            </Box>
            <Link href="/contact" prefetch={false} style={{ textDecoration: "none", display: "inline-block", marginTop: 24, maxWidth: "100%" }}>
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 3,
                  py: 1.5,
                  borderRadius: "12px",
                  bgcolor: NAVY,
                  color: "#FFFFFF",
                  fontWeight: 800,
                  "&:hover": { bgcolor: "#082B43" },
                }}
              >
                {t("contactCta")} <ArrowForwardIcon sx={{ fontSize: 18, flexShrink: 0 }} />
              </Box>
            </Link>
          </Box>

          {/* Commitment */}
          <Box
            component="section"
            sx={{
              p: { xs: 3.5, md: 6 },
              borderRadius: "28px",
              background: `linear-gradient(135deg, ${NAVY} 0%, #1E5A85 100%)`,
              color: "#FFFFFF",
              textAlign: "center",
            }}
          >
            <Typography component="h2" sx={{ ...h2Sx, color: "#FFFFFF" }}>
              {t("commitmentHeading")}
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 680, mx: "auto" }}>
              <Typography sx={{ lineHeight: 1.75, opacity: 0.92 }}>{t("commitment1")}</Typography>
              <Typography sx={{ lineHeight: 1.75, opacity: 0.92 }}>{t("commitment2")}</Typography>
              <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", mt: 1 }}>{t("commitmentThanks")}</Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
