/**
 * Icons from the Figma file's "Symbol / …" components (Lucide-style, 48-unit grid), drawn with
 * currentColor so they take the text color. Façade and bell are the parish's own marks.
 */
export type IconName =
  | 'facade' | 'bell' | 'globe' | 'down' | 'up' | 'calendar' | 'pin' | 'arrow' | 'prev' | 'plus' | 'close'
  | 'pause' | 'play' | 'menu' | 'external' | 'cross' | 'muted' | 'sound' | 'phone' | 'mail'
  // Dashboard icons (same 48-unit grid and stroke).
  | 'home' | 'image' | 'file' | 'users' | 'clock' | 'eye' | 'trash' | 'edit' | 'upload' | 'check' | 'chevron' | 'logout' | 'alert';

interface Props { name: IconName; size?: number; className?: string | undefined; label?: string }

const PATHS: Record<IconName, { vb: string; body: string }> = {
  facade: { vb: '0 0 48 63', body: `
    <path d="M24 .8v12M19.6 4.8h8.8M1.6 35.2 24 12l22.4 23.2M4 33.6v24.8h40V33.6M1.6 58.4h44.8" stroke-width="1.52"/>
    <path d="M7.2 58.4V40c2.13-4.8 4.27-4.8 6.4 0v18.4m20.8 0V40c2.13-4.8 4.27-4.8 6.4 0v18.4m-24 0V32.8c0-3.73 2.4-7.2 7.2-10.4 4.8 3.2 7.2 6.67 7.2 10.4v25.6" stroke-width="1.52"/>
    <path d="M20 58.4v-7.2c0-2.13 1.33-4 4-5.6 2.67 1.6 4 3.47 4 5.6v7.2M16.8 42.4h14.4m-10.4 0v-8l3.2-3.2 3.2 3.2v8M24 34.4v8m-13.6-.8v9.6m27.2-9.6v9.6" stroke-width="1.2"/>
    <circle cx="24" cy="28.56" r="1.92" stroke-width="1.12"/>
    <path d="M2.4 61.6h43.2M8 26.4 24 9.6l16 16.8" stroke-width="1.12" stroke="#aa9148"/>` },
  bell: { vb: '0 0 48 54', body: `
    <path d="M24 1.5v9.75M20.25 4.5h7.5M21 13.5c2-3.5 4-3.5 6 0m-5.25 0C9 15.75 14.25 30 7.5 36.75h33C33.75 30 39 15.75 26.25 13.5h-4.5Z" stroke-width="1.27"/>
    <path d="M7.5 36.75C4 39.74 3.75 41.5 6.75 42h34.5c3-.5 2.75-2.25-.75-5.25M9 33.75h30M14.25 19.5h19.5M19.5 42a4.5 4.5 0 0 0 9 0m-11.25-19.5-1.5 7.5M24 22.5v8.25m-3-5.25h6M3 12.75l4.5 3.75M1.5 21 6 22.5M9.75 8.25 12 12.75m33 0-4.5 3.75M46.5 21 42 22.5m-3.75-14.25L36 12.75" stroke-width="1.27"/>` },
  globe: { vb: '0 0 48 48', body: `<circle cx="24" cy="24" r="20"/><path d="M4 24h40M24 4a30.6 30.6 0 0 0-8 20 30.6 30.6 0 0 0 8 20 30.6 30.6 0 0 0 8-20 30.6 30.6 0 0 0-8-20Z"/>` },
  down: { vb: '0 0 48 48', body: `<path d="m12 18 12 12 12-12"/>` },
  up: { vb: '0 0 48 48', body: `<path d="M24 42V6M36 18 24 6 12 18"/>` },
  calendar: { vb: '0 0 48 48', body: `<rect x="6" y="8" width="36" height="34" rx="4"/><path d="M16 4v8m16-8v8M6 20h36M15 28h.4m8.4 0h.4m8.4 0h.4M15 35h.4m8.4 0h.4"/>` },
  pin: { vb: '0 0 48 48', body: `<path d="M40 20c0 10-12 21-16 24-4-3-16-14-16-24a16 16 0 0 1 32 0Z"/><circle cx="24" cy="20" r="6"/>` },
  arrow: { vb: '0 0 48 48', body: `<path d="M6 24h34M28 36l12-12-12-12"/>` },
  prev: { vb: '0 0 48 48', body: `<path d="M42 24H8m12-12L8 24l12 12"/>` },
  plus: { vb: '0 0 48 48', body: `<path d="M8 24h32M24 8v32"/>` },
  close: { vb: '0 0 48 48', body: `<path d="m12.7 12.7 22.6 22.6m0-22.6L12.7 35.3"/>` },
  pause: { vb: '0 0 48 48', body: `<path d="M12 6h9v36h-9zm15 0h9v36h-9z" fill="currentColor" stroke="none"/>` },
  play: { vb: '0 0 48 48', body: `<path d="M12 6v36l30-18z" fill="currentColor" stroke="none"/>` },
  menu: { vb: '0 0 48 48', body: `<path d="M4 16h40M4 32h40"/>` },
  muted: { vb: '0 0 48 48', body: `<path d="M4.8 16.8h9.6l12-9.6v33.6l-12-9.6H4.8z" stroke-width="3.84"/><path d="m33.6 19.2 9.6 9.6m0-9.6-9.6 9.6" stroke-width="3.84"/>` },
  sound: { vb: '0 0 48 48', body: `<path d="M4.8 16.8h9.6l12-9.6v33.6l-12-9.6H4.8z" stroke-width="3.84"/><path d="M33 17a10 10 0 0 1 0 14m5.5-19.5a18 18 0 0 1 0 25" stroke-width="3.84"/>` },
  phone: { vb: '0 0 48 48', body: `<path d="M42 33.5v5a4 4 0 0 1-4.4 4A36 36 0 0 1 5.500 10.400 4 4 0 0 1 9.500 6h5.500a4 4 0 0 1 4 3.400c.3 1.900.7 3.700 1.400 5.500a4 4 0 0 1-.9 4.200L17 21.500a30 30 0 0 0 9.500 9.500l2.400-2.500a4 4 0 0 1 4.200-.9c1.800.7 3.600 1.100 5.500 1.400a4 4 0 0 1 3.400 4.500Z"/>` },
  mail: { vb: '0 0 48 48', body: `<rect x="5" y="10" width="38" height="28" rx="4"/><path d="m6 14 18 13 18-13"/>` },
  external: { vb: '0 0 48 48', body: `<path d="M14 34 34 14M18 14h16v16"/>` },
  cross: { vb: '0 0 14 17', body: `<path d="M7 1v15M2 6h10" stroke-width="1.2" stroke="#aa9148"/>` },
  home: { vb: '0 0 48 48', body: `<path d="M6 21 24 6l18 15v19a2 2 0 0 1-2 2H30V30H18v12H8a2 2 0 0 1-2-2Z"/>` },
  image: { vb: '0 0 48 48', body: `<rect x="6" y="8" width="36" height="32" rx="4"/><circle cx="17" cy="19" r="4"/><path d="m42 32-10-10-22 18"/>` },
  file: { vb: '0 0 48 48', body: `<path d="M28 4H12a4 4 0 0 0-4 4v32a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V16Z"/><path d="M28 4v12h12M16 26h16M16 34h10"/>` },
  users: { vb: '0 0 48 48', body: `<circle cx="18" cy="15" r="7"/><path d="M4 42v-3a10 10 0 0 1 10-10h8a10 10 0 0 1 10 10v3M32 8a7 7 0 0 1 0 14m12 20v-3a10 10 0 0 0-7-9.5"/>` },
  clock: { vb: '0 0 48 48', body: `<circle cx="24" cy="24" r="19"/><path d="M24 13v11l7 5"/>` },
  eye: { vb: '0 0 48 48', body: `<path d="M3 24S10 10 24 10s21 14 21 14-7 14-21 14S3 24 3 24Z"/><circle cx="24" cy="24" r="6"/>` },
  trash: { vb: '0 0 48 48', body: `<path d="M6 12h36M18 12V7h12v5M10 12l2 28a3 3 0 0 0 3 3h18a3 3 0 0 0 3-3l2-28M20 21v14m8-14v14"/>` },
  edit: { vb: '0 0 48 48', body: `<path d="M33 6l9 9L17 40H8v-9Z"/><path d="m28 11 9 9"/>` },
  upload: { vb: '0 0 48 48', body: `<path d="M24 32V8M14 18 24 8l10 10M8 32v6a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-6"/>` },
  check: { vb: '0 0 48 48', body: `<path d="m9 25 10 10L39 14"/>` },
  chevron: { vb: '0 0 48 48', body: `<path d="m18 12 12 12-12 12"/>` },
  logout: { vb: '0 0 48 48', body: `<path d="M18 42H10a4 4 0 0 1-4-4V10a4 4 0 0 1 4-4h8M32 34l10-10-10-10M42 24H18"/>` },
  alert: { vb: '0 0 48 48', body: `<circle cx="24" cy="24" r="19"/><path d="M24 14v12m0 8h.02"/>` },
};

export default function Icon({ name, size = 20, className, label }: Props) {
  const icon = PATHS[name];
  const [, , w, h] = icon.vb.split(' ').map(Number) as [number, number, number, number];
  return (
    <svg
      className={className}
      width={size}
      height={Math.round((size * h) / w)}
      viewBox={icon.vb}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      // Static, trusted path data from this file only.
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}
