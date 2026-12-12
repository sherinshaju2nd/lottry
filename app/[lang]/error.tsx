"use client";

import React, { useEffect } from "react";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import RefreshIcon from "@mui/icons-material/Refresh";
import HomeIcon from "@mui/icons-material/Home";
import Link from "@/components/i18n/LocaleLink";
import { useT } from "@/lib/i18n/client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useT("common");

  useEffect(() => {
    console.error("Unhandled Application Error:", { message: error.message, digest: error.digest, error });
  }, [error]);

  return (
    <Container maxWidth="sm" sx={{ py: 10 }}>
      <Paper elevation={0} sx={{ p: 4, borderRadius: "16px", border: "1px solid #E5E7EB", textAlign: "center", bgcolor: "#FFFFFF" }}>
        <Alert severity="error" sx={{ mb: 3, borderRadius: "10px", textAlign: "left" }}>
          {t("errorTitle")}
        </Alert>

        {/* The raw error message is English and technical: it is logged above, not shown. */}
        <Typography variant="body1" sx={{ color: "#374151", mb: 4, lineHeight: 1.6 }}>
          {t("errorText")}
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
          <Button
            onClick={() => reset()}
            variant="contained"
            startIcon={<RefreshIcon />}
            sx={{ bgcolor: "#0B3C5D", fontWeight: 700, borderRadius: "8px", "&:hover": { bgcolor: "#0F2C59" } }}
          >
            {t("retry")}
          </Button>

          <Button
            component={Link}
            href="/"
            variant="outlined"
            startIcon={<HomeIcon />}
            sx={{ borderColor: "#6B7280", color: "#374151", fontWeight: 700, borderRadius: "8px" }}
          >
            {t("home")}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}
