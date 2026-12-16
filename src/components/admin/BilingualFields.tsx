/**
 * One field in both languages, side by side. Staff may write just one: the other is translated when they save
 * (D-24), and a side filled in that way says so until someone edits it.
 */
import type { Bilingual } from '../../lib/domain/content';

interface Props { name: string; label: string; value?: Bilingual | undefined; multiline?: boolean; hint?: string; required?: boolean }

export default function BilingualFields({ name, label, value, multiline = false, hint, required = false }: Props) {
  return (
    <>
      {required && <p className="hint">{label}: write it in English or Vietnamese. The other language is translated automatically when you save.</p>}
      <div className="two-col">
        {(['en', 'vi'] as const).map((l) => {
          const id = `${name}_${l}`;
          return (
            <div className="field" key={l}>
              <label htmlFor={id}>{label} ({l === 'en' ? 'English' : 'Vietnamese'})</label>
              {multiline
                ? <textarea id={id} name={id} lang={l} maxLength={20000} defaultValue={value?.[l] ?? ''} />
                : <input id={id} name={id} type="text" lang={l} defaultValue={value?.[l] ?? ''} maxLength={300} />}
              {value?.auto === l && <span className="hint hint--auto">Translated automatically. Edit it to use your own wording; your edit is kept.</span>}
              {hint && l === 'en' && <span className="hint">{hint}</span>}
            </div>
          );
        })}
      </div>
    </>
  );
}
