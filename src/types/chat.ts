import type { ChatCategory, ChatReply, ChatUrgency } from "@/lib/ai/schema";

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

/** A message as shown in the chat. Replies keep their staff-view details. */
export type ChatEntry =
  | { role: "user"; text: string }
  | {
      role: "assistant";
      text: string;
      category: ChatCategory;
      urgency: ChatUrgency;
    };

export interface ChatContent {
  assistantName: string;
  notice: string;
  welcomeMessage: string;
  quickReplies: string[];
  quickRepliesLabel: string;
  conversationLabel: string;
  typingLabel: string;
  greeting: string;
  openLabel: string;
  closeLabel: string;
  staffViewLabel: string;
  inputLabel: string;
  inputPlaceholder: string;
  sendLabel: string;
  counterLabel: string;
  tooLongMessage: string;
  retryLabel: string;
  connectionError: string;
  categoryLabels: Record<ChatCategory, string>;
  urgencyLabels: Record<ChatUrgency, string>;
}
