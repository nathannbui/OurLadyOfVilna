import { bilingual, file, parishDateTime, str } from './forms';
import { checkExpiry, checkTitle } from './domain/content';
import type { AnnouncementInput } from './db';

/** Reads and validates the announcement form (BR-10, BR-13). */
export function readAnnouncement(f: FormData): { input: AnnouncementInput; image: File | null; removeImage: boolean; errors: string[] } {
  const title = bilingual(f, 'title');
  const body = bilingual(f, 'body');
  const imageAlt = bilingual(f, 'image_alt');
  const kind = str(f, 'kind') === 'schedule_change' ? 'schedule_change' : 'general';
  const cancels = kind === 'schedule_change'
    ? f.getAll('cancels').filter((v): v is string => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}@\d{2}:\d{2}$/.test(v))
    : [];
  const publishRaw = str(f, 'publish_at');
  const expiresRaw = str(f, 'expires_at');
  const publishAt = parishDateTime(f, 'publish_at');
  const expiresAt = parishDateTime(f, 'expires_at');
  const errors: string[] = [];
  const t = checkTitle(title);
  if (t) errors.push(t.message);
  if (publishRaw && !publishAt) errors.push('The “show from” date is not a valid date and time.');
  if (expiresRaw && !expiresAt) errors.push('The “remove after” date is not a valid date and time.');
  const e = checkExpiry(publishAt, expiresAt, new Date());
  if (e) errors.push(e.message);
  return { input: { title, body, kind, cancels, publishAt, expiresAt, imageAlt }, image: file(f, 'image'), removeImage: f.get('remove_image') === 'on', errors };
}
