import type { APIRoute } from 'astro';
import { serveObject } from '../../../lib/storage';

/** Staff-only access to any stored file, including drafts. Auth is enforced by middleware. */
export const GET: APIRoute = async ({ params, request }) => {
  const key = params.key ?? '';
  if (!/^(bulletins|photos|events|announcements)\/[0-9a-f]{32}\.(pdf|jpg|png|webp)$/.test(key)) return new Response('Not found', { status: 404 });
  return serveObject(key, request, 'private, no-store');
};
