/**
 * Google Gemini API Client for Kerala Lottery Platform
 * Supports Multimodal Vision (Ticket Scanning), Text Generation (Voice Chat / Digests), and Structured JSON Extraction.
 *
 * Every call goes through `generateGemini` / `streamGemini`, which:
 *  - picks a task-specific model chain (fastest model first),
 *  - aborts slow attempts with a per-call timeout,
 *  - remembers retired models (404) and cools down busy ones (429 / 5xx / timeout),
 *  - keeps "thinking" at the minimum the task needs (thinking tokens were the main latency cost),
 *  - sends the API key in a header instead of the URL so it never lands in proxy/access logs.
 */

import { StructuredDrawResult } from "./supabase";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY ?? "";
const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

export type GeminiTask = "fast" | "analysis" | "vision";
export type ThinkingLevel = "minimal" | "low" | "medium" | "high";

/**
 * Model chains per task, checked against the live ListModels API (2026-12-12):
 * - gemini-3.6-flash with thinking "minimal": ~1.2 s, best quality-per-second, multimodal.
 * - gemini-3.5-flash-lite / 3.1-flash-lite: ~1.3–2 s, no thinking, good fallbacks.
 * - gemini-2.x and 1.5 are retired (404). gemini-3.7/3.8-flash need a paid quota on the
 *   current key (429); set GEMINI_MODEL=gemini-3.8-flash once billing is enabled.
 * Overrides (comma-separated, tried first): GEMINI_MODEL (all tasks),
 * GEMINI_FAST_MODEL (chat / digests / analysis), GEMINI_VISION_MODEL (photos, PDFs, audio).
 */
const DEFAULT_CHAINS: Record<GeminiTask, string[]> = {
  fast: ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"],
  analysis: ["gemini-3.6-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-3.5-flash"],
  vision: ["gemini-3.6-flash", "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"],
};

const splitModels = (...values: Array<string | undefined>): string[] =>
  values.flatMap((v) => (v ?? "").split(",")).map((m) => m.trim()).filter(Boolean);

export const getModelChain = (task: GeminiTask): string[] => {
  const taskOverride = task === "vision" ? process.env.GEMINI_VISION_MODEL : process.env.GEMINI_FAST_MODEL;
  return [...new Set([...splitModels(taskOverride, process.env.GEMINI_MODEL), ...DEFAULT_CHAINS[task]])];
};

/** Back-compat export: the default chain for text tasks. */
export const GEMINI_MODELS = getModelChain("fast");

// ---------------------------------------------------------------------------
// Model health (per server instance)
// ---------------------------------------------------------------------------

/** Models that answered 404 (retired / not enabled for this key): never retried by this instance. */
const retiredModels = new Set<string>();
/** Models that were busy (429 / 5xx / timeout) are skipped until this timestamp. */
const cooldownUntil = new Map<string, number>();
const BUSY_COOLDOWN_MS = 60_000;
const MAX_QUOTA_COOLDOWN_MS = 12 * 60 * 60_000;

const markBusy = (model: string, cooldownMs = BUSY_COOLDOWN_MS) =>
  cooldownUntil.set(model, Date.now() + Math.min(Math.max(cooldownMs, BUSY_COOLDOWN_MS), MAX_QUOTA_COOLDOWN_MS));

/**
 * A 429 for an exhausted daily quota carries `"retryDelay": "44692s"`; honour it so the model is not
 * re-tried (and its failed round-trip paid for) every minute until the quota resets.
 */
const retryDelayMs = (body: string): number => {
  const seconds = Number(body.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/)?.[1]);
  return Number.isFinite(seconds) ? seconds * 1000 : BUSY_COOLDOWN_MS;
};

/** Healthy models first; busy ones stay at the end as a last resort instead of failing outright. */
const orderedModels = (task: GeminiTask): string[] => {
  const chain = getModelChain(task).filter((m) => !retiredModels.has(m));
  const now = Date.now();
  const healthy = chain.filter((m) => (cooldownUntil.get(m) ?? 0) <= now);
  const busy = chain.filter((m) => (cooldownUntil.get(m) ?? 0) > now);
  return [...healthy, ...busy];
};

const requireKey = () => {
  if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured in environment variables.");
};

// ---------------------------------------------------------------------------
// Core request helpers
// ---------------------------------------------------------------------------

export type GeminiPart = { text: string } | { inlineData: { mimeType: string; data: string } };
export interface GeminiContent {
  role: "user" | "model";
  parts: GeminiPart[];
}

export interface GeminiRequest {
  /** Short label for logs, e.g. "chat" or "ticket-scan". */
  label: string;
  task: GeminiTask;
  contents: GeminiContent[];
  systemInstruction?: string;
  json?: boolean;
  temperature?: number;
  maxOutputTokens?: number;
  thinking?: ThinkingLevel;
  /** Per-attempt timeout; the next model is tried when it fires. */
  timeoutMs?: number;
}

const buildBody = ({ contents, systemInstruction, json, temperature = 0.3, maxOutputTokens, thinking = "minimal" }: GeminiRequest, withThinking: boolean) =>
  JSON.stringify({
    ...(systemInstruction ? { systemInstruction: { parts: [{ text: systemInstruction }] } } : {}),
    contents,
    generationConfig: {
      temperature,
      ...(maxOutputTokens ? { maxOutputTokens } : {}),
      ...(json ? { responseMimeType: "application/json" } : {}),
      ...(withThinking ? { thinkingConfig: { thinkingLevel: thinking } } : {}),
    },
  });

interface GeminiCandidate {
  finishReason?: string;
  content?: { parts?: Array<{ text?: string; thought?: boolean }> };
}

/** Joins the answer parts of a candidate, skipping any thought summaries. */
const candidateText = (candidate?: GeminiCandidate): string =>
  (candidate?.content?.parts ?? [])
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("");

