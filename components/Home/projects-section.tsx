"use client";

import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { ProjectLinks } from "@/components/projects/project-links";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROJECTS, type Project } from "@/lib/projects";

const PEEK = 16;
const TAB_H = 44;
const TOP = (PROJECTS.length - 1) * PEEK + TAB_H;

function depthOf(index: number, active: number) {
  if (index === active) return 0;
  const behind = PROJECTS.map((_, i) => i).filter((i) => i !== active);
  return behind.indexOf(index) + 1;
}

function Sheet({
  project,
  number,
  depth,
  preload,
}: {
  project: Project;
  number: number;
  depth: number;
  preload: boolean;
}) {
  const front = depth === 0;

  return (
    <div
      id={front ? "project-sheet" : undefined}
      role={front ? "tabpanel" : undefined}
      aria-labelledby={front ? `project-tab-${project.slug}` : undefined}
      aria-hidden={!front}
      inert={!front}
      className="col-start-1 row-start-1 overflow-hidden rounded-xs rounded-tl-none border-3 border-foreground bg-(--plate) transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
      style={
        {
          "--plate": project.theme.tint,
          zIndex: PROJECTS.length - depth,
          transform: `translateY(${-depth * PEEK}px)`,
        } as React.CSSProperties
      }
    >
      <div
        className={`grid h-full transition-opacity duration-300 motion-reduce:transition-none md:min-h-120 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${
          front
            ? "opacity-100 delay-150 motion-safe:animate-[ink-wipe_500ms_cubic-bezier(.2,.7,.2,1)_150ms_both]"
            : "opacity-0"
        }`}
      >
        <div className="order-2 flex flex-col p-6 sm:p-9 md:order-0">
          <p aria-hidden="true" className="font-dela text-2xl leading-none text-foreground">
            第{number}話
          </p>
          <p className="mt-3 font-poppins text-sm text-foreground/75">
            {project.kind}, {project.year}
          </p>
          <h3
            className="mt-2 text-[clamp(3rem,7vw,5.75rem)] uppercase leading-[0.9] tracking-wide text-(--deep)"
            style={{ "--deep": project.theme.deep } as React.CSSProperties}
          >
            {project.name}
          </h3>
          <p className="mt-5 max-w-sm font-poppins text-base leading-relaxed text-foreground/75 md:mt-auto md:pt-8">
            {project.summary}
          </p>
          <div className="mt-4">
            <ProjectLinks project={project} />
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="group relative order-1 block aspect-4/3 md:order-0 md:aspect-auto"
        >
          <Image
            src={project.cover.image}
            alt=""
            fill
            preload={preload}
            sizes="(min-width: 1152px) 660px, (min-width: 768px) 58vw, 100vw"
            className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none sm:p-10"
          />
        </Link>
      </div>
    </div>
  );
}

/* Scroll-pinning only where the whole folder fits on screen. Keep this query
   in sync with the `[@media(...)]:` Tailwind classes on the section below. */
const PIN_QUERY = "(min-width: 768px) and (min-height: 680px)";

export function ProjectsSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = useRef<HTMLElement>(null);
  const pinned = useRef(false);
  const lenis = useLenis();

  // While pinned, the section is a tall scroll track and the folder sticks to
  // the viewport; scroll progress through the track picks the front project.
  useEffect(() => {
    const media = window.matchMedia(PIN_QUERY);
    let frame = 0;

    function update() {
      frame = 0;
      const el = track.current;
      if (!el || !pinned.current) return;
      const rect = el.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      if (range <= 0) return;
      const progress = Math.min(1, Math.max(0, -rect.top / range));
      setActive(Math.min(PROJECTS.length - 1, Math.floor(progress * PROJECTS.length)));
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function onMedia() {
      pinned.current = media.matches;
      update();
    }

    onMedia();
    media.addEventListener("change", onMedia);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function select(index: number) {
    const el = track.current;
    if (!pinned.current || !el) {
      setActive(index);
      return;
    }
    // Scroll to the middle of that project's slice of the track, so the tab
    // and the scroll position never disagree.
    const top = el.getBoundingClientRect().top + window.scrollY;
    const range = el.offsetHeight - window.innerHeight;
    const target = top + ((index + 0.5) / PROJECTS.length) * range;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (lenis) lenis.scrollTo(target, { immediate: reduce });
    else window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }

  function onKeyDown(event: React.KeyboardEvent, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: PROJECTS.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const next = (keys[event.key] + PROJECTS.length) % PROJECTS.length;
    select(next);
    tabs.current[next]?.focus();
  }

  return (
    <section
      ref={track}
      id="projects"
      className="w-full scroll-mt-6 px-5 py-14 sm:px-6 sm:py-20 [@media(min-width:768px)_and_(min-height:680px)]:h-[calc(100svh+var(--steps)*70svh)] [@media(min-width:768px)_and_(min-height:680px)]:py-0"
      style={{ "--steps": PROJECTS.length - 1 } as React.CSSProperties}
    >
      <div className="mx-auto max-w-6xl [@media(min-width:768px)_and_(min-height:680px)]:sticky [@media(min-width:768px)_and_(min-height:680px)]:top-0 [@media(min-width:768px)_and_(min-height:680px)]:flex [@media(min-width:768px)_and_(min-height:680px)]:h-svh [@media(min-width:768px)_and_(min-height:680px)]:flex-col [@media(min-width:768px)_and_(min-height:680px)]:justify-center [@media(min-width:768px)_and_(min-height:680px)]:pt-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-2 sm:mb-8">
          <SectionHeading kana="プロジェクト" className="mb-0 sm:mb-0">Selected work</SectionHeading>
          <Link
            href="/projects"
            className="pb-3 font-poppins text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            All projects
          </Link>
        </div>

        <div className="relative" style={{ paddingTop: TOP }}>
          <div className="grid">
            {PROJECTS.map((project, i) => (
              <Sheet
                key={project.slug}
                project={project}
                number={i + 1}
                depth={depthOf(i, active)}
                preload={i === 0}
              />
            ))}
          </div>

          {/* Folder tabs: after the sheets in the DOM so each tab covers its
              sheet's top border and the two read as one piece of paper. */}
          <div role="tablist" aria-label="Projects" className="absolute inset-x-0 top-0">
            {PROJECTS.map((project, i) => {
              const depth = depthOf(i, active);
              const selected = depth === 0;
              return (
                <button
                  key={project.slug}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  id={`project-tab-${project.slug}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="project-sheet"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`absolute flex cursor-pointer items-center rounded-t-xs border-3 border-b-0 border-foreground bg-(--plate) px-5 pt-1 font-bangers text-xl uppercase tracking-wide transition-[transform,color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none sm:px-6 sm:text-2xl ${
                    selected ? "text-(--deep)" : "text-foreground/60 hover:text-foreground"
                  }`}
                  style={
                    {
                      "--plate": project.theme.tint,
                      "--deep": project.theme.deep,
                      zIndex: PROJECTS.length - depth,
                      height: TAB_H + 3,
                      top: TOP - TAB_H,
                      left: `calc(${i} * (min(11rem, 40%) + 0.5rem))`,
                      width: "min(11rem, 40%)",
                      transform: `translateY(${-depth * PEEK}px)`,
                    } as React.CSSProperties
                  }
                >
                  {project.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
