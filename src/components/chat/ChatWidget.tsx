"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChatLauncher } from "@/components/chat/ChatLauncher";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { useChatContext, useOpenChat } from "@/components/chat/ChatProvider";

export function ChatWidget() {
  const { chat, isOpen, openCount, closeChat } = useChatContext();
  const openChat = useOpenChat();
  const [isStaffView, setIsStaffView] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // Runs after the panel is gone, because a modal panel blocks outside focus.
  useEffect(() => {
    if (!isOpen) return;
    const launcher = launcherRef.current;
    return () => launcher?.focus();
  }, [isOpen]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      closeChat();
    }
  };

  return (
    <div onKeyDown={handleKeyDown}>
      <ChatLauncher
        ref={launcherRef}
        isOpen={isOpen}
        onToggle={() => (isOpen ? closeChat() : openChat())}
      />
      {isOpen && (
        <ChatPanel
          key={openCount}
          chat={chat}
          isStaffView={isStaffView}
          onStaffViewChange={setIsStaffView}
          onClose={closeChat}
        />
      )}
    </div>
  );
}
