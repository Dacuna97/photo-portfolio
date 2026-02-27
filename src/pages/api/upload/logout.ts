import type { APIRoute } from 'astro';

import { clearUploadSession } from '../../../lib/upload-auth';

export const POST: APIRoute = async ({ cookies }) => {
  clearUploadSession(cookies);

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'content-type': 'application/json'
    }
  });
};
