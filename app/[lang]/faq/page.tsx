import { Fragment } from "react";
import Container from "@mui/material/Container";
import { DisplayAd, MultiplexAd } from "@/components/ads/Ads";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpIcon from "@mui/icons-material/Help";
import { getT, resolveLocale } from "@/lib/i18n/server";
import { getFaqItems } from "./faqData";

/** Server-rendered: only the current language's questions reach the page. */
/** In-content ad after this many questions (only when more questions follow it). */
const AD_AFTER_QUESTIONS = 5;

export default async function FAQPage({ params }: PageProps<"/[lang]/faq">) {
  const locale = await resolveLocale(params);
  const t = getT(locale, "faq");
  const faqs = getFaqItems(locale);

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Title Header */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 800,
            color: "#0B3C5D",
            mb: 2,
            fontSize: { xs: "1.75rem", sm: "2rem", md: "2.75rem" },
            overflowWrap: "break-word",
          }}
        >
          {t("heading")}
        </Typography>
        <Typography
          variant="h6"
          component="p"
          sx={{
            color: "#4B5563",
            maxWidth: 600,
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.6,
          }}
        >
          {t("intro")}
        </Typography>
      </Box>

      {/* Accordions Container */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {faqs.map(({ q, a }, index) => (
          <Fragment key={`faq-${index}`}>
          {index === AD_AFTER_QUESTIONS && <DisplayAd variant="square" sx={{ my: { xs: 4, md: 5 } }} />}
          <Accordion
            elevation={0}
            sx={{
              border: "1px solid #E5E7EB",
              borderRadius: "12px !important",
              overflow: "hidden",
              "&:before": { display: "none" },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "#0B3C5D" }} />}
              sx={{
                bgcolor: "#F9FAFB",
                px: { xs: 2, sm: 3 },
                py: 1,
                "&.Mui-expanded": { bgcolor: "#EBF5FF" },
                "& .MuiAccordionSummary-content": { minWidth: 0 },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1.5, minWidth: 0 }}>
                <HelpIcon sx={{ color: "#0B3C5D", fontSize: 20, mt: 0.25, flexShrink: 0 }} />
                <Typography sx={{ fontWeight: 700, color: "#111827", overflowWrap: "break-word" }}>
                  {q}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 2, sm: 3 }, py: 2.5, bgcolor: "#FFFFFF" }}>
              <Typography sx={{ color: "#4B5563", lineHeight: 1.7, fontWeight: 500, overflowWrap: "break-word" }}>{a}</Typography>
            </AccordionDetails>
          </Accordion>
          </Fragment>
        ))}
      </Box>

      <MultiplexAd />
    </Container>
  );
}
