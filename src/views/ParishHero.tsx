import Icon from '../components/ui/Icon';
import styles from './ParishHero.module.css';

interface Props {
  label: string;
  title: string;
  image: { src: string; alt: string };
  intro?: string;
  parent?: string;
  action?: { label: string; href: string };
}

export default function ParishHero({ label, title, image, intro, parent, action }: Props) {
  return (
    <header className={styles.hero}>
      <img {...image} fetchPriority="high" />
      <div className="container">
        <div className={styles.copy}>
          <div className={styles.label}>
            {parent ? <a href={parent}><Icon name="prev" size={19} />{label}</a> : <><Icon name="cross" size={20} />{label}</>}
          </div>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          {action && <a className={styles.action} href={action.href}>{action.label}<Icon name="arrow" size={20} /></a>}
        </div>
      </div>
    </header>
  );
}
