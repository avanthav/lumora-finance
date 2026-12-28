import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const baseStyles =
  "inline-flex min-h-11 items-center justify-center rounded-control border px-5 py-2.5 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

const variantStyles = {
  primary:
    "border-primary bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-primary",
  inverse:
    "border-primary-foreground bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:outline-primary-foreground",
  "inverse-outline":
    "border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary focus-visible:outline-primary-foreground",
} as const;

export type ButtonVariant = keyof typeof variantStyles;

interface VariantProps {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & VariantProps) {
  return (
    <button
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"a"> & VariantProps) {
  return (
    <a
      className={cn(baseStyles, variantStyles[variant], className)}
      {...props}
    />
  );
}
