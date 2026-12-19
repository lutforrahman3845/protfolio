# Manga Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the whole portfolio as a black-and-white manga page, per `docs/superpowers/specs/2026-12-19-manga-redesign-design.md`.

**Architecture:** New design tokens and texture classes in `app/globals.css`, two new fonts in `app/layout.tsx`, and six small presentational components in `components/manga/`. Existing `Button`, `SectionHeading` and `Card` are restyled in place; every page then swaps its classes to use them. No behaviour, content or data changes.

**Tech Stack:** Next.js 16.2 (App Router), React 19, Tailwind CSS v4 (`@theme inline`, CSS-first), `next/font/google`, Lenis.

## Global Constraints

- Paper `#F5F1E8`, ink `#111111`, accent red `#E5243B`, surface `#FBF8F1`, input `#FFFFFF`.
- Red text allowed on paper at any size; on project plates only at 24px+ or decorative.
- Primary button: red fill, white text. Secondary: white fill, ink text.
- Bangers never below 20px (`text-xl`). Body copy, forms, buttons and nav links stay Poppins.
- Borders: 3px ink on panels, 2px on small elements. Radius `rounded-xs` (2px). Hard shadows `4px 4px 0` / `6px 6px 0` ink.
- Tilt at most 1deg, md+ only. All movement off under `prefers-reduced-motion: reduce`.
- Focus ring: 3px solid accent, 2px offset.
- `Sfx`, `KatakanaTag`, `SpeedLines`, `Screentone` are always `aria-hidden`.
- No content, route, metadata, JSON-LD, form-action, pinned-scroll, Lenis or cover-image changes. No new runtime JS, no new image files.
- Per `AGENTS.md`: check `node_modules/next/dist/docs/` before using a Next API not already used in this repo.

**Testing note:** the repo has no test runner and these changes are purely visual, so TDD does not apply. Each task is verified with `npx tsc --noEmit` and `npx eslint <files>`; Task 7 runs `npm run build` and reviews screenshots.

---

## File map

| File | Responsibility |
|---|---|
| `app/globals.css` | Tokens, heading base style, screentone / sfx / bubble / ink-wipe CSS |
| `app/layout.tsx` | Fonts (Bangers, Dela Gothic One, Poppins, JetBrains Mono) |
| `components/manga/panel.tsx` | `Panel`, `panelClasses` |
| `components/manga/screentone.tsx` | `Screentone` |
| `components/manga/speed-lines.tsx` | `SpeedLines` |
| `components/manga/sfx.tsx` | `Sfx` |
| `components/manga/katakana-tag.tsx` | `KatakanaTag` |
| `components/manga/bubble.tsx` | `Bubble` |
| `components/ui/button.tsx` | Manga button + `variant` |
| `components/ui/section-heading.tsx` | Caption-box heading + `kana` |
| `components/ui/card.tsx` | Thin wrapper over `Panel` |
| `components/navbar.tsx`, `components/cta-section.tsx` | Task 2 |
| `components/Home/hero-section.tsx` | Task 3 |
| `components/Home/projects-section.tsx`, `components/Home/stack-section.tsx`, `components/projects/project-links.tsx` | Task 4 |
| `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`, `components/projects/plate.tsx` | Task 5 |
| `app/contact/page.tsx`, `components/contact/contact-form.tsx` | Task 6 |

---

### Task 1: Design system foundation

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `components/manga/panel.tsx`, `screentone.tsx`, `speed-lines.tsx`, `sfx.tsx`, `katakana-tag.tsx`, `bubble.tsx`
- Modify: `components/ui/button.tsx`, `components/ui/section-heading.tsx`, `components/ui/card.tsx`
- Modify (mechanical focus-ring swap): every `.tsx` under `app/` and `components/`

