import { BlogPost, bookingHref, PRICING_HREF } from '@/lib/blog-types'

const post: BlogPost = {
  slug: 'lake-chivero-wingate-powerboat-club',
  title: 'Lake Chivero and the Wingate Powerboat Club Experience',
  seoTitle: 'Lake Chivero & Wingate Powerboat Club: Outdoor Guide',
  excerpt:
    'A lakeside alternative to the game park: what to expect from an outdoor setup at Wingate Powerboat Club on Lake Chivero, including canoeing and horse riding.',
  category: 'location-spotlights',
  publishedAt: '2026-12-02',
  image: 'ec-lakeside',
  keywords: ['Lake Chivero', 'Wingate Powerboat Club', 'lakeside picnic Harare', 'canoeing Lake Chivero'],
  body: `
If your idea of the perfect outdoor day involves open water, Lake Chivero is worth considering. Southwest of Harare, the lake is one of the city's best-known outdoor escapes, and the **Wingate Powerboat Club** is one of the venues where we arrange outdoor setups and outings.

## Why choose a lakeside setup?

A lakeside setting offers a different atmosphere to a game park. Expect wide views over the water, a breeze off the lake, and a backdrop that works beautifully for photos, picnics and relaxed afternoons. It is a good fit for:

- **Day picnics and celebrations** with family or friends
- **Couples** who want a scenic setting for a date or anniversary
- **Groups** looking for a setup with activities on hand

## Activities at the venue

Wingate Powerboat Club offers activities that you can combine with your setup. The prices we have been given are:

- **Canoeing:** $20 for 3 people
- **Horse riding:** $20 per adult

These are **venue activities**, not part of an Exquisite Camping package. Availability, payment arrangements and any venue charges should be confirmed before your booking — tell us which activities you are interested in when you enquire, and we will help you check. You can see how activity costs sit alongside package prices on our [pricing breakdown](${PRICING_HREF}).

## Safety near the water

Lakes are beautiful, but they deserve respect:

- **Follow venue guidance** on where and when you can go on or near the water.
- **Wear a life jacket** for canoeing and any water activity.
- **Do not swim** unless the venue tells you it is safe to do so. Bilharzia (schistosomiasis) is a known risk in many freshwater bodies in the region, and other hazards may not be visible from the shore.
- **Keep a close eye on children** near the water at all times.
- **Avoid the water during storms** — if you hear thunder, head for proper shelter.

## Planning your day

1. **Decide on the occasion and group size** — this determines which package and how many tents or seating areas you need.
2. **Choose day or night** — see our [day vs night guide](/blog/day-vs-night-booking) for help.
3. **List the activities you want**, so we can check availability with the venue.
4. **Budget separately** for your package, extras and venue activities.
5. **Pack for sun and wind** — hats, sunscreen, sunglasses and a light layer for when the breeze picks up.

## What to bring for a lakeside outing

- Sunscreen, hats and sunglasses — the reflection off the water intensifies the sun
- A light windproof layer
- Plenty of drinking water
- A change of clothes if you are canoeing
- A dry bag or waterproof pouch for your phone
- Insect repellent for the evening
- Wet wipes and hand sanitiser

## Combining it with a celebration

A lakeside setting is a natural fit for occasions. An anniversary setup by the water, a birthday picnic with a canoe outing, or a family day with horse riding for the adults can all be arranged — subject to venue availability and confirmation. Tell us what you are celebrating and we will plan around it.
`,
  cta: {
    heading: 'Plan a lakeside day at Wingate',
    text: 'Share your date, group size and the activities you would like, and we will confirm the setup and availability.',
    primary: { label: 'Plan Your Visit', href: bookingHref() },
    secondary: { label: 'See Full Pricing', href: PRICING_HREF },
  },
}

export default post
