import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features, featuresSection } from "@/data/features";

const HEADING_ID = "why-lumora-heading";

export function WhyChooseUs() {
  return (
    <Section id="why-lumora" headingId={HEADING_ID} tone="surface">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <SectionHeading id={HEADING_ID} {...featuresSection} />
        <ul className="divide-y divide-border border-y border-border">
          {features.map((feature) => (
            <li
              key={feature.id}
              className="grid gap-2 py-6 sm:grid-cols-2 sm:gap-8"
            >
              <h3 className="text-xl leading-snug font-semibold">
                {feature.title}
              </h3>
              <p className="text-pretty text-muted">{feature.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
