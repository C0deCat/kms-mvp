import { cx, h } from '../lib/react';
import type { IconProps } from '../types';

// Stroke icons drawn on a 24px grid. Names are listed in components/Icon/README.md.
const PATHS: Record<string, string> = {
  home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
  page: 'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 13h7 M8.5 17h4.5',
  database: 'M4 5h16v14H4z M4 10h16 M10 10v9',
  board: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
  lock: 'M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
  folder:
    'M3.5 7.5A1.5 1.5 0 0 1 5 6h4.5l2 2H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z',
  files: 'M8 3h7l4 4v11H8z M15 3v4h4 M5 7v14h11',
  pdf: 'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 16.5v-4h1.5a1.2 1.2 0 0 1 0 2.4H8.5',
  plus: 'M12 5v14 M5 12h14',
  search: 'M5 11a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M15.5 15.5L20 20',
  chevronDown: 'M6 9l6 6 6-6',
  chevronUp: 'M6 15l6-6 6 6',
  cursor: 'M6 3l12 7-5.5 1.5L10 17z',
  note: 'M5 4h14v10l-6 6H5z M13 20v-6h6',
  shape: 'M4 4h9v9H4z M14 17a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0',
  arrowRight: 'M4 12h15 M13 6l6 6-6 6',
  minus: 'M5 12h14',
  fit: 'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5',
  send: 'M4 12l16-8-5 16-3-7z M12 13l8-9',
  chat: 'M4 5h16v11H10l-5 4v-4H4z',
  move: 'M12 3v18 M3 12h18 M9 6l3-3 3 3 M9 18l3 3 3-3 M6 9l-3 3 3 3 M18 9l3 3-3 3',
  puzzle:
    'M9 4a2 2 0 1 1 4 0v1h4v4h1a2 2 0 1 1 0 4h-1v5H13v-1a2 2 0 1 0-4 0v1H5v-5h1a2 2 0 1 0 0-4H5V5h4z',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
  chevronUpDown: 'M8 10l4-4 4 4 M8 14l4 4 4-4',
  chevronRight: 'M9 6l6 6-6 6',
  settings: 'M4 7h9 M17 7h3 M15 5v4 M4 17h3 M11 17h9 M9 15v4',
  layout: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
  grip: 'M9 6h.01 M15 6h.01 M9 12h.01 M15 12h.01 M9 18h.01 M15 18h.01',
  dots: 'M6 12h.01 M12 12h.01 M18 12h.01',
  close: 'M6 6l12 12 M18 6L6 18',
  arrowUp: 'M12 19V5 M6 11l6-6 6 6',
  arrowDown: 'M12 5v14 M6 13l6 6 6-6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  undo: 'M9 7L4 12l5 5 M4 12h11a5 5 0 0 1 0 10h-2',
  user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4.5 20.5c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5',
  logout: 'M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10',
  clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7.5V12l3 2',
  card: 'M4 5h16v14H4z M7.5 9h5 M7.5 12.5h9 M7.5 15.5h6',
  pin: 'M9 4h6 M10 4v6l-3 4h10l-3-4V4 M12 14v6',
  calendar: 'M4 6h16v14H4z M4 10h16 M8.5 3.5v4 M15.5 3.5v4',
  filter: 'M4 6h16 M7 12h10 M10 18h4',
  dice: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h.01 M12 12h.01 M16 16h.01',
  number: 'M9 4L7 20 M17 4l-2 16 M4 9h16 M3 15h16',
  eyeOff:
    'M3 3l18 18 M10 10a3 3 0 0 0 4 4 M6 6a16 16 0 0 0-4 6s4 6 10 6c2 0 4-.7 5-1.5 M9 6.5c1-.3 2-.5 3-.5 6 0 10 6 10 6s-1 2-2.5 3',
  trash: 'M5 7h14 M10 7V4.5h4V7 M7 7l1 13h8l1-13',
  warning: 'M12 4l9 16H3z M12 10v4.5 M12 17.5h.01',
  relation: 'M7 17L17 7 M9 7h8v8',
  text: 'M5 6h14 M12 6v13',
  select: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M8.5 10.5l3.5 3.5 3.5-3.5',
  sidebarCollapse: 'M4 5h16v14H4z M9.5 5v14 M16 10l-2 2 2 2',
  sidebarExpand: 'M4 5h16v14H4z M9.5 5v14 M14 10l2 2-2 2',
  externalLink: 'M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  comment: 'M4 5h16v11H9.5L5 20v-4H4z',
  audio: 'M4 12h1.5 M8 8.5v7 M12 5v14 M16 8v8 M20 11v2',
  refresh: 'M19.5 12a7.5 7.5 0 1 1-2.2-5.3 M19.5 4.5v4h-4',
  translate:
    'M4 5.5h8 M8 3.5v2 M10.5 5.5c-.6 3.4-2.7 6.2-6 7.5 M6 8.5c1 2 2.6 3.6 4.5 4.5 M13 20.5l3.8-9 3.7 9 M14.4 17.3h4.9',
  quote: 'M5 7h5v5c0 3-1.5 5-4.5 6 M14 7h5v5c0 3-1.5 5-4.5 6',
  paperclip:
    'M19 11.5l-7.1 7.1a4.5 4.5 0 0 1-6.4-6.4l7.8-7.8a3 3 0 0 1 4.2 4.2l-7.8 7.8a1.5 1.5 0 0 1-2.1-2.1l7.1-7.1',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  heading: 'M6 5v14 M17 5v14 M6 12h11',
  list: 'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01',
  listOrdered:
    'M10 6h10 M10 12h10 M10 18h10 M4 5l1.5-1v5 M3.5 14.5a1.5 1.5 0 0 1 3 0c0 1-3 2-3 3.5h3',
  users:
    'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M2.5 19c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5 M15 5.2a3 3 0 0 1 0 5.6 M16.5 14.7c2.2.4 3.8 1.9 4.5 4.3',
  menu: 'M4 7h16 M4 12h16 M4 17h16',
  copy: 'M8 8h11v12H8z M5 16V4h11',
  cloudOff:
    'M3 3l18 18 M9.5 6.3A5.5 5.5 0 0 1 17.6 10a4 4 0 0 1 2.6 6.8 M6.6 9.4A4.5 4.5 0 0 0 7 18.5h9.5',
  upload: 'M12 16V4 M7 9l5-5 5 5 M5 20h14',
  download: 'M12 4v12 M7 11l5 5 5-5 M5 20h14',
  monitor: 'M3 5h18v11H3z M9 20h6 M12 16v4',
  server: 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01',
  image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5h.01',
  mail: 'M4 6h16v12H4z M4 7.5l8 6 8-6',
  google: 'M20 12.3h-8 M20 12.3a8 8 0 1 1-2.4-5.8',
  key: 'M4 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12.5L20 4 M16.5 7.5l2.5 2.5 M14 10l2 2',
  play: 'M8 5.5v13l10.5-6.5z',
  pause: 'M8 5.5v13 M16 5.5v13',
  chevronLeft: 'M15 6l-6 6 6 6',
  unlink:
    'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-3.3-6.8 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 3.3 6.8 M4 4l16 16',
};

export const iconNames = Object.keys(PATHS);

const DOT_ICONS: Record<string, number> = { grip: 2.6, dots: 2.6 };

export function Icon(props: IconProps) {
  var size = props.size || 18;
  var d = PATHS[props.name] || PATHS.page;
  var label = props.label;
  return (
    <svg
      className={cx('kms-icon', props.className)}
      width={size}
      height={size}
      viewBox={'0 0 24 24'}
      fill={'none'}
      stroke={props.color || 'currentColor'}
      strokeWidth={props.strokeWidth || DOT_ICONS[props.name] || 1.6}
      strokeLinecap={'round'}
      strokeLinejoin={'round'}
      aria-hidden={label ? undefined : 'true'}
      role={label ? 'img' : undefined}
      aria-label={label}
      style={props.style}
    >
      <path d={d} />
    </svg>
  );
}
