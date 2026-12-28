"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { useChat } from "@/hooks/useChat";

interface ChatContextValue {
  chat: ReturnType<typeof useChat>;
  isOpen: boolean;
  /** Changes on every open request, even when the chat is already open. */
  openCount: number;
  closeChat: () => void;
}

type OpenChat = (draft?: string) => void;

const ChatContext = createContext<ChatContextValue | null>(null);

// Separate, so buttons around the page do not re-render as the chat changes.
const OpenChatContext = createContext<OpenChat | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useChat();
  const { setDraft } = chat;
  const [isOpen, setIsOpen] = useState(false);
  const [openCount, setOpenCount] = useState(0);

  const openChat = useCallback<OpenChat>(
    (draft) => {
      if (draft) setDraft(draft);
      setIsOpen(true);
      setOpenCount((count) => count + 1);
    },
    [setDraft],
  );

  const closeChat = () => setIsOpen(false);

  return (
    <OpenChatContext value={openChat}>
      <ChatContext value={{ chat, isOpen, openCount, closeChat }}>
        {children}
      </ChatContext>
    </OpenChatContext>
  );
}

export function useChatContext(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) throw new Error("useChatContext needs a ChatProvider.");
  return context;
}

export function useOpenChat(): OpenChat {
  const openChat = useContext(OpenChatContext);
  if (!openChat) throw new Error("useOpenChat needs a ChatProvider.");
  return openChat;
}
