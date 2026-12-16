/** BR-01, FR-13: shows content only once verified; otherwise a "being confirmed" notice (or a preview banner). */
import type { ReactNode } from 'react';
import { t, formatDate, type Lang } from '../../lib/i18n';
import { visible, links, type Verified as V } from '../../content/parish';

interface Props { lang: Lang; block: V; showDate?: boolean; quiet?: boolean; children?: ReactNode }

export default function Verified({ lang, block, showDate = false, quiet = false, children }: Props) {
  const s = t(lang);
  if (!visible(block)) {
    return quiet ? null : <p className="notice">{s.comingSoon} <a href={links.parishDirectory} rel="noopener noreferrer">{s.contact.directory}</a></p>;
  }
  return (
    <>
      {!block.verified && <p className="notice" role="note">{s.unverifiedBanner}</p>}
      {children}
      {showDate && block.verified && block.lastVerified && (
        <p className="muted small">{s.lastVerified}: {formatDate(new Date(`${block.lastVerified}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' })}</p>
      )}
    </>
  );
}
