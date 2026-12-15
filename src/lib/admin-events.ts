import { bilingual, file, parishDateTime, str } from './forms';
import { checkEventRange, checkTitle } from './domain/content';
import type { EventInput } from './db';

/** Reads and validates the event form (BR-10, BR-14). */
export function readEvent(f: FormData): { input: EventInput | null; partial: Partial<EventInput>; image: File | null; removeImage: boolean; errors: string[] } {
  const title = bilingual(f, 'title');
  const description = bilingual(f, 'description');
  const startsAt = parishDateTime(f, 'starts_at');
  const endsAt = parishDateTime(f, 'ends_at');
  const location = str(f, 'location');
  const imageAlt = bilingual(f, 'image_alt');
  const errors: string[] = [];
  const t = checkTitle(title);
  if (t) errors.push(t.message);
  if (str(f, 'ends_at') && !endsAt) errors.push('The end is not a valid date and time.');
  const r = checkEventRange(startsAt, endsAt);
  if (r) errors.push(r.message);
  const partial = { title, description, startsAt: startsAt ?? undefined, endsAt, location, imageAlt } as Partial<EventInput>;
  const input = errors.length || !startsAt ? null : { title, description, startsAt, endsAt, location, imageAlt };
  return { input, partial, image: file(f, 'image'), removeImage: f.get('remove_image') === 'on', errors };
}
