// =====================================================================
// SITE CONTENT: experiences and gallery
// Copy is drawn from content/exquisite-camping-website-content.md.
// Photos are genuine Exquisite Camping setups (lib/photos.ts).
// =====================================================================

import type { PhotoKey } from '@/lib/photos'

export type GalleryCategory = 'glamping' | 'romantic' | 'birthdays' | 'proposals' | 'picnics' | 'groups' | 'movie-nights'

export const GALLERY_CATEGORIES: { key: GalleryCategory; label: string }[] = [
  { key: 'glamping', label: 'Glamping' },
  { key: 'romantic', label: 'Romantic' },
  { key: 'birthdays', label: 'Birthdays' },
  { key: 'proposals', label: 'Proposals' },
  { key: 'picnics', label: 'Picnics' },
  { key: 'groups', label: 'Group setups' },
  { key: 'movie-nights', label: 'Movie nights' },
]

export type Experience = {
  key: string
  name: string
  photo: PhotoKey
  summary: string
  detail: string
  packageIds: string[]
  gallery: GalleryCategory
  presetId?: string
  occasion?: string
}

export const EXPERIENCE_TYPES: Experience[] = [
  {
    key: 'glamping',
    name: 'Glamping',
    photo: 'ec-winter',
    summary: 'A fully prepared tent with a proper bed, bedding, lamps and lounge furniture.',
    detail: 'Our cream canvas air tents are set up before you arrive, with a made bed, reclining loungers, side tables and lighting. A comfortable way to enjoy the outdoors as a couple, family or group of friends, without the work of traditional camping.',
    packageIds: ['basic-glamping', 'family-setup'],
    gallery: 'glamping',
    presetId: 'orange-blue-outdoor',
    occasion: 'Just relaxing',
  },
  {
    key: 'romantic',
    name: 'Romantic escapes & anniversaries',
    photo: 'ec-valentines',
    summary: 'Roses, petals, warm lighting and a setup styled for two.',
    detail: 'Celebrate an anniversary or simply time together. We style the tent with flowers, petals, cushions and lighting, and add wine and snacks on our anniversary setup.',
    packageIds: ['anniversary-setup'],
    gallery: 'romantic',
    presetId: 'red-blush-romantic',
    occasion: 'Anniversary',
  },
  {
    key: 'birthdays',
    name: 'Birthdays',
    photo: 'ec-pink',
    summary: 'Balloons, a personalised letter board and décor in the colours you choose.',
    detail: 'A decorated birthday setup with balloons, flowers, cushions and a message board. Our birthday setup includes décor, cake and snacks, and you can ask us about personalisation.',
    packageIds: ['birthday-setup'],
    gallery: 'birthdays',
    presetId: 'pink-celebration',
    occasion: 'Birthday',
  },
  {
    key: 'proposals',
    name: 'Proposals',
    photo: 'ec-proposal',
    summary: 'A once-in-a-lifetime moment, prepared down to the last balloon.',
    detail: 'We plan the setup with you in advance and keep it a surprise: flowers, balloons, petals, light-up letters and a styled tent. Our proposal setup includes flowers, wine and snacks.',
    packageIds: ['proposal-setup'],
    gallery: 'proposals',
    occasion: 'Marriage proposal',
  },
  {
    key: 'picnics',
    name: 'Picnics',
    photo: 'ec-summertime',
    summary: 'A styled picnic alongside your glamping setup.',
    detail: 'Rugs, cushions, a low table and treats laid out in front of the tent for a relaxed date day or an afternoon with friends.',
    packageIds: ['glamping-with-picnic'],
    gallery: 'picnics',
    occasion: 'Picnic',
  },
  {
    key: 'groups',
    name: 'Group & corporate',
    photo: 'ec-group',
    summary: 'Several tents arranged for friends, teams and larger gatherings.',
    detail: 'Tell us your group size and the number of tents you need. We arrange the setup to suit your venue, and quote corporate and team experiences individually.',
    packageIds: ['group-setup', 'corporate-retreat'],
    gallery: 'groups',
    occasion: 'Group gathering',
  },
  {
    key: 'movie-nights',
    name: 'Outdoor movie nights',
    photo: 'ec-night',
    summary: 'A projector, a screen and movies, set up facing your seating.',
    detail: 'Add our projector and movie night to any setup for $30, with movies included. Pair it with popcorn and a night booking.',
    packageIds: [],
    gallery: 'movie-nights',
    occasion: 'Movie night',
  },
  {
    key: 'self-setup',
    name: 'Deluxe self-set-up',
    photo: 'ec-lakeside',
    summary: 'Rent the equipment and set up yourself.',
    detail: 'A rental option for campers who prefer to pitch themselves, from $30 per day. Equipment, collection and rental terms are confirmed when you enquire.',
    packageIds: ['deluxe-self-setup'],
    gallery: 'glamping',
  },
]

