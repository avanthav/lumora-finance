import { ApiError } from "@google/genai";
import { chatErrorMessages } from "@/data/chat";
import { generateChatReply } from "@/lib/ai/client";
import { chatRateLimit } from "@/lib/ai/config";
import { parseChatRequest } from "@/lib/ai/request";
import { createRateLimiter } from "@/lib/rate-limit";
import type { ChatErrorCode, ChatResponse } from "@/types/chat";

const checkRateLimit = createRateLimiter(chatRateLimit);

const errorStatus: Record<ChatErrorCode, number> = {
  invalid_request: 400,
  rate_limited: 429,
  service_busy: 503,
  server_error: 500,
};

function jsonResponse(body: ChatResponse, init?: ResponseInit): Response {
  const headers = new Headers(init?.headers);
  // Windows PowerShell 5.1 garbles Sinhala unless the charset is explicit.
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return Response.json(body, { ...init, headers });
}

function errorResponse(
  code: ChatErrorCode,
  message: string,
  headers?: HeadersInit,
): Response {
  return jsonResponse(
    { success: false, error: { code, message } },
    { status: errorStatus[code], headers },
  );
}

/**
 * The header is only trustworthy behind a proxy that overwrites it, as Vercel
 * does. Elsewhere, a client can send its own value.
 */
function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0].trim() || "unknown";
}

function toErrorCode(error: unknown): keyof typeof chatErrorMessages {
  if (error instanceof ApiError) {
    if (error.status === 429) return "rate_limited";
    if (error.status === 503) return "service_busy";
  }
  return "server_error";
}

export async function POST(request: Request): Promise<Response> {
  const { allowed, retryAfterSeconds } = checkRateLimit(getClientIp(request));
  if (!allowed) {
    return errorResponse("rate_limited", chatErrorMessages.rate_limited, {
      "Retry-After": String(retryAfterSeconds),
    });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(
      "invalid_request",
      "The request body must be valid JSON.",
    );
  }

  const parsed = parseChatRequest(body);
  if (!parsed.ok) {
    return errorResponse("invalid_request", parsed.reason);
  }

  try {
    const data = await generateChatReply(parsed.request);
    return jsonResponse({ success: true, data });
  } catch (error) {
    const code = toErrorCode(error);
    return errorResponse(code, chatErrorMessages[code]);
  }
}
