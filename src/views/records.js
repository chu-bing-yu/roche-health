import { icon } from '../icons.js';
import {
  fmtSteps,
  fmtSleep,
  fmtBpm,
  fmtSpo2,
  fmtWeight,
  monthDay,
  weekday,
  fmtClockRange,
  fmtDurationShort
} from '../format.js';
import { findRow } from '../derive.js';
import { renderCalendar } from './calendar.js';
import { periodStats, todayKeyOf } from '../period.js';

const row = ({ ico, title, desc, value, unit, muted }) => `
  <div class="rh-row${muted ? ' rh-row-muted' : ''}">
    <div class="rh-row-left">
      <span class="rh-row-ico">${icon(ico, { size: 16 })}</span>
      <div>
        <div class="rh-row-title">${title}</div>
        <div class="rh-row-desc">${desc}</div>
      </div>
    </div>
    <div class="rh-row-value">${value}${unit ? `<span>${unit}</span>` : ''}</div>
  </div>
`;

const periodCard = (period, view) => {
  const stats = periodStats(period && period.records ? period.records : []);
  const formOpen = !!view.periodForm;
  const draft = view.periodDraft || { date: todayKeyOf(), days: 5 };

  const summary = stats.hasData
    ? `
      <div class="rh-row">
        <div class="rh-row-left">
          <div>
            <div class="rh-row-title">最近一次</div>
            <div class="rh-row-desc">${monthDay(stats.lastStart)} 开始 · 持续 ${stats.lastDays} 天</div>
          </div>
        </div>
        <div class="rh-row-value">
          ${
            stats.daysUntil === null
              ? '—'
              : stats.daysUntil >= 0
                ? `${stats.daysUntil}<span>天后</span>`
                : `推迟<span>${Math.abs(stats.daysUntil)} 天</span>`
          }
        </div>
      </div>
      <div class="rh-note">平均周期 ${stats.avgCycle} 天 · 下次预测 ${monthDay(stats.nextStart)}</div>
    `
    : '<div class="rh-empty">还没有记录。经期数据不上传，只能手动记。</div>';

  const form = formOpen
    ? `
      <div class="rh-period-form">
        <label class="rh-field">
          <span>开始日期</span>
          <input type="date" data-act="period-date" value="${draft.date || todayKeyOf()}" />
        </label>
        <label class="rh-field">
          <span>持续天数</span>
          <input type="number" min="1" max="15" data-act="period-days" value="${draft.days || 5}" />
        </label>
        <div class="rh-actions">
          <button class="rh-btn rh-btn-primary" data-act="period-save">保存</button>
        </div>
      </div>
    `
    : '';

  return `
    <div class="rh-card">
      <div class="rh-section-title">经期</div>
      ${summary}
      ${form}
      <div class="rh-actions">
        <button class="rh-btn" data-act="period-form">${formOpen ? '取消' : '记录经期'}</button>
        ${stats.hasData ? '<button class="rh-btn" data-act="period-delete">删除最近一条</button>' : ''}
      </div>
      <div class="rh-note">提醒会写入系统日历（提前一天和当天各一条），前提是设置里开着日历提醒。</div>
    </div>
  `;
};

export const renderRecords = ({ cache, view }) => {
  const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
  const selected = view.date || (days.length ? days[days.length - 1].date : '');
  const month = view.calendarMonth;

  const calendar = renderCalendar({ cache, selected, month });
  const period = view.period || { records: [] };

  if (!days.length) {
    return `
      <div class="rh-view">
        <div class="rh-top"><div><div class="rh-hello">记录</div><div class="rh-date">按日查看</div></div></div>
        <div class="rh-card">${calendar}</div>
        <div class="rh-card"><div class="rh-empty">还没有读到数据<br />先在设置里完成授权，或点上方的刷新</div></div>
        ${periodCard(period, view)}
      </div>
    `;
  }

  const record = findRow(cache, selected) || {};
  const missing = (key) => typeof record[key] !== 'number';

  const sessions = Array.isArray(record.sleepSessions) ? record.sleepSessions.slice() : [];
  const mainSleep = sessions.sort((a, b) => (b.minutes || 0) - (a.minutes || 0))[0] || null;

  const sleepDesc = (() => {
    if (mainSleep) {
      const range = fmtClockRange(mainSleep.start, mainSleep.end);
      const deep = fmtDurationShort(mainSleep.deepMinutes);
      const parts = [range, deep ? `深睡 ${deep}` : ''].filter(Boolean);
      if (parts.length) return parts.join(' · ');
    }

    const legacyRange = fmtClockRange(record.sleepStart, record.sleepEnd);
    const legacyDeep = fmtDurationShort(record.sleepDeepMinutes);
    const legacy = [legacyRange, legacyDeep ? `深睡 ${legacyDeep}` : ''].filter(Boolean);

    return legacy.length ? legacy.join(' · ') : '目标 8 小时';
  })();

  return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">记录</div>
          <div class="rh-date">${selected ? `${monthDay(selected)} ${weekday(selected)}` : '按日查看'}</div>
        </div>
        <button class="rh-chip" data-act="refresh"><i></i>刷新</button>
      </div>

      <div class="rh-card">${calendar}</div>

      <div class="rh-card">
        ${row({ ico: 'steps', title: '步数', desc: '目标 8000 步', value: fmtSteps(record.steps), unit: '步', muted: missing('steps') })}
        ${row({
          ico: 'sleep',
          title: '睡眠',
          desc: sleepDesc,
          value: fmtSleep(record.sleepMinutes),
          unit: '',
          muted: missing('sleepMinutes')
        })}
        ${row({
          ico: 'heart',
          title: '心率',
          desc: missing('heartAvg') ? '未授权或无记录' : `区间 ${fmtBpm(record.heartMin)} - ${fmtBpm(record.heartMax)} bpm`,
          value: fmtBpm(record.heartAvg),
          unit: 'bpm',
          muted: missing('heartAvg')
        })}
        ${row({ ico: 'spo2', title: '血氧', desc: '当日平均', value: fmtSpo2(record.spo2), unit: '%', muted: missing('spo2') })}
        ${row({ ico: 'weight', title: '体重', desc: '当日最后一次', value: fmtWeight(record.weightKg), unit: 'kg', muted: missing('weightKg') })}
      </div>

      ${periodCard(period, view)}

      <div class="rh-card">
        <div class="rh-section-title">导出</div>
        <div class="rh-note">导出文件会保存到「下载 / RocheBackups」目录，包含最近 30 天的日汇总。</div>
        <div class="rh-actions">
          <button class="rh-btn rh-btn-primary" data-act="export-csv">导出 CSV</button>
          <button class="rh-btn" data-act="export-json">导出 JSON</button>
        </div>
      </div>
    </div>
  `;
};
