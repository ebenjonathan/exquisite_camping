import { BlogPost, bookingHref, PACKAGES_HREF, PRICING_HREF } from '@/lib/blog-types'

const post: BlogPost = {
  slug: 'planning-a-birthday-picnic',
  title: 'Planning a Birthday Picnic: The Complete Guide',
  seoTitle: 'Planning a Birthday Picnic in Harare: The Complete Guide',
  excerpt:
    'Everything you need to plan a birthday picnic outdoors: guest lists, venues, timing, food, décor, budgeting for entrance fees, and a weather plan.',
  category: 'occasion-inspiration',
  publishedAt: '2026-12-02',
  image: 'ec-birthday',
  keywords: ['birthday picnic setups Zimbabwe', 'birthday picnic ideas', 'outdoor birthday Harare', 'birthday setup Harare'],
  body: `
A birthday picnic is one of the most relaxed ways to celebrate. Instead of a crowded restaurant or a party you spend all day preparing for, you get fresh air, room for everyone, and a setting that looks beautiful in photos.

This guide walks you through planning one from start to finish.

## 1. Start with the guest list

Everything else — venue, food, budget and setup — depends on how many people are coming.

- **Intimate (2–5 people):** a partner or close friends. Easy to arrange, easy to keep a surprise.
- **Small group (6–15 people):** friends or family. Needs more seating and food planning.
- **Larger gatherings:** consider a custom group arrangement, and enquire early.

Confirm the number of **adults and children** separately — it matters for venue entrance fees.

## 2. Choose your venue

- **Haka Game Park, Msasa** — a game park setting close to the city. See our [Haka Game Park guide](/blog/haka-game-park-guide).
- **Wingate Powerboat Club, Lake Chivero** — a lakeside setting with activities such as canoeing and horse riding. See our [Lake Chivero guide](/blog/lake-chivero-wingate-powerboat-club).
- **Your home or another location** — convenient, especially for families, and subject to suitability and confirmation.

## 3. Pick the time of day

Most birthday picnics work best as a **day booking**: it is easier for guests to come and go, children are at their best, and the light is right for photos. A late-afternoon start gives you the golden hour.

If the birthday person would love a night under the stars, consider a picnic that continues into a night booking. Our [day vs night guide](/blog/day-vs-night-booking) can help you decide.

## 4. Choose a package

Our **Birthday Setup ($100)** is a customised birthday experience with a decorated setup. It includes:

- Décor
- Cake
- Snacks

Ask us about personalisation options — names, colours, themes — and any additional charges. If you would rather keep it simple, our **Glamping with Picnic** package ($60 per tent) combines a glamping setup with a picnic experience.

You can compare everything on our [packages section](${PACKAGES_HREF}). A 50% deposit confirms your booking; birthday bookings have their own terms, with the deposit fully refundable within 48 hours of making the booking and non-refundable after that, however far away the date is.

![A pink-themed birthday setup with balloons, flowers and a birthday letter board](ec-pink)

## 5. Plan the food and drinks

Check exactly what your package includes, then plan around it.

- **Drinks:** lots of water, plus juice, soft drinks or something celebratory.
- **Food:** finger foods and platters travel well and suit a picnic.
- **Dietary needs:** ask guests about allergies and preferences in advance.
- **Braai:** our small braai setup is $5 — charcoal is not included, so bring your own.
- **Keeping it fresh:** a cooler box with ice is essential on a hot day.

## 6. Add the personal touches

- A playlist of the birthday person's favourite songs
- A card everyone signs, or a short video of messages from people who can't be there
- Lawn games or board games
- A photo moment with the décor before everyone sits down
- A movie in the evening with our **projector and movie night** add-on ($30)

## 7. Budget for the full picture

A common mistake is budgeting only for the setup. Make sure you include:

1. **Your package price**
2. **Optional extras**, such as a braai setup or movie night
3. **Venue entrance fees** for every guest — paid separately to the venue
4. **Venue activities**, if any
5. **Food and drinks** not included in your package

**Worked example (indicative):** a Birthday Setup ($100) at Haka Game Park for six adults on a day booking, with indicative day entrance of $10 per adult, would be roughly $100 + (6 × $10) = **$160**, before food, extras or activities. Entrance fees are set by the venue and may change — see our [pricing breakdown](${PRICING_HREF}) for the current figures.

## 8. Have a weather plan

From November to March, afternoon storms are common. Check the forecast and have a plan B for the day. If severe weather — heavy rain, lightning or a storm warning from the Zimbabwe Met Office — is forecast within 24 hours of your booking, you get a free reschedule to any available date within 30 days. The dry months are the most predictable time for outdoor celebrations.

## 9. Keeping it a surprise

- Tell guests to arrive before the birthday person.
- Give the birthday person a believable reason to dress up.
- Keep group chats private — and remind everyone not to post on social media until after.

## Birthday picnic checklist

1. Guest list (adults and children)
2. Venue and date
3. Day or night booking
4. Package and personalisation
5. Food, drinks and cooler box
6. Charcoal (if adding a braai)
7. Entrance fees budgeted
8. Music, games and photo moment
9. Weather back-up plan
`,
  cta: {
    heading: 'Plan the birthday picnic they will remember',
    text: 'Tell us the date, guest count and venue. We will prepare the décor and setup — you bring the celebration.',
    primary: {
      label: 'Plan Your Special Occasion',
      href: bookingHref({ package: 'birthday-setup', occasion: 'Birthday' }),
    },
    secondary: { label: 'Explore Our Packages', href: PACKAGES_HREF },
  },
}

export default post
