import { cn } from "@/lib/cn";

const CENTRE = 400;

/** Solid half-discs, drawn from the outer edge towards the bright centre. */
const discs = [
  { radius: 400, className: "fill-primary-foreground/10" },
  { radius: 312, className: "fill-primary-foreground/10" },
  { radius: 212, className: "fill-primary-foreground/15" },
  { radius: 64, className: "fill-primary-foreground" },
];

/** Rings of petals between two radii, evenly spread over the half circle. */
const petalRings = [
  {
    inner: 324,
    outer: 390,
    count: 30,
    halfWidth: 14,
    className: "fill-primary-foreground/30",
  },
  {
    inner: 224,
    outer: 302,
    count: 16,
    halfWidth: 20,
    className: "fill-primary-foreground/50",
  },
  {
    inner: 80,
    outer: 200,
    count: 9,
    halfWidth: 21,
    className: "fill-primary-foreground/85",
  },
];

function petalPath(inner: number, outer: number, halfWidth: number): string {
  const base = CENTRE - inner;
  const tip = CENTRE - outer;
  const shoulder = base - (outer - inner) * 0.6;
  const left = CENTRE - halfWidth;
  const right = CENTRE + halfWidth;

  return `M${CENTRE} ${base}Q${left} ${base} ${left} ${shoulder}Q${left} ${tip + 12} ${CENTRE} ${tip}Q${right} ${tip + 12} ${right} ${shoulder}Q${right} ${base} ${CENTRE} ${base}Z`;
}

function petalAngles(count: number): number[] {
  const step = 180 / count;
  return Array.from({ length: count }, (_, index) => step * (index + 0.5) - 90);
}

interface MoonstoneProps {
  className?: string;
}

/**
 * Decorative half circle based on the carved moonstones found at the foot of
 * Sri Lankan temple steps. It also reads as a rising sun.
 */
export function Moonstone({ className }: MoonstoneProps) {
  return (
    <svg
      viewBox="0 0 800 400"
      aria-hidden="true"
      className={cn("block w-full", className)}
    >
      {discs.map(({ radius, className: discClassName }) => (
        <circle
          key={radius}
          cx={CENTRE}
          cy={CENTRE}
          r={radius}
          className={discClassName}
        />
      ))}
      {petalRings.map(
        ({ inner, outer, count, halfWidth, className: ringClassName }) => (
          <g key={inner} className={ringClassName}>
            {petalAngles(count).map((angle) => (
              <path
                key={angle}
                d={petalPath(inner, outer, halfWidth)}
                transform={`rotate(${angle} ${CENTRE} ${CENTRE})`}
              />
            ))}
          </g>
        ),
      )}
    </svg>
  );
}
