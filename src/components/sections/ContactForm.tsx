"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import type { ContactFormContent } from "@/types/content";

interface ContactFormProps {
  content: ContactFormContent;
  headingId: string;
}

export function ContactForm({ content, headingId }: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <form
      aria-labelledby={headingId}
      action={() => setIsSubmitted(true)}
      className="mt-5 grid gap-5 sm:grid-cols-2"
    >
      <p className="text-muted sm:col-span-2">{content.requiredHint}</p>
      {content.fields.map((field) => (
        <FormField
          key={field.name}
          field={field}
          className={field.kind === "textarea" ? "sm:col-span-2" : undefined}
        />
      ))}
      <div className="sm:col-span-2">
        <Button type="submit" className="w-full sm:w-auto">
          {content.submitLabel}
        </Button>
        <p role="status" className="mt-4 font-medium text-success empty:hidden">
          {isSubmitted && content.successMessage}
        </p>
      </div>
    </form>
  );
}
