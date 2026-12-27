import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  headingId: string;
  tone?: "background" | "surface";
  children: ReactNode;
}

export function Section({
  id,
  headingId,
  tone = "background",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn(
        "scroll-mt-16 py-16 sm:py-20 lg:scroll-mt-20 lg:py-28",
        tone === "surface" ? "bg-surface" : "bg-background",
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
