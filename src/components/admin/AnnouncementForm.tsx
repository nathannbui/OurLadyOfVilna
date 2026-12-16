import BilingualFields from './BilingualFields';
import type { Announcement } from '../../lib/db';
import { inputValue } from '../../lib/admin';
import { massSchedule } from '../../content/parish';
import { occurrencesOn, occurrenceKey } from '../../lib/domain/mass';
import { addDays, parishDateKey } from '../../lib/domain/time';
import styles from './AnnouncementForm.module.css';

const fmt = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
const fmtTime = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York' });

export default function AnnouncementForm({ item, submit }: { item?: Announcement | null | undefined; submit: string }) {
  const today = parishDateKey(new Date());
  // The next eight weeks of regular Masses, for "this change cancels…".
  const occurrences = Array.from({ length: 56 }, (_, i) => addDays(today, i)).flatMap((d) => occurrencesOn(d, massSchedule.masses));
  const cancels = new Set(item?.cancels ?? []);
  const kind = item?.kind ?? 'general';
  return (
    <form method="post" className="form" encType="multipart/form-data">
      <input type="hidden" name="intent" value="save" />
      <fieldset>
        <legend>What it says</legend>
        <BilingualFields name="title" label="Title" value={item?.title} required />
        <BilingualFields name="body" label="Text" value={item?.body} multiline format />
      </fieldset>
      <fieldset>
        <legend>Picture (optional)</legend>
        <div className="field">
          <label htmlFor="image">{item?.imageKey ? 'Replace the picture' : 'Picture'}</label>
          <input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" data-resize="" />
          <span className="hint" id="image-status" aria-live="polite">JPEG, PNG or WebP, up to 10 MB. Shown with the announcement and on the homepage.</span>
        </div>
        {item?.imageKey && (
          <div className="current-picture">
            <img src={`/admin/media/${item.imageKey}`} alt="" width={240} />
            <label className="check"><input type="checkbox" name="remove_image" /> Remove this picture</label>
          </div>
        )}
        <BilingualFields name="image_alt" label="Picture description" value={item?.imageAlt} hint="What the picture shows, for people using screen readers. Never name children." />
      </fieldset>
      <fieldset>
        <legend>When it shows</legend>
        <div className="two-col">
          <div className="field">
            <label htmlFor="publish_at">Show from (optional)</label>
            <input id="publish_at" name="publish_at" type="datetime-local" defaultValue={inputValue(item?.publishAt)} />
            <span className="hint">Parish time. Leave empty to show as soon as it is published.</span>
          </div>
          <div className="field">
            <label htmlFor="expires_at">Remove after (optional)</label>
            <input id="expires_at" name="expires_at" type="datetime-local" defaultValue={inputValue(item?.expiresAt)} />
            <span className="hint">It leaves the website automatically at this time.</span>
          </div>
        </div>
      </fieldset>
      <fieldset>
        <legend>Type</legend>
        <div className="choices">
          <label className="choice"><input type="radio" name="kind" value="general" defaultChecked={kind === 'general'} /><div><strong>General announcement</strong><span>News and notices, on the homepage and the News page.</span></div></label>
          <label className="choice"><input type="radio" name="kind" value="schedule_change" defaultChecked={kind === 'schedule_change'} /><div><strong>Schedule change</strong><span>A holiday Mass or a cancellation. Also shown beside the Mass times and in the homepage Mass band.</span></div></label>
        </div>
        <details open={cancels.size > 0}>
          <summary>Which regular Masses does this cancel? (schedule changes only)</summary>
          <p className="hint">Tick any regular Mass this change cancels, so the homepage “Next Mass” skips it.</p>
          <div className={styles.cancelGrid}>
            {occurrences.map((o) => {
              const key = occurrenceKey(o.date, o.time);
              return <label className="check" key={key}><input type="checkbox" name="cancels" value={key} defaultChecked={cancels.has(key)} /> {fmt.format(new Date(`${o.date}T12:00:00Z`))}, {fmtTime.format(o.start)}</label>;
            })}
          </div>
        </details>
      </fieldset>
      <div className="form-bar"><button className="button" type="submit">{submit}</button><a className="button button--secondary" href="/admin/announcements/">Cancel</a><span className="hint">Write in English or Vietnamese; the other is translated when you save.</span></div>
    </form>
  );
}
