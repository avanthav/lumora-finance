import { services } from "@/data/services";
import type { ContactFormContent, SectionCopy } from "@/types/content";

export const contactSection: SectionCopy = {
  title: "Talk to an adviser",
  description:
    "Tell us what you have in mind. You do not need any documents to ask a question.",
};

export const contactForm: ContactFormContent = {
  title: "Send us a message",
  notice: "This is a demo form. Please do not enter real personal details.",
  requiredHint: "Fields marked * are required.",
  submitLabel: "Send message",
  successMessage:
    "The form works, but this is a demo, so your message was not sent or stored.",
  fields: [
    {
      kind: "input",
      name: "name",
      label: "Full name",
      type: "text",
      autoComplete: "name",
      required: true,
    },
    {
      kind: "input",
      name: "email",
      label: "Email",
      type: "email",
      autoComplete: "email",
      required: true,
    },
    {
      kind: "input",
      name: "phone",
      label: "Phone",
      type: "tel",
      autoComplete: "tel",
      required: false,
    },
    {
      kind: "select",
      name: "service",
      label: "What is it about?",
      placeholder: "Choose a topic",
      options: [...services.map((service) => service.name), "Something else"],
      required: true,
    },
    {
      kind: "textarea",
      name: "message",
      label: "Message",
      required: true,
    },
  ],
};
