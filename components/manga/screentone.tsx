import { cn } from "@/lib/utils";

/* A screentone sheet laid over its parent (which must be positioned). */
export function Screentone({
  density = "light",
  pattern = "dots",
  className,
}: {
  density?: "light" | "medium" | "dark";
  pattern?: "dots" | "lines";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        pattern === "lines" ? "tone-lines" : `tone-dots-${density}`,
        className
      )}
    />
  );
}
