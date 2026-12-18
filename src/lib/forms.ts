/** Small helpers for dashboard forms. All checks that matter live in domain/ and are unit-tested. */
import type { Bilingual } from './domain/content';
import { parseParishDate, parseParishLocal } from './domain/time';

export const str = (f: FormData, k: string): string | null => {
  const v = f.get(k);
  if (typeof v !== 'string') return null;
  const t = v.trim();
  return t.length ? t : null;
};
export const bilingual = (f: FormData, base: string): Bilingual => ({ en: str(f, `${base}_en`), vi: str(f, `${base}_vi`) });
export const checked = (f: FormData, k: string) => f.get(k) === 'on' || f.get(k) === 'true' || f.get(k) === '1';
export const parishDateTime = (f: FormData, k: string): Date | null => {
  const v = str(f, k);
  return v ? parseParishLocal(v) : null;
};
export const parishDate = (f: FormData, k: string): Date | null => {
  const v = str(f, k);
  return v ? parseParishDate(v) : null;
};
export const isoDate = (f: FormData, k: string): string | null => {
  const v = str(f, k);
  return v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
};
export const file = (f: FormData, k: string): File | null => {
  const v = f.get(k);
  return v instanceof File && v.size > 0 ? v : null;
};
export const intParam = (v: string | undefined | null): number | null => {
  if (!v || !/^\d{1,10}$/.test(v)) return null;
  return Number(v);
};

/** Livestream links must be ordinary https URLs (Facebook by policy, but any https link is accepted). */
export function httpsUrl(v: string | null): string | null {
  if (!v) return null;
  try {
    const u = new URL(v);
    return u.protocol === 'https:' ? u.href : null;
  } catch {
    return null;
  }
}

/** Short one-word flash messages carried in the query string after a redirect (POST → redirect → GET). */
export const MESSAGES: Record<string, string> = {
  saved: 'Saved.',
  savedUntranslated: 'Saved. The automatic translation did not work this time: save again in a minute, or type the other language yourself.',
  createdUntranslated: 'Created as a draft. The automatic translation did not work this time: save again in a minute, or type the other language yourself.',
  created: 'Created as a draft. Publish it when you are ready.',
  published: 'Published. It is now on the public website.',
  unpublished: 'Unpublished. It is no longer on the public website.',
  deleted: 'Deleted.',
  pinned: 'Kept at the top of the homepage news.',
  unpinned: 'No longer kept at the top. It shows by date with the others.',
  uploaded: 'Uploaded.',
  replaced: 'Replaced.',
  added: 'Added.',
  removed: 'Removed.',
  live: 'You’re live. The video is on the homepage now.',
  liveEnded: 'Ended. The video is off the homepage.',
  liveExtended: 'It stays on the homepage one more hour.',
};
