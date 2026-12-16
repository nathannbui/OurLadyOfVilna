/**
 * Formatting buttons above announcement and event text boxes (textarea[data-format]).
 * They write the same plain-text marks staff could type themselves (src/lib/markup.ts), so the
 * text box still works without JavaScript and nothing but plain text is ever saved.
 *
 *   Bold **text**  ·  Italic *text*  ·  Link [text](https://)  ·  Bulleted list "- "  ·  Numbered list "1. "
 *   Shortcuts: Ctrl/⌘+B, Ctrl/⌘+I, Ctrl/⌘+K.
 */

type Action = 'bold' | 'italic' | 'link' | 'bullets' | 'numbers';

const ICONS: Record<Action, string> = {
  bold: '<span aria-hidden="true">B</span>',
  italic: '<span class="fmt-i" aria-hidden="true">I</span>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
  bullets: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/></svg>',
  numbers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 5l1.5-1v5M3.5 14.2c.3-.7 2.6-.9 2.5.5-.1.9-2.6 2.1-2.6 3.3H6" stroke-width="1.5"/></svg>',
};
const LABELS: Record<Action, string> = {
  bold: 'Bold', italic: 'Italic', link: 'Add a link', bullets: 'Bulleted list', numbers: 'Numbered list',
};
const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const SHORTCUT: Partial<Record<Action, string>> = { bold: 'B', italic: 'I', link: 'K' };

/** Replaces [start, end) with text and selects [selStart, selEnd) afterwards, keeping the browser's undo history. */
function put(ta: HTMLTextAreaElement, start: number, end: number, text: string, selStart: number, selEnd: number) {
  ta.focus();
  ta.setSelectionRange(start, end);
  // execCommand keeps Ctrl+Z working; setRangeText is the fallback where it is missing.
  // (execCommand is deprecated, but it is still the only way to keep undo history in a textarea.)
  const ok = typeof document.execCommand === 'function' && document.execCommand('insertText', false, text);
  if (!ok || ta.value.slice(start, start + text.length) !== text) {
    ta.setRangeText(text, start, end, 'end');
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  ta.setSelectionRange(selStart, selEnd);
}

function wrap(ta: HTMLTextAreaElement, mark: string, placeholder: string) {
  const { value } = ta;
  let s = ta.selectionStart;
  let e = ta.selectionEnd;
  // Leave spaces outside the marks: "**word **" would not show as bold.
  while (s < e && /\s/.test(value[s]!)) s++;
  while (e > s && /\s/.test(value[e - 1]!)) e--;
  const n = mark.length;
  const inner = value.slice(s, e);
  // Already wrapped (marks just outside or inside the selection): take them off.
  if (value.slice(s - n, s) === mark && value.slice(e, e + n) === mark && !(n === 1 && value[s - 2] === '*' && value[e + 1] === '*')) {
    put(ta, s - n, e + n, inner, s - n, e - n);
    return;
  }
  if (inner.length > 2 * n && inner.startsWith(mark) && inner.endsWith(mark)) {
    put(ta, s, e, inner.slice(n, -n), s, e - 2 * n);
    return;
  }
  const text = inner || placeholder;
  put(ta, s, e, `${mark}${text}${mark}`, s + n, s + n + text.length);
}

function link(ta: HTMLTextAreaElement) {
  const { value } = ta;
  const s = ta.selectionStart;
  const e = ta.selectionEnd;
  const selected = value.slice(s, e).trim();
  if (/^(https?:\/\/|mailto:|tel:)\S+$/i.test(selected)) {
    // An address was selected: ask for the words to show instead.
    const out = `[link text](${selected})`;
    put(ta, s, e, out, s + 1, s + 10);
    return;
  }
  const text = selected || 'link text';
  const out = `[${text}](https://)`;
  // Select the address part so it can be pasted straight over.
  const at = s + text.length + 3;
  put(ta, s, e, out, at, at + 8);
}

function list(ta: HTMLTextAreaElement, numbered: boolean) {
  const { value } = ta;
  // Whole lines from the start of the first selected line to the end of the last.
  const start = value.lastIndexOf('\n', ta.selectionStart - 1) + 1;
  let end = value.indexOf('\n', Math.max(ta.selectionEnd - (ta.selectionEnd > ta.selectionStart && value[ta.selectionEnd - 1] === '\n' ? 1 : 0), start));
  if (end < 0) end = value.length;
  const lines = value.slice(start, end).split('\n');
  const marker = numbered ? /^\s*\d+[.)]\s+/ : /^\s*[-*]\s+/;
  const content = lines.filter((l) => l.trim());

  let out: string;
  if (content.length && content.every((l) => marker.test(l))) {
    out = lines.map((l) => l.replace(marker, '')).join('\n'); // Already a list of this kind: back to plain lines.
  } else {
    const items = content.length ? content : [''];
    out = items.map((l, i) => `${numbered ? `${i + 1}.` : '-'} ${l.replace(/^\s*([-*]|\d+[.)])\s+/, '')}`).join('\n');
    // A list has to be its own block, so put a blank line before and after it when it touches other text.
    const before = value.slice(0, start);
    const after = value.slice(end);
    if (before.trim() && !/\n\s*\n$/.test(before)) out = `${before.endsWith('\n') ? '' : '\n'}\n${out}`;
    if (after.trim() && !/^\n\s*\n/.test(after)) out = `${out}\n${after.startsWith('\n') ? '' : '\n'}`;
  }
  // Cursor after the last item, ready to keep typing (an empty new list leaves it after the marker).
  const caret = content.length ? start + out.trimEnd().length : start + out.indexOf(' ') + 1;
  put(ta, start, end, out, caret, caret);
}

