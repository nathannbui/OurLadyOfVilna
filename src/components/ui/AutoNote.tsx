/**
 * D-24: says, in the visitor's language, that text they are reading was translated by machine.
 * "note" is a sentence under an item's heading; "tag" is a short word for list rows.
 * Renders nothing when everything shown was written by a person.
 */
import { anyAuto, type Bilingual } from '../../lib/domain/content';
import { t, type Lang } from '../../lib/i18n';

interface Props { lang: Lang; values: Bilingual[]; variant?: 'note' | 'tag' }

export default function AutoNote({ lang, values, variant = 'note' }: Props) {
  if (!anyAuto(lang, ...values)) return null;
  const s = t(lang);
  return variant === 'tag' ? <span className="auto-tag">{s.auto.tag}</span> : <p className="auto-note">{s.auto.note}</p>;
}
