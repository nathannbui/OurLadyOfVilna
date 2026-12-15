import { bindings, defineConfig } from 'cf/config';

// One Worker serves the public site, the /admin dashboard and media (ADR-001).
// Real resource IDs are filled in by `cf deploy` on first provisioning; nothing secret lives here.
export default defineConfig({
  worker: {
    name: 'our-lady-of-vilna',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      // D1: announcements, events, albums, livestream links, bulletins metadata, staff, audit log.
      DB: bindings.d1({ name: 'vilna-db' }),
      // R2: bulletin PDFs and resized photos, under random keys (BR-32).
      MEDIA: bindings.r2({ name: 'vilna-media' }),
      // Cloudflare Access: the team domain and the dashboard application's audience tag.
      ACCESS_TEAM_DOMAIN: bindings.text('REPLACE-ME.cloudflareaccess.com'),
      ACCESS_AUD: bindings.text('REPLACE-ME'),
      // Comma-separated church emails that become owners on first sign-in while the staff table is empty (D-21).
      BOOTSTRAP_OWNER_EMAILS: bindings.text(''),
    },
  },
});
