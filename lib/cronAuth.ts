import type { NextRequest } from "next/server";
import { safeEqual } from "./admin-auth";
import { getAppConfigValue } from "./supabase";

/**
 * Auth for pg_cron calls (/api/cron).
 * Secret: CRON_SECRET env, or app_config.cron_secret when the env is not set (same rule as before).
 * Accepts `Authorization: Bearer <secret>` or `x-cron-secret: <secret>`. Fails closed.
 * The env path needs no database read, so unauthenticated hits cost nothing.
 */
export const isAuthorizedCronRequest = async (req: NextRequest): Promise<boolean> => {
  const secret = process.env.CRON_SECRET || (await getAppConfigValue("cron_secret")) || "";
  if (!secret) return false;
  const bearer = req.headers.get("authorization") ?? "";
  const custom = req.headers.get("x-cron-secret") ?? "";
  return safeEqual(bearer, `Bearer ${secret}`) || safeEqual(custom, secret);
};