**Interfaces:**
- Produces:
  - Tailwind utilities: `bg-accent`, `text-accent`, `outline-accent`, `decoration-accent`, `font-bangers`, `font-dela`, `shadow-ink-sm`, `shadow-ink-lg`
  - CSS classes: `.tone-dots-light`, `.tone-dots-medium`, `.tone-dots-dark`, `.tone-lines`, `.sfx`, `.ink-outline`, `.bubble`, `.bubble-tail-left`, `.bubble-tail-bottom`; keyframes `ink-wipe`
  - `panelClasses(opts?: { shadow?: "none" | "sm" | "lg"; tilt?: -1 | 0 | 1; className?: string }): string`
  - `Panel(props: React.ComponentProps<"div"> & { shadow?: "none" | "sm" | "lg"; tilt?: -1 | 0 | 1 })`
  - `Screentone({ density?: "light" | "medium" | "dark"; pattern?: "dots" | "lines"; className?: string })`
  - `SpeedLines({ variant?: "radial" | "horizontal"; className?: string })`
  - `Sfx({ children: string; className?: string })`
  - `KatakanaTag({ children: string; className?: string })`
  - `Bubble(props: React.ComponentProps<"div"> & { tail?: "left" | "bottom" })`
  - `buttonClasses(size?: "md" | "lg", className?: string, variant?: "primary" | "secondary"): string`; `Button` / `ButtonLink` accept `variant`
  - `SectionHeading({ children, kana?: string, className? })`

- [ ] **Step 1: Replace `app/globals.css`**

```css
@import "tailwindcss";

/* Design tokens. Manga page: ink on paper with one spot colour. Greys come
   from screentone textures (below), not flat fills; text greys are
   `foreground` at an opacity. */
:root {
  --background: #F5F1E8;
  --foreground: #111111;
  --surface: #FBF8F1;
  --input: #FFFFFF;
  --accent: #E5243B;
  --success: #047857;
  --danger: #B91C1C;
  --live: #10B981;
  --scrollbar: #111111;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-input: var(--input);
  --color-accent: var(--accent);
  --color-success: var(--success);
  --color-danger: var(--danger);
  --color-live: var(--live);
  --font-bangers: var(--font-bangers);
  --font-dela: var(--font-dela);
  --font-poppins: var(--font-poppins);
  --font-mono: var(--font-mono);
  --shadow-ink-sm: 4px 4px 0 var(--foreground);
  --shadow-ink-lg: 6px 6px 0 var(--foreground);
}

/* Keep anchored sections clear of the sticky header. */
html {
  scroll-padding-top: 5rem;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-poppins), sans-serif;
}

/* Headings are lettered in Bangers unless they opt into Poppins. Bangers has
   one weight: never fake-bold it. */
@layer base {
  h1,
  h2,
  h3 {
    font-family: var(--font-bangers), Impact, sans-serif;
    font-weight: 400;
    font-synthesis: none;
    letter-spacing: 0.02em;
  }

  :focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 2px;
  }
}

/* Screentone: the dot and line sheets manga artists shade with. */
.tone-dots-light {
  background-image: radial-gradient(color-mix(in srgb, var(--foreground) 18%, transparent) 1px, transparent 1.5px);
  background-size: 8px 8px;
}
.tone-dots-medium {
  background-image: radial-gradient(color-mix(in srgb, var(--foreground) 32%, transparent) 1.2px, transparent 1.7px);
  background-size: 6px 6px;
}
.tone-dots-dark {
  background-image: radial-gradient(color-mix(in srgb, var(--foreground) 55%, transparent) 1.4px, transparent 1.9px);
  background-size: 5px 5px;
}
.tone-lines {
  background-image: repeating-linear-gradient(
    -45deg,
    color-mix(in srgb, var(--foreground) 16%, transparent) 0 1px,
    transparent 1px 7px
  );
}

/* Sound-effect lettering: red fill, ink outline drawn behind the fill. */
.sfx {
  color: var(--accent);
  -webkit-text-stroke: 0.08em var(--foreground);
  paint-order: stroke fill;
}

/* Outline lettering: paper fill, ink outline and a hard ink drop. */
.ink-outline {
  -webkit-text-stroke: 3px var(--foreground);
  paint-order: stroke fill;
  text-shadow: 6px 6px 0 var(--foreground);
}

/* Speech bubble tail: an ink triangle with a white one inside it that
   covers the bubble's border where they meet. */
.bubble::before,
.bubble::after {
  content: "";
  position: absolute;
  width: 0;
  height: 0;
  border-style: solid;
}
.bubble-tail-left::before {
  left: -14px;
  top: 50%;
  translate: 0 -50%;
  border-width: 8px 12px 8px 0;
  border-color: transparent var(--foreground) transparent transparent;
}
.bubble-tail-left::after {
  left: -10px;
  top: 50%;
  translate: 0 -50%;
  border-width: 6px 10px 6px 0;
  border-color: transparent var(--input) transparent transparent;
}
.bubble-tail-bottom::before {
  bottom: -14px;
  left: 1.5rem;
  border-width: 12px 8px 0 8px;
  border-color: var(--foreground) transparent transparent transparent;
}
.bubble-tail-bottom::after {
  bottom: -10px;
  left: calc(1.5rem + 2px);
  border-width: 10px 6px 0 6px;
  border-color: var(--input) transparent transparent transparent;
}

/* A page turning in: content revealed left to right. */
@keyframes ink-wipe {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}

/* The phone index settling into place when it opens */
@keyframes index-in {
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* Blinking caret for the mono status line */
@keyframes caret-blink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .animate-ping,
  [style*="caret-blink"] {
    animation: none !important;
  }
}

.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
  height: 4px;
  background-color: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: var(--scrollbar);
  border-radius: 2px;
}
```

