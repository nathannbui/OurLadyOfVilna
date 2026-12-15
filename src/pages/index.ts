import type { APIRoute } from 'astro';
import { LANG_COOKIE, preferredLang } from '../lib/i18n';

/** US-01 AC3: the root sends visitors to their remembered (or browser) language. */
export const GET: APIRoute = ({ cookies, request, redirect }) => {
  const lang = preferredLang(cookies.get(LANG_COOKIE)?.value, request.headers.get('accept-language'));
  return redirect(`/${lang}/`, 302);
};
