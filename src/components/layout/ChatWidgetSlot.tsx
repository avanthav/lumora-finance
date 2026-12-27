import type { ReactNode } from "react";

interface ChatWidgetSlotProps {
  children?: ReactNode;
}

/** Fixed bottom-right position, above all page content, for the chat widget. */
export function ChatWidgetSlot({ children }: ChatWidgetSlotProps) {
  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {children}
    </div>
  );
}
