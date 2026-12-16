/** The parish's dates, in order: a real sequence, so it is set as one (D-25). */
import type { Lang } from '../../lib/i18n';
import styles from './Timeline.module.css';

interface Props { lang: Lang; items: { year: string; text: { en: string; vi: string } }[]; label: string }

export default function Timeline({ lang, items, label }: Props) {
  return (
    <ol className={styles.timeline} aria-label={label}>
      {items.map((i) => (
        <li key={i.year}><span className={styles.year}>{i.year}</span><span className={styles.text}>{i.text[lang]}</span></li>
      ))}
    </ol>
  );
}
