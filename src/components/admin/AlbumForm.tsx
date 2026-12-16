import BilingualFields from './BilingualFields';
import type { AlbumInput } from '../../lib/db';

export default function AlbumForm({ item, submit }: { item?: Partial<AlbumInput> | null | undefined; submit: string }) {
  return (
    <form method="post" className="form">
      <input type="hidden" name="intent" value="save" />
      <fieldset>
        <legend>Album</legend>
        <BilingualFields name="title" label="Title" value={item?.title} required />
        <div className="field"><label htmlFor="album_date">Date</label><input id="album_date" name="album_date" type="date" required defaultValue={item?.albumDate ?? ''} /></div>
      </fieldset>
      <fieldset>
        <legend>Photo consent</legend>
        <label className="check"><input type="checkbox" name="shows_minors" defaultChecked={!!item?.showsMinors} /> Some photos show children or teenagers</label>
        <label className="check"><input type="checkbox" name="consent_confirmed" defaultChecked={!!item?.consentConfirmed} /> I confirm the parish photo consent policy is met for everyone under 18 in these photos</label>
        <p className="hint">Captions and picture descriptions must never name children.</p>
      </fieldset>
      <div className="form-bar"><button className="button" type="submit">{submit}</button><a className="button button--secondary" href="/admin/albums/">Cancel</a></div>
    </form>
  );
}
