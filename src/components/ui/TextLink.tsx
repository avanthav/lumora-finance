import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const textLinkStyles =
  "rounded-control font-semibold text-primary underline decoration-border decoration-2 underline-offset-4 transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export function TextLink({ className, ...props }: ComponentProps<"a">) {
  return <a className={cn(textLinkStyles, className)} {...props} />;
}

/** Looks like a text link, for actions that do not navigate. */
export function TextButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(textLinkStyles, className)}
      {...props}
    />
  );
}
