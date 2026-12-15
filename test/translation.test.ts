import { describe, expect, it } from 'vitest';
import {
  acceptable, applyJob, autoMapJson, chunks, cleanOutput, parseAutoMap, planField, unquote, withAuto,
} from '../src/lib/domain/translation';
import { anyAuto, localize } from '../src/lib/domain/content';

describe('D-24 planField: what gets translated on save', () => {
  it('translates the missing side of a new item', () => {
    const p = planField({ en: 'Parish picnic', vi: null }, null);
    expect(p.job).toEqual({ from: 'en', to: 'vi', text: 'Parish picnic' });
    expect(applyJob(p, 'Dã ngoại giáo xứ')).toEqual({ value: { en: 'Parish picnic', vi: 'Dã ngoại giáo xứ', auto: 'vi' }, failed: false });
  });

  it('works from Vietnamese to English too', () => {
    expect(planField({ en: null, vi: 'Thánh Lễ' }, null).job).toEqual({ from: 'vi', to: 'en', text: 'Thánh Lễ' });
  });

  it('leaves two human-written sides alone', () => {
    const p = planField({ en: 'A', vi: 'B' }, null);
    expect(p).toEqual({ value: { en: 'A', vi: 'B' }, job: null });
  });

  it('keeps the automatic text and its mark when nothing changed', () => {
    const prev = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    expect(planField({ en: 'Picnic', vi: 'Dã ngoại' }, prev)).toEqual({ value: prev, job: null });
  });

  it('treats a staff edit of the automatic side as theirs, never overwritten', () => {
    const prev = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    const p = planField({ en: 'Picnic', vi: 'Dã ngoại giáo xứ' }, prev);
    expect(p).toEqual({ value: { en: 'Picnic', vi: 'Dã ngoại giáo xứ' }, job: null });
    // ...and later English edits no longer touch it.
    expect(planField({ en: 'Summer picnic', vi: 'Dã ngoại giáo xứ' }, p.value).job).toBeNull();
  });

  it('translates again when the source changes and the automatic side is untouched', () => {
    const prev = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    const p = planField({ en: 'Summer picnic', vi: 'Dã ngoại' }, prev);
    expect(p.job).toEqual({ from: 'en', to: 'vi', text: 'Summer picnic' });
    expect(applyJob(p, 'Dã ngoại mùa hè').value).toEqual({ en: 'Summer picnic', vi: 'Dã ngoại mùa hè', auto: 'vi' });
  });

  it('on failure keeps the old automatic text, or leaves the side empty for a new one', () => {
    const prev = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    expect(applyJob(planField({ en: 'Summer picnic', vi: 'Dã ngoại' }, prev), null))
      .toEqual({ value: { en: 'Summer picnic', vi: 'Dã ngoại', auto: 'vi' }, failed: true });
    expect(applyJob(planField({ en: 'Picnic', vi: null }, null), null))
      .toEqual({ value: { en: 'Picnic', vi: null }, failed: true });
  });

  it('ignores line-ending and edge-space differences from the browser', () => {
    const prev = { en: 'One\n\nTwo', vi: 'Một\n\nHai', auto: 'vi' as const };
    expect(planField({ en: 'One\r\n\r\nTwo ', vi: 'Một\r\n\r\nHai' }, prev).job).toBeNull();
  });

  it('when the source is cleared, keeps the untouched machine text and translates nothing from it', () => {
    const prev = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    expect(planField({ en: null, vi: 'Dã ngoại' }, prev)).toEqual({ value: { en: null, vi: 'Dã ngoại', auto: 'vi' }, job: null });
  });

  it('a cleared field stays empty', () => {
    expect(planField({ en: '  ', vi: null }, { en: 'x', vi: 'y', auto: 'vi' })).toEqual({ value: { en: null, vi: null }, job: null });
  });
});

describe('D-24 storage and display', () => {
  it('round-trips the per-row map and drops junk', () => {
    const json = autoMapJson({ title: { en: 'a', vi: 'b', auto: 'vi' }, body: { en: 'c', vi: null, auto: 'vi' }, x: { en: 'd', vi: 'e' } });
    expect(JSON.parse(json)).toEqual({ title: 'vi' });
    expect(parseAutoMap('{"title":"vi","body":"fr"}')).toEqual({ title: 'vi' });
    expect(parseAutoMap('not json')).toEqual({});
    expect(withAuto({ en: 'a', vi: 'b' }, { title: 'vi' }, 'title')).toEqual({ en: 'a', vi: 'b', auto: 'vi' });
  });

  it('marks only text actually shown as machine-made', () => {
    const v = { en: 'Picnic', vi: 'Dã ngoại', auto: 'vi' as const };
    expect(localize(v, 'vi').auto).toBe(true);
    expect(localize(v, 'en').auto).toBe(false);
    expect(anyAuto('en', v, { en: 'x', vi: null })).toBe(false);
    expect(anyAuto('vi', { en: 'x', vi: null }, v)).toBe(true);
  });
});

describe('D-24 machine output checks', () => {
  it('splits long bodies at paragraph breaks', () => {
    const body = ['a'.repeat(1500), 'b'.repeat(1500), 'c'.repeat(100)].join('\n\n');
    expect(chunks(body, 2500)).toEqual(['a'.repeat(1500), `${'b'.repeat(1500)}\n\n${'c'.repeat(100)}`]);
    expect(chunks('short')).toEqual(['short']);
  });

  it('cleans wrappers models add', () => {
    expect(cleanOutput('```\nXin chào\n```', false)).toBe('Xin chào');
    expect(cleanOutput('Translation: Thánh Lễ Chúa Nhật', true)).toBe('Thánh Lễ Chúa Nhật');
    expect(cleanOutput('Dã ngoại\n(Note: informal)', true)).toBe('Dã ngoại');
    expect(unquote('Picnic', '“Dã ngoại”')).toBe('Dã ngoại');
    expect(unquote('"Quoted"', '"Trích"')).toBe('"Trích"');
  });

  it('refuses empty, wrong-length or link-losing answers', () => {
    expect(acceptable('Hello', '')).toBe(false);
    expect(acceptable('A fairly long sentence about the parish picnic.', 'Ừ')).toBe(false);
    expect(acceptable('Sign up at https://example.org/form today', 'Đăng ký tại example.org hôm nay')).toBe(false);
    expect(acceptable('Sign up at https://example.org/form today', 'Đăng ký tại https://example.org/form hôm nay')).toBe(true);
  });
});
