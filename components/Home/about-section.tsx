import { Panel } from "@/components/manga/panel";
import { SOCIALS } from "@/components/social-links";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="w-full px-5 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading kana="プロフィール">About me</SectionHeading>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <Panel shadow="lg" className="p-6 sm:p-9">
            <div className="space-y-5 font-poppins text-base leading-relaxed text-foreground/80 sm:text-lg">
              <p>
                I&apos;m Lutfor Rahman, a full-stack software engineer based in
                Dhaka, Bangladesh, working remotely with clients worldwide.
              </p>
              <p>
                I build web apps end to end with Next.js, React and Node.js —
                from shaping the idea and designing the interface to the API and
                the database behind it.
              </p>
              <p className="font-semibold text-foreground">
                Open to freelance projects and full-time roles.
              </p>
            </div>
          </Panel>

          <div>
            <h3 className="text-xl uppercase sm:text-2xl">Find me</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SOCIALS.map(({ name, handle, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-xs border-2 border-foreground bg-input px-4 py-3 shadow-ink-sm transition-transform motion-safe:hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="min-w-0">
                      <span className="block font-poppins text-sm font-semibold">{name}</span>
                      <span className="block truncate font-poppins text-sm text-foreground/70">{handle}</span>
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
