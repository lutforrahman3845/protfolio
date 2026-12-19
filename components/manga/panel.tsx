import { cn } from "@/lib/utils";

const SHADOWS = {
  none: "",
  sm: "shadow-ink-sm",
  lg: "shadow-ink-lg",
} as const;

// Tilt is a md+ flourish and never runs for reduced-motion visitors.
const TILTS = {
  "-1": "motion-safe:md:-rotate-1",
  "0": "",
  "1": "motion-safe:md:rotate-1",
} as const;

type Shadow = keyof typeof SHADOWS;
type Tilt = -1 | 0 | 1;

/* A manga panel: thick ink border, hard corners, an off-register ink shadow. */
export function panelClasses({
  shadow = "sm",
  tilt = 0,
  className,
}: { shadow?: Shadow; tilt?: Tilt; className?: string } = {}) {
  return cn(
    "relative rounded-xs border-3 border-foreground bg-surface",
    SHADOWS[shadow],
    TILTS[String(tilt) as keyof typeof TILTS],
    className
  );
}

export function Panel({
  shadow,
  tilt,
  className,
  ...props
}: React.ComponentProps<"div"> & { shadow?: Shadow; tilt?: Tilt }) {
  return <div className={panelClasses({ shadow, tilt, className })} {...props} />;
}
