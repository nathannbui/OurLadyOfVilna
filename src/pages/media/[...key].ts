import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { serveObject } from '../../lib/storage';

/**
 * Public media. A file is served only if published content references it: bulletins, photos in a
 * published album, or a published event's or announcement's picture (an announcement also only while it is current). Drafts are seen through /admin/media/ instead.
 */
export const GET: APIRoute = async ({ params, request }) => {
  const key = params.key ?? '';
  if (!/^(bulletins|photos|events|announcements)\/[0-9a-f]{32}\.(pdf|jpg|png|webp)$/.test(key)) return new Response('Not found', { status: 404 });
  const hit = await env.DB.prepare(
    `SELECT 1 FROM bulletins WHERE file_key = ?1
     UNION ALL SELECT 1 FROM photos p JOIN albums a ON a.id = p.album_id WHERE a.status = 'published' AND (p.full_key = ?1 OR p.thumb_key = ?1)
     UNION ALL SELECT 1 FROM events WHERE status = 'published' AND image_key = ?1
     UNION ALL SELECT 1 FROM announcements WHERE status = 'published' AND image_key = ?1
     LIMIT 1`,
  ).bind(key).first();
  if (!hit) return new Response('Not found', { status: 404 });
  return serveObject(key, request, 'public, max-age=86400');
};
