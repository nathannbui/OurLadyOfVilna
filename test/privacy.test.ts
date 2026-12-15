/**
 * US-18 (standing decision 2026-12-13): no children's data, ever.
 * AC1: the data model has no table, column or bucket for children, students, classes or RE registrations.
 * AC2: no route accepts religious education registration data.
 */
import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const FORBIDDEN = /\b(child|children|student|students|pupil|class_?roster|roster|attendance|grade_level|enrol+ment|registration|registrations|guardian|parent_?(name|phone|email)|date_of_birth|dob|allerg)/i;

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

describe('No children’s data (BR-02)', () => {
  it('AC1: migrations define no child, student, class or registration tables or columns', () => {
    for (const f of walk('migrations')) {
      const sql = readFileSync(f, 'utf8').split('\n').filter((l) => !l.trim().startsWith('--')).map((l) => l.replace(/--.*$/, '')).join('\n');
      expect(sql, f).not.toMatch(FORBIDDEN);
    }
  });

  it('AC2: no route file is about registration, and no public page has a form', () => {
    const routes = walk('src/pages');
    expect(routes.filter((r) => /regist|enrol|student|child/i.test(r))).toEqual([]);
    // Faith formation (F08) is information plus a printable PDF only.
    const re = readFileSync('src/pages/[lang]/parish-life/faith-formation/index.astro', 'utf8');
    expect(re).not.toMatch(/<form|<input|<textarea|type="file"|mailto:/i);
    // R1 has no public forms at all: every form lives behind /admin.
    for (const f of walk('src/pages').filter((r) => !r.includes('/admin/') && r.endsWith('.astro'))) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(/<form|<input|<textarea/i);
    }
  });

  it('the bucket prefixes are only bulletins, photos and event pictures', () => {
    const storage = readFileSync('src/lib/domain/uploads.ts', 'utf8');
    expect(storage).toMatch(/prefix: 'bulletins' \| 'photos' \| 'events'/);
  });
});