Note: `.bg-grid` is removed; Task 3 removes its only use (hero).

- [ ] **Step 2: Swap fonts in `app/layout.tsx`**

Replace the font import and the Fraunces block:

```tsx
import { Bangers, Dela_Gothic_One, Poppins, JetBrains_Mono } from "next/font/google";

const bangers = Bangers({
  variable: "--font-bangers",
  weight: "400",
  subsets: ["latin"],
});

// Katakana accents only: decorative, so never preloaded.
const dela = Dela_Gothic_One({
  variable: "--font-dela",
  weight: "400",
  subsets: ["latin"],
  preload: false,
  display: "swap",
});
```

Keep the `poppins` and `jetbrainsMono` blocks. Change the `<html>` and `<body>` class names:

```tsx
    <html lang="en" className={`${bangers.variable} ${dela.variable} ${poppins.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-poppins custom-scrollbar">
```

Also change `themeColor: "#EEEDE8"` to `themeColor: "#F5F1E8"` in `viewport`.

- [ ] **Step 3: Create `components/manga/panel.tsx`**

```tsx
import { cn } from "@/lib/utils";

const SHADOWS = {
  none: "",
  sm: "shadow-ink-sm",
  lg: "shadow-ink-lg",
} as const;

// Tilt is a md+ flourish and never runs for reduced-motion visitors.
const TILTS = {
  "-1": "motion-safe:md:-rotate-1",
  "0": "",
  "1": "motion-safe:md:rotate-1",
} as const;

type Shadow = keyof typeof SHADOWS;
type Tilt = -1 | 0 | 1;

/* A manga panel: thick ink border, hard corners, an off-register ink shadow. */
export function panelClasses({
  shadow = "sm",
  tilt = 0,
  className,
}: { shadow?: Shadow; tilt?: Tilt; className?: string } = {}) {
  return cn(
    "relative rounded-xs border-3 border-foreground bg-surface",
    SHADOWS[shadow],
    TILTS[String(tilt) as keyof typeof TILTS],
    className
  );
}

export function Panel({
  shadow,
  tilt,
  className,
  ...props
}: React.ComponentProps<"div"> & { shadow?: Shadow; tilt?: Tilt }) {
  return <div className={panelClasses({ shadow, tilt, className })} {...props} />;
}
```

- [ ] **Step 4: Create `components/manga/screentone.tsx`**

```tsx
import { cn } from "@/lib/utils";

/* A screentone sheet laid over its parent (which must be positioned). */
export function Screentone({
  density = "light",
  pattern = "dots",
  className,
}: {
  density?: "light" | "medium" | "dark";
  pattern?: "dots" | "lines";
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        pattern === "lines" ? "tone-lines" : `tone-dots-${density}`,
        className
      )}
    />
  );
}
```

- [ ] **Step 5: Create `components/manga/speed-lines.tsx`**

```tsx
import { cn } from "@/lib/utils";

const r = (n: number) => Math.round(n * 100) / 100;

// Deterministic so server and client render identical markup.
const RADIAL = Array.from({ length: 56 }, (_, i) => {
  const a = (i / 56) * Math.PI * 2;
  const inner = 30 + ((i * 13) % 9) * 3;
  const half = 0.004 + ((i * 11) % 7) * 0.0025;
  const p = (rad: number, ang: number) => `${r(rad * Math.cos(ang))},${r(rad * Math.sin(ang))}`;
  return `${p(inner, a)} ${p(160, a - half)} ${p(160, a + half)}`;
});

const HORIZONTAL = Array.from({ length: 28 }, (_, i) => ({
  y: (i * 37) % 100,
  x: (i * 29) % 45,
  w: 25 + ((i * 17) % 50),
  h: r(0.25 + ((i * 7) % 4) * 0.2),
}));

