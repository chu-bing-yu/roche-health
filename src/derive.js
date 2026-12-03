import { todayKey } from './format.js';

export const METRICS = {
  steps: { label: '步数', unit: '步', goal: 8000, higherBetter: true },
  sleep: { label: '睡眠', unit: '小时', goal: 8, higherBetter: true },
  heart: { label: '心率', unit: 'bpm', goal: 0, higherBetter: false },
  spo2: { label: '血氧', unit: '%', goal: 95, higherBetter: true },
  weight: { label: '体重', unit: 'kg', goal: 0, higherBetter: false }
};

export const findRow = (cache, dateKey) => {
  if (!cache || !Array.isArray(cache.days)) return null;
  return cache.days.find((row) => row && row.date === dateKey) || null;
};

export const todayRow = (cache) => findRow(cache, todayKey());

export const previousRow = (cache) => {
  if (!cache || !Array.isArray(cache.days)) return null;
  const key = todayKey();
  const index = cache.days.findIndex((row) => row && row.date === key);
  if (index > 0) return cache.days[index - 1];
  if (index < 0) return cache.days[cache.days.length - 2] || null;
  return null;
};

/**
 * 睡眠取「昨夜」：今天通常还没有睡眠记录，优先今天，否则回退最近一条有效记录（限 2 天内）。
 * 返回 { minutes, date, isLastNight }
 */
const EMPTY_SLEEP = {
  night: null,
  naps: [],
  total: null,
  date: '',
  isLastNight: false
};

const segOf = (raw) => {
  if (!raw) return null;

  const minutes = typeof raw.minutes === 'number' ? raw.minutes : null;
  const start = raw.start || '';
  const end = raw.end || '';

  if (minutes === null && !start) return null;

  return {
    minutes: minutes || 0,
    start,
    end,
    deep: typeof raw.deepMinutes === 'number' ? raw.deepMinutes : null,
    awakeCount: typeof raw.awakeCount === 'number' ? raw.awakeCount : 0,
    segments: typeof raw.segments === 'number' ? raw.segments : 1
  };
};

const sumMinutes = (list) => list.reduce((sum, item) => sum + (item.minutes || 0), 0);

/** 老 APK 只给按天首尾时，退回单段处理 */
const fallbackNight = (startIso, endIso, minutes, deep) =>
  minutes && minutes > 0
    ? {
        minutes,
        start: startIso || '',
        end: endIso || '',
        deep: typeof deep === 'number' ? deep : null,
        awakeCount: 0,
        segments: 1
      }
    : null;

const ageDaysOf = (iso) => {
  if (!iso) return 99;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 99;
  return (Date.now() - date.getTime()) / 86400000;
};

/**
 * 睡眠快照：夜睡（最长合并段）+ 午睡（可多段）。
 * 优先用原生 lastNight，其次按天分段，最后退回 0.4.0 的 lastSleep / 按天首尾。
 */
export const sleepSnapshot = (cache) => {
  if (!cache) return { ...EMPTY_SLEEP, naps: [] };

  const lastNight = cache.lastNight;
  if (lastNight && typeof lastNight.totalMinutes === 'number' && lastNight.totalMinutes > 0) {
    const nights = segOf(lastNight) || fallbackNight(lastNight.start, lastNight.end, lastNight.totalMinutes, lastNight.deepMinutes);
    const naps = Array.isArray(lastNight.naps)
      ? lastNight.naps.map(segOf).filter((item) => item && item.minutes > 0)
      : [];

    if (nights) {
      return {
        night: nights,
        naps,
        total: nights.minutes + sumMinutes(naps),
        date: dateKeyOfIso(lastNight.end),
        isLastNight: ageDaysOf(lastNight.end) <= 1
      };
    }
  }

  const rows = Array.isArray(cache.days) ? cache.days : [];

  // 有分段数据：按 12:00-18:00 归午睡，其余合并为夜睡
  for (let index = rows.length - 1; index >= 0; index -= 1) {
    const row = rows[index];
    if (!row || !Array.isArray(row.sleepSessions) || !row.sleepSessions.length) continue;

    const all = row.sleepSessions.map(segOf).filter((item) => item && item.minutes > 0);
    if (!all.length) continue;

    const naps = all.filter((item) => isNapSeg(item.start));
    const nightSegs = all.filter((item) => !isNapSeg(item.start));

    const night = nightSegs.length
      ? {
          minutes: sumMinutes(nightSegs),
          start: nightSegs[0].start,
          end: nightSegs[nightSegs.length - 1].end,
          deep: nightSegs.reduce((sum, item) => sum + (item.deep || 0), 0) || null,
          awakeCount: nightSegs.reduce((sum, item) => sum + (item.awakeCount || 0), 0),
          segments: nightSegs.length
        }
      : null;

    return {
      night,
      naps,
      total: sumMinutes(all),
      date: row.date,
      isLastNight: ageDaysOf(row.date) <= 1
    };
  }

  // 0.4.0：单段 lastSleep
  const last = cache.lastSleep;
  if (last && typeof last.totalMinutes === 'number' && last.totalMinutes > 0 && ageDaysOf(last.end) <= 2) {
    const night = fallbackNight(last.start, last.end, last.totalMinutes, last.deepMinutes);
    return {
      night,
      naps: [],
      total: night ? night.minutes : null,
      date: dateKeyOfIso(last.end),
      isLastNight: ageDaysOf(last.end) <= 1
    };
  }

  // 最老：按天首尾
  for (let index = rows.length - 1; index >= 0; index -= 1) {
    const row = rows[index];
    if (!row || typeof row.sleepMinutes !== 'number' || row.sleepMinutes <= 0) continue;
    if (ageDaysOf(row.date) > 2) break;

    const night = fallbackNight(row.sleepStart, row.sleepEnd, row.sleepMinutes, row.sleepDeepMinutes);

    return {
      night,
      naps: [],
      total: night ? night.minutes : null,
      date: row.date,
      isLastNight: ageDaysOf(row.date) <= 1
    };
  }

  return { ...EMPTY_SLEEP, naps: [] };
};

