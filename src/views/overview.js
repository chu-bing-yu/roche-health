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
  fmtTime
} from '../format.js';
import { todayRow, previousRow, progress, healthSummary, sleepSnapshot } from '../derive.js';

const trendHtml = (current, previous, unit) => {
  const result = compare(current, previous, unit);
  if (!result.text) return '<span class="rh-trend flat">—</span>';
  return `<span class="rh-trend ${result.dir}">${result.text}</span>`;
};

export const renderOverview = ({ cache, status }) => {
  const today = todayRow(cache);
  const previous = previousRow(cache);
  const sleep = sleepSnapshot(cache);
  const resting = cache && typeof cache.restingHeartRate === 'number' ? cache.restingHeartRate : null;

  const heartValue = today && typeof today.heartAvg === 'number' ? today.heartAvg : resting;
  const steps = today ? today.steps : null;
  const sleepMinutes = sleep.minutes;
  const spo2 = today ? today.spo2 : null;
  const weight = today ? today.weightKg : null;

  const stepsGoal = 8000;
  const sleepGoal = 480;

  const pill = status && status.available
    ? `<button class="rh-chip is-on" data-act="go-settings"><i></i>Health Connect</button>`
    : `<button class="rh-chip is-off" data-act="go-settings"><i></i>未连接</button>`;

  const updated = cache && cache.fetchedAt ? fmtTime(cache.fetchedAt) : '尚未读取';

  return `
    <div class="rh-view rh-overview">
      <div class="rh-top">
        <button class="rh-greet" data-act="close-app" aria-label="退出健康 App">
          <span class="rh-hello">${greeting()}</span>
          <span class="rh-date">${monthDay(todayKeySafe(cache))} ${weekday(todayKeySafe(cache))}</span>
        </button>
        ${pill}
      </div>

      <button class="rh-card rh-hero rh-hero-btn" data-act="open-live">
        <div class="rh-hero-info">
          <div class="rh-hero-label">今日心率</div>
          <div class="rh-hero-main">${fmtBpm(heartValue)}<small>bpm</small></div>
          <div class="rh-hero-sub">静息 <b>${fmtBpm(resting)}</b> bpm · 昨夜睡眠 <b>${fmtSleep(sleepMinutes)}</b></div>
          <div class="rh-hero-foot">实时心率 <span>连接手环</span> ${icon('chevronRight', { size: 14 })}</div>
        </div>
        ${ring({
          value: heartValue,
          min: 45,
          max: 150,
          size: 132,
          stroke: 10,
          caption: sleep.minutes === null ? '等待数据' : '昨夜睡眠',
          unit: 'bpm',
          tone: 'heart'
        })}
      </button>

      <div class="rh-grid">
        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">步数</span>
            <span class="rh-metric-ico">${icon('steps', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSteps(steps)}<span>步</span></div>
          <div class="rh-metric-foot">${trendHtml(steps, previous && previous.steps, '')}<span>较昨日</span></div>
          ${bar(progress(steps, stepsGoal))}
        </div>

        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">昨夜睡眠</span>
            <span class="rh-metric-ico">${icon('sleep', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSleep(sleepMinutes)}</div>
          <div class="rh-metric-foot">${trendHtml(sleepMinutes, previous && previous.sleepMinutes, '分')}<span>较前夜</span></div>
          ${bar(progress(sleepMinutes, sleepGoal))}
        </div>

        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">血氧</span>
            <span class="rh-metric-ico">${icon('spo2', { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSpo2(spo2)}<span>%</span></div>
          <div class="rh-metric-foot">${trendHtml(spo2, previous && previous.spo2, '%')}<span>较昨日</span></div>
          ${bar(progress(typeof spo2 === 'number' ? spo2 - 90 : null, 10))}
        </div>

        <div class="rh-metric">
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
        <div class="rh-updated">${icon('clock', { size: 12 })}<span>上次更新 ${updated}</span></div>
      </div>
    </div>
  `;
};

const todayKeySafe = (cache) => {
  if (cache && Array.isArray(cache.days) && cache.days.length) {
    return cache.days[cache.days.length - 1].date;
  }
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};
