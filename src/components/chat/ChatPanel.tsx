import { useEffect, useId, useRef } from "react";
import { ChatHeader } from "@/components/chat/ChatHeader";
import { ChatInput } from "@/components/chat/ChatInput";
import { ChatLog } from "@/components/chat/ChatLog";
import { chatContent } from "@/data/chat";
import type { useChat } from "@/hooks/useChat";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

/** Phones, and windows too short for a floating panel (such as at 200% zoom). */
const SHEET_QUERY = "(width < 40rem) or (height < 32rem)";

interface ChatPanelProps {
  chat: ReturnType<typeof useChat>;
  isStaffView: boolean;
  onStaffViewChange: (isStaffView: boolean) => void;
  onClose: () => void;
}

export function ChatPanel({
  chat,
  isStaffView,
  onStaffViewChange,
  onClose,
}: ChatPanelProps) {
  const headingId = useId();
  const isSheet = useMediaQuery(SHEET_QUERY);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // The full-height sheet is modal. The floating panel leaves the page usable.
  useEffect(() => {
    const dialog = dialogRef.current;
    const input = inputRef.current;
    if (!dialog || !input) return;

    if (isSheet) dialog.showModal();
    else dialog.show();

    // On a sheet with nothing typed, do not cover the chat with a keyboard.
    if (isSheet && !input.value) {
      dialog.focus();
    } else {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }

    return () => dialog.close();
  }, [isSheet]);

  // The buttons that call these disappear, so move focus somewhere stable.
  const handleQuickReply = (text: string) => {
    chat.sendMessage(text);
    logRef.current?.focus();
  };

  const handleRetry = () => {
    chat.retry();
    logRef.current?.focus();
  };

  const handleSend = () => {
    chat.sendDraft();
    inputRef.current?.focus();
  };

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={headingId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className={cn(
        "fixed m-0 flex max-h-none max-w-none flex-col overflow-hidden bg-background text-text outline-none motion-safe:transition motion-safe:duration-200 motion-safe:starting:translate-y-4 motion-safe:starting:opacity-0",
        isSheet
          ? "inset-0 h-dvh w-full"
          : "inset-auto right-6 bottom-24 h-[min(38rem,calc(100dvh-7.5rem))] w-96 rounded-card border border-border shadow-raised",
      )}
    >
      <ChatHeader
        headingId={headingId}
        isStaffView={isStaffView}
        onStaffViewChange={onStaffViewChange}
        onClose={onClose}
      />
      <ChatLog
        ref={logRef}
        messages={chat.messages}
        isLoading={chat.isLoading}
        error={chat.error}
        isStaffView={isStaffView}
        onQuickReply={handleQuickReply}
        onRetry={handleRetry}
      />
      <ChatInput
        ref={inputRef}
        value={chat.draft}
        length={chat.draftLength}
        isTooLong={chat.isDraftTooLong}
        canSend={chat.canSendDraft}
        onChange={chat.setDraft}
        onSend={handleSend}
      />
      <p className="px-4 pb-3 text-sm text-muted">{chatContent.notice}</p>
    </dialog>
  );
}
