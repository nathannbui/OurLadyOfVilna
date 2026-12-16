/** The header menus are <details>. This adds one-open-at-a-time, Escape to close and closing on an outside click. */
const menus = [...document.querySelectorAll<HTMLDetailsElement>('details[data-menu]')];
menus.forEach((m) => m.addEventListener('toggle', () => { if (m.open) menus.forEach((o) => { if (o !== m) o.open = false; }); }));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = menus.find((m) => m.open);
  if (open) { open.open = false; open.querySelector('summary')?.focus(); }
});
document.addEventListener('click', (e) => {
  menus.forEach((m) => { if (m.open && !m.contains(e.target as Node)) m.open = false; });
});
