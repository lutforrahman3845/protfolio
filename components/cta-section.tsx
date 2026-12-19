"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sfx } from "@/components/manga/sfx";
import { SpeedLines } from "@/components/manga/speed-lines";

export function CtaSection() {
  const pathname = usePathname();

  if (pathname === "/contact") return null;

  return (
    <section className="relative w-full overflow-hidden px-5 py-10 sm:px-6 sm:py-14">
      <SpeedLines variant="radial" className="absolute inset-0 h-full w-full text-foreground/8" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="font-poppins text-sm font-medium text-foreground/70 sm:text-base">
          Have a project in mind?
        </p>

        <Link
          href="/contact"
          className="group relative mt-5 inline-block rounded-xs focus-visible:outline-3 focus-visible:outline-offset-8 focus-visible:outline-accent sm:mt-7"
        >
          <Sfx className="absolute -top-6 -right-6 rotate-12 text-4xl sm:-top-8 sm:-right-12 sm:text-6xl">
            BAM!
          </Sfx>
          <h2 className="ink-outline uppercase leading-[0.85] tracking-wide text-[clamp(3rem,16vw,12rem)] text-background transition-colors group-hover:text-accent">
            Let&apos;s work
          </h2>
        </Link>
      </div>
    </section>
  );
}
