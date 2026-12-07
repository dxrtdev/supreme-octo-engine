// ---- helpers
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const mmss = (s) => pad(Math.floor(s / 60)) + ':' + pad(s % 60);
const hms = (ms) => {
  const s = Math.max(0, Math.floor(ms / 1000));
  return pad(Math.floor(s / 3600)) + ':' + mmss(s % 3600);
};
const dur = (ms) => {
  const m = Math.round(ms / 6e4);
  return m >= 60 ? Math.floor(m / 60) + 'ч ' + (m % 60) + 'м' : m + ' мин';
};
const nf = (n) => Math.round(n).toLocaleString('ru');
const durU = (ms) => {
  const m = Math.round(ms / 6e4);
  return m >= 60
    ? Math.floor(m / 60) + '<span class="u">ч</span> ' + (m % 60) + '<span class="u">м</span>'
    : m + '<span class="u">мин</span>';
};
const dk = (ts) => {
  const x = new Date(ts);
  return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate());
};
const fw = (w) => (w > 0 ? w.toFixed(1) : '—');
const round25 = (v) => Math.round(v / 2.5) * 2.5;
const fmtKg = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1).replace(/\.0$/, ''));

function hex2rgb(hex) {
  const m = String(hex || '').replace('#', '').match(/^([0-9a-f]{6})$/i);
  if (!m) return [124, 58, 237];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function isBright(hex) {
  const [r, g, b] = hex2rgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
}

// ---- icons
const IC = {
  dumb: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
  body: '<circle cx="12" cy="5" r="2"/><path d="M12 8v6M7 9l5-1 5 1M9 21l3-7 3 7"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  play: '<path d="M7 5l12 7-12 7z"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  l: '<path d="M15 5l-7 7 7 7"/>',
  r: '<path d="M9 5l7 7-7 7"/>',
  save: '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>',
  down: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  up: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  tpl: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 10h16M10 10v10"/>',
  au: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  ad: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M14 12h2M8 16h2M14 16h2"/>',
  flame: '<path d="M12 3c2 3 5 5.2 5 9a5 5 0 1 1-10 0c0-2.5 1.3-4.6 3-6.4 0 2 1 3.4 2 3.4 0-2 .6-4.2 0-6z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1A1.7 1.7 0 0 0 10 3.2V3a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1z"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/><circle cx="9" cy="15" r="1.2"/><path d="M15.5 14.5a2 2 0 0 1 1.5 3.5"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5L5 20"/>',
  m_chest: '<path d="M4 8c2-2 5-2 8 0 3-2 6-2 8 0v4c-2 3-5 4-8 3-3 1-6 0-8-3z"/>',
  m_delt: '<path d="M4 13c0-4 3-7 8-7s8 3 8 7M7 13v5M17 13v5"/>',
  m_arm: '<path d="M7 17c0-4 2-7 5-7 2 0 4 1 5 3l-2 2c-1-1-2-1-3-1-1 0-2 1-2 3h5"/>',
  m_abs: '<rect x="7" y="4" width="10" height="16" rx="3"/><path d="M12 4v16M7 9h10M7 14h10"/>',
  m_back: '<path d="M5 6l7 4 7-4-2 11-5 3-5-3z"/><path d="M12 10v10"/>',
  m_leg: '<path d="M8 4v7l-2 9M16 4v7l2 9M12 4v6"/>'
};
const ic = (n, sz = 20) =>
  `<svg class="ic" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

// ---- themes & deep customization
const THEMES = {
  violet: { n: 'Violet', a1: '#7C3AED', a2: '#A78BFA' },
  crimson: { n: 'Crimson', a1: '#DC2626', a2: '#FB7185' },
  emerald: { n: 'Emerald', a1: '#059669', a2: '#34D399' },
  cyan: { n: 'Cyan', a1: '#0284C7', a2: '#38BDF8' },
  amber: { n: 'Amber', a1: '#D97706', a2: '#FBBF24' },
  indigo: { n: 'Indigo', a1: '#4F46E5', a2: '#818CF8' },
  mint: { n: 'Mint', a1: '#0D9488', a2: '#2DD4BF' },
  rose: { n: 'Rose', a1: '#DB2777', a2: '#F472B6' },
  mono: { n: 'Mono', a1: '#CBD5E1', a2: '#FFFFFF' },
  frost: { n: 'Frost', a1: '#93C5FD', a2: '#F8FAFC' }
};

const BGS = {
  midnight: { n: 'Ночной', color: '#07070A' },
  oled: { n: 'OLED 0%', color: '#000000' },
  mesh: { n: 'Градиент', color: '#090910' },
  graphite: { n: 'Графит', color: '#111218' },
  custom: { n: 'Свой цвет', color: '#0B0B14' }
};

const BTNS = {
  grad: 'Градиент',
  glass: 'Стекло',
  solid: 'Плотный',
  outline: 'Контур',
  neon: 'Неон',
  pill: 'Пилюля',
  bevel: '3D',
  frost: 'Иней',
  tactile: '3D Клавиша'
};

const BDS = {
  soft: 'Тонкая',
  accent: 'Акцент',
  edge: 'Световая',
  neon: 'Неон',
  dashed: 'Штрих',
  none: 'Без рамки'
};
const BD_KEYS = Object.keys(BDS);

const RADS = { sharp: 'Острые', mid: 'Средние', round: 'Мягкие', soft: 'Округлые' };
const FONTS = { sys: 'Системный', mono: 'Техно Mono', round: 'Округлый' };
const FX_LIST = {
  none: 'Выкл',
  snow: 'Снег',
  embers: 'Искры',
  stars: 'Космос',
  rain: 'Неон-дождь',
  aurora: 'Сияние',
  bokeh: 'Боке'
};

const PRESETS = {
  glacial_3d: { n: 'Glacial 3D', ui: { theme: 'frost', bg: 'oled', btn: 'frost', bd: 'edge', wear: true, frost: true, wearPower: 2, glass: true, glow: true, fx: 'snow', fxPower: 2, rad: 'round' } },
  tactile_wear: { n: 'Tactile 3D', ui: { theme: 'violet', bg: 'oled', btn: 'tactile', bd: 'soft', wear: true, frost: false, wearPower: 2, glass: false, glow: true, fx: 'none', rad: 'round' } },
  winter_frost: { n: 'Winter Frost', ui: { theme: 'frost', bg: 'oled', btn: 'frost', bd: 'soft', wear: false, frost: true, glass: true, glow: true, fx: 'snow', fxPower: 2, rad: 'round' } },
  oled_violet: { n: 'OLED Violet', ui: { theme: 'violet', bg: 'midnight', btn: 'grad', bd: 'soft', wear: false, frost: false, glass: false, glow: true, fx: 'none', rad: 'round' } },
  frosted_glass: { n: 'Frosted Glass', ui: { theme: 'cyan', bg: 'mesh', btn: 'glass', bd: 'edge', wear: false, frost: true, glass: true, glow: true, fx: 'bokeh', rad: 'soft', glassAlpha: 0.48 } },
  cyber_neon: { n: 'Cyber Neon', ui: { theme: 'rose', bg: 'oled', btn: 'neon', bd: 'neon', wear: false, frost: false, glass: false, glow: true, fx: 'rain', fxPower: 2, rad: 'mid' } },
  ember_dark: { n: 'Ember Forge', ui: { theme: 'amber', bg: 'oled', btn: 'bevel', bd: 'accent', wear: true, frost: false, wearPower: 1, glass: true, glow: true, fx: 'embers', fxPower: 2, rad: 'round' } },
  stealth_matte: { n: 'Stealth Matte', ui: { theme: 'mono', bg: 'graphite', btn: 'solid', bd: 'soft', wear: false, frost: false, glass: false, glow: false, fx: 'none', rad: 'mid' } }
};

const DEFAULT_UI = {
  theme: 'violet',
  c1: '#7C3AED',
  c2: '#A78BFA',
  bg: 'midnight',
  bgColor: '#0B0B14',
  bgDim: 0.45,
  bgBlur: 0,
  btn: 'grad',
  bd: 'soft',
  wear: false,
  frost: false,
  wearPower: 2,
  rad: 'round',
  font: 'sys',
  glass: true,
  glassAlpha: 0.56,
  glow: true,
  fx: 'none',
  fxPower: 2
};

let customBgData = '';
try { customBgData = localStorage.getItem('gt1_bg') || ''; } catch (e) {}

function normUI(u) {
  const src = u || {};
  const o = Object.assign({}, DEFAULT_UI, src);
  if (src.bd === 'tactile') { o.wear = true; o.bd = 'soft'; }
  if (src.bd === 'frost') { o.frost = true; o.bd = 'soft'; }
  if (o.theme !== 'custom' && !THEMES[o.theme]) o.theme = DEFAULT_UI.theme;
  if (!/^#[0-9a-f]{6}$/i.test(o.c1)) o.c1 = DEFAULT_UI.c1;
  if (!/^#[0-9a-f]{6}$/i.test(o.c2)) o.c2 = DEFAULT_UI.c2;
  if (!BGS[o.bg]) o.bg = DEFAULT_UI.bg;
  if (!/^#[0-9a-f]{6}$/i.test(o.bgColor)) o.bgColor = DEFAULT_UI.bgColor;
  o.bgDim = Math.min(0.9, Math.max(0, +o.bgDim || 0));
  o.bgBlur = Math.min(24, Math.max(0, Math.round(+o.bgBlur || 0)));
  if (!BTNS[o.btn]) o.btn = DEFAULT_UI.btn;
  if (!BDS[o.bd]) o.bd = DEFAULT_UI.bd;
  o.wear = !!o.wear;
  o.frost = !!o.frost;
  o.wearPower = [1, 2, 3].includes(+o.wearPower) ? +o.wearPower : 2;
  if (!RADS[o.rad]) o.rad = DEFAULT_UI.rad;
  if (!FONTS[o.font]) o.font = DEFAULT_UI.font;
  o.glass = !!o.glass;
  o.glassAlpha = Math.min(0.88, Math.max(0.22, +o.glassAlpha || 0.56));
  o.glow = !!o.glow;
  if (!FX_LIST[o.fx]) o.fx = 'none';
  o.fxPower = [1, 2, 3].includes(+o.fxPower) ? +o.fxPower : 2;
  return o;
}

function curColors(ui) {
  const u = ui || (S && S.ui) || DEFAULT_UI;
  if (u.theme === 'custom') return { a1: u.c1, a2: u.c2 };
  return THEMES[u.theme] || THEMES.violet;
}

function applyUI(u) {
  const ui = normUI(u);
  const el = document.documentElement;
  const cols = curColors(ui);
  if (el && el.dataset) {
    el.dataset.theme = ui.theme;
    el.dataset.bg = ui.bg;
    el.dataset.btn = ui.btn;
    el.dataset.bd = ui.bd;
    el.dataset.wear = ui.wear ? '1' : '0';
    el.dataset.frost = ui.frost ? '1' : '0';
    el.dataset.rad = ui.rad;
    el.dataset.font = ui.font;
    el.dataset.glass = ui.glass ? '1' : '0';
    el.dataset.glow = ui.glow ? '1' : '0';
    el.dataset.hasBg = customBgData ? '1' : '0';
  }
  if (el && el.style) {
    if (ui.theme === 'custom') {
      el.style.setProperty('--acc1', cols.a1);
      el.style.setProperty('--acc2', cols.a2);
      el.style.setProperty('--acc-rgb', hex2rgb(cols.a1).join(', '));
      el.style.setProperty('--acc2-rgb', hex2rgb(cols.a2).join(', '));
      el.style.setProperty('--btn-text', isBright(cols.a2) ? '#07070A' : '#FFFFFF');
    } else {
      ['--acc1', '--acc2', '--acc-rgb', '--acc2-rgb', '--btn-text'].forEach((p) => el.style.removeProperty(p));
    }
    if (ui.bg === 'custom') {
      el.style.setProperty('--bg', ui.bgColor);
      el.style.setProperty('--bg-deep', '#000000');
    } else {
      el.style.removeProperty('--bg');
      el.style.removeProperty('--bg-deep');
    }
    el.style.setProperty('--glass-a', ui.glassAlpha.toFixed(2));
    el.style.setProperty('--bg-dim', ui.bgDim.toFixed(2));
    el.style.setProperty('--bg-blur', ui.bgBlur + 'px');
    el.style.setProperty('--wear-op', String([0.48, 0.82, 1][ui.wearPower - 1]));
  }
  const bgEl = $('#bg-layer');
  if (bgEl && bgEl.style) {
    bgEl.style.backgroundImage = customBgData ? `url("${customBgData}")` : 'none';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', ui.bg === 'custom' ? ui.bgColor : BGS[ui.bg].color);
  if (typeof syncFx === 'function') syncFx(ui);
  return ui;
}

// ---- muscles & exercise db
const MU = {
  chest: 'Грудь',
  front_delts: 'Передние дельты',
  side_delts: 'Средние дельты',
  biceps: 'Бицепс',
  forearms: 'Предплечья',
  abs: 'Пресс',
  quads: 'Квадрицепсы',
  calves: 'Икры',
  upper_back: 'Трапеции / верх спины',
  lats: 'Широчайшие',
  lower_back: 'Поясница',
  rear_delts: 'Задние дельты',
  triceps: 'Трицепс',
  glutes: 'Ягодицы',
  hamstrings: 'Бицепс бедра'
};

const MSTYLE = {
  chest: { c: '#EC4899', i: 'm_chest' },
  front_delts: { c: '#F59E0B', i: 'm_delt' },
  side_delts: { c: '#F59E0B', i: 'm_delt' },
  rear_delts: { c: '#FBBF24', i: 'm_delt' },
  biceps: { c: '#38BDF8', i: 'm_arm' },
  triceps: { c: '#60A5FA', i: 'm_arm' },
  forearms: { c: '#22D3EE', i: 'm_arm' },
  abs: { c: '#10B981', i: 'm_abs' },
  upper_back: { c: '#818CF8', i: 'm_back' },
  lats: { c: '#6366F1', i: 'm_back' },
  lower_back: { c: '#A5B4FC', i: 'm_back' },
  quads: { c: '#A78BFA', i: 'm_leg' },
  hamstrings: { c: '#8B5CF6', i: 'm_leg' },
  glutes: { c: '#C084FC', i: 'm_leg' },
  calves: { c: '#7C3AED', i: 'm_leg' }
};

const mbadge = (m) => {
  const st = MSTYLE[m] || { c: '#A78BFA', i: 'dumb' };
  return `<span class="mbadge" style="background:${st.c}1F;color:${st.c};border-color:${st.c}38">${ic(st.i, 18)}</span>`;
};

const mchip = (m) => {
  const st = MSTYLE[m] || { c: '#A78BFA', i: 'dumb' };
  return `<span class="mchip" style="background:${st.c}1A;color:${st.c};border-color:${st.c}33">${MU[m] || ''}</span>`;
};

const AB = {
  c: 'chest', fd: 'front_delts', sd: 'side_delts', bi: 'biceps', fa: 'forearms',
  ab: 'abs', qu: 'quads', ca: 'calves', ub: 'upper_back', la: 'lats',
  lb: 'lower_back', rd: 'rear_delts', tr: 'triceps', gl: 'glutes', ha: 'hamstrings'
};

const RAW = [
  ['Жим лёжа', 'c', 'fd tr'], ['Жим гантелей на наклонной', 'c', 'fd tr'], ['Разводка гантелей', 'c', 'fd'], ['Отжимания на брусьях', 'c', 'tr fd'],
  ['Жим стоя', 'fd', 'sd tr'], ['Жим гантелей сидя', 'fd', 'sd tr'], ['Подъём гантелей перед собой', 'fd', 'c'],
  ['Махи в стороны', 'sd', 'ub'], ['Тяга штанги к подбородку', 'sd', 'ub bi'], ['Махи в тренажёре', 'sd', ''],
  ['Подъём штанги на бицепс', 'bi', 'fa'], ['Молотки', 'bi', 'fa'], ['Концентрированный подъём', 'bi', 'fa'],
  ['Сгибание запястий', 'fa', ''], ['Обратные сгибания запястий', 'fa', 'bi'],
  ['Скручивания', 'ab', ''], ['Подъём ног в висе', 'ab', 'fa'], ['Планка', 'ab', 'lb'], ['Ролик для пресса', 'ab', 'fd lb'],
  ['Присед со штангой', 'qu', 'gl ha lb'], ['Жим ногами', 'qu', 'gl ha'], ['Разгибание ног', 'qu', ''], ['Выпады', 'qu', 'gl ha'],
  ['Подъём на носки стоя', 'ca', ''], ['Подъём на носки сидя', 'ca', ''],
  ['Тяга штанги в наклоне', 'ub', 'la rd bi'], ['Шраги', 'ub', 'fa'], ['Тяга Т-грифа', 'ub', 'la rd bi'], ['Тяга горизонтального блока', 'ub', 'la bi'],
  ['Подтягивания', 'la', 'bi ub'], ['Тяга верхнего блока', 'la', 'bi ub'], ['Тяга гантели одной рукой', 'la', 'ub bi'], ['Пуловер', 'la', 'c tr'],
  ['Гиперэкстензия', 'lb', 'gl ha'], ['Становая тяга', 'lb', 'gl ha ub'],
  ['Разводка в наклоне', 'rd', 'ub'], ['Обратные разведения в тренажёре', 'rd', 'ub'], ['Тяга к лицу', 'rd', 'ub sd'],
  ['Французский жим', 'tr', ''], ['Жим узким хватом', 'tr', 'c fd'], ['Разгибание на блоке', 'tr', ''],
  ['Ягодичный мостик', 'gl', 'ha'], ['Отведение ноги в кроссовере', 'gl', ''],
  ['Румынская тяга', 'ha', 'gl lb'], ['Сгибание ног лёжа', 'ha', '']
];
const BASE = RAW.map(([n, p, s]) => ({ n, p: AB[p], s: s ? s.split(' ').map((x) => AB[x]) : [] }));
const TPL = [
  { n: 'Грудь / Трицепс', ex: ['Жим лёжа', 'Жим гантелей на наклонной', 'Разводка гантелей', 'Отжимания на брусьях', 'Французский жим', 'Разгибание на блоке'] },
  { n: 'Спина / Бицепс', ex: ['Подтягивания', 'Тяга штанги в наклоне', 'Тяга верхнего блока', 'Тяга горизонтального блока', 'Подъём штанги на бицепс', 'Молотки'] },
  { n: 'Ноги / Плечи', ex: ['Присед со штангой', 'Жим ногами', 'Румынская тяга', 'Сгибание ног лёжа', 'Жим стоя', 'Махи в стороны'] }
];

// ---- state (backward compatible with gt1)
let S = { ex: [], hist: [], tpl: TPL, rest: 90, cur: null, bodyWeight: null, weightLog: [], notes: {}, ui: Object.assign({}, DEFAULT_UI) };
try {
  const o = JSON.parse(localStorage.getItem('gt1'));
  if (o && typeof o === 'object') {
    for (const k in S) if (o[k] != null && typeof o[k] === typeof S[k] && Array.isArray(o[k]) === Array.isArray(S[k])) S[k] = o[k];
    if (![60, 90, 120].includes(S.rest)) S.rest = 90;
    if (S.cur && !Array.isArray(S.cur.ex)) S.cur = null;
    if (typeof S.bodyWeight !== 'number') S.bodyWeight = null;
    if (!S.notes || typeof S.notes !== 'object' || Array.isArray(S.notes)) S.notes = {};
    if (!o.ui && typeof o.theme === 'string' && THEMES[o.theme]) S.ui.theme = o.theme;
  }
} catch (e) {}

// ---- ambient particle engine (snow, embers, stars, neon rain, aurora, bokeh)
let fxRaf = 0, fxKey = '', fxPts = [];

function spawnFx(type, power, w, h) {
  const cnt = { snow: [26, 48, 76], embers: [20, 38, 60], stars: [35, 65, 100], rain: [18, 34, 52], aurora: [3, 5, 7], bokeh: [10, 18, 28] }[type];
  const n = cnt ? cnt[power - 1] : 0;
  const pts = [];
  for (let i = 0; i < n; i++) {
    if (type === 'snow') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, r: 1.2 + Math.random() * 2.6, vy: 0.4 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.4, ph: Math.random() * 6.28, a: 0.35 + Math.random() * 0.5 });
    } else if (type === 'embers') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.4, vy: -(0.5 + Math.random() * 1.1), vx: (Math.random() - 0.5) * 0.5, ph: Math.random() * 6.28, a: 0.45 + Math.random() * 0.45 });
    } else if (type === 'stars') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, r: 0.7 + Math.random() * 1.6, ph: Math.random() * 6.28, sp: 0.015 + Math.random() * 0.03 });
    } else if (type === 'rain') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, l: 16 + Math.random() * 34, vy: 2.2 + Math.random() * 2.6, a: 0.16 + Math.random() * 0.34 });
    } else if (type === 'aurora') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, r: Math.min(w, h) * (0.32 + Math.random() * 0.25), vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.25, c: i % 2 });
    } else if (type === 'bokeh') {
      pts.push({ x: Math.random() * w, y: Math.random() * h, r: 10 + Math.random() * 28, vx: (Math.random() - 0.5) * 0.25, vy: -(0.15 + Math.random() * 0.35), a: 0.06 + Math.random() * 0.12, c: i % 2 });
    }
  }
  return pts;
}

let fxPaused = false;

function syncFx(ui) {
  const cv = $('#fx');
  if (!cv || typeof requestAnimationFrame === 'undefined') return;
  const ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;
  if (fxRaf) { cancelAnimationFrame(fxRaf); fxRaf = 0; }
  if (!ui || ui.fx === 'none' || fxPaused) {
    fxKey = '';
    ctx.clearRect(0, 0, cv.width, cv.height);
    return;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth || 390, H = window.innerHeight || 844;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
  }
  const key = ui.fx + ':' + ui.fxPower + ':' + W + 'x' + H;
  if (key !== fxKey) {
    fxKey = key;
    fxPts = spawnFx(ui.fx, ui.fxPower, W, H);
  }
  const cols = curColors(ui);
  const rgb1 = hex2rgb(cols.a1).join(',');
  const rgb2 = hex2rgb(cols.a2).join(',');

  const step = () => {
    if (!S || !S.ui || S.ui.fx === 'none') return;
    if (document.hidden) { fxRaf = requestAnimationFrame(step); return; }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const t = S.ui.fx;
    for (const p of fxPts) {
      if (t === 'snow') {
        p.ph += 0.02;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.ph) * 0.35;
        if (p.y > H + 6) { p.y = -6; p.x = Math.random() * W; }
        if (p.x > W + 6) p.x = -6; else if (p.x < -6) p.x = W + 6;
        ctx.fillStyle = `rgba(240,245,255,${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      } else if (t === 'embers') {
        p.ph += 0.04;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.ph) * 0.45;
        if (p.y < -8) { p.y = H + 8; p.x = Math.random() * W; }
        ctx.fillStyle = `rgba(${rgb2},${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      } else if (t === 'stars') {
        p.ph += p.sp;
        const a = 0.2 + 0.65 * (0.5 + 0.5 * Math.sin(p.ph));
        ctx.fillStyle = `rgba(255,255,255,${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      } else if (t === 'rain') {
        p.y += p.vy;
        if (p.y > H + p.l) { p.y = -p.l; p.x = Math.random() * W; }
        const g = ctx.createLinearGradient(p.x, p.y - p.l, p.x, p.y);
        g.addColorStop(0, `rgba(${rgb2},0)`);
        g.addColorStop(1, `rgba(${rgb2},${p.a})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - p.l);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else if (t === 'aurora') {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -p.r || p.x > W + p.r) p.vx *= -1;
        if (p.y < -p.r || p.y > H + p.r) p.vy *= -1;
        const rgb = p.c ? rgb2 : rgb1;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, `rgba(${rgb},0.22)`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      } else if (t === 'bokeh') {
        p.y += p.vy; p.x += p.vx;
        if (p.y < -p.r) { p.y = H + p.r; p.x = Math.random() * W; }
        const rgb = p.c ? rgb2 : rgb1;
        ctx.fillStyle = `rgba(${rgb},${p.a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
    }
    fxRaf = requestAnimationFrame(step);
  };
  fxRaf = requestAnimationFrame(step);
}

if (typeof window !== 'undefined' && window.addEventListener) {
  window.addEventListener('resize', () => S && S.ui && syncFx(S.ui));
}

let cropImg = null, cropDrag = null;

function cropBoxSize() {
  const aspect =
    typeof window !== 'undefined' && window.innerWidth && window.innerHeight
      ? Math.min(0.76, Math.max(0.46, window.innerWidth / window.innerHeight))
      : 0.5625;
  const cw = 220;
  const ch = Math.min(340, Math.max(260, Math.round(cw / aspect)));
  return { cw, ch };
}

function cropMetrics(st) {
  const ew = st.rot % 180 === 0 ? st.srcW : st.srcH;
  const eh = st.rot % 180 === 0 ? st.srcH : st.srcW;
  const baseScale = Math.max(st.cw / (ew || 1), st.ch / (eh || 1));
  const sc = baseScale * st.zoom;
  const maxPx = Math.max(0, (ew * sc - st.cw) / 2);
  const maxPy = Math.max(0, (eh * sc - st.ch) / 2);
  st.px = Math.min(maxPx, Math.max(-maxPx, st.px || 0));
  st.py = Math.min(maxPy, Math.max(-maxPy, st.py || 0));
  return { sc, maxPx, maxPy };
}

function drawCrop(cv, st, img) {
  if (!cv || !img || !st) return;
  const ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;
  const { sc } = cropMetrics(st);
  const k = cv.width / st.cw;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.save();
  ctx.translate(cv.width / 2 + st.px * k, cv.height / 2 + st.py * k);
  ctx.scale(st.flipX ? -1 : 1, st.flipY ? -1 : 1);
  ctx.rotate((st.rot * Math.PI) / 180);
  const dw = st.srcW * sc * k;
  const dh = st.srcH * sc * k;
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

function syncCropCanvas() {
  if (!M || M.k !== 'crop' || !cropImg) return;
  const cv = $('#crop_cv');
  if (!cv) return;
  const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
  const w = Math.round(M.cw * dpr);
  const h = Math.round(M.ch * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  drawCrop(cv, M, cropImg);
}

function openCropEditor(file) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      cropImg = img;
      const sz = cropBoxSize();
      M = {
        k: 'crop',
        cw: sz.cw,
        ch: sz.ch,
        srcW: img.naturalWidth || img.width,
        srcH: img.naturalHeight || img.height,
        zoom: 1,
        rot: 0,
        flipX: false,
        flipY: false,
        px: 0,
        py: 0
      };
      render();
    };
    img.onerror = () => toast('Не удалось прочитать изображение');
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function exportCroppedBg(st, img, onDone) {
  const outCv = document.createElement('canvas');
  const scaleOut = 1280 / Math.max(st.cw, st.ch);
  outCv.width = Math.max(1, Math.round(st.cw * scaleOut));
  outCv.height = Math.max(1, Math.round(st.ch * scaleOut));
  drawCrop(outCv, st, img);
  const saveData = (dataUrl) => {
    try {
      localStorage.setItem('gt1_bg', dataUrl);
      customBgData = dataUrl;
      onDone(true);
    } catch (err) {
      toast('Фото слишком большое для памяти браузера');
      onDone(false);
    }
  };
  if (outCv.toBlob) {
    outCv.toBlob((blob) => {
      if (!blob) { saveData(outCv.toDataURL('image/jpeg', 0.82)); return; }
      const fr = new FileReader();
      fr.onload = () => saveData(fr.result);
      fr.readAsDataURL(blob);
    }, 'image/jpeg', 0.82);
  } else {
    saveData(outCv.toDataURL('image/jpeg', 0.82));
  }
}

S.ui = applyUI(S.ui);

const sv = () => {
  try { localStorage.setItem('gt1', JSON.stringify(S)); } catch (e) {}
};

let tab = 0, per = 0, selM = null, calM = new Date(), selDay = dk(Date.now()), M = null;
let restEnd = 0, restTot = 0, rdone = 0, ac, tt, pe = '', effOpen = '', setTab = 'style';

try {
  const rt = JSON.parse(localStorage.getItem('gt1_rt'));
  if (rt && rt.end > Date.now()) {
    restEnd = rt.end;
    restTot = rt.tot || S.rest;
  }
} catch (e) {}

const svRt = () => {
  try {
    if (restEnd > Date.now()) localStorage.setItem('gt1_rt', JSON.stringify({ end: restEnd, tot: restTot }));
    else localStorage.removeItem('gt1_rt');
  } catch (e) {}
};

const toast = (m) => {
  const t = $('#ts');
  t.textContent = m;
  t.style.display = 'block';
  clearTimeout(tt);
  tt = setTimeout(() => (t.style.display = 'none'), 2400);
};

const gx = (n) => BASE.concat(S.ex).find((x) => x.n === n);
const ens = () => S.cur || (S.cur = { start: 0, ex: [] });
const lastR = (n) => {
  for (const w of S.hist) for (const e of w.ex) if (e.n === n && e.sets.length) return e.sets;
};
const last = (n) => {
  const l = lastR(n);
  return l && l.map((s) => ({ w: s.w, r: s.r, d: 0, wu: s.wu ? 1 : 0 }));
};
const newEx = (n) => ({ n, sets: last(n) || [{ w: 0, r: 10, d: 0 }] });
const doneEx = (c) =>
  c.ex
    .map((x) => ({
      n: x.n,
      sets: x.sets
        .filter((s) => s.d)
        .map((s) => {
          const o = { w: +s.w || 0, r: +s.r || 0, d: 1 };
          if (s.wu) o.wu = 1;
          if (!s.wu && EFF[s.eff]) o.eff = s.eff;
          return o;
        })
    }))
    .filter((x) => x.sets.length);
const tons = (ex) => ex.reduce((a, x) => a + x.sets.reduce((b, s) => b + (s.wu ? 0 : s.w * s.r), 0), 0);

function setW(ts, w) {
  const k = dk(ts), i = S.weightLog.findIndex((x) => dk(x.d) === k);
  if (i >= 0) S.weightLog[i] = { d: ts, w };
  else S.weightLog.push({ d: ts, w });
  S.weightLog.sort((a, b) => a.d - b.d);
}

// ---- effort rating, progression, PR, 1RM & warmup helpers
const EFF = {
  ez: { l: 'Легко', short: 'легко' },
  ok: { l: 'Норм', short: 'норм' },
  hd: { l: 'Тяжело', short: 'тяжело' }
};

function progInfo(exName, exObj) {
  const lr = lastR(exName);
  if (!lr) return null;
  const ws = lr.filter((s) => !s.wu && +s.w > 0 && +s.r > 0);
  if (!ws.length) return null;
  if (ws.some((s) => s.eff === 'hd')) return null;
  const minR = Math.min(...ws.map((s) => +s.r));
  if (minR < 8) return null;
  const maxW = Math.max(...ws.map((s) => +s.w));
  const target = round25(maxW + 2.5);
  const needsBump = exObj.sets.some((s) => !s.wu && !s.d && (+s.w || 0) <= maxW);
  if (!needsBump) return null;
  return { maxW, target, minR };
}

function bestRecord(exName, skipI, skipJ) {
  let best = null;
  const check = (w, r) => {
    if (!(w > 0 && r > 0)) return;
    if (!best || w > best.w || (w === best.w && r > best.r)) best = { w, r };
  };
  for (const w of S.hist) {
    for (const e of w.ex) {
      if (e.n !== exName) continue;
      for (const s of e.sets) if (!s.wu) check(+s.w || 0, +s.r || 0);
    }
  }
  if (S.cur) {
    S.cur.ex.forEach((e, ei) => {
      if (e.n !== exName) return;
      e.sets.forEach((s, sj) => {
        if (ei === skipI && sj === skipJ) return;
        if (s.d && !s.wu) check(+s.w || 0, +s.r || 0);
      });
    });
  }
  return best;
}

function isNewPR(exName, w, r, skipI, skipJ) {
  if (!(w > 0 && r > 0)) return false;
  const best = bestRecord(exName, skipI, skipJ);
  return !!best && (w > best.w || (w === best.w && r > best.r));
}

const RM_PCTS = [
  [95, 2],
  [90, 4],
  [85, 6],
  [80, 8],
  [75, 10]
];

function calc1RM(w, r, formula) {
  if (!(w > 0 && r > 0)) return 0;
  if (r === 1) return w;
  if (formula === 'brzycki') {
    if (r >= 37) return 0;
    return (w * 36) / (37 - r);
  }
  return w * (1 + r / 30);
}

function genWarmup(ex) {
  let tw = Math.max(0, ...ex.sets.filter((s) => !s.wu && +s.w > 0).map((s) => +s.w));
  if (!(tw > 0)) {
    const lr = lastR(ex.n);
    if (lr) tw = Math.max(0, ...lr.filter((s) => !s.wu && +s.w > 0).map((s) => +s.w));
  }
  if (!(tw > 0)) {
    toast('Сначала укажите рабочий вес (кг)');
    return false;
  }
  let raw;
  if (tw >= 50) {
    raw = [
      { w: 20, r: 10 },
      { w: Math.max(20, round25(tw * 0.5)), r: 6 },
      { w: Math.max(20, round25(tw * 0.75)), r: 3 }
    ];
  } else if (tw >= 35) {
    raw = [
      { w: 20, r: 10 },
      { w: round25(tw * 0.75), r: 4 }
    ];
  } else {
    raw = [
      { w: Math.max(2.5, round25(tw * 0.5)), r: 10 },
      { w: Math.max(2.5, round25(tw * 0.75)), r: 5 }
    ];
  }
  const seen = new Set();
  const wuSets = raw
    .filter((s) => s.w > 0 && s.w < tw && !seen.has(s.w) && seen.add(s.w))
    .map((s) => ({ w: s.w, r: s.r, d: 0, wu: 1 }));
  if (!wuSets.length) {
    toast('Рабочий вес слишком мал для разминки');
    return false;
  }
  while (ex.sets.length && ex.sets[0].wu && !ex.sets[0].d) ex.sets.shift();
  ex.sets.unshift(...wuSets);
  return true;
}

// ---- rest timer (Date.now()-based so backgrounding never drifts)
function unlock() {
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    ac = ac || new A();
    if (ac.state === 'suspended') ac.resume();
  } catch (e) {}
}

function beep() {
  try {
    if (!ac) return;
    [0, 0.28].forEach((t) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = 880;
      g.gain.value = 0.18;
      o.connect(g);
      g.connect(ac.destination);
      o.start(ac.currentTime + t);
      o.stop(ac.currentTime + t + 0.2);
    });
  } catch (e) {}
}

function rest(sec, set) {
  if (set) { S.rest = sec; sv(); }
  restTot = sec;
  restEnd = Date.now() + sec * 1000;
  rdone = 0;
  svRt();
  unlock();
}

// ---- stats & anatomy
function stats(ws) {
  const R = {};
  const add = (m, p, t, n) => {
    const o = R[m] || (R[m] = { s: 0, t: 0, e: new Set() });
    o.s += p;
    o.t += t;
    o.e.add(n);
  };
  for (const w of ws) {
    for (const e of w.ex) {
      const x = gx(e.n);
      if (!x) continue;
      for (const s of e.sets) {
        if (!s.d || s.wu) continue;
        const t = (+s.w || 0) * (+s.r || 0);
        add(x.p, 1, t, e.n);
        x.s.forEach((m) => add(m, 0.5, t * 0.5, e.n));
      }
    }
  }
  return R;
}

const wsF = (p) => (p === 0 ? (S.cur ? [S.cur] : []) : S.hist.filter((w) => w.d >= Date.now() - [0, 7, 30][p] * 864e5).concat(S.cur ? [S.cur] : []));
const col = (s, f) => (s <= 0 ? '#23232F' : s < 8 * f ? '#F59E0B' : s <= 16 * f ? curColors().a2 : '#F43F5E');
const stt = (s, f) => (s <= 0 ? 'Нет нагрузки' : s < 8 * f ? 'Недокачано' : s <= 16 * f ? 'Оптимально' : 'Высокая нагрузка');

const PF = {
  chest: 'M49 38L38 36L34 46L36 58Q43 62 49 58Z',
  front_delts: 'M31 38Q23 42 23 50L31 53L35 46L36 37Z',
  side_delts: 'M29 36Q19 37 17 48L23 50Q23 42 31 38Z',
  biceps: 'M23 51L31 53L30 70L22 70Q19 60 23 51Z',
  forearms: 'M22 71L30 71L28 96L21 96Q19 82 22 71Z',
  abs: 'M49 60L37 60L37 90Q43 94 49 92Z',
  quads: 'M48 96L35 94L32 118L36 140L47 140Z',
  calves: 'M46 144L36 144L34 164L38 190L45 190Q47 165 46 144Z'
};
const PB = {
  upper_back: 'M49 28L40 33L31 38L36 49L44 57L49 60Z',
  rear_delts: 'M31 38Q23 41 23 50L31 53L36 49Z',
  lats: 'M36 49L44 57L49 62L49 80L40 80L35 66Z',
  lower_back: 'M49 80L40 80L39 94L49 96Z',
  triceps: PF.biceps,
  glutes: 'M49 96L37 95L35 108Q42 116 49 113Z',
  hamstrings: 'M48 118L35 112L32 125L36 142L47 142Z'
};
const BB = {
  neck: 'M44 24h12v9l-6 3-6-3z',
  hand: 'M16 96a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
  foot: 'M35 192h10v6h-12z',
  knee: 'M47 140L36 140L36 144L46 144Z'
};
const mir = (d, c) => `<path d="${d}" ${c || ''}/><path d="${d}" ${c || ''} transform="matrix(-1 0 0 1 100 0)"/>`;

function body(P, x, back, R, f, lbl) {
  let s = `<g transform="translate(${x} 0)"><circle cx="50" cy="14" r="10" class="b"/>`;
  for (const k in BB) s += mir(BB[k], 'class="b"');
  if (back) s += mir(PF.side_delts, 'class="b"') + mir(PF.forearms, 'class="b"') + mir(PF.calves, 'class="b"');
  for (const m in P) s += `<g data-m="${m}" class="${selM === m ? 'sel' : ''}" style="fill:${col(R[m] ? R[m].s : 0, f)}">${mir(P[m])}</g>`;
  return s + `<text x="50" y="214" style="text-anchor:middle">${lbl}</text></g>`;
}

// ---- views
function progressRing(pc, dn, all) {
  const th = curColors();
  return `<div class="rg"><svg width="48" height="48" viewBox="0 0 52 52"><defs><linearGradient id="ringG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${th.a1}"/><stop offset="1" stop-color="${th.a2}"/></linearGradient></defs><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="4.5"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#ringG)" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="${pc.toFixed(1)} 138.2" transform="rotate(-90 26 26)"/></svg><div><b>${dn}<span class="u"> / ${all}</span></b><small>подходов</small></div></div>`;
}

function vW() {
  const c = S.cur;
  const run = !!(c && c.start);
  const active = !!(c && (c.start || c.ex.length));
  const all = c ? c.ex.reduce((a, x) => a + x.sets.length, 0) : 0;
  const dn = c ? c.ex.reduce((a, x) => a + x.sets.filter((s) => s.d).length, 0) : 0;
  const pc = all ? (dn / all) * 138.2 : 0;
  let h = '';

  if (!active) {
    h += `<div class="bento">
      <div class="card sq">
        ${progressRing(pc, dn, all)}
        <div id="tm" class="tm">${hms(0)}</div>
        <button class="btn g w" data-a="st">${ic('play', 16)}Старт</button>
      </div>
      <div class="card sq">
        <small>Твой вес</small>
        <div class="big"><input class="bw" type="number" inputmode="decimal" step="0.1" placeholder="—" value="${S.bodyWeight != null ? S.bodyWeight.toFixed(1) : ''}" data-f="bw"><span class="u">кг</span></div>
        <small>Нажмите для ввода</small>
      </div>
    </div>
    <div class="card strip">
      <select data-a="tpl"><option value="">Выбрать шаблон…</option>${S.tpl.map((t, i) => `<option value="${i}">${esc(t.n)}</option>`).join('')}</select>
      <button class="btn" data-a="tp">${ic('tpl', 18)}Все</button>
    </div>
    <div class="card m">Нажмите «Старт», выберите шаблон или добавьте упражнение. Вес и повторы подставятся из прошлой тренировки.</div>`;
  } else {
    const liveTons = tons(doneEx(c));
    h += `<div class="card sess-bar">
      ${progressRing(pc, dn, all)}
      <div style="text-align:right">
        <div id="tm" class="tm accent-val">${hms(run ? Date.now() - c.start : 0)}</div>
        <small>${liveTons > 0 ? nf(liveTons) + ' кг тоннаж' : (run ? 'Идёт тренировка' : 'Готово к старту')}</small>
      </div>
      <button class="btn g" style="padding:0 14px" data-a="${run ? 'fin' : 'st'}">${run ? 'Завершить' : 'Старт'}</button>
    </div>`;
  }

  (c ? c.ex : []).forEach((e, i) => {
    const lr = lastR(e.n);
    const meta = gx(e.n);
    const hasPr = e.sets.some((s) => s.d && !s.wu && s.pr);
    const prog = progInfo(e.n, e);

    h += `<div class="card ex-card">
      <div class="row" style="margin-bottom:6px">
        ${meta ? mbadge(meta.p) : ''}
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;min-width:0">
            <b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(e.n)}</b>
            ${hasPr ? `<span class="pr-tag">${ic('flame', 11)}PR</span>` : ''}
          </div>
          ${meta ? `<small>${MU[meta.p]}</small>` : ''}
        </div>
        <button class="x s" aria-label="Удалить" data-a="rx" data-i="${i}">${ic('x', 18)}</button>
      </div>
      <div class="row" style="margin-bottom:8px;justify-content:flex-start;gap:6px">
        <button class="x pill acc" title="Сгенерировать разминку" data-a="wug" data-i="${i}">Р<span style="font-weight:500;margin-left:4px;font-size:12px">Разминка</span></button>
        <button class="x pill" title="Калькулятор 1ПМ" data-a="rmc" data-i="${i}">${ic('calc', 15)}<span style="margin-left:4px;font-size:12px">1ПМ</span></button>
        <div style="flex:1"></div>
        <button class="x s" aria-label="Вверх" data-a="eu" data-i="${i}">${ic('au', 18)}</button>
        <button class="x s" aria-label="Вниз" data-a="ed" data-i="${i}">${ic('ad', 18)}</button>
      </div>
      ${lr ? `<div class="m lh">Прошлый раз: ${lr.map((s) => (s.wu ? 'Р ' : '') + s.w + '×' + s.r + (s.eff && EFF[s.eff] ? ' (' + EFF[s.eff].short + ')' : '')).join(', ')}</div>` : ''}
      ${prog ? `<div class="prog-bar"><span>В прошлый раз ${prog.minR}+ повт. — пора добавить</span><button class="prog-btn" data-a="prog" data-i="${i}">↑ ${fmtKg(prog.target)} кг</button></div>` : ''}
      <input class="nt" placeholder="Заметка (настройка тренажёра, хват…)" value="${esc(S.notes[e.n] || '')}" data-f="note" data-n="${esc(e.n)}">
      <div class="hd"><span>СЕТ</span><span>КГ</span><span>ПОВТ</span><span>✓</span></div>`;
    let k = 0;
    e.sets.forEach((s, j) => {
      if (!s.wu) k++;
      const at = `data-i="${i}" data-j="${j}"`;
      const key = `${i}:${j}`;
      h += `<div class="set${s.d ? ' dn' : ''}${s.wu ? ' wu' : ''}${s.d && !s.wu && s.pr ? ' pr-hit' : ''}">
        <button class="n" data-a="wu" ${at}>${s.wu ? 'Р' : k}</button>
        <button class="sm" data-a="wm" ${at}>−2.5</button>
        <input type="number" inputmode="decimal" step="0.5" value="${s.w}" data-f="w" ${at}>
        <button class="sm" data-a="wp" ${at}>+2.5</button>
        <input type="number" inputmode="numeric" value="${s.r}" data-f="r" ${at}>
        <button class="ck" data-a="ck" ${at}>${ic('check', 18)}</button>
      </div>`;
      if (s.d && !s.wu) {
        if (effOpen === key) {
          h += `<div class="eff-bar">
            <span class="eff-lbl">Тяжесть:</span>
            <button class="eff-b ez${s.eff === 'ez' ? ' on' : ''}" data-a="eff" ${at} data-v="ez">Легко</button>
            <button class="eff-b ok${s.eff === 'ok' ? ' on' : ''}" data-a="eff" ${at} data-v="ok">Норм</button>
            <button class="eff-b hd${s.eff === 'hd' ? ' on' : ''}" data-a="eff" ${at} data-v="hd">Тяжело</button>
          </div>`;
        } else if (s.eff && EFF[s.eff]) {
          h += `<div class="eff-bar"><button class="eff-pill ${s.eff}" data-a="effo" data-k="${key}">Оценка: ${EFF[s.eff].l}</button></div>`;
        }
      }
    });
    h += `<div class="row" style="margin-top:8px">
      <button class="btn" style="flex:1" data-a="as" data-i="${i}">${ic('plus', 18)}Подход</button>
      <button class="btn" style="flex:1" data-a="rm" data-i="${i}">${ic('minus', 18)}Подход</button>
    </div></div>`;
  });

  h += `<button class="btn ${active ? 'w' : 'g w'}" data-a="ad">${ic('plus', 18)}Добавить упражнение</button>`;
  if (active && c.ex.length) {
    h += `<button class="btn w" style="margin-top:8px" data-a="svt">${ic('save', 18)}Сохранить тренировку как шаблон</button>`;
  }
  return h;
}

function vR() {
  const on = restEnd > Date.now();
  const pb = [60, 90, 120].map((v) => `<button class="seg${S.rest === v ? ' on' : ''}" data-a="rs" data-v="${v}">${v}с</button>`).join('');
  if (!on) {
    return `<div class="rb"><div class="row" style="margin:0"><span class="m">${rdone > Date.now() ? 'Готово!' : 'Отдых:'}</span><div class="pr" style="flex:1">${pb}</div></div></div>`;
  }
  return `<div class="rb" style="padding-top:0"><div class="bar" style="margin:0 -12px 6px;border-radius:0"><i id="rf" style="width:${Math.min(100, (restEnd - Date.now()) / (restTot * 10))}%"></i></div><div class="row" style="margin:0"><span id="rt">${mmss(Math.ceil((restEnd - Date.now()) / 1000))}</span><button class="seg" data-a="r15">+15с</button><button class="seg" data-a="rk">${ic('stop', 16)}Стоп</button></div></div>`;
}

const sh = (h) => `<div class="ov"><div class="pn">${h}</div></div>`;

function pl() {
  const q = (M.q || '').toLowerCase();
  return (
    BASE.concat(S.ex)
      .filter((x) => x.n.toLowerCase().includes(q) && (!M.m || x.p === M.m || x.s.includes(M.m)))
      .map(
        (x) =>
          `<button class="it" data-a="pa" data-n="${esc(x.n)}">${mbadge(x.p)}<div style="flex:1;min-width:0"><b>${esc(x.n)}</b><br><small>${MU[x.p]}${x.s.length ? ' + ' + x.s.map((m) => MU[m]).join(', ') : ''}</small></div></button>`
      )
      .join('') || '<p class="m">Ничего не найдено</p>'
  );
}

function rmOutHtml() {
  const w = +M.w || 0, r = +M.r || 0;
  const rm = calc1RM(w, r, M.fm);
  const badBrz = M.fm === 'brzycki' && r >= 37;
  const rmText = rm > 0 ? `${fmtKg(Math.round(rm * 10) / 10)} <span class="u">кг</span>` : '—';
  const rows = RM_PCTS.map(([pct, reps]) => {
    const kg = rm > 0 ? fmtKg(round25((rm * pct) / 100)) + ' кг' : '—';
    return `<tr><td>${pct}%</td><td>${reps} повт.</td><td class="accent-val">${kg}</td></tr>`;
  }).join('');
  return `<div class="card" style="margin:0;padding:12px 14px;background:var(--grad-soft);border-color:var(--bd-strong)">
      <div class="row" style="margin:0">
        <span class="m">Расчётный 1ПМ</span>
        <b class="tm accent-val" style="font-size:28px">${rmText}</b>
      </div>
      ${badBrz ? '<small style="color:var(--warn)">Для формулы Бжицки укажите &lt; 37 повторений</small>' : ''}
    </div>
    <table class="rm-tbl">
      <thead><tr><th>От 1ПМ</th><th>Повторы</th><th>Рабочий вес</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function isPresetMatch(p) {
  return Object.keys(p.ui).every((k) => S.ui[k] === p.ui[k]);
}

function settingsHtml() {
  const u = S.ui;
  const cols = curColors(u);
  const tabBtns = [
    ['style', 'Стили'],
    ['bg', 'Фон и FX'],
    ['shape', 'Кнопки'],
    ['train', 'Общие']
  ]
    .map(([k, l]) => `<button class="set-tab${setTab === k ? ' on' : ''}" data-a="stab" data-v="${k}">${l}</button>`)
    .join('');

  let body = '';
  if (setTab === 'style') {
    const presets = `<div class="preset-grid">${Object.keys(PRESETS)
      .map((k) => {
        const p = PRESETS[k], th = THEMES[p.ui.theme];
        return `<button class="preset-btn${isPresetMatch(p) ? ' on' : ''}" data-a="uip" data-v="${k}">
          <span class="swatch" style="background:linear-gradient(135deg,${th.a1},${th.a2})"></span>
          <b style="font-size:12px">${p.n}</b>
        </button>`;
      })
      .join('')}</div>`;

    const palettes = `<div class="theme-grid">${Object.keys(THEMES)
      .map((k) => {
        const th = THEMES[k];
        return `<button class="theme-opt${u.theme === k ? ' on' : ''}" data-a="uit" data-v="${k}">
          <span class="swatch" style="background:linear-gradient(135deg,${th.a1},${th.a2})"></span>
          <b style="font-size:12px">${th.n}</b>
        </button>`;
      })
      .join('')}</div>`;

    const customCol = `<div class="color-row" style="margin-top:8px">
      <input type="color" value="${cols.a1}" data-f="uic1" aria-label="Цвет 1">
      <input type="color" value="${cols.a2}" data-f="uic2" aria-label="Цвет 2">
      <div style="flex:1;min-width:0">
        <b style="display:block;font-size:13px">${u.theme === 'custom' ? 'Свой градиент активен' : 'Свои 2 цвета'}</b>
        <small style="font-size:11px">${cols.a1.toUpperCase()} → ${cols.a2.toUpperCase()}</small>
      </div>
    </div>`;

    const toggles = `<button class="tgl-row${u.wear ? ' on' : ''}" data-a="uiwear">
        <div><b style="display:block;font-size:13px">3D Потертость (лёд и снег)</b><small style="font-size:11px">Фаска 3.5px и ледяные царапины по краям</small></div>
        <span class="switch"></span>
      </button>
      ${u.wear ? `<div class="pr" style="margin:-2px 0 8px">${[[1, 'Лёгкий иней'], [2, 'Средний'], [3, 'Сильный']].map(([v, l]) => `<button class="seg${u.wearPower === v ? ' on' : ''}" style="min-height:36px;font-size:12px" data-a="uiwp" data-v="${v}">${l}</button>`).join('')}</div>` : ''}
      <button class="tgl-row${u.frost ? ' on' : ''}" data-a="uifrost">
        <div><b style="display:block;font-size:13px">Иней (кромка)</b><small style="font-size:11px">Серебристо-голубой блик и ореол края</small></div>
        <span class="switch"></span>
      </button>
      <button class="tgl-row${u.glass ? ' on' : ''}" data-a="uiglass">
        <div><b style="display:block;font-size:13px">Glass-эффект</b><small style="font-size:11px">Матовое стекло и размытие карточек</small></div>
        <span class="switch"></span>
      </button>
      <button class="tgl-row${u.glow ? ' on' : ''}" data-a="uiglow">
        <div><b style="display:block;font-size:13px">Свечение (Glow)</b><small style="font-size:11px">Аура фона, блики и тень акцентов</small></div>
        <span class="switch"></span>
      </button>`;

    body = `<div class="set-sec"><div class="set-lbl"><span>Готовые темы и миксы</span></div>${presets}</div>
      <div class="set-sec"><div class="set-lbl"><span>Микс слоёв (можно совмещать всё!)</span></div>${toggles}</div>
      <div class="set-sec"><div class="set-lbl"><span>Палитра и свой градиент</span></div>${palettes}${customCol}</div>`;
  }

  if (setTab === 'bg') {
    const bgs = `<div class="pr wrap">${Object.keys(BGS)
      .map((k) => `<button class="seg${u.bg === k ? ' on' : ''}" data-a="uibg" data-v="${k}">${BGS[k].n}</button>`)
      .join('')}</div>`;
    const bgColPick = u.bg === 'custom'
      ? `<div class="color-row" style="margin-top:8px"><input type="color" value="${u.bgColor}" data-f="uibgc" aria-label="Цвет фона"><div style="flex:1"><b style="font-size:13px">Свой цвет фона</b><br><small style="font-size:11px">${u.bgColor.toUpperCase()}</small></div></div>`
      : '';
    const photoRow = `<div class="row" style="margin-top:8px">
        <label class="btn g" style="flex:1">${ic('img', 18)}${customBgData ? 'Заменить фото' : 'Выбрать фото фона'}<input id="bgf" type="file" accept="image/*" hidden></label>
        ${customBgData ? `<button class="btn danger" data-a="bgclr">${ic('trash', 18)}</button>` : ''}
      </div>
      ${customBgData ? `<div style="margin-top:10px">
        <div class="set-lbl"><span>Затемнение фото</span><b id="lbl_dim">${Math.round(u.bgDim * 100)}%</b></div>
        <input type="range" min="0" max="90" step="5" value="${Math.round(u.bgDim * 100)}" data-f="bgdim">
        <div class="set-lbl" style="margin-top:6px"><span>Размытие фото</span><b id="lbl_blur">${u.bgBlur} px</b></div>
        <input type="range" min="0" max="24" step="1" value="${u.bgBlur}" data-f="bgblur">
      </div>` : ''}`;

    const fxBtns = `<div class="pr wrap">${Object.keys(FX_LIST)
      .map((k) => `<button class="seg${u.fx === k ? ' on' : ''}" data-a="uifx" data-v="${k}">${FX_LIST[k]}</button>`)
      .join('')}</div>`;
    const fxPow = u.fx !== 'none'
      ? `<div class="pr" style="margin-top:8px">${[[1, 'Тихо'], [2, 'Норма'], [3, 'Макс']].map(([v, l]) => `<button class="seg${u.fxPower === v ? ' on' : ''}" data-a="uifxp" data-v="${v}">${l}</button>`).join('')}</div>`
      : '';

    body = `<div class="set-sec"><div class="set-lbl"><span>Базовый фон</span></div>${bgs}${bgColPick}</div>
      <div class="set-sec"><div class="set-lbl"><span>Своё фото на фон (из галереи)</span></div>${photoRow}</div>
      <div class="set-sec"><div class="set-lbl"><span>Живой эффект (анимация фона)</span></div>${fxBtns}${fxPow}</div>`;
  }

  if (setTab === 'shape') {
    const bds = `<button class="bd-cycle" data-a="bdx">
        <span>Обводка карточек: <b>${BDS[u.bd]}</b></span>
        <span class="x pill acc" style="min-height:32px;pointer-events:none">Сменить ↻</span>
      </button>
      <div class="pr wrap">${BD_KEYS.map((k) => `<button class="seg${u.bd === k ? ' on' : ''}" data-a="uibd" data-v="${k}">${BDS[k]}</button>`).join('')}</div>`;

    const btns = `<div class="pr wrap">${Object.keys(BTNS)
      .map((k) => `<button class="seg${u.btn === k ? ' on' : ''}" data-a="uibtn" data-v="${k}">${BTNS[k]}</button>`)
      .join('')}</div>`;

    const rads = `<div class="pr wrap">${Object.keys(RADS)
      .map((k) => `<button class="seg${u.rad === k ? ' on' : ''}" data-a="uirad" data-v="${k}">${RADS[k]}</button>`)
      .join('')}</div>`;

    const fonts = `<div class="pr wrap">${Object.keys(FONTS)
      .map((k) => `<button class="seg${u.font === k ? ' on' : ''}" data-a="uifont" data-v="${k}">${FONTS[k]}</button>`)
      .join('')}</div>`;

    const alpha = u.glass
      ? `<div class="set-sec"><div class="set-lbl"><span>Плотность стекла (непрозрачность)</span><b id="lbl_ga">${Math.round(u.glassAlpha * 100)}%</b></div><input type="range" min="22" max="88" step="2" value="${Math.round(u.glassAlpha * 100)}" data-f="ga"></div>`
      : '';

    body = `<div class="set-sec"><div class="set-lbl"><span>Обводка карточек</span></div>${bds}</div>
      <div class="set-sec"><div class="set-lbl"><span>Стиль кнопок</span></div>${btns}</div>
      <div class="set-sec"><div class="set-lbl"><span>Скругление углов</span></div>${rads}</div>
      <div class="set-sec"><div class="set-lbl"><span>Шрифт интерфейса</span></div>${fonts}</div>
      ${alpha}`;
  }

  if (setTab === 'train') {
    body = `<div class="set-sec">
        <div class="set-lbl"><span>Таймер отдыха по умолчанию</span></div>
        <div class="pr">${[60, 90, 120].map((v) => `<button class="seg${S.rest === v ? ' on' : ''}" data-a="rs" data-v="${v}">${v} сек</button>`).join('')}</div>
      </div>
      <div class="set-sec">
        <div class="set-lbl"><span>Данные и резервная копия</span></div>
        <div class="row" style="margin:0"><button class="btn" style="flex:1" data-a="xo">${ic('down', 18)}Экспорт JSON</button><button class="btn" style="flex:1" data-a="io">${ic('up', 18)}Импорт JSON</button></div>
      </div>
      <div class="set-sec">
        <div class="set-lbl"><span>Сброс оформления</span></div>
        <button class="btn danger w" data-a="uireset">Сбросить тему и эффекты по умолчанию</button>
      </div>`;
  }

  return `<div class="row">
      <div><b>Кастомизация и настройки</b><br><small>Свой фон, цвета, стекло и эффекты</small></div>
      <button class="x" data-a="mc">${ic('x')}</button>
    </div>
    <div class="set-tabs">${tabBtns}</div>
    ${body}`;
}

function mdv() {
  if (!M) return '';
  if (M.k === 'pick') {
    return sh(
      `<div class="row"><input id="q" placeholder="Поиск упражнения" data-f="q" value="${esc(M.q)}"><button class="x" data-a="mc">${ic('x')}</button></div>
       <div class="chips"><button class="chip${M.m ? '' : ' on'}" data-a="pm" data-v="">Все</button>${Object.keys(MU).map((k) => `<button class="chip${M.m === k ? ' on' : ''}" data-a="pm" data-v="${k}">${MU[k]}</button>`).join('')}</div>
       <div id="pl">${pl()}</div>`
    );
  }
  if (M.k === 'fin') {
    const c = S.cur, ex = doneEx(c), n = ex.reduce((a, x) => a + x.sets.length, 0);
    if (!n) {
      return sh(`<b>Нет отмеченных подходов</b><p class="m" style="margin:8px 0 12px">Тренировка будет сброшена без сохранения.</p><div class="row"><button class="btn" style="flex:1" data-a="mc">Отмена</button><button class="btn danger" style="flex:1" data-a="fy">Сбросить пустую</button></div>`);
    }
    return sh(
      `<b>Итоги тренировки</b>
       <div class="stat" style="margin:14px 0">
         <div><b class="accent-val">${hms(c.start ? Date.now() - c.start : 0)}</b><small>время</small></div>
         <div><b class="accent-val">${nf(tons(ex))}<span class="u"> кг</span></b><small>тоннаж</small></div>
         <div><b>${fw(S.bodyWeight)}<span class="u"> кг</span></b><small>вес тела</small></div>
       </div>
       <div class="row"><button class="btn" style="flex:1" data-a="mc">Отмена</button><button class="btn g" style="flex:2" data-a="fy">Сохранить тренировку</button></div>`
    );
  }
  if (M.k === 'tp') {
    return sh(
      `<div class="row"><b>Выбрать шаблон</b><button class="x" data-a="mc">${ic('x')}</button></div>` +
        (S.tpl.length
          ? S.tpl.map((t, i) => `<button class="it" data-a="tpa" data-i="${i}">${mbadge(gx(t.ex[0]) ? gx(t.ex[0]).p : 'chest')}<div><b>${esc(t.n)}</b><br><small>${t.ex.length} упр.</small></div></button>`).join('')
          : '<p class="m">Шаблонов нет</p>')
    );
  }
  if (M.k === 'ask') {
    return sh(`<b>${esc(M.t)}</b><div class="row" style="margin-top:14px"><button class="btn" style="flex:1" data-a="mc">Отмена</button><button class="btn danger" style="flex:1" data-a="yes">${esc(M.b)}</button></div>`);
  }
  if (M.k === 'tpl') {
    return sh(`<b>Сохранить как шаблон</b><div style="margin:12px 0"><input id="tn" placeholder="Название шаблона" maxlength="40"></div><div class="row"><button class="btn" style="flex:1" data-a="mc">Отмена</button><button class="btn g" style="flex:1" data-a="tps">Сохранить</button></div>`);
  }
  if (M.k === 'exp') {
    return sh(`<div class="row"><b>Экспорт в JSON</b><button class="x" data-a="mc">${ic('x')}</button></div><textarea id="et" readonly>${esc(bk())}</textarea><div class="row" style="margin-top:8px"><button class="btn g" style="flex:1" data-a="xd">${ic('down')}Скачать</button><button class="btn" style="flex:1" data-a="xc">${ic('copy')}Копировать</button></div>`);
  }
  if (M.k === 'imp') {
    return sh(`<div class="row"><b>Импорт из JSON</b><button class="x" data-a="mc">${ic('x')}</button></div><label class="btn w" style="margin-bottom:8px">${ic('up')}Выбрать файл<input id="fi" type="file" accept=".json,application/json" hidden></label><textarea id="it" placeholder="Или вставьте JSON сюда"></textarea><button class="btn g w" style="margin-top:8px" data-a="im">Импортировать</button>`);
  }
  if (M.k === 'rm') {
    return sh(
      `<div class="row">
         <div><b>Калькулятор 1ПМ</b>${M.n ? `<br><small>${esc(M.n)}</small>` : ''}</div>
         <button class="x" data-a="mc">${ic('x')}</button>
       </div>
       <div class="pr" style="margin:10px 0 12px">
         <button class="seg${M.fm === 'epley' ? ' on' : ''}" data-a="rmf" data-v="epley">Эпли</button>
         <button class="seg${M.fm === 'brzycki' ? ' on' : ''}" data-a="rmf" data-v="brzycki">Бжицки</button>
       </div>
       <div class="bento" style="margin-bottom:10px">
         <div>
           <small style="display:block;margin-bottom:4px">Вес (кг)</small>
           <div class="row" style="gap:4px;margin:0">
             <button class="sm" data-a="rmw" data-v="-2.5">−2.5</button>
             <input id="rm_w" type="number" inputmode="decimal" step="0.5" value="${M.w}" data-f="rmw" style="text-align:center;font-weight:700">
             <button class="sm" data-a="rmw" data-v="2.5">+2.5</button>
           </div>
         </div>
         <div>
           <small style="display:block;margin-bottom:4px">Повторения</small>
           <div class="row" style="gap:4px;margin:0">
             <button class="sm" data-a="rmr" data-v="-1">−1</button>
             <input id="rm_r" type="number" inputmode="numeric" value="${M.r}" data-f="rmr" style="text-align:center;font-weight:700">
             <button class="sm" data-a="rmr" data-v="1">+1</button>
           </div>
         </div>
       </div>
       <div id="rm_out">${rmOutHtml()}</div>`
    );
  }
  if (M.k === 'set') return sh(settingsHtml());
  if (M.k === 'crop') {
    return sh(
      `<div class="row">
         <div><b>Редактор фона</b><br><small>Перетащите фото, поверните или отразите</small></div>
         <button class="x" data-a="cropc">${ic('x')}</button>
       </div>
       <div class="crop-wrap" style="width:${M.cw}px;height:${M.ch}px">
         <canvas id="crop_cv"></canvas>
         <div class="crop-grid"></div>
       </div>
       <div class="pr" style="margin-bottom:10px">
         <button class="seg" data-a="cropr">↻ 90°</button>
         <button class="seg${M.flipX ? ' on' : ''}" data-a="cropfx">⇄ Зеркало Г</button>
         <button class="seg${M.flipY ? ' on' : ''}" data-a="cropfy">⇅ Зеркало В</button>
       </div>
       <div class="set-sec" style="margin-bottom:12px">
         <div class="set-lbl"><span>Масштаб (Crop)</span><b id="lbl_cz">${M.zoom.toFixed(1)}×</b></div>
         <input type="range" min="1" max="3.5" step="0.05" value="${M.zoom}" data-f="cz">
       </div>
       <div class="row" style="margin:0">
         <button class="btn" style="flex:1" data-a="cropc">Отмена</button>
         <button class="btn g" style="flex:2" data-a="cropok">Применить / Загрузить</button>
       </div>`
    );
  }
  return '';
}

function vA() {
  const th = curColors();
  const f = [0.3, 1, 4][per], R = stats(wsF(per)), W = per === 1 ? R : stats(wsF(1));
  let h = `<div class="pr gr" style="margin-bottom:10px">${['Тренировка', '7 дней', '30 дней'].map((t, i) => `<button class="seg${per === i ? ' on' : ''}" data-a="pr" data-v="${i}">${t}</button>`).join('')}</div>
  <div class="card"><svg class="an" viewBox="0 0 220 222">${body(PF, 0, 0, R, f, 'Спереди')}${body(PB, 120, 1, R, f, 'Сзади')}</svg>
  <div class="lg"><span><i style="background:#23232F"></i>0</span><span><i style="background:#F59E0B"></i>мало</span><span><i style="background:${th.a2}"></i>норма</span><span><i style="background:#F43F5E"></i>пик</span></div></div>`;
  if (selM) {
    const o = R[selM] || { s: 0, t: 0, e: new Set() }, w7 = W[selM] ? W[selM].s : 0, c = col(o.s, f);
    h += `<div class="card"><div class="row"><div style="display:flex;align-items:center;gap:8px">${mbadge(selM)}<b>${MU[selM]}</b></div><b style="color:${c === '#23232F' ? 'var(--m)' : c}">${stt(o.s, f)}</b></div>
    <div class="row"><span>Эффективных подходов</span><b>${+o.s.toFixed(1)}</b></div>
    <div class="row"><span>Тоннаж</span><b class="accent-val">${nf(o.t)} <span class="u">кг</span></b></div>
    <div class="m" style="margin-bottom:12px">${o.e.size ? [...o.e].map(esc).join(', ') : 'Упражнений нет'}</div>
    <div class="row"><span class="m">Недельная норма</span><b>${+w7.toFixed(1)} / 16</b></div>
    <div class="bar2"><i style="width:${Math.min(100, w7 / 0.16)}%;background:${w7 > 0 ? col(w7, 1) : 'transparent'}"></i></div></div>`;
  } else {
    h += `<div class="card m">Нажмите на мышцу, чтобы увидеть детали. Основная мышца даёт 1 балл за подход, дополнительная — 0.5.</div>`;
  }
  return h;
}

const wk = (ts) => {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
};

function streak() {
  const s = new Set(S.hist.map((w) => wk(w.d)));
  const pv = (t) => {
    const d = new Date(t);
    d.setDate(d.getDate() - 7);
    return d.getTime();
  };
  let c = wk(Date.now()), n = 0;
  if (!s.has(c)) c = pv(c);
  while (s.has(c)) { n++; c = pv(c); }
  return n;
}

function lchart(p, msg) {
  if (p.length < 2) return `<p class="m">${msg}</p>`;
  const th = curColors();
  const ws = p.map((x) => x.w), mn = Math.min(...ws), mx = Math.max(...ws), r = mx - mn || 1, x0 = p[0].d, xr = p[p.length - 1].d - x0 || 1;
  const X = (d) => 34 + ((d - x0) / xr) * 252;
  const Y = (w) => 14 + (1 - (w - mn) / r) * 66;
  const dd = (t) => new Date(t).toLocaleDateString('ru', { day: 'numeric', month: 'short' });
  const pt = p.map((q) => X(q.d).toFixed(1) + ',' + Y(q.w).toFixed(1)).join(' ');
  return `<svg viewBox="0 0 300 108" width="100%">
    <defs>
      <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.a1}" stop-opacity=".35"/><stop offset="1" stop-color="${th.a2}" stop-opacity="0"/></linearGradient>
      <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${th.a1}"/><stop offset="1" stop-color="${th.a2}"/></linearGradient>
    </defs>
    <path d="M34 14H286M34 80H286" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
    <polygon points="${pt} ${X(p[p.length - 1].d).toFixed(1)},80 34,80" fill="url(#gf)"/>
    <polyline fill="none" stroke="url(#gl)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="${pt}"/>
    ${p.map((q) => `<circle cx="${X(q.d).toFixed(1)}" cy="${Y(q.w).toFixed(1)}" r="2.8" fill="${th.a2}" stroke="#07070A" stroke-width="1"/>`).join('')}
    <text x="2" y="17">${mx.toFixed(1)}</text><text x="2" y="83">${mn.toFixed(1)}</text>
    <text x="34" y="100">${dd(x0)}</text><text x="286" y="100" style="text-anchor:end">${dd(p[p.length - 1].d)}</text>
  </svg>`;
}
const wchart = () => lchart(S.weightLog.slice(-30), 'Запишите вес минимум дважды, чтобы увидеть график.');

function vDay() {
  if (!selDay) return '';
  const ws = S.hist.map((w, i) => [w, i]).filter((x) => dk(x[0].d) === selDay);
  const wl = S.weightLog.find((x) => dk(x.d) === selDay);
  const [y, m, d] = selDay.split('-');
  let h = `<div class="card"><b>${new Date(+y, m - 1, +d).toLocaleDateString('ru', { day: 'numeric', month: 'long', weekday: 'long' })}</b><div style="margin-top:8px">`;
  if (!ws.length) h += wl ? `<div class="row"><span>Вес</span><b>${wl.w.toFixed(1)} кг</b></div><div class="m">Тренировки в этот день не было.</div>` : '<div class="m">Нет записей за этот день.</div>';
  ws.forEach(([w, i]) => {
    h += `<div class="row"><span>Длительность</span><b>${dur(w.dur)}</b></div>
      <div class="row"><span>Вес</span><b>${w.bw ? w.bw.toFixed(1) + ' кг' : '—'}</b></div>
      <div class="row"><span>Тоннаж</span><b class="accent-val">${nf(w.t || 0)} <span class="u">кг</span></b></div>` +
      w.ex
        .map(
          (e) =>
            `<div style="margin-top:8px"><b>${esc(e.n)}</b>${(() => {
              let n = 0;
              return e.sets
                .map((s) => `<div class="m">${s.wu ? 'Р' : ++n + ' подход'}: ${s.w} кг × ${s.r} повт${s.eff && EFF[s.eff] ? ' · ' + EFF[s.eff].short : ''}</div>`)
                .join('');
            })()}</div>`
        )
        .join('') +
      `<button class="btn danger w" style="margin-top:10px" data-a="dh" data-i="${i}">${ic('trash')}Удалить тренировку</button>`;
  });
  return h + '</div></div>';
}

function vPG() {
  const nm = [...new Set(S.hist.flatMap((w) => w.ex.filter((e) => e.sets.some((s) => !s.wu)).map((e) => e.n)))].sort();
  let h = '<div class="card"><b>Прогресс в упражнениях</b>';
  if (!nm.length) return h + '<p class="m" style="margin-top:8px">Появится после первой сохранённой тренировки.</p></div>';
  if (!nm.includes(pe)) pe = nm[0];
  const pts = [];
  let b = null;
  for (const w of S.hist.slice().reverse()) {
    const e = w.ex.find((x) => x.n === pe);
    if (!e) continue;
    const ws = e.sets.filter((s) => !s.wu);
    if (!ws.length) continue;
    pts.push({ d: w.d, w: Math.max(...ws.map((s) => s.w)) });
    for (const s of ws) if (!b || s.w > b.w || (s.w === b.w && s.r > b.r)) b = s;
  }
  return (
    h +
    `<select data-a="pe" style="margin:10px 0">${nm.map((n) => `<option value="${esc(n)}"${n === pe ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
     <div class="row"><span>Личный рекорд</span><b class="accent-val">${b.w} кг × ${b.r} повт</b></div>
     ${lchart(pts.slice(-30), 'Нужно минимум две тренировки с этим упражнением.')}</div>`
  );
}

function vH() {
  const y = calM.getFullYear(), mo = calM.getMonth(), ds = new Set(S.hist.map((w) => dk(w.d))), wd = new Set(S.weightLog.map((x) => dk(x.d))), td = dk(Date.now());
  const mw = S.hist.filter((w) => { const x = new Date(w.d); return x.getFullYear() === y && x.getMonth() === mo; });
  let h = `<div class="card"><div class="row"><button class="x" data-a="cm" data-v="-1">${ic('l')}</button><b>${calM.toLocaleDateString('ru', { month: 'long', year: 'numeric' })}</b><button class="x" data-a="cm" data-v="1">${ic('r')}</button></div><div class="cal">${'Пн Вт Ср Чт Пт Сб Вс'.split(' ').map((x) => `<span class="w">${x}</span>`).join('')}`;
  for (let k = (new Date(y, mo, 1).getDay() + 6) % 7; k > 0; k--) h += '<span></span>';
  for (let k = 1, n = new Date(y, mo + 1, 0).getDate(); k <= n; k++) {
    const key = `${y}-${pad(mo + 1)}-${pad(k)}`;
    h += `<button class="${ds.has(key) ? 't ' : ''}${wd.has(key) ? 'wl ' : ''}${key === td ? 'td ' : ''}${key === selDay ? 'sel' : ''}" data-a="cd" data-v="${key}">${k}</button>`;
  }
  h += `</div><div class="row m" style="margin-top:10px"><span>Серия недель без пропусков</span><b class="accent-val">${streak()}</b></div></div>` +
    vDay() +
    `<div class="card stat"><div><b class="accent-val">${mw.length}</b><small>тренировок</small></div><div><b>${durU(mw.reduce((a, w) => a + w.dur, 0))}</b><small>в зале</small></div><div><b class="accent-val">${nf(mw.reduce((a, w) => a + (w.t || 0), 0))}<span class="u"> кг</span></b><small>тоннаж</small></div></div>`;
  const L = S.weightLog, p = L.slice(-30), dl = p.length > 1 ? p[p.length - 1].w - p[0].w : null;
  h += `<div class="card"><b>Динамика веса</b><div class="stat" style="margin:10px 0"><div><b>${fw(S.bodyWeight)}<span class="u"> кг</span></b><small>сейчас</small></div><div><b>${dl == null ? '—' : (dl > 0 ? '+' : '') + dl.toFixed(1)}<span class="u"> кг</span></b><small>изменение</small></div><div><b>${L.length}</b><small>замеров</small></div></div>${wchart()}<div class="row" style="margin-top:8px"><input id="hw" type="number" inputmode="decimal" step="0.1" placeholder="Вес, кг" value="${S.bodyWeight != null ? S.bodyWeight.toFixed(1) : ''}" style="max-width:110px"><button class="btn g" style="flex:1" data-a="wl">Записать за сегодня</button></div></div>`;
  h += vPG();
  if (S.hist.length) {
    h += `<h3>Все тренировки</h3><div class="card" style="padding:4px 14px">` +
      S.hist.map((w) => `<button class="dr" data-a="cl" data-v="${dk(w.d)}"><span>${new Date(w.d).toLocaleDateString('ru', { day: 'numeric', month: 'short' })}</span><span class="m">${dur(w.dur)} · ${nf(w.t || 0)} кг</span></button>`).join('') +
      '</div>';
  }
  return h;
}

function vB() {
  const mo = Object.keys(MU).map((k) => `<option value="${k}">${MU[k]}</option>`).join('');
  const tn = S.ui.theme === 'custom' ? 'Своя' : (THEMES[S.ui.theme] || THEMES.violet).n;
  let h = `<div class="card"><b>Инструменты и оформление</b>
    <div style="display:grid;gap:8px;margin-top:8px">
      <button class="btn g w" data-a="rmc">${ic('calc', 18)}Калькулятор 1ПМ (Эпли / Бжицки)</button>
      <button class="btn w" data-a="set">${ic('palette', 18)}Кастомизация: ${tn} · ${FX_LIST[S.ui.fx]}</button>
    </div>
  </div>
  <div class="card"><b>Своё упражнение</b><div style="display:grid;gap:8px;margin-top:8px"><input id="cn" placeholder="Название"><select id="cp">${mo}</select><select id="c1"><option value="">Доп. мышца 1 (нет)</option>${mo}</select><select id="c2"><option value="">Доп. мышца 2 (нет)</option>${mo}</select><button class="btn g" data-a="ae">${ic('plus')}Добавить</button></div></div>
  <div class="card"><b>Бэкап</b><div class="row" style="margin-top:8px"><button class="btn" style="flex:1" data-a="xo">${ic('down')}Экспорт</button><button class="btn" style="flex:1" data-a="io">${ic('up')}Импорт</button></div></div>
  <div class="card"><b>Мои шаблоны</b>${S.tpl.length ? S.tpl.map((t, i) => `<div class="row" style="margin:8px 0 0"><span>${esc(t.n)}<br><small>${t.ex.length} упр.</small></span><button class="x" data-a="dt" data-i="${i}">${ic('trash')}</button></div>`).join('') : '<p class="m" style="margin-top:6px">Шаблонов нет</p>'}</div>
  <h3>База упражнений (${BASE.length + S.ex.length})</h3>`;
  for (const k in MU) {
    const l = BASE.concat(S.ex).filter((x) => x.p === k);
    if (!l.length) continue;
    h += `<div class="card"><div class="row" style="margin-bottom:8px"><div style="display:flex;align-items:center;gap:8px">${mbadge(k)}<b>${MU[k]}</b></div>${mchip(k)}</div>${l
      .map(
        (x) =>
          `<div class="row" style="margin:6px 0 0;min-height:40px"><span style="flex:1;min-width:0">${esc(x.n)}<br><small>${x.s.length ? '+ ' + x.s.map((m) => MU[m]).join(', ') : 'изоляция'}</small></span>${BASE.includes(x) ? '' : `<button class="x" data-a="dx" data-n="${esc(x.n)}">${ic('trash')}</button>`}</div>`
      )
      .join('')}</div>`;
  }
  return h;
}

const TABS = ['Тренировка', 'Анатомия', 'История', 'База'], TI = ['dumb', 'body', 'cal', 'db'];
const TT = ['Тренировка', 'Анатомия', 'История', 'База и Настройки'];

function hdr() {
  const gearBtn = `<button class="rd" aria-label="Настройки" data-a="set">${ic('gear', 19)}</button>`;
  const fxBtn = S.ui.fx !== 'none'
    ? `<button class="fx-pill${fxPaused ? ' paused' : ''}" data-a="fxp">${fxPaused ? '▶ ' : '✕ '}${FX_LIST[S.ui.fx]}</button>`
    : '';
  if (tab === 0) {
    return `<div class="top"><div class="brand"><div class="brand-mark">${ic('dumb', 20)}</div><div><h1>IronLog</h1><div class="sub-title">${fxBtn || 'Train. Track. Grow.'}</div></div></div><div class="acts"><button class="rd" aria-label="Шаблоны" data-a="tp">${ic('tpl', 19)}</button><button class="rd acc" aria-label="Добавить упражнение" data-a="ad">${ic('plus', 20)}</button>${gearBtn}</div></div>`;
  }
  return `<div class="top"><h1>${TT[tab]}</h1><div class="acts">${fxBtn}${gearBtn}</div></div>`;
}

function render() {
  $('#v').innerHTML = hdr() + [vW, vA, vH, vB][tab]();
  $('#nav').innerHTML = TABS.map((t, i) => `<button class="${i === tab ? 'on' : ''}" data-a="nt" data-v="${i}">${ic(TI[i])}${t}</button>`).join('');
  $('#rest').innerHTML = tab === 0 ? vR() : '';
  $('#md').innerHTML = mdv();
  syncCropCanvas();
}

// ---- backup
const bk = () => JSON.stringify({ v: 3, ex: S.ex, hist: S.hist, tpl: S.tpl, bodyWeight: S.bodyWeight, weightLog: S.weightLog, notes: S.notes, ui: S.ui }, null, 1);

function imp(t) {
  let o;
  try {
    o = JSON.parse(t);
    if (!o || !Array.isArray(o.hist) || !Array.isArray(o.ex)) throw 0;
  } catch (e) {
    toast('Ошибка: неверный JSON');
    return;
  }
  M = {
    k: 'ask',
    t: 'Заменить текущие данные импортом?',
    b: 'Заменить',
    f: () => {
      S.hist = o.hist.filter((w) => w && typeof w.d === 'number' && Array.isArray(w.ex)).map((w) => ({ d: w.d, dur: +w.dur || 0, t: +w.t || 0, bw: +w.bw || 0, ex: w.ex.filter((e) => e && e.n && Array.isArray(e.sets)) })).sort((a, b) => b.d - a.d);
      S.ex = o.ex.filter((x) => x && x.n && MU[x.p]).map((x) => ({ n: String(x.n), p: x.p, s: (Array.isArray(x.s) ? x.s : []).filter((m) => MU[m]) }));
      if (Array.isArray(o.tpl)) S.tpl = o.tpl.filter((t) => t && t.n && Array.isArray(t.ex));
      S.bodyWeight = typeof o.bodyWeight === 'number' && o.bodyWeight > 0 ? o.bodyWeight : null;
      S.weightLog = (Array.isArray(o.weightLog) ? o.weightLog : []).filter((x) => x && typeof x.d === 'number' && x.w > 0).map((x) => ({ d: x.d, w: +x.w })).sort((a, b) => a.d - b.d);
      S.notes = {};
      if (o.notes && typeof o.notes === 'object') for (const k in o.notes) if (typeof o.notes[k] === 'string' && o.notes[k]) S.notes[k] = o.notes[k];
      if (o.ui && typeof o.ui === 'object') S.ui = applyUI(o.ui);
      else if (typeof o.theme === 'string' && THEMES[o.theme]) S.ui = applyUI(Object.assign({}, S.ui, { theme: o.theme }));
      toast('Импорт выполнен');
    }
  };
  render();
}

const loadTpl = (i) => {
  const tp = S.tpl[i];
  if (tp) {
    const c = ens();
    tp.ex.forEach((n) => { if (gx(n)) c.ex.push(newEx(n)); });
  }
};

// ---- events
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('ov')) { M = null; cropImg = null; cropDrag = null; render(); return; }
  const mg = e.target.closest('[data-m]');
  if (mg) { selM = mg.dataset.m; $('#v').innerHTML = hdr() + vA(); return; }
  const a = e.target.closest('[data-a]');
  if (!a || a.tagName === 'SELECT') return;
  const d = a.dataset, i = +d.i, j = +d.j, c = S.cur;

  switch (d.a) {
    case 'nt': tab = +d.v; break;
    case 'set': M = { k: 'set' }; break;
    case 'stab': setTab = d.v; break;
    case 'uip': if (PRESETS[d.v]) { fxPaused = false; S.ui = applyUI(Object.assign({}, S.ui, PRESETS[d.v].ui)); toast('Стиль: ' + PRESETS[d.v].n); } break;
    case 'uit': S.ui = applyUI(Object.assign({}, S.ui, { theme: d.v, c1: THEMES[d.v].a1, c2: THEMES[d.v].a2 })); break;
    case 'uibg': S.ui = applyUI(Object.assign({}, S.ui, { bg: d.v })); break;
    case 'uibtn': S.ui = applyUI(Object.assign({}, S.ui, { btn: d.v })); break;
    case 'uibd': S.ui = applyUI(Object.assign({}, S.ui, { bd: d.v })); break;
    case 'uiwear': S.ui = applyUI(Object.assign({}, S.ui, { wear: !S.ui.wear })); break;
    case 'uifrost': S.ui = applyUI(Object.assign({}, S.ui, { frost: !S.ui.frost })); break;
    case 'uiwp': S.ui = applyUI(Object.assign({}, S.ui, { wearPower: +d.v })); break;
    case 'uirad': S.ui = applyUI(Object.assign({}, S.ui, { rad: d.v })); break;
    case 'uifont': S.ui = applyUI(Object.assign({}, S.ui, { font: d.v })); break;
    case 'uifx': fxPaused = false; S.ui = applyUI(Object.assign({}, S.ui, { fx: d.v })); break;
    case 'uifxp': fxPaused = false; S.ui = applyUI(Object.assign({}, S.ui, { fxPower: +d.v })); break;
    case 'fxp': fxPaused = !fxPaused; syncFx(S.ui); break;
    case 'bdx': {
      const next = BD_KEYS[(BD_KEYS.indexOf(S.ui.bd) + 1) % BD_KEYS.length];
      S.ui = applyUI(Object.assign({}, S.ui, { bd: next }));
      toast('Обводка: ' + BDS[next]);
      break;
    }
    case 'uiglass': S.ui = applyUI(Object.assign({}, S.ui, { glass: !S.ui.glass })); break;
    case 'uiglow': S.ui = applyUI(Object.assign({}, S.ui, { glow: !S.ui.glow })); break;
    case 'bgclr':
      customBgData = '';
      try { localStorage.removeItem('gt1_bg'); } catch (err) {}
      S.ui = applyUI(S.ui);
      toast('Фото фона удалено');
      break;
    case 'uireset':
      customBgData = '';
      try { localStorage.removeItem('gt1_bg'); } catch (err) {}
      S.ui = applyUI(DEFAULT_UI);
      toast('Оформление сброшено');
      break;
    case 'st': ens().start = Date.now(); break;
    case 'fin': if (c) M = { k: 'fin' }; break;
    case 'fy': {
      M = null;
      if (!c) break;
      const ex = doneEx(c), now = Date.now(), st = c.start || now;
      if (ex.length) {
        const bw = S.bodyWeight || 0;
        S.hist.push({ d: st, dur: now - st, t: tons(ex), bw, ex });
        S.hist.sort((a, b) => b.d - a.d);
        if (bw) setW(now, bw);
        selDay = dk(st);
        calM = new Date(st);
      }
      S.cur = null;
      effOpen = '';
      restEnd = 0;
      svRt();
      tab = 2;
      toast(ex.length ? 'Тренировка сохранена' : 'Тренировка сброшена');
      break;
    }
    case 'mc': M = null; break;
    case 'yes': { const f = M.f; M = null; f(); break; }
    case 'svt': if (!c || !c.ex.length) { toast('Сначала добавьте упражнения'); return; } M = { k: 'tpl' }; break;
    case 'tps': {
      const n = ($('#tn').value || '').trim();
      if (!n) { toast('Введите название'); return; }
      S.tpl.push({ n, ex: c.ex.map((x) => x.n) });
      M = null;
      toast('Шаблон сохранён');
      break;
    }
    case 'rx': {
      const del = () => { c.ex.splice(i, 1); if (!c.ex.length && !c.start) S.cur = null; };
      if (c.ex[i].sets.some((s) => s.d)) M = { k: 'ask', t: 'Удалить упражнение?', b: 'Удалить', f: del };
      else del();
      break;
    }
    case 'eu': case 'ed': {
      const k = d.a === 'eu' ? i - 1 : i + 1;
      if (k >= 0 && k < c.ex.length) [c.ex[i], c.ex[k]] = [c.ex[k], c.ex[i]];
      break;
    }
    case 'wu': { const s = c.ex[i].sets[j]; s.wu = s.wu ? 0 : 1; s.pr = 0; if (s.wu) delete s.eff; break; }
    case 'wug': {
      if (c && c.ex[i] && genWarmup(c.ex[i])) toast('Добавлены разминочные подходы');
      else return;
      break;
    }
    case 'prog': {
      const exObj = c && c.ex[i];
      if (!exObj) return;
      const p = progInfo(exObj.n, exObj);
      if (!p) return;
      exObj.sets.forEach((s) => {
        if (!s.wu && !s.d && (+s.w || 0) <= p.maxW) {
          s.w = p.target;
          s.pr = 0;
        }
      });
      toast('Вес повышен до ' + fmtKg(p.target) + ' кг');
      break;
    }
    case 'eff': {
      const s = c && c.ex[i] && c.ex[i].sets[j];
      if (!s) return;
      s.eff = s.eff === d.v ? '' : d.v;
      if (!s.eff) delete s.eff;
      effOpen = '';
      break;
    }
    case 'effo': effOpen = effOpen === d.k ? '' : d.k; break;
    case 'rmc': {
      let w = 60, r = 8, n = '';
      if (!Number.isNaN(i) && c && c.ex[i]) {
        n = c.ex[i].n;
        const ws = c.ex[i].sets.filter((s) => !s.wu && +s.w > 0);
        if (ws.length) {
          const best = ws.reduce((a, b) => (+b.w > +a.w ? b : a));
          w = +best.w || 60;
          r = +best.r || 8;
        }
      }
      M = { k: 'rm', fm: 'epley', w, r, n };
      break;
    }
    case 'rmf': if (M && M.k === 'rm') { M.fm = d.v; $('#md').innerHTML = mdv(); } return;
    case 'rmw': if (M && M.k === 'rm') { M.w = Math.max(0, Math.round(((+M.w || 0) + +d.v) * 10) / 10); $('#rm_w').value = M.w; $('#rm_out').innerHTML = rmOutHtml(); } return;
    case 'rmr': if (M && M.k === 'rm') { M.r = Math.max(1, Math.round((+M.r || 1) + +d.v)); $('#rm_r').value = M.r; $('#rm_out').innerHTML = rmOutHtml(); } return;
    case 'dt': M = { k: 'ask', t: 'Удалить шаблон «' + S.tpl[i].n + '»?', b: 'Удалить', f: () => S.tpl.splice(i, 1) }; break;
    case 'cl': { selDay = d.v; const q = d.v.split('-'); calM = new Date(+q[0], +q[1] - 1, 1); window.scrollTo({ top: 0, behavior: 'smooth' }); break; }
    case 'as': { const x = c.ex[i], l = x.sets[x.sets.length - 1]; x.sets.push({ w: l ? l.w : 0, r: l ? l.r : 10, d: 0 }); break; }
    case 'rm': if (c.ex[i].sets.length > 1) c.ex[i].sets.pop(); break;
    case 'wm': case 'wp': {
      const s = c.ex[i].sets[j];
      s.w = Math.max(0, Math.round(((+s.w || 0) + (d.a === 'wp' ? 2.5 : -2.5)) * 10) / 10);
      s.pr = 0;
      a.parentNode.querySelector('[data-f=w]').value = s.w;
      sv();
      return;
    }
    case 'ck': {
      const s = c.ex[i].sets[j];
      s.d = !s.d;
      if (s.d) {
        if (!c.start) c.start = Date.now();
        rest(S.rest);
        if (!s.wu) {
          effOpen = `${i}:${j}`;
          if (isNewPR(c.ex[i].n, +s.w || 0, +s.r || 0, i, j)) {
            s.pr = 1;
            toast('Новый рекорд (PR): ' + fmtKg(+s.w) + ' кг × ' + (+s.r) + '!');
          } else {
            s.pr = 0;
          }
        }
      } else {
        s.pr = 0;
        if (effOpen === `${i}:${j}`) effOpen = '';
      }
      break;
    }
    case 'rs':
      if (M && M.k === 'set') { S.rest = +d.v; sv(); render(); return; }
      rest(+d.v, 1);
      break;
    case 'r15': if (restEnd > Date.now()) { restEnd += 15000; restTot += 15; rdone = 0; svRt(); } else rest(15); break;
    case 'rk': restEnd = 0; rdone = 0; svRt(); break;
    case 'ad': M = { k: 'pick', q: '', m: '' }; break;
    case 'tp': M = { k: 'tp' }; break;
    case 'tpa': loadTpl(i); M = null; break;
    case 'pm': M.m = d.v; $('#md').innerHTML = mdv(); return;
    case 'pa': ens().ex.push(newEx(d.n)); sv(); $('#v').innerHTML = hdr() + vW(); toast('Добавлено: ' + d.n); return;
    case 'pr': per = +d.v; break;
    case 'cm': calM = new Date(calM.getFullYear(), calM.getMonth() + +d.v, 1); break;
    case 'cd': selDay = d.v; break;
    case 'wl': {
      const v = parseFloat(($('#hw').value || '').replace(',', '.'));
      if (!(v > 0 && v < 500)) { toast('Введите вес'); return; }
      S.bodyWeight = v;
      setW(Date.now(), v);
      toast('Вес записан');
      break;
    }
    case 'dh': M = { k: 'ask', t: 'Удалить тренировку?', b: 'Удалить', f: () => S.hist.splice(i, 1) }; break;
    case 'dx': M = { k: 'ask', t: 'Удалить упражнение?', b: 'Удалить', f: () => { S.ex = S.ex.filter((x) => x.n !== d.n); } }; break;
    case 'ae': {
      const n = ($('#cn').value || '').trim(), p = $('#cp').value;
      if (!n || gx(n)) { toast(n ? 'Такое упражнение уже есть' : 'Введите название'); return; }
      S.ex.push({ n, p, s: [...new Set([$('#c1').value, $('#c2').value].filter((x) => x && x !== p))] });
      toast('Добавлено');
      break;
    }
    case 'xo': M = { k: 'exp' }; break;
    case 'io': M = { k: 'imp' }; break;
    case 'xd': {
      try {
        const u = URL.createObjectURL(new Blob([bk()], { type: 'application/json' })), l = document.createElement('a');
        l.href = u;
        l.download = 'ironlog-' + dk(Date.now()) + '.json';
        document.body.appendChild(l);
        l.click();
        l.remove();
        setTimeout(() => URL.revokeObjectURL(u), 5e3);
        toast('Файл создан');
      } catch (x) {
        toast('Скачивание недоступно — скопируйте текст');
      }
      return;
    }
    case 'xc': {
      const t = $('#et');
      t.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (x) {}
      if (ok) toast('Скопировано');
      else if (navigator.clipboard) navigator.clipboard.writeText(bk()).then(() => toast('Скопировано'), () => toast('Выделите текст и скопируйте вручную'));
      else toast('Выделите текст и скопируйте вручную');
      return;
    }
    case 'im': imp($('#it').value); return;
    case 'cropr':
      if (M && M.k === 'crop') {
        M.rot = (M.rot + (M.flipX !== M.flipY ? 270 : 90)) % 360;
        cropMetrics(M);
        syncCropCanvas();
      }
      return;
    case 'cropfx':
      if (M && M.k === 'crop') { M.flipX = !M.flipX; render(); }
      return;
    case 'cropfy':
      if (M && M.k === 'crop') { M.flipY = !M.flipY; render(); }
      return;
    case 'cropc':
      cropImg = null;
      cropDrag = null;
      M = { k: 'set' };
      setTab = 'bg';
      break;
    case 'cropok':
      if (M && M.k === 'crop' && cropImg) {
        const st = M;
        const img = cropImg;
        exportCroppedBg(st, img, (ok) => {
          cropImg = null;
          cropDrag = null;
          M = { k: 'set' };
          setTab = 'bg';
          if (ok) {
            S.ui = applyUI(S.ui);
            sv();
            render();
            toast('Фон обновлён');
          } else {
            render();
          }
        });
      }
      return;
    default: return;
  }
  sv();
  render();
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.a === 'tpl' && t.value !== '') {
    loadTpl(+t.value);
    sv();
    render();
  }
  if (t.dataset.a === 'pe') { pe = t.value; render(); return; }
  if (t.id === 'fi') {
    const f = t.files[0];
    if (f) { const r = new FileReader(); r.onload = () => { $('#it').value = r.result; }; r.readAsText(f); }
  }
  if (t.id === 'bgf') {
    const f = t.files[0];
    t.value = '';
    if (f) openCropEditor(f);
  }
});

