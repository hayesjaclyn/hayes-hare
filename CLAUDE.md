# CLAUDE.md — Hayes & Hare design system

Landing site for **Hayes & Hare**, a full-service branding + web agency, built from a Relume export (2026-12-01).

Read this file at the start of every session. **Every new page or section must be built from the tokens, spacing patterns and components below.** If something you need isn't covered here, ask before inventing it.

**Stack:** Next.js App Router · React · **Tailwind CSS v4** · shadcn-style primitives (`class-variance-authority`, `tailwind-merge`, `clsx`, `@radix-ui/react-slot`) · `motion/react` · `relume-icons` · `tw-animate-css` · `@tailwindcss/typography`.

> There is **no `tailwind.config.js`**. Tailwind v4 is configured CSS-first: all tokens live in the `@theme` block of `globals.css`, and schemes/helpers are `@utility` blocks. Add or change tokens there, never in a JS config.

---

## 0. Workflow: one page at a time

Build and verify **one route per task**. Don't start the next route until the current one passes every check below, so layouts can't drift.

1. **Confirm the target.** State which route you're building (e.g. `/services`) and which sections it will use from §7b. If there's no screenshot or brief for it, ask before building.
2. **Build only that route.** Touch only `src/app/<route>/` and `src/components/<route>/`. If a change to a shared file (`components/layout/`, `components/ui/`, `globals.css`, `site-config.js`) seems needed, stop and ask first. Shared changes affect every page.
3. **Verify the route:**
   - `npm run build` passes with no errors or warnings for this route.
   - Run `npm run dev` and check the page at <768, 768–991 and ≥992px.
   - Navbar and Footer look identical to the homepage (same spacing, logo, links).
   - Every section uses the standard shell, header block and rhythm from §6, and only §3–§5 tokens.
   - Every link on the page, and any nav/footer link pointing to it (including `#anchors`), resolves.
   - Run the §10 checklist.
4. **Compare against the homepage.** Put the new page next to `/` and check that headings, section padding, buttons and cards match. Fix any drift before moving on.
5. **Report and stop.** Summarize what was built, what was verified, and anything left open. Then wait for the go-ahead before starting the next route.

