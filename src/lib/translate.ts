/**
 * Live translation (D-24, ADR-004). Runs on the server when staff save; never in the visitor's browser.
 * Text goes to Cloudflare Workers AI (the same provider that hosts the site), which keeps no copy.
 * The rules for what gets translated are in domain/translation.ts; this file only talks to the model.
 */
import { env } from 'cloudflare:workers';
import type { Bilingual, Lang } from './domain/content';
import { acceptable, applyJob, chunks, cleanOutput, planField, unquote } from './domain/translation';

/** A model tuned for Southeast Asian languages, Vietnamese included. */
const MODEL = '@cf/aisingapore/gemma-sea-lion-v4-27b-it';
/** Plain translation model, the fallback for short plain text when the first model fails. */
const FALLBACK = '@cf/meta/m2m100-1.2b';
const TIMEOUT_MS = 25_000;

const NAME: Record<Lang, string> = { en: 'English', vi: 'Vietnamese' };

const system = (from: Lang, to: Lang, short: boolean) => `You translate for Our Lady of Vilna Parish, a Catholic parish in Worcester, Massachusetts, \
whose community is Vietnamese and English speaking. Translate the user's ${NAME[from]} text into natural, respectful ${NAME[to]} \
as the parish would write it.
Rules:
- Reply with the translation only: no notes, no quotes, no label.
- Use standard Vietnamese Catholic terms: Mass = Thánh Lễ, parish = giáo xứ, confession = Bí tích Hòa Giải / xưng tội, \
Eucharist = Thánh Thể, Father (priest) = Cha, the Blessed Virgin Mary = Đức Trinh Nữ Maria, Our Lady = Đức Mẹ.
- Keep names of people and places, dates, times, phone numbers, email addresses and every link exactly as written.
${short
    ? '- This is a short title or label: answer on one line.'
    : '- Keep the formatting exactly: blank lines between paragraphs, line breaks, "- " and "1. " list markers, **bold**, and [link text](url) (translate the link text, never the url).'}`;

function withTimeout<T>(p: Promise<T>): Promise<T> {
  return Promise.race([p, new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS))]);
}

/** Reads the text out of either response shape Workers AI uses (chat completion, or { response }). */
function answerText(r: unknown): string | null {
  if (!r || typeof r !== 'object') return null;
  const o = r as { response?: unknown; choices?: { message?: { content?: unknown } }[]; translated_text?: unknown };
  const c = o.choices?.[0]?.message?.content ?? o.response ?? o.translated_text;
  return typeof c === 'string' ? c : null;
}

async function viaModel(text: string, from: Lang, to: Lang, short: boolean): Promise<string | null> {
  const ai = env.AI;
  const r = await withTimeout(ai.run(MODEL as Parameters<typeof ai.run>[0], {
    messages: [{ role: 'system', content: system(from, to, short) }, { role: 'user', content: text }],
    temperature: 0.2,
    max_tokens: short ? 200 : Math.min(4096, Math.ceil(text.length * 1.5) + 200),
  } as never));
  const raw = answerText(r);
  if (raw === null) return null;
  const out = unquote(text, cleanOutput(raw, short));
  return acceptable(text, out) ? out : null;
}

async function viaFallback(text: string, from: Lang, to: Lang): Promise<string | null> {
  const ai = env.AI;
  const r = await withTimeout(ai.run(FALLBACK as Parameters<typeof ai.run>[0], { text, source_lang: from, target_lang: to } as never));
  const out = answerText(r)?.trim() ?? '';
  return acceptable(text, out) ? out : null;
}

const isPlain = (s: string) => !/\*\*|\[[^\]]*\]\(|https?:\/\/|\n/.test(s);

/** Translates one piece of text, or returns null (the save still goes ahead; staff are told). */
export async function translateText(text: string, from: Lang, to: Lang, short: boolean): Promise<string | null> {
  // Local development without a Cloudflare login: DEV_FAKE_TRANSLATE=1 in .env.development.local marks text instead.
  if (import.meta.env.DEV && import.meta.env['DEV_FAKE_TRANSLATE'] === '1') return `[${to.toUpperCase()}] ${text}`;
  try {
    if (!env.AI) return null;
    const pieces = short ? [text] : chunks(text);
    const done = await Promise.all(pieces.map(async (p) => {
      try {
        return (await viaModel(p, from, to, short)) ?? (isPlain(p) ? await viaFallback(p, from, to) : null);
      } catch (e) {
        console.warn('[translate] model failed', e instanceof Error ? e.message : e);
        return isPlain(p) ? await viaFallback(p, from, to).catch(() => null) : null;
      }
    }));
    return done.every((d): d is string => d !== null) ? done.join('\n\n') : null;
  } catch (e) {
    console.warn('[translate] unavailable', e instanceof Error ? e.message : e);
    return null;
  }
}

/**
 * Fills in missing languages for a set of fields (D-24). `prev` is the saved item, or null for a new one.
 * `long` names the fields that are bodies (formatting kept). Returns the values to save and whether any
 * translation failed, so the page can say so.
 */
export async function autoTranslate<K extends string>(
  next: Record<K, Bilingual>,
  prev: Record<K, Bilingual> | null,
  long: readonly NoInfer<K>[] = [],
): Promise<{ values: Record<K, Bilingual>; failed: boolean }> {
  const keys = Object.keys(next) as K[];
  const results = await Promise.all(keys.map(async (k) => {
    const planned = planField(next[k], prev?.[k] ?? null);
    const out = planned.job ? await translateText(planned.job.text, planned.job.from, planned.job.to, !long.includes(k)) : null;
    return [k, applyJob(planned, out)] as const;
  }));
  return {
    values: Object.fromEntries(results.map(([k, r]) => [k, r.value])) as Record<K, Bilingual>,
    failed: results.some(([, r]) => r.failed),
  };
}
