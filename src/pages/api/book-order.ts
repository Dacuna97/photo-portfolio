import type { APIRoute } from 'astro';

const DEFAULT_RECIPIENT_EMAIL = 'diegoacunaberger@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLength: number) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export const POST: APIRoute = async ({ request }) => {
  const resendApiKey = import.meta.env.RESEND_API_KEY;
  const fromEmail = import.meta.env.BOOK_ORDER_FROM_EMAIL;
  const fromName = import.meta.env.BOOK_ORDER_FROM_NAME ?? 'Diego Acuna Portfolio';
  const toEmail = import.meta.env.BOOK_ORDER_TO_EMAIL ?? DEFAULT_RECIPIENT_EMAIL;

  if (!resendApiKey || !fromEmail) {
    return new Response(
      JSON.stringify({ error: 'Email sending is not configured on the server.' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid request body.' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  const body = payload && typeof payload === 'object' ? payload : {};
  const bookTitle = cleanString(Reflect.get(body, 'bookTitle'), 160);
  const name = cleanString(Reflect.get(body, 'name'), 120);
  const email = cleanString(Reflect.get(body, 'email'), 160);
  const phone = cleanString(Reflect.get(body, 'phone'), 60);

  if (!bookTitle || !name || !email) {
    return new Response(JSON.stringify({ error: 'Missing required fields.' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  if (!EMAIL_REGEX.test(email)) {
    return new Response(JSON.stringify({ error: 'Please provide a valid email address.' }), {
      status: 400,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  const subject = `Photobook purchase request: ${bookTitle}`;
  const text = [
    `Book: ${bookTitle}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || 'Not provided'}`
  ].join('\n');

  const html = `
    <h1>Photobook purchase request</h1>
    <p><strong>Book:</strong> ${escapeHtml(bookTitle)}</p>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || 'Not provided')}</p>
  `;

  const resendResponse = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'photo-portfolio'
    },
    body: JSON.stringify({
      from: `${fromName} <${fromEmail}>`,
      to: [toEmail],
      reply_to: email,
      subject,
      text,
      html
    })
  });

  if (!resendResponse.ok) {
    const resendPayload = await resendResponse.json().catch(() => null);
    const resendMessage =
      resendPayload &&
      typeof resendPayload === 'object' &&
      'message' in resendPayload &&
      typeof resendPayload.message === 'string'
        ? resendPayload.message
        : 'Email provider request failed.';

    return new Response(JSON.stringify({ error: resendMessage }), {
      status: 502,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json'
    }
  });
};
