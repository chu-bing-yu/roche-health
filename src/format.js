const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

export const pad2 = (value) => String(value).padStart(2, '0');

export const todayKey = (date = new Date()) =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

export const parseDateKey = (key) => {
  const [y, m, d] = String(key || '').split('-').map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
};

export const monthDay = (key) => {
  const date = parseDateKey(key);
  if (!date) return '—';
  return `${date.getMonth() + 1}月${date.getDate()}日`;
};

export const weekday = (key) => {
  const date = parseDateKey(key);
  return date ? WEEKDAYS[date.getDay()] : '';
};

export const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 6) return '夜深了';
  if (hour < 11) return '早上好';
  if (hour < 14) return '中午好';
  if (hour < 18) return '下午好';
  return '晚上好';
};

const isNum = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;

export const fmtSteps = (value) => (isNum(value) ? Math.round(value).toLocaleString('zh-CN') : '—');

export const fmtSleep = (minutes) => {
  if (!isNum(minutes)) return '—';
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  if (h <= 0) return `${m} 分`;
  return `${h} 小时${m > 0 ? ` ${m} 分` : ''}`;
};

export const fmtSleepShort = (minutes) => {
  if (!isNum(minutes)) return '—';
  return `${(minutes / 60).toFixed(1)}`;
};

export const fmtBpm = (value) => (isNum(value) && value > 0 ? String(Math.round(value)) : '—');

export const fmtSpo2 = (value) => (isNum(value) && value > 0 ? value.toFixed(1).replace(/\.0$/, '') : '—');

export const fmtWeight = (value) => (isNum(value) && value > 0 ? value.toFixed(1).replace(/\.0$/, '') : '—');

export const fmtPercent = (value) => `${Math.max(0, Math.min(100, Math.round(value)))}%`;

/** 与上一天对比，返回 { text, dir }，dir ∈ up|down|flat|none */
export const compare = (current, previous, unit = '') => {
  if (!isNum(current) || !isNum(previous) || previous === 0) {
    return { text: '', dir: 'none' };
  }

  const diff = current - previous;
  const ratio = Math.abs(diff / previous);

  if (ratio < 0.01) return { text: '持平', dir: 'flat' };

  const arrow = diff > 0 ? '↑' : '↓';
  const readable = Math.abs(diff) >= 100 ? Math.round(Math.abs(diff)).toLocaleString('zh-CN') : Math.abs(diff).toFixed(1).replace(/\.0$/, '');
  return { text: `${arrow}${readable}${unit}`, dir: diff > 0 ? 'up' : 'down' };
};

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const fmtDistance = (meters) => {
  if (!isNum(meters) || meters <= 0) return '';
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)} km`;
  return `${Math.round(meters)} m`;
};

export const fmtCalories = (kcal) => {
  if (!isNum(kcal) || kcal <= 0) return '';
  return `${Math.round(kcal)} kcal`;
};

export const fmtClock = (iso) => {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
};

/** 概览卡用的紧凑写法：9h33m / 45m / — */
export const fmtSleepCompact = (minutes) => {
  if (!isNum(minutes) || minutes <= 0) return '—';
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours <= 0) return `${rest}m`;
  return rest > 0 ? `${hours}h${rest}m` : `${hours}h`;
};

export const fmtClockRange = (startIso, endIso) => {
  const start = fmtClock(startIso);
  const end = fmtClock(endIso);
  if (!start || !end) return '';
  return `${start}–${end}`;
};

export const fmtDurationShort = (minutes) => {
  if (!isNum(minutes) || minutes <= 0) return '';
  const total = Math.round(minutes);
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (hours <= 0) return `${rest}m`;
  return rest > 0 ? `${hours}h${rest}m` : `${hours}h`;
};

export const fmtTime = (timestamp) => {
  if (!timestamp) return '尚未读取';
  const date = new Date(timestamp);
  return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
};
