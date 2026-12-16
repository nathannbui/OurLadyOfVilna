/** BR-12 and FR-05: the visitor's language, else the other one with a "not yet translated" label. */
import type { JSX } from 'react';
import { localize, type Bilingual } from '../../lib/domain/content';
import { t, type Lang } from '../../lib/i18n';
import { renderBody } from '../../lib/markup';
import { cx } from '../../lib/cx';

interface Props {
  lang: Lang;
  value: Bilingual;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div';
  rich?: boolean;
  className?: string | undefined;
  label?: boolean;
}

export default function Text({ lang, value, as: Tag = 'span', rich = false, className, label = true }: Props): JSX.Element {
  const l = localize(value, lang);
  const s = t(lang);
  if (rich) {
    return (
      <>
        {l.untranslated && label && <p className="badge badge--warn untranslated">{s.untranslated}</p>}
        {/* renderBody is the site's own safe markup renderer (escapes everything, allows a small set of tags). */}
        <div className={cx('prose', className)} lang={l.lang} dangerouslySetInnerHTML={{ __html: renderBody(l.text) }} />
      </>
    );
  }
  return (
    <Tag className={className} lang={l.untranslated ? l.lang : undefined}>
      {l.text}
      {l.untranslated && label && <> <span className="badge badge--warn" lang={lang}>{s.untranslated}</span></>}
    </Tag>
  );
}