/* Manga speed lines. Colour comes from `text-*` on className. */
export function SpeedLines({
  variant = "radial",
  className,
}: {
  variant?: "radial" | "horizontal";
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
      viewBox={variant === "radial" ? "-100 -100 200 200" : "0 0 100 100"}
      className={cn("pointer-events-none", className)}
      fill="currentColor"
    >
      {variant === "radial"
        ? RADIAL.map((points) => <polygon key={points} points={points} />)
        : HORIZONTAL.map((l, i) => <rect key={i} x={l.x} y={l.y} width={l.w} height={l.h} />)}
    </svg>
  );
}
```

- [ ] **Step 6: Create `components/manga/sfx.tsx`**

```tsx
import { cn } from "@/lib/utils";

const JAPANESE = /[\u3040-\u30ff\u4e00-\u9faf]/;

/* Sound-effect lettering (ドン!, BAM!). Decoration only: hidden from
   assistive tech. Size and rotation come from className. */
export function Sfx({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "sfx pointer-events-none inline-block select-none leading-none",
        JAPANESE.test(children) ? "font-dela" : "font-bangers",
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 7: Create `components/manga/katakana-tag.tsx`**

```tsx
import { cn } from "@/lib/utils";

/* Vertical katakana in the margin, like manga side text. md+ only. */
export function KatakanaTag({ children, className }: { children: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "hidden select-none font-dela text-sm leading-none tracking-[0.3em] text-foreground/70 [writing-mode:vertical-rl] md:block",
        className
      )}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 8: Create `components/manga/bubble.tsx`**

```tsx
import { cn } from "@/lib/utils";

const TAILS = {
  left: "bubble-tail-left",
  bottom: "bubble-tail-bottom",
} as const;

/* A speech bubble: white, ink-bordered, with a tail. */
export function Bubble({
  tail = "left",
  className,
  ...props
}: React.ComponentProps<"div"> & { tail?: keyof typeof TAILS }) {
  return (
    <div
      className={cn(
        "bubble relative rounded-[1.25rem] border-2 border-foreground bg-input px-4 py-2.5",
        TAILS[tail],
        className
      )}
      {...props}
    />
  );
}
```

- [ ] **Step 9: Replace `components/ui/button.tsx`**

```tsx
import Link from "next/link";
import { cn } from "@/lib/utils";

/* The manga button: ink border, hard ink shadow, pressed into its shadow when
   clicked. Primary is the red spot colour, secondary is white. */
const SIZES = {
  md: "px-7 py-3.5 text-sm font-semibold",
  lg: "px-7 py-3.5 text-base font-semibold",
} as const;

const VARIANTS = {
  primary: "bg-accent text-white",
  secondary: "bg-input text-foreground",
} as const;

type Size = keyof typeof SIZES;
type Variant = keyof typeof VARIANTS;

export function buttonClasses(size: Size = "md", className?: string, variant: Variant = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2.5 rounded-xs border-2 border-foreground font-poppins shadow-ink-sm transition-[translate,box-shadow] duration-100 motion-safe:hover:-translate-x-px motion-safe:hover:-translate-y-px motion-safe:active:translate-x-1 motion-safe:active:translate-y-1 active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 disabled:active:translate-x-0 disabled:active:translate-y-0",
    SIZES[size],
    VARIANTS[variant],
    className
  );
}

export function Button({
  size,
  variant,
  className,
  ...props
}: React.ComponentProps<"button"> & { size?: Size; variant?: Variant }) {
  return <button className={buttonClasses(size, className, variant)} {...props} />;
}

export function ButtonLink({
  size,
  variant,
  className,
  ...props
}: React.ComponentProps<typeof Link> & { size?: Size; variant?: Variant }) {
  return <Link className={buttonClasses(size, className, variant)} {...props} />;
}
```

- [ ] **Step 10: Replace `components/ui/section-heading.tsx`**

```tsx
import { cn } from "@/lib/utils";

/* A manga caption box that opens every home-page section, with an optional
   katakana gloss beside it (decorative). */
export function SectionHeading({
  children,
  kana,
  className,
}: {
  children: React.ReactNode;
  kana?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 flex items-center gap-4 sm:mb-16", className)}>
      <h2 className="inline-block -rotate-1 bg-foreground px-4 pt-2 pb-1 text-2xl uppercase tracking-wide text-background sm:text-3xl">
        {children}
      </h2>
      {kana && (
        <span aria-hidden="true" className="font-dela text-sm tracking-[0.3em] text-foreground/60">
          {kana}
        </span>
      )}
    </div>
  );
}
```

- [ ] **Step 11: Replace `components/ui/card.tsx`**

```tsx
import { Panel } from "@/components/manga/panel";
import { cn } from "@/lib/utils";

/* A panel with room inside: forms and contact details sit in these. */
export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <Panel shadow="lg" className={cn("p-6 sm:p-9", className)} {...props} />;
}
```

- [ ] **Step 12: Swap every focus ring to the red one**

Run (PowerShell, repo root):

```powershell
Get-ChildItem app, components -Recurse -Include *.tsx | ForEach-Object {
  $t = Get-Content $_.FullName -Raw
  $n = $t -replace 'focus-visible:outline-foreground(/\d+)?', 'focus-visible:outline-accent' -replace 'focus-visible:outline-2\b', 'focus-visible:outline-3'
  if ($n -ne $t) { Set-Content $_.FullName $n -NoNewline -Encoding utf8; $_.FullName }
}
```

Expected: a list of changed files (navbar, hero, projects-section, project-links, contact page, projects pages, cta-section). Then confirm none are left:

Run: `git grep -n "outline-foreground" -- app components`
Expected: no output.

- [ ] **Step 13: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint app components }`
Expected: no output.

