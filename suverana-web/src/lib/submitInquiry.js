import { TEMPLATES } from '../data/site.js'

// Formspree form that forwards inquiries by email; the recipient is set there.
// The dev server only simulates sending, unless VITE_FORM_ENDPOINT is set.
const ENDPOINT =
  import.meta.env.VITE_FORM_ENDPOINT || (import.meta.env.DEV ? null : 'https://formspree.io/f/mrpkryjz')

/** The inquiry as it should read in the inbox. Formspree gives `email`, `subject` and `_gotcha` a meaning of their own. */
function toMessage({ name, company, contact, style, message, _gotcha }) {
  const template = TEMPLATES.find((t) => t.id === style)
  return {
    subject: `Novo povpraševanje: ${company}`,
    'Ime in priimek': name,
    Podjetje: company,
    // As `email` it becomes the reply address, so "Reply" in the inbox goes to the customer.
    ...(contact.includes('@') ? { email: contact } : { Telefon: contact }),
    'Izbrani stil': template ? `#${template.id} ${template.title}` : 'Še ne vem',
    Sporočilo: message || '/',
    _gotcha,
  }
}

export async function submitInquiry(inquiry) {
  if (!ENDPOINT) {
    console.info('[Suverana] VITE_FORM_ENDPOINT is not set, inquiry not sent:', inquiry)
    await new Promise((resolve) => setTimeout(resolve, 600))
    return
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(toMessage(inquiry)),
  })
  if (!response.ok) throw new Error(`Inquiry failed: ${response.status}`)
}
