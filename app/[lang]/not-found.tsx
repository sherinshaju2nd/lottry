"use client";

import React from "react";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import HomeIcon from "@mui/icons-material/Home";
import Link from "@/components/i18n/LocaleLink";
import { useT } from "@/lib/i18n/client";

export default function NotFound() {
  const t = useT("common");
  return (
    <Container maxWidth="sm" sx={{ py: 12 }}>
      <Paper elevation={0} sx={{ p: 5, borderRadius: "16px", border: "1px solid #E5E7EB", textAlign: "center", bgcolor: "#FFFFFF" }}>
        <Typography variant="h1" sx={{ fontWeight: 900, color: "#0B3C5D", mb: 1, fontSize: "4rem" }}>
          404
        </Typography>

        <Typography variant="h5" sx={{ fontWeight: 800, color: "#111827", mb: 1, lineHeight: 1.4 }}>
          {t("notFoundTitle")}
        </Typography>

        <Typography variant="body2" sx={{ color: "#6B7280", mb: 4, lineHeight: 1.6 }}>
          {t("notFoundText")}
        </Typography>

        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Button
            component={Link}
            href="/"
            variant="contained"
            startIcon={<HomeIcon />}
            sx={{ bgcolor: "#0B3C5D", fontWeight: 700, px: 3, py: 1.2, borderRadius: "8px", lineHeight: 1.4, "&:hover": { bgcolor: "#0F2C59" } }}
          >
            {t("notFoundHome")}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
