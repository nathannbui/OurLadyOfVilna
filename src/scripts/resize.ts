/**
 * FR-71: photos are resized in the browser before upload, which also strips EXIF data such as GPS
 * location. The server still checks every file by its content (BR-31); this only saves bandwidth.
 */
export const FULL_MAX = 2000;
export const THUMB_MAX = 600;

export interface Resized { blob: Blob; width: number; height: number }

export async function resizeImage(file: File, max: number, quality = 0.85): Promise<Resized> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', quality));
  // Safari before 17 cannot encode WebP and returns PNG or null; fall back to JPEG.
  const out = blob && blob.type === 'image/webp' ? blob : await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
  if (!out) throw new Error('Could not process the image');
  return { blob: out, width, height };
}

/** Replaces the chosen file in an <input type=file data-resize> with a resized copy before the form submits. */
export function enhanceSingleImageInputs(root: ParentNode = document) {
  for (const input of root.querySelectorAll<HTMLInputElement>('input[type=file][data-resize]')) {
    input.addEventListener('change', async () => {
      const file = input.files?.[0];
      if (!file || !file.type.startsWith('image/')) return;
      const status = document.getElementById(`${input.id}-status`);
      if (status) status.textContent = 'Preparing image…';
      try {
        const { blob } = await resizeImage(file, FULL_MAX);
        const ext = blob.type === 'image/webp' ? 'webp' : 'jpg';
        const dt = new DataTransfer();
        dt.items.add(new File([blob], `image.${ext}`, { type: blob.type }));
        input.files = dt.files;
        if (status) status.textContent = `Ready (${Math.round(blob.size / 1024)} KB).`;
      } catch {
        if (status) status.textContent = 'The image will be uploaded as it is.';
      }
    });
  }
}