export type GalleryItem = { photo: PhotoKey; categories: GalleryCategory[]; caption: string }

export const GALLERY: GalleryItem[] = [
  { photo: 'ec-spring', categories: ['glamping', 'birthdays'], caption: 'Red and blush birthday setup under the trees' },
  { photo: 'ec-pink', categories: ['birthdays'], caption: 'Pink birthday celebration' },
  { photo: 'ec-proposal', categories: ['proposals', 'romantic'], caption: '“Will you marry me” in lights' },
  { photo: 'ec-fall-setup', categories: ['glamping'], caption: 'Orange and blue, with blossom garlands' },
  { photo: 'ec-night', categories: ['glamping', 'birthdays'], caption: 'The same setup after dark' },
  { photo: 'ec-valentines', categories: ['romantic'], caption: 'Petals, roses and red balloons' },
  { photo: 'ec-group', categories: ['groups'], caption: 'A row of tents for a group' },
  { photo: 'ec-blue', categories: ['glamping', 'birthdays'], caption: 'Blue accents and a navy shag rug' },
  { photo: 'ec-summertime', categories: ['picnics', 'birthdays'], caption: 'Checked picnic mat and a birthday board' },
  { photo: 'ec-winter', categories: ['glamping'], caption: 'Green and yellow, with a slatted table' },
  { photo: 'ec-details', categories: ['glamping'], caption: 'Inside: bed, lounger and tulips' },
  { photo: 'ec-lakeside', categories: ['glamping', 'picnics'], caption: 'Beside the water at golden hour' },
  { photo: 'ec-valentines-details', categories: ['romantic'], caption: 'A heart of rose petals' },
  { photo: 'ec-couples-camping', categories: ['romantic'], caption: 'Roses and red balloons' },
  { photo: 'ec-birthday', categories: ['birthdays'], caption: 'A letter board for the birthday guest' },
  { photo: 'ec-summer', categories: ['groups', 'glamping'], caption: 'Two beds in an open-sided tent' },
  { photo: 'ec-fall', categories: ['glamping'], caption: 'Orange balloons in the bush' },
  { photo: 'ec-couples', categories: ['romantic'], caption: 'Time together' },
  { photo: 'ec-romantic-glamping', categories: ['romantic'], caption: 'A morning in the tent' },
]

// The one public customer review we can point to. Summarised, not quoted,
// and linked to the original (content reference, section 11).
export const REVIEW_SOURCE = {
  url: 'https://www.instagram.com/p/DQ6L2uTjLdj/?hl=en',
  where: 'Haka Game Park',
  points: [
    'A fully prepared tent and bed on arrival',
    'Bedding, small lamps, lounge chairs and a coffee table',
    'Wine and glasses, candies, marshmallows and family board games',
    'Comfortable and relaxing, suitable for couples and families',
  ],
  caveat: 'The reviewer also noted there were no bathroom or shower facilities at the location on that visit. Facilities depend on the venue, so please ask before you book.',
}
