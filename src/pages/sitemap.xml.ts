import type { APIRoute } from 'astro';
import { LANGS } from '../lib/i18n';
import { publicAnnouncements, publicEvents, listAlbums } from '../lib/db';
import { sacraments, visible } from '../content/parish';

/** NFR-14: both languages, with alternates. */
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
  const loc = (lang: string, p: string) => `${origin}/${lang}/${p ? `${p}/` : ''}`;
  const body = paths.flatMap((p) => LANGS.map((lang) => `<url><loc>${loc(lang, p)}</loc>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${loc(l, p)}"/>`).join('')}</url>`)).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
