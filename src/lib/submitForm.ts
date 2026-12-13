import { site } from '@/config/site'

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

/**
 * Sends an enquiry to the office inbox (via Formspree).
 * `subject` becomes the email subject so enquiries are easy to sort.
 */
export async function submitEnquiry(subject: string, fields: Record<string, string | number | boolean>) {
  const response = await fetch(site.formEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ _subject: subject, ...fields }),
  })
  if (!response.ok) throw new Error(`Form submission failed (${response.status})`)
}
