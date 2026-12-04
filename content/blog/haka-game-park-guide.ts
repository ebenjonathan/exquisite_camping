import { BOOKING_TIMES } from '@/constants'
import { BlogPost, bookingHref, PRICING_HREF } from '@/lib/blog-types'

const post: BlogPost = {
  slug: 'haka-game-park-guide',
  title: 'A Guide to Haka Game Park: What to Expect',
  seoTitle: 'Haka Game Park Glamping Guide: What to Expect',
  excerpt:
    'Planning a glamping night at Haka Game Park in Msasa? Here is what to expect — from entrance fees and game drives to facilities and what to pack.',
  category: 'location-spotlights',
  publishedAt: '2026-12-02',
  image: 'ec-fall',
  keywords: ['Haka Game Park', 'Haka Game Park glamping', 'Haka Park entrance fees', 'game park Harare'],
  body: `
Haka Game Park in Msasa is our featured glamping location — an outdoor escape you can reach without leaving Harare. If you are planning a setup there, this guide explains how a visit works, what you pay for, and how to prepare.

## Who does what

It helps to know from the start that there are two separate operations involved:

- **Exquisite Camping** provides your glamping setup — the tent, bedding, lighting, furniture and any package inclusions — and handles setup and breakdown.
- **Haka Game Park** is the venue. It is a separate operation, with its own entrance fees, rules and staff.

An Exquisite Camping team member is on call during all active bookings. For anything related to your setup, contact us directly on WhatsApp rather than park staff.

## Entrance fees

Park entrance is paid separately from your Exquisite Camping package. The indicative fees we have been given are:

- **Adult day entrance:** $10 per person
- **Adult night entrance:** $15 per person
- **Child entrance:** $8 per child

These fees are set by the park and may change, so please treat them as a guide. When budgeting, remember to multiply by the number of guests in your group. You can see how all the costs fit together on our [pricing breakdown](${PRICING_HREF}).

## Game drives

Game drives at Haka Game Park are currently included in the park entrance. Arrangements can change, so check the current details for your visit — and ask about timing so you can plan your drive around settling into your setup.

## Facilities

Facilities at outdoor venues can be limited and may change, and **bathroom and shower facilities may not be available at the setup location**. Please ask us about current facilities before booking, and pack as if you need to be self-sufficient:

- Wet wipes and hand sanitiser
- Toilet paper or tissues
- A small towel
- Plenty of drinking water

## What a glamping night here can look like

Every booking is different, but a typical night booking runs something like this:

1. **Afternoon:** arrive at the park, pay entrance, and find your setup ready.
2. **Late afternoon:** settle in, explore, or head out on a game drive.
3. **Sunset:** the best time of day to be outdoors — have a camera ready.
4. **Evening:** braai (if you have added one — bring your own charcoal), play board games or watch a movie if you have added our projector.
5. **Night:** the sounds of the bush, a proper bed and a sky full of stars.
6. **Morning:** coffee, breakfast and a slow start before check-out.

For a night booking, the setup is ready by 3:00 PM and check-out is by 10:00 AM the next day (arrival before 3:00 PM is not guaranteed unless arranged in advance). Day bookings run ${BOOKING_TIMES.day.hours}.

![An example of an Exquisite Camping glamping setup, with a made bed, lounger and table](ec-winter)

## Who it suits

Being close to the city makes Haka Game Park a convenient choice for:

- **Couples** looking for a romantic night away without a long drive
- **Families** wanting an outdoor experience close to home
- **Friends and small groups** celebrating a birthday or simply getting away

## Tips for your visit

- **Arrive in daylight** so you can settle in comfortably.
- **Bring warm layers** — evenings can be cool, and winter nights cold.
- **Pack a torch** for moving around after dark.
- **Respect the wildlife** — never feed animals and follow park rules.
- **Budget for entrance fees** for every guest, separately from your package.
- **Keep our WhatsApp number handy** for any setup-related questions.

For a full list, see our guide on [what to pack for a glamping night](/blog/what-to-pack-for-a-glamping-night-in-harare).
`,
  cta: {
    heading: 'Plan your glamping night at Haka Game Park',
    text: 'Tell us your date and group size and we will confirm availability, your setup and what to expect at the park.',
    primary: { label: 'Plan Your Visit', href: bookingHref({ package: 'basic-glamping' }) },
    secondary: { label: 'See Full Pricing', href: PRICING_HREF },
  },
}

export default post
