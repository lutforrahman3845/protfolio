import { SOCIALS } from "@/components/social-links";
import { SITE } from "@/lib/site";

/* The thin bar at the bottom of every page: copyright and email on the left,
   social icons on the right. */
export function SiteFooter() {
  return (
    <footer className="w-full bg-background px-5 py-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 font-poppins text-sm text-foreground">
        <div className="flex min-w-0 items-center gap-x-5">
          <span className="shrink-0">&copy;{new Date().getFullYear()}</span>
          <a
            href={`mailto:${SITE.email}`}
            className="truncate transition-colors hover:text-accent focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {/* The address is long; phones get a short label instead. */}
            <span className="sm:hidden">Email me</span>
            <span className="hidden sm:inline">{SITE.email}</span>
          </a>
        </div>

        <ul aria-label="Find me" className="flex items-center gap-1">
          {SOCIALS.map(({ name, href, Icon }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} (opens in a new tab)`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-foreground hover:text-background focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
