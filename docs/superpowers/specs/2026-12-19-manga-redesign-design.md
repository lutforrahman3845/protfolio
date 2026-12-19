# Manga redesign — design spec

Date: 2026-12-19
Status: approved

## Goal

Restyle the whole portfolio as a black-and-white manga page ("full manga"
intensity) while keeping body copy readable and every existing feature,
route and piece of content unchanged.

Approach: a small manga design system (tokens + shared components), applied
to every page in one pass. No theme toggle; the old "ink on paper" serif look
is replaced.

## 1. Visual language

### Colour tokens (`app/globals.css`)

| Token | Value | Use |
|---|---|---|
| `--background` (paper) | `#F5F1E8` | Page background |
| `--foreground` (ink) | `#111111` | Text, borders, solid fills, hard shadows |
| `--accent` (spot red) | `#E5243B` | Primary button fill, highlights, SFX lettering, active nav link, focus ring |
| `--surface` | `#FBF8F1` | Panel interiors that need to lift off the paper |
| `--input` | `#FFFFFF` | Form fields |

Existing `--success`, `--danger`, `--live`, `--scrollbar` stay.

Rules:
- Greys are screentone patterns, not flat grey fills. Text greys
  (`foreground/60` etc.) stay for secondary copy.
- Red on paper is 4.9:1 and may be used for any text. Red on the project
  plates (`#efd9c9`, `#c5dfdd`) is about 4:1, so on plates red is only used
  for lettering 24px+ or purely decorative marks; small text on plates is ink.
- Project plates keep their own tints ("colour pages").

### Type (`next/font/google`, set up in `app/layout.tsx`)

| Font | Variable | Use |
|---|---|---|
| Dela Gothic One | `--font-dela` | All headings, section captions, CTA lettering, SFX and katakana. Google serves Japanese glyphs as `unicode-range` slices, so browsers fetch only the slices the page uses. (Bangers was tried first and rejected by the user on 2026-12-19; Dela is wide, so heading sizes are about 25% smaller than the Bangers sizes and carry no extra letter-spacing.) |
| Poppins | `--font-poppins` | Body copy, forms, buttons, nav links (unchanged) |
| JetBrains Mono | `--font-mono` | Status line (unchanged) |

Fraunces is removed from the layout and from `body`. `body` defaults to
Poppins.

### Linework and motion

- Panel border: 3px solid ink. Small elements (chips, inputs, tabs): 2px.
- Corner radius: 2px (`rounded-xs`) everywhere the redesign touches.
- Hard shadow: `4px 4px 0 var(--foreground)` (`6px 6px` on large panels).
- Button press: translate into the shadow (`translate(4px,4px)`, shadow 0).
- Panel hover tilt: at most 1.5deg.
- All of the above motion is disabled under `prefers-reduced-motion: reduce`.
- Focus ring: 3px solid `--accent`, 2px offset.

## 2. Components

New folder `components/manga/`. Each file exports one component, is a
server component unless it needs state, and accepts `className`.

| Component | Props | Behaviour |
|---|---|---|
| `Panel` | `shadow?: "none" \| "sm" \| "lg"`, `tilt?: -1 \| 0 \| 1`, div props | Ink-bordered box. `tilt` rotates 1deg on md+ only, never under reduced motion. Also exports `panelClasses()` for elements that are not a `div` (list items, links). |
| `Screentone` | `density: "light" \| "medium" \| "dark"`, `pattern?: "dots" \| "lines"` | Absolutely positioned `aria-hidden` texture layer made from CSS `radial-gradient` / `repeating-linear-gradient`. Utility classes `.tone-dots-{light,medium,dark}` and `.tone-lines` live in `globals.css` so non-React places can use them. |
| `SpeedLines` | `variant: "radial" \| "horizontal"`, `className` | Inline SVG, `aria-hidden`, `pointer-events-none`, ink at low opacity. |
| `Sfx` | `children` (the sound text), `className` (size and rotation) | Decorative lettering: Dela Gothic One, red fill with ink stroke (`-webkit-text-stroke` + `paint-order`), `aria-hidden`. |
| `KatakanaTag` | `children` | Vertical (`writing-mode: vertical-rl`) Dela Gothic label, `aria-hidden`, `hidden md:block`. |
| `Bubble` | `children`, `tail?: "left" \| "bottom"` | Speech-bubble container: ink border, white fill, CSS tail. Used for callouts and form status messages. |

Updated existing components:
- `components/ui/button.tsx` — `buttonClasses` becomes the manga button:
  2px ink border, 2px radius, hard shadow, press-into-shadow on active.
  New `variant?: "primary" \| "secondary"`: primary = red fill, white text
  (5.6:1; ink on red is only 3.4:1); secondary = white fill, ink text.
  Default `primary`. API otherwise unchanged.
