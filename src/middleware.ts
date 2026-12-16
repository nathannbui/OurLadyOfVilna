import { defineMiddleware } from 'astro:middleware';
import { authenticate } from './lib/auth';
import { LANG_COOKIE, preferredLang } from './lib/i18n';

const SECURITY_HEADERS: Record<string, string> = {
  // Complements the <meta> CSP Astro generates (NFR-07); these directives only work as headers.
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

/** Paths that are not language pages: the dashboard, files, feeds and the platform's own. */
const NOT_A_PAGE = /^\/(admin|media|calendar|_astro|_image|images|cdn-cgi)(\/|$)|^\/(sitemap\.xml|robots\.txt|favicon\.(svg|ico)|apple-touch-icon\.png)$/;

const DENIED_HTML = (title: string, text: string) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}</title></head>
<body style="font:18px/1.6 system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem">
<h1>${title}</h1><p>${text}</p><p><a href="/">Go to the public website</a></p></body></html>`;

export const onRequest = defineMiddleware(async (context, next) => {
  if (import.meta.env.DEV) {
    const { ensureDevSchema } = await import('./lib/dev-migrate');
    await ensureDevSchema();
  }

  const { pathname } = context.url;
  // One URL per page: add the trailing slash to page paths (files such as /media/x.pdf are left alone).
  if ((context.request.method === 'GET' || context.request.method === 'HEAD') && !pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(pathname)) {
    return context.redirect(`${pathname}/${context.url.search}`, 301);
  }
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');
  const isRead = context.request.method === 'GET' || context.request.method === 'HEAD';

  // D-26: /en/… and /vi/… are the language switch (and old links). Remember the choice, go to the plain address.
  const prefixed = isRead ? /^\/(en|vi)(\/.*)?$/.exec(pathname) : null;
  if (prefixed) {
    // FR-03: a functional cookie that remembers the language on this device; no tracking.
    const cookie = `${LANG_COOKIE}=${prefixed[1]}; Path=/; Max-Age=31536000; SameSite=Lax${context.url.protocol === 'https:' ? '; Secure' : ''}`;
    return new Response(null, {
      status: 302, // not 301: browsers would cache it and skip the cookie on the next switch
      headers: { location: `${prefixed[2] || '/'}${context.url.search}`, 'cache-control': 'no-store', 'set-cookie': cookie, ...SECURITY_HEADERS },
    });
  }

  // The homepage has one address, /. (/home/ was the name staff used for it.)
  if (isRead && pathname === '/home/') return context.redirect(`/${context.url.search}`, 301);

  // D-26: a plain page address is rendered by the internal /en/ or /vi/ route for the visitor's language.
  if (isRead && !isAdmin && !NOT_A_PAGE.test(pathname) && !/\.[a-z0-9]+$/i.test(pathname)) {
    const lang = preferredLang(context.cookies.get(LANG_COOKIE)?.value, context.request.headers.get('accept-language'));
    context.locals.lang = lang;
    context.locals.publicPath = pathname;
    const response = await next(`/${lang}${pathname}`);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!response.headers.has(k)) response.headers.set(k, v);
    response.headers.set('content-language', lang);
    response.headers.append('vary', 'Cookie, Accept-Language');
    if (!response.headers.has('cache-control')) response.headers.set('cache-control', 'private, no-cache');
    return response;
  }

  if (isAdmin && !context.isPrerendered) {
    // FR-100, NFR-06: every dashboard page and action is checked here, before any data is read.
    const auth = await authenticate(context.request);
    if (!auth.ok) {
      const [title, text] =
        auth.reason === 'misconfigured'
          ? ['Dashboard not configured', 'Cloudflare Access is not set up for this site yet. See docs/operations/README.md.']
          : auth.reason === 'not-allowed'
            ? ['No access', 'You are signed in, but this account is not on the parish staff list. Ask a dashboard owner to add you.']
            : ['Sign-in required', 'Please sign in with your church email address to use the staff dashboard.'];
      return new Response(DENIED_HTML(title, text), {
        status: auth.reason === 'no-identity' ? 401 : 403,
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', ...SECURITY_HEADERS },
      });
    }
    context.locals.staff = auth.staff;
  }

  const response = await next();
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) if (!response.headers.has(k)) response.headers.set(k, v);
  if (isAdmin) {
    response.headers.set('cache-control', 'no-store');
    response.headers.set('x-robots-tag', 'noindex, nofollow');
  }
  return response;
});
