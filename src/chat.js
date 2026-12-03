import { todayRow } from './derive.js';
import { fmtSteps, fmtSleep, fmtBpm, fmtSpo2, fmtWeight, monthDay } from './format.js';

export const FRESH_WINDOW_MS = 6 * 60 * 60 * 1000;

/**
 * 主聊天上下文。必须同步返回（chat.contextProvider 每轮都会调用），
 * 因此只读内存缓存，不发起网络或原生调用。
 */
export const buildContext = ({ cache, settings }) => {
  if (!settings || !settings.inject) return null;
  if (!cache || !cache.fetchedAt) return null;
  if (Date.now() - cache.fetchedAt > FRESH_WINDOW_MS) return null;

  const row = todayRow(cache);
  if (!row) return null;

  const resting = typeof cache.restingHeartRate === 'number' && cache.restingHeartRate > 0
    ? cache.restingHeartRate
    : null;

  const lines = [];
  lines.push('【用户今日健康概况 · 来自手机 Health Connect】');
  lines.push(`日期：${monthDay(row.date)}`);

  let hasData = false;

  if (typeof row.steps === 'number') {
    lines.push(`步数：${fmtSteps(row.steps)} 步`);
    hasData = true;
  }
  if (typeof row.sleepMinutes === 'number') {
    lines.push(`睡眠：${fmtSleep(row.sleepMinutes)}`);
    hasData = true;
  }
  if (typeof row.heartAvg === 'number') {
    const range = typeof row.heartMin === 'number' && typeof row.heartMax === 'number'
      ? `（区间 ${fmtBpm(row.heartMin)}–${fmtBpm(row.heartMax)}）`
      : '';
    lines.push(`心率均值：${fmtBpm(row.heartAvg)} bpm${range}`);
    hasData = true;
  }
  if (resting !== null) {
    lines.push(`静息心率：${fmtBpm(resting)} bpm`);
    hasData = true;
  }
  if (typeof row.spo2 === 'number') {
    lines.push(`血氧：${fmtSpo2(row.spo2)}%`);
    hasData = true;
  }
  if (typeof row.weightKg === 'number') {
    lines.push(`体重：${fmtWeight(row.weightKg)} kg`);
    hasData = true;
  }

  if (!hasData) return null;

  lines.push(
    '这些是设备同步来的客观数据。请在对话里自然地体现你注意到了对方今天的身体状态，' +
    '不要逐条复述数字，不要编造这里没有给出的指标，也不要把它当成医疗诊断。'
  );

  return lines.join('\n');
};

/** 供 chat.tools 使用的结构化摘要 */
export const buildSnapshot = ({ cache }) => {
  const row = cache ? todayRow(cache) : null;
  if (!row) return { available: false };

  return {
    available: true,
    date: row.date,
    steps: typeof row.steps === 'number' ? row.steps : null,
    sleepMinutes: typeof row.sleepMinutes === 'number' ? row.sleepMinutes : null,
    heartAvg: typeof row.heartAvg === 'number' ? row.heartAvg : null,
    heartMin: typeof row.heartMin === 'number' ? row.heartMin : null,
    heartMax: typeof row.heartMax === 'number' ? row.heartMax : null,
    restingHeartRate: cache && cache.restingHeartRate > 0 ? cache.restingHeartRate : null,
    spo2: typeof row.spo2 === 'number' ? row.spo2 : null,
    weightKg: typeof row.weightKg === 'number' ? row.weightKg : null,
    fetchedAt: cache.fetchedAt || null
  };
};
