import { ServiceCard } from "@/components/sections/ServiceCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, servicesSection } from "@/data/services";

const HEADING_ID = "services-heading";

export function Services() {
  return (
    <Section id="services" headingId={HEADING_ID}>
      <SectionHeading id={HEADING_ID} {...servicesSection} />
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </ul>
    </Section>
  );
}
