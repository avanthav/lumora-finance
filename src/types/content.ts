export interface LinkItem {
  label: string;
  href: string;
}

export interface SectionCopy {
  title: string;
  description: string;
}

export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  navLinks: LinkItem[];
  cta: LinkItem;
  hotline: string;
  openingHours: string;
  contactDetails: ContactDetail[];
  footer: {
    copyright: string;
    disclaimer: string;
  };
  labels: {
    home: string;
    skipToContent: string;
    primaryNav: string;
    mobileNav: string;
    footerNav: string;
    menu: string;
  };
}

export interface HeroContent {
  title: string;
  description: string;
  primaryCta: LinkItem;
  secondaryCta: LinkItem;
}

export type ServiceIconName =
  | "personal-loan"
  | "vehicle-leasing"
  | "fixed-deposit"
  | "gold-loan";

export type IconName = ServiceIconName | "menu" | "close";

export interface ServiceFact {
  label: string;
  value: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  icon: ServiceIconName;
  facts: ServiceFact[];
  link: LinkItem;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface Branch {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
}

interface ContactFieldBase {
  name: string;
  label: string;
  required: boolean;
}

export interface ContactInputField extends ContactFieldBase {
  kind: "input";
  type: "text" | "email" | "tel";
  autoComplete: string;
}

export interface ContactSelectField extends ContactFieldBase {
  kind: "select";
  placeholder: string;
  options: string[];
}

export interface ContactTextareaField extends ContactFieldBase {
  kind: "textarea";
}

export type ContactField =
  | ContactInputField
  | ContactSelectField
  | ContactTextareaField;

export interface ContactFormContent {
  title: string;
  notice: string;
  requiredHint: string;
  submitLabel: string;
  successMessage: string;
  fields: ContactField[];
}
