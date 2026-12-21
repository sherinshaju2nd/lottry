import { llmsTextResponse } from "@/lib/llmsText";

// Static text from content/ plus announced bumper draws from the DB. Refreshed on demand by
// lottery/bumper edits and the 00:15 IST midnight job; daily fallback.
export const dynamic = "force-static";
export const revalidate = 86400;

export const GET = () => llmsTextResponse("llms-full.txt");
