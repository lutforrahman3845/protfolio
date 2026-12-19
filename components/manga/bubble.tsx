import { cn } from "@/lib/utils";

const TAILS = {
  left: "bubble-tail-left",
  bottom: "bubble-tail-bottom",
  top: "bubble-tail-top",
} as const;

/* A speech bubble: white, ink-bordered, with a tail. */
export function Bubble({
  tail = "left",
  className,
  ...props
}: React.ComponentProps<"div"> & { tail?: keyof typeof TAILS }) {
  return (
    <div
      className={cn(
        "bubble relative rounded-[1.25rem] border-2 border-foreground bg-input px-4 py-2.5",
        TAILS[tail],
        className
      )}
      {...props}
    />
  );
}