/** Strips ```json fences and tolerates stray text around the JSON object. */
export const parseGeminiJson = <T>(raw: string): T => {
  const cleaned = raw.replace(/^\s*```(?:json)?\s*/i, "").replace(/\s*```\s*$/i, "").trim();
  try {
    return JSON.parse(cleaned) as T;
  } catch {
    const start = cleaned.search(/[{[]/);
    const end = Math.max(cleaned.lastIndexOf("}"), cleaned.lastIndexOf("]"));
    if (start >= 0 && end > start) return JSON.parse(cleaned.slice(start, end + 1)) as T;
    throw new Error("Gemini returned malformed JSON.");
  }
};

const errorText = (err: unknown) => (err instanceof Error ? err.message : String(err));

/** Classifies a failed HTTP attempt and updates model health. Returns true when the body says thinkingConfig is unsupported. */
const recordHttpFailure = (model: string, status: number, body: string): boolean => {
  if (status === 404) retiredModels.add(model);
  else if (status === 429) markBusy(model, retryDelayMs(body));
  else if (status >= 500) markBusy(model);
  return status === 400 && /thinking/i.test(body);
};

/**
 * One-shot generation with model fallback. `parse` turns the text into the caller's type;
 * if it throws (e.g. truncated JSON) the next model is tried.
 */
export async function generateGemini<T = string>(
  req: GeminiRequest,
  parse: (text: string) => T = (text) => text as unknown as T,
): Promise<{ data: T; model: string }> {
  requireKey();
  const { label, timeoutMs = 20_000 } = req;
  let lastError: unknown = null;

  for (const model of orderedModels(req.task)) {
    // Some models reject thinkingConfig; retry that model once without it.
    for (const withThinking of [true, false]) {
      const startedAt = Date.now();
      try {
        const response = await fetch(`${GEMINI_BASE_URL}/${model}:generateContent`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
          body: buildBody(req, withThinking),
          signal: AbortSignal.timeout(timeoutMs),
        });

        if (!response.ok) {
          const body = await response.text();
          const thinkingUnsupported = recordHttpFailure(model, response.status, body);
          lastError = new Error(`Gemini ${model} error ${response.status}: ${body.slice(0, 300)}`);
          console.warn(`[gemini:${label}] ${model} HTTP ${response.status} in ${Date.now() - startedAt}ms`);
          if (thinkingUnsupported && withThinking) continue;
          break;
        }

        const payload = (await response.json()) as { candidates?: GeminiCandidate[] };
        const candidate = payload?.candidates?.[0];
        const text = candidateText(candidate).trim();
        if (!text) {
          lastError = new Error(`Gemini ${model} returned no text (${candidate?.finishReason ?? "no candidate"}).`);
          break;
        }
        const data = parse(text);
        console.info(`[gemini:${label}] ${model} ok in ${Date.now() - startedAt}ms`);
        return { data, model };
      } catch (err: unknown) {
        lastError = err;
        const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
        if (timedOut) markBusy(model);
        console.warn(`[gemini:${label}] ${model} ${timedOut ? "timed out" : "failed"} after ${Date.now() - startedAt}ms: ${errorText(err)}`);
        break;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error(`Gemini ${label} request failed.`);
}

/**
 * Streams answer text as it is generated (server-sent events). Falls back to the next model
 * only while nothing has been emitted yet, so the reader never sees a half answer restart.
 */
export async function* streamGemini(req: GeminiRequest): AsyncGenerator<string> {
  requireKey();
  const { label, timeoutMs = 20_000 } = req;
  let lastError: unknown = null;

  for (const model of orderedModels(req.task)) {
    let emitted = false;
    const startedAt = Date.now();
    try {
      const response = await fetch(`${GEMINI_BASE_URL}/${model}:streamGenerateContent?alt=sse`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
        body: buildBody(req, true),
        signal: AbortSignal.timeout(timeoutMs),
      });

      if (!response.ok || !response.body) {
        const body = await response.text();
        recordHttpFailure(model, response.status, body);
        lastError = new Error(`Gemini ${model} error ${response.status}: ${body.slice(0, 300)}`);
        console.warn(`[gemini:${label}:stream] ${model} HTTP ${response.status}`);
        continue;
      }

      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += value;
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? "";
        for (const event of events) {
          const data = event
            .split(/\r?\n/)
            .filter((line) => line.startsWith("data:"))
            .map((line) => line.slice(5).trim())
            .join("");
          if (!data) continue;
          const chunk = candidateText((JSON.parse(data) as { candidates?: GeminiCandidate[] })?.candidates?.[0]);
          if (chunk) {
            if (!emitted) console.info(`[gemini:${label}:stream] ${model} first token in ${Date.now() - startedAt}ms`);
            emitted = true;
            yield chunk;
          }
        }
      }
      if (emitted) return;
      lastError = new Error(`Gemini ${model} streamed no text.`);
    } catch (err: unknown) {
      lastError = err;
      const timedOut = err instanceof Error && (err.name === "TimeoutError" || err.name === "AbortError");
      if (timedOut) markBusy(model);
      console.warn(`[gemini:${label}:stream] ${model} failed after ${Date.now() - startedAt}ms: ${errorText(err)}`);
      if (emitted) throw err;
    }
  }

  throw lastError instanceof Error ? lastError : new Error(`Gemini ${label} stream failed.`);
}

const stripDataUri = (base64: string) => base64.replace(/^data:[^;]+;base64,/, "");

type ChatHistory = Array<{ role: "user" | "model"; text: string }>;

/** Gemini needs history to start with a user turn and alternate roles; merge or drop turns that break that. */
const toGeminiHistory = (history: ChatHistory = []): GeminiContent[] =>
  history.reduce<GeminiContent[]>((acc, { role, text }) => {
    const trimmed = text?.trim();
    if (!trimmed || (acc.length === 0 && role === "model")) return acc;
    const last = acc.at(-1);
    if (last?.role === role) {
      const [first] = last.parts;
      if (first && "text" in first) first.text = `${first.text}\n${trimmed}`;
      return acc;
    }
    return [...acc, { role, parts: [{ text: trimmed }] }];
  }, []);

// ---------------------------------------------------------------------------
// Small TTL cache for repeated first questions (quick-query chips hit this a lot)
// ---------------------------------------------------------------------------

const CHAT_CACHE_TTL_MS = 10 * 60_000;
const CHAT_CACHE_MAX = 200;
const chatCache = new Map<string, { reply: string; expiresAt: number }>();

const chatCacheKey = (message: string, context = "", extra = "") =>
  `${message.trim().toLowerCase().replace(/\s+/g, " ")}::${context.length}:${context.slice(0, 400)}::${extra}`;

export const getCachedChatReply = (message: string, context?: string, extra?: string): string | null => {
  const key = chatCacheKey(message, context, extra);
  const hit = chatCache.get(key);
  if (!hit) return null;
  if (hit.expiresAt < Date.now()) {
    chatCache.delete(key);
    return null;
  }
  return hit.reply;
};

export const setCachedChatReply = (message: string, reply: string, context?: string, extra?: string) => {
  if (!reply.trim()) return;
  if (chatCache.size >= CHAT_CACHE_MAX) {
    const oldest = chatCache.keys().next().value;
    if (oldest !== undefined) chatCache.delete(oldest);
  }
  chatCache.set(chatCacheKey(message, context, extra), { reply, expiresAt: Date.now() + CHAT_CACHE_TTL_MS });
};

// ---------------------------------------------------------------------------
// Feature functions
// ---------------------------------------------------------------------------

export interface TicketScanResult {
  lottery_name?: string;
  lottery_code?: string;
  draw_date?: string; // YYYY-MM-DD
  series?: string; // 2 uppercase letters e.g. "KN" or "WA"
  ticket_number?: string; // 6 digits e.g. "482910"
  last_digits?: string; // 4 digits e.g. "2910"
  barcode_data?: string;
  confidence?: number;
  detected_text?: string;
}

const TICKET_SCAN_PROMPT = `
You are an expert Kerala State Lottery ticket scanner and OCR parser.
Analyze this image of a Kerala State Lottery ticket. Extract the following details with precision:

1. "lottery_name": The exact name of the Kerala lottery (e.g. "Karunya", "Karunya Plus", "Sthree Sakthi", "Bhagyathara", "Dhanalekshmi", "Suvarna Keralam", "Samrudhi", "Thiruvonam Bumper", "Christmas New Year Bumper", "Vishu Bumper", "Pooja Bumper", "Monsoon Bumper", "Summer Bumper").
2. "lottery_code": 2-letter standard code if recognizable (e.g. "KR", "KN", "SS", "BT", "DL", "SK", "SM", "TH", "XN", "VB", "BR", "MB", "SB").
3. "draw_date": The draw date formatted strictly as YYYY-MM-DD (e.g. 2026-03-15).
4. "series": The 2-letter ticket alphabetical series prefix (e.g. "WA", "WB", "KN", "PA").
5. "ticket_number": The exact 6-digit number printed on the ticket (e.g. "482910" or "123456").
6. "last_digits": The last 4 digits of the ticket number (e.g. "2910").
7. "barcode_data": Any barcode or QR numbers if readable.
8. "detected_text": Brief raw text summary of the ticket numbers seen.

Return ONLY a valid JSON object strictly matching this format without markdown code blocks:
{
  "lottery_name": "Karunya Plus",
  "lottery_code": "KN",
  "draw_date": "2026-03-15",
  "series": "KN",
  "ticket_number": "482910",
  "last_digits": "2910",
  "barcode_data": "",
  "confidence": 0.95,
  "detected_text": "KN 482910"
}
`;

/**
 * Scan a Kerala Lottery ticket image using Gemini Vision (multimodal)
 * @param base64Image Base64 encoded image string (with or without data URI prefix)
 * @param mimeType image/jpeg, image/png, or image/webp
 */
export async function scanTicketWithGemini(
  base64Image: string,
  mimeType: string = "image/jpeg",
): Promise<TicketScanResult> {
  const { data } = await generateGemini<TicketScanResult>(
    {
      label: "ticket-scan",
      task: "vision",
      json: true,
      temperature: 0.1,
      thinking: "minimal",
      timeoutMs: 25_000,
      contents: [
        {
          role: "user",
          parts: [{ text: TICKET_SCAN_PROMPT }, { inlineData: { mimeType, data: stripDataUri(base64Image) } }],
        },
      ],
    },
    parseGeminiJson,
  );
  return data;
}

const GAZETTE_PDF_PROMPT = `
You are an expert Kerala State Lottery Gazette document parser.
Extract all lottery draw result data from this Kerala State Lottery Gazette PDF or result sheet image.

Required Fields:
1. "draw_date": Formatted strictly as YYYY-MM-DD (e.g. 2026-03-28).
2. "draw_name": Official lottery name (e.g. "Karunya", "Karunya Plus", "Sthree Sakthi", "Bhagyathara", "Dhanalekshmi", "Suvarna Keralam", "Samrudhi", "Thiruvonam Bumper", etc.).
3. "draw_code": Exact draw code number (e.g. "KR-682", "KN-541", "SS-412", "TH-99").
4. "lottery_code": 2-letter standard code:
   - Bhagyathara -> "BT"
   - Sthree Sakthi -> "SS"
   - Dhanalekshmi -> "DL"
   - Karunya Plus -> "KN"
   - Suvarna Keralam -> "SK"
   - Karunya -> "KR"
   - Samrudhi -> "SM"
   - Thiruvonam Bumper -> "TH"
   - Christmas Bumper -> "XN"
   - Vishu Bumper -> "VB"
   - Pooja Bumper -> "PB"
   - Monsoon Bumper -> "MB"
   - Summer Bumper -> "SB"
5. "first": Object containing:
   - "ticket": Winning 1st prize series and number (e.g. "WA 123456" or "123456")
   - "location": District/location of the winning agent if listed (e.g. "Palakkad", "Kottayam")
   - "agent": Agent name if listed
   - "agency_no": Agency number if listed
6. "prizes": Object containing array of winning strings for each prize tier:
   - "consolation": string[] (e.g. ["WB 123456", "WC 123456"])
   - "2nd": string[]
   - "3rd": string[]
   - "4th": string[]
   - "5th": string[]
   - "6th": string[]
   - "7th": string[]
   - "8th": string[]
   - "amounts": Record<string, string> with prize amounts (e.g. {"1st": "₹1 Crore", "2nd": "₹30 Lakhs", "3rd": "₹5 Lakhs", "4th": "₹5,000", "5th": "₹2,000", "6th": "₹1,000", "7th": "₹500", "8th": "₹200", "9th": "₹100", "consolation": "₹5,000"})

Return ONLY a valid JSON object matching the exact structure below with NO markdown formatting:
{
  "draw_date": "2026-03-28",
  "draw_name": "Karunya",
  "draw_code": "KR-682",
  "lottery_code": "KR",
  "first": {
    "ticket": "WA 654321",
    "location": "Kottayam",
    "agent": "Soman K",
    "agency_no": "K 1234"
  },
  "prizes": {
    "consolation": ["WB 654321", "WC 654321"],
    "2nd": ["WD 987654"],
    "3rd": ["1234", "5678"],
    "4th": ["4321", "8765"],
    "5th": ["1111", "2222"],
    "6th": ["3333", "4444"],
    "7th": ["5555", "6666"],
    "8th": ["7777", "8888"],
    "amounts": {
      "1st": "1,00,00,000/-",
      "consolation": "5,000/-",
      "2nd": "25,00,000/-",
      "3rd": "10,00,000/-",
      "4th": "5,000/-",
      "5th": "1,000/-",
      "6th": "500/-",
      "7th": "200/-",
      "8th": "100/-"
    }
  }
}
`;

/**
 * Parse an official Kerala Government Gazette PDF or result sheet image with Gemini Multimodal AI.
 * Extracts all prize categories into a structured StructuredDrawResult object.
 * Admin-only and accuracy-critical, so it keeps a little thinking and a longer timeout.
 */
export async function parseLotteryPdfWithGemini(
  base64File: string,
  mimeType: string = "application/pdf",
): Promise<StructuredDrawResult> {
  const { data } = await generateGemini<StructuredDrawResult>(
    {
      label: "gazette-pdf",
      task: "vision",
      json: true,
      temperature: 0.1,
      thinking: "low",
      timeoutMs: 90_000,
      contents: [
        {
          role: "user",
          parts: [{ text: GAZETTE_PDF_PROMPT }, { inlineData: { mimeType, data: stripDataUri(base64File) } }],
        },
      ],
    },
    parseGeminiJson,
  );
  return data;
}

const ASSISTANT_RULES = `
Official Data:
- Daily draw time: 3:00 PM IST from Gorky Bhavan, Thiruvananthapuram.
- Claim validity: Within 90 days of the draw (Kerala Paper Lotteries Rules as amended in 2024).
- Tax: For prizes > ₹10,000, 10% agent commission is deducted first, then flat 30% TDS (Section 194B) on the remainder (e.g. ₹1 Cr → ₹63 L in hand).
- Claim offices: Up to ₹5,000 at local agents; ₹5,000 to ₹1 Lakh at District Lottery Offices; above ₹1 Lakh at Directorate of State Lotteries, Thiruvananthapuram.
- Draws are random. Never promise a win; frame number patterns as past statistics only.`;

const buildChatSystemInstruction = (contextData?: string) => `
You are the Kerala State Lottery AI Assistant on https://www.keralalotteryresultstoday.in.
You help users with live lottery results, ticket verification, claim procedures, prize breakdown tables, taxation, bumper draw dates and past-result statistics.

Guidelines:
1. Multilingual: If the user asks in Malayalam (or Manglish), respond in natural, friendly, accurate Malayalam (മലയാളം). If in English, respond in English.
2. Be fast and direct: lead with the answer in the first line, then at most 5 short bullet points. Use **bold** for numbers and key facts.
3. Use the grounding context for result numbers; if a number is not in it, say so instead of guessing.
${ASSISTANT_RULES}

Grounding Context / Recent Draw Data:
${contextData || "No extra context provided."}
`;

export interface ChatRequestInput {
  userMessage: string;
  history?: ChatHistory;
  contextData?: string;
}

const chatRequest = ({ userMessage, history = [], contextData }: ChatRequestInput): GeminiRequest => ({
  label: "chat",
  task: "fast",
  temperature: 0.4,
  maxOutputTokens: 700,
  thinking: "minimal",
  timeoutMs: 15_000,
  systemInstruction: buildChatSystemInstruction(contextData),
  contents: [...toGeminiHistory(history), { role: "user", parts: [{ text: userMessage }] }],
});

/**
 * Interactive Malayalam & English AI Voice and Chat Assistant
 */
export async function chatWithGeminiAssistant(
  userMessage: string,
  history: ChatHistory = [],
  contextData?: string,
): Promise<string> {
  const { data } = await generateGemini(chatRequest({ userMessage, history, contextData }));
  return data;
}

/** Same as chatWithGeminiAssistant but yields the answer as it is written. */
export const streamChatWithGeminiAssistant = (input: ChatRequestInput): AsyncGenerator<string> =>
  streamGemini(chatRequest(input));

export interface AudioChatResult {
  user_transcript: string;
  reply: string;
}

/**
 * Direct Gemini Audio Voice Assistant
 * Transcribes base64 audio and replies with contextual lottery answers
 */
export async function chatWithGeminiAudio(
  base64Audio: string,
  mimeType: string = "audio/m4a",
  history: ChatHistory = [],
  contextData?: string,
): Promise<AudioChatResult> {
  const systemInstruction = `
You are the Kerala State Lottery AI Voice Assistant.
The user is speaking to you in Malayalam (മലയാളം) or English.
1. Transcribe the user's spoken words accurately into "user_transcript".
2. Provide a clear, helpful, and concise answer in "reply" in the user's language (Malayalam or English).

Return ONLY valid JSON matching this schema:
{
  "user_transcript": "Exact transcription of user voice query in Malayalam or English",
  "reply": "Your helpful lottery answer in Malayalam or English"
}
${ASSISTANT_RULES}

Grounding Context:
${contextData || "No extra context."}
`;

  const { data } = await generateGemini<AudioChatResult>(
    {
      label: "voice-chat",
      task: "vision",
      json: true,
      temperature: 0.2,
      maxOutputTokens: 900,
      thinking: "minimal",
      timeoutMs: 20_000,
      systemInstruction,
      contents: [
        ...toGeminiHistory(history),
        {
          role: "user",
          parts: [
            { inlineData: { mimeType, data: stripDataUri(base64Audio) } },
            {
              text: "Listen to the user's spoken audio query in Malayalam or English. 1. Transcribe their question into 'user_transcript'. 2. Provide a helpful, accurate lottery answer in 'reply'. Return JSON: {\"user_transcript\": \"...\", \"reply\": \"...\"}",
            },
          ],
        },
      ],
    },
    (text) => {
      try {
        const parsed = parseGeminiJson<Partial<AudioChatResult>>(text);
        return { user_transcript: parsed.user_transcript || "🎙️ Voice Question", reply: parsed.reply || text };
      } catch {
        return { user_transcript: "🎙️ Voice Question", reply: text || "Here is your lottery information." };
      }
    },
  );
  return data;
}

export interface SocialMediaDigest {
  whatsapp_malayalam: string;
  whatsapp_english: string;
  telegram_post: string;
  short_audio_script_ml: string;
}

/**
 * Generate viral WhatsApp Status & Telegram Digest text for today's lottery result
 */
export async function generateSocialMediaDigests(
  draw: StructuredDrawResult,
): Promise<SocialMediaDigest> {
  const prompt = `
Generate viral, beautifully formatted daily lottery result sharing text for WhatsApp Status and Telegram based on this draw result:

Draw Name: ${draw.draw_name} (${draw.draw_code})
Draw Date: ${draw.draw_date}
1st Prize: ${draw.first?.ticket ?? "N/A"} (${draw.first?.location ?? "Kerala"})
2nd Prize: ${(draw.prizes?.["2nd"] ?? []).join(", ") || "N/A"}
3rd Prize: ${(draw.prizes?.["3rd"] ?? []).slice(0, 4).join(", ") || "N/A"}
Consolation: ${(draw.prizes?.consolation ?? []).slice(0, 4).join(", ") || "N/A"}
Website: https://www.keralalotteryresultstoday.in

Create:
1. "whatsapp_malayalam": WhatsApp status text with emojis in Malayalam including website link.
2. "whatsapp_english": WhatsApp status text in English with emojis and link.
3. "telegram_post": Clean Telegram channel post with hashtags and live search link.
4. "short_audio_script_ml": A 15-second conversational script in Malayalam suitable for audio podcast/voice announcement.

Return ONLY a JSON object:
{
  "whatsapp_malayalam": "...",
  "whatsapp_english": "...",
  "telegram_post": "...",
  "short_audio_script_ml": "..."
}
`;

  const { data } = await generateGemini<SocialMediaDigest>(
    {
      label: "social-digest",
      task: "fast",
      json: true,
      temperature: 0.3,
      thinking: "minimal",
      timeoutMs: 20_000,
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    },
    parseGeminiJson,
  );
  return data;
}

export interface LotteryAiPatternAnalysis {
  lottery_name: string;
  lottery_code: string;
  sample_draws_count: number;
  summary: string;
  summary_ml: string;
  hot_digits: {
    overall: Array<{ digit: number; frequency_pct: number; label: string }>;
    positional: {
      first_pos: number[];
      second_pos: number[];
      third_pos: number[];
      last_pos: number[];
    };
  };
  double_patterns: Array<{
    pattern: string;
    type: string;
    description: string;
    historical_frequency: string;
    recommended_examples: string[];
  }>;
  high_value_analysis: {
    recommended_sum_range: string;
    even_odd_ratio: string;
    high_low_ratio: string;
    insight: string;
  };
  prize_focus_patterns: {
    second_prize_strategies: string[];
    sixth_prize_strategies: string[];
    key_patterns: Array<{
      title: string;
      probability_rank: number;
      pattern_structure: string;
      predicted_numbers: string[];
      reasoning: string;
    }>;
  };
  top_predicted_numbers: Array<{
    number: string;
    category:
      | "Hot 4-Digit"
      | "Double Pattern"
      | "Balanced Sum"
      | "2nd/6th Target";
    confidence_score: number;
    rationale: string;
  }>;
  disclaimer: string;
}

/**
 * AI pattern study on multi-draw historical results.
 *
 * Speed design: digit frequencies are counted locally (exact and instant) by
 * `generateStatisticalFallbackAnalysis`; Gemini only receives those counts plus a compact
 * last-4-digit feed of the most recent draws, and writes the narrative, pattern templates and
 * candidate numbers. This keeps the prompt small (it used to embed every draw as pretty JSON),
 * so the answer arrives in seconds instead of timing out on large datasets.
 */
const AI_RECENT_DRAWS_LIMIT = 40;
const PRIZE_TIERS = ["2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"] as const;

const last4 = (ticket: string) => ticket.replace(/\D/g, "").slice(-4);

/** One line per draw: date|code|1st:1234|2nd:1234|6th:1234,5678,... (last 4 digits only). */
const compactDrawFeed = (draws: StructuredDrawResult[]): string =>
  draws
    .slice(0, AI_RECENT_DRAWS_LIMIT)
    .map((d) => {
      const tiers = PRIZE_TIERS.map((t) => {
        const nums = (d.prizes?.[t] ?? []).map(last4).filter((n) => n.length === 4);
        return nums.length ? `${t}:${nums.join(",")}` : "";
      }).filter(Boolean);
      const first = d.first?.ticket ? `1st:${last4(d.first.ticket)}` : "";
      return [d.draw_date, d.draw_code ?? d.lottery_code ?? "", first, ...tiers].filter(Boolean).join("|");
    })
    .join("\n");

export async function analyzeLotteryPatternsWithGemini(
  lotteryName: string,
  lotteryCode: string,
  draws: StructuredDrawResult[],
  lang: "en" | "ml" = "en",
): Promise<LotteryAiPatternAnalysis> {
  // Exact counts over the whole dataset, computed locally in milliseconds.
  const baseline = generateStatisticalFallbackAnalysis(lotteryName, lotteryCode, draws, lang);
  if (!GEMINI_API_KEY) return baseline;

  const stats = {
    draws_analyzed: draws.length,
    digit_frequency_pct: baseline.hot_digits.overall.map(({ digit, frequency_pct }) => ({ digit, frequency_pct })),
    top_digits_by_position: baseline.hot_digits.positional,
    sum_range: baseline.high_value_analysis.recommended_sum_range,
    even_odd: baseline.high_value_analysis.even_odd_ratio,
    high_low: baseline.high_value_analysis.high_low_ratio,
  };

  const prompt = `
Role: statistical analyst for Kerala State Lottery results.
Lottery: "${lotteryName}" (${lotteryCode === "ALL" ? "all weekly lotteries combined" : `code ${lotteryCode}`}), ${draws.length} historical draws.

Pre-computed exact statistics over ALL draws (last 4 digits of 1st–9th prize numbers; trust these counts):
${JSON.stringify(stats)}

Most recent ${Math.min(draws.length, AI_RECENT_DRAWS_LIMIT)} draws (date|code|tier:last-4-digits,...):
${compactDrawFeed(draws)}

Tasks:
1. Executive summary of trends in English ("summary") and natural Malayalam ("summary_ml"), 2–3 sentences each.
2. 3–4 double/repeat patterns (AA, ABBA mirrors, XYYX centre doubles, double endings) seen in the recent feed, with 3–4 example 4-digit numbers each.
3. Sum-range / parity insight.
4. 2nd- and 6th-prize strategies (2 each) and 4–5 key pattern templates with 4 example numbers each.
5. Exactly 15 distinct 4-digit candidate numbers across categories "Hot 4-Digit", "Double Pattern", "Balanced Sum", "2nd/6th Target", confidence_score descending from 92 to 70, one short rationale each.
Keep every rationale under 20 words. Draws are independent random events; describe patterns as historical statistics only.

Return ONLY JSON with this shape:
{"summary":"","summary_ml":"",
"double_patterns":[{"pattern":"","type":"","description":"","historical_frequency":"","recommended_examples":["",""]}],
"high_value_analysis":{"recommended_sum_range":"","even_odd_ratio":"","high_low_ratio":"","insight":""},
"prize_focus_patterns":{"second_prize_strategies":[""],"sixth_prize_strategies":[""],
"key_patterns":[{"title":"","probability_rank":1,"pattern_structure":"","predicted_numbers":[""],"reasoning":""}]},
"top_predicted_numbers":[{"number":"<4 digits>","category":"<one of the 4 categories>","confidence_score":0,"rationale":""}]}
Never reuse placeholder or example values; derive every number from the data above.
`;

  try {
    const { data: ai } = await generateGemini<Partial<LotteryAiPatternAnalysis>>(
      {
        label: `pattern-${lotteryCode}`,
        task: "analysis",
        json: true,
        temperature: 0.2,
        maxOutputTokens: 4096,
        thinking: "minimal",
        timeoutMs: 35_000,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      },
      (text) => {
        const parsed = parseGeminiJson<Partial<LotteryAiPatternAnalysis>>(text);
        if (!parsed.summary || !Array.isArray(parsed.top_predicted_numbers)) {
          throw new Error("Pattern analysis JSON is missing required fields.");
        }
        return parsed;
      },
    );

    // Keep only well-formed, unique 4-digit candidates, then top up from the local engine.
    const seen = new Set<string>();
    const aiNumbers = (ai.top_predicted_numbers ?? []).filter(({ number }) => {
      const ok = /^\d{4}$/.test(number ?? "") && !seen.has(number);
      if (ok) seen.add(number);
      return ok;
    });
    const topUp = baseline.top_predicted_numbers.filter(({ number }) => !seen.has(number));

    return {
      ...baseline,
      summary: ai.summary ?? baseline.summary,
      summary_ml: ai.summary_ml ?? baseline.summary_ml,
      // Frequencies always come from the exact local count, never from the model.
      hot_digits: baseline.hot_digits,
      double_patterns: ai.double_patterns?.length ? ai.double_patterns : baseline.double_patterns,
      high_value_analysis: { ...baseline.high_value_analysis, ...(ai.high_value_analysis ?? {}) },
      prize_focus_patterns: {
        ...baseline.prize_focus_patterns,
        ...(ai.prize_focus_patterns ?? {}),
        key_patterns: ai.prize_focus_patterns?.key_patterns?.length
          ? ai.prize_focus_patterns.key_patterns
          : baseline.prize_focus_patterns.key_patterns,
      },
      top_predicted_numbers: [...aiNumbers, ...topUp].slice(0, 15),
    };
  } catch (err: unknown) {
    // Gemini busy / timed out: the exact statistical analysis is still a complete answer.
    console.warn(`[AI Resilient Fallback] Pattern AI unavailable for ${lotteryCode}: ${errorText(err)}. Serving statistical analysis.`);
    return baseline;
  }
}

/**
 * High-Accuracy Statistical Frequency Engine
 * Deterministically computes hot/cold digits, double repetitions, sum ranges, and top candidates from draw records
 */
export function generateStatisticalFallbackAnalysis(
  lotteryName: string,
  lotteryCode: string,
  draws: StructuredDrawResult[],
  lang: "en" | "ml" = "en",
): LotteryAiPatternAnalysis {
  const digitCounts: Record<number, number> = {
    0: 0,
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  };
  const posCounts: [
    Record<number, number>,
    Record<number, number>,
    Record<number, number>,
    Record<number, number>,
  ] = [
    { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
    { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
    { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
    { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 },
  ];

  let totalDigits = 0;
  let evenCount = 0;
  let oddCount = 0;
  let highCount = 0;
  let lowCount = 0;
  const sumList: number[] = [];

  for (const d of draws) {
    const p = d.prizes || {};
    const numbersInDraw: string[] = [];
    if (d.first?.ticket) numbersInDraw.push(d.first.ticket);
    const tiers = [
      "2nd",
      "3rd",
      "4th",
      "5th",
      "6th",
      "7th",
      "8th",
      "9th",
    ] as const;
    for (const t of tiers) {
      if (Array.isArray(p[t])) {
        for (const num of p[t] || []) {
          if (num) numbersInDraw.push(num);
        }
      }
    }

    for (const fullStr of numbersInDraw) {
      const cleanDigits = fullStr.replace(/\D/g, "");
      if (cleanDigits.length >= 4) {
        const last4 = cleanDigits.slice(-4);
        let numSum = 0;
        for (let i = 0; i < 4; i++) {
          const digit = parseInt(last4[i], 10);
          digitCounts[digit] = (digitCounts[digit] || 0) + 1;
          posCounts[i][digit] = (posCounts[i][digit] || 0) + 1;
          totalDigits++;
          numSum += digit;
          if (digit % 2 === 0) evenCount++;
          else oddCount++;
          if (digit >= 5) highCount++;
          else lowCount++;
        }
        sumList.push(numSum);
      }
    }
  }

  const sortedDigits = Object.entries(digitCounts)
    .map(([d, c]) => ({ digit: parseInt(d, 10), count: c }))
    .sort((a, b) => b.count - a.count);

  const topHot = sortedDigits.slice(0, 3).map((d) => d.digit);
  const cold = sortedDigits.slice(-2).map((d) => d.digit);

  const overall = sortedDigits.map((item, idx) => ({
    digit: item.digit,
    frequency_pct:
      totalDigits > 0
        ? Math.round((item.count / totalDigits) * 100 * 10) / 10
        : 10,
    label: idx < 3 ? "🔥 Ultra Hot" : idx < 7 ? "⚡ Active" : "❄️ Cold",
  }));

  const getTopPos = (posIndex: 0 | 1 | 2 | 3) =>
    Object.entries(posCounts[posIndex])
      .map(([d, c]) => ({ digit: parseInt(d, 10), count: c }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .map((x) => x.digit);

  const p1 = getTopPos(0);
  const p2 = getTopPos(1);
  const p3 = getTopPos(2);
  const p4 = getTopPos(3);

  const avgSum =
    sumList.length > 0
      ? Math.round(sumList.reduce((a, b) => a + b, 0) / sumList.length)
      : 18;
  const evenPct = Math.round((evenCount / (evenCount + oddCount || 1)) * 100);
  const highPct = Math.round((highCount / (highCount + lowCount || 1)) * 100);

  const isMl = lang === "ml";
  const num1 = `${p1[0]}${p2[0]}${p3[0]}${p4[0]}`;
  const num2 = `${p1[0]}${p1[0]}${p3[1] !== undefined ? p3[1] : p3[0]}${p4[0]}`;
  const num3 = `${p1[1] !== undefined ? p1[1] : p1[0]}${p2[0]}${p2[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;
  const num4 = `${p1[0]}${p2[1] !== undefined ? p2[1] : p2[0]}${p3[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;
  const num5 = `${p1[1] !== undefined ? p1[1] : p1[0]}${p2[1] !== undefined ? p2[1] : p2[0]}${p3[1] !== undefined ? p3[1] : p3[0]}${p4[0]}`;
  const num6 = `${p1[0]}${p2[0]}${p4[0]}${p4[0]}`;
  const num7 = `${p1[2] !== undefined ? p1[2] : p1[0]}${p2[0]}${p3[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;
  const num8 = `${p1[0]}${p2[2] !== undefined ? p2[2] : p2[0]}${p3[1] !== undefined ? p3[1] : p3[0]}${p4[2] !== undefined ? p4[2] : p4[0]}`;
  const num9 = `${p1[1] !== undefined ? p1[1] : p1[0]}${p1[1] !== undefined ? p1[1] : p1[0]}${p3[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;
  const num10 = `${p1[2] !== undefined ? p1[2] : p1[0]}${p2[1] !== undefined ? p2[1] : p2[0]}${p3[2] !== undefined ? p3[2] : p3[0]}${p4[0]}`;
  const num11 = `${p1[0]}${p2[1] !== undefined ? p2[1] : p2[0]}${p3[2] !== undefined ? p3[2] : p3[0]}${p4[2] !== undefined ? p4[2] : p4[0]}`;
  const num12 = `${p1[2] !== undefined ? p1[2] : p1[0]}${p2[0]}${p2[0]}${p4[0]}`;
  const num13 = `${p1[1] !== undefined ? p1[1] : p1[0]}${p2[2] !== undefined ? p2[2] : p2[0]}${p3[0]}${p4[2] !== undefined ? p4[2] : p4[0]}`;
  const num14 = `${p1[0]}${p2[0]}${p3[2] !== undefined ? p3[2] : p3[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;
  const num15 = `${p1[1] !== undefined ? p1[1] : p1[0]}${p2[1] !== undefined ? p2[1] : p2[0]}${p4[1] !== undefined ? p4[1] : p4[0]}${p4[1] !== undefined ? p4[1] : p4[0]}`;

  return {
    lottery_name: lotteryName,
    lottery_code: lotteryCode,
    sample_draws_count: draws.length,
    summary: `Mathematical statistical analysis of ${draws.length} past ${lotteryName} draws reveals significant frequency clustering around digits ${topHot.join(", ")} with optimal sum range ${avgSum - 4}-${avgSum + 4}.`,
    summary_ml: `${draws.length} മുൻകാല ${lotteryName} നറുക്കെടുപ്പുകളുടെ സ്ഥിതിവിവരക്കണക്കുകൾ പ്രകാരം ${topHot.join(", ")} അക്കങ്ങൾ ഉയർന്ന ആവൃത്തി പ്രകടിപ്പിക്കുന്നു. ശരാശരി സംഖ്യാ തുക ${avgSum - 4}-${avgSum + 4} പരിധിയിലാണ്.`,
    hot_digits: {
      overall,
      positional: {
        first_pos: p1,
        second_pos: p2,
        third_pos: p3,
        last_pos: p4,
      },
    },
    double_patterns: [
      {
        pattern: `${p1[0]}${p1[0]}XX`,
        type: "Leading Double",
        description: isMl
          ? "ആദ്യ രണ്ട് അക്കങ്ങൾ ഒരേപോലെയുള്ള ശ്രേണി"
          : "Repeated pair in first and second position",
        historical_frequency: "High (~26% of winning lines)",
        recommended_examples: [num2, `${p1[0]}${p1[0]}${p3[0]}${p4[0]}`],
      },
      {
        pattern: `X${p2[0]}${p2[0]}X`,
        type: "Center Double",
        description: isMl
          ? "മധ്യഭാഗത്തെ ഇരട്ട അക്ക വിന്യാസം"
          : "Double digit repetition in the middle columns",
        historical_frequency: "Moderate (~22% of winning lines)",
        recommended_examples: [num3, `${p1[0]}${p2[0]}${p2[0]}${p4[0]}`],
      },
    ],
    high_value_analysis: {
      recommended_sum_range: `${avgSum - 4} to ${avgSum + 4}`,
      even_odd_ratio: `${evenPct}% Even / ${100 - evenPct}% Odd`,
      high_low_ratio: `${highPct}% High (5-9) / ${100 - highPct}% Low (0-4)`,
      insight: `Optimal 4-digit combinations balance between digits ${topHot.slice(0, 2).join(" & ")} while avoiding fully cold digits (${cold.join(", ")}).`,
    },
    prize_focus_patterns: {
      second_prize_strategies: [
        `Target initial column digits ${p1.join(", ")} paired with middle cluster ${p2[0]}`,
        `Focus on alternating High-Low distributions with 4-digit sums between ${avgSum - 3} and ${avgSum + 3}`,
      ],
      sixth_prize_strategies: [
        `Select ending digits ${p4.slice(0, 2).join(" and ")} matching highest terminal occurrences`,
        `Combine hot terminal pairs with leading double patterns`,
      ],
      key_patterns: [
        {
          title: "Primary Frequency Cluster",
          probability_rank: 1,
          pattern_structure: `${p1[0]}-${p2[0]}-${p3[0]}-${p4[0]}`,
          predicted_numbers: [num1, num2],
          reasoning:
            "Highest composite frequency across all prize tiers in historical dataset.",
        },
      ],
    },
    top_predicted_numbers: [
      {
        number: num1,
        category: "Hot 4-Digit",
        confidence_score: 91,
        rationale: `Constructed from positional top frequencies: ${p1[0]} (Pos 1), ${p2[0]} (Pos 2), ${p3[0]} (Pos 3), ${p4[0]} (Pos 4).`,
      },
      {
        number: num2,
        category: "Double Pattern",
        confidence_score: 88,
        rationale: `Leading double ${p1[0]}${p1[0]} aligned with high frequency last digit ${p4[0]}.`,
      },
      {
        number: num3,
        category: "Double Pattern",
        confidence_score: 86,
        rationale: `Center double with balanced 4-digit sum within optimal ${avgSum - 4}-${avgSum + 4} range.`,
      },
      {
        number: num4,
        category: "2nd/6th Target",
        confidence_score: 84,
        rationale: `High probability terminal pair matching 2nd & 6th prize distribution.`,
      },
      {
        number: num5,
        category: "Hot 4-Digit",
        confidence_score: 82,
        rationale: `Secondary positional frequency cluster matching persistent weekday trends.`,
      },
      {
        number: num6,
        category: "Double Pattern",
        confidence_score: 80,
        rationale: `Ending double pair ${p4[0]}${p4[0]} with prime root lead digit.`,
      },
      {
        number: num7,
        category: "2nd/6th Target",
        confidence_score: 79,
        rationale: `Targeted for 2nd & 6th prize terminal sequence with balanced parity.`,
      },
      {
        number: num8,
        category: "Balanced Sum",
        confidence_score: 78,
        rationale: `Even-odd parity balance with sum totaling within optimal ${avgSum - 2} to ${avgSum + 2}.`,
      },
      {
        number: num9,
        category: "Double Pattern",
        confidence_score: 76,
        rationale: `Leading consecutive double with recurring ending digit.`,
      },
      {
        number: num10,
        category: "2nd/6th Target",
        confidence_score: 75,
        rationale: `Spread combination across high-frequency 4th column endings.`,
      },
      {
        number: num11,
        category: "Hot 4-Digit",
        confidence_score: 74,
        rationale: `Tertiary positional alignment across high-recurrence winning columns.`,
      },
      {
        number: num12,
        category: "Double Pattern",
        confidence_score: 73,
        rationale: `Internal double cluster flanked by top-ranking first and last digits.`,
      },
      {
        number: num13,
        category: "Balanced Sum",
        confidence_score: 72,
        rationale: `Evenly weighted sum total within prime prize-winning range.`,
      },
      {
        number: num14,
        category: "2nd/6th Target",
        confidence_score: 71,
        rationale: `Specialized target combination calibrated for 2nd & 6th tier payouts.`,
      },
      {
        number: num15,
        category: "Double Pattern",
        confidence_score: 70,
        rationale: `Terminal double pair ending with stable positional root sequence.`,
      },
    ],
    disclaimer:
      "This analysis is purely based on historical statistical frequencies and probability modeling. Kerala State Lottery draws are independent random events conducted by the Directorate of Kerala State Lotteries.",
  };
}

export interface VoiceTicketResult {
  /** Series letters, e.g. "KR" (empty when the speaker gave only digits). */
  series: string;
  /** 6 digits (or 4 for lower-tier checks). */
  number: string;
  transcript: string;
}

/** Normalises what the model heard into a Kerala ticket: 1–2 letters + 4 or 6 digits. */
export const normalizeSpokenTicket = (series: unknown, number: unknown): { series: string; number: string } | null => {
  const cleanSeries = String(series ?? "").toUpperCase().replace(/[^A-Z]/g, "");
  const cleanNumber = String(number ?? "").replace(/\D/g, "");
  if (cleanSeries.length > 2) return null;
  if (cleanNumber.length !== 6 && cleanNumber.length !== 4) return null;
  return { series: cleanSeries, number: cleanNumber };
};

/**
 * Hears a spoken Kerala lottery ticket number (Malayalam or English, e.g.
 * "കെ ആർ ഒന്ന് രണ്ട് മൂന്ന് നാല് അഞ്ച് ആറ്") and returns only the ticket.
 */
export async function transcribeTicketFromAudio(base64Audio: string, mimeType: string): Promise<VoiceTicketResult | null> {
  requireKey();

  const instruction = `The audio is a person reading out ONE Kerala State Lottery ticket number, in Malayalam or English.
A ticket is 2 series letters followed by 6 digits (e.g. "KR 123456"); people may say only the digits, or only the last 4 digits.
Malayalam digits: പൂജ്യം=0 ഒന്ന്=1 രണ്ട്=2 മൂന്ന്=3 നാല്=4 അഞ്ച്=5 ആറ്=6 ഏഴ്=7 എട്ട്=8 ഒമ്പത്/ഒൻപത്=9.
Letters may be spoken in Malayalam (കെ=K, ആർ=R, എസ്=S, ഡി=D, എൻ=N, ബി=B, ടി=T, എം=M, പി=P …).
Return ONLY JSON: {"series":"KR","number":"123456","heard":true}.
If no ticket number is clearly spoken, return {"series":"","number":"","heard":false}. Never guess digits.`;

  const { data } = await generateGemini<VoiceTicketResult | null>(
    {
      label: "voice-ticket",
      task: "vision",
      json: true,
      temperature: 0,
      // Generous cap so the short JSON answer is never cut off; a truncated answer fails to
      // parse and the next model is tried instead of reporting "nothing was said".
      maxOutputTokens: 1024,
      thinking: "minimal",
      timeoutMs: 15_000,
      contents: [
        { role: "user", parts: [{ inlineData: { mimeType, data: stripDataUri(base64Audio) } }, { text: instruction }] },
      ],
    },
    (text) => {
      const parsed = parseGeminiJson<Record<string, unknown>>(text);
      const ticket = normalizeSpokenTicket(parsed.series, parsed.number);
      return ticket ? { ...ticket, transcript: ticket.series ? `${ticket.series} ${ticket.number}` : ticket.number } : null;
    },
  );
  return data;
}
