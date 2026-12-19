import { cn } from "@/lib/utils";

/* Vertical katakana in the margin, like manga side text. md+ only. */
export function KatakanaTag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "hidden select-none font-dela text-sm leading-none tracking-[0.3em] text-foreground/70 [writing-mode:vertical-rl] md:block",
        className
      )}
    >
      {children}
    </span>
  );
}
