// Handled by netlify/functions/contact.js, which holds the Resend key.
export async function sendContactMessage({ name, email, message, company }) {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, message, company }),
  });
  if (!response.ok) throw new Error(`Contact form request failed: ${response.status}`);
}
