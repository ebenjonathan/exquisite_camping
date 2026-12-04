# Exquisite Camping ZW: Design System

This is the visual and interaction language for the Exquisite Camping website and the 3D glamping builder. Read it before adding a page or component. Tokens live in `tailwind.config.ts` and `app/globals.css`. This document explains how to use them.

## 1. Art direction: "Canvas & Ember"

The brand's real product is a cream canvas air tent, styled with warm textiles and set up under Zimbabwean trees. The site borrows its look from that product, not from generic "luxury travel" templates.

- **Canvas.** Warm off-white grounds that match the tent fabric. Never pure white page backgrounds.
- **Bush.** A deep, desaturated green taken from the tree canopy and groundsheets. Used for dark surfaces and the footer.
- **Ember.** The burnt red-orange of the balloons, roses and throws in the business photos. It is the only action colour.
- **Earth.** Brown and clay tones from the shag rugs and woven baskets, used sparingly for texture and rules.

Photography does the heavy lifting. Layouts are editorial: large photos, generous margins, serif headlines, thin rules and numbered lists instead of icon-card grids.

### What we avoid

- Rows of identical rounded cards with an icon on top.
- Gradients used as decoration, glassmorphism, neon glows or floating blobs.
- Stock photography or AI-generated imagery. Every photo is a real Exquisite Camping setup (see `lib/photos.ts`).
- Emoji used as icons.
- Animating everything. Motion has to explain something: a change of state, a reveal of content, or the result of an action.

## 2. Colour tokens

All colours are Tailwind theme colours. Use the semantic names, not hex values, in components.

| Token | Hex | Use |
| --- | --- | --- |
| `canvas-50` | `#FBF8F2` | Page background |
| `canvas-100` | `#F4EDE1` | Alternate section background, inputs on dark |
| `canvas-200` | `#E9DCC6` | Tent canvas colour, image placeholders, subtle fills |
| `canvas-300` | `#D8C5A4` | Borders on canvas-100, decorative rules |
| `ink-900` | `#1C1F17` | Primary text, headings |
| `ink-700` | `#3A3F33` | Body text on light grounds |
| `ink-500` | `#5E6352` | Secondary text, captions (5.7:1 on canvas-50) |
| `ink-300` | `#9A9C8E` | Disabled text, placeholders (decorative only, not for body text) |
| `bush-900` | `#17241B` | Footer, darkest surfaces |
| `bush-800` | `#22352A` | Dark sections, dark buttons |
| `bush-600` | `#3D5743` | Hover for dark buttons, focus accents on dark |
| `bush-100` | `#E3E9DF` | Confirmed / positive tags |
| `ember-700` | `#8C3518` | Pressed state for primary actions |
| `ember-600` | `#A8411F` | Primary action colour (white text = 5.9:1) |
| `ember-500` | `#C4562D` | Highlights on dark grounds, illustrations |
| `ember-100` | `#F7E3D7` | Ember tint for notices and selected states |
| `earth-600` | `#7A5B3E` | Rules, small labels, woven-texture accents |
| `line` | `#E3D8C5` | Default border and divider on canvas-50 |

**Contrast rules**

- Body text is `ink-700` or darker on light grounds, and `canvas-100` on dark grounds.
- `ember-600` passes AA for white text on buttons and for ember text at 16px or larger on `canvas-50`.
- Status is never shown by colour alone. Availability tags always carry a text label ("Confirmed", "Stock to confirm", "Ask us").

## 3. Typography

| Role | Family | Notes |
| --- | --- | --- |
| Display and headings | **Fraunces** (variable, `--font-display`) | Soft optical sizes. Weight 400–600. Slight negative tracking on large sizes. Italic for occasional emphasis. |
| Body and UI | **Manrope** (variable, `--font-sans`) | Weight 400 body, 600 labels and buttons, 700 sparingly. |

Both are loaded with `next/font/google` in `app/layout.tsx`, so they are self-hosted with `font-display: swap`.

### Scale

