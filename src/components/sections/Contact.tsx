import { ContactForm } from "@/components/sections/ContactForm";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { contactForm, contactSection } from "@/data/contact";
import { site } from "@/data/site";

const HEADING_ID = "contact-heading";
const FORM_HEADING_ID = "contact-form-heading";

export function Contact() {
  return (
    <Section id="contact" headingId={HEADING_ID} tone="surface">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <SectionHeading id={HEADING_ID} {...contactSection} />
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {site.contactDetails.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-muted">{label}</dt>
                <dd className="text-lg font-medium">
                  {href ? <TextLink href={href}>{value}</TextLink> : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <Card className="shadow-raised">
          <h3
            id={FORM_HEADING_ID}
            className="font-display text-3xl leading-none font-bold"
          >
            {contactForm.title}
          </h3>
          <p className="mt-4 border-l-4 border-warning pl-3 font-medium text-warning">
            {contactForm.notice}
          </p>
          <ContactForm content={contactForm} headingId={FORM_HEADING_ID} />
        </Card>
      </div>
    </Section>
  );
}
