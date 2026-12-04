# QA report: website redesign and 3D glamping builder

Date: 4 December 2026. Tested on Windows 10 with Chrome (Playwright, headless, SwiftShader WebGL) against the development server and the production static export.

## 1. Results at a glance

| Check | Result |
| --- | --- |
| Unit tests (`npm test`): spatial engine, rules, pricing, WhatsApp message, share links | **49 / 49 pass** |
| Production build (`npm run build`, static export) | **Pass**, 31 pages |
| Builder end-to-end in Chrome (`npm run qa:builder`), desktop 1440 × 900 | **25 / 25 pass** |
| Same, tablet 768 × 1024 | **25 / 25 pass** |
| Same, mobile 390 × 844 | **25 / 25 pass** |
| Every route, production export, 390 px and 1440 px (`npm run qa:smoke`): HTTP 200, no console errors, one `h1`, canonical tag, no horizontal scroll, every image has alt text | **28 / 28 pass** |
| Builder with WebGL disabled (`npm run qa:no-webgl`) | **Pass**: photo fallback and message shown, controls and summary still work |
| Visual comparison with the reference photos | See §3. Composition matches; several model details are still approximations |

### What the builder test covers

Preset loading, reference code, tent switching (standard ↔ large), adding the extra single bed, the wall-space meter, automatic removal (with notice and undo) when a smaller tent can't hold the selection, blocked lounger additions when the tent is full, throw colour, bouquet type and real/artificial, balloon colour and placement, lamps that need a table, the enquiry being blocked while the arrangement is impossible, confirmed vs. quoted pricing, clicking the bed in the 3D scene to open its step, the WhatsApp link and number, the message content (reference, preset, items, no claim of a confirmed booking, share link), the "not sent yet" status, persistence after reload, the share link in a fresh browser, reset with undo, and a clean console.

## 2. Bugs found by testing and fixed

| Bug | Fix |
| --- | --- |
| Lounger angles made the two loungers overlap in the standard tent | Angles reduced; collision test now covers every preset and a "maxed out" configuration in both tents (also mirrored) |
| Fourth floor pillow touched a folding chair; projector touched a chair; left side table touched a chair | Spots moved; covered by the no-overlap test |
| Extra vases could never use the bedside table, so some valid setups stayed blocked | Bedside table added to their surface preference |
| Balloon strings, fairy-light wire and guy ropes swallowed clicks (three.js picks lines within 1 m) | Decorative lines are no longer pickable; bed click test passes |
| Changing an instanced material (day ↔ evening, balloon colour) drew all instances at the origin as one huge sphere | Instanced meshes now swap materials in place and re-apply matrices on re-creation |
| Interior evening light burned a hard hotspot onto the floor | Moved to the ridge, softer falloff, no shadow |
| Phone `pattern` attribute was invalid in Chrome's `v` regex mode, so phone validation silently never ran (pre-existing in the original booking form) | Escaped for `v` mode in both forms |
| Journal category chips overflowed by 4 px at 390 px | Gutter matched to the new layout |
| Page titles doubled the brand suffix on journal pages | Absolute titles |

## 3. Reference-photo audit

Each preset was rendered from roughly the same viewpoint as its photograph (`npm run qa:compare`). The first-pass images are kept to show what changed.

| Preset | Comparison | First pass |
| --- | --- | --- |
| Red & blush romantic vs `ec-spring.jpg` | ![](qa/compare-ec-spring.jpg) | [first pass](qa/compare-ec-spring-first-pass.jpg) |
| Pink celebration vs `ec-pink.jpg` | ![](qa/compare-ec-pink.jpg) | [first pass](qa/compare-ec-pink-first-pass.jpg) |
| Orange & blue outdoor vs `ec-fall-setup.jpg` | ![](qa/compare-ec-fall-setup.jpg) | [first pass](qa/compare-ec-fall-setup-first-pass.jpg) |
| Red & blush romantic, evening, vs `ec-night.jpg` | ![](qa/compare-ec-night.jpg) | — |

Large tent with the cooking safety zone: [angled](qa/builder-large-tent-safety-zone.jpg), [top-down](qa/builder-large-tent-top.jpg).

### The 12 checks

✅ close match · 🟡 recognisable but approximate · ❌ noticeably different

| # | Check | Result | Notes |
| --- | --- | --- | --- |
| 1 | Tent silhouette and proportions | 🟡 | Air-beam arches, eave beams, rectangular floor, low pitched roof with a front porch overhang are all modelled. The real porch has angled side returns and more fabric slack; ours is cleaner and more box-like. All dimensions are estimates (§5). |
| 2 | Canvas colour and texture | ✅ | Cream polycotton with weave, seams, creases and tan strap-framed grid windows. Roof clear panels as in `ec-details.jpg`. |
| 3 | Entrance proportions | 🟡 | Full-width opening with the front panel rolled at the eave, as in all three photos. The rolled bundle is neater than the real one. |
| 4 | Bed position | ✅ | Raised double air bed against the back-right wall (back-left in the mirrored pink layout), flocked tan base, quilted duvet, throw across the lower third, two rows of pillows. |
| 5 | Recliner position and proportions | 🟡 | Flocked tan seat on a black glossy shell, armrests, head roll and front pad, on the left. In `ec-spring.jpg` the front lounger is angled about 30°. We keep both nearly parallel so they stay inside the verified wall space. They read slightly more upright than the real ones. |
| 6 | Side table positions | ✅ | Black X-frame table between the loungers and the bed with flowers and lamps; outdoor X-table at the front corner with the letter board (right in spring, left in fall). |
| 7 | Outdoor seating | ✅ | Khaki butterfly chairs with black frames flanking the rug; slatted roll-top table at the front-left corner. |
| 8 | Rugs and floor cushions | 🟡 | Layered groundsheet, gingham mat peeking out at the back and shell-rendered shag rug, in the right colours. The real rugs are shaggier and glossier. Floor pillows are propped, but squarer than the real ones. |
| 9 | Balloon arrangements | ✅ | Clusters tied at the front corners (spring), a big roof cluster and hanging clusters (fall, pink), floor scatter (pink). |
| 10 | Flower arrangements | 🟡 | Rose dome in a glass vase, garden bouquets, dried pampas, potted vases and the blossom garland on the front arch. Blooms are simplified spheres, not individual petals. |
| 11 | Lighting | 🟡 | Day: bright, warm and readable. Evening: glowing string lights along the front beam and warm interior. Lamps glow but cast light only on capable devices (low-power mode skips per-lamp lights), so the night scene is a little brighter and flatter than `ec-night.jpg`. |
| 12 | Overall spatial composition | ✅ | In all three presets the arrangement matches the photo: what sits where, inside versus outside, and the order left to right. |

