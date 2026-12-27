import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { branches, branchesSection } from "@/data/branches";

const HEADING_ID = "branches-heading";

export function Branches() {
  return (
    <Section id="branches" headingId={HEADING_ID}>
      <SectionHeading id={HEADING_ID} {...branchesSection} />
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
        {branches.map((branch) => (
          <li key={branch.id} className="border-t-4 border-primary pt-5">
            <h3 className="font-display text-3xl leading-none font-bold">
              {branch.city}
            </h3>
            <address className="mt-3 not-italic">
              <p>{branch.address}</p>
              <p className="mt-1 font-semibold">{branch.phone}</p>
            </address>
            <p className="mt-3 text-pretty text-muted">{branch.hours}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
