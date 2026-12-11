/**
 * Browser client for /api/ai/chat with streaming.
 * Renders the answer as Gemini writes it (first words in well under a second) instead of
 * waiting for the whole reply.
 */

export type AiChatTurn = { role: "user" | "model"; text: string };

export interface StreamAiChatOptions {
  message: string;
  history?: AiChatTurn[];
  /** Optional on-screen report summary to answer from (pattern analysis panel). */
  analysisContext?: string;
  /** Called with the full text so far each time a chunk arrives. */
  onText?: (textSoFar: string) => void;
  signal?: AbortSignal;
}

export interface StreamAiChatResult {
  text: string;
  /** True when the server answered from its short-lived cache. */
  cached: boolean;
  /** Wall-clock time until the first words appeared, in ms. */
  firstTokenMs: number;
  totalMs: number;
}

const BUSY_MESSAGE = "The AI assistant is busy right now. Please try again in a few seconds.";

export const streamAiChat = async ({
  message,
  history = [],
  analysisContext,
  onText,
  signal,
}: StreamAiChatOptions): Promise<StreamAiChatResult> => {
  const startedAt = performance.now();
  const response = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, analysisContext, stream: true }),
    signal,
  });

  // Errors (and old servers) come back as JSON; answers come back as a text stream.
  const contentType = response.headers.get("content-type") ?? "";
  if (!response.ok || contentType.includes("application/json")) {
    const data: { success?: boolean; reply?: string; error?: string } = await response
      .json()
      .catch(() => ({}));
    if (data?.success && data.reply) {
      onText?.(data.reply);
      const ms = performance.now() - startedAt;
      return { text: data.reply, cached: false, firstTokenMs: ms, totalMs: ms };
    }
    throw new Error(data?.error ?? BUSY_MESSAGE);
  }

  if (!response.body) throw new Error(BUSY_MESSAGE);

  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = "";
  let firstTokenMs = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (!value) continue;
    if (!firstTokenMs) firstTokenMs = performance.now() - startedAt;
    text += value;
    onText?.(text);
  }

  if (!text.trim()) throw new Error(BUSY_MESSAGE);
  return {
    text,
    cached: response.headers.get("x-ai-cache") === "hit",
    firstTokenMs,
    totalMs: performance.now() - startedAt,
  };
};

/** "0.8s" / "12s" style label for response-time badges. */
export const formatAiLatency = (ms: number): string =>
  ms < 10_000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms / 1000)}s`;
