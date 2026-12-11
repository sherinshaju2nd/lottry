import { NextRequest, NextResponse } from "next/server";
import {
  chatWithGeminiAssistant,
  chatWithGeminiAudio,
  streamChatWithGeminiAssistant,
  getCachedChatReply,
  setCachedChatReply,
} from "@/lib/gemini";
import { getCachedDrawsForLatestDates } from "@/lib/drawCache";

type ChatTurn = { role: "user" | "model"; text: string };

const MAX_MESSAGE_CHARS = 2_000;
const MAX_ANALYSIS_CONTEXT_CHARS = 6_000;
const MAX_HISTORY_TURNS = 8;

/** Accepts only well-formed history turns from the client and caps their size. */
const sanitizeHistory = (raw: unknown): ChatTurn[] =>
  (Array.isArray(raw) ? raw : [])
    .filter(
      (h): h is ChatTurn =>
        (h?.role === "user" || h?.role === "model") && typeof h?.text === "string",
    )
    .slice(-MAX_HISTORY_TURNS)
    .map(({ role, text }) => ({ role, text: text.slice(0, MAX_MESSAGE_CHARS) }));

/** Grounds the AI with the exact winning numbers of the latest 2 draw dates (not the whole table). */
const buildDrawContext = async (): Promise<string> => {
  try {
    const { data: recentDraws = [] } = await getCachedDrawsForLatestDates(2);
    return (recentDraws ?? [])
      .slice(0, 3)
      .map(
        (d) =>
          `Draw: ${d.draw_name} (${d.draw_code}) on ${d.draw_date}, 1st Prize Ticket: ${d.first?.ticket ?? "N/A"} (${d.first?.location ?? "Kerala"}), 2nd Prize: ${(d.prizes?.["2nd"] ?? []).join(", ") || "N/A"}, 3rd Prize: ${(d.prizes?.["3rd"] ?? []).slice(0, 5).join(", ")}`,
      )
      .join("\n");
  } catch (e: unknown) {
    console.warn("Could not fetch draw context for chat:", e instanceof Error ? e.message : String(e));
    return "";
  }
};

const textStreamHeaders = (cache: "hit" | "miss") => ({
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Accel-Buffering": "no",
  "X-AI-Cache": cache,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      message = "",
      audio,
      mimeType = "audio/m4a",
      stream = false,
      analysisContext,
    } = body ?? {};
    const history = sanitizeHistory(body?.history);
    const userMessage = typeof message === "string" ? message.trim().slice(0, MAX_MESSAGE_CHARS) : "";

    if (!userMessage && !audio) {
      return NextResponse.json(
        { success: false, error: "Either message or audio is required." },
        { status: 400 },
      );
    }

    const drawContext = await buildDrawContext();
    // Optional: the pattern-analysis panel sends a summary of what is on screen so quick
    // questions ("which digits are hottest?") are answered from that exact report.
    const screenContext =
      typeof analysisContext === "string" && analysisContext.trim()
        ? `\n\nPattern analysis currently shown to the user:\n${analysisContext.slice(0, MAX_ANALYSIS_CONTEXT_CHARS)}`
        : "";
    const contextData = `${drawContext}${screenContext}`;

    // Audio-based chat request (mobile app)
    if (audio) {
      const audioResult = await chatWithGeminiAudio(audio, mimeType, history, drawContext);
      return NextResponse.json({
        success: true,
        user_transcript: audioResult.user_transcript,
        reply: audioResult.reply,
      });
    }

    // First questions (incl. quick-query chips) are cached briefly: same question + same data → instant answer.
    const cacheable = !history.some((h) => h.role === "user");
    const cached = cacheable ? getCachedChatReply(userMessage, contextData) : null;

    if (!stream) {
      const reply = cached ?? (await chatWithGeminiAssistant(userMessage, history, contextData));
      if (cacheable && !cached) setCachedChatReply(userMessage, reply, contextData);
      return NextResponse.json({ success: true, reply, cached: Boolean(cached) });
    }

    if (cached) {
      return new Response(cached, { headers: textStreamHeaders("hit") });
    }

    // Pull the first chunk before answering so a total failure still returns a JSON error.
    const generator = streamChatWithGeminiAssistant({ userMessage, history, contextData });
    const first = await generator.next();
    const firstChunk = first.done ? "" : first.value;
    const encoder = new TextEncoder();

    const responseStream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let full = firstChunk;
        controller.enqueue(encoder.encode(firstChunk));
        try {
          for await (const chunk of generator) {
            full += chunk;
            controller.enqueue(encoder.encode(chunk));
          }
          if (cacheable) setCachedChatReply(userMessage, full, contextData);
        } catch (err: unknown) {
          console.error("AI chat stream interrupted:", err instanceof Error ? err.message : String(err));
          controller.enqueue(encoder.encode("\n\n⚠️ Answer interrupted. Please ask again."));
        } finally {
          controller.close();
        }
      },
      async cancel() {
        await generator.return(undefined);
      },
    });

    return new Response(responseStream, { headers: textStreamHeaders("miss") });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Failed to process chat message.";
    console.error("AI Chat Route Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: msg.includes("Gemini")
          ? "The AI assistant is busy right now. Please try again in a few seconds."
          : msg,
      },
      { status: 503 },
    );
  }
}
