import { Icon } from "@/components/ui/Icon";
import { chatContent } from "@/data/chat";
import { cn } from "@/lib/cn";

interface ChatHeaderProps {
  headingId: string;
  isStaffView: boolean;
  onStaffViewChange: (isStaffView: boolean) => void;
  onClose: () => void;
}

export function ChatHeader({
  headingId,
  isStaffView,
  onStaffViewChange,
  onClose,
}: ChatHeaderProps) {
  return (
    <div className="flex items-center gap-2 bg-primary py-2 pr-2 pl-4 text-primary-foreground">
      <h2
        id={headingId}
        className="mr-auto font-display text-2xl leading-none font-bold"
      >
        {chatContent.assistantName}
      </h2>
      <button
        type="button"
        role="switch"
        aria-checked={isStaffView}
        onClick={() => onStaffViewChange(!isStaffView)}
        className="flex min-h-11 items-center gap-2 rounded-control px-2 text-sm font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-foreground"
      >
        {chatContent.staffViewLabel}
        <span
          aria-hidden="true"
          className={cn(
            "flex h-5 w-9 items-center rounded-full border-2 border-primary-foreground px-0.5",
            isStaffView ? "justify-end bg-primary-foreground" : "justify-start",
          )}
        >
          <span
            className={cn(
              "size-3 rounded-full",
              isStaffView ? "bg-primary" : "bg-primary-foreground",
            )}
          />
        </span>
      </button>
      <button
        type="button"
        aria-label={chatContent.closeLabel}
        onClick={onClose}
        className="flex size-11 shrink-0 items-center justify-center rounded-control focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-foreground"
      >
        <Icon name="close" className="size-6" />
      </button>
    </div>
  );
}
