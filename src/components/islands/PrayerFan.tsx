/**
 * Prayer cards: the selected prayer beside Construct Design's "fan-cards", as in the Figma file
 * ("Prayer cards • Sand", credited to https://www.tobiadonadon.com/projects/construct/design?block=fan-cards).
 *
 * A React island (hydrated when it scrolls into view). The motion is the original component's: the same CSS,
 * curves, timings and demo table (PLAY). The one adaptation for this site's Content Security Policy: the spread
 * (--fcd-s) is set through the DOM style object, never a `style` attribute, and per-card values are classes.
 *
 * Any number of cards: the fan shows up to seven, centred on the current prayer, and Previous/Next, the arrow
 * keys and the counter go through all of them.
 *
 * Behaviour: the fan breathes, and while nobody points at it, it gathers into a tight hand, opens, then lifts
 * each card in turn. Pointing at the fan opens it; pointing at a card lifts it. Every card is a button; the
 * arrow keys move the lifted card; Enter or Space chooses it. Reduced motion: shown open and still.
 * Parish additions from the Figma file: the prayer text, Previous/Next with a counter, Pause, and Sound
 * (the original's soft tick, here off until the visitor turns it on).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import Icon from '../ui/Icon';
import { t, type Lang } from '../../lib/i18n';
import type { PrayerCard, PrayerCategory } from '../../content/parish';
import { cx } from '../../lib/cx';
import './PrayerFan.css';

type Step = [spread: number, lift: number | null, wait: number];
/**
 * The demo, step by step: [spread 0..1, lifted card as an offset from the middle (null: none), wait ms].
 * Open, lift each card in turn from the left, rest, gather into a tight hand. For five cards this is the
 * original component's table exactly; with more cards each one still gets its turn.
 */
const demo = (n: number): Step[] => [
  [1, null, 2200],
  ...Array.from({ length: n }, (_, i): Step => [1, i - (n - 1) / 2, 1300]),
  [1, null, 900],
  [0.18, null, 1900],
];
/** How long a touch, a key or Previous/Next holds the demo back. */
const HOLD_MS = 6000;

const pad = (x: number) => String(x).padStart(2, '0');
/** Offsets from the middle as CSS-safe tokens: -2, -1.5 … 2 → "m2", "m1h", "0", "p1h", "p2". */
const kToken = (k: number) => (k === 0 ? '0' : `${k < 0 ? 'm' : 'p'}${Math.floor(Math.abs(k))}${Math.abs(k) % 1 ? 'h' : ''}`);

/** A quiet triangle tick, never before the first gesture on the page. */
function useTick() {
  const audio = useRef<AudioContext | null>(null);
  return useCallback((f = 1400) => {
    try {
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audio.current ?? (audio.current = new Ctx());
      if (ctx.state === 'suspended') void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), now = ctx.currentTime;
      o.type = 'triangle';
      o.frequency.setValueAtTime(f, now);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, now + 0.045);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.045, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(now);
      o.stop(now + 0.06);
    } catch {
      /* no sound, no problem */
    }
  }, []);
}

interface FanProps {
  lang: Lang;
  cards: PrayerCard[];
  headingLevel?: 'h1' | 'h2';
}

interface Props extends FanProps {
  /** Show these as filter buttons above the fan (Prayer cards page). Left out on the homepage. */
  categories?: PrayerCategory[];
}

/**
 * The fan, with optional categories: a row of toggle buttons ("All prayers", "For hard days", …). Choosing one
 * fans out only that category's cards and shows its first prayer. The fan is remounted per category (key), so
 * the demo, the lifted card and the counter all start fresh.
 */
