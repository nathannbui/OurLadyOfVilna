/**
 * Local development only: applies migrations/*.sql to the local D1 database on the first request,
 * recording them in the same `d1_migrations` table that `cf d1 migrations apply` uses in production.
 * Imported behind `import.meta.env.DEV`, so it is not part of production builds.
 */
import { env } from 'cloudflare:workers';

const files = import.meta.glob('/migrations/*.sql', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
let done: Promise<void> | null = null;

export function ensureDevSchema(): Promise<void> {
  done ??= (async () => {
    const db = env.DB;
    await db.prepare(
      'CREATE TABLE IF NOT EXISTS d1_migrations (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE, applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP)',
    ).run();
    const { results } = await db.prepare('SELECT name FROM d1_migrations').all<{ name: string }>();
    const applied = new Set(results.map((r) => r.name));
    for (const path of Object.keys(files).sort()) {
      const name = path.split('/').pop()!;
      if (applied.has(name)) continue;
      const statements = files[path]!
        .split('\n').filter((l) => !l.trim().startsWith('--')).join('\n')
        .split(/;\s*(?:\n|$)/).map((s) => s.trim()).filter(Boolean);
      await db.batch([...statements.map((s) => db.prepare(s)), db.prepare('INSERT INTO d1_migrations (name) VALUES (?)').bind(name)]);
      console.log(`[dev] applied migration ${name}`);
    }
  })();
  return done;
}
