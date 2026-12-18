/**
 * Lottery hub editorial content (lib/lotteryEditorialData.ts). SERVER ONLY: pass the result to
 * client components as props.
 */
import { getLotteryEditorialContent, type LotteryEditorialContent } from "@/lib/lotteryEditorialData";
import type { Locale } from "./config";

export const getLocalizedLotteryEditorial = (
  _locale: Locale,
  ...args: Parameters<typeof getLotteryEditorialContent>
): LotteryEditorialContent => getLotteryEditorialContent(...args);
