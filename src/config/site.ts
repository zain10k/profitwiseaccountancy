/**
 * Business details shown across the site (header, footer, contact page,
 * structured data). Change them here and every page updates.
 */
export const site = {
  name: 'ProfitWise Accountants',
  shortName: 'ProfitWise',
  credentials: 'Qualified Financial Accountants (AFA, MIPA)',
  phone: '020 8507 1303',
  phoneHref: 'tel:+442085071303',
  email: 'info@profitwiseaccountants.com',
  linkedin: 'https://www.linkedin.com/company/profitwiseaccountants/',
  instagram: 'https://www.instagram.com/profitwiseaccountants/',
  address: {
    line1: 'Unit 6A, Firtree House',
    line2: '4 Creek Road',
    town: 'Barking',
    postcode: 'IG11 0JH',
    country: 'United Kingdom',
  },
  mapsQuery: 'Firtree House, 4 Creek Road, Barking IG11 0JH',
  hours: [
    { days: 'Monday – Friday', time: '9:00am – 6:00pm' },
    { days: 'Saturday – Sunday', time: 'Closed' },
  ],
  hoursShort: 'Mon–Fri, 9am–6pm',
  /** Opening hours as [day (0 = Sunday), open hour, close hour] for the "open now" badge */
  openingHours: { days: [1, 2, 3, 4, 5], open: 9, close: 18 },
  responseTime: 'within one working day',
  /** Formspree endpoint that delivers enquiries to the office inbox */
  formEndpoint: 'https://formspree.io/f/xqeajazr',
} as const

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.town} ${site.address.postcode}`

/** Our Google Business profile: address, directions, hours and reviews */
export const mapsLink = 'https://share.google/Lv5V0uV4kzyYrkU3G'
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&z=15&output=embed`
