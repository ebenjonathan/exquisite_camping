import { BlogPost, bookingHref, PACKAGES_HREF } from '@/lib/blog-types'

const post: BlogPost = {
  slug: 'plan-a-surprise-proposal-glamping',
  title: 'How to Plan a Surprise Proposal at a Glamping Setup',
  seoTitle: 'How to Plan a Surprise Outdoor Proposal in Harare',
  excerpt:
    'A step-by-step guide to planning a surprise proposal outdoors — timing, keeping it secret, weather back-ups, photos and the details that make the moment.',
  category: 'occasion-inspiration',
  publishedAt: '2026-12-02',
  image: 'ec-proposal',
  keywords: ['proposal setup Harare', 'surprise proposal ideas', 'outdoor proposal Zimbabwe', 'romantic proposal glamping'],
  body: `
An outdoor proposal has something a restaurant can't match: privacy, open sky, golden light and a setting that feels made for the two of you. A glamping setup adds comfort and atmosphere — a styled space to say the words, and somewhere to celebrate afterwards.

Here is how to plan it so the only surprise is the question.

## Step 1: Think about your partner, not the photos

Before anything else, ask yourself what your partner would love.

- Do they enjoy the outdoors, or would they prefer a short, special evening rather than a full night?
- Would they want a **private moment**, or would they love friends and family to be part of it?
- Do they care about **photos and video**? Many people do — and many people want to look their best for them.
- Are there **flowers, colours, songs or foods** that mean something to you both?

The most memorable proposals feel personal, not generic.

## Step 2: Choose the setting and the timing

**Venue.** Choose between a game park setting like [Haka Game Park](/blog/haka-game-park-guide), a lakeside setting like [Lake Chivero and Wingate Powerboat Club](/blog/lake-chivero-wingate-powerboat-club), or a location of your choice (subject to suitability and confirmation).

**Time of day.** Late afternoon into sunset is the classic choice: soft, flattering light for photos, followed by a lantern-lit evening. A night booking lets you continue the celebration after the question.

**Season.** The dry months are the most predictable for an outdoor proposal. If you are proposing during the rainy season (roughly November to March), have a back-up plan — see Step 6.

## Step 3: Book the setup

Our **Proposal Setup ($120)** is designed for exactly this. It includes:

- A styled setup
- Flowers
- Wine
- Snacks

Tell us about any colours, themes or personal touches you would like. If you want the moment captured, ask us about photo and video coverage when you enquire.

You can see all the details on our [packages section](${PACKAGES_HREF}). Remember that venue entrance fees are paid separately.

A 50% deposit confirms your booking, with the balance payable on arrival. Proposal bookings have their own terms: the deposit is fully refundable within 48 hours of making the booking, and non-refundable after that, however far away your date is. So settle on your date before those 48 hours are up. See our [booking information](/policies) for the full terms.

![Bed decorated with a heart of rose petals, a red throw and heart cushions](ec-valentines-details)

## Step 4: Create a believable cover story

The hardest part is often getting your partner there without giving the game away.

- **A "normal" date:** suggest a relaxed afternoon picnic or a night away — glamping is a lovely date in its own right, so it rarely raises suspicion.
- **A birthday or anniversary:** if one is coming up, it is a natural reason for something special.
- **Dress code:** give a reason to dress nicely ("I've booked somewhere nice for photos") so they don't feel underdressed on the day.

Keep the number of people who know small, and make sure everyone involved knows not to post anything online.

## Step 5: Plan the moment itself

- **Decide when you will ask** — on arrival, at sunset, or after dinner?
- **Know what you will say.** You don't need a script, but have a few key thoughts ready.
- **Keep the ring safe.** Carry it somewhere secure, not in a loose pocket — outdoors, a dropped ring in grass is a real risk.
- **Coordinate with us on WhatsApp** about arrival times and where your partner should walk in from, so the reveal works.
- **If a photographer is involved,** agree a signal and where they will be positioned.

## Step 6: Have a weather plan

Outdoor plans need a fallback, especially in the rainy season. Afternoon thunderstorms are common between November and March.

- Check the forecast in the days before.
- Know our weather policy: if severe weather (heavy rain, lightning or a Zimbabwe Met Office storm warning) is forecast within 24 hours of your booking, you get a free reschedule to any available date within 30 days. If you choose to go ahead despite warnings, no refund is issued.
- Have a "plan B" moment ready: inside the tent, under a cover, or on a different day.

## Step 7: Plan the celebration afterwards

Once they say yes, the evening is yours. Think about:

- A celebratory toast (wine is included in the Proposal Setup)
- A surprise call or video call with family
- Dinner — a braai, a packed meal or something arranged in advance
- A **movie night** with our projector add-on
- Staying the night to wake up engaged under canvas

## Proposal planning checklist

1. Setup booked and date confirmed
2. Venue entrance fees budgeted
3. Cover story agreed and the circle of secrecy kept small
4. Ring secured
5. Photographer or photo/video arrangements confirmed
6. Weather back-up plan
7. Outfit and dress-code reason sorted
8. Celebration plan for afterwards
`,
  cta: {
    heading: 'Plan your proposal with us',
    text: 'Tell us your date, venue and any personal touches. We will help with the setup so you can focus on the question.',
    primary: {
      label: 'Plan Your Special Occasion',
      href: bookingHref({ package: 'proposal-setup', occasion: 'Marriage proposal' }),
    },
    secondary: { label: 'Explore Our Packages', href: PACKAGES_HREF },
  },
}

export default post
