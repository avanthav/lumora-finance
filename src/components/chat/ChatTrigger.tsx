"use client";

import { useOpenChat } from "@/components/chat/ChatProvider";
import { Button, type ButtonVariant } from "@/components/ui/Button";
import { TextButton } from "@/components/ui/TextLink";
import type { ChatPrompt } from "@/types/content";

interface ChatTriggerProps {
  prompt: ChatPrompt;
  variant?: ButtonVariant | "text";
  className?: string;
  onOpen?: () => void;
}

/** Opens the chat with the prompt's message in the input, ready to send. */
export function ChatTrigger({
  prompt,
  variant = "primary",
  className,
  onOpen,
}: ChatTriggerProps) {
  const openChat = useOpenChat();

  const sharedProps = {
    className,
    children: prompt.label,
    "aria-haspopup": "dialog",
    onClick: () => {
      onOpen?.();
      openChat(prompt.message);
    },
  } as const;

  return variant === "text" ? (
    <TextButton {...sharedProps} />
  ) : (
    <Button type="button" variant={variant} {...sharedProps} />
  );
}
