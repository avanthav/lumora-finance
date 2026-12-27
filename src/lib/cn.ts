type ClassValue = string | false | null | undefined;

/** Joins class names, skipping falsy values so classes can be conditional. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
