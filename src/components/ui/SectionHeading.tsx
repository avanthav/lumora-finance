import type { SectionCopy } from "@/types/content";

interface SectionHeadingProps extends SectionCopy {
  id: string;
}

export function SectionHeading({
  id,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-xl">
      <h2
        id={id}
        className="font-display text-4xl leading-none font-bold text-balance sm:text-5xl"
      >
        {title}
      </h2>
      <p className="mt-4 text-lg text-pretty text-muted">{description}</p>
    </div>
  );
}
