/** Rules shared by announcements and events (BR-10 to BR-15, BR-21). */

export type Lang = 'en' | 'vi';
export type Status = 'draft' | 'published';

export interface Bilingual {
  en: string | null;
  vi: string | null;
  /** Which side was filled in by machine translation, if any (D-24). */
  auto?: Lang;
}

const filled = (s: string | null | undefined): s is string => typeof s === 'string' && s.trim().length > 0;

export type ValidationError = { field: string; message: string };

/** BR-10: an item needs a title in at least one language to be saved or published. */
export function checkTitle(title: Bilingual): ValidationError | null {
  return filled(title.en) || filled(title.vi)
    ? null
    : { field: 'title', message: 'Add a title in English or Vietnamese.' };
}

/** BR-11: published, and now inside [publishAt, expiresAt). */
export function isPubliclyVisible(
  item: { status: Status; publishAt: Date | null; expiresAt: Date | null },
  now: Date,
): boolean {
  if (item.status !== 'published') return false;
  if (item.publishAt && now < item.publishAt) return false;
  if (item.expiresAt && now >= item.expiresAt) return false;
  return true;
}

/** BR-13: expiry must be after the publish date (or after now when no publish date is set). */
export function checkExpiry(publishAt: Date | null, expiresAt: Date | null, now: Date): ValidationError | null {
  if (!expiresAt) return null;
  const start = publishAt ?? now;
  return expiresAt > start
    ? null
    : { field: 'expiresAt', message: 'The expiry date must be after the publish date.' };
}

/** BR-14: an event's end, if set, must be at or after its start. */
export function checkEventRange(start: Date | null, end: Date | null): ValidationError | null {
  if (!start) return { field: 'startsAt', message: 'Add a start date and time.' };
  if (end && end < start) return { field: 'endsAt', message: 'The end must be at or after the start.' };
  return null;
}

/** BR-15: upcoming until its end, or its start when there is no end. */
export function isUpcoming(event: { startsAt: Date; endsAt: Date | null }, now: Date): boolean {
  return now < (event.endsAt ?? event.startsAt);
}

export interface Localized {
  text: string;
  /** True when the visitor's language was missing and the other language is shown instead. */
  untranslated: boolean;
  /** The language the text is actually in, for the lang attribute. */
  lang: Lang;
  /** True when the text shown was machine-translated (D-24). */
  auto: boolean;
}

/** BR-12: show the visitor's language, else the other one with a "not yet translated" flag. Never hide. */
export function localize(value: Bilingual, lang: Lang): Localized {
  const other: Lang = lang === 'en' ? 'vi' : 'en';
  if (filled(value[lang])) return { text: value[lang], untranslated: false, lang, auto: value.auto === lang };
  if (filled(value[other])) return { text: value[other], untranslated: true, lang: other, auto: value.auto === other };
  return { text: '', untranslated: false, lang, auto: false };
}

/** D-24: whether any of an item's fields, as shown in this language, was machine-translated. */
export const anyAuto = (lang: Lang, ...values: Bilingual[]) => values.some((v) => localize(v, lang).auto);

export const MAX_PINNED = 3;

/** BR-21: at most 3 pinned at once. Returns the IDs staff must choose from to unpin, or null if OK. */
export function pinConflict(currentlyPinned: number[], toPin: number): number[] | null {
  if (currentlyPinned.includes(toPin)) return null;
  return currentlyPinned.length >= MAX_PINNED ? currentlyPinned : null;
}
