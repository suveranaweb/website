// URL that accepts the inquiry as a JSON POST (Formspree, own API ...).
// Set it in .env, see .env.example.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT

export async function submitInquiry(inquiry) {
  if (!ENDPOINT) {
    // Never pretend an inquiry was sent on the live site: that loses a customer.
    if (!import.meta.env.DEV) throw new Error('VITE_FORM_ENDPOINT is not set')
    console.info('[Suverana] VITE_FORM_ENDPOINT is not set, inquiry not sent:', inquiry)
    await new Promise((resolve) => setTimeout(resolve, 600))
    return
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(inquiry),
  })
  if (!response.ok) throw new Error(`Inquiry failed: ${response.status}`)
}
