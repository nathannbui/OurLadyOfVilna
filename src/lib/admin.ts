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
