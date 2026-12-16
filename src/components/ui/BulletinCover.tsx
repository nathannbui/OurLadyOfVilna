/** The latest Liên Kết bulletin, drawn as its printed cover. Opens the PDF. */
import Icon from './Icon';
import { t, type Lang } from '../../lib/i18n';
import styles from './BulletinCover.module.css';

interface Props { lang: Lang; href: string; date: string; className?: string | undefined }

export default function BulletinCover({ lang, href, date, className }: Props) {
  const s = t(lang);
  return (
    <a className={[styles.cover, className].filter(Boolean).join(' ')} href={href} type="application/pdf">
      <span className={styles.mast}>Liên Kết</span>
      <span className={styles.sub} lang="vi">Giáo Xứ Đức Mẹ Vilna</span>
      <Icon name="facade" size={64} className={styles.mark} />
      <span className={styles.date}>{date}</span>
      <span className="visually-hidden"> ({s.news.openBulletin}, PDF)</span>
    </a>
  );
}
