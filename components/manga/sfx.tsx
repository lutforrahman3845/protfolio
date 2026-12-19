import { cn } from "@/lib/utils";

const JAPANESE = /[぀-ヿ一-龯]/;

/* Sound-effect lettering (ドン!, BAM!). Decoration only: hidden from
   assistive tech. Size and rotation come from className. */
export function Sfx({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "sfx pointer-events-none inline-block select-none leading-none",
        JAPANESE.test(children) ? "font-dela" : "font-bangers",
        className
      )}
    >
      {children}
    </span>
  );
}
