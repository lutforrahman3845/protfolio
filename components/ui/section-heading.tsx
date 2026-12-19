import { cn } from "@/lib/utils";

/* A manga caption box that opens every home-page section, with an optional
   katakana gloss beside it (decorative). */
export function SectionHeading({
  children,
  kana,
  className,
}: {
  children: React.ReactNode;
  kana?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex items-center gap-4 sm:mb-16", className)}>
      <h2 className="inline-block -rotate-1 bg-foreground px-4 pt-2 pb-1 text-2xl uppercase tracking-wide text-background sm:text-3xl">
        {children}
      </h2>
      {kana && (
        <span aria-hidden="true" className="font-dela text-sm tracking-[0.3em] text-foreground/60">
          {kana}
        </span>
      )}
    </div>
  );
}
