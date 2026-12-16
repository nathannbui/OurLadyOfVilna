import Icon from './Icon';
import type { Lang } from '../../lib/i18n';
import styles from './Timeline.module.css';

interface Props {
  lang: Lang;
  items: { year: string; anchor?: string; text: Record<Lang, string> }[];
  label: string;
}

export default function Timeline({ lang, items, label }: Props) {
  return (
    <fieldset className={styles.timeline}>
      <legend className="visually-hidden">{label}</legend>
      <div className={styles.rail}>
        {items.map(({ year, text, anchor }, index) => (
          <div className={styles.milestone} key={year}>
            <label>
              <input type="radio" name="milestone" value={year} defaultChecked={index === 0}
                aria-describedby={`event-${year}`} />
              <span>{year}</span>
            </label>
            <div className={styles.event} data-milestone="">
              <time dateTime={year}><span>{year}</span></time>
              <Icon name="cross" size={24} />
              <p id={`event-${year}`}>
                {text[lang]}
                {anchor && <a className={styles.gallery} href={`#${anchor}`}>{lang === 'vi' ? 'Xem hình kỷ niệm' : 'View anniversary photos'} <Icon name="arrow" size={18} /></a>}
              </p>
            </div>
          </div>
        ))}
        <label className={styles.all}>
          <input type="radio" name="milestone" value="all" />
          <span>{lang === 'vi' ? 'Tất cả' : 'All years'}</span>
        </label>
      </div>
    </fieldset>
  );
}
