/**
 * Browser-side readers for /api/draws (served from the server data cache + CDN), so client pages
 * never query Supabase directly. Each returns a safe fallback and logs on failure.
 */
import type { LotteryRecord, PostponedDraw, StructuredDrawResult } from "./supabase";

const getJson = async <T>(url: string, pick: (body: Record<string, unknown>) => T | undefined, fallback: T): Promise<T> => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = (await res.json()) as Record<string, unknown>;
    return pick(body) ?? fallback;
  } catch (err: unknown) {
    console.warn(`[drawsApiClient] ${url} failed:`, err instanceof Error ? err.message : String(err));
    return fallback;
  }
};

export const fetchLotteriesFromApi = (): Promise<LotteryRecord[]> =>
  getJson("/api/draws?type=lotteries", (b) => b.lotteries as LotteryRecord[] | undefined, []);

export const fetchPostponedFromApi = (date: string): Promise<PostponedDraw[]> =>
  getJson(`/api/draws?type=postponed&date=${encodeURIComponent(date)}`, (b) => b.list as PostponedDraw[] | undefined, []);

export const fetchDrawsForDateFromApi = (date: string): Promise<StructuredDrawResult[]> =>
  getJson(`/api/draws?type=date&date=${encodeURIComponent(date)}`, (b) => b.results as StructuredDrawResult[] | undefined, []);

export const fetchRecentDrawsFromApi = (limit: number): Promise<StructuredDrawResult[]> =>
  getJson(`/api/draws?type=recent&limit=${limit}`, (b) => b.results as StructuredDrawResult[] | undefined, []);
