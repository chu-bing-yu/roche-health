/**
 * 单色线稿图标：24×24 viewBox，stroke 跟随 currentColor，无填充。
 * 不使用 emoji，避免出现彩色元素。
 */

const PATHS = {
  steps:
    '<path d="M9 4.2c1.5 0 2.7 1.5 2.7 3.3S10.5 10.8 9 10.8 6.3 9.3 6.3 7.5 7.5 4.2 9 4.2Z"/>' +
    '<path d="M6.4 13.4c1.4 0 2.4 1.2 2.4 2.7s-1 2.7-2.4 2.7-2.4-1.2-2.4-2.7 1-2.7 2.4-2.7Z"/>',
  sleep: '<path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.2 8.2 0 1 0 10.4 10.4Z"/>',
  heart:
    '<path d="M12 20.4S4.6 15.9 4.6 10.5A3.9 3.9 0 0 1 12 8.1a3.9 3.9 0 0 1 7.4 2.4c0 5.4-7.4 9.9-7.4 9.9Z"/>',
  spo2: '<path d="M12 3.6c3 3.7 5.5 6.5 5.5 9.5A5.5 5.5 0 0 1 6.5 13.1c0-3 2.5-5.8 5.5-9.5Z"/>',
  weight:
    '<rect x="4" y="5" width="16" height="14" rx="3.4"/>' +
    '<path d="M9 10.6a3 3 0 0 1 6 0"/>',
  overview:
    '<rect x="4" y="4" width="7" height="7" rx="2.2"/>' +
    '<rect x="13" y="4" width="7" height="7" rx="2.2"/>' +
    '<rect x="4" y="13" width="7" height="7" rx="2.2"/>' +
    '<rect x="13" y="13" width="7" height="7" rx="2.2"/>',
  trends: '<path d="M4 16.5l5-5 4 3 6.5-7.5"/><path d="M4 20h16"/>',
  records:
    '<rect x="4" y="5" width="16" height="15" rx="3.2"/>' +
    '<path d="M8 3.2v3.6M16 3.2v3.6M4 10.2h16"/>',
  settings:
    '<path d="M5 7.5h14M5 12h14M5 16.5h14"/>' +
    '<circle cx="9" cy="7.5" r="1.9"/><circle cx="15" cy="12" r="1.9"/><circle cx="9" cy="16.5" r="1.9"/>',
  bluetooth: '<path d="M12 3.2v17.6"/><path d="M8 6.6l8 4.9-4 3.1"/><path d="M8 17.9l8-4.9-4-3.1"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4.2v4.2h-4.2"/>',
  close: '<path d="M6.4 6.4l11.2 11.2M17.6 6.4L6.4 17.6"/>',
  chevronLeft: '<path d="M15 5l-7 7 7 7"/>',
  chevronRight: '<path d="M9 5l7 7-7 7"/>',
  scan:
    '<circle cx="12" cy="12" r="2.1"/>' +
    '<path d="M5.6 5.6a9 9 0 0 0 0 12.8"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  power: '<path d="M12 3.8v7.6"/><path d="M6.6 7.2a7.6 7.6 0 1 0 10.8 0"/>',
  check: '<path d="M5 12.8l4.4 4.4L19 7.6"/>',
  clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6V12l3 1.8"/>'
};

export const icon = (name, options = {}) => {
  const path = PATHS[name] || PATHS.overview;
  const size = options.size || 20;
  const className = options.className ? ` class="${options.className}"` : '';

  return (
    `<svg${className} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" ` +
    'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" ' +
    `aria-hidden="true" focusable="false">${path}</svg>`
  );
};

export const iconNames = Object.keys(PATHS);