document.addEventListener('pointerdown', (e) => {
  const wrap = e.target.closest && e.target.closest('.crop-wrap');
  if (!wrap || !M || M.k !== 'crop') return;
  cropDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, px: M.px, py: M.py };
  if (wrap.setPointerCapture) { try { wrap.setPointerCapture(e.pointerId); } catch (err) {} }
});
document.addEventListener('pointermove', (e) => {
  if (!cropDrag || !M || M.k !== 'crop') return;
  M.px = cropDrag.px + (e.clientX - cropDrag.x);
  M.py = cropDrag.py + (e.clientY - cropDrag.y);
  cropMetrics(M);
  syncCropCanvas();
});
const endCropDrag = () => { cropDrag = null; };
document.addEventListener('pointerup', endCropDrag);
document.addEventListener('pointercancel', endCropDrag);

document.addEventListener('input', (e) => {
  const t = e.target, f = t.dataset.f;
  if (!f) return;
  if (f === 'q') { M.q = t.value; $('#pl').innerHTML = pl(); return; }
  if (f === 'rmw') { if (M && M.k === 'rm') { M.w = parseFloat((t.value || '').replace(',', '.')) || 0; $('#rm_out').innerHTML = rmOutHtml(); } return; }
  if (f === 'rmr') { if (M && M.k === 'rm') { M.r = parseInt(t.value, 10) || 0; $('#rm_out').innerHTML = rmOutHtml(); } return; }
  if (f === 'uic1' || f === 'uic2') {
    const cols = curColors(S.ui);
    S.ui = applyUI(Object.assign({}, S.ui, { theme: 'custom', c1: f === 'uic1' ? t.value : cols.a1, c2: f === 'uic2' ? t.value : cols.a2 }));
    sv();
    return;
  }
  if (f === 'uibgc') {
    S.ui = applyUI(Object.assign({}, S.ui, { bg: 'custom', bgColor: t.value }));
    sv();
    return;
  }
  if (f === 'bgdim') {
    S.ui = applyUI(Object.assign({}, S.ui, { bgDim: (+t.value || 0) / 100 }));
    const l = $('#lbl_dim'); if (l) l.textContent = Math.round(S.ui.bgDim * 100) + '%';
    sv();
    return;
  }
  if (f === 'bgblur') {
    S.ui = applyUI(Object.assign({}, S.ui, { bgBlur: +t.value || 0 }));
    const l = $('#lbl_blur'); if (l) l.textContent = S.ui.bgBlur + ' px';
    sv();
    return;
  }
  if (f === 'ga') {
    S.ui = applyUI(Object.assign({}, S.ui, { glassAlpha: (+t.value || 56) / 100 }));
    const l = $('#lbl_ga'); if (l) l.textContent = Math.round(S.ui.glassAlpha * 100) + '%';
    sv();
    return;
  }
  if (f === 'cz') {
    if (M && M.k === 'crop') {
      M.zoom = Math.min(3.5, Math.max(1, +t.value || 1));
      const l = $('#lbl_cz'); if (l) l.textContent = M.zoom.toFixed(1) + '×';
      cropMetrics(M);
      syncCropCanvas();
    }
    return;
  }
  if (f === 'note') { const n = t.dataset.n; if (t.value) S.notes[n] = t.value; else delete S.notes[n]; sv(); return; }
  if (f === 'bw') { const v = parseFloat((t.value || '').replace(',', '.')); S.bodyWeight = v > 0 && v < 500 ? v : null; sv(); return; }
  const s = S.cur && S.cur.ex[+t.dataset.i] && S.cur.ex[+t.dataset.i].sets[+t.dataset.j];
  if (s) { s[f] = t.value; s.pr = 0; sv(); }
});

setInterval(() => {
  const c = S.cur, tm = $('#tm'), n = Date.now(), RR = () => { if (tab === 0) $('#rest').innerHTML = vR(); };
  if (tm) tm.textContent = hms(c && c.start ? n - c.start : 0);
  if (restEnd && n >= restEnd) {
    restEnd = 0;
    rdone = n + 4000;
    svRt();
    try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (x) {}
    beep();
    RR();
  } else if (!restEnd && rdone && n > rdone) {
    rdone = 0;
    RR();
  }
  const r = $('#rt'), b = $('#rf');
  if (r && restEnd) {
    r.textContent = mmss(Math.ceil((restEnd - n) / 1000));
    if (b) b.style.width = Math.min(100, (restEnd - n) / (restTot * 10)) + '%';
  }
}, 250);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
render();
