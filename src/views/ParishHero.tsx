import Icon from '../components/ui/Icon';
import { cx } from '../lib/cx';
import styles from './ParishHero.module.css';

type Photo = { src: string; alt: string };

type Props = {
  label: string;
  title: string;
  intro?: string;
  parent?: string;
  action?: { label: string; href: string };
} & (
  | { frame: 'portrait' | 'etching'; image: Photo }
  | { frame: 'windows'; image: [Photo, Photo, Photo] }
);

export default function ParishHero({ label, title, image, intro, parent, frame, action }: Props) {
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
        {frame !== 'windows' ? <img {...image} className={cx(frame === 'etching' && 'etching-art', styles[frame])} fetchPriority="high" /> : (
          <div className={styles.windows}>
            {image.map(photo => <img key={photo.src} {...photo} />)}
          </div>
        )}
      </div>
    </header>
  );
}
