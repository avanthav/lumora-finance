import { site } from "@/data/site";
import type { ChatContent, ChatErrorCode } from "@/types/chat";

export const chatErrorMessages: Record<
  Exclude<ChatErrorCode, "invalid_request">,
  string
> = {
  rate_limited: `We are receiving a lot of messages. Please wait a minute and try again. If it is urgent, call ${site.hotline}.`,
  service_busy: `Our assistant is busy at the moment. Please try again shortly. If it is urgent, call ${site.hotline}.`,
  server_error: `Something went wrong on our side. Please try again, or call ${site.hotline}.`,
};

export const chatContent: ChatContent = {
  assistantName: "Lumora assistant",
  notice: "AI demo. Replies can be wrong. Do not share personal details.",
  welcomeMessage:
    "Hello! ආයුබෝවන්! Ask me about loans, leasing, deposits or our branches, in English or සිංහල.",
  quickReplies: [
    "What loans do you offer?",
    "ළඟම ශාඛාව කොහෙද?",
    "When are you open?",
    "මගේ ගෙවීම අසාර්ථක වුණා",
  ],
  quickRepliesLabel: "Suggested questions",
  conversationLabel: "Conversation",
  typingLabel: "The assistant is typing",
  greeting: "Hi Let's Chat",
  openLabel: "Hi Let's Chat",
  closeLabel: "Close chat",
  staffViewLabel: "Staff view",
  inputLabel: "Your message",
  inputPlaceholder: "Type in English or සිංහල",
  sendLabel: "Send message",
  counterLabel: "characters used",
  tooLongMessage: "This message is too long to send.",
  retryLabel: "Try again",
  connectionError:
    "We could not reach the assistant. Check your connection and try again.",
  categoryLabels: {
    loan_enquiry: "Loan enquiry",
    payment_issue: "Payment issue",
    complaint: "Complaint",
    account_request: "Account request",
    general: "General",
  },
  urgencyLabels: {
    low: "Low urgency",
    medium: "Medium urgency",
    high: "High urgency",
  },
};
