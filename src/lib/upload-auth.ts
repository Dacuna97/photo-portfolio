import { createHash, timingSafeEqual } from 'node:crypto';

import type { AstroCookies } from 'astro';

export const SESSION_COOKIE_NAME = 'upload_session';

function safeCompare(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);

  if (aBuf.length !== bBuf.length) {
    return false;
  }

  return timingSafeEqual(aBuf, bBuf);
}

function getUploadPassword(): string {
  return import.meta.env.UPLOAD_PASSWORD ?? '';
}

function getAuthSecret(): string {
  return import.meta.env.UPLOAD_AUTH_SECRET ?? import.meta.env.CLOUDINARY_API_SECRET ?? '';
}

function expectedSessionValue(): string {
  const password = getUploadPassword();
  const secret = getAuthSecret();

  if (!password || !secret) {
    return '';
  }

  return createHash('sha256').update(`${password}:${secret}`).digest('hex');
}

export function uploadAuthConfigured(): boolean {
  return Boolean(getUploadPassword() && getAuthSecret());
}

export function isUploadPasswordValid(candidate: string): boolean {
  const password = getUploadPassword();

  if (!password || !candidate) {
    return false;
  }

  return safeCompare(candidate, password);
}

export function setUploadSession(cookies: AstroCookies): void {
  const value = expectedSessionValue();

  if (!value) {
    return;
  }

  cookies.set(SESSION_COOKIE_NAME, value, {
    httpOnly: true,
    sameSite: 'strict',
    secure: import.meta.env.PROD,
    path: '/',
    maxAge: 60 * 60 * 24 * 30
  });
}

export function clearUploadSession(cookies: AstroCookies): void {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

export function isUploadAuthenticated(cookies: AstroCookies): boolean {
  const value = cookies.get(SESSION_COOKIE_NAME)?.value ?? '';
  const expected = expectedSessionValue();

  if (!value || !expected) {
    return false;
  }

  return safeCompare(value, expected);
}
