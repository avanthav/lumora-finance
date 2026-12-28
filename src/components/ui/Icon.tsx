import { cn } from "@/lib/cn";
import type { IconName } from "@/types/content";

const iconPaths: Record<IconName, string[]> = {
  "personal-loan": [
    "M3 6.5h18v11H3z",
    "M9.5 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0",
    "M6 12h.01M18 12h.01",
  ],
  "vehicle-leasing": [
    "M5 11l1.7-4.5a1.5 1.5 0 0 1 1.4-1h7.8a1.5 1.5 0 0 1 1.4 1L19 11",
    "M3.5 11h17v6h-17z",
    "M6 17v2M18 17v2",
    "M7 14h.01M17 14h.01",
  ],
  "fixed-deposit": [
    "M3.5 4.5h17v13h-17z",
    "M9 11a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    "M12 8v1.5M12 12.5V14M7 17.5v2M17 17.5v2",
  ],
  "gold-loan": [
    "M9 5h6l1.5 5.5h-9z",
    "M4.5 13.5H10l1.5 5.5H3z",
    "M14 13.5h5.5L21 19h-8.5z",
  ],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  close: ["M6 6l12 12M18 6L6 18"],
  send: ["M4 11.5L20 4l-5.5 16-3.5-6.5z", "M11 13.5L20 4"],
};

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn(
        "fill-none stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]",
        className,
      )}
    >
      {iconPaths[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}