function run(ta: HTMLTextAreaElement, action: Action) {
  if (action === 'bold') wrap(ta, '**', 'bold text');
  else if (action === 'italic') wrap(ta, '*', 'italic text');
  else if (action === 'link') link(ta);
  else list(ta, action === 'numbers');
}

export function enhanceFormatToolbars(root: ParentNode = document) {
  root.querySelectorAll<HTMLTextAreaElement>('textarea[data-format]').forEach((ta) => {
    if (ta.previousElementSibling?.classList.contains('fmt-bar')) return;
    const label = ta.labels?.[0]?.textContent?.trim() ?? 'text';
    const bar = document.createElement('div');
    bar.className = 'fmt-bar';
    bar.setAttribute('role', 'toolbar');
    bar.setAttribute('aria-label', `Formatting: ${label}`);
    bar.setAttribute('aria-controls', ta.id);

    const groups: Action[][] = [['bold', 'italic', 'link'], ['bullets', 'numbers']];
    const buttons: HTMLButtonElement[] = [];
    groups.forEach((group, gi) => {
      if (gi) {
        const sep = document.createElement('span');
        sep.className = 'fmt-sep';
        sep.setAttribute('role', 'separator');
        bar.appendChild(sep);
      }
      for (const action of group) {
        const b = document.createElement('button');
        b.type = 'button';
        b.innerHTML = ICONS[action];
        const key = SHORTCUT[action];
        b.setAttribute('aria-label', LABELS[action]);
        if (key) b.setAttribute('aria-keyshortcuts', `${isMac ? 'Meta' : 'Control'}+${key}`);
        b.title = key ? `${LABELS[action]} (${isMac ? '⌘' : 'Ctrl+'}${key})` : LABELS[action];
        b.tabIndex = buttons.length ? -1 : 0;
        // Keep the text box's selection when a button is clicked with the mouse.
        b.addEventListener('mousedown', (e) => e.preventDefault());
        b.addEventListener('click', () => run(ta, action));
        buttons.push(b);
        bar.appendChild(b);
      }
    });

    // Toolbar pattern: one tab stop, arrow keys move between buttons.
    bar.addEventListener('keydown', (e) => {
      const i = buttons.indexOf(document.activeElement as HTMLButtonElement);
      if (i < 0) return;
      const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : null;
      if (next === null) return;
      e.preventDefault();
      const to = buttons[(next + buttons.length) % buttons.length]!;
      buttons.forEach((b) => { b.tabIndex = b === to ? 0 : -1; });
      to.focus();
    });

    ta.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
      const k = e.key.toLowerCase();
      const action: Action | null = k === 'b' ? 'bold' : k === 'i' ? 'italic' : k === 'k' ? 'link' : null;
      if (!action) return;
      e.preventDefault();
      run(ta, action);
    });

    ta.parentNode?.insertBefore(bar, ta);
  });
}
