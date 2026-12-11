import { NextRequest, NextResponse } from "next/server";
import { isAuthorizedAdmin } from "@/lib/admin-auth";
import { refreshAfterDrawChange } from "@/lib/drawRevalidation";
import { queryDrawStatuses, saveDrawStatus } from "@/lib/supabase";
import { isDrawStatus } from "@/lib/drawStatus";

export const dynamic = "force-dynamic";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const CODE_RE = /^[A-Z0-9]{1,10}$/;

const unauthorized = () =>
  NextResponse.json({ success: false, error: "Unauthorized: Admin session required" }, { status: 401 });

/** Statuses for one date, read straight from the database (no cache) for the admin panel. */
export async function GET(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) return unauthorized();
  const date = req.nextUrl.searchParams.get("date") ?? "";
  if (!DATE_RE.test(date)) {
    return NextResponse.json({ success: false, error: "date must be YYYY-MM-DD" }, { status: 400 });
  }
  try {
    const list = await queryDrawStatuses(date);
    return NextResponse.json({ success: true, list }, { headers: { "Cache-Control": "no-store" } });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error("[admin/draw-status] GET failed:", message);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

/**
 * Body: { draw_date: "YYYY-MM-DD", lottery_code: "KR", status: "live" | "completed" | null }.
 * null clears the status (the pages then show no badge).
 */
export async function POST(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) return unauthorized();

  let body: { draw_date?: unknown; lottery_code?: unknown; status?: unknown };
  try {
    body = await req.json();
  } catch (err: unknown) {
    return NextResponse.json(
      { success: false, error: `Invalid JSON body: ${err instanceof Error ? err.message : String(err)}` },
      { status: 400 },
    );
  }

  const drawDate = typeof body.draw_date === "string" ? body.draw_date : "";
  const lotteryCode = typeof body.lottery_code === "string" ? body.lottery_code.trim().toUpperCase() : "";
  const status = body.status ?? null;

  if (!DATE_RE.test(drawDate) || !CODE_RE.test(lotteryCode)) {
    return NextResponse.json(
      { success: false, error: "draw_date (YYYY-MM-DD) and lottery_code are required" },
      { status: 400 },
    );
  }
  if (status !== null && !isDrawStatus(status)) {
    return NextResponse.json(
      { success: false, error: 'status must be "live", "completed" or null' },
      { status: 400 },
    );
  }

  const result = await saveDrawStatus(drawDate, lotteryCode, status);
  if (!result.success) {
    return NextResponse.json({ success: false, error: result.error ?? "Failed to save status" }, { status: 500 });
  }

  await refreshAfterDrawChange({ lottery_code: lotteryCode, draw_date: drawDate });
  return NextResponse.json({ success: true, data: result.data ?? null });
}
