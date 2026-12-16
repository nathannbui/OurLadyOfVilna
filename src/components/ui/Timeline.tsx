import type { Lang } from '../../lib/i18n';
import styles from './Timeline.module.css';

interface Props {
  lang: Lang;
  items: { year: string; text: Record<Lang, string>; key?: boolean }[];
  label: string;
}

export default function Timeline({ lang, items, label }: Props) {
  return (
    <ol className={styles.timeline} aria-label={label}>
      {items.map(({ year, text, key }) => (
        <li key={year} className={key ? styles.major : undefined}>
          <time dateTime={year}>{year}</time>
          <p>{text[lang]}</p>
        </li>
      ))}
    </ol>
  );
}
