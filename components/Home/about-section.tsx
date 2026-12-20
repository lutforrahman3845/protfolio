import Image from "next/image";
import { Panel } from "@/components/manga/panel";
import { Screentone } from "@/components/manga/screentone";
import { SectionHeading } from "@/components/ui/section-heading";

/* An anime character sheet: who I am, at a glance. */
const STATS = [
  { term: "Class", value: "Full-stack software engineer" },
  { term: "Base", value: "Dhaka, Bangladesh · remote worldwide" },
  { term: "Likes", value: "Anime · Video games" },
  { term: "Quest", value: "Taking on challenges with myself — always beat my last level" },
  { term: "Skill", value: "Connecting founders' ideas to customers and revenue" },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full px-5 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kana="プロフィール">About me</SectionHeading>

        <Panel shadow="lg" className="p-6 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-8">
            <div className="relative aspect-square w-32 -rotate-2 overflow-hidden rounded-xs border-3 border-foreground bg-surface shadow-ink-sm sm:w-36">
              <Screentone density="medium" />
              <Image
                src="/me.png"
                alt="Lutfor Rahman"
                fill
                sizes="144px"
                className="relative object-cover"
              />
            </div>

            <div className="min-w-0">
              <h3 className="text-2xl uppercase sm:text-3xl">Lutfor Rahman</h3>
              <dl className="mt-4 border-t-2 border-foreground font-poppins text-sm sm:text-base">
                {STATS.map(({ term, value }) => (
                  <div
                    key={term}
                    className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 border-b border-foreground/20 py-2.5"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/60 sm:text-sm">
                      {term}
                    </dt>
                    <dd className="text-foreground">{value}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3 py-2.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-foreground/60 sm:text-sm">
                    Status
                  </dt>
                  <dd className="flex items-center gap-2 font-semibold text-foreground">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-live" aria-hidden="true" />
                    Open to freelance &amp; full-time work
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <p className="mt-8 font-poppins text-base leading-relaxed text-foreground sm:text-lg">
            A founder&apos;s idea isn&apos;t just a product — it represents
            them and their business. My job is to help it reach the right
            customers and turn into <span className="font-semibold text-accent">revenue</span>.
          </p>
        </Panel>
      </div>
    </section>
  );
}
