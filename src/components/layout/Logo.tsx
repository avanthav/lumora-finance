import Link from "next/link";
import { cn } from "@/lib/cn";

interface LogoProps {
  name: string;
  label: string;
  className?: string;
}

export function Logo({ name, label, className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={label}
      className={cn(
        "inline-flex min-h-11 items-center gap-2.5 rounded-control font-display text-2xl leading-none font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 17"
        aria-hidden="true"
        className="w-8 fill-none stroke-current stroke-2"
      >
        <path d="M2 16a14 14 0 0 1 28 0" />
        <path d="M7 16a9 9 0 0 1 18 0" />
        <path d="M12 16a4 4 0 0 1 8 0z" className="fill-current" />
      </svg>
      {name}
    </Link>
  );
}
