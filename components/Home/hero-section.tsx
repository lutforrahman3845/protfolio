import Image from "next/image";
import { KatakanaTag } from "@/components/manga/katakana-tag";
import { Screentone } from "@/components/manga/screentone";
import { Sfx } from "@/components/manga/sfx";
import { SpeedLines } from "@/components/manga/speed-lines";
import { ButtonLink } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] w-full flex-col justify-center overflow-hidden px-5 py-10 sm:px-6 sm:py-12">
      {/* Splash-page backdrop: tone on the right, speed lines bursting out. */}
      <Screentone density="light" className="mask-[linear-gradient(to_left,black,transparent_75%)]" />
      <SpeedLines variant="radial" className="absolute inset-0 h-full w-full text-foreground/7" />
      <KatakanaTag className="absolute top-10 right-5 text-base sm:right-6">ポートフォリオ</KatakanaTag>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-start text-left">
        <div className="mb-8 flex items-center gap-4">
          <div className="relative -rotate-3 overflow-hidden rounded-xs border-2 border-foreground bg-surface shadow-ink-sm">
            <Screentone density="medium" />
            <Image
              src="/me.png"
              alt="Lutfor Rahman"
              width={48}
              height={48}
              className="relative size-12 object-cover"
            />
          </div>
          <p className="rounded-xs border-2 border-foreground bg-surface px-3 py-1.5 font-mono text-xs font-semibold tracking-tight text-foreground/75 sm:text-sm">
            Lutfor Rahman — Software Engineer
            <span
              className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.18em] bg-foreground/60"
              style={{ animation: "caret-blink 1.1s step-end infinite" }}
              aria-hidden="true"
            />
          </p>
        </div>

        <div className="relative">
          <Sfx className="absolute -top-10 -right-2 rotate-12 text-6xl sm:-top-14 sm:-right-20 sm:text-8xl">
            ドン!
          </Sfx>
          <h1 className="relative text-[clamp(2.75rem,8vw,7rem)] uppercase leading-[0.92] tracking-wide text-foreground">
            Your idea deserves
            <br />
            more than <span className="text-accent">just a website.</span>
          </h1>
        </div>

        <p className="mt-6 max-w-xl font-poppins text-base leading-relaxed text-foreground/70 sm:mt-8 sm:text-lg">
          I help founders and businesses go digital — understanding the idea,
          shaping it into a real product, and building the experience that brings
          in customers and revenue.
        </p>

        <div className="mt-8 flex w-full flex-col gap-4 sm:mt-10 sm:w-auto sm:flex-row sm:items-center sm:gap-6">
          <ButtonLink href="/contact" size="lg" className="w-full sm:w-auto">
            Let&apos;s work together
          </ButtonLink>

          <ButtonLink href="#projects" size="lg" variant="secondary" className="group w-full sm:w-auto">
            View my work
            <svg className="h-4 w-4 transition-transform motion-safe:group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </ButtonLink>
        </div>

        <div className="mt-12 w-full max-w-2xl font-mono text-[0.7rem] text-foreground/70 sm:mt-16 sm:text-[0.8rem]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t-2 border-foreground pt-4 sm:gap-x-5">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-live opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-live"></span>
              </span>
              available for work
            </span>
            <span className="text-foreground/30">·</span>
            <span>remote / worldwide</span>
            <span className="text-foreground/30">·</span>
            <span>full-stack · web apps</span>
          </div>
        </div>
      </div>
    </section>
  );
}
