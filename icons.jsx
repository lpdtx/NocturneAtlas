// Small icon helper — inline SVGs by name so we don't depend on <use> + external sprite
// (Babel-standalone + file:// can be finicky).
const ICONS = {
  bus: <g><rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 11h16"/><path d="M7 18v2M17 18v2"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/></g>,
  search: <g><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></g>,
  bell: <g><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></g>,
  headset: <g><path d="M4 14v-2a8 8 0 1 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/></g>,
  wifi: <g><path d="M3 9a14 14 0 0 1 18 0"/><path d="M6 13a9 9 0 0 1 12 0"/><path d="M9 17a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r="0.8" fill="currentColor"/></g>,
  gps: <g><circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2"/></g>,
  lte: <g><path d="M4 10v8M8 6v12M12 9v9M16 5v13M20 8v10"/></g>,
  check: <g strokeWidth="1.8"><path d="M5 12.5l4 4 10-10"/></g>,
  warning: <g><path d="M12 3 L22 20 L2 20 Z"/><path d="M12 10v4"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></g>,
  clock: <g><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></g>,
  arrowUR: <g><path d="M7 17L17 7"/><path d="M9 7h8v8"/></g>,
  chevDown: <g><path d="M6 9l6 6 6-6"/></g>,
  chevUp: <g><path d="M6 15l6-6 6 6"/></g>,
  plus: <g><path d="M12 5v14M5 12h14"/></g>,
  minus: <g><path d="M5 12h14"/></g>,
  target: <g><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></g>,
  dispatch: <g><path d="M3 12h6l2-3 3 6 2-3h5"/></g>,
  route: <g><circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h6a4 4 0 0 1 0 8h-4a4 4 0 0 0 0 8h6"/></g>,
  layers: <g><path d="M12 3 L21 8 L12 13 L3 8 Z"/><path d="M3 13 L12 18 L21 13"/></g>,
  logo: <g strokeWidth="2.2">
    <path d="M6 14 L22 14 L28 10"/>
    <path d="M4 24 L18 24 L26 20 L42 20"/>
    <path d="M8 34 L24 34 L32 30 L44 30"/>
  </g>,
};

function Icon({ name, size = 20, className = '', style = {} }) {
  const g = ICONS[name];
  if (!g) return null;
  const vb = name === 'logo' ? '0 0 48 48' : '0 0 24 24';
  return (
    <svg width={size} height={size} viewBox={vb} fill="none" stroke="currentColor"
         strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
         className={className} style={style} aria-hidden="true">
      {g}
    </svg>
  );
}

Object.assign(window, { Icon });
