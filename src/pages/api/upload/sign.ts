import { createHash } from 'node:crypto';

import type { APIRoute } from 'astro';

import { isUploadAuthenticated } from '../../../lib/upload-auth';

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json'
    }
  });
}

function sanitizeFolder(folder: string): string {
  const trimmed = folder.trim();

  if (!trimmed) {
    return 'portfolio';
  }

  if (!/^[a-zA-Z0-9/_-]+$/.test(trimmed)) {
    return 'portfolio';
  }

  return trimmed;
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!isUploadAuthenticated(cookies)) {
    return json({ ok: false, error: 'Unauthorized.' }, 401);
  }

  const cloudName = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME ?? '';
  const apiKey = import.meta.env.CLOUDINARY_API_KEY ?? '';
  const apiSecret = import.meta.env.CLOUDINARY_API_SECRET ?? '';

  if (!cloudName || !apiKey || !apiSecret) {
    return json(
      {
        ok: false,
        error:
          'Cloudinary environment is not configured. Add PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.'
      },
      500
    );
  }

  let folder = 'portfolio';

  try {
    const payload = (await request.json()) as { folder?: string };
    folder = sanitizeFolder(payload.folder ?? 'portfolio');
  } catch {
    folder = 'portfolio';
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
  const signature = createHash('sha1').update(`${paramsToSign}${apiSecret}`).digest('hex');

  return json({
    ok: true,
    cloudName,
    apiKey,
    folder,
    timestamp,
    signature
  });
};
