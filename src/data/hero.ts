import { site } from "@/data/site";
import type { HeroContent } from "@/types/content";

export const hero: HeroContent = {
  title: "Every rupee, clearly explained.",
  description:
    "Borrow, lease or save with Lumora Finance. You see the full cost in writing, and have time to read it, before you sign anything.",
  primaryCta: site.cta,
  secondaryCta: { label: "See our services", href: "#services" },
};
