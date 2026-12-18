import { describe, it, expect } from 'vitest';
import { facebookVideoUrl, facebookEmbedSrc, facebookShareUrl, resolveFacebookVideo } from '../src/lib/facebook';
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

describe('Facebook share links (D-32)', () => {
  const share = 'https://www.facebook.com/share/v/1FsdWJkxxU/';
  const redirect = (location: string) => new Response(null, { status: 302, headers: { location } });

  it('recognises Share › Copy links', () => {
    expect(facebookShareUrl(share)).toBe(share);
    expect(facebookShareUrl('https://m.facebook.com/share/r/AbC_9/')).toBe('https://www.facebook.com/share/r/AbC_9/');
    expect(facebookShareUrl('https://www.facebook.com/share/p/1AbC/')).toBeNull(); // a post, not a video
    expect(facebookShareUrl('https://www.facebook.com/ourladyofvilna')).toBeNull();
  });
  it('follows a share link to the video', async () => {
    const fake = (async () => redirect('https://www.facebook.com/ourladyofvilna/videos/1234567890/')) as unknown as typeof fetch;
    expect(await resolveFacebookVideo(share, fake)).toBe('https://www.facebook.com/ourladyofvilna/videos/1234567890/');
  });
  it('reads the video from a redirect to the login page', async () => {
    const fake = (async () => redirect('https://www.facebook.com/login/?next=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D987654321')) as unknown as typeof fetch;
    expect(await resolveFacebookVideo(share, fake)).toBe('https://www.facebook.com/watch/?v=987654321');
  });
  it('reads the video from the page when there is no redirect', async () => {
    const fake = (async () => new Response('<html><head><link rel="canonical" href="https://www.facebook.com/ourladyofvilna/videos/555/"></head></html>', { status: 200 })) as unknown as typeof fetch;
    expect(await resolveFacebookVideo(share, fake)).toBe('https://www.facebook.com/ourladyofvilna/videos/555/');
  });
  it('keeps the share link when Facebook cannot be reached', async () => {
    const fake = (async () => { throw new Error('offline'); }) as unknown as typeof fetch;
    expect(await resolveFacebookVideo(share, fake)).toBe(share);
  });
  it('passes video links through and refuses everything else', async () => {
    const never = (async () => { throw new Error('should not fetch'); }) as unknown as typeof fetch;
    expect(await resolveFacebookVideo('https://www.facebook.com/x/videos/1/', never)).toBe('https://www.facebook.com/x/videos/1/');
    expect(await resolveFacebookVideo('https://www.facebook.com/ourladyofvilna', never)).toBeNull();
  });
});
