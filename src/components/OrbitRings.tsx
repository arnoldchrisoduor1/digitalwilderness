type Ring = {
  r: number;
  /** "cw" or "ccw" */
  dir: "cw" | "ccw";
  /** Seconds per revolution. Larger rings are slower. */
  seconds: number;
  /** Solid dots riding the ring (makes the rotation visible). */
  dots: number;
  /** Hollow circles riding the ring. */
  rings?: number;
  dotted?: boolean;
  /** Rotates the starting positions so rings don't line up. */
  phase: number;
};

const C = 200; // viewBox centre

const RINGS: Ring[] = [
  { r: 190, dir: "ccw", seconds: 150, dots: 2, dotted: true, phase: 20 },
  { r: 168, dir: "cw", seconds: 120, dots: 4, rings: 2, phase: 55 },
  { r: 146, dir: "ccw", seconds: 95, dots: 2, dotted: true, phase: 140 },
  { r: 124, dir: "cw", seconds: 75, dots: 4, dotted: true, phase: 10 },
  { r: 102, dir: "ccw", seconds: 58, dots: 2, rings: 2, phase: 100 },
  { r: 80, dir: "cw", seconds: 44, dots: 4, phase: 70 },
  { r: 58, dir: "ccw", seconds: 34, dots: 2, phase: 200 },
  { r: 36, dir: "cw", seconds: 26, dots: 2, phase: 0 },
];

const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: C + r * Math.cos(a), y: C + r * Math.sin(a) };
};

/**
 * Concentric rings that turn in alternating directions at different speeds.
 * Dots and small hollow circles sit on the rings so the rotation can be seen.
 * Pure CSS (`ring-spin` in globals.css); static under reduced motion.
 */
export default function OrbitRings({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 400 400"
      fill="none"
    >
      {RINGS.map((ring) => {
        const marks = Array.from({ length: ring.dots }, (_, i) =>
          at(ring.r, ring.phase + (i * 360) / ring.dots)
        );
        const hollow = Array.from({ length: ring.rings ?? 0 }, (_, i) =>
          at(ring.r, ring.phase + 45 + (i * 360) / (ring.rings ?? 1))
        );

        return (
          <g
            key={ring.r}
            className="motion-safe:animate-[ring-spin_var(--d)_linear_infinite]"
            style={
              {
                "--d": `${ring.seconds}s`,
                // Inline so the animate-* shorthand can't reset it
                animationDirection: ring.dir === "ccw" ? "reverse" : "normal",
                transformBox: "view-box",
                transformOrigin: "50% 50%",
              } as React.CSSProperties
            }
          >
            <circle
              cx={C}
              cy={C}
              r={ring.r}
              stroke="currentColor"
              className="text-border"
              strokeWidth={ring.dotted ? 2 : 1}
              strokeLinecap="round"
              strokeDasharray={ring.dotted ? "0.1 7" : undefined}
              vectorEffect="non-scaling-stroke"
            />
            {marks.map((p, i) => (
              <circle
                key={`d${i}`}
                cx={p.x}
                cy={p.y}
                r={3.5}
                className="fill-primary/35"
              />
            ))}
            {hollow.map((p, i) => (
              <circle
                key={`h${i}`}
                cx={p.x}
                cy={p.y}
                r={8}
                strokeWidth={1.5}
                className="fill-background stroke-primary/45"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
