import type { Lang } from '../../lib/i18n';
import styles from './Timeline.module.css';

interface Props {
  lang: Lang;
  items: { year: string; text: Record<Lang, string> }[];
  label: string;
}

const eras = [
  { start: 0, en: 'The founding', vi: 'Thành lập giáo xứ' },
  { start: 1977, en: 'Vietnamese roots', vi: 'Cội nguồn cộng đoàn Việt Nam' },
  { start: 2001, en: 'A shared parish', vi: 'Chung một giáo xứ' },
];

export default function Timeline({ lang, items, label }: Props) {
  return (
    <div className={styles.eras} role="group" aria-label={label}>
      {eras.map((era, i) => (
        <section key={era.start}>
          <h3>{era[lang]}</h3>
          <ol>
            {items.filter(item => +item.year >= era.start && +item.year < (eras[i + 1]?.start ?? Infinity)).map(({ year, text }) => (
              <li key={year}><time dateTime={year}>{year}</time>{text[lang]}</li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
