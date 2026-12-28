import { useState } from "react";
import { chatContent } from "@/data/chat";
import { chatLimits } from "@/lib/ai/config";
import type { ChatEntry, ChatRequest, ChatResponse } from "@/types/chat";

async function postChat(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });
  return response.json();
}

/** Holds the conversation and the unsent draft, and talks to the chat API. */
export function useChat() {
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [draft, setDraft] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const draftLength = draft.trim().length;
  const isDraftTooLong = draftLength > chatLimits.maxMessageLength;
  const canSendDraft = !isLoading && draftLength > 0 && !isDraftTooLong;

  const requestReply = async (message: string, previous: ChatEntry[]) => {
    setIsLoading(true);
    setError(null);

    try {
      // The API rejects a longer history instead of trimming it.
      const history = previous
        .slice(-chatLimits.maxHistoryMessages)
        .map(({ role, text }) => ({ role, text }));
      const response = await postChat({ message, history });

      if (response.success) {
        const { reply, category, urgency } = response.data;
        setMessages((current) => [
          ...current,
          { role: "assistant", text: reply, category, urgency },
        ]);
      } else {
        setError(response.error.message);
      }
    } catch {
      setError(chatContent.connectionError);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = (text: string) => {
    if (isLoading) return;
    setMessages([...messages, { role: "user", text }]);
    void requestReply(text, messages);
  };

  const sendDraft = () => {
    if (!canSendDraft) return;
    sendMessage(draft.trim());
    setDraft("");
  };

  /** Asks again for a reply to the last message, which is already shown. */
  const retry = () => {
    const lastMessage = messages.at(-1);
    if (isLoading || lastMessage?.role !== "user") return;
    void requestReply(lastMessage.text, messages.slice(0, -1));
  };

  return {
    messages,
    draft,
    draftLength,
    isDraftTooLong,
    canSendDraft,
    isLoading,
    error,
    setDraft,
    sendMessage,
    sendDraft,
    retry,
  };
}
