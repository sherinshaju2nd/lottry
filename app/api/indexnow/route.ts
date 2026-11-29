import { NextRequest, NextResponse } from "next/server";
import { submitUrlsToIndexNow } from "@/lib/indexNow";
import { isAuthorizedCronRequest } from "@/lib/cronAuth";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  if (!(await isAuthorizedCronRequest(request))) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(await submitUrlsToIndexNow());
}

export async function POST(request: NextRequest) {
  if (!(await isAuthorizedCronRequest(request))) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body: unknown = await request.json().catch((err: unknown) => {
      console.warn("[indexnow] invalid JSON body:", err instanceof Error ? err.message : String(err));
      return {};
    });
    const urlList = (body as { urlList?: unknown })?.urlList;
    const result = await submitUrlsToIndexNow(Array.isArray(urlList) ? urlList.filter((u): u is string => typeof u === "string") : undefined);
    return NextResponse.json(result);
  } catch (err: unknown) {
    const error = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error }, { status: 500 });
  }
}
