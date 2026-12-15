import { bilingual, checked, isoDate } from './forms';
import { checkTitle } from './domain/content';
import type { AlbumInput } from './db';

export function readAlbum(f: FormData): { input: AlbumInput; errors: string[] } {
  const title = bilingual(f, 'title');
  const albumDate = isoDate(f, 'album_date');
  const errors: string[] = [];
  const t = checkTitle(title);
  if (t) errors.push(t.message);
  if (!albumDate) errors.push('Add the date of the album.');
  return {
    input: { title, albumDate: albumDate ?? '', showsMinors: checked(f, 'shows_minors'), consentConfirmed: checked(f, 'consent_confirmed') },
    errors,
  };
}