Run: `git grep -n "font-fraunces\|bg-grid" -- app components`
Expected: only `components/Home/hero-section.tsx` (`bg-grid`, fixed in Task 3).

- [ ] **Step 14: Commit**

```powershell
git add app/globals.css app/layout.tsx components
git commit -m "Add manga design system: tokens, fonts and panel components"
```

---

### Task 2: Navbar and footer CTA

**Files:**
- Modify: `components/navbar.tsx`
- Modify: `components/cta-section.tsx`

**Interfaces:**
- Consumes: `SpeedLines`, `Sfx`, `.ink-outline`, `font-bangers`, `text-accent`

- [ ] **Step 1: Navbar header bar and mark**

In `components/navbar.tsx` add the import:

```tsx
import { SpeedLines } from "@/components/manga/speed-lines";
```

Replace `Mark`'s inner `<span>`:

```tsx
      <span className="flex h-9 w-9 items-center justify-center rounded-xs bg-foreground pt-1 font-bangers text-2xl leading-none text-background">
        LR
      </span>
```

Replace the header class:

```tsx
      <header className="sticky top-0 z-50 w-full border-b-3 border-foreground bg-background px-5 sm:px-6">
```

- [ ] **Step 2: Desktop links with a brush underline**

Replace the desktop `<Link …>{label}</Link>` with:

```tsx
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
                          className="absolute inset-x-4 bottom-1 h-2 text-accent"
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
```

Change the menu toggle's `rounded-lg` to `rounded-xs`.

- [ ] **Step 3: Mobile menu as a speed-lined panel**

Replace the `#site-index` div's class and add speed lines as its first child; make the nav `relative`:

```tsx
      <div
        id="site-index"
        hidden={!open}
        data-lenis-prevent
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-background px-5  sm:px-6 md:hidden"
      >
        <SpeedLines variant="horizontal" className="absolute inset-0 h-full w-full text-foreground/[0.06]" />
        <nav aria-label="Index" className="relative motion-safe:animate-[index-in_220ms_ease-out]">
```

In the list, replace `border-t border-foreground/10` on the `<ul>` with `border-t-2 border-foreground`, and `border-b border-foreground/10` on each `<li>` with `border-b-2 border-foreground`. Replace the label span:

```tsx
                      <span
                        className={`font-bangers text-5xl uppercase leading-none tracking-wide ${
                          active ? "text-accent" : ""
                        }`}
                      >
                        {label}
                      </span>
```

and the dotted leader's `border-foreground/25` with `border-foreground/40`.

- [ ] **Step 4: Replace `components/cta-section.tsx`**

```tsx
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
      <SpeedLines variant="radial" className="absolute inset-0 h-full w-full text-foreground/[0.08]" />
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
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint components/navbar.tsx components/cta-section.tsx }`
Expected: no output.

- [ ] **Step 6: Commit**

```powershell
git add components/navbar.tsx components/cta-section.tsx
git commit -m "Restyle navbar and footer CTA as manga panels"
```

