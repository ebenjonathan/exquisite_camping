import { WEATHER_POLICY } from '@/constants'
import { BlogPost, bookingHref, PACKAGES_HREF } from '@/lib/blog-types'

const post: BlogPost = {
  slug: 'camping-in-the-rainy-season',
  title: 'Camping in the Rainy Season: What You Need to Know',
  seoTitle: 'Camping in the Rainy Season in Zimbabwe: What to Know',
  excerpt:
    "Planning an outdoor experience between November and March? How to read the weather, stay safe in thunderstorms, pack properly and keep your plans flexible.",
  category: 'seasonal',
  publishedAt: '2026-12-02',
  image: 'ec-valentines',
  keywords: ['rainy season camping Zimbabwe', 'camping in the rain', 'thunderstorm safety camping', 'outdoor experiences rainy season'],
  body: `
Zimbabwe's rainy season runs roughly from **November to March**. It is a beautiful time to be outdoors — the landscape turns green, the air feels fresh and many mornings are clear and bright. But it also brings heavy downpours and thunderstorms, so a little extra planning goes a long way.

## What the weather is usually like

Rain in the rainy season often arrives as **afternoon or evening thunderstorms** after a warm, humid day. Storms can build quickly, bring heavy rain and lightning, and then clear. Some days are dry; some see longer periods of rain.

That pattern has a practical consequence: **mornings and early afternoons are often the most dependable** part of the day.

## Planning your booking

- **Stay flexible.** If you can, choose a date you are able to move. For fixed occasions such as anniversaries, have a back-up plan.
- **Consider a day booking.** If storms are a concern, a daytime picnic or celebration avoids the evening hours when storms are often most active. See our [day vs night guide](/blog/day-vs-night-booking).
- **Watch the forecast** in the days before your booking and on the day itself. Look for storm and severe weather warnings from the Meteorological Services Department.

## Our weather policy

${WEATHER_POLICY.reschedule}

${WEATHER_POLICY.definitionIntro}

- Heavy rain
- Lightning
- A storm warning issued by the Zimbabwe Meteorological Services Department (Zimbabwe Met Office)

A light shower or passing rain on its own does not automatically qualify. ${WEATHER_POLICY.proceed} Full details are in our [booking information](/policies).

## Lightning safety — the most important part

Thunderstorms are the main hazard of the rainy season. A tent, however comfortable, **does not protect you from lightning**.

- **If you can hear thunder, you are close enough to be at risk.** Move to proper shelter.
- **Safe shelter** means a substantial, enclosed building or a hard-topped vehicle with the windows closed.
- **Avoid** open ground, isolated trees, open water and high points during a storm.
- **Get off the water** immediately if you are canoeing or near the lake when a storm approaches.
- **Wait** until the storm has clearly passed — a common guideline is 30 minutes after the last thunder — before going back outside.

Plan where your nearest safe shelter is when you arrive.

## What to pack

On top of our usual [glamping packing list](/blog/what-to-pack-for-a-glamping-night-in-harare), bring:

- **A rain jacket** — a proper waterproof, not just a windbreaker
- **Closed, waterproof shoes** — grass and paths get wet and muddy
- **A change of clothes and socks**, kept in a plastic bag
- **A dry bag or zip-lock bags** for your phone, power bank and valuables
- **Insect repellent** — mosquitoes are more active in warm, wet conditions
- **A small towel**
- **A torch or headlamp** — storms can bring early darkness

![Inside the tent: the comfort of a made bed when the weather turns](ec-couples)

## Making the most of the season

The rainy season has its own appeal:

- **Lush, green scenery** — some of the best photos of the year
- **Warm nights** — no winter chill
- **The sound of rain on canvas** — wonderfully relaxing when you are dry and comfortable inside
- **Dramatic skies** — storm clouds at sunset can be spectacular (from a safe distance)

> Tip: Plan your outdoor activities for the morning, enjoy the afternoon in the comfort of your setup, and keep an eye on the sky.

## Health in the wet season

Warm, wet conditions bring more insects. Use repellent, cover up in the evening and keep the tent zipped. If you are travelling from outside the region, check current health advice before your trip.

## The short version

1. Keep your date flexible, or have a plan B
2. Know our severe-weather reschedule policy
3. Check the forecast and storm warnings
4. Know where your nearest safe shelter is
5. Head for proper shelter at the first sound of thunder
6. Pack waterproofs, closed shoes and dry bags
7. Plan activities for the morning
`,
  cta: {
    heading: 'Planning an outing between November and March?',
    text: 'Tell us your preferred date and we will talk you through timing, our weather policy and the best option for the season.',
    primary: { label: 'Enquire About Your Dates', href: bookingHref() },
    secondary: { label: 'Explore Our Packages', href: PACKAGES_HREF },
  },
}

export default post
