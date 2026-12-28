import type { SiteConfig } from "@/types/content";

const hotline = "011 XXX XXXX";
const openingHours = "Monday to Friday, 8.30 am to 4.30 pm";

export const site: SiteConfig = {
  name: "Lumora Finance",
  tagline: "Loans, leasing and deposits in Sri Lanka",
  description:
    "Personal loans, vehicle leasing, fixed deposits and gold loans from Lumora Finance, a fictional Sri Lankan finance company built as a portfolio demo.",
  locale: "en_LK",
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Why Lumora", href: "#why-lumora" },
    { label: "Branches", href: "#branches" },
    { label: "Contact", href: "#contact" },
  ],
  cta: {
    label: "Talk to an adviser",
    message: "I would like to talk to an adviser.",
  },
  hotline,
  openingHours,
  contactDetails: [
    { label: "Phone", value: hotline },
    {
      label: "Email",
      value: "hello@example.com",
      href: "mailto:hello@example.com",
    },
    { label: "Head office", value: "00 Placeholder Road, Colombo" },
    { label: "Opening hours", value: openingHours },
  ],
  footer: {
    copyright: "© 2026 Lumora Finance",
    disclaimer: "Demo project. Not a real financial institution.",
  },
  labels: {
    home: "Lumora Finance home",
    skipToContent: "Skip to main content",
    primaryNav: "Main",
    mobileNav: "Mobile",
    footerNav: "Footer",
    menu: "Menu",
  },
};
