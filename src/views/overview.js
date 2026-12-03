import { ring, bar } from '../charts.js';
import { icon } from '../icons.js';
import {
  fmtSteps,
  fmtSleep,
  fmtBpm,
  fmtSpo2,
  fmtWeight,
  compare,
  monthDay,
  weekday,
  greeting,
  fmtTime,
  fmtDistance,
  fmtCalories,
  fmtClock,
  fmtClockRange,
  fmtDurationShort,
  fmtSleepCompact
} from '../format.js';
import { todayRow, previousRow, progress, healthSummary, sleepSnapshot, heartZone } from '../derive.js';

const trendHtml = (current, previous, unit) => {
  const result = compare(current, previous, unit);
  if (!result.text) return '<span class="rh-trend flat">—</span>';
  return `<span class="rh-trend ${result.dir}">${result.text}</span>`;
};

export const renderOverview = ({ cache, status, ble, busy }) => {
  const today = todayRow(cache);
  const previous = previousRow(cache);
  const sleep = sleepSnapshot(cache);
  const resting = cache && typeof cache.restingHeartRate === 'number' ? cache.restingHeartRate : null;

  const live = !!ble && ble.connected === true && typeof ble.bpm === 'number' && ble.bpm > 0;
  const heartValue = live ? ble.bpm : today && typeof today.heartAvg === 'number' ? today.heartAvg : resting;
  const steps = today ? today.steps : null;
  const sleepNight = sleep.night;
  const sleepMinutes = sleepNight ? sleepNight.minutes : null;
  const napMinutes = (sleep.naps || []).reduce((sum, nap) => sum + (nap.minutes || 0), 0);
  const spo2 = today ? today.spo2 : null;
  const weight = today ? today.weightKg : null;

  const stepsGoal = 8000;
  const sleepGoal = 480;

  const pill = status && status.available
    ? `<button class="rh-chip is-on" data-act="go-settings"><i></i>Health Connect</button>`
    : `<button class="rh-chip is-off" data-act="go-settings"><i></i>未连接</button>`;

  const updated = cache && cache.fetchedAt ? fmtTime(cache.fetchedAt) : '尚未读取';

  const stepsExtra = [
    fmtDistance(today && today.distanceMeters),
    fmtCalories(today && today.calories)
  ]
    .filter(Boolean)
    .join(' · ');

  const nightLine = (() => {
    if (!sleepNight) return '';
    const parts = [];
    const range = fmtClockRange(sleepNight.start, sleepNight.end);
    if (range) parts.push(`夜睡 ${range}`);
    const deep = fmtDurationShort(sleepNight.deep);
    if (deep) parts.push(`深睡 ${deep}`);
    if (sleepNight.awakeCount > 0) parts.push(`清醒 ${sleepNight.awakeCount} 次`);
    return parts.join(' · ');
  })();

  const napLine = (() => {
    if (!sleep.naps || !sleep.naps.length) return '';
    if (sleep.naps.length === 1) {
      const nap = sleep.naps[0];
      const range = fmtClockRange(nap.start, nap.end);
      return `午睡 ${range ? `${range} ` : ''}${fmtDurationShort(nap.minutes)}`;
    }
    return `午睡 ${sleep.naps.length} 段 ${fmtDurationShort(napMinutes)}`;
  })();

  return `
    <div class="rh-view rh-overview">
      <div class="rh-top">
        <button class="rh-greet" data-act="close-app" aria-label="退出健康 App">
          <span class="rh-hello">${greeting()}</span>
          <span class="rh-date">${monthDay(todayKeySafe(cache))} ${weekday(todayKeySafe(cache))}</span>
        </button>
        <div class="rh-top-actions">
          <button class="rh-chip rh-refresh" data-act="refresh" aria-label="同步健康数据">
            ${icon('refresh', { size: 13 })}<i>${busy ? '同步中' : '刷新'}</i>
          </button>
          ${pill}
        </div>
      </div>

      <button class="rh-card rh-hero rh-hero-btn${live ? ' is-live' : ''}" data-act="open-live">
        <div class="rh-hero-info">
          <div class="rh-hero-label">${live ? '实时心率' : '今日心率'}</div>
          <div class="rh-hero-main">${fmtBpm(heartValue)}<small>bpm</small></div>
          <div class="rh-hero-sub">${
            live
              ? `<b>${ble.deviceName || '手环'}</b> · ${heartZone(ble.bpm)}`
              : `静息 <b>${fmtBpm(resting)}</b> bpm · 昨夜睡眠 <b>${fmtSleep(sleepMinutes)}</b>`
          }</div>
          <div class="rh-hero-foot">${
            live
              ? `实时更新 ${fmtTime(ble.lastTs)} ${icon('chevronRight', { size: 14 })}`
              : `实时心率 <span>连接手环</span> ${icon('chevronRight', { size: 14 })}`
          }</div>
        </div>
        ${ring({
          value: heartValue,
          min: 45,
          max: 150,
          size: 132,
          stroke: 10,
          caption: live ? heartZone(ble.bpm) : '今日均值',
          unit: 'bpm',
          tone: 'heart'
        })}
      </button>

      <div class="rh-grid">
        <div class="rh-metric" data-act="detail" data-value="steps">
          <div class="rh-metric-top">
            <span class="rh-metric-label">步数</span>
            <span class="rh-metric-ico">${icon('steps', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSteps(steps)}<span>步</span></div>
          ${stepsExtra ? `<div class="rh-metric-extra">${stepsExtra}</div>` : ''}
          <div class="rh-metric-foot">${trendHtml(steps, previous && previous.steps, '')}<span>较昨日</span></div>
          ${bar(progress(steps, stepsGoal))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="sleep">
          <div class="rh-metric-top">
            <span class="rh-metric-label">昨夜睡眠</span>
            <span class="rh-metric-ico">${icon('sleep', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSleepCompact(sleepMinutes)}</div>
          ${nightLine ? `<div class="rh-metric-sub">${nightLine}</div>` : ''}
          ${napLine ? `<div class="rh-metric-extra">${napLine}</div>` : ''}
          <div class="rh-metric-foot">${trendHtml(sleepMinutes, previous && previous.sleepMinutes, '分')}<span>较前夜</span></div>
          ${bar(progress(sleepMinutes, sleepGoal))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="spo2">
          <div class="rh-metric-top">
            <span class="rh-metric-label">血氧</span>
            <span class="rh-metric-ico">${icon('spo2', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSpo2(spo2)}<span>%</span></div>
          <div class="rh-metric-foot">${trendHtml(spo2, previous && previous.spo2, '%')}<span>较昨日</span></div>
          ${bar(progress(typeof spo2 === 'number' ? spo2 - 90 : null, 10))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="weight">
          <div class="rh-metric-top">
            <span class="rh-metric-label">体重</span>
            <span class="rh-metric-ico">${icon('weight', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtWeight(weight)}<span>kg</span></div>
          <div class="rh-metric-foot">${trendHtml(weight, previous && previous.weightKg, 'kg')}<span>较昨日</span></div>
          ${bar(0)}
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">今日目标</div>
        <div class="rh-goal">
          <span class="rh-goal-name">步数</span>
          ${bar(progress(steps, stepsGoal))}
          <span class="rh-goal-value">${steps === null || steps === undefined ? '—' : `${Math.round((steps / stepsGoal) * 100)}%`}</span>
        </div>
        <div class="rh-goal">
          <span class="rh-goal-name">睡眠</span>
          ${bar(progress(sleepMinutes, sleepGoal))}
          <span class="rh-goal-value">${sleepMinutes === null || sleepMinutes === undefined ? '—' : `${Math.round((sleepMinutes / sleepGoal) * 100)}%`}</span>
        </div>
        <div class="rh-goal">
          <span class="rh-goal-name">静息心率</span>
          ${bar(typeof resting === 'number' && resting > 0 ? Math.max(0, Math.min(1, (75 - resting) / 25)) : 0)}
          <span class="rh-goal-value">${fmtBpm(resting)}</span>
        </div>
        <div class="rh-summary">${healthSummary(today, resting)}</div>
        <button class="rh-updated" data-act="refresh">
          ${icon('clock', { size: 12 })}<span>上次更新 ${updated}${busy ? ' · 同步中' : ''}</span>
        </button>
      </div>
    </div>
  `;
};