### Known differences to work on

1. Angle the front lounger as in `ec-spring.jpg` once real tent dimensions are known.
2. Add the angled porch side returns and fabric slack to the tent front.
3. Deeper, glossier shag (instanced fibres on capable devices).
4. Puffier floor pillows; floral prints on sleeping pillows (pink setup).
5. Heart cushions sit on the bed in the presets. In `ec-fall-setup.jpg` they are on the lounger.
6. Trees are generic leaf-card canopies, not species-accurate.
7. Models are procedural (built in code), not Blender-made GLB files. Moving the lounger and bed to GLB would raise fidelity further. See the README.

## 4. Reference sources

- **Used:** the three supplied photos (`ec-spring.jpg`, `ec-pink.jpg`, `ec-fall-setup.jpg`) plus the 16 other business photos already in `public/`: `ec-night`, `ec-details`, `ec-group` (two tent sizes), `ec-blue`, `ec-winter`, `ec-lakeside`, `ec-summertime`, `ec-summer`, `ec-proposal`, `ec-valentines`, `ec-valentines-details`, `ec-birthday`, `ec-couples`, `ec-couples-camping`, `ec-romantic-glamping`, `ec-fall`.
- **Not accessible:** both Facebook galleries (`profile.php?id=61579000323473` and `?id=100085536834203`). Automated fetches returned only the page name (JavaScript-rendered) or a "browser not supported" page. No photos from Facebook were used. Someone with a logged-in browser should review them for extra angles, especially of the **large tent** interior, movie-night setups and picnic setups, which our local photos do not show well.
- `ec-summer.jpg` shows a different, pole-style tent with an awning. It is not modelled, because the brief asks for the air tent. Please tell us whether it is still offered.

## 5. Business confirmation

**Confirmed by the business (December 2026)** and updated in the builder data:

- **Measurements** (`data/builder/tents.ts`, `data/builder/inventory.ts`): standard tent 4.0 × 3.0 m, eave 1.8 m, ridge 2.7 m. Large tent 5.2 × 3.8 m, eave 1.9 m, ridge 3.0 m, three bays. Furniture footprints (queen air bed 1.52 × 2.03 m, lounger 0.8 × 1.6 m and so on). The "approx." labels have been removed.
- **Stock seen in the photos**, now tagged "Confirmed": reclining loungers, outdoor X-frame side tables, low tray coffee table, shag rugs and the inside runner, floor pillows, floral garlands, dried flower arrangement, letter board, light-up marquee letters, lanterns, outdoor chair cushions, woven basket, serving tray, heart cushions and cushion prints.
- **Colours**: pink, blush and orange textiles; pink, white and black balloons.
- **Prices**: only the projector & movie night ($30) and small braai ($5) are priced. Everything else shows "Custom quotation required".

**Request only ("Ask us")**, unchanged: Bluetooth speaker, custom birthday cake, and all optional experiences.

**Email**: info@exquisitecamping.co.zw is published on the Contact page, in the footer contact list and in the LocalBusiness structured data.

**Still open**: the exact wording of the Instagram review if it is to be quoted (it is currently summarised and linked). Individual marquee letters remain subject to availability. Mustard, navy and teal accent colours (blankets, rugs) are still tagged "Stock to confirm".

## 6. Not verified

- Real phones (iOS Safari, Android Chrome) and real GPUs. Testing used headless Chrome with software WebGL, which is slower than real devices but does not reproduce mobile GPU limits.
- Sending a real WhatsApp message. The test intercepts the `wa.me` link and checks its content.
- A full screen-reader pass. Semantics, labels, focus handling and keyboard paths were built in and partly tested, but not with NVDA or VoiceOver.
- Lighthouse and Core Web Vitals. The 3D bundle is lazy-loaded only on `/build-your-experience` (about 174 kB gzipped for three.js and the scene); every other page ships about 81–97 kB of JavaScript.
- The GitHub Pages base-path build (`NEXT_PUBLIC_BASE_PATH`). All new links use `next/link` or `asset()`, but the base-path build was not run.

## 7. Design skills

Of the skills named in the brief, only **ui-ux-pro-max** is installed. It was used for the design system, palette and type direction, and for the accessibility, touch and motion checklists. Its suggested "Liquid Glass" style was rejected because the brief rules out glassmorphism. `frontend-design`, `taste-skill`, `impeccable`, `hallmark`, `emil-design-eng` and Vercel's `web-design-guidelines` are **not installed**, so their critique passes did not happen. DESIGN.md follows their published principles (Emil Kowalski's motion guidance, Vercel's interface guidelines) from general knowledge. Installing those skills and running a critique pass is a recommended next step.
