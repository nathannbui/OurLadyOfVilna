/**
 * A photograph inside the shape of the church's pointed (lancet) windows, with a fine gold line
 * around it, like the arched photographs on the other pages. The caption, if any, sits below.
 */
import { cx } from '../../lib/cx';
import styles from './ArchFrame.module.css';

export type FocalPoint = '50% 20%' | '50% 30%' | '50% 40%' | '50% 50%' | '55% 50%' | '70% 50%' | '78% 50%';
const FOCUS: Record<FocalPoint, string | undefined> = {
  '50% 20%': styles.p50x20, '50% 30%': styles.p50x30, '50% 40%': styles.p50x40, '50% 50%': styles.p50x50, '55% 50%': styles.p55x50, '70% 50%': styles.p70x50, '78% 50%': styles.p78x50,
};

interface Props {
  src: string; alt: string; width: number; height: number;
  caption?: string | undefined; position?: FocalPoint; eager?: boolean; className?: string | undefined;
}

export default function ArchFrame({ src, alt, width, height, caption, position = '50% 50%', eager = false, className }: Props) {
  return (
    <figure className={cx(styles.frame, className)}>
      <div className={styles.box}>
        <svg className={styles.line} viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0.5 124.5V50C0.5 22 22 6.5 50 0.6C78 6.5 99.5 22 99.5 50V124.5Z" vectorEffect="non-scaling-stroke" />
        </svg>
        <img className={cx(styles.img, FOCUS[position])} src={src} alt={alt} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
