import type { APIRoute } from 'astro';
import { getEventBySlug } from '../../lib/db';
import { localize } from '../../lib/domain/content';
import { excerpt } from '../../lib/markup';

/** FR-43: add an event to your own calendar. UTC times, so every calendar app gets DST right. */
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (new TextEncoder().encode(rest).length > 74) {
    let n = 74;
    while (new TextEncoder().encode(rest.slice(0, n)).length > 74) n--;
    out.push(rest.slice(0, n));
    rest = ` ${rest.slice(n)}`;
  }
  out.push(rest);
  return out.join('\r\n');
};

export const GET: APIRoute = async ({ params, url }) => {
  const ev = await getEventBySlug(params.slug ?? '');
  if (!ev || ev.status !== 'published') return new Response('Not found', { status: 404 });
  const lang = url.searchParams.get('lang') === 'vi' ? 'vi' : 'en';
  const end = ev.endsAt ?? new Date(ev.startsAt.getTime() + 60 * 60_000);
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Our Lady of Vilna Parish//Website//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:event-${ev.id}@ourladyofvilna`,
    `DTSTAMP:${stamp(ev.updatedAt)}`,
    `DTSTART:${stamp(ev.startsAt)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(localize(ev.title, lang).text)}`,
    ...(ev.location ? [`LOCATION:${esc(ev.location)}`] : []),
    `DESCRIPTION:${esc(excerpt(localize(ev.description, lang).text, 1000))}`,
    `URL:${url.origin}/${lang}/parish-life/events/${ev.slug}/`,
    'END:VEVENT', 'END:VCALENDAR',
  ];
  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `attachment; filename="${ev.slug}.ics"` },
  });
};