---

### Task 3: Hero splash page

**Files:**
- Modify: `components/Home/hero-section.tsx` (full replacement)

**Interfaces:**
- Consumes: `Screentone`, `SpeedLines`, `Sfx`, `KatakanaTag`, `ButtonLink` with `variant`

- [ ] **Step 1: Replace `components/Home/hero-section.tsx`**

```tsx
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
      <Screentone density="light" className="[mask-image:linear-gradient(to_left,black,transparent_75%)]" />
      <SpeedLines variant="radial" className="absolute inset-0 h-full w-full text-foreground/[0.07]" />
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
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint components/Home/hero-section.tsx }`
Expected: no output.
Run: `git grep -n "bg-grid" -- app components`
Expected: no output.

- [ ] **Step 3: Commit**

```powershell
git add components/Home/hero-section.tsx
git commit -m "Turn the hero into a manga splash page"
```

---

### Task 4: Selected work and Stack

**Files:**
- Modify: `components/Home/projects-section.tsx`
- Modify: `components/Home/stack-section.tsx`
- Modify: `components/projects/project-links.tsx`

**Interfaces:**
- Consumes: `SectionHeading` `kana`, `Screentone`, `shadow-ink-sm`, keyframes `ink-wipe`
- Behaviour in `projects-section.tsx` (pinning, `select`, keyboard, Lenis) must not change.

- [ ] **Step 1: Sheet number, borders and ink-wipe in `projects-section.tsx`**

Add a `number` prop to `Sheet`:

```tsx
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
```

Replace the sheet's outer class string:

```tsx
      className="col-start-1 row-start-1 overflow-hidden rounded-xs rounded-tl-none border-3 border-foreground bg-(--plate) transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none"
```

Replace the inner grid's class expression:

```tsx
        className={`grid h-full transition-opacity duration-300 motion-reduce:transition-none md:min-h-120 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] ${
          front
            ? "opacity-100 delay-150 motion-safe:animate-[ink-wipe_500ms_cubic-bezier(.2,.7,.2,1)_150ms_both]"
            : "opacity-0"
        }`}
```

Replace the kind line and the `<h3>`:

```tsx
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
```

Pass the number where sheets render:

```tsx
              <Sheet
                key={project.slug}
                project={project}
                number={i + 1}
                depth={depthOf(i, active)}
                preload={i === 0}
              />
```

- [ ] **Step 2: Heading and tabs in `projects-section.tsx`**

```tsx
          <SectionHeading kana="プロジェクト" className="mb-0 sm:mb-0">Selected work</SectionHeading>
```

In the tab button, replace the class string's start up to `focus-visible`:

```tsx
                  className={`absolute flex cursor-pointer items-center rounded-t-xs border-3 border-b-0 border-foreground bg-(--plate) px-5 pt-1 font-bangers text-xl uppercase tracking-wide transition-[transform,color] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none sm:px-6 sm:text-2xl ${
                    selected ? "text-(--deep)" : "text-foreground/60 hover:text-foreground"
                  }`}
```

