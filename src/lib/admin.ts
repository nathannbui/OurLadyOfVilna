/** Shared dashboard helpers. */
import { isPubliclyVisible, type Status } from './domain/content';
import { toParishLocalInput } from './domain/time';

export type Shown = 'published' | 'draft' | 'scheduled' | 'expired';
export function shownStatus(i: { status: Status; publishAt?: Date | null; expiresAt?: Date | null }, now = new Date()): Shown {
  if (i.status === 'draft') return 'draft';
  if (isPubliclyVisible({ status: i.status, publishAt: i.publishAt ?? null, expiresAt: i.expiresAt ?? null }, now)) return 'published';
  return i.publishAt && now < i.publishAt ? 'scheduled' : 'expired';
}
export const STATUS_LABEL: Record<Shown, string> = { published: 'Published', draft: 'Draft', scheduled: 'Scheduled', expired: 'Expired' };
export const inputValue = (d: Date | null | undefined) => (d ? toParishLocalInput(d) : '');
export const adminDate = (d: Date) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }).format(d);
export const redirect = (to: string, msg?: string) =>
  new Response(null, { status: 303, headers: { location: msg ? `${to}${to.includes('?') ? '&' : '?'}msg=${msg}` : to } });

/** Morning, afternoon or evening in the parish's time zone, for the dashboard greeting. */
export function partOfDay(now = new Date()): 'morning' | 'afternoon' | 'evening' {
  const h = Number(new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', hourCycle: 'h23' }).format(now));
  return h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
}

/** A short, relative time for the activity feed: "just now", "5 minutes ago", "yesterday", or the date. */
export function ago(d: Date, now = new Date()): string {
  const s = Math.round((now.getTime() - d.getTime()) / 1000);
  if (s < 60) return 'just now';
  const m = Math.round(s / 60);
  if (m < 60) return `${m} minute${m === 1 ? '' : 's'} ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} hour${h === 1 ? '' : 's'} ago`;
  const days = Math.round(h / 24);
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  return new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', dateStyle: 'medium' }).format(d);
}

const VERB: Record<string, string> = {
  create: 'created', update: 'edited', publish: 'published', unpublish: 'unpublished', delete: 'deleted',
  pin: 'pinned', unpin: 'unpinned', upload: 'uploaded', staff_add: 'added', staff_remove: 'removed', staff_role: 'changed the role of',
};
const NOUN: Record<string, string> = {
  announcement: 'the announcement', event: 'the event', album: 'the album', photo: 'a photo', bulletin: 'a bulletin',
  livestream: 'a livestream link', staff: 'a staff member',
};
/** One activity-log row as a sentence: "published the announcement “Christmas Mass schedule”". Never contents (BR-42). */
export function describeActivity(action: string, itemType: string, title?: string | null, count = 1): string {
  const verb = VERB[action] ?? action.replace('_', ' ');
  if (itemType === 'photo' && count > 1) return `${verb} ${count} photos`;
  if (action === 'live_start') return 'showed the livestream on the homepage';
  if (action === 'live_end') return 'took the livestream off the homepage';
  if (action === 'live_extend') return 'kept the livestream on the homepage an hour longer';
  if (action === 'pin' || action === 'unpin') return `${action === 'pin' ? 'kept' : 'stopped keeping'} ${title ? `“${title}”` : 'an announcement'} at the top of the homepage`;
  if ((itemType === 'event' || itemType === 'announcement') && action === 'upload') return `added a picture to the ${itemType}${title ? ` “${title}”` : ''}`;
  const noun = NOUN[itemType] ?? itemType;
  return title && /^the /.test(noun) ? `${verb} ${noun} “${title}”` : `${verb} ${noun}`;
}
/** Where an activity row's item can be opened, if it still exists. */
export const ACTIVITY_LINK: Record<string, string> = { announcement: 'announcements', event: 'events', album: 'albums' };

/** Joins neighbouring rows by the same person doing the same thing to the same kind of item, for the home feed. */
export function groupActivity<T extends { actorName: string; action: string; itemType: string; itemId: number | null }>(rows: T[]): (T & { count: number })[] {
  const out: (T & { count: number })[] = [];
  for (const r of rows) {
    const prev = out.at(-1);
    if (prev && prev.actorName === r.actorName && prev.action === r.action && prev.itemType === r.itemType && (r.itemType === 'photo' || prev.itemId === r.itemId)) prev.count++;
    else out.push({ ...r, count: 1 });
  }
  return out;
}
