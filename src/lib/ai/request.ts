import { chatLimits } from "@/lib/ai/config";
import { isRecord } from "@/lib/is-record";
import type { ChatHistoryMessage, ChatRequest } from "@/types/chat";

type ParsedChatRequest =
  | { ok: true; request: Required<ChatRequest> }
  | { ok: false; reason: string };

function parseHistoryMessage(value: unknown): ChatHistoryMessage | null {
  if (!isRecord(value) || typeof value.text !== "string") return null;

  const { role } = value;
  if (role !== "user" && role !== "assistant") return null;

  const text = value.text.trim();
  const maxLength =
    role === "user" ? chatLimits.maxMessageLength : chatLimits.maxReplyLength;

  return text.length > 0 && text.length <= maxLength ? { role, text } : null;
}

/** Checks an untrusted request body. Reasons are safe to show to the client. */
export function parseChatRequest(body: unknown): ParsedChatRequest {
  if (!isRecord(body)) {
    return { ok: false, reason: "The request body must be a JSON object." };
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length === 0) {
    return { ok: false, reason: "Please enter a message." };
  }
  if (message.length > chatLimits.maxMessageLength) {
    return {
      ok: false,
      reason: `Please keep your message under ${chatLimits.maxMessageLength} characters.`,
    };
  }

  const rawHistory = body.history ?? [];
  if (
    !Array.isArray(rawHistory) ||
    rawHistory.length > chatLimits.maxHistoryMessages
  ) {
    return {
      ok: false,
      reason: `History must be a list of up to ${chatLimits.maxHistoryMessages} messages.`,
    };
  }

  const history: ChatHistoryMessage[] = [];
  for (const item of rawHistory) {
    const historyMessage = parseHistoryMessage(item);
    if (!historyMessage) {
      return { ok: false, reason: "History contains an invalid message." };
    }
    history.push(historyMessage);
  }

  return { ok: true, request: { message, history } };
}
