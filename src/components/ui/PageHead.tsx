/**
 * The opening of an inner page (D-25): a sand band with where the page sits, its title, one plain sentence,
 * and, when the page has one, a photograph in the church's lancet-window frame.
 */
import type { ReactNode } from 'react';
import Ornament from './Ornament';
import ArchFrame, { type FocalPoint } from './ArchFrame';
import { href, type Lang } from '../../lib/i18n';
import { cx } from '../../lib/cx';
import styles from './PageHead.module.css';

interface Props {
  lang: Lang;
  title: string;
  titleLang?: string | undefined;
  lede?: string | undefined;
  /** The section this page belongs to, shown above the title as a link. */
  parent?: { label: string; path: string[] } | undefined;
  photo?: { src: string; alt: string; position?: FocalPoint } | undefined;
  children?: ReactNode;
}

export default function PageHead({ lang, title, titleLang, lede, parent, photo, children }: Props) {
  return (
    <header className={cx(styles.head, photo && styles.withPhoto)}>
      <div className={cx('container', styles.grid)}>
        <div className={styles.copy}>
          {parent ? <p className={styles.parent}><a href={href(lang, ...parent.path)}>{parent.label}</a></p> : <Ornament />}
          <h1 lang={titleLang}>{title}</h1>
          {lede && <p className="lede">{lede}</p>}
          {children}
        </div>
        {photo && <ArchFrame className={styles.photo} src={photo.src} alt={photo.alt} width={992} height={1240} position={photo.position ?? '50% 40%'} eager />}
      </div>
    </header>
  );
}
