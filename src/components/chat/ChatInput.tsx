import { useId, type KeyboardEvent, type Ref } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { chatContent } from "@/data/chat";
import { chatLimits } from "@/lib/ai/config";
import { cn } from "@/lib/cn";

interface ChatInputProps {
  ref: Ref<HTMLTextAreaElement>;
  value: string;
  length: number;
  isTooLong: boolean;
  canSend: boolean;
  onChange: (value: string) => void;
  onSend: () => void;
}

export function ChatInput({
  ref,
  value,
  length,
  isTooLong,
  canSend,
  onChange,
  onSend,
}: ChatInputProps) {
  const inputId = useId();
  const counterId = useId();

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Sinhala keyboards can use Enter to confirm a word being composed.
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
      className="border-t border-border px-4 pt-3 pb-1"
    >
      <label htmlFor={inputId} className="sr-only">
        {chatContent.inputLabel}
      </label>
      <div className="flex items-end gap-2">
        <textarea
          ref={ref}
          id={inputId}
          rows={1}
          value={value}
          placeholder={chatContent.inputPlaceholder}
          aria-describedby={counterId}
          aria-invalid={isTooLong}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className="field-sizing-content max-h-32 min-h-11 min-w-0 grow resize-none rounded-control border border-muted px-3 py-2 placeholder:text-muted focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary"
        />
        <Button
          type="submit"
          aria-label={chatContent.sendLabel}
          disabled={!canSend}
          className="disabled:opacity-50"
        >
          <Icon name="send" className="size-6" />
        </Button>
      </div>
      <p
        id={counterId}
        className={cn(
          "mt-1 text-sm",
          isTooLong ? "font-medium text-danger" : "text-muted",
        )}
      >
        {length}/{chatLimits.maxMessageLength}{" "}
        <span className="sr-only">{chatContent.counterLabel}</span>
        {isTooLong && chatContent.tooLongMessage}
      </p>
    </form>
  );
}