Use the utility classes in `app/globals.css`. Sizes are fluid with `clamp()` so they scale between phone and desktop without breakpoint jumps.

| Class | Size (mobile → desktop) | Line height | Use |
| --- | --- | --- | --- |
| `t-display` | 44 → 88px | 0.98 | Home hero only |
| `t-h1` | 36 → 64px | 1.05 | Page titles |
| `t-h2` | 30 → 48px | 1.1 | Section titles |
| `t-h3` | 22 → 28px | 1.2 | Sub-sections, package names |
| `t-h4` | 18 → 20px | 1.3 | Small headings (sans, semibold) |
| `t-lead` | 18 → 21px | 1.6 | Intro paragraphs |
| `t-body` | 16px | 1.65 | Default body |
| `t-small` | 14px | 1.5 | Captions, helper text |
| `t-eyebrow` | 12px, 0.16em tracking, uppercase, semibold | 1.2 | Section labels above headings |

Body copy is capped at about 68 characters (`max-w-prose` or `max-w-[34rem]`). Prices use `tabular-nums`.

The older template classes (`regular-16`, `bold-40` and so on) are still defined for the blog components. New work uses the `t-*` classes.

## 4. Spacing and layout

- 4px base unit. Use the Tailwind spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128).
- Section rhythm: `py-20` on mobile and `py-28`/`py-32` on desktop (the `section-y` utility).
- Content container: `shell` utility. Max width 1320px, side gutters 20px (mobile), 32px (md), 56px (xl).
- Long-form reading pages (journal, policies) use a 720px column.
- Grids are asymmetric where possible (for example 5/7 or 4/8 splits) to avoid the template look.

### Breakpoints

| Name | Min width | Typical device |
| --- | --- | --- |
| `xs` | 400px | Large phones |
| `sm` | 640px | Phones in landscape |
| `md` | 768px | Tablets in portrait |
| `lg` | 1024px | Tablets in landscape, small laptops. The builder switches to split screen here |
| `xl` | 1280px | Laptops. Full desktop navigation appears here |
| `2xl` | 1536px | Large desktops |

Test at 375, 768, 1024 and 1440 pixels wide. No horizontal scrolling at any width.

## 5. Components

| Component | File | Notes |
| --- | --- | --- |
| Button | `components/ui/Button.tsx` | `Button` and `ButtonLink`. Variants: `primary` (ember), `dark` (bush), `outline`, `ghost`, `light` (for dark grounds). Sizes `md` (44px) and `lg` (52px). `ButtonLink` uses `next/link` for internal routes. |
| Section heading | `components/ui/bits.tsx` → `SectionHeading` | Eyebrow + heading + optional lead, left-aligned by default |
| Page header | `components/ui/bits.tsx` → `PageHeader` | Breadcrumbs, eyebrow, `h1` and lead for inner pages |
| Breadcrumbs | `components/ui/bits.tsx` → `Breadcrumbs` | Visible trail plus `BreadcrumbList` JSON-LD |
| Tag | `components/ui/bits.tsx` → `Tag` | Availability labels (Confirmed / Stock to confirm / Ask us) and prices |
| CTA band | `components/ui/bits.tsx` → `CtaBand` | Closing call to action at the end of pages |
| Reveal | `components/ui/Reveal.tsx` | One-shot fade-and-rise on scroll. Off with `prefers-reduced-motion` and for content already in view |
| Icons | `components/ui/Icons.tsx` | Inline SVG icon set (see §6) |
| Photo | `components/Photo.tsx` | Responsive business photo with `srcset` |
| Builder controls | `components/builder/controls.tsx` | Item rows, steppers, swatches, segmented choices, capacity meter |

### Buttons

- Radius: `rounded-full` for buttons, chips and tags. Everything else uses small radii (`rounded-sm` 4px, `rounded-md` 8px) or none.
- One primary (ember) button per view. Secondary actions use `outline` or `ghost`.
- Minimum height 44px. Visible focus ring: 2px `ember-600` with a 2px offset (`focus-ring` utility).
- Hover darkens the background (150ms). Press scales to 0.98.