/** 收到实时心率时只更新概览卡的数字，避免整页重渲染 */
export const applyOverviewBpm = (root, ble) => {
  if (!root || !ble || !ble.connected || !(ble.bpm > 0)) return;

  const valueEl = root.querySelector('.rh-hero-main');
  if (valueEl) valueEl.innerHTML = `${ble.bpm}<small>bpm</small>`;

  const labelEl = root.querySelector('.rh-hero-label');
  if (labelEl) labelEl.textContent = '实时心率';

  const subEl = root.querySelector('.rh-hero-sub');
  if (subEl) subEl.innerHTML = `<b>${ble.deviceName || '手环'}</b> · ${heartZone(ble.bpm)}`;

  const footEl = root.querySelector('.rh-hero-foot');
  if (footEl) footEl.textContent = `实时更新 ${fmtTime(ble.lastTs)}`;

  const ringValue = root.querySelector('.rh-ring-value');
  if (ringValue) ringValue.innerHTML = `${ble.bpm}<span>bpm</span>`;

  const caption = root.querySelector('.rh-ring-caption');
  if (caption) caption.textContent = heartZone(ble.bpm);

  const arc = root.querySelector('.rh-ring-arc');
  if (arc) {
    const size = 132;
    const stroke = 10;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const ratio = Math.max(0.02, Math.min(1, (ble.bpm - 45) / (150 - 45)));
    arc.setAttribute(
      'stroke-dasharray',
      `${(circumference * ratio).toFixed(2)} ${(circumference - circumference * ratio).toFixed(2)}`
    );
  }
};

const todayKeySafe = (cache) => {
  if (cache && Array.isArray(cache.days) && cache.days.length) {
    return cache.days[cache.days.length - 1].date;
  }
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
