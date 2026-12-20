import { Panel } from "@/components/manga/panel";
import { SectionHeading } from "@/components/ui/section-heading";

/* Work history at each company. */
const COMPANY = {
  name: "Appifydevs",
  href: "https://appifydevs.com/",
  period: "March 2025 – Present",
};

const POINTS = [
  <>
    Joined as a frontend developer and have led frontend development since
    October 2025.
  </>,
  <>
    Talk with clients regularly, and work closely with UI/UX designers,
    backend engineers and SQA.
  </>,
  <>
    Shipped 15+ products across SaaS, CRM and publishing, including{" "}
    <strong>Kraftize</strong>, a hotel and office cleaning management system;{" "}
    <strong>IJRP</strong>, an international journal publication platform; and
    a tax document management system for a German client, with PDF and CSV
    exports that connect to <strong>Lexware</strong> and{" "}
    <strong>DATEV</strong>.
  </>,
  <>
    Working on the backend as well since June 2026. Talking with clients
    taught me system design: understanding the business problem and building
    a product that connects with its customers.
  </>,
  <>Use today&apos;s top AI models to ship work faster.</>,
];

export function ExperienceSection() {
  return (
    <section id="experience" className="w-full px-5 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kana="キャリア">
          Experience
        </SectionHeading>

        <Panel shadow="lg" className="p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-2xl uppercase sm:text-3xl">
              <a
                href={COMPANY.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-3 underline-offset-4 hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {COMPANY.name}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </h3>
            <p className="font-poppins text-sm font-semibold uppercase tracking-wider text-foreground/70">
              {COMPANY.period}
            </p>
          </div>

          <ul className="mt-4 list-disc space-y-1 border-t-2 border-foreground pt-4 pl-5 font-poppins text-sm leading-relaxed text-foreground marker:text-foreground/50 sm:text-base">
            {POINTS.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </Panel>
      </div>
    </section>
  );
}
