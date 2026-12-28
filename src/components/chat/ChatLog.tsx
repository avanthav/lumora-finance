import { useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { QuickReplies } from "@/components/chat/QuickReplies";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { TextButton } from "@/components/ui/TextLink";
import { chatContent } from "@/data/chat";
import { getTextLanguage } from "@/lib/text-language";
import type { ChatEntry } from "@/types/chat";

interface ChatLogProps {
  ref: Ref<HTMLDivElement>;
  messages: ChatEntry[];
  isLoading: boolean;
  error: string | null;
  isStaffView: boolean;
  onQuickReply: (text: string) => void;
  onRetry: () => void;
}

export function ChatLog({
  ref,
  messages,
  isLoading,
  error,
  isStaffView,
  onQuickReply,
  onRetry,
}: ChatLogProps) {
  const logRef = useRef<HTMLDivElement>(null);
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    ref,
    () => logRef.current,
  );

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, isLoading, error, isStaffView]);

  const lastMessage = messages.at(-1);
  const lastReply = lastMessage?.role === "assistant" ? lastMessage.text : "";
  const announcement = isLoading
    ? chatContent.typingLabel
    : (error ?? lastReply);

  return (
    <>
      <div
        ref={logRef}
        role="region"
        aria-label={chatContent.conversationLabel}
        tabIndex={0}
        className="flex min-h-0 grow flex-col gap-3 overflow-y-auto overscroll-contain p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary motion-safe:scroll-smooth"
      >
        {messages.length === 0 && (
          <>
            <ChatMessage
              role="assistant"
              text={chatContent.welcomeMessage}
            />
            <QuickReplies
              label={chatContent.quickRepliesLabel}
              replies={chatContent.quickReplies}
              onSelect={onQuickReply}
            />
          </>
        )}
        {/* Messages are only ever added at the end, so the index is stable. */}
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            role={message.role}
            text={message.text}
            details={
              isStaffView && message.role === "assistant" ? message : undefined
            }
          />
        ))}
        {isLoading && <TypingIndicator />}
        {error && (
          <div className="border-l-4 border-danger pl-3">
            <p className="text-danger">{error}</p>
            <TextButton onClick={onRetry} className="min-h-11">
              {chatContent.retryLabel}
            </TextButton>
          </div>
        )}
      </div>
      <p
        aria-live="polite"
        lang={getTextLanguage(announcement)}
        className="sr-only"
      >
        {announcement}
      </p>
    </>
  );
}
