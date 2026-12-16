/** R2 access for uploads. Files are validated by content (BR-31) and stored under random keys (BR-32). */
import { env } from 'cloudflare:workers';
import { checkUpload, randomKey, type UploadKind } from './domain/uploads';

export type StoredFile = { ok: true; key: string; size: number; type: string } | { ok: false; message: string };

export async function storeUpload(file: File, kind: UploadKind, prefix: 'bulletins' | 'photos' | 'events' | 'announcements'): Promise<StoredFile> {
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const check = checkUpload(kind, file.size, head);
  if (!check.ok) return check;
  const key = randomKey(prefix, check.ext);
  await env.MEDIA.put(key, file, {
    httpMetadata: {
      contentType: check.type,
      cacheControl: 'public, max-age=31536000, immutable',
      // Bulletins open in the browser's PDF viewer; the stored name is never the original filename.
      ...(kind === 'pdf' ? { contentDisposition: 'inline' } : {}),
    },
  });
  return { ok: true, key, size: file.size, type: check.type };
}

export async function deleteObject(key: string | null | undefined) {
  if (key) await env.MEDIA.delete(key);
}

/** Streams an R2 object as an HTTP response, honouring conditional requests. */
export async function serveObject(key: string, request: Request, cacheControl: string): Promise<Response> {
  const obj = await env.MEDIA.get(key, { onlyIf: request.headers, range: request.headers });
  if (!obj) return new Response('Not found', { status: 404 });
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('etag', obj.httpEtag);
  headers.set('cache-control', cacheControl);
  headers.set('x-content-type-options', 'nosniff');
  if (!('body' in obj) || !obj.body) return new Response(null, { status: 304, headers });
  return new Response(obj.body, { headers });
}
