/** Bulletins (BR-33), albums (BR-30, BR-34) and staff (BR-41). */

/** BR-33: one bulletin per date. Returns 'confirm-replace' when a bulletin for that date exists. */
export function bulletinUpload(existingDates: string[], date: string): 'new' | 'confirm-replace' {
  return existingDates.includes(date) ? 'confirm-replace' : 'new';
}

export interface AlbumForPublish {
  showsMinors: boolean;
  consentConfirmed: boolean;
  photos: { altEn: string | null; altVi: string | null }[];
}

/** BR-30 and BR-34. Returns the reasons the album cannot be published (empty when it can). */
export function albumPublishProblems(album: AlbumForPublish): string[] {
  const problems: string[] = [];
  if (album.photos.length === 0) problems.push('Add at least one photo.');
  const missing = album.photos.filter((p) => !(p.altEn?.trim() || p.altVi?.trim())).length;
  if (missing > 0) problems.push(`${missing === 1 ? '1 photo still needs' : `${missing} photos still need`} a description. Add it under Photo descriptions, then save.`);
  if (album.showsMinors && !album.consentConfirmed) {
    problems.push('Confirm the parish photo consent policy is met for minors in this album.');
  }
  return problems;
}

export type Role = 'owner' | 'editor';
export const MIN_OWNERS = 2;

/** BR-41: the last two owners cannot be removed or demoted. */
export function canRemoveOrDemote(staff: { id: number; role: Role }[], targetId: number): boolean {
  const target = staff.find((s) => s.id === targetId);
  if (!target || target.role !== 'owner') return true;
  const owners = staff.filter((s) => s.role === 'owner').length;
  return owners > MIN_OWNERS;
}
