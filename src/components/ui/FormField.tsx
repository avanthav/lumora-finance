import { cn } from "@/lib/cn";
import type { ContactField } from "@/types/content";

const controlStyles =
  "mt-1.5 block min-h-11 w-full rounded-control border border-muted bg-background px-3 py-2 text-text focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-primary";

interface FormFieldProps {
  field: ContactField;
  className?: string;
}

export function FormField({ field, className }: FormFieldProps) {
  const id = `contact-${field.name}`;

  return (
    <div className={className}>
      <label htmlFor={id} className="font-medium">
        {field.label}
        {field.required && (
          <span aria-hidden="true" className="text-danger">
            {" *"}
          </span>
        )}
      </label>
      <FieldControl id={id} field={field} />
    </div>
  );
}

interface FieldControlProps {
  id: string;
  field: ContactField;
}

function FieldControl({ id, field }: FieldControlProps) {
  const sharedProps = { id, name: field.name, required: field.required };

  switch (field.kind) {
    case "input":
      return (
        <input
          {...sharedProps}
          type={field.type}
          autoComplete={field.autoComplete}
          className={controlStyles}
        />
      );
    case "select":
      return (
        <select {...sharedProps} defaultValue="" className={controlStyles}>
          <option value="" disabled>
            {field.placeholder}
          </option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    case "textarea":
      return (
        <textarea
          {...sharedProps}
          rows={4}
          className={cn(controlStyles, "resize-y")}
        />
      );
  }
}