and the tab height (3px border now has to cover the sheet's 3px top border):

```tsx
                      height: TAB_H + 3,
```

- [ ] **Step 3: Project links underline in red**

In `components/projects/project-links.tsx` replace `linkClasses`:

```tsx
const linkClasses =
  "font-poppins text-sm font-semibold underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:decoration-foreground focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-base";
```

- [ ] **Step 4: Stack section**

In `components/Home/stack-section.tsx` add:

```tsx
import { Screentone } from "@/components/manga/screentone";
```

Replace the `return (...)` of `StackSection`:

```tsx
  return (
    <section id="stack" className="relative w-full overflow-hidden border-y-3 border-foreground bg-surface px-5 py-12 sm:px-6 sm:py-16">
      <Screentone density="light" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading kana="スタック">My stack</SectionHeading>

        <div className="flex flex-col space-y-6">
          {STACK.map((group, i) => (
            <div
              key={i}
              className="grid grid-cols-1 gap-4 border-b-3 border-foreground pb-6 last:border-0 last:pb-0 md:grid-cols-[300px_1fr] md:gap-0"
            >
              <h3 className="text-2xl uppercase tracking-wide text-foreground sm:text-4xl">
                {group.category}
              </h3>

              {/* Phones: an even two-column grid. From sm up: wrapping chips. */}
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                {group.items.map((item, j) => (
                  <div
                    key={j}
                    className="flex min-w-0 items-center gap-2 rounded-xs border-2 border-foreground bg-input px-3 py-2 shadow-ink-sm transition-transform motion-safe:hover:-translate-y-0.5 sm:gap-2.5 sm:px-4"
                  >
                    <TechIcon slug={item.slug} label={item.name} />
                    <span className="truncate text-sm font-medium text-foreground sm:text-base">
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
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint components/Home components/projects/project-links.tsx }`
Expected: no output.

- [ ] **Step 6: Commit**

```powershell
git add components/Home/projects-section.tsx components/Home/stack-section.tsx components/projects/project-links.tsx
git commit -m "Restyle Selected work and Stack as manga pages"
```

---

### Task 5: Projects list and case study

**Files:**
- Modify: `app/projects/page.tsx`
- Modify: `app/projects/[slug]/page.tsx`
- Modify: `components/projects/plate.tsx`

**Interfaces:**
- Consumes: `panelClasses`, `shadow-ink-lg`, `decoration-accent`

- [ ] **Step 1: Plate border**

In `components/projects/plate.tsx` replace the wrapper class:

```tsx
      className={cn("relative overflow-hidden rounded-xs border-3 border-foreground bg-(--plate)", className)}
```

- [ ] **Step 2: Projects list rows as tilted panels**

In `app/projects/page.tsx` add `import { panelClasses } from "@/components/manga/panel";`, give `ProjectRow` an `index` prop, and replace its `<li>`, cover link class and `<h2>`:

```tsx
function ProjectRow({ project, index, preload }: { project: Project; index: number; preload: boolean }) {
```

```tsx
    <li
      className={panelClasses({
        shadow: "lg",
        tilt: index % 2 === 0 ? -1 : 1,
        className:
          "grid gap-6 p-5 sm:p-8 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)_15rem] lg:gap-10",
      })}
    >
```

```tsx
        className="group relative block aspect-4/3 overflow-hidden rounded-xs border-2 border-foreground bg-(--plate)"
```

```tsx
        <h2
          className="text-5xl uppercase leading-none tracking-wide text-(--deep) sm:text-6xl"
          style={{ "--deep": project.theme.deep } as React.CSSProperties}
        >
```

Replace the page heading and list:

```tsx
        <h1 className="uppercase leading-[0.9] tracking-wide text-[clamp(2.75rem,9vw,6rem)]">
          Projects
          <span aria-hidden="true" className="ml-4 align-middle font-dela text-xl tracking-[0.2em] text-accent">
            プロジェクト
          </span>
        </h1>
```

```tsx
        <ul className="mt-10 flex flex-col gap-10 sm:mt-14 sm:gap-14">
          {PROJECTS.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} preload={i === 0} />
          ))}
        </ul>
```

- [ ] **Step 3: Case study chapters as caption boxes**

In `app/projects/[slug]/page.tsx` replace `Chapter`:

```tsx
/* Left: a sticky caption box. Right: the content. Stacks below lg. */
function Chapter({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-5 border-t-3 border-foreground pt-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12 lg:pt-10">
      <h2 className="self-start justify-self-start bg-foreground px-3 pt-2 pb-1 text-2xl uppercase leading-tight tracking-wide text-background sm:text-3xl lg:sticky lg:top-20">
        <span className="block font-poppins text-xs font-semibold normal-case tracking-wider text-background/75">
          Chapter {number}
        </span>
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
```

Number the five chapters in order: `<Chapter number={1} title="The problem">`, `number={2}` "What I built", `number={3}` "Decisions that mattered", `number={4}` "Palette", `number={5}` "Where it stands".

- [ ] **Step 4: Case study figures, title, facts and next link**

In `ProjectFigure`, replace `rounded-2xl border border-foreground/10` in both the `screen` image and the `scroll` region with `rounded-xs border-3 border-foreground shadow-ink-lg`.

In `Facts`, replace `border-t border-foreground/10` with `border-t-3 border-foreground`.

Replace the `<h1>` class: `"text-[clamp(4rem,16vw,12rem)] uppercase leading-[0.85] tracking-wide text-(--deep)"`.

In the live-site link, replace `underline decoration-foreground/30` with `underline decoration-accent decoration-2`.

Decision headings: `<h3 className="text-2xl uppercase leading-snug tracking-wide sm:text-3xl">`.

Palette swatch: replace `rounded-lg border border-foreground/10` with `rounded-xs border-2 border-foreground`.

Next-project link class: replace `rounded-2xl bg-(--plate)` with `rounded-xs border-3 border-foreground bg-(--plate) shadow-ink-lg`. Its name paragraph class becomes `"font-bangers text-[clamp(3rem,9vw,6rem)] uppercase leading-[0.85] tracking-wide text-(--deep)"`.

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint app/projects components/projects }`
Expected: no output.
Run: `git grep -n "rounded-2xl\|border-foreground/10" -- app/projects components/projects`
Expected: only the "What I built" list lines in `[slug]/page.tsx` (thin row dividers, intentionally kept).

- [ ] **Step 6: Commit**

```powershell
git add app/projects components/projects/plate.tsx
git commit -m "Restyle projects list and case studies as manga chapters"
```

---

### Task 6: Contact

**Files:**
- Modify: `app/contact/page.tsx`
- Modify: `components/contact/contact-form.tsx`

**Interfaces:**
- Consumes: `Card` (now a `Panel`), `Bubble`, `KatakanaTag`
- The form's `action`, field names and honeypot must not change.

- [ ] **Step 1: Contact page heading and socials**

In `app/contact/page.tsx` replace the `<h1>`:

```tsx
        <h1 className="uppercase leading-[0.9] tracking-wide text-[clamp(2.75rem,9vw,6rem)]">
          Contact me
          <span aria-hidden="true" className="ml-4 align-middle font-dela text-xl tracking-[0.2em] text-accent">
            コンタクト
          </span>
        </h1>