- `components/ui/section-heading.tsx` — caption box: Dela Gothic text in an ink
  box (paper text on ink), optional `kana` prop rendered as small inline
  Dela Gothic text beside the box (`aria-hidden`).
- Headings: `h1`–`h3` default to Dela Gothic One via a base style in `globals.css`;
  headings that set `font-poppins` keep Poppins.
- `components/ui/card.tsx` — becomes a thin wrapper over `Panel`.

## 3. Pages

| Area | File | Change |
|---|---|---|
| Navbar | `components/navbar.tsx` | Solid paper bar with 3px ink bottom rule (no blur). "lr" mark in Dela Gothic One inside an ink square. Active link red with a hand-drawn underline (SVG). Mobile menu: full-screen panel with horizontal `SpeedLines`. |
| Hero | `components/Home/hero-section.tsx` | Splash page: `.bg-grid` replaced by light screentone; radial `SpeedLines` behind the headline; headline in Dela Gothic One, "just a website." in red; avatar in a small tilted `Panel` with tone backing; `Sfx` "ドン!" behind the headline; status line in a caption box. Copy unchanged. |
| Selected work | `components/Home/projects-section.tsx` | Scroll pinning, tabs, keyboard and Lenis behaviour unchanged. Sheets and tabs get 3px/2px ink borders and 2px radius; each sheet shows a chapter number "第N話" (`Sfx` style, ink on plate); the front sheet's content enters with a short left-to-right ink-wipe (`clip-path`), disabled under reduced motion. Project name in Dela Gothic One. |
| Stack | `components/Home/stack-section.tsx` | Category rows separated by 3px ink rules; category names in Dela Gothic One; chips become 2px-bordered tiles with hard shadow that lift on hover. |
| Projects list | `app/projects/page.tsx` | Each project row is a large `Panel` with `shadow="lg"`; rows alternate `tilt` 1 / -1 on md+; title in Dela Gothic One. |
| Case study | `app/projects/[slug]/page.tsx` | `Chapter` headings become caption boxes labelled "Chapter N: <title>"; figures framed in `Panel`; title in Dela Gothic One; prose stays Poppins. `Plate` keeps its tint and gets a 3px ink border. |
| Contact | `app/contact/page.tsx`, `components/contact/contact-form.tsx` | Form inside a large `Panel`; inputs 2px ink border, 2px radius, red focus ring; submit is the primary button; success/error messages render inside a `Bubble`. Heading in Dela Gothic One. |
| Footer CTA | `components/cta-section.tsx` | "Let's work" in Dela Gothic One with ink outline; horizontal `SpeedLines` behind; lettering fills red on hover (no fill change under reduced motion — colour change only, no movement). |

## 4. Constraints

- Content, routes, metadata, JSON-LD, the contact form's server action, the
  pinned scroll, Lenis and the cover images do not change.
- Decorative additions (`Sfx`, `KatakanaTag`, `SpeedLines`, `Screentone`) are
  always `aria-hidden` and never carry information.
- No new runtime JavaScript beyond what already ships. No new image files.
- Next.js 16 in this repo differs from older versions: check
  `node_modules/next/dist/docs/` before using any Next API not already used
  in the codebase (per `AGENTS.md`).

## 5. Verification

After each commit-sized step: `npx tsc --noEmit` and `npx eslint`.
At the end: `npm run build` must succeed; then screenshots of `/`,
`/projects`, one `/projects/[slug]` and `/contact` at 1366px and 390px wide
are reviewed before reporting done.

Commits, in order:
1. Manga tokens, fonts and `components/manga/*`, updated `Button`,
   `SectionHeading`, `Card`.
2. Navbar + footer CTA.
3. Hero.
4. Selected work + Stack.
5. Projects list + case study.
6. Contact.

## Revisions

- 2026-12-19: Headings switched from Bangers to Dela Gothic One (user preference).
- 2026-12-19, professional polish: the `Sfx` component and its `ドン!` / `BAM!` uses were removed; hero speed lines faded to `foreground/4` and CTA speed lines to `foreground/5`; the hero headline is set in sentence case (other headings stay uppercase). The navbar mark became a red hanko seal (`LR`, white inner line, -6deg, straightens on hover) with "Lutfor Rahman" in Poppins beside it.
- 2026-12-19: The hanko was replaced at the user's request by the black `LR` square (ink fill, paper Dela Gothic letters), keeping "Lutfor Rahman" beside it.