export default function PrayerFan({ categories, ...fan }: Props) {
  const s = t(fan.lang);
  const [topic, setTopic] = useState('all');
  const topics = (categories ?? [])
    .map((c) => ({ ...c, list: fan.cards.filter((card) => c.cards.includes(card.id)) }))
    .filter((c) => c.list.length > 0);
  const current = topics.find((c) => c.id === topic);
  const cards = current ? current.list : fan.cards;
  if (topics.length < 2) return <Fan {...fan} />;
  return (
    <div className="prayer-topics">
      <div className="prayer-topics__bar" role="group" aria-labelledby="prayer-topics-label">
        <p id="prayer-topics-label" className="prayer-topics__label">{s.prayer.topics}</p>
        <div className="prayer-topics__list">
          {[{ id: 'all', label: { en: s.prayer.all, vi: s.prayer.all } }, ...topics].map((c) => (
            <button key={c.id} type="button" className="prayer-topics__button" aria-pressed={topic === c.id} onClick={() => setTopic(c.id)}>
              {c.label[fan.lang]}
            </button>
          ))}
        </div>
      </div>
      <Fan key={topic} {...fan} cards={cards} />
    </div>
  );
}

/** Shown on a card the parish has not approved (only preview builds, SHOW_UNVERIFIED, ever include one). */
const DRAFT = 'Draft prayer: not shown on the live site until approved';

/** The fan shows at most this many cards; with more, it shows the seven around the current prayer. */
const WINDOW = 7;

