# Exquisite Camping ZW

Website for Exquisite Camping ZW, a glamping and outdoor experiences business in Harare, Zimbabwe. They set up styled tents, picnics and occasion setups (birthdays, anniversaries, proposals, group and corporate outings) at partner venues such as Haka Game Park and Wingate Powerboat Club, or at a customer's own location.

The site answers the questions customers ask before booking (what's included, how much it costs, where it happens, what the terms are), lets them design their own setup in 3D, and turns that interest into a WhatsApp enquiry. There is no online payment or booking system. Bookings are confirmed by the business over WhatsApp.

Live site: <https://ebenjonathan.github.io/exquisite-camping-zw/>

- Design system: [DESIGN.md](DESIGN.md)
- QA report and visual comparison with the business photos: [docs/QA-REPORT.md](docs/QA-REPORT.md)

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: photographic hero, how it works, experiences, packages, 3D builder preview, gallery, locations, a guest review summary |
| `/experiences` | The eight kinds of experience, each linked to its packages, photos and (where available) a 3D preset |
| `/packages` | All nine packages with inclusions and prices, plus the pricing breakdown (`#pricing`): package, extras, venue entrance, venue activities |
| `/build-your-experience` | The 3D glamping builder |
| `/locations` | Partner venues with indicative venue fees and activities, and custom locations |
| `/gallery` | Real business photos, filterable by category (`?category=birthdays`), with a lightbox |
| `/about` | Business story and what guests can expect |
| `/blog` | Journal: 10 articles in 4 categories (`/blog/category/<key>`, `/blog/<slug>`) |
| `/faqs` | Questions and answers (with `FAQPage` structured data) |
| `/book` | Booking enquiry form that opens WhatsApp. Pre-fills from `?package=<id>&occasion=<occasion>` |
| `/policies` | Booking times, deposit, cancellations, weather, venue fees, support |
| `/contact` | WhatsApp, phone, socials and booking hours |

## The 3D glamping builder

Customers start from one of three presets based on real setups (or a basic setup), change anything across 11 steps, see it in 3D, and send the full configuration to the business on WhatsApp with a reference code.

**What it models.** The business's actual tent is an **inflatable air-beam canvas tent** (cream canvas over thick inflatable beams, rectangular floor, low pitched roof, front panel that rolls up to the eave, grid windows with tan straps), not a bell tent. The furniture is what the photos show: a raised double air bed, **flocked inflatable reclining loungers** with black bases, khaki butterfly chairs, black X-frame tables, a black tray coffee table, a slatted roll-top table, shag rugs, floor pillows, woven baskets, letter boards, garlands, balloons, mushroom lamps and lanterns.

### Features

- Standard and large tent with their own proportions, bays and windows.
- 11 steps: tent, beds (with a bed-left / bed-right layout), bedding and colours, seating and furniture, rugs, flowers and decorations, balloons and lighting, comfort, entertainment, treats, optional experiences. A final review step follows.
- Live 3D updates for every selection: colours, prints, quantities, balloon placements, letter-board text and light-up letters.
- Camera: orbit, zoom, pan; angled, front, side, inside and top-down (roof hidden) views; reset. Day/evening, front open/closed and trees on/off toggles.
- Click any object in the scene to jump to its step.
- Spatial rules: furniture never overlaps or floats; beds, loungers and the bedside table share the back wall (shown as a meter); lamps and other table items need a free table; the entrance stays clear; the gas cooker and braai go in a separate safety zone at least 3 m from the tent and 1.5 m from seating. Impossible choices are disabled with a reason.
- Live summary, availability tags (Confirmed / Stock to confirm / Ask us), prices only where the business has published one, otherwise "Custom quotation required".
- Enquiry form (name, WhatsApp, date, day/night, guests, venue, occasion, notes) that opens WhatsApp to +263 77 962 9600 with the whole setup, the preset name, the reference code and a share link. It never claims the booking is confirmed.
- Saved on the device, shareable link (`#c=…`), downloadable image, reset with undo.
- Falls back to a photo with working controls when WebGL is unavailable. Low-power mode on phones and low-core devices.

### Architecture

```text
data/builder/
  inventory.ts      Every selectable item: id, name, step, description, 3D model, placement zone,
                    colours, max quantity, availability, price, group, requirements, footprint
  colours.ts        Colours (confirmed vs photo-observed), duvets, cushion prints, rugs, garlands
  tents.ts          Tent dimensions and features (confirmed) and clearances
  presets.ts        The three photo-referenced presets
lib/builder/
  config.ts         The serialisable configuration and sanitising
  layout.ts         Spatial engine: config -> placed objects, surfaces, issues (pure, unit-tested)
  rules.ts          What can be added (limits and reasons), tent switching, group/requirement logic
  summary.ts        Summary, pricing, reference code, share-link encoding, WhatsApp message
components/builder/
  BuilderApp.tsx    Page state, steps, presets, persistence, sharing
  Steps.tsx         Step content, driven by the inventory
  SceneViewport.tsx Lazy-loads the 3D scene, WebGL detection, toolbar, fallback
  scene/            React Three Fiber scene: Tent, Furniture, Decor, Environment, textures, geometry
```

The 3D models are procedural three.js geometry with procedural canvas textures, built in code from the reference photos. There are no downloads of models, HDRIs or images. Swapping a component in `components/builder/scene/` for a Blender-made GLB is possible without touching the inventory or rules.

**Updating the inventory.** Change `data/builder/inventory.ts`:

- Confirm an item: set `availability: 'confirmed'`.
- Add a price: `price: { amount: 25, unit: 'per booking' }`. It then appears in the summary and message.
- Change stock: `maxQty`. The spatial rules still cap what physically fits.
- Add a request-only idea: add an item with `step: 'extras'`, `placement: 'none'`.
- Confirm colours: move ids from the `*_OBSERVED` to the `*_CONFIRMED` lists in `colours.ts`.
- Correct tent sizes: edit `data/builder/tents.ts`. The model, rules and capacity meter all follow.

A new item with a new 3D model needs a component in `components/builder/scene/` and a case in `PlacedModel` (`Scene.tsx`). A new placement spot needs a few lines in `layout.ts`. Run `npm test` afterwards: the tests check every preset and a maxed-out configuration for overlaps, wall and entrance clearance, floating objects and safety distances.

**Confirmed data.** The business confirmed the tent and furniture dimensions, the stock seen in the photos, the pink, blush and orange textiles, the pink, white and black balloons, and the published prices (December 2026). Only the projector ($30) and braai ($5) carry a price; everything else shows "Custom quotation required". See [docs/QA-REPORT.md](docs/QA-REPORT.md) §5.

## Rest of the site (unchanged business logic)

- **Packages and pricing**: nine packages and the separate breakdown of extras, venue entrance fees and venue activities, all from `constants/index.ts`.
- **Booking enquiry form** on `/book`: same fields, WhatsApp message and pre-fill as before; shows the booking times and the deposit and cancellation terms (with the separate proposal/birthday terms) before sending.
- **Booking policies**: one source of truth in `constants/index.ts`, reused by `/policies`, the booking form, FAQs and the journal.
- **WhatsApp everywhere**: floating button on every page except the builder (which has its own), plus package, support and general enquiry links.
- **SEO**: per-page titles, descriptions, canonical URLs and Open Graph; `LocalBusiness`, `BreadcrumbList`, `FAQPage`, `OfferCatalog` and `BlogPosting` structured data; `sitemap.xml` listing every route; `robots.txt`.
- **Photography**: only genuine business photos (`lib/photos.ts`), served at two sizes with `srcset`.

## Tech stack

- [Next.js 13.5](https://nextjs.org/) (App Router), exported as a static site
- React 18, TypeScript 5, Tailwind CSS 3
- [three.js](https://threejs.org/) 0.170 with [React Three Fiber](https://r3f.docs.pmnd.rs/) 8 and drei 9 (builder only, lazy-loaded)
- Fonts: Fraunces and Manrope via `next/font` (self-hosted at build time)
- Dev: `tsx` for unit tests, `playwright-core` for browser QA (uses your installed Chrome)

There is no database, CMS, analytics or third-party API.

## Getting started

You need Node.js 18 or later and npm.

```bash
git clone https://github.com/ebenjonathan/exquisite-camping-zw.git
cd exquisite-camping-zw
npm install
npm run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

`.npmrc` sets `legacy-peer-deps=true`. React Three Fiber lists optional Expo peers that npm's resolver otherwise rejects. Keep it, or `npm ci` will fail in CI.

## Environment variables

Nothing is needed for local development. Two optional variables control where the site thinks it lives. Both are read at build time.

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | empty | Sub-path the site is served from, e.g. `/exquisite-camping-zw` on GitHub Pages. Leave empty for a root domain. |
| `NEXT_PUBLIC_SITE_URL` | `https://www.exquisitecamping.co.zw` | Public URL including any base path. Used for canonical URLs, Open Graph tags, the sitemap and robots.txt. |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server on port 3000 |
| `npm run build` | Builds and exports static HTML to `out/` |
| `npm test` | Unit tests for the spatial engine, rules, pricing, message and share links |
| `npm run qa:serve` | Serves `out/` on port 3200 with clean URLs |
| `npm run qa:smoke` | Checks every route of the served export at 390 px and 1440 px (needs `qa:serve`) |
| `npm run qa:no-webgl` | Checks the builder's no-WebGL fallback (needs `qa:serve`) |
| `npm run qa:builder` | End-to-end builder test (needs `next dev -p 3100`; pass a width and height to test other screens, e.g. `node scripts/qa/builder-functional.mjs http://localhost:3100 390 844`) |
| `npm run qa:compare` | Renders each preset from its photo's viewpoint and writes side-by-side comparisons to `docs/qa/` (needs `next dev -p 3100`) |

The `qa:builder` and `qa:compare` scripts use two development-only hooks (`window.__ecSetView`, `window.__ecProject`) to set the camera and find objects on screen. They are not active in production builds. QA scripts need Google Chrome installed.

## Deployment

The site is a static export (`output: 'export'` in `next.config.js`), so `npm run build` produces a plain `out/` folder.

### GitHub Pages (current)

Every push to `main` runs `.github/workflows/deploy-pages.yml`, which builds with `NEXT_PUBLIC_BASE_PATH=/exquisite-camping-zw` and the matching site URL, then deploys `out/` to GitHub Pages. In the repository settings, Pages must be set to deploy from **GitHub Actions**.

To test a GitHub Pages build locally, in PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH='/exquisite-camping-zw'
$env:NEXT_PUBLIC_SITE_URL='https://ebenjonathan.github.io/exquisite-camping-zw'
npm run build
```

Then serve `out/` under `/exquisite-camping-zw/`.

### Moving to the real domain

Add the domain in the GitHub Pages settings, or deploy `out/` to another static host. For a root domain, build with `NEXT_PUBLIC_BASE_PATH` empty and `NEXT_PUBLIC_SITE_URL=https://www.exquisitecamping.co.zw`. Pages are exported as files like `out/blog/haka-game-park-guide.html`. GitHub Pages, Netlify, Vercel and Cloudflare Pages serve them at clean URLs; plain Apache or Nginx needs a rewrite rule or `trailingSlash: true`.

## Project notes

- **Static export only applies to production builds.** In Next 13.5, dev mode with export enabled wrongly reports the dynamic blog routes as missing `generateStaticParams()`.
- **Windows path casing.** Run `npm run build` from a path with an uppercase drive letter (`C:\...`). Next 13.5 fails to find the dynamic blog routes with a lowercase `c:\`.
- **Base path.** `next/link` adds the base path automatically. Plain `<a>`, `<img>` and CSS URLs must go through `asset()` from `lib/site.ts`.
- **Images are not optimised at build time.** Photos are served from pre-resized copies in `public/photos/` (`-800.jpg` and `-1600.jpg`) through the `Photo` component. To add a photo, put the original in `public/`, create both sizes, register it in `lib/photos.ts`, and add it to `GALLERY` in `data/site.ts` if it should appear in the gallery.
- **`public/builder-preview.jpg`** is a real render from the builder, used on the home page. Regenerate it with `scripts/qa/capture-preview.mjs` after model changes.
- **Booking policies live in one place** (`constants/index.ts`). Proposal and birthday bookings use separate cancellation terms, controlled by `SPECIAL_TERMS_PACKAGE_IDS`. No rule has been invented for situations the business hasn't defined.
- **Journal articles** are TypeScript files in `content/blog/`, registered in `lib/blog.ts`, rendered by `components/blog/ArticleBody.tsx`. Booking links in articles use `bookingHref()` from `lib/blog-types.ts`, which points to `/book`.
- **Venue details are third-party** and shown as indicative. Waters Edge Resort's ~$80 per person is indicative until confirmed.
- **Photo locations aren't confirmed**, so captions and alt text describe the setup without naming a venue.
- **Reviews.** The only public review (Instagram) is summarised and linked, not quoted, until the business confirms permission. No testimonials are invented.
- **Contact email** stays unpublished until the business confirms which address is monitored. Set `BUSINESS.email` in `constants/index.ts` and it appears in the footer and on `/contact`.
- **Logo files.** `logo-inverse-208x46.png` (dark tagline) is for light backgrounds; `logo-default-208x46.png` is for dark backgrounds. A larger or SVG logo would look sharper in the header.
