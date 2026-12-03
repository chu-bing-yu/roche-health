import { icon } from '../icons.js';
import {
  fmtSteps,
  fmtSleep,
  fmtBpm,
  fmtSpo2,
  fmtWeight,
  monthDay,
  weekday,
  parseDateKey
} from '../format.js';
import { findRow } from '../derive.js';

const dateStrip = (cache, selected) => {
  const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
  if (!days.length) return '';

  return days
    .map((row) => {
      const date = parseDateKey(row.date);
      const hasData = ['steps', 'sleepMinutes', 'heartAvg', 'spo2', 'weightKg'].some(
        (key) => typeof row[key] === 'number'
      );
      return `<button class="rh-date-item${row.date === selected ? ' is-active' : ''}" data-act="date" data-value="${row.date}">
        <span>${date ? `${date.getMonth() + 1}/${date.getDate()}` : '—'}</span>
        <b>${weekday(row.date).replace('周', '')}</b>
        <i class="rh-date-dot" style="opacity:${hasData ? 1 : 0}"></i>
      </button>`;
    })
    .join('');
};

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

export const renderRecords = ({ cache, view }) => {
  const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
  const selected = view.date || (days.length ? days[days.length - 1].date : '');

  if (!days.length) {
    return `
      <div class="rh-view">
        <div class="rh-top"><div><div class="rh-hello">记录</div><div class="rh-date">按日查看</div></div></div>
        <div class="rh-card"><div class="rh-empty">还没有读到数据<br />点击右下角刷新，或先在设置里完成授权</div></div>
      </div>
    `;
  }

  const record = findRow(cache, selected) || {};
  const missing = (key) => typeof record[key] !== 'number';

  return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">记录</div>
          <div class="rh-date">${monthDay(selected)} ${weekday(selected)}</div>
        </div>
        <button class="rh-chip" data-act="refresh"><i></i>刷新</button>
      </div>

      <div class="rh-dates">${dateStrip(cache, selected)}</div>

      <div class="rh-card">
        ${row({ ico: 'steps', title: '步数', desc: '目标 8000 步', value: fmtSteps(record.steps), unit: '步', muted: missing('steps') })}
        ${row({ ico: 'sleep', title: '睡眠', desc: '目标 8 小时', value: fmtSleep(record.sleepMinutes), unit: '', muted: missing('sleepMinutes') })}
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
