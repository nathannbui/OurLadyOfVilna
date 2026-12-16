import type { APIRoute } from 'astro';
import { publicAnnouncements, publicEvents, listAlbums } from '../lib/db';
import { sacraments, visible } from '../content/parish';

/** NFR-14 and D-26: one address per page; the language follows the visitor's choice. */
export const GET: APIRoute = async ({ site, url }) => {
  const origin = (site ?? url).origin;
  const [ann, ev, albums] = await Promise.all([publicAnnouncements(), publicEvents(), listAlbums(true)]);
  const paths = [
    '', 'our-parish', 'our-parish/history', 'our-parish/mission', 'mass-times', 'mass-times/livestream',
    'parish-life', 'parish-life/bulletin', 'parish-life/faith-formation', 'parish-life/parish-groups',
    'parish-life/news', 'parish-life/events', 'parish-life/gallery', 'prayer-cards', 'contact',
    ...sacraments.filter(visible).map((x) => `parish-life/faith-formation/${x.slug}`),
    ...ann.map((a) => `parish-life/news/${a.slug}`),
    ...ev.upcoming.map((e) => `parish-life/events/${e.slug}`),
    ...albums.map((a) => `parish-life/gallery/${a.slug}`),
  ];
  const body = paths.map((p) => `<url><loc>${origin}/${p ? `${p}/` : ''}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${body}</urlset>`, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
