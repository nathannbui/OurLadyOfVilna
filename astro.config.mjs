// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://ourladyofvilna.org', // placeholder until D-19 (domain) is decided
  output: 'server',
  trailingSlash: 'ignore',
  session: false,
  // Components and page bodies are React (.tsx), rendered on the server; interactive parts hydrate as islands.
  integrations: [react()],
  adapter: cloudflare({
    // Photos are resized in the browser before upload (FR-71), so no paid image transforms are needed.
    imageService: 'passthrough',
    // Dev and builds never connect to the Cloudflare account (no login needed, CI stays offline). The deployed
    // Worker still has every binding, Workers AI included (D-24).
    remoteBindings: false,
  }),
  security: {
    checkOrigin: true,
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: blob:",
        "font-src 'self'",
        "connect-src 'self'",
        // D-32: the Facebook player shows a live Mass on the homepage and the Livestream page.
        "frame-src https://www.facebook.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
    },
  },
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
