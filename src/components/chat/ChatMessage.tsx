import { chatContent } from "@/data/chat";
import type { ChatCategory, ChatUrgency } from "@/lib/ai/schema";
import { cn } from "@/lib/cn";
import { getTextLanguage } from "@/lib/text-language";
import type { ChatRole } from "@/types/chat";

const urgencyStyles: Record<ChatUrgency, string> = {
  low: "border-success text-success",
  medium: "border-warning text-warning",
  high: "border-danger text-danger",
};

const badgeStyles = "rounded-control border px-2 py-0.5 text-sm font-medium";

interface ChatMessageProps {
  role: ChatRole;
  text: string;
  /** Shown as badges under the message, for staff. */
  details?: { category: ChatCategory; urgency: ChatUrgency };
}

export function ChatMessage({ role, text, details }: ChatMessageProps) {
  return (
    <div
      className={cn(
        "max-w-[85%]",
        role === "user" ? "self-end" : "self-start",
      )}
    >
      <p
        lang={getTextLanguage(text)}
        className={cn(
          "rounded-card px-4 py-2.5 wrap-anywhere whitespace-pre-wrap",
          role === "user"
            ? "bg-primary text-primary-foreground"
            : "bg-surface",
        )}
      >
        {text}
      </p>
      {details && (
        <ul className="mt-1.5 flex flex-wrap gap-1.5">
          <li className={cn(badgeStyles, "border-muted text-muted")}>
            {chatContent.categoryLabels[details.category]}
          </li>
          <li className={cn(badgeStyles, urgencyStyles[details.urgency])}>
            {chatContent.urgencyLabels[details.urgency]}
          </li>
        </ul>
      )}
    </div>
  );
}
