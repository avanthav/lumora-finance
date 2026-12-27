import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
}

export function Card({ as: Tag = "div", children, className }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-card border border-border bg-background p-6 sm:p-8",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
