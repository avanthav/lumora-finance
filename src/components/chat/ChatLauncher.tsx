import type { Ref } from "react";
import { BotAvatar } from "@/components/chat/BotAvatar";
import { Icon } from "@/components/ui/Icon";
import { chatContent } from "@/data/chat";
import { cn } from "@/lib/cn";

interface ChatLauncherProps {
  ref: Ref<HTMLButtonElement>;
  isOpen: boolean;
  onToggle: () => void;
}

export function ChatLauncher({ ref, isOpen, onToggle }: ChatLauncherProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={isOpen ? chatContent.closeLabel : chatContent.openLabel}
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      onClick={onToggle}
      className={cn(
        "group relative flex items-center justify-center rounded-full text-text focus-visible:ring-3 focus-visible:ring-primary-foreground focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-text",
        isOpen
          ? "size-14 border-2 border-text bg-accent shadow-raised"
          : "size-18 sm:size-20",
      )}
    >
      {isOpen ? (
        <Icon name="close" className="size-7" />
      ) : (
        <>
          <BotAvatar className="size-full drop-shadow-lg motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:-rotate-6" />
          <span className="absolute right-[85%] bottom-3/4 origin-bottom-right rounded-card rounded-br-none bg-accent-soft px-3.5 py-1 text-lg font-semibold whitespace-nowrap shadow-raised motion-safe:animate-greet">
            {chatContent.greeting}
          </span>
        </>
      )}
    </button>
  );
}
