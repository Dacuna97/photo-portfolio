import type { APIRoute } from 'astro';

import {
  isUploadPasswordValid,
  setUploadSession,
  uploadAuthConfigured
} from '../../../lib/upload-auth';

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json'
    }
  });
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!uploadAuthConfigured()) {
    return json(
      {
        ok: false,
        error:
          'Upload auth is not configured. Add UPLOAD_PASSWORD and UPLOAD_AUTH_SECRET (or CLOUDINARY_API_SECRET).'
      },
      500
    );
  }

  const formData = await request.formData();
  const password = String(formData.get('password') ?? '');

  if (!isUploadPasswordValid(password)) {
    return json({ ok: false, error: 'Invalid password.' }, 401);
  }

  setUploadSession(cookies);
  return json({ ok: true });
};
