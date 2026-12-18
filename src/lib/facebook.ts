/**
 * D-32. Facebook live videos: which links staff may paste, and the embedded player's address.
 * Only a link to one video works in the player; a Page's own address does not.
 * Facebook's Share › Copy link gives a short link (facebook.com/share/v/…), which resolveFacebookVideo
 * follows to the video's own address for the player.
 */
const HOSTS = new Set(['facebook.com', 'www.facebook.com', 'm.facebook.com', 'web.facebook.com', 'fb.watch']);

/** The canonical https://www.facebook.com/… address of a video link, or null if it isn't one. */
export function facebookVideoUrl(input: string | null): string | null {
  if (!input) return null;
  let u: URL;
  try { u = new URL(input.trim()); } catch { return null; }
  if (u.protocol !== 'https:' || !HOSTS.has(u.hostname.toLowerCase())) return null;
  if (u.hostname.toLowerCase() === 'fb.watch') return /^\/[A-Za-z0-9_-]+\/?$/.test(u.pathname) ? `https://fb.watch${u.pathname}` : null;
  const path = u.pathname;
  const v = u.searchParams.get('v');
  if (/\/videos\/(?:[^/]+\/)?\d+\/?$/.test(path)) return `https://www.facebook.com${path}`;
  if (/^\/(?:watch|watch\/live)\/?$/.test(path) && v && /^\d+$/.test(v)) return `https://www.facebook.com/watch/?v=${v}`;
  if (/^\/reel\/\d+\/?$/.test(path)) return `https://www.facebook.com${path}`;
  return null;
}

/** A Share › Copy link to a video or reel (facebook.com/share/v/<code>/, /share/r/<code>/), or null. */
export function facebookShareUrl(input: string | null): string | null {
  if (!input) return null;
  let u: URL;
  try { u = new URL(input.trim()); } catch { return null; }
  if (u.protocol !== 'https:' || !HOSTS.has(u.hostname.toLowerCase())) return null;
  const m = /^\/share\/(v|r)\/([A-Za-z0-9_-]+)\/?$/.exec(u.pathname);
  return m ? `https://www.facebook.com/share/${m[1]}/${m[2]}/` : null;
}

/** A video link found in a redirect: the address itself, or the page Facebook sends a signed-out visitor to after logging in. */
function videoIn(location: string, base: string): string | null {
  let u: URL;
  try { u = new URL(location, base); } catch { return null; }
  const direct = facebookVideoUrl(u.href);
  if (direct) return direct;
  const next = u.searchParams.get('next');
  return next ? facebookVideoUrl(next) : null;
}

/**
 * The link to store for a pasted address: a video link as it is, or a share link followed to its video.
 * When Facebook won't say where a share link goes, the share link itself is kept: "Watch on Facebook" still works.
 * Returns null when the text is neither.
 */
export async function resolveFacebookVideo(input: string | null, fetcher: typeof fetch = fetch): Promise<string | null> {
  const video = facebookVideoUrl(input);
  if (video) return video;
  const share = facebookShareUrl(input);
  if (!share) return null;
  let url = share;
  try {
    for (let hop = 0; hop < 4; hop++) {
      const res = await fetcher(url, {
        redirect: 'manual',
        headers: { 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15', accept: 'text/html' },
        signal: AbortSignal.timeout(5000),
      });
      const location = res.headers.get('location');
      if (location) {
        const found = videoIn(location, url);
        if (found) return found;
        url = new URL(location, url).href;
        continue;
      }
      // No redirect: the page may name the video in its canonical link or og:url.
      if (res.ok) {
        const html = (await res.text()).slice(0, 400_000);
        const m = /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i.exec(html) ?? /<meta[^>]+property="og:url"[^>]+content="([^"]+)"/i.exec(html);
        const found = m?.[1] ? videoIn(m[1].replace(/&amp;/g, '&'), url) : null;
        if (found) return found;
      }
      break;
    }
  } catch {
    // Facebook unreachable or slow: keep the share link.
  }
  return share;
}

/** The Facebook embedded video player for a video link: muted autoplay, no post text. */
export function facebookEmbedSrc(videoUrl: string): string {
  const q = new URLSearchParams({ href: videoUrl, show_text: 'false', autoplay: 'true', mute: '1', width: '1280', height: '720' });
  return `https://www.facebook.com/plugins/video.php?${q.toString()}`;
}
