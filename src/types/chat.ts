import type { ChatReply } from "@/lib/ai/schema";

export type ChatRole = "user" | "assistant";

export interface ChatHistoryMessage {
  role: ChatRole;
  text: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatHistoryMessage[];
}

export type ChatErrorCode =
  | "invalid_request"
  | "rate_limited"
  | "service_busy"
  | "server_error";

export interface ChatError {
  code: ChatErrorCode;
  message: string;
}

export type ChatResponse =
  | { success: true; data: ChatReply }
  | { success: false; error: ChatError };
