import { cn } from "@/lib/cn";

const dotDelays = [
  "[animation-delay:0ms]",
  "[animation-delay:150ms]",
  "[animation-delay:300ms]",
];

/** Visual only. The chat's live region announces that a reply is coming. */
export function TypingIndicator() {
  return (
    <div
      aria-hidden="true"
      className="flex gap-1.5 self-start rounded-card bg-surface px-4 py-4"
    >
      {dotDelays.map((delay) => (
        <span
          key={delay}
          className={cn(
            "size-2 rounded-full bg-muted motion-safe:animate-pulse",
            delay,
          )}
        />
      ))}
    </div>
  );
}
