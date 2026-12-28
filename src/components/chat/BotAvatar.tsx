import { useId } from "react";
import { cn } from "@/lib/cn";

interface BotAvatarProps {
  className?: string;
}

/** Decorative robot head. Gradients light it from the top left. */
export function BotAvatar({ className }: BotAvatarProps) {
  const id = useId();
  const shellId = `${id}-shell`;
  const visorId = `${id}-visor`;
  const podId = `${id}-pod`;
  const glowId = `${id}-glow`;

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("fill-none", className)}>
      <defs>
        <radialGradient id={shellId} cx="0.35" cy="0.2" r="0.9">
          <stop offset="0.35" className="[stop-color:var(--color-background)]" />
          <stop offset="0.7" className="[stop-color:var(--color-border)]" />
          <stop offset="1" className="[stop-color:var(--color-muted)]" />
        </radialGradient>
        <linearGradient id={visorId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="[stop-color:var(--color-text)]" />
          <stop offset="1" className="[stop-color:var(--color-primary)]" />
        </linearGradient>
        <radialGradient id={podId} cx="0.35" cy="0.25" r="0.9">
          <stop offset="0" className="[stop-color:var(--color-border)]" />
          <stop offset="0.45" className="[stop-color:var(--color-primary)]" />
          <stop offset="1" className="[stop-color:var(--color-text)]" />
        </radialGradient>
        <radialGradient id={glowId} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" className="[stop-color:var(--color-background)]" />
          <stop offset="0.6" className="[stop-color:var(--color-accent)]" />
          <stop offset="1" className="[stop-color:var(--color-warning)]" />
        </radialGradient>
      </defs>
      <path d="M32 9v8" className="stroke-text stroke-[2.5]" />
      <circle cx="32" cy="7.5" r="4.5" fill={`url(#${glowId})`} />
      <rect x="3" y="28" width="11" height="17" rx="5.5" fill={`url(#${podId})`} />
      <rect x="50" y="28" width="11" height="17" rx="5.5" fill={`url(#${podId})`} />
      <rect x="8" y="15" width="48" height="42" rx="18" fill={`url(#${shellId})`} />
      <rect x="14" y="24" width="36" height="24" rx="11" fill={`url(#${visorId})`} />
      <ellipse cx="25" cy="34" rx="3.5" ry="4.5" fill={`url(#${glowId})`} />
      <ellipse cx="39" cy="34" rx="3.5" ry="4.5" fill={`url(#${glowId})`} />
      <path
        d="M28 42q4 3 8 0"
        className="stroke-accent stroke-2 [stroke-linecap:round]"
      />
      <path
        d="M19 29q3-3 8-3"
        className="stroke-background/50 stroke-2 [stroke-linecap:round]"
      />
      <ellipse
        cx="24"
        cy="19.5"
        rx="8"
        ry="2"
        className="fill-background"
      />
    </svg>
  );
}
