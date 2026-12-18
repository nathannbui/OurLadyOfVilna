/**
 * D-32. Facebook live videos: which links staff may paste, and the embedded player's address.
 * Only a link to one video works in the player; a Page's own address does not.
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

/** The Facebook embedded video player for a video link: muted autoplay, no post text. */
export function facebookEmbedSrc(videoUrl: string): string {
  const q = new URLSearchParams({ href: videoUrl, show_text: 'false', autoplay: 'true', mute: '1', width: '1280', height: '720' });
  return `https://www.facebook.com/plugins/video.php?${q.toString()}`;
}
