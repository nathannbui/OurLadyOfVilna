import { LANGS, isLang, type Lang } from './i18n';

/** For on-demand pages: the validated language from the URL, or null (the page then returns 404). */
export const langParam = (params: Record<string, string | undefined>): Lang | null => (isLang(params['lang']) ? params['lang'] : null);

/** For prerendered pages. */
export const langPaths = () => LANGS.map((lang) => ({ params: { lang } }));

export const notFound = () => new Response(null, { status: 404 });
