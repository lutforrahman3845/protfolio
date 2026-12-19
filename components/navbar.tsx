"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SpeedLines } from "@/components/manga/speed-lines";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";

const LINKS = [
  { href: "/projects", label: "Work", note: `${PROJECTS.length} case studies`, match: "/projects" },
  { href: "/#stack", label: "Stack", note: "Tools I build with", match: null },
  { href: "/contact", label: "Contact", note: "Say hello", match: "/contact" },
];

function isActive(pathname: string, match: string | null) {
  return match !== null && (pathname === match || pathname.startsWith(`${match}/`));
}

function Mark() {
  return (
    <Link
      href="/"
      className="group flex h-11 items-center gap-3 rounded-xs md:self-end focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* A hanko: the red name seal Japanese artists sign their pages with. */}
      <span
        aria-hidden="true"
        className="flex h-9 w-9 -rotate-6 items-center justify-center rounded-xs bg-accent font-dela text-sm leading-none text-white shadow-[inset_0_0_0_2px_var(--color-accent),inset_0_0_0_3px_white] transition-transform duration-200 motion-safe:group-hover:rotate-0"
      >
        LR
      </span>
      <span className="font-poppins text-sm font-semibold tracking-tight text-foreground">
        Lutfor Rahman
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b-3 border-foreground bg-background px-5 sm:px-6">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between">
          <Mark />

          <nav aria-label="Main" className="hidden self-end md:block">
            <ul className="-mr-5 flex items-end gap-1">
              {LINKS.map(({ href, label, match }) => {
                const active = isActive(pathname, match);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex h-11 items-center rounded-xs px-5 font-poppins text-sm transition-colors focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-accent ${
                        active
                          ? "font-bold text-accent"
                          : "font-medium text-foreground/70 hover:text-foreground"
                      }`}
                    >
                      {label}
                      {active && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 100 8"
                          preserveAspectRatio="none"
                          className="absolute bottom-1 left-4 h-2 w-[calc(100%-2rem)] text-accent"
                        >
                          <path
                            d="M2 5 C 25 1, 50 8, 98 3"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                          />
                        </svg>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="site-index"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="-mr-3 inline-flex h-11 w-11 items-center justify-center rounded-xs transition-colors hover:bg-foreground hover:text-background focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>


      <div
        id="site-index"
        hidden={!open}
        data-lenis-prevent
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-background px-5  sm:px-6 md:hidden"
      >
        <SpeedLines variant="horizontal" className="absolute inset-0 h-full w-full text-foreground/6" />
        <nav aria-label="Index" className="relative motion-safe:animate-[index-in_220ms_ease-out]">
          <p className="font-poppins text-sm text-foreground/60">Contents</p>
          <ul className="mt-4 border-t-2 border-foreground">
            {[{ href: "/", label: "Home", note: "Start here", match: "/" }, ...LINKS].map(
              ({ href, label, note, match }) => {
                const active = match === "/" ? pathname === "/" : isActive(pathname, match);
                return (
                  <li key={href} className="border-b-2 border-foreground">
                    <Link
                      href={href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline gap-3 py-4 focus-visible:outline-3 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                    >
                      <span
                        className={`font-dela text-3xl uppercase leading-none ${
                          active ? "text-accent" : ""
                        }`}
                      >
                        {label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="mb-1.5 flex-1 border-b-2 border-dotted border-foreground/40"
                      />
                      <span className="font-poppins text-sm text-foreground/60">{note}</span>
                    </Link>
                  </li>
                );
              },
            )}
          </ul>

          <div className="mt-10 space-y-2 font-poppins text-sm">
            <a
              href={`mailto:${SITE.email}`}
              className="block break-all text-foreground underline decoration-foreground/30 underline-offset-4"
            >
              {SITE.email}
            </a>
            <p className="flex items-center gap-2 text-foreground/60">
              <span className="h-1.5 w-1.5 rounded-full bg-live" aria-hidden="true" />
              Available for freelance and full-time work
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
