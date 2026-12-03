import { icon } from '../icons.js';

const WEEK_LABELS = ['一', '二', '三', '四', '五', '六', '日'];

const pad2 = (value) => String(value).padStart(2, '0');

export const currentMonth = () => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
};

export const shiftMonth = (month, delta) => {
  const year = month && month.year ? month.year : new Date().getFullYear();
  const index = month && month.month ? month.month : new Date().getMonth() + 1;
  const base = new Date(year, index - 1 + delta, 1);
  return { year: base.getFullYear(), month: base.getMonth() + 1 };
};

const rangeOf = (cache) => {
  if (!cache || !Array.isArray(cache.days) || !cache.days.length) return null;
  const dates = cache.days.map((row) => row.date).filter(Boolean).sort();
  return { first: dates[0], last: dates[dates.length - 1] };
};

export const renderCalendar = ({ cache, selected, month }) => {
  const year = month && month.year ? month.year : new Date().getFullYear();
  const monthIndex = month && month.month ? month.month : new Date().getMonth() + 1;

  const first = new Date(year, monthIndex - 1, 1);
  const startOffset = (first.getDay() + 6) % 7;
  const daysInMonth = new Date(year, monthIndex, 0).getDate();
  const dataDates = new Set(
    (cache && Array.isArray(cache.days) ? cache.days : []).map((row) => row.date)
  );

  const cells = [];

  for (let index = 0; index < startOffset; index += 1) {
    cells.push('<span class="rh-cal-cell is-empty"></span>');
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const key = `${year}-${pad2(monthIndex)}-${pad2(day)}`;
    const isSelected = key === selected;
    const hasData = dataDates.has(key);

    cells.push(
      `<button class="rh-cal-cell${isSelected ? ' is-selected' : ''}" data-act="pick-date" data-value="${key}">` +
        `<span>${day}</span>` +
        (hasData ? '<i class="rh-cal-dot"></i>' : '') +
        '</button>'
    );
  }

  while (cells.length % 7 !== 0 || cells.length < 35) {
    cells.push('<span class="rh-cal-cell is-empty"></span>');
  }

  const range = rangeOf(cache);
  const monthStart = `${year}-${pad2(monthIndex)}-01`;
  const monthEnd = `${year}-${pad2(monthIndex)}-${pad2(daysInMonth)}`;
  const outOfRange = range ? monthEnd < range.first || monthStart > range.last : true;

  return `
    <div class="rh-calendar">
      <div class="rh-cal-head">
        <button class="rh-cal-nav" data-act="cal-prev" aria-label="上个月">${icon('chevronLeft', { size: 18 })}</button>
        <span class="rh-cal-title">${year} 年 ${monthIndex} 月</span>
        <button class="rh-cal-nav" data-act="cal-next" aria-label="下个月">${icon('chevronRight', { size: 18 })}</button>
      </div>
      <div class="rh-cal-week">${WEEK_LABELS.map((label) => `<span>${label}</span>`).join('')}</div>
      <div class="rh-cal-grid">${cells.join('')}</div>
      ${outOfRange ? '<div class="rh-cal-hint">该月不在本地缓存范围内（只保留最近 30 天）</div>' : ''}
    </div>
  `;
};
