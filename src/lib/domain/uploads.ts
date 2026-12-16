/** BR-31 and BR-32: accepted upload types, checked by content, with size caps and random names. */

export type UploadKind = 'image' | 'pdf';
export type SniffedType = 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_PDF_BYTES = 20 * 1024 * 1024;

/** Identifies a file by its first bytes, never by its name or the browser's claimed type. */
export function sniff(head: Uint8Array): SniffedType | null {
  const b = head;
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.length >= 8 && [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a].every((v, i) => b[i] === v)) return 'image/png';
  if (
    b.length >= 12 &&
    b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && // RIFF
    b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50 // WEBP
  ) return 'image/webp';
  if (b.length >= 5 && b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46 && b[4] === 0x2d) return 'application/pdf'; // %PDF-
  return null;
}

export type UploadCheck =
  | { ok: true; type: SniffedType; ext: string }
  | { ok: false; message: string };

const EXT: Record<SniffedType, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'application/pdf': 'pdf',
};

export function checkUpload(kind: UploadKind, size: number, head: Uint8Array): UploadCheck {
  if (size === 0) return { ok: false, message: 'The file is empty.' };
  const type = sniff(head);
  if (kind === 'pdf') {
    if (type !== 'application/pdf') return { ok: false, message: 'Only PDF files can be uploaded as bulletins.' };
    if (size > MAX_PDF_BYTES) return { ok: false, message: 'PDFs must be 20 MB or smaller.' };
  } else {
    if (type === null || type === 'application/pdf') return { ok: false, message: 'Only JPEG, PNG or WebP images can be uploaded.' };
    if (size > MAX_IMAGE_BYTES) return { ok: false, message: 'Images must be 10 MB or smaller.' };
  }
  return { ok: true, type, ext: EXT[type] };
}

/** BR-32: a random storage key; the original filename is never used or exposed. */
export function randomKey(prefix: 'bulletins' | 'photos' | 'events' | 'announcements', ext: string): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  const id = Array.from(bytes, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${prefix}/${id}.${ext}`;
}
