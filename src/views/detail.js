import { icon } from '../icons.js';
import {
  fmtSteps,
  fmtSleep,
  fmtBpm,
  fmtSpo2,
  fmtWeight,
  fmtDistance,
  fmtCalories,
  fmtClockRange,
  fmtDurationShort,
  monthDay
} from '../format.js';
import { todayRow, sleepSnapshot, heartZone } from '../derive.js';

const recent = (cache, days = 7) =>
  cache && Array.isArray(cache.days) ? cache.days.slice(-days) : [];

const kv = (label, value, hint) => `
  <div class="rh-kv">
    <span class="rh-kv-label">${label}${hint ? `<i>${hint}</i>` : ''}</span>
    <span class="rh-kv-value">${value || '—'}</span>
  </div>
`;

const trendList = (rows, picker, formatter) => {
  if (!rows.length) return '<div class="rh-empty">还没有足够的数据</div>';

  return rows
    .slice()
    .reverse()
    .map((row) => {
      const value = picker(row);
      return `
        <div class="rh-kv">
          <span class="rh-kv-label">${monthDay(row.date)}</span>
          <span class="rh-kv-value">${value === null || value === undefined ? '—' : formatter(value)}</span>
        </div>`;
    })
    .join('');
};

const buildBody = (type, cache, ble) => {
  const rows = recent(cache, 7);
  const row = todayRow(cache) || {};
  const sleep = sleepSnapshot(cache);

  if (type === 'steps') {
    return `
      ${kv('今日步数', row.steps === undefined ? '' : `${fmtSteps(row.steps)} 步`)}
      ${kv('距离', fmtDistance(row.distanceMeters))}
      ${kv('总消耗', fmtCalories(row.calories))}
      ${kv('活动消耗', row.activeCalories ? `${Math.round(row.activeCalories)} kcal` : '')}
      ${kv('爬楼层数', row.floors ? `${Math.round(row.floors)} 层` : '')}
      ${kv('运动时长', row.exerciseMinutes ? `${Math.round(row.exerciseMinutes)} 分钟` : '')}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.steps, (value) => `${fmtSteps(value)} 步`)}
    `;
  }

  if (type === 'sleep') {
    const night = sleep.night;
    const naps = sleep.naps || [];

    return `
      ${kv('夜睡时长', night ? fmtSleep(night.minutes) : '')}
      ${kv('入睡 - 起床', night ? fmtClockRange(night.start, night.end) : '')}
      ${kv('深睡', night && night.deep ? fmtDurationShort(night.deep) : '')}
      ${kv('夜间清醒', night && night.awakeCount ? `${night.awakeCount} 次` : '')}
      ${kv('睡眠段数', night && night.segments > 1 ? `${night.segments} 段` : '1 段')}
      ${
        naps.length
          ? `<div class="rh-sheet-sep">午睡</div>${naps
              .map((nap) =>
                kv(
                  fmtClockRange(nap.start, nap.end) || '午睡',
                  fmtDurationShort(nap.minutes)
                )
              )
              .join('')}`
          : ''
      }
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.sleepMinutes, (value) => fmtSleep(value))}
    `;
  }

  if (type === 'heart') {
    const live = ble && ble.connected && ble.bpm > 0;
    const value = live ? ble.bpm : row.heartAvg;

    return `
      ${kv(live ? '实时心率' : '今日均值', value ? `${fmtBpm(value)} bpm` : '')}
      ${kv('区间', live ? heartZone(ble.bpm) : row.heartMin && row.heartMax ? `${fmtBpm(row.heartMin)} - ${fmtBpm(row.heartMax)} bpm` : '')}
      ${kv('静息心率', cache && cache.restingHeartRate > 0 ? `${fmtBpm(cache.restingHeartRate)} bpm` : '')}
      ${kv('HRV', row.hrvMs ? `${Math.round(row.hrvMs)} ms` : '')}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.heartAvg, (item) => `${fmtBpm(item)} bpm`)}
    `;
  }

  if (type === 'spo2') {
    return `
      ${kv('今日平均', row.spo2 ? `${fmtSpo2(row.spo2)}%` : '')}
      ${kv('呼吸频率', row.respiratoryRate ? `${row.respiratoryRate} 次/分` : '')}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.spo2, (item) => `${fmtSpo2(item)}%`)}
    `;
  }

  if (type === 'weight') {
    return `
      ${kv('今日体重', row.weightKg ? `${fmtWeight(row.weightKg)} kg` : '')}
      ${kv('体脂率', row.bodyFatPct ? `${row.bodyFatPct}%` : '')}
      ${kv('瘦体重', row.leanMassKg ? `${row.leanMassKg} kg` : '')}
      ${kv('基础代谢', row.bmrKcal ? `${Math.round(row.bmrKcal)} kcal` : '')}
      ${kv('身高', cache && cache.heightCm ? `${cache.heightCm} cm` : '')}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.weightKg, (item) => `${fmtWeight(item)} kg`)}
    `;
  }

  return '<div class="rh-empty">暂无详情</div>';
};

const TITLES = {
  steps: '步数与活动',
  sleep: '睡眠',
  heart: '心率',
  spo2: '血氧',
  weight: '身体成分'
};

export const renderDetail = ({ type, cache, ble }) => {
  if (!type || !TITLES[type]) return '';

  return `
    <div class="rh-sheet-mask" data-act="close-detail"></div>
    <section class="rh-sheet" role="dialog">
      <div class="rh-sheet-head">
        <span>${TITLES[type]}</span>
        <button class="rh-sheet-close" data-act="close-detail" aria-label="关闭">${icon('close', { size: 18 })}</button>
      </div>
      <div class="rh-sheet-body">${buildBody(type, cache, ble)}</div>
    </section>
  `;
};
