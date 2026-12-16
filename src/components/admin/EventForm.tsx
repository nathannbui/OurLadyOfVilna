/** The event form. The picture input is resized in the browser before upload by the page's script (data-resize). */
import BilingualFields from './BilingualFields';
import type { ParishEvent } from '../../lib/db';
import { inputValue } from '../../lib/admin';

export default function EventForm({ item, submit }: { item?: Partial<ParishEvent> | null | undefined; submit: string }) {
  return (
    <form method="post" className="form" encType="multipart/form-data">
      <input type="hidden" name="intent" value="save" />
      <fieldset>
        <legend>What it is</legend>
        <BilingualFields name="title" label="Title" value={item?.title} required />
        <BilingualFields name="description" label="Description" value={item?.description} multiline hint="Same simple formatting as announcements." />
      </fieldset>
      <fieldset>
        <legend>When and where</legend>
        <div className="two-col">
          <div className="field"><label htmlFor="starts_at">Starts</label><input id="starts_at" name="starts_at" type="datetime-local" required defaultValue={inputValue(item?.startsAt)} /></div>
          <div className="field"><label htmlFor="ends_at">Ends (optional)</label><input id="ends_at" name="ends_at" type="datetime-local" defaultValue={inputValue(item?.endsAt)} /></div>
        </div>
        <div className="field"><label htmlFor="location">Location (optional)</label><input id="location" name="location" type="text" maxLength={300} defaultValue={item?.location ?? ''} /><span className="hint">Visitors can tap it to open their map app.</span></div>
      </fieldset>
      <fieldset>
        <legend>Picture (optional)</legend>
        <div className="field">
          <label htmlFor="image">{item?.imageKey ? 'Replace picture' : 'Picture'}</label>
          <input id="image" name="image" type="file" accept="image/jpeg,image/png,image/webp" data-resize="" />
          <span className="hint" id="image-status" aria-live="polite">JPEG, PNG or WebP, up to 10 MB.</span>
        </div>
        {item?.imageKey && <p><img src={`/admin/media/${item.imageKey}`} alt="" width={240} /> <label className="check"><input type="checkbox" name="remove_image" /> Remove this picture</label></p>}
        <BilingualFields name="image_alt" label="Picture description for screen readers" value={item?.imageAlt} hint="Describe what the picture shows. Never name children." />
      </fieldset>
      <div className="form-bar"><button className="button" type="submit">{submit}</button><a className="button button--secondary" href="/admin/events/">Cancel</a><span className="hint">Write in English or Vietnamese; the other is translated when you save.</span></div>
    </form>
  );
}
