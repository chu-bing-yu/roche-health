let uid = 0;
const nextId = (prefix) => `${prefix}-${(uid += 1)}`;

const num = (value) => (typeof value === 'number' && Number.isFinite(value) ? value : null);

/** 环形进度。value/goal 决定填充比例，min/max 把数值映射到视觉范围 */
export const ring = ({
  value,
  min = 40,
  max = 160,
  size = 168,
  stroke = 12,
  caption = '',
  unit = '',
  tone = 'heart'
}) => {
  const safeValue = num(value);
  const ratio = safeValue === null ? 0 : Math.max(0.02, Math.min(1, (safeValue - min) / (max - min)));
  const gradientId = nextId('rh-ring');
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = circumference * ratio;

  return `
    <div class="rh-ring" style="--rh-ring-size:${size}px">
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--rh-tone-${tone}-a)" />
            <stop offset="100%" stop-color="var(--rh-tone-${tone}-b)" />
          </linearGradient>
        </defs>
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none"
          stroke="var(--rh-track)" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none"
          stroke="url(#${gradientId})" stroke-width="${stroke}" stroke-linecap="round"
          stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
          transform="rotate(-90 ${size / 2} ${size / 2})" class="rh-ring-arc" />
      </svg>
      <div class="rh-ring-center">
        <div class="rh-ring-value">${safeValue === null ? '—' : Math.round(safeValue)}<span>${unit}</span></div>
        <div class="rh-ring-caption">${caption}</div>
      </div>
    </div>
  `;
};

/** 折线 + 面积 + 均值虚线 + 极值点；点不足 2 个时渲染空状态 */
export const line = ({ points, width = 320, height = 150, unit = '', higherBetter = true }) => {
  const values = points.map((point) => num(point.value));
  const real = values.filter((value) => value !== null);

  if (real.length < 2) {
    return `<div class="rh-chart-empty">数据还不够，继续戴着手环记录两天</div>`;
  }

  const gradientId = nextId('rh-area');
  const padX = 8;
  const padTop = 18;
  const padBottom = 16;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const max = Math.max(...real);
  const min = Math.min(...real);
  const span = max - min || Math.max(1, Math.abs(max) * 0.1);
  const top = max + span * 0.18;
  const bottom = Math.max(0, min - span * 0.18);
  const range = top - bottom || 1;

  const xOf = (index) => padX + (points.length === 1 ? innerW / 2 : (index / (points.length - 1)) * innerW);
  const yOf = (value) => padTop + innerH - ((value - bottom) / range) * innerH;

  const coords = values.map((value, index) => (value === null ? null : { x: xOf(index), y: yOf(value), value }));

  const segments = [];
  let current = [];

  coords.forEach((point) => {
    if (point) {
      current.push(point);
    } else if (current.length) {
      segments.push(current);
      current = [];
    }
  });
  if (current.length) segments.push(current);

  const pathOf = (segment) =>
    segment
      .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
      .join(' ');

  const strokePaths = segments
    .filter((segment) => segment.length > 1)
    .map((segment) => `<path d="${pathOf(segment)}" fill="none" stroke="var(--rh-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />`)
    .join('');

  const dots = segments
    .filter((segment) => segment.length === 1)
    .map((segment) => `<circle cx="${segment[0].x.toFixed(1)}" cy="${segment[0].y.toFixed(1)}" r="3" fill="var(--rh-accent)" />`)
    .join('');

  const mainSegment = segments.slice().sort((a, b) => b.length - a.length)[0] || [];
  const areaPath = mainSegment.length > 1
    ? `${pathOf(mainSegment)} L${mainSegment[mainSegment.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L${mainSegment[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
    : '';

  const average = real.reduce((acc, value) => acc + value, 0) / real.length;
  const averageY = yOf(average);

  const maxPoint = coords.filter(Boolean).reduce((acc, point) => (!acc || point.value > acc.value ? point : acc), null);
  const minPoint = coords.filter(Boolean).reduce((acc, point) => (!acc || point.value < acc.value ? point : acc), null);

  const extremeDots = [maxPoint, minPoint]
    .filter(Boolean)
    .map(
      (point) =>
        `<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="3.4" fill="var(--rh-accent-soft)" stroke="var(--rh-accent)" stroke-width="1.6" />`
    )
    .join('');

  const formatValue = (value) => {
    if (value === null) return '—';
    if (Math.abs(value) >= 100) return Math.round(value).toLocaleString('zh-CN');
    return value.toFixed(1).replace(/\.0$/, '');
  };

  const labels = points
    .map((point, index) => ({ index, date: point.date }))
    .filter((item) => item.index === 0 || item.index === points.length - 1 || item.index === Math.floor(points.length / 2))
    .map(
      (item) =>
        `<span style="left:${(xOf(item.index) / width) * 100}%">${String(item.date || '').slice(5)}</span>`
    )
    .join('');

  return `
    <div class="rh-chart">
      <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" class="rh-chart-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--rh-accent)" stop-opacity="0.26" />
            <stop offset="100%" stop-color="var(--rh-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        ${areaPath ? `<path d="${areaPath}" fill="url(#${gradientId})" />` : ''}
        <line x1="${padX}" y1="${averageY.toFixed(1)}" x2="${width - padX}" y2="${averageY.toFixed(1)}"
          stroke="var(--rh-sub)" stroke-width="1" stroke-dasharray="4 5" opacity="0.55" />
        ${strokePaths}
        ${dots}
        ${extremeDots}
      </svg>
      <div class="rh-chart-labels">${labels}</div>
      <div class="rh-chart-foot">
        <span>均值 ${formatValue(average)}${unit}</span>
        <span>最高 ${formatValue(maxPoint ? maxPoint.value : null)}${unit}</span>
        <span>最低 ${formatValue(minPoint ? minPoint.value : null)}${unit}</span>
      </div>
    </div>
  `;
};

/** 本周 vs 上周的横向对比条 */
export const compareBars = ({ current, previous, unit = '', formatter = (v) => String(v) }) => {
  if (current === null && previous === null) {
    return `<div class="rh-chart-empty">最近两周数据不足</div>`;
  }

  const max = Math.max(current || 0, previous || 0, 1);
  const widthOf = (value) => `${Math.max(2, ((value || 0) / max) * 100)}%`;

  return `
    <div class="rh-compare">
      <div class="rh-compare-row">
        <span class="rh-compare-label">本周</span>
        <div class="rh-compare-track"><i style="width:${widthOf(current)}"></i></div>
        <span class="rh-compare-value">${current === null ? '—' : formatter(current)}${unit}</span>
      </div>
      <div class="rh-compare-row">
        <span class="rh-compare-label">上周</span>
        <div class="rh-compare-track rh-compare-track-muted"><i style="width:${widthOf(previous)}"></i></div>
        <span class="rh-compare-value">${previous === null ? '—' : formatter(previous)}${unit}</span>
      </div>
    </div>
  `;
};

/** 细进度条 */
export const bar = (ratio) => {
  const percent = Math.max(0, Math.min(1, ratio || 0)) * 100;
  return `<div class="rh-bar"><i style="width:${percent.toFixed(1)}%"></i></div>`;
};
