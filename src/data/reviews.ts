/**
 * Reviews copied word for word from our Google Business listing (Barking).
 * Update the rating, count and quotes here when new reviews come in.
 * Names are shortened to first name and initial.
 */
export const googleRating = { score: 5.0, count: 9, checked: 'December 2026' }

export interface Review {
  name: string
  text: string
  when: string
}

export const googleReviews: Review[] = [
  {
    name: 'Muhammad R.',
    text: 'Excellent service, professional team and clear advice. Very helpful throughout the process. Highly recommended!',
    when: 'December 2026',
  },
  {
    name: 'Ahmed F.',
    text: "Honestly, accounting isn't something I particularly enjoy dealing with, so having someone like Faiq who keeps things simple makes a big difference. Glad I went with ProfitWise.",
    when: 'December 2026',
  },
  {
    name: 'Zayn',
    text: 'Had a visit to their office for professional consultation. Very professional and friendly staff. I would recommend taking their services. They know what they are doing.',
    when: 'December 2026',
  },
]
