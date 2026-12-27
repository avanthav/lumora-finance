interface SkipLinkProps {
  targetId: string;
  label: string;
}

export function SkipLink({ targetId, label }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only z-50 rounded-control bg-primary font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-5 focus:py-3 focus:outline-2 focus:outline-offset-2 focus:outline-primary"
    >
      {label}
    </a>
  );
}
