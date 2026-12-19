import Link from "next/link";
import { cn } from "@/lib/utils";

/* The manga button: ink border, hard ink shadow, pressed into its shadow when
   clicked. Primary is the red spot colour, secondary is white. */
const SIZES = {
  md: "px-7 py-3.5 text-sm font-semibold",
  lg: "px-7 py-3.5 text-base font-semibold",
} as const;

const VARIANTS = {
  primary: "bg-accent text-white",
  secondary: "bg-input text-foreground",
} as const;

type Size = keyof typeof SIZES;
type Variant = keyof typeof VARIANTS;

export function buttonClasses(size: Size = "md", className?: string, variant: Variant = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-xs border-2 border-foreground font-poppins shadow-ink-sm transition-[translate,box-shadow] duration-100 motion-safe:hover:-translate-x-px motion-safe:hover:-translate-y-px motion-safe:active:translate-x-1 motion-safe:active:translate-y-1 active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-x-0 disabled:active:translate-y-0",
    SIZES[size],
    VARIANTS[variant],
    className
  );
}

export function Button({
  size,
  variant,
  className,
  ...props
}: React.ComponentProps<"button"> & { size?: Size; variant?: Variant }) {
  return <button className={buttonClasses(size, className, variant)} {...props} />;
}

export function ButtonLink({
  size,
  variant,
  className,
  ...props
}: React.ComponentProps<typeof Link> & { size?: Size; variant?: Variant }) {
  return <Link className={buttonClasses(size, className, variant)} {...props} />;
}
