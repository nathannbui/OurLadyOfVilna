import { describe, it, expect } from 'vitest';
import { facebookVideoUrl, facebookEmbedSrc } from '../src/lib/facebook';
import { massAt } from '../src/lib/domain/mass';
import { toParish, fromParish } from '../src/lib/domain/time';
import { massSchedule } from '../src/content/parish';

describe('facebookVideoUrl (D-32)', () => {
  it('accepts links to one video and makes them canonical', () => {
    expect(facebookVideoUrl('https://www.facebook.com/ourladyofvilna/videos/1234567890/')).toBe('https://www.facebook.com/ourladyofvilna/videos/1234567890/');
    expect(facebookVideoUrl('https://m.facebook.com/ourladyofvilna/videos/1234567890')).toBe('https://www.facebook.com/ourladyofvilna/videos/1234567890');
    expect(facebookVideoUrl('https://www.facebook.com/watch/live/?v=987654321&ref=watch_permalink')).toBe('https://www.facebook.com/watch/?v=987654321');
    expect(facebookVideoUrl('https://www.facebook.com/watch/?v=987654321')).toBe('https://www.facebook.com/watch/?v=987654321');
    expect(facebookVideoUrl('https://fb.watch/abC12_-x/')).toBe('https://fb.watch/abC12_-x/');
    expect(facebookVideoUrl(' https://www.facebook.com/reel/555/ ')).toBe('https://www.facebook.com/reel/555/');
  });
  it('refuses page addresses, other sites and plain http', () => {
    expect(facebookVideoUrl('https://www.facebook.com/ourladyofvilna')).toBeNull();
    expect(facebookVideoUrl('https://www.facebook.com/ourladyofvilna/live')).toBeNull();
    expect(facebookVideoUrl('http://www.facebook.com/x/videos/123')).toBeNull();
    expect(facebookVideoUrl('https://evil.example/facebook.com/videos/123')).toBeNull();
    expect(facebookVideoUrl('https://www.facebook.com.evil.example/x/videos/123')).toBeNull();
    expect(facebookVideoUrl('not a link')).toBeNull();
  });
  it('builds a muted autoplay player address', () => {
    const src = new URL(facebookEmbedSrc('https://www.facebook.com/x/videos/123/'));
    expect(src.origin + src.pathname).toBe('https://www.facebook.com/plugins/video.php');
    expect(src.searchParams.get('href')).toBe('https://www.facebook.com/x/videos/123/');
    expect(src.searchParams.get('autoplay')).toBe('true');
    expect(src.searchParams.get('mute')).toBe('1');
  });
});

describe('massAt (D-32)', () => {
  it('names the scheduled Mass a stream started near', () => {
    // Sunday 2026-12-20 at 9:52 AM in Worcester: the 10:00 AM Mass.
    expect(massAt(massSchedule.masses, fromParish(2026, 12, 20, 9, 52), toParish)?.id).toBe('sun-1000');
    // Saturday 5:50 PM: the 6:00 PM Mass.
    expect(massAt(massSchedule.masses, fromParish(2026, 12, 19, 17, 50), toParish)?.id).toBe('sat-1800');
  });
  it('names none when no Mass is near', () => {
    expect(massAt(massSchedule.masses, fromParish(2026, 12, 21, 19, 0), toParish)).toBeNull(); // Monday evening
    expect(massAt(massSchedule.masses, fromParish(2026, 12, 20, 12, 0), toParish)).toBeNull(); // Sunday noon
  });
});
