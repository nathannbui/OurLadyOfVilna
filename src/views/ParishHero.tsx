import Icon from '../components/ui/Icon';
import styles from './ParishHero.module.css';

interface Props {
  label: string;
  title: string;
  image: { src: string; alt: string };
  intro?: string;
  parent?: string;
  frame?: 'etching' | 'portrait' | 'windows';
  action?: { label: string; href: string };
}

export default function ParishHero({ label, title, image, intro, parent, frame = 'windows', action }: Props) {
  return (
    <header className={styles.hero}>
      <div className={`container ${styles.layout}`}>
        <div className={styles.copy}>
          <div className={styles.label}>
            {parent ? <a href={parent}><Icon name="prev" size={19} />{label}</a> : <><Icon name="cross" size={20} />{label}</>}
          </div>
          <h1>{title.split('\n').map((line, index) => index ? <em key={line}>{line}</em> : line)}</h1>
          {intro && <p>{intro}</p>}
          {action && <a className={styles.action} href={action.href}>{action.label}<Icon name="arrow" size={20} /></a>}
        </div>
        {frame !== 'windows' ? <img {...image} className={styles[frame]} fetchPriority="high" /> : (
          <svg className={styles.windows} viewBox="0 0 600 460" role="img" aria-label={image.alt}>
            <defs>
              <path id="windows" d="M10 450V208a78 78 0 0 1 156 0v242Z M190 450V134a110 110 0 0 1 220 0v316Z M434 450V208a78 78 0 0 1 156 0v242Z" />
              <clipPath id="panes"><use href="#windows" /></clipPath>
            </defs>
            <use href="#windows" stroke="currentColor" strokeWidth="13" />
            <use href="#windows" stroke="var(--page)" strokeWidth="11" />
            <image href={image.src} width="600" height="460" preserveAspectRatio="xMidYMid slice" clipPath="url(#panes)" />
          </svg>
        )}
      </div>
    </header>
  );
}
