import type { APIRoute } from 'astro';
import { getAlbum, addPhoto, audit } from '../../../../lib/db';
import { storeUpload, deleteObject } from '../../../../lib/storage';
import { intParam } from '../../../../lib/forms';

/** Receives one resized photo (full + thumbnail) from the album page's uploader. Auth is enforced by middleware. */
export const POST: APIRoute = async ({ params, request, locals }) => {
  const id = intParam(params.id);
  const album = id ? await getAlbum(id) : null;
  if (!id || !album) return new Response('Album not found', { status: 404 });
  const f = await request.formData();
  const full = f.get('full');
  const thumb = f.get('thumb');
  const width = intParam(String(f.get('width') ?? ''));
  const height = intParam(String(f.get('height') ?? ''));
  if (!(full instanceof File) || !(thumb instanceof File) || !width || !height || width > 10000 || height > 10000) {
    return new Response('Missing or invalid photo', { status: 400 });
  }
  const a = await storeUpload(full, 'image', 'photos');
  if (!a.ok) return new Response(a.message, { status: 415 });
  const b = await storeUpload(thumb, 'image', 'photos');
  if (!b.ok) { await deleteObject(a.key); return new Response(b.message, { status: 415 }); }
  const pid = await addPhoto({ albumId: id, fullKey: a.key, thumbKey: b.key, width, height, alt: { en: null, vi: null } });
  await audit(locals.staff!.id, 'upload', 'photo', pid);
  return Response.json({ id: pid }, { status: 201 });
};
