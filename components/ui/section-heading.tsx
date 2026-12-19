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
      <h2 className="inline-block -rotate-1 bg-foreground px-4 py-1.5 text-lg whitespace-nowrap uppercase text-background sm:text-2xl">
        {children}
      </h2>
      {kana && (
        <span aria-hidden="true" className="hidden font-dela text-sm tracking-[0.3em] whitespace-nowrap text-foreground/60 sm:inline">
          {kana}
        </span>
      )}
    </div>
  );
}
