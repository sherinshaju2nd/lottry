import { NextRequest, NextResponse } from "next/server";
import { refreshAfterDrawChange } from "@/lib/drawRevalidation";
import { revalidatePageInAllLocales } from "@/lib/i18n/revalidate";
import {
  getPostponedDraws,
  savePostponedDraw,
  deletePostponedDraw,
} from "@/lib/supabase";
import { isAuthorizedAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const date = searchParams.get("date") || undefined;
    const list = await getPostponedDraws(date);
    return NextResponse.json({ success: true, list });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to fetch postponed draws";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required" },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    if (!body.draw_date || !body.reason) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: draw_date and reason" },
        { status: 400 }
      );
    }

    const result = await savePostponedDraw({
      id: body.id,
      draw_date: body.draw_date,
      lottery_code: body.lottery_code || "ALL",
      status: body.status || "postponed",
      reason: body.reason,
      rescheduled_date: body.rescheduled_date || null,
      disable_cron: body.disable_cron ?? true,
    });

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 500 });
    }
    await refreshAfterDrawChange({ lottery_code: body.lottery_code, draw_date: body.draw_date });
    // Today's draw moved to a later date: the upcoming-draws page must show the new date too.
    if (body.rescheduled_date) revalidatePageInAllLocales("/kerala-lottery-result-tomorrow");

    return NextResponse.json({
      success: true,
      message: "Postponed / no-draw date saved successfully",
      data: result.data,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to save postponed draw";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorizedAdmin(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized: Admin session required" },
      { status: 401 }
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const idParam = searchParams.get("id");
    if (!idParam) {
      return NextResponse.json(
        { success: false, error: "Missing id parameter" },
        { status: 400 }
      );
    }

    const id = parseInt(idParam, 10);
    const success = await deletePostponedDraw(id);
    if (!success) {
      return NextResponse.json(
        { success: false, error: "Failed to delete postponed entry" },
        { status: 500 }
      );
    }
    await refreshAfterDrawChange(null); // postponement list is cached with the draw data

    return NextResponse.json({
      success: true,
      message: "Postponed entry deleted successfully",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Delete error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
