import { cn } from "@/lib/utils";

const r = (n: number) => Math.round(n * 100) / 100;

// Deterministic so server and client render identical markup.
const RADIAL = Array.from({ length: 56 }, (_, i) => {
  const a = (i / 56) * Math.PI * 2;
  const inner = 30 + ((i * 13) % 9) * 3;
  const half = 0.004 + ((i * 11) % 7) * 0.0025;
  const p = (rad: number, ang: number) => `${r(rad * Math.cos(ang))},${r(rad * Math.sin(ang))}`;
  return `${p(inner, a)} ${p(160, a - half)} ${p(160, a + half)}`;
});

const HORIZONTAL = Array.from({ length: 28 }, (_, i) => ({
  y: (i * 37) % 100,
  x: (i * 29) % 45,
  w: 25 + ((i * 17) % 50),
  h: r(0.25 + ((i * 7) % 4) * 0.2),
}));

/* Manga speed lines. Colour comes from `text-*` on className. */
export function SpeedLines({
  variant = "radial",
  className,
}: {
  variant?: "radial" | "horizontal";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
      viewBox={variant === "radial" ? "-100 -100 200 200" : "0 0 100 100"}
      className={cn("pointer-events-none", className)}
      fill="currentColor"
    >
      {variant === "radial"
        ? RADIAL.map((points) => <polygon key={points} points={points} />)
        : HORIZONTAL.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.w} height={l.h} />)}
    </svg>
  );
}