const isNapSeg = (iso) => {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return false;
  const hour = date.getHours();
  return hour >= 12 && hour < 18;
};

const dateKeyOfIso = (iso) => {
  const date = iso ? new Date(iso) : null;
  if (!date || Number.isNaN(date.getTime())) return '';
  return keyOf(date);
};

const keyOf = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

const parseKey = (key) => {
  const parts = String(key || '').split('-').map(Number);
  if (parts.length !== 3 || !parts[0]) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
};

export const metricValue = (row, metric) => {
  if (!row) return null;

  switch (metric) {
    case 'steps':
      return typeof row.steps === 'number' ? row.steps : null;
    case 'sleep':
      return typeof row.sleepMinutes === 'number' ? row.sleepMinutes / 60 : null;
    case 'heart':
      return typeof row.heartAvg === 'number' ? row.heartAvg : null;
    case 'spo2':
      return typeof row.spo2 === 'number' ? row.spo2 : null;
    case 'weight':
      return typeof row.weightKg === 'number' ? row.weightKg : null;
    default:
      return null;
  }
};

/** 取最近 n 天的序列，缺失值为 null（图表会跳过） */
export const series = (cache, metric, days) => {
  if (!cache || !Array.isArray(cache.days)) return [];

  const slice = cache.days.slice(-days);
  return slice.map((row) => ({
    date: row.date,
    value: metricValue(row, metric)
  }));
};

export const stats = (points) => {
  const values = points.map((p) => p.value).filter((v) => typeof v === 'number');

  if (!values.length) {
    return { count: 0, avg: null, max: null, min: null, goalDays: 0 };
  }

  const sum = values.reduce((acc, v) => acc + v, 0);

  return {
    count: values.length,
    avg: sum / values.length,
    max: Math.max(...values),
    min: Math.min(...values),
    goalDays: 0
  };
};

export const goalDays = (points, metric) => {
  const config = METRICS[metric];
  if (!config || !config.goal) return 0;

  return points.filter((point) => {
    if (typeof point.value !== 'number') return false;
    return config.higherBetter ? point.value >= config.goal : point.value <= config.goal;
  }).length;
};

/** 本周 vs 上周（按自然周切分缓存里的天） */
export const weekCompare = (cache, metric) => {
  if (!cache || !Array.isArray(cache.days)) return null;

  const rows = cache.days.slice();
  const last7 = rows.slice(-7);
  const prev7 = rows.slice(-14, -7);

  const average = (list) => {
    const values = list.map((row) => metricValue(row, metric)).filter((v) => typeof v === 'number');
    if (!values.length) return null;
    return values.reduce((acc, v) => acc + v, 0) / values.length;
  };

  const current = average(last7);
  const previous = average(prev7);

  if (current === null && previous === null) return null;

  return {
    current,
    previous,
    delta: current !== null && previous !== null && previous !== 0
      ? ((current - previous) / previous) * 100
      : null
  };
};

export const heartZone = (bpm) => {
  if (typeof bpm !== 'number' || bpm <= 0) return '';
  if (bpm < 90) return '静息区间';
  if (bpm < 130) return '燃脂区间';
  return '有氧区间';
};

export const progress = (value, goal) => {
  if (typeof value !== 'number' || !goal) return 0;
  return Math.max(0, Math.min(1, value / goal));
};

export const sleepSummary = (minutes) => {
  if (typeof minutes !== 'number') return '—';
  if (minutes >= 420) return '睡眠充足';
  if (minutes >= 300) return '睡眠偏少';
  return '睡眠不足';
};

export const healthSummary = (row, resting) => {
  if (!row) return '还没有读到今天的健康数据';

  const parts = [];

  if (typeof row.steps === 'number') {
    parts.push(row.steps >= 8000 ? '步数达标' : `还差 ${Math.max(0, 8000 - row.steps).toLocaleString('zh-CN')} 步`);
  }

  if (typeof row.sleepMinutes === 'number') {
    parts.push(sleepSummary(row.sleepMinutes));
  }

  if (typeof resting === 'number' && resting > 0) {
    parts.push(resting <= 70 ? '静息心率平稳' : '静息心率偏高');
  }

  return parts.length ? parts.join(' · ') : '数据还不够，先戴一天手环吧';
};
