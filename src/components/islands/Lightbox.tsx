/**
 * US-16: a photo grid that opens full screen with previous/next buttons, arrow keys and swipe.
 * A React island. Without JavaScript every thumbnail is still a link to the full photo.
 */
import { useRef, useState, type MouseEvent } from 'react';
import type { Photo } from '../../lib/db';
import { localize } from '../../lib/domain/content';
import { t, type Lang } from '../../lib/i18n';
import styles from './Lightbox.module.css';

type GalleryPhoto = Pick<Photo, 'id' | 'alt' | 'width' | 'height'> &
  (Pick<Photo, 'fullKey' | 'thumbKey'> | { src: string });

interface Props { lang: Lang; photos: GalleryPhoto[]; feature?: boolean }

const imageUrl = (photo: GalleryPhoto, thumbnail = false) =>
  'src' in photo ? photo.src : `/media/${thumbnail ? photo.thumbKey : photo.fullKey}`;

export default function Lightbox({ lang, photos, feature }: Props) {
  const s = t(lang).gallery;
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [i, setI] = useState(0);
  const touchX = useRef<number | null>(null);
  const n = photos.length;
  const wrap = (k: number) => (k + n) % n;
  const current = photos[i];
  const alt = current ? localize(current.alt, lang) : null;

  const open = (e: MouseEvent<HTMLElement>, k: number) => {
    opener.current = e.currentTarget;
    e.preventDefault();
    setI(k);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className={feature ? styles.feature : styles.photos}>
        {photos.map((p, k) => {
          const a = localize(p.alt, lang);
          return (
            <li key={p.id}>
              <a href={imageUrl(p)} onClick={(e) => open(e, k)}>
                <img src={imageUrl(p, true)} alt={a.text} lang={a.untranslated ? a.lang : undefined} width={p.width} height={p.height} loading="lazy" />
              </a>
            </li>
          );
        })}
      </ul>
      {feature && (
        <button className={styles.viewAll} type="button" onClick={(e) => open(e, 0)} aria-haspopup="dialog">
          {lang === 'vi' ? `Xem tất cả ${n} hình` : `View all ${n} photos`} <span aria-hidden="true">→</span>
        </button>
      )}
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={s.title}
        onClose={() => opener.current?.focus()}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') setI(wrap(i - 1)); if (e.key === 'ArrowRight') setI(wrap(i + 1)); }}
        onTouchStart={(e) => { touchX.current = e.touches[0]?.clientX ?? null; }}
        onTouchEnd={(e) => {
          const x1 = e.changedTouches[0]?.clientX;
          const x0 = touchX.current;
          if (x0 !== null && x1 !== undefined && Math.abs(x1 - x0) > 50) setI(wrap(x1 < x0 ? i + 1 : i - 1));
          touchX.current = null;
        }}
      >
        {current && alt && (
          <figure className={styles.figure}>
            <img src={imageUrl(current)} alt={alt.text} lang={alt.lang} />
            <figcaption aria-live="polite">{alt.text} ({i + 1} {s.of} {n})</figcaption>
          </figure>
        )}
        <div className={styles.controls}>
          <button type="button" className="button button--secondary" onClick={() => setI(wrap(i - 1))}>‹ <span className={styles.wide}>{s.prev}</span></button>
          <button type="button" className="button" onClick={() => dialog.current?.close()}>{s.close}</button>
          <button type="button" className="button button--secondary" onClick={() => setI(wrap(i + 1))}><span className={styles.wide}>{s.next}</span> ›</button>
        </div>
      </dialog>
    </>
  );
}
