import { Panel } from "@/components/manga/panel";
import { cn } from "@/lib/utils";

/* A panel with room inside: forms and contact details sit in these. */
export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <Panel shadow="lg" className={cn("p-6 sm:p-9", className)} {...props} />;
}
