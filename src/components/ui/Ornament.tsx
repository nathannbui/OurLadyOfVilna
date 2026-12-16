/**
 * The rose-window quatrefoil from the church's facade, in gold, between two fine rules.
 * Used sparingly to open a major section (D-25). Decorative: hidden from assistive technology.
 */
import { cx } from '../../lib/cx';
import styles from './Ornament.module.css';

interface Props { tone?: 'light' | 'dark'; align?: 'start' | 'center' }

export default function Ornament({ tone = 'light', align = 'start' }: Props) {
  return (
    <div className={cx(styles.ornament, tone === 'dark' && styles.dark, styles[align])} aria-hidden="true">
      <span className={styles.rule} />
      <svg viewBox="0 0 40 40" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="20" cy="20" r="17.5" />
        <circle cx="20" cy="13" r="6.2" /><circle cx="20" cy="27" r="6.2" />
        <circle cx="13" cy="20" r="6.2" /><circle cx="27" cy="20" r="6.2" />
        <circle cx="20" cy="20" r="2.2" fill="currentColor" stroke="none" />
      </svg>
      <span className={styles.rule} />
    </div>
  );
}
