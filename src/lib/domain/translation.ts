/**
 * Live translation (D-24, ADR-004): staff write a field in one language; the other is filled in by machine
 * translation when they save, and marked as such. These are the rules, kept pure so they can be tested.
 *
 *  - One side written, the other empty            → translate it, and mark the new side as automatic.
 *  - Both written, neither automatic              → leave both alone (people wrote them).
 *  - The automatic side was edited by staff       → it becomes theirs: no longer automatic, never overwritten.
 *  - The written side changed, the automatic not  → translate again, so the two stay in step.
 *  - Nothing changed                              → keep the automatic text and its mark.
 */
import type { Bilingual, Lang } from './content';

export const other = (l: Lang): Lang => (l === 'en' ? 'vi' : 'en');
const norm = (s: string | null | undefined) => (s ?? '').replace(/\r\n?/g, '\n').trim();
const has = (s: string | null | undefined) => norm(s).length > 0;

export interface Job { from: Lang; to: Lang; text: string }
export interface Planned { value: Bilingual; job: Job | null }

/** Decides what one field needs, from what staff submitted (next) and what was saved before (prev). */
export function planField(next: Bilingual, prev: Bilingual | null): Planned {
  const en = has(next.en) ? next.en : null;
  const vi = has(next.vi) ? next.vi : null;
  const prevAuto = prev?.auto;

  if (!en && !vi) return { value: { en: null, vi: null }, job: null };

  if (!en || !vi) {
    const src: Lang = en ? 'en' : 'vi';
    const text = (en ?? vi)!;
    const base: Bilingual = src === 'en' ? { en: text, vi: null } : { en: null, vi: text };
    // The only text left is machine-made and untouched (its source was cleared): keep it, translate nothing from it.
    if (prevAuto === src && norm(prev?.[src]) === norm(text)) return { value: { ...base, auto: src }, job: null };
    return { value: base, job: { from: src, to: other(src), text } };
  }

  const both: Bilingual = { en, vi };
  if (!prevAuto || !prev) return { value: both, job: null };
  const human = other(prevAuto);
  if (norm(both[prevAuto]) !== norm(prev[prevAuto])) return { value: both, job: null }; // staff corrected it: theirs now
  if (norm(both[human]) !== norm(prev[human])) {
    // The source changed: translate again. Until that succeeds, the old automatic text stays (still marked).
    return { value: { ...both, auto: prevAuto }, job: { from: human, to: prevAuto, text: both[human]! } };
  }
  return { value: { ...both, auto: prevAuto }, job: null };
}

/** Applies a finished job. A failed job (null) leaves the planned value as it was. */
export function applyJob(planned: Planned, result: string | null): { value: Bilingual; failed: boolean } {
  if (!planned.job) return { value: planned.value, failed: false };
  if (result === null) return { value: planned.value, failed: true };
  return { value: { ...planned.value, [planned.job.to]: result, auto: planned.job.to }, failed: false };
}

// ---- storage: one JSON column per table, { "title": "vi", "body": "vi" } ----

export function parseAutoMap(json: string | null | undefined): Record<string, Lang> {
  try {
    const v: unknown = JSON.parse(json ?? '{}');
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    return Object.fromEntries(Object.entries(v).filter((e): e is [string, Lang] => e[1] === 'en' || e[1] === 'vi'));
  } catch {
    return {};
  }
}
export function autoMapJson(fields: Record<string, Bilingual>): string {
  const out: Record<string, Lang> = {};
  for (const [k, v] of Object.entries(fields)) if (v.auto && has(v[v.auto])) out[k] = v.auto;
  return JSON.stringify(out);
}
export const withAuto = (value: Bilingual, map: Record<string, Lang>, field: string): Bilingual => {
  const a = map[field];
  return a ? { ...value, auto: a } : value;
};

// ---- the machine's text: split long bodies, clean the answer, refuse a bad one ----

/** Splits a body at blank lines into pieces of at most `max` characters (a single long paragraph stays whole). */
export function chunks(text: string, max = 2500): string[] {
  const paras = text.replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/);
  const out: string[] = [];
  let cur = '';
  for (const p of paras) {
    if (cur && cur.length + p.length + 2 > max) { out.push(cur); cur = p; }
    else cur = cur ? `${cur}\n\n${p}` : p;
  }
  if (cur) out.push(cur);
  return out;
}

const URL_RE = /(https?:\/\/[^\s<>()\]]+|mailto:[^\s<>()\]]+|tel:[^\s<>()\]]+)/g;

/** Strips what models like to wrap answers in: code fences, quotes, a "Translation:" label. */
export function cleanOutput(raw: string, short: boolean): string {
  let s = raw.replace(/\r\n?/g, '\n').trim();
  s = s.replace(/^```[a-z]*\n?/i, '').replace(/\n?```$/, '').trim();
  s = s.replace(/^(translation|bản dịch|vietnamese|english|tiếng việt|tiếng anh)\s*:\s*/i, '').trim();
  if (short) s = s.split('\n')[0]!.trim();
  return s;
}

/** Models sometimes put the whole answer in quotes; drop them unless the source was quoted too. */
export function unquote(source: string, out: string): string {
  const q = /^["“].*["”]$/s;
  return q.test(out) && !q.test(source.trim()) ? out.slice(1, -1).trim() : out;
}

/** Refuses an answer that cannot be right: empty, wildly the wrong length, or missing a link the source has. */
export function acceptable(source: string, out: string): boolean {
  if (!out.trim()) return false;
  const ratio = out.length / Math.max(1, source.length);
  if (source.length > 20 && (ratio < 0.3 || ratio > 4)) return false;
  for (const url of source.match(URL_RE) ?? []) if (!out.includes(url)) return false;
  return true;
}