function Fan({ lang, cards, headingLevel: H = 'h2' }: FanProps) {
  const s = t(lang);
  const n = cards.length;

  // The reading side: which prayer is shown (of all n). The fan follows it.
  const [index, setIndex] = useState(() => Math.max(0, cards.findIndex((c) => c.id === 'peace')));
  // The cards in the fan: all of them, or the seven around the current prayer. `start` is the first one's index.
  const start = n <= WINDOW ? 0 : Math.min(Math.max(index - (WINDOW - 1) / 2, 0), n - WINDOW);
  const shown = cards.slice(start, start + WINDOW);
  const m = shown.length;
  const mid = (m - 1) / 2;
  const PLAY = useMemo(() => demo(m), [m]);
  // Controls.
  const [paused, setPaused] = useState(false);
  const [sound, setSound] = useState(false);
  const [reduced, setReduced] = useState(false);
  // The fan: the demo step, whether the pointer is over it, and which card is lifted by a person.
  const [step, setStep] = useState(0);
  const [hover, setHover] = useState(false);
  const [lift, setLift] = useState<number | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const held = useRef(-1e9);
  const visible = useRef(true);
  // The latest state, for timers and event handlers that outlive a render.
  const live = useRef({ hover, lift, sound });
  useEffect(() => { live.current = { hover, lift, sound }; });
  const tickSound = useTick();
  const tick = useCallback((f?: number) => { if (live.current.sound) tickSound(f); }, [tickSound]);

  const autoplay = !paused && !reduced;
  const playing = autoplay && !hover && lift === null;
  const [spread, demoLift] = PLAY[step]!;
  const spreadNow = reduced || hover || lift !== null || !autoplay ? 1 : spread;
  const up = lift ?? (playing && demoLift !== null ? start + Math.round(mid + demoLift) : null);

  // Reduced motion: the fan is shown open and still, and the demo never starts.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // The spread is a custom property animated by CSS; set through CSSOM because inline style attributes are blocked.
  useEffect(() => { rootRef.current?.style.setProperty('--fcd-s', String(spreadNow)); }, [spreadNow]);

  // Only run the demo while the fan is on screen.
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { visible.current = !!e?.isIntersecting; });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The demo walks its table while nobody is pointing; it waits while the page is hidden or a person just acted.
  useEffect(() => {
    if (!autoplay) return;
    let timer = 0;
    const go = () => {
      if (!visible.current || document.hidden || live.current.hover || performance.now() - held.current < HOLD_MS) {
        timer = window.setTimeout(go, 500);
        return;
      }
      const next = (step + 1) % PLAY.length;
      const nextLift = PLAY[next]![1];
      if (!live.current.hover && live.current.lift === null && nextLift !== null) tick(1100 + (nextLift + 2) * 150);
      setStep(next);
    };
    timer = window.setTimeout(go, PLAY[step]![2]);
    return () => window.clearTimeout(timer);
  }, [autoplay, step, hover, tick, PLAY]);

  const wrap = (i: number) => ((i % n) + n) % n;
  const move = useCallback((i: number) => {
    held.current = performance.now();
    const k = ((i % n) + n) % n;
    setLift(k);
    tick(1100 + (k - start) * 150);
  }, [n, start, tick, setLift]);

  // Previous/Next sit outside the fan, so no pointerleave or blur lowers their card: hold it, then let go.
  const release = useRef(0);
  const goTo = (i: number) => {
    const k = wrap(i);
    setIndex(k);
    move(k);
    window.clearTimeout(release.current);
    release.current = window.setTimeout(() => {
      if (!live.current.hover && !rootRef.current?.contains(document.activeElement)) setLift(null);
    }, HOLD_MS);
  };
  useEffect(() => () => window.clearTimeout(release.current), []);

  const onKey = (i: number) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const dir = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const target = wrap(i + dir);
    move(target);
    // Past the edge of the fan: show that prayer, so the fan moves along with the keyboard.
    if (target < start || target >= start + m) setIndex(target);
    requestAnimationFrame(() => buttons.current[target]?.focus());
  };

  if (n === 0) return null;

  return (
    <div className="prayer">
      <div className="prayer__reading">
        <div className="prayer__texts" aria-live="polite">
          {cards.map((c, i) => (
            <div className="prayer__text" key={c.id} hidden={i !== index}>
              <H>{c.heading[lang]}</H>
              <p>{c.prayer[lang]}</p>
              {!c.approved && <p className="badge badge--warn">{DRAFT}</p>}
            </div>
          ))}
        </div>
        {n > 1 && (
          <div className="prayer__controls">
            <button type="button" className="round" aria-label={s.prayer.previous} onClick={() => goTo(index - 1)}><Icon name="prev" size={21} /></button>
            <p className="prayer__count">
              <span>{pad(index + 1)}</span><span className="prayer__slash" aria-hidden="true">/</span><span className="visually-hidden"> {s.prayer.of} </span>{pad(n)}
            </p>
            <button type="button" className="round" aria-label={s.prayer.next} onClick={() => goTo(index + 1)}><Icon name="arrow" size={21} /></button>
          </div>
        )}
      </div>

      <div className="prayer__fan">
        <div
          ref={rootRef}
          className={cx('fcd-root fcd-sand fcd-ready', m > 5 && 'fcd-many')}
          onPointerEnter={() => { held.current = performance.now(); setHover(true); }}
          onPointerLeave={() => { held.current = performance.now(); setHover(false); setLift(null); }}
        >
          <div className="fcd-fan" role="group" aria-label={s.prayer.choose}>
            {shown.map((c, j) => { const i = start + j; return (
              <div key={c.id} className={cx('fcd-slot', `fcd-k-${kToken(j - mid)}`, `fcd-c-${c.id}`, up === i && 'fcd-up')}>
                <button
                  ref={(el) => { buttons.current[i] = el; }}
                  type="button"
                  className="fcd-card"
                  aria-label={`${c.title[lang]}. ${c.caption[lang]}`}
                  aria-pressed={lift === i}
                  onPointerEnter={() => move(i)}
                  onFocus={() => { held.current = performance.now(); setLift(i); }}
                  onBlur={() => setLift(null)}
                  onKeyDown={onKey(i)}
                  onClick={() => { move(i); setIndex(i); }}
                >
                  <span className="fcd-in">
                    <span className="fcd-ph"><img src={c.image} alt="" width={240} height={192} decoding="async" loading="lazy" /></span>
                    <b>{c.title[lang]}</b>
                    <small>{c.caption[lang]}</small>
                  </span>
                </button>
              </div>
            ); })}
          </div>
        </div>
        {n > 1 && (
          <div className="prayer__playback">
            <button type="button" className="link-quiet" aria-pressed={paused || reduced} onClick={() => { setPaused(!paused); setLift(null); }} disabled={reduced}>
              {paused || reduced
                ? <span><Icon name="play" size={16} />{s.prayer.play}</span>
                : <span><Icon name="pause" size={16} />{s.prayer.pause}</span>}
            </button>
            <button type="button" className="link-quiet" aria-pressed={sound} onClick={() => setSound(!sound)}>
              <span><Icon name={sound ? 'sound' : 'muted'} size={18} />{s.prayer.sound}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
