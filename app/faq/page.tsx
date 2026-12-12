"use client";

import React from "react";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpIcon from "@mui/icons-material/Help";
import { FAQ_ITEMS } from "./faqData";

export default function FAQPage() {
  const faqs = FAQ_ITEMS;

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
            fontSize: { xs: "2rem", md: "2.75rem" },
          }}
        >
          Frequently Asked Questions (FAQ)
        </Typography>
        <Typography
          variant="h6"
          sx={{
            color: "#4B5563",
            maxWidth: 600,
            mx: "auto",
            fontWeight: 500,
            lineHeight: 1.6,
          }}
        >
          Find answers to common questions about Kerala State Lottery rules, draws, ticket purchases, tax deductions, and claim procedures.
        </Typography>
      </Box>

      {/* Accordions Container */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {faqs.map((faq, index) => (
          <Accordion
            key={index}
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
                px: 3,
                py: 1,
                "&.Mui-expanded": { bgcolor: "#EBF5FF" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <HelpIcon sx={{ color: "#0B3C5D", fontSize: 20 }} />
                <Typography sx={{ fontWeight: 700, color: "#111827" }}>
                  {faq.q}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, py: 2.5, bgcolor: "#FFFFFF" }}>
              <Typography sx={{ color: "#4B5563", lineHeight: 1.7, fontWeight: 500 }}>
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Container>
  );
}