### Forms

- Labels sit above fields, always visible. Required fields end with `*`.
- Fields are 48px high, `rounded-md`, 1px `line` border, white background, `ember-600` focus ring.
- Helper text sits under the field in `t-small ink-500`. Errors use `role="alert"` under the field.
- Choice groups (day/night, colours) are real radio or checkbox inputs, styled as chips or swatches.
- Use `type="tel"`, `type="date"` and `autocomplete` attributes.

### Cards (used sparingly)

When a card is needed (packages, gallery tiles), use a flat surface: `bg-white` or `bg-canvas-100`, 1px `line` border, `rounded-md`, no drop shadow. Shadows are reserved for floating UI (menus, the mobile builder sheet): `shadow-float`.

## 6. Iconography

- Inline SVG icons from `components/ui/Icons.tsx`. They are drawn on a 24px grid with a 1.5px stroke, round caps and joins, in `currentColor`.
- Icons support text. They never replace it, apart from universally understood controls (close, menu, arrows), and those have an `aria-label`.
- Brand logos (WhatsApp, Instagram, Facebook) use their official shapes.

## 7. Photography treatment

- Only genuine Exquisite Camping photographs, registered in `lib/photos.ts` with alt text and a focal point.
- No filters, duotones or heavy overlays. Where text sits on a photo, use a bottom-up scrim (`from-ink-900/70` to transparent) only behind the text area.
- Prefer portrait crops for setups (the tent interiors read better tall) and wide crops for environment shots.
- Captions are factual: what the setup is, never an invented venue or customer.
- Lazy-load everything below the fold. Declare width and height to avoid layout shift.

## 8. Motion

| Token | Value | Use |
| --- | --- | --- |
| `--dur-fast` | 150ms | Hover, press, colour changes |
| `--dur-base` | 240ms | Menus, chips, step changes |
| `--dur-slow` | 420ms | Section reveals, image reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Entering elements |
| `--ease-in` | `cubic-bezier(0.55, 0, 1, 0.45)` | Exiting elements (use about 70% of the enter duration) |

Principles (after Emil Kowalski's design-engineering guidance):

1. **Motion explains.** A reveal shows that content arrived. A step transition shows direction. The 3D camera eases to a new view, so the customer keeps their bearings.
2. **Fast by default.** UI feedback finishes in under 250ms. Nothing blocks input while it animates.
3. **Transform and opacity only.** Never animate width, height or top/left.
4. **One moving thing per view.** Scroll reveals run once, with a 40ms stagger at most.
5. **Respect reduced motion.** `prefers-reduced-motion: reduce` turns off reveals, the camera tween and auto-rotation, and changes them to instant cuts.

## 9. The 3D builder

- Split screen from `lg` up: the 3D scene on the left (sticky) and configuration steps on the right.
- On mobile the scene sits at the top (about 46% of the viewport height). Steps appear one at a time below it, with a fixed bottom bar for Back, Next and the summary.
- Scene background: warm sky fading to the woodland ground, matching the business photos. No HDR environment downloads.
- The scene, its controls and the summary use the same tokens as the rest of the site.
- Items that are seen in photos but not confirmed as stock are labelled "Stock to confirm". Optional ideas are labelled "Ask us". Prices appear only where the business has confirmed them. Everything else says "Custom quotation required".

## 10. Conventions

- Content and business rules live in `constants/`, `data/` and `lib/`. Components do not hard-code prices, policies or inventory.
- Every page sets `metadata` (title, description, canonical, Open Graph) and renders breadcrumbs, apart from the home page.
- Every route is listed in `app/sitemap.ts`.
- Internal links use `next/link`. Plain `<a>`, `<img>` and CSS URLs go through `asset()` for the base path.
- Copy uses UK English, sentence case for headings, and no unverifiable claims (see `content/exquisite-camping-website-content.md`, section 16).
