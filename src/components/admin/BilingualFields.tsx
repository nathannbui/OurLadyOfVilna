/**
 * One field in both languages, side by side. Staff may write just one: the other is translated when they save
 * (D-24), and a side filled in that way says so until someone edits it.
 */
import type { Bilingual } from '../../lib/domain/content';

interface Props { name: string; label: string; value?: Bilingual | undefined; multiline?: boolean; hint?: string; /** Adds the formatting toolbar (bold, italic, link, lists) above each text box. */ format?: boolean; /** Kept for callers; the "write one language" note now sits in the save bar. */ required?: boolean }

export default function BilingualFields({ name, label, value, multiline = false, hint, format = false }: Props) {
  return (
    <>
      <div className="two-col">
        {(['en', 'vi'] as const).map((l) => {
          const id = `${name}_${l}`;
          return (
            <div className="field" key={l}>
              <label htmlFor={id}>{label} ({l === 'en' ? 'English' : 'Vietnamese'})</label>
              {multiline
                ? <textarea id={id} name={id} lang={l} maxLength={20000} defaultValue={value?.[l] ?? ''} data-format={format ? '' : undefined} aria-describedby={format ? `${name}-format-help` : undefined} />
                : <input id={id} name={id} type="text" lang={l} defaultValue={value?.[l] ?? ''} maxLength={300} />}
              {value?.auto === l && <span className="hint hint--auto">Translated automatically. Edit it to use your own wording.</span>}
              {hint && l === 'en' && <span className="hint">{hint}</span>}
            </div>
          );
        })}
      </div>
      {format && <p className="hint" id={`${name}-format-help`}>Use the buttons, or type **bold**, *italic*, [link text](https://…), and lines starting with - for a list. A blank line starts a new paragraph.</p>}
    </>
  );
}
