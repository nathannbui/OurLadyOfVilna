import type { APIRoute } from 'astro';
import { LANGS } from '../lib/i18n';
import { publicAnnouncements, publicEvents, listAlbums } from '../lib/db';
import { sacraments, visible } from '../content/parish';

/** NFR-14: both languages, with alternates. */
export const GET: APIRoute = async ({ site, url }) => {
  const origin = (site ?? url).origin;
  const [ann, ev, albums] = await Promise.all([publicAnnouncements(), publicEvents(), listAlbums(true)]);
  const paths = [
    '', 'about', 'worship', 'worship/livestream', 'religious-education', 'community', 'community/ministries',
    'community/events', 'community/gallery', 'news', 'news/bulletins', 'contact',
    ...(sacraments.some(visible) ? ['sacraments'] : []),
    ...sacraments.filter(visible).map((x) => `sacraments/${x.slug}`),
    ...ann.map((a) => `news/${a.slug}`),
    ...ev.upcoming.map((e) => `community/events/${e.slug}`),
    ...albums.map((a) => `community/gallery/${a.slug}`),
  ];
  const loc = (lang: string, p: string) => `${origin}/${lang}/${p ? `${p}/` : ''}`;
  const body = paths.flatMap((p) => LANGS.map((lang) => `<url><loc>${loc(lang, p)}</loc>${LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${loc(l, p)}"/>`).join('')}</url>`)).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${body}</urlset>`, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
};
