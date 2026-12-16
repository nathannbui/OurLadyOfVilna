/**
 * FR-34 and NFR-07: announcement and event bodies allow paragraphs, **bold**, *italic*, links and lists only.
 * Input is plain text. Everything is HTML-escaped first; only the tiny syntax below becomes markup.
 *
 *   Blank line           → new paragraph
 *   **bold**             → <strong>
 *   *italic*             → <em> (no space just inside the stars, so "* item" stays a list and 2 * 3 stays text)
 *   [text](https://…)    → link (http, https, mailto and tel only)
 *   - item / * item      → bulleted list
 *   1. item              → numbered list
 *   bare https://… URL   → link
 */

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const SAFE_URL = /^(https?:\/\/|mailto:|tel:)[^\s"'<>]+$/i;

const BOLD = /\*\*(?=\S)([^*]*?\S)\*\*/g;
const ITALIC = /(^|[^*\w])\*(?=[^\s*])([^*]*?[^\s*])\*(?![*\w])/g;
const emphasis = (s: string) => s.replace(ITALIC, '$1<em>$2</em>').replace(BOLD, '<strong>$1</strong>');

function inline(raw: string): string {
  let s = escapeHtml(raw);
  // [text](url) — the url is already escaped, so quotes cannot break out of the attribute.
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text: string, url: string) => {
    const real = url.replace(/&amp;/g, '&');
    if (!SAFE_URL.test(real)) return m;
    const external = /^https?:/i.test(real);
    return `<a href="${url}"${external ? ' rel="noopener noreferrer"' : ''}>${text}</a>`;
  });
  // Bare URLs not already inside an href or link text.
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (_m, pre: string, url: string) =>
    `${pre}<a href="${url}" rel="noopener noreferrer">${url}</a>`,
  );
  // Emphasis may wrap a link, but never reaches inside a tag: a * in a link address is left alone.
  const tags: string[] = [];
  const held = s.replace(/<[^>]+>/g, (tag) => `\u0000${tags.push(tag) - 1}\u0000`);
  return emphasis(held).replace(/\u0000(\d+)\u0000/g, (_m, i: string) => tags[Number(i)]!);
}

export function renderBody(text: string | null | undefined): string {
  if (!text) return '';
  const blocks = text.replace(/\r\n?/g, '\n').trim().split(/\n\s*\n/);
  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trimEnd());
      if (lines.every((l) => /^\s*[-*]\s+/.test(l))) {
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-*]\s+/, ''))}</li>`).join('')}</ul>`;
      }
      if (lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\s*\d+[.)]\s+/, ''))}</li>`).join('')}</ol>`;
      }
      return `<p>${lines.map(inline).join('<br>')}</p>`;
    })
    .join('\n');
}

/** A short plain-text excerpt for lists and meta descriptions. */
export function excerpt(text: string | null | undefined, max = 160): string {
  if (!text) return '';
  const plain = text
    .replace(/\r\n?/g, '\n') // forms send line breaks as CRLF
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // One list item after another reads as a run of phrases: "Bring a friend; Bring a dish".
    .replace(/^(\s*(?:[-*]|\d+[.)])\s+.*[^.!?:;,\s])(?=\n\s*(?:[-*]|\d+[.)])\s)/gm, '$1;')
    .replace(/^\s*([-*]|\d+[.)])\s+/gm, '')
    .replace(ITALIC, '$1$2')
    .replace(BOLD, '$1')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length <= max ? plain : `${plain.slice(0, max - 1).trimEnd()}…`;
}
