import { Inter } from "next/font/google";

/** Self-hosted Inter (next/font) for all text and digits (--font-inter). */
export const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

/** Class names for <html>. */
export const getFontClassName = (): string => inter.variable;
