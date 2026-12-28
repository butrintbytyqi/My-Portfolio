import { profile } from '../../src/data/profile.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 254, message: 5000 };

// Resend's shared test sender. It only delivers to the address that owns the
// Resend account, which is all this form needs. Set CONTACT_FROM to use a
// verified domain instead.
const DEFAULT_FROM = 'Portfolio contact form <onboarding@resend.dev>';

function clean(value, limit) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  return text && text.length <= limit ? text : null;
}

export default async function contact(request) {
  // Requiring JSON also stops other sites from posting here with a plain form.
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    return Response.json({ error: 'Expected JSON' }, { status: 415 });
  }

  const body = await request.json().catch(() => null);

  // Honeypot: bots that fill the hidden field get a silent no-op.
  if (body?.company) return Response.json({ ok: true });

  const name = clean(body?.name, LIMITS.name);
  const email = clean(body?.email, LIMITS.email);
  const message = clean(body?.message, LIMITS.message);
  if (!name || !email || !EMAIL_PATTERN.test(email) || !message) {
    return Response.json({ error: 'Invalid message' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set');
    return Response.json({ error: 'Not configured' }, { status: 500 });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-contact-form/1.0',
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [profile.email],
        reply_to: email,
        subject: `Portfolio message from ${name.replace(/\s+/g, ' ')}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error('Resend error:', response.status, await response.text());
      return Response.json({ error: 'Could not send' }, { status: 502 });
    }
  } catch (error) {
    console.error('Resend request failed:', error);
    return Response.json({ error: 'Could not send' }, { status: 502 });
  }

  return Response.json({ ok: true });
}

export const config = {
  path: '/api/contact',
  method: 'POST',
  rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] },
};