```

Change the grid's top margin from `mt-3 sm:mt-5` to `mt-8 sm:mt-10` (panels need room for their shadows). Replace the social link class:

```tsx
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xs border-2 border-foreground bg-input text-foreground shadow-ink-sm transition-colors hover:bg-foreground hover:text-background focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
```

- [ ] **Step 2: Form fields and status bubble**

In `components/contact/contact-form.tsx` add `import { Bubble } from "@/components/manga/bubble";` and replace `fieldClasses`:

```tsx
const fieldClasses =
  "w-full rounded-xs border-2 border-foreground bg-input px-4 py-3.5 pr-11 text-foreground placeholder:text-foreground/45 transition-shadow focus:shadow-ink-sm focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent";
```

In `Label`, change `text-foreground/60` to `font-semibold text-foreground/75`.

Replace the status `<p aria-live …>…</p>` with:

```tsx
          <div aria-live="polite">
            {state.status === "idle" ? (
              <p className="text-xs text-foreground/60">
                I read every message and reply within a day.
              </p>
            ) : (
              <Bubble tail="left" className="sm:ml-3">
                <p className={state.status === "error" ? "text-sm text-danger" : "text-sm text-success"}>
                  {state.message}
                </p>
              </Bubble>
            )}
          </div>
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit; if ($?) { npx eslint app/contact components/contact }`
Expected: no output.

- [ ] **Step 4: Commit**

```powershell
git add app/contact components/contact
git commit -m "Restyle contact page with manga panels and speech bubbles"
```

---

### Task 7: Build and visual review

**Files:** none changed unless the review finds a defect (fix it in the file at fault and commit with a message naming the fix).

- [ ] **Step 1: Production build**

Run: `npm run build`
Expected: "Compiled successfully" and all routes listed (`/`, `/projects`, `/projects/[slug]` ×2, `/contact`).

- [ ] **Step 2: Serve and screenshot**

Run `npm run start` in the background, then for each URL and width take a headless Edge screenshot into the session scratchpad:

```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$out = "<scratchpad>"
$pages = @{ home = "/"; work = "/#projects"; stack = "/#stack"; projects = "/projects"; case = "/projects/balko"; contact = "/contact" }
foreach ($w in 1366, 390) { foreach ($k in $pages.Keys) {
  & $edge --headless=new --disable-gpu --hide-scrollbars --window-size=$w,900 --screenshot="$out\$k-$w.png" "http://localhost:3000$($pages[$k])"
} }
```

- [ ] **Step 3: Review each screenshot** for: Bangers headings rendering (not a fallback), katakana rendering in Dela Gothic, red used only where the spec allows, no text sitting on dense screentone, no clipped tilted panels, tabs covering the sheet's top border, buttons legible. Fix and re-shoot anything that fails.

- [ ] **Step 4: Stop the server** (by its task id) and report.
