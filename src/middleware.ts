import { defineMiddleware } from 'astro:middleware';
import { authenticate } from './lib/auth';

const SECURITY_HEADERS: Record<string, string> = {
  // Complements the <meta> CSP Astro generates (NFR-07); these directives only work as headers.
  'Content-Security-Policy': "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};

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
