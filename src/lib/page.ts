import { isLang, type Lang } from './i18n';

/**
 * The language of the internal /[lang]/ route the middleware rewrote to (D-26), or null (the page then returns 404).
 * Visitors never see these routes: /en/… and /vi/… in the address bar only switch the language.
 */
export const langParam = (params: Record<string, string | undefined>): Lang | null => (isLang(params['lang']) ? params['lang'] : null);

export const notFound = () => new Response(null, { status: 404 });