Built and verified: `/about` (rebuilt Dec 2026 as Jaclyn's **About me** page: copy is her own words in `aboutMe` in `src/content/about.js`, so ask before changing personal details; studio story as a text-only `PortraitCard`: **the owner removed the hare illustration from this page for now** (Dec 2026; `story.image` is still set if it comes back as a `FeatureSplit layout="wide"`). Before that it was shown still: the owner chose no wing flap. The flapping version is kept unused for reference (`FlyingSwallowIllustration` in `src/components/about/`: base `identity-hare-nobird.jpg` with the sky repainted where the bird was, plus a 19-frame strip of one full top-to-bottom wingbeat `identity-swallow-flap.webp` (from the painted pose the wings rise to the top of the stroke, sweep down well below the body foreshortened, then come back up half folded through the top to rest; wings rotate near-rigidly from the shoulder; the torso under the near wing is painted in so raising it never leaves a gap) stepped by the `.swallow-flap` CSS: two wingbeats then a glide over 2.6s, gentle bob, still under reduced motion; frames made by `reference/brand/identity-swallow-frames.py`; with N frames use `steps(N, jump-none)`), her photo with Macy, `images.jaclynMacy`, as a round portrait beside "Hi, I'm Jaclyn" at the top (`PageHero portrait`, Dec 2026, so visitors meet her first), with the sage *Beyond the studio* section as a text-only `PortraitCard`; the old agency/team exports in `about.js` are unused), `/services`, `/work` + `/work/[slug]`, `/contact`, `/start`, `/faq`.
Also built: `/insights` + topic and article pages.
Also built: `/terms` (content in `src/content/terms.js`; items marked CONFIRM need the owner's decision; draft, not legal advice).
Remaining (still `PlaceholderPage`): `/login` → `/privacy`, `/accessibility`.

---

## 1. Sources of truth

| Priority | File | What it holds |
|---|---|---|
| 1 | `src/app/globals.css` | Live tokens, schemes, base styles. **Wins any conflict.** |
| 2 | `reference/DESIGN.md` | Same tokens as YAML + scheme table |
| 3 | `reference/sitemap.md` | Section order + scheme per section |
| 4 | `reference/assets.md` | Which image/logo/SVG goes in which component |
| 5 | `reference/homepage/full.png`, `reference/homepage/NN-*.png` | Visual target to match |

`reference/` is the untouched Relume export. Treat it as read-only.

### Project structure
```
src/
  app/                      Next.js App Router (file-based routing)
    layout.js               Root layout: <Navbar /> <main>{children}</main> <Footer />
    page.js                 Home (sections 2–14)
    not-found.js            404
    globals.css             Tokens, schemes, self-hosted @font-face
    about/ services/ work/ work/[slug]/ contact/ start/ faq/   Built pages
    insights/ insights/[topic]/ insights/[topic]/[article]/  Insights (built)
    terms/                                                    Terms (built)
    login/ privacy/ accessibility/                            Placeholders
  components/
    layout/                 Shared on every route — see §7a
    sections/               Inner-page section library — see §7c. BUILD PAGES FROM THESE.
    forms/                  Field, CheckboxField, ContactForm, ProjectForm
    home/                   Homepage sections (from the Relume export)
    ui/                     Primitives (Button, Card, Input…)
  content/                  Page copy and data: services, projects, about, faqs, insights, terms, images
  hooks/  lib/
public/
  fonts/  images/  logo.png
reference/                  Original Relume export (read-only)
```
Path alias: `@/` → `src/` (jsconfig.json).

---

## 2. Hard rules

- **No hardcoded values.** No hex, `rgb()`, px/rem font sizes, or radii in markup or new CSS. Arbitrary Tailwind values like `text-[#2C3E50]`, `text-[42px]`, `rounded-[6px]`, `p-[22px]` are not allowed. Layout percentages already used by the system (`px-[5%]`, `px-[5vw]`) are the exception.
- **No new colors or schemes.** Only `scheme-1` and `scheme-2` exist.
- **Don't rebuild what exists.** Start from a component in `src/components/home/` (section patterns) or `@/components/ui/` (primitives).
- **Only local fonts.** Load from `fonts/*.woff2` via `@font-face`, never Google Fonts.
- **No Relume placeholder URLs** (`*.cloudfront.net`). Use local files in `public/images/` per `reference/assets.md`.
- **Never import Navbar or Footer into a page.** They render once, in `src/app/layout.js`.
- **Build inner pages from `@/components/sections`** (§7c). Only write new section markup when no section fits, and then add it to the library rather than inlining it in a page.
- **Copy lives in `src/content/`**, not in page files, so pages stay layout-only.
- **Images come from `@/content/images`** (`images.workshop`, etc.) so alt text stays consistent.
- **No raw form controls.** Use `Field` / `CheckboxField` from `@/components/forms/field`, which wrap the ui primitives.
- **Never hardcode a nav or footer link.** Add or change it in `src/components/layout/site-config.js`, and make sure the route (and any `#anchor`) exists.
- **Internal links use `next/link`**, not `<a href>`. On a Button: `<Button asChild><Link href="…">…</Link></Button>`.
- Compose classes with `cn()` from `@/lib/utils`. New variants go into the primitive's `cva` config, not one-off class strings.
- Use Tailwind's default `sm/md/lg` only as redefined below; **`xl` and `2xl` don't exist** in this system.

---

## 3. Color tokens

Use the Tailwind name (`bg-…`, `text-…`, `border-…`). Hex is listed for reference only.

### Neutral
| Token | Hex |
|---|---|
| `white` | #FFFFFF |
| `neutral-lightest` | #F2F2F2 |
| `neutral-lighter` | #D8D8D8 |
| `neutral-light` | #B2B2B2 |
| `neutral` | #7F7F7F |
| `neutral-dark` | #4C4C4C |
| `neutral-darker` | #191919 |
| `neutral-darkest` | #000000 |

### Brand palettes
Taken from the lotus reference image (Dec 2026); these replace the Relume palettes (Pickled Bluewood, Ecru White, Jungle Green), which no longer exist. `reference/DESIGN.md` colours are out of date: this section wins.

| Step | `pond` | `sage` | `gilt` | `ivory` | `bronze` |
|---|---|---|---|---|---|
| `-lightest` | #EAECEC | #F1F4F4 | #F8F4E7 | #F9F7F3 | #F3F1ED |
| `-lighter` | #D1D5D6 | #E2EAEA | #F1E8CF | #F3EFE6 | #E4E0D7 |
| `-light` | #828B8E | #D4DFDF | #E7D7AC | #ECE7DA | #B4AB92 |
| *(base)* | **#2F3E43** | **#C5D4D4** | **#DDC688** | **#E6DFCD** | **#82734A** |
| `-dark` | #263236 | #9EAAAA | #9B8B5F | #ADA79A | #685C3B |
| `-darker` | #151C1E | #6C7575 | #63593D | #67645C | #3B3421 |
| `-darkest` | #0E1314 | #454A4A | #3E3726 | #403E39 | #272316 |

- **Pond** (deep slate of the leaves): primary buttons (`bg-pond` → hover `bg-pond-dark`), checked checkboxes, body text (`pond-darkest`), photo overlays (`bg-pond-darkest/60`).
- **Ivory** (petals): page background (`ivory-lightest`, scheme-1).
- **Sage** (the blue-green ground): `scheme-2`. Used for the footer and **at most one or two sections per page** for rhythm (plus the homepage hero, whose painting has a sage sky): home *How we build your brand* and *Testimonials*, Services `#process`, Work `#client-results`, About `#team`. Never two sage sections in a row, and never directly above the footer. **Paper grain:** every scheme-2 background carries a very faint warm fractal-noise tile (`--paper-grain` on `:root`, applied in the `scheme-2` utility, 220px tile, ~1 KB inline SVG) so the woodcut/storyboard illustrations sit on a tactile, editorial surface. It only touches the sage; ivory stays clean. To change the strength, edit the rect `opacity` (0.34, tuned so the grained sage still matches the painting's sky where they meet) or the last row of its `feColorMatrix`. Cards inside stay white (scheme-2 foreground), which also keeps gold icons readable: gilt-dark on sage alone is only 2.2:1. Use `<Section scheme="scheme-2">`.
- **Gilt** (gold): `Button variant="gilt"` (gold fill, pond-darkest text, 11:1; hover `gilt-light`) means **"book early access"** and is used only for that action: home hero *Get early access*, home early-access card *Sign up*, Services *Book your spot*, the `ProjectForm` submit. Keep it to one gold button per screen; every other primary action stays `default` (pond). Tick icons and stars use `text-gilt-dark` on white or ivory. Light gold fails contrast on ivory (1.57:1), so **never use `gilt`/`gilt-light` for text or meaningful icons**. Gold as a fill behind `pond-darkest` text is fine (11.15:1).
- **Bronze** (seed pods): defined for warm secondary accents; unused so far.

Checked contrast: pond-darkest on ivory-lightest 17.49:1 · on sage 12.25:1 · white on pond 11.11:1 · gilt-dark on ivory-lightest 3.14:1 (icons only, ≥3:1).

### Transparency helpers
For borders, overlays and hover fills, use these instead of `/opacity` on raw colors:
- `white-5`, `white-10`, `white-15`, `white-20`, `white-30`, `white-40`, `white-50`, `white-60`
- `neutral-darkest-5` … `neutral-darkest-60` (same steps)
- `pond-darkest-15` (scheme borders), `pond-darkest-60`

Image overlays are the one place `/opacity` is used: `bg-pond-darkest/60` (dark feature band, `ImageBand`).

### Color schemes
Every `<section>` / `<footer>` gets exactly one scheme class. Inside it, use scheme tokens for structural color:

| Token | `scheme-1` | `scheme-2` |
|---|---|---|
| `bg-scheme-background` | ivory-lightest | sage |
| `bg-scheme-foreground` (cards) | white | white |
| `text-scheme-text` | pond-darkest | pond-darkest |
| `border-scheme-border` | pond-darkest-15 | pond-darkest-15 |
| `text-scheme-btn-text` | white | white |
| Used for | Default for every section | Footer + a few accent sections (below) |

**Brand illustrations** (all in `reference/brand/` as originals): `images.identity` (hare at a website design; web copies made from `identity-hare-retouched.png` (Dec 2026), which softens the over-sharpened texture, lightens and calms the sky to match the hero painting's, mutes the tiny gold sparkles and adds the hero's paper grain, so it sits with the hero; re-export from that file: Services *Visual identity* card shown whole; homepage *Identity* tab cropped 4:3 with `images.identity.focus` so the hare, site and swatches stay in), `images.swallow` (early-access card), `images.lanternTree` (Grow card), and `images.hero`: a hare in a gold-and-slate striped sweater riding a raven over the sea, with a whale surfacing; sage sky, slate sea, gold and cream clouds. Original PNG in `reference/brand/` (an earlier cream/teal version is kept there too). The web copies (1678w and 900w, with `srcSet`) are made from `hero-hare-whale-retouched.png` (Dec 2026), which removes the cloud drips, redraws the harness straps crisply at the collar and belly, and warms the wing's leading edge to gold with a contact shadow so the hare's paws don't blend into it. Re-export from that file, not the original. **Cloud parallax (Dec 2026):** the three loose clouds (left, middle, low right) are cut out as transparent layers (`public/images/hero-cloud-*.webp`, sources `reference/brand/hero-cloud-*.png`) and the web copies of the painting are made from `hero-hare-whale-sky.png`, which has clean repainted sky where they were. `HeroIllustration` (client component) stacks them at their painted positions (`images.hero.clouds`: x/y/w in % of the painting) and drifts each by its `drift` (% of its own height) over the first 900px of page scroll with `motion` (`useScroll` + `useTransform`); off under `prefers-reduced-motion` and before JS, so at rest the painting looks exactly as painted. The big right-hand cluster touches the raven's wing and stays in the base. Keep drift small: the left cloud rises (moving it down would cover the whale's tail) and the middle one sinks (rising would cover the raven's beak). **The hare looks up and blinks (Dec 2026):** the hare's head and ears are a separate layer too (`images.hero.hareHead`, `public/images/hero-hare-head.webp`; the base keeps the neck fur as a backing). While the navbar is hovered or focused, it tilts 9° up about the neck (`transform-origin` = `hareHead.origin`) and blinks once: an eyelid painted from its own cheek fur with a fine lash line (`hero-hare-eyelid.png`, box = `hareHead.eye`). It's pure CSS in `globals.css` (`.hero-hare-head`, `.hero-hare-eyelid`, triggered by `:root:has([data-navbar]:hover, [data-navbar]:focus-within)`), 1.6s, off under reduced motion, and plays alongside the navbar badge's nod. The head layer sits outside the painting's top fade so the ears stay crisp. The painting itself has a 7% top fade into the sage (more would fade the raven's wingtips). Show it whole, with no overlay or crop. If it's ever replaced, check that the new sky still matches `sage`, or add back a top fade.

**Text over photos** (layout-467 and any `ImageBand`): `text-white` on an `absolute inset-0` image + `bg-neutral-darkest/50` overlay, with buttons in `alternate` / `secondary-alt` / `link-alt`. This is the only time white text appears in a scheme-1 section.

**Logo:** `public/logo-botanical.png` (renamed from `logo.png` so browsers never show a cached old badge): the **botanical engraved badge** (Dec 2026, supplied by the owner): a hare in a striped turtleneck drawn in fine engraved linework, in deep slate-teal ink on cream with a gold inner ring, "HAYES & HARE" / "BRANDING & WEB" set around the band. It matches the sketch style of the swallow and the hero painting. The hare faces right, toward the navigation. 384×387, transparent outside the disc. Sources in `reference/brand/`: `logo-botanical-original.png` (as supplied, 1254px), `logo-botanical-512.png`, `logo-botanical-icon-512.png` (medallion only). Older badges (`logo-blue-512-facing-right.png`, `logo-original.png`, etc.) are kept for reference only. Always reference it via `logo` from `site-config.js` with the `logo-badge` utility (soft tight drop shadow). Sizes: navbar `h-20 md:h-24` (80/96px, link has `py-2` so the navbar grows to fit), footer `h-24` (96px), `w-auto`. Works on ivory and sage without a variant. The browser-tab icon (`src/app/icon.png`, plus `apple-icon.png` on ivory for iOS) is the hare medallion inside the gold ring, without the lettering.

---

## 4. Typography

### Families
- **Headings** (`h1`–`h6`): **Average** 400 — applied automatically.
- **Body**: **Public Sans** — weights 100–900 bundled. Common weights: 400 (body), 500 (`font-medium`, buttons), 600 (`font-semibold`, eyebrows/labels/names).

### Quirks (intentional — don't "fix")
- `--font-weight-bold` is **400**, so `font-bold` on headings renders regular. Keep writing `text-hN font-bold` as the components do.
- Any element with `text-h1`…`text-h6` is **uppercase** automatically.
- A `<p>` placed immediately before a heading (the eyebrow/tagline) is **uppercase** automatically.

### Scale (rendered px; switches at 992px)
| Utility | Mobile | Desktop ≥992 | Line height |
|---|---|---|---|
| `text-h1` | 38.4 | 67.2 | 1.0 |
| `text-h2` | 35.2 | 48 | 1.0 |
| `text-h3` | 25.6 | 38.4 | 1.0 |
| `text-h4` | 19.2 | 32 | 1.0 |
| `text-h5` | 16 | 25.6 | 1.1 |
| `text-h6` | 14.4 | 20.8 | 1.1 |
| `text-large` | 18 | 26 | 1.5 |
| `text-medium` | 16 | 20 | 1.5 |
| `text-regular` | 14 | 18 | 1.5 |
| `text-small` | 12 | 16 | 1.5 |
| `text-tiny` | 10 | 12 | 1.5 |

Headings have −1% letter spacing. The heading class is chosen by **visual role, not tag** (e.g. section titles are `text-h2` whether the tag is `h1` or `h2`).

- `font-heading` (Average) is for heading-sized text that isn't a heading element: prices, stats, step numbers. e.g. `<p className="font-heading text-h2">$300</p>`.

### Type roles (use these combos)
| Role | Classes |
|---|---|
| Hero title | `text-h1 font-bold` (homepage hero uses `text-h2` on its `<h1>` for a quieter centred stack) |
| Section title | `mb-5 text-h2 font-bold md:mb-6` |
| Sub-section / tab title | `mb-5 text-h3 font-bold md:mb-6` |
| FAQ group title | `mb-3 text-h4 font-bold md:mb-4` |
| Card title | `mb-2 text-h5 font-bold` |
| Small heading / logo-strip title | `text-h6 font-bold` |
| Eyebrow / tagline (above title) | `mb-3 font-semibold md:mb-4` (auto-uppercase) |
| Section intro paragraph | `text-medium` |
| Card meta / step label | `mb-2 text-small font-semibold` |
| Fine print, legal | `text-tiny` |
| Nav links | `text-base` |

### Font loading
Fonts are self-hosted: `@font-face` rules at the top of `src/app/globals.css` load `public/fonts/*.woff2` (Average 400, Public Sans 100–900). Don't add Google Fonts imports or `next/font/google`.

---

## 5. Shape and elevation

| Token | Value | Used on |
|---|---|---|
| `rounded-button` | 9999px (pill) | Buttons, tab triggers |
| `rounded-form` | 6px | Input, textarea |
| `rounded-card` | 8px | Cards, card grids |
| `rounded-image` | 8px | Standalone images |
| `rounded-badge` | 6px | Badges/tags |
| `rounded-carousel` | 4px | Carousel dots/controls |
| `rounded-checkbox` | 2px | Checkbox |

- **UI style "glass":** buttons are **soft glass pills** (`rounded-button` = 9999px), from the `btn-glass` utility in `globals.css`: a smooth glow fading down from the top (no hard edge), a thin bright inner rim like the edge of a glass pane, and a wide soft shadow tinted with `pond` so the button floats. Hover lifts 1px and brightens; active settles; keyboard focus shows a 2px `pond` outline, offset 3px (don't remove it). Light buttons (`secondary`, `secondary-alt`) add `btn-frost`: see-through (`white-40` / `white-15`), 16px backdrop blur, bright inner rim **plus a faint `pond-darkest-15` hairline** so the edge still reads on white cards. Use `<Button>`; never hand-build button shadows. Motion is off under `prefers-reduced-motion`. Model: the owner's "glassy" reference (frosted pills over a soft photo).
- **Cards are blended (Dec 2026):** no outline and no solid white box. The `Card` default variant uses the `card-paper` utility: a soft `white-50` wash with the paper grain, faded out at all four edges (`--feather`, 2.5rem) so content sits on the page like the owner's pastel storybook reference. Illustrations inside cards use `feather-edges` so they dissolve into the page instead of ending in a hard rectangle (FeatureSplit does this). 8px radius, `overflow-hidden`, no drop shadows. Form fields keep their borders.
- Transitions: `transition-all duration-200 ease-in-out`.

---

## 6. Spacing and layout conventions

### Breakpoints (custom)
`sm` 480px · `md` 768px · `lg` 992px. Mobile-first. JS checks use `useMediaQuery("(max-width: 991px)")`.

### Section shell
```jsx
<section className="px-[5%] py-16 md:py-24 lg:py-28 scheme-1">
  <div className="container"> … </div>
</section>
```
| Variant | Padding | Used by |
|---|---|---|
| Standard | `py-16 md:py-24 lg:py-28` | Most sections |
| Compact | `py-12 md:py-16 lg:py-20` | Logo strips (logo-04, logo-06) |
| Footer | `py-12 md:py-18 lg:py-20` | footer-06 |
| Full-bleed hero | `relative`, `min-h-svh max-h-[60rem]`, inner `py-16 md:py-24 lg:py-28` | header-113 |

Horizontal gutter is always `px-[5%]` on the section (`px-[5vw]` for edge-to-edge scrollers).

### Containers
`container` = centred, max 80rem. Text widths: `max-w-xxs` 20rem, `max-w-xs` 25rem, `max-w-sm` 30rem, `max-w-md` 35rem, **`max-w-lg` 48rem (standard section header)**, `max-w-xl` 64rem, `max-w-xxl` 80rem.

### Recurring rhythm
| Pattern | Classes |
|---|---|
| Section header block → content | `mb-12 md:mb-18 lg:mb-20` |
| Centred section header | `mx-auto max-w-lg text-center` + the block margin above |
| Title → paragraph | title `mb-5 md:mb-6` |
| Eyebrow → title | `mb-3 md:mb-4` |
| Paragraph → button row | `mt-6 md:mt-8` |
| Button row | `flex flex-wrap items-center gap-4` (`gap-x-4` for primary + link) |
| Card padding | `p-6 md:p-8` (feature cards), `p-6` (CardHeader/Content/Footer) |
| Two-column split | `grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20` (hero) / `md:grid-cols-2 md:items-center` (image + text cards) |
| Tag row | `mt-3 flex flex-wrap gap-2 md:mt-4` |
| Icon + text | `flex items-center gap-3` |
| Extra spacing tokens | `18` = 4.5rem, `30` = 7.5rem (e.g. `md:mb-18`, `lg:min-h-18`) |

Navbar height: `min-h-16 md:min-h-18`; z-index `z-[999]`.

---

## 7. Reusable components

### UI primitives (`@/components/ui/`)

| Component | Variants / parts | Notes |
|---|---|---|
| `Button` | **variant:** `default` (pond glass), `gilt` (gold glass, "book early access" only), `secondary` (frosted white-40 glass), `alternate` (white, for photos), `secondary-alt` (frosted white-15 glass, on photos), `link`, `link-alt`, `ghost`, `none` · **size:** `default` and `sm` are both the compact pill (`px-5 py-2`, 40px tall); buttons beside an input stretch to its 44px height, `link` (`p-0`), `icon` (`size-10`) | Props `iconLeft` / `iconRight`, `asChild`. Default text color comes from `text-scheme-btn-text`. Arrow links: `variant="link" size="link" iconRight={<ChevronRight />}`. |
| `Card` | **variant:** `default` (outlined), `transparent` (white border, on photos) · `BackgroundCard`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | Always `overflow-hidden rounded-card`. |
| `Badge` | `default`, `outline` | `rounded-badge px-2 py-1 font-semibold`. Used for portfolio tags. |
| `Input` | `variant="primary"` / `"secondary"` (on dark) · props `icon`, `iconPosition`, `prefix` | `min-h-11 px-3 py-2 rounded-form`, border `neutral-darkest-15`, hover `neutral-darkest-5`. |
| `Textarea` | — | Same treatment as Input. |
| `Checkbox`, `Label` | — | Checkbox 1.125rem, `rounded-checkbox`. |
| `Accordion` (+ Item, Trigger, Content) | — | Rows divided by `border-b border-scheme-border first:border-t`, trigger `py-4`, content `pb-5`, chevron rotates. |
| `Tabs` (+ List, Trigger, Content) | — | Triggers `rounded-button px-6 py-2.5`. Content fades with `animate-tabs`. |

Variant modifiers set on a parent: `alternate`, `btn-light`, `btn-dark`, `badge-alt` (e.g. wrap a dark area in `.alternate` to flip inputs/secondary buttons to their on-dark styles).

Icons: `relume-icons` (`ChevronRight`, `KeyboardArrowDown`, `StarFull`). Hook: `useMediaQuery` from `@/hooks/use-media-query`.

### 7a. Shared layout (`src/components/layout/`)

| File | What it is |
|---|---|
| `site-config.js` | **Single source of truth for navigation**: `mainNav`, `navCtas`, `footerNav`, `insightTopics`, `logo`, `siteName`, `placeholderPages`, `isActivePath()` |
| `navbar.jsx` → `Navbar` | Client component. Built from `navbar-01`. **All items are plain type** (no buttons, including Login and Start): small tracked capitals via the `NAV_ITEM` class (`text-tiny` desktop, `text-small` in the mobile menu, `uppercase tracking-widest`, same style as the hero eyebrow), underline on hover and on the current page (`aria-current`). The last item, **Get early access** (`navCtas.primary`, → `/start`), is the call to action: same plain type but **always underlined in gold** (`NAV_CTA`: `underline decoration-gilt-dark`), modelled on the reference's "Get started". Dropdown children are `text-small`, normal case. **Takes the scheme of the hero below it** so they read as one band: `scheme-2` (sage) on routes in `SAGE_TOP_ROUTES` (just `/`), `scheme-1` (ivory) elsewhere. If a page's first section is sage, add its route there. **Emblem nod and blink:** the navbar badge is `NavEmblem`; the navbar root is `group/nav`, and when the pointer or keyboard focus enters it the badge plays `animate-hare-nod` (tips forward about 6° from its bottom edge and settles, 900ms) while a cream eyelid (`hare-eyelid` utility: an `ivory` pill with a pond-darkest lash line, positioned in % over the hare's eye in `logo.png`) closes and opens once via `animate-hare-blink`. Keyframes live in `@theme`; both are off under `motion-reduce`. If the logo file changes, re-measure the `hare-eyelid` position. Reads `mainNav`/`navCtas`, marks the current route with `aria-current="page"`, closes the mobile menu and dropdown on navigation |
| `footer.jsx` → `Footer` | Server component, **scheme-2**. Built from `footer-06`. Reads `footerNav`; links with `href: null` render as plain text until a URL is set |
| `newsletter-form.jsx` → `NewsletterForm` | The footer's only client-side piece (TODO: connect a provider) |
| `placeholder-page.jsx` → `PlaceholderPage` | Temporary body for routes without a designed page: header block + one anchored section per `sections` entry |
| `index.js` | Barrel: `import { Navbar, Footer, PlaceholderPage, mainNav } from "@/components/layout"` |

**Adding a route**
1. Create `src/app/<route>/page.js` and export `metadata` (`title` becomes "Title | Hayes & Hare").
2. Add it to `mainNav` and/or `footerNav` in `site-config.js`.
3. If a link points at `#something`, the page must render an element with that `id`.
4. Until the page is designed, render `<PlaceholderPage {...placeholderPages.<route>} />`; replace it with real sections later.

**Insights.** Topics come from `insightTopics` in `site-config.js` (they also drive the Insights dropdown); articles live in `src/content/insights.js`.
- Add an article: append an object to `articles` with `slug`, `topic` (an `insightTopics` slug), `title`, `excerpt`, `date` (YYYY-MM-DD), `image` (from `@/content/images`) and `body` blocks. `/insights/<topic>/<slug>` is generated automatically; reading time is calculated.
- Add a topic: add it to `insightTopics`; `/insights/<topic>` and the nav/dropdown pick it up.
- Unknown topics or articles 404 (`dynamicParams = false`).
- Article copy: plain, practical, written for small business owners; no invented statistics or quotes.
- Gotcha: `globals.css` uppercases any `<p>` directly before a heading (for eyebrows). `ArticleBody` cancels it with `[&_p]:normal-case`; do the same in any new long-form text component.

### 7c. Inner-page section library (`src/components/sections/`)

Each one is the homepage pattern it came from, turned into a data-driven component. Import from `@/components/sections`.

| Component | From | Use for |
|---|---|---|
| `Section` | shell | Every section: `<Section id size="standard\|compact">`. Adds `px-[5%]`, padding, `scheme-1`, `container` |
| `SectionHeader` | header blocks | eyebrow / title / description / actions; `align="center"` (default) or `"start"`; children render under the description |
| `Actions` | button rows | `[{ label, href, variant?, external? }]`. Link variants get the chevron automatically |
| `PageHero` | — | Inner-page `<h1>` header, optional `tags` and wide `image`. `portrait` puts a round photo (gold ring) beside the title, above it on phones (About). `className` adjusts its padding. Exactly one per page |
| `FeatureSplit` | layout-504 tab card | Image + text card with optional `list` (CheckList). `id` makes it an anchor. `layout="wide"` for 16:9 illustrations: image full width at its own ratio, text in two columns below (Services `#visual-identity`). In the wide layout, `media` replaces the image with any element (About uses the flying swallow) |
| `CardGrid` | layout-375 | Card grid (`columns` 3/4/5), optional image + link. Team, process steps |
| `ProjectGrid`, `TagList` | portfolio-14 | Masonry project cards linking to `/work/[slug]`; badge tag rows |
| `StatGrid`, `BeforeAfter` | testimonial card padding | Outcome figures; before/after image pair |
| `FaqList` | faq-02 | Grouped accordion; group `id`s are anchors |
| `CtaSplit` | cta-13 | Title left, text + actions right |
| `ImageBand` | layout-467 | Full-bleed photo + overlay + white text, on-photo button variants |
| `PortraitCard` | — | Text card with a **round portrait** (size-64/72/80, `ring-2 ring-gilt-dark` offset on white, echoing the badge's gold ring); `imagePosition="right"`; photo above text on phones. Without `image` it's a text-only card at `max-w-xl` (About *Beyond the studio*) |
| `CheckList` | — | Ticked list (deliverables, what's included) |
| `ArticleBody` | — | Renders article blocks (`p`, `h2`, `ul`/`ol`, `note`) in a `max-w-lg` column |
| `TopicNav` (`sections/topic-nav`) | layout-504 tab triggers | Insights topic links with underline on the current topic |

Typical page: `PageHero` → 2–4 `Section`s → closing `Section` with `CtaSplit`.

### 7b. Section components (`src/components/home/`)

| # | Component | Purpose | Pattern / primitives |
|---|---|---|---|
| 1 | `layout/navbar` → `Navbar` | Top nav, Insights dropdown, Login/Start | Animated mobile menu (motion), `Button size="sm"` |
| 2 | `home/header-113` → `Header113` | Hero | **Centred type stack** on scheme-2 (`max-w-lg`, `text-center`): small tracked eyebrow (`pt-8 md:pt-12 lg:pt-14` above it, `mb-6 md:mb-8 lg:mb-10` gap before the headline); `pb-12 md:pb-16 lg:pb-20` below the text keeps a band of open sky (≈57–113px) between the text and the bird, `<h1>` headline at `text-h2` size (`text-balance`, "market-ready" kept on one line), short `max-w-md` intro, **one** `gilt` button (*Get early access*), `text-small` reassurance line. No secondary button. Then the brand illustration full width beneath, never cropped or overlaid; a 6% top fade blends its paper texture into the sage band (the painting's sky is the sage colour) |
| 3 | `home/cta-40` → `Cta40` (`#early-access`) | Early access signup | Card with email `Input` (gold *Sign up*) + fine print, and the swallow illustration (`images.swallow`, transparent, `object-contain`, never cropped): swallow left / text right from `lg` (`lg:order-first`), below the form on phones |
| 4, 6 | `home/layout-504`, `home/layout-504_1` | Service features with tabs | Centred header, `Tabs`, image/text `Card` per tab |
| 5 | `home/layout-467` → `Layout467` | Dark feature band | Photo + overlay, white text, `secondary-alt`, two `text-h6` sub-points |
| 7 | `home/layout-375` → `Layout375` | How it works (**scheme-2**) | Bento grid of `Card`s (Discover → Strategy → Craft → Build, then the large *Grow* card). Grow card shows the lantern tree (`images.lanternTree`, transparent, never cropped) with a container query: card ≥ 34rem wide → tree fills a `max-w-md` frame and the text sits absolutely in the open space under the branches (`top-[37%] left-[54%]`); narrower → tree above, text below. If the copy grows, re-check it stays clear of the roots |
| 8 | `home/portfolio-14` → `Portfolio14` | Project grid | Masonry `Card`s (`break-inside-avoid`) with `Badge` tags |
| 9 | `home/testimonial-17` → `Testimonial17` | Testimonials | 3 `Card`s, `StarFull` rating, avatar + name `font-semibold` |
| 10 | `home/logo-04` → `Logo4` | Award logos | Compact section, header left + logo grid |
| 11 | `home/logo-06` → `Logo6` | Client logos | Compact, centred `text-h6` title, logo row |
| 12 | `home/contact-03` → `Contact3` | Early access form | `Input`, `Textarea`, `Checkbox`, `Label`, submit `Button` |
| 13 | `home/faq-02` → `Faq2` (`#faq`) | FAQs | Grouped Q&A with `text-h4` group titles, "Still have questions?" + `secondary` button |
| 14 | `home/cta-13` → `Cta13` | Closing CTA | Split title/text, primary + `secondary` button |
| 15 | `layout/footer` → `Footer` | Footer (**scheme-2**) | Newsletter `Input` + `Button size="sm"`, link columns, `text-tiny` legal |

Navbar and Footer render in `src/app/layout.js` for every route; sections 2–14 are in `src/app/page.js` in the order above.

### Building a new page
1. Create the route folder under `src/app/`; the root layout adds Navbar and Footer automatically.
2. Pick the closest section component above, copy it to `src/components/<page>/<name>.jsx`, rename it, and change content only.
3. Keep the section shell, scheme class, header block and rhythm from §6.
4. Use only §3 tokens, §4 type roles, §5 radii, and §7 primitives.
5. Default every new section to `scheme-1`. A page may use `scheme-2` (sage) for one or two sections, following the rules in §3.

---

## 8. Brand and copy

- Always **Hayes & Hare** (ampersand).
- Voice: confident, plain-spoken agency tone. Services: brand strategy → visual identity → UX/UI → full-stack development → technical SEO and maintenance.
- Early access offer: **$300**, **$150 deposit**, balance due on completion. Keep these consistent everywhere.
- **Standard offer wording** (use verbatim in calls to action): "Secure your spot for $300. Pay just a $150 deposit today to lock in your date—the remaining $150 isn't due until we're finished!" In FAQ answers and labels, reuse its phrases ("Pay just a $150 deposit… to lock in your date", "the remaining $150 isn't due until we're finished") and end with a full stop. Avoid older phrasings like "the rest when we finish" or "balance when we finish". Set the full offer sentence one step smaller than intro text: `text-regular` (on `CtaSplit` pass `descriptionClassName="text-regular"`).
- **Package scope** (source of truth: `src/content/terms.js`, mirrored in `services.js` `earlyAccess`): the $300 is a custom website of **up to 8 pages**. The **client provides** their text, logos and photos, and their domain and hosting (or pays separately for those). Logo design, copywriting, photography, extra pages and features are separate quotes. Never describe the $300 as including brand strategy, logo design or copywriting; link "what you provide" to `/terms#what-you-provide`.

---

## 8a. Launch mode (early access site)

`LAUNCH_MODE` in `site-config.js` is **on unless** `NEXT_PUBLIC_LAUNCH_MODE=false`. While it's on:
- Only `launchRoutes` (`/`, `/about`, `/start`, `/terms`) are public. `src/middleware.js` 307-redirects every other page URL to `/`; files and `_next` are untouched.
- The homepage renders only `Header113` and `Cta40`.
- The navbar has the logo, the `launchNav` links ("About") and the gold-underlined "Get early access", with no menu at any size. The footer (`LaunchFooter`) has the logo, the `launchNav` links, Terms and conditions and the copyright. Add launch links to `launchNav` in `site-config.js`, never inline.
- /start, /terms, `ProjectForm` success and not-found link only to launch routes (FAQ becomes terms; "Contact us" is dropped).
- The homepage card **signs people up in place**: it posts the email to Formspree as "Early access sign-up" and swaps the form for a "You're on the list" message, with an optional *Book your spot* link to `/start?email=…` (`ProjectForm` prefills from that). On failure it shows the reason and stays put. It never redirects on its own. Without JS, the form posts straight to Formspree (`formspreeEndpoint`).

Any new link on a launch page must point to a launch route or be gated on `LAUNCH_MODE`. Deployment steps for the owner are in `DEPLOY.md`.

## 9. Known issues

Flag these to the user before changing them:

**Fixed in this project (don't revert):**
- `globals.css` nested the desktop type scale inside `@theme`, which Tailwind v4.1+ rejects (build fails). It now lives in a separate `@layer theme` block after `@theme`.
- The `--color-scheme-*` colours weren't registered in `@theme`, so Tailwind generated **no** `bg-scheme-*` / `text-scheme-*` / `border-scheme-*` classes (black borders, invisible hamburger, missing footer dividers). They're now registered with scheme-1 defaults; `.scheme-2` overrides them per section.
- Logo is a transparent PNG (`public/logo.png`), now the botanical engraved badge.
- Homepage: one `<h1>` (hero), all images local via `@/content/images`, every button links to a real route, button rows wrap (no mobile overflow), the application form is the shared `ProjectForm`, and the Webflow/Relume logos are gone. Client tiles show placeholder client names; award tiles are labelled "Award logo" slots until there are real awards (or remove `Logo4`).

**Open:**

1. **Heading sizes:** DESIGN.md says h1 84px, h2 60px, etc.; `globals.css` scales every heading to 80% (h1 67.2px). Body sizes match. This file follows `globals.css`.
2. **Badge radius:** DESIGN.md says 4px; `--radius-badge` is 6px. This file follows `globals.css`.
3. DESIGN.md's note that neutral "shade-0 is darkest" is backwards, and its `--color-blue-ribbon` example doesn't exist. Ignore both.
4. **Placeholder content to replace before launch** (all in `src/content/`): every case study and its results (`projects.js`), team names/bios/photos (`about.js`), and all stock photos (`images.js`). Published results and people must be real. Confirm the policy answers in `faqs.js` (revisions, file ownership, maintenance terms).
5. `ProjectForm` (/start) and the homepage card (`Cta40`) send to Formspree via `sendForm()` in `src/lib/formspree.js` (env `NEXT_PUBLIC_FORMSPREE_ID`). `ContactForm` and `NewsletterForm` still don't send (`TODO`); wire them the same way before the full site goes live.
6. Social profile URLs and the "Email us" address aren't set (`href: null` in `footerNav`).
7. `Badge` and `CardDescription` use Tailwind's default `text-sm` instead of a system type token. Leave as-is unless asked; use `text-small` in new code.

---

## 10. Done checklist

- [ ] `grep -rnE '#[0-9a-fA-F]{3,8}\b|text-\[[0-9]|rounded-\[|rgb\(' src` returns nothing new.
- [ ] `grep -rn cloudfront.net src` returns nothing.
- [ ] Every section has the scheme from `sitemap.md` (new pages: scheme-1, footer scheme-2).
- [ ] Section shell, header block and spacing follow §6.
- [ ] Fonts load from local woff2.
- [ ] Every nav/footer link in `site-config.js` resolves to an existing route and `#id`; new routes export `metadata`.
- [ ] Checked visually against `homepage/full.png` and the section screenshots at <768, 768–991 and ≥992px.
