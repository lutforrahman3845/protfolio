import StackIcon, { type IconName } from "tech-stack-icons";
import { SectionHeading } from "@/components/ui/section-heading";

type StackItem = { name: string; slug: IconName };

const STACK: { category: string; items: StackItem[] }[] = [
  {
    category: "Frontend",
    items: [
      { name: "JavaScript", slug: "js" },
      { name: "TypeScript", slug: "typescript" },
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextjs" },
      { name: "Redux", slug: "redux" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
      { name: "GSAP", slug: "gsap" },
      { name: "Framer Motion", slug: "framer" },
      { name: "Sass", slug: "sass" },
      { name: "Bootstrap", slug: "bootstrap5" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", slug: "nodejs" },
      { name: "NestJS", slug: "nestjs" },
      { name: "Express.js", slug: "expressjs" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", slug: "mysql" },
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Prisma", slug: "prisma" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", slug: "git" },
      { name: "Docker", slug: "docker" },
      { name: "AWS", slug: "aws" },
    ],
  },
  {
    category: "AI Tools",
    items: [
      { name: "Claude", slug: "claude" },
      { name: "Antigravity", slug: "antigravity" },
      { name: "Cursor", slug: "cursor" },
      { name: "Gemini", slug: "gemini" },
      { name: "ChatGPT", slug: "openai" },
      { name: "GitHub Copilot", slug: "copilotgithub" },
    ],
  },
];

/* Full-color logo, in the variant drawn for light backgrounds — the only
   background this site has. */
function TechIcon({ slug, label }: { slug: IconName; label: string }) {
  return (
    <span
      className="inline-flex h-5 w-5 shrink-0 sm:h-7 sm:w-7"
      aria-hidden="true"
      title={label}
    >
      <StackIcon name={slug} variant="light" className="w-full h-full" />
    </span>
  );
}

export function StackSection() {
  return (
    <section id="stack" className="w-full py-10 px-5 sm:px-6 bg-foreground/5 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeading>My stack</SectionHeading>

        <div className="flex flex-col space-y-6">
          {STACK.map((group, i) => (
            <div
              key={i}
              className="grid grid-cols-1 gap-4 border-b border-foreground/10 pb-6 last:border-0 last:pb-0 md:grid-cols-[300px_1fr] md:gap-0"
            >
              <h3 className="text-2xl font-bold uppercase tracking-tighter text-foreground/80 sm:text-4xl">
                {group.category}
              </h3>

              {/* Phones: an even two-column grid. From sm up: wrapping chips. */}
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {group.items.map((item, j) => (
                  <div
                    key={j}
                    className="flex min-w-0 items-center gap-2 rounded-lg bg-background/90 px-3 py-2 transition-colors hover:bg-foreground/10 sm:gap-2.5 sm:px-4"
                  >
                    <TechIcon slug={item.slug} label={item.name} />
                    <span className="truncate text-sm font-medium text-foreground/80 sm:text-base">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
