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
  minutes: null,
  date: '',
  isLastNight: false,
  start: '',
  end: '',
  deep: null,
  light: null,
  rem: null,
  awake: null
};

export const sleepSnapshot = (cache) => {
  if (!cache) return { ...EMPTY_SLEEP };

  // 原生宽表直接给出「最近一次完整睡眠」，优先使用（能拿到分期）
  const last = cache.lastSleep;
  if (last && typeof last.totalMinutes === 'number' && last.totalMinutes > 0) {
    const end = last.end ? new Date(last.end) : null;
    const ageDays = end && !Number.isNaN(end.getTime())
      ? (Date.now() - end.getTime()) / 86400000
      : 99;

    if (ageDays <= 2) {
      return {
        minutes: last.totalMinutes,
        date: end && !Number.isNaN(end.getTime()) ? keyOf(end) : '',
        isLastNight: ageDays <= 1,
        start: last.start || '',
        end: last.end || '',
        deep: typeof last.deepMinutes === 'number' ? last.deepMinutes : null,
        light: typeof last.lightMinutes === 'number' ? last.lightMinutes : null,
        rem: typeof last.remMinutes === 'number' ? last.remMinutes : null,
        awake: typeof last.awakeMinutes === 'number' ? last.awakeMinutes : null
      };
    }
  }

  if (!Array.isArray(cache.days) || !cache.days.length) {
    return { ...EMPTY_SLEEP };
  }

  const rows = cache.days.slice();
  const today = todayKey();
  const todayRow = rows.find((row) => row && row.date === today);

  if (todayRow && typeof todayRow.sleepMinutes === 'number' && todayRow.sleepMinutes > 0) {
    return {
      ...EMPTY_SLEEP,
      minutes: todayRow.sleepMinutes,
      date: today,
      isLastNight: true,
      start: todayRow.sleepStart || '',
      end: todayRow.sleepEnd || '',
      deep: typeof todayRow.sleepDeepMinutes === 'number' ? todayRow.sleepDeepMinutes : null
    };
  }

  for (let index = rows.length - 1; index >= 0; index -= 1) {
    const row = rows[index];
    if (!row || typeof row.sleepMinutes !== 'number' || row.sleepMinutes <= 0) continue;

    const value = parseKey(row.date);
    if (!value) continue;

    const ageDays = Math.floor((Date.now() - value.getTime()) / 86400000);
    if (ageDays <= 2) {
      return {
        ...EMPTY_SLEEP,
        minutes: row.sleepMinutes,
        date: row.date,
        isLastNight: ageDays <= 1,
        start: row.sleepStart || '',
        end: row.sleepEnd || '',
        deep: typeof row.sleepDeepMinutes === 'number' ? row.sleepDeepMinutes : null
      };
    }

    break;
  }

  return { ...EMPTY_SLEEP };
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
