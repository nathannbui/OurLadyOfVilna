/** A burgundy band with the one or two things a visitor is most likely to do next (directions, call, livestream). */
import Icon, { type IconName } from './Icon';
import styles from './ActionBand.module.css';

export interface Action { icon: IconName; title: string; detail: string; href: string }

export default function ActionBand({ actions, label }: { actions: Action[]; label?: string }) {
  if (!actions.length) return null;
  return (
    <aside className={styles.band} aria-label={label}>
      <div className="container">
        {actions.map((a) => (
          <a key={a.href} href={a.href} rel={a.href.startsWith('http') ? 'noopener noreferrer' : undefined}>
            <Icon name={a.icon} size={32} />
            <span>{a.title}<small>{a.detail}</small></span>
            <Icon name="arrow" size={24} />
          </a>
        ))}
      </div>
    </aside>
  );
}
