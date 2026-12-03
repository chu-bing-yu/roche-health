import { line, compareBars } from '../charts.js';
import { METRICS, series, stats, goalDays, weekCompare } from '../derive.js';

const METRIC_ORDER = ['steps', 'sleep', 'heart', 'spo2', 'weight'];

const formatValue = (metric, value) => {
  if (typeof value !== 'number') return '—';

  if (metric === 'steps') return Math.round(value).toLocaleString('zh-CN');
  if (metric === 'sleep') return value.toFixed(1);
  if (metric === 'weight') return value.toFixed(1);
  if (metric === 'spo2') return value.toFixed(1).replace(/\.0$/, '');
  return String(Math.round(value));
};

export const renderTrends = ({ cache, view }) => {
  const metric = METRICS[view.metric] ? view.metric : 'steps';
  const range = view.range === 30 ? 30 : 7;
  const config = METRICS[metric];

  const points = series(cache, metric, range);
  const summary = stats(points);
  const reached = goalDays(points, metric);
  const week = weekCompare(cache, metric);

  const chips = METRIC_ORDER.map((key) => {
    const item = METRICS[key];
    return `<button class="rh-pill${key === metric ? ' is-active' : ''}" data-act="metric" data-value="${key}">${item.label}</button>`;
  }).join('');

  const statCells = [
    { label: '平均', value: formatValue(metric, summary.avg) },
    { label: '最高', value: formatValue(metric, summary.max) },
    { label: '最低', value: formatValue(metric, summary.min) },
    { label: config.goal ? '达标天数' : '记录天数', value: config.goal ? String(reached) : String(summary.count) }
  ]
    .map(
      (cell) =>
        `<div class="rh-stat"><div class="rh-stat-value">${cell.value}</div><div class="rh-stat-label">${cell.label}</div></div>`
    )
    .join('');

  return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">趋势</div>
          <div class="rh-date">最近 ${range} 天 · ${config.label}</div>
        </div>
      </div>

      <div class="rh-chips">${chips}</div>

      <div class="rh-card">
        <div class="rh-segment" style="margin-bottom:14px">
          <button data-act="range" data-value="7" class="${range === 7 ? 'is-active' : ''}">7 天</button>
          <button data-act="range" data-value="30" class="${range === 30 ? 'is-active' : ''}">30 天</button>
        </div>
        ${line({
          points,
          unit: config.unit === 'bpm' || config.unit === '%' ? '' : config.unit,
          higherBetter: config.higherBetter
        })}
      </div>

      <div class="rh-card">
        <div class="rh-stats">${statCells}</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">本周与上周</div>
        ${compareBars({
          current: week ? week.current : null,
          previous: week ? week.previous : null,
          unit: config.unit === '小时' ? ' h' : '',
          formatter: (value) => formatValue(metric, value)
        })}
        <div class="rh-note">${
          week && week.delta !== null
            ? `较上周${week.delta >= 0 ? '上升' : '下降'} ${Math.abs(week.delta).toFixed(1)}%`
            : '两周数据不足，暂时无法对比'
        }</div>
      </div>
    </div>
  `;
};
