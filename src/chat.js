import { todayRow, sleepSnapshot } from './derive.js';
import {
  fmtSteps,
  fmtSleep,
  fmtBpm,
  fmtSpo2,
  fmtWeight,
  monthDay,
  todayKey,
  fmtClockRange,
  fmtDurationShort,
  fmtDistance,
  fmtCalories
} from './format.js';
import { DEFAULT_TEMPLATE } from './store.js';

export const FRESH_WINDOW_MS = 6 * 60 * 60 * 1000;

const isLiveHeart = (ble) =>
  !!ble && ble.connected === true && typeof ble.bpm === 'number' && ble.bpm > 0;

const METRIC_KEYS = ['steps', 'sleep', 'heart', 'resting', 'spo2', 'weight'];

const METRIC_LABEL = {
  steps: '步数',
  sleep: '睡眠',
  heart: '心率',
  resting: '静息心率',
  spo2: '血氧',
  weight: '体重'
};

/** 高级（详细）模式才会注入的字段，含中文标签 */
const EXTRA_LABEL = {
  sleepRange: '入睡-起床',
  sleepSegments: '睡眠段数',
  deep: '深睡',
  light: '浅睡',
  rem: 'REM',
  awakeCount: '夜间清醒',
  naps: '午睡',
  distance: '距离',
  calories: '总消耗',
  activeCalories: '活动消耗',
  floors: '爬楼层数',
  exerciseMinutes: '运动时长',
  hrv: 'HRV',
  respiratoryRate: '呼吸频率',
  bodyTemp: '体温',
  bodyFat: '体脂率',
  muscleMass: '肌肉量',
  bloodPressure: '血压',
  glucose: '血糖',
  hydration: '饮水',
  intake: '摄入热量',
  vo2Max: '最大摄氧量'
};

/** 基础数据块（勾选的指标） */
export const buildHealthBlock = (values) => {
  const lines = [];

  for (const key of METRIC_KEYS) {
    const value = values[key];
    if (!value) continue;
    lines.push(`- ${METRIC_LABEL[key]}：${value}`);
  }

  return lines.join('\n');
};

export const renderTemplate = (template, values) => {
  const lines = String(template || '').split('\n');
  const kept = [];

  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    const tokens = [...line.matchAll(/\{(\w+)\}/g)];

    if (!tokens.length) {
      kept.push(line);
      continue;
    }

    let text = line;
    let missing = false;

    for (const token of tokens) {
      const key = token[1];
      const value = values[key];

      if (value === undefined || value === null || value === '') {
        missing = true;
        break;
      }

      text = text.split(token[0]).join(String(value));
    }

    if (!missing) kept.push(text);
  }

  const result = kept.join('\n').trim();
  return result || null;
};

const buildValues = (cache, inject, ble) => {
  const metrics = new Set(Array.isArray(inject.metrics) ? inject.metrics : []);
  const row = todayRow(cache);
  const sleep = sleepSnapshot(cache);
  const live = isLiveHeart(ble);
  const values = {};

  values.date = monthDay(row ? row.date : todayKey());
  values.source = live ? '手环实时心率 + Health Connect' : 'Health Connect';

  if (metrics.has('steps') && row && typeof row.steps === 'number') {
    values.steps = `${fmtSteps(row.steps)} 步`;
  }

  const sleepMinutes = sleep.night ? sleep.night.minutes : null;
  if (metrics.has('sleep') && typeof sleepMinutes === 'number' && sleepMinutes > 0) {
    const naps = sleep.naps && sleep.naps.length
      ? `，另有午睡 ${fmtSleep(sleep.naps.reduce((sum, nap) => sum + (nap.minutes || 0), 0))}`
      : '';
    values.sleep = `${fmtSleep(sleepMinutes)}${sleep.isLastNight ? '（昨夜）' : ''}${naps}`;
  }

  if (metrics.has('heart')) {
    if (live) {
      values.heart = `${ble.bpm} bpm（手环实时）`;
    } else if (row && typeof row.heartAvg === 'number') {
      values.heart = `${fmtBpm(row.heartAvg)} bpm`;
    }
  }

  if (metrics.has('resting') && cache && typeof cache.restingHeartRate === 'number' && cache.restingHeartRate > 0) {
    values.resting = `${fmtBpm(cache.restingHeartRate)} bpm`;
  }

  if (metrics.has('spo2') && row && typeof row.spo2 === 'number') {
    values.spo2 = `${fmtSpo2(row.spo2)}%`;
  }

  if (metrics.has('weight') && row && typeof row.weightKg === 'number') {
    values.weight = `${fmtWeight(row.weightKg)} kg`;
  }

  return { values, row, sleep };
};

/** 详细模式的附加字段（不受勾选限制，全部可得数据都带上） */
const buildExtra = (cache, row, sleep) => {
  const extra = {};
  const night = sleep.night;

  if (night) {
    const range = fmtClockRange(night.start, night.end);
    if (range) extra.sleepRange = range;
    if (night.segments > 1) extra.sleepSegments = `${night.segments} 段`;
    if (night.deep) extra.deep = fmtDurationShort(night.deep);
    if (night.light) extra.light = fmtDurationShort(night.light);
    if (night.rem) extra.rem = fmtDurationShort(night.rem);
    if (night.awakeCount > 0) extra.awakeCount = `${night.awakeCount} 次`;
  }

  if (sleep.naps && sleep.naps.length) {
    extra.naps = sleep.naps
      .map((nap) => {
        const range = fmtClockRange(nap.start, nap.end);
        return `${range ? `${range} ` : ''}${fmtDurationShort(nap.minutes)}`;
      })
      .join('、');
  }

  if (row) {
    const distance = fmtDistance(row.distanceMeters);
    if (distance) extra.distance = distance;
    const calories = fmtCalories(row.calories);
    if (calories) extra.calories = calories;
    if (row.activeCalories) extra.activeCalories = `${Math.round(row.activeCalories)} kcal`;
    if (row.floors) extra.floors = `${Math.round(row.floors)} 层`;
    if (row.exerciseMinutes) extra.exerciseMinutes = `${Math.round(row.exerciseMinutes)} 分钟`;
    if (row.hrvMs) extra.hrv = `${Math.round(row.hrvMs)} ms`;
    if (row.respiratoryRate) extra.respiratoryRate = `${row.respiratoryRate} 次/分`;
    if (row.bodyTempC) extra.bodyTemp = `${row.bodyTempC} ℃`;
    if (row.bodyFatPct) extra.bodyFat = `${row.bodyFatPct}%`;
    if (row.leanMassKg) extra.muscleMass = `${row.leanMassKg} kg`;
    if (row.systolic && row.diastolic) extra.bloodPressure = `${Math.round(row.systolic)}/${Math.round(row.diastolic)} mmHg`;
    if (row.glucoseMmol) extra.glucose = `${row.glucoseMmol} mmol/L`;
    if (row.hydrationMl) extra.hydration = `${Math.round(row.hydrationMl)} ml`;
    if (row.intakeCalories) extra.intake = `${Math.round(row.intakeCalories)} kcal`;
    if (row.vo2Max) extra.vo2Max = String(row.vo2Max);
  }

  return extra;
};

const buildDetailBlock = (extra) => {
  const lines = [];

  for (const key of Object.keys(extra)) {
    const value = extra[key];
    if (!value) continue;
    lines.push(`- ${EXTRA_LABEL[key] || key}：${value}`);
  }

  return lines.length ? `【详细数据】\n${lines.join('\n')}` : '';
};

/**
 * 唯一求值入口：buildContext 与 previewContext 共用。
 * consumeRandom=false 时不吃随机数且概率按 1（预览用）。
 */
export const evaluateContext = ({ cache, settings, ble, consumeRandom = true }) => {
  const inject = settings && settings.inject;

  if (!inject || !inject.enabled) return { text: null, reason: 'off' };

  const metrics = Array.isArray(inject.metrics) ? inject.metrics : [];
  if (!metrics.length) return { text: null, reason: 'no-metrics' };

  if (consumeRandom) {
    const probability = typeof inject.probability === 'number' ? inject.probability : 1;
    if (probability <= 0) return { text: null, reason: 'chance' };
    if (Math.random() >= probability) return { text: null, reason: 'chance' };
  }

  const live = isLiveHeart(ble);
  const fresh = cache && cache.fetchedAt && Date.now() - cache.fetchedAt <= FRESH_WINDOW_MS;

  if (!fresh && !live) return { text: null, reason: 'no-data' };

  const { values, row, sleep } = buildValues(cache, inject, ble);
  const metricKeys = Object.keys(values).filter((key) => key !== 'date' && key !== 'source');

  if (!metricKeys.length) return { text: null, reason: 'no-data' };

  const detail = inject.detail === 'detailed';
  const extra = detail ? buildExtra(cache, row, sleep) : {};
  const detailBlock = detail ? buildDetailBlock(extra) : '';

  const merged = { ...values, ...extra };
  if (detailBlock) merged.health = detailBlock;

  const template = inject.template || DEFAULT_TEMPLATE;
  let text = renderTemplate(template, merged) || '';

  if (detailBlock && text.indexOf(detailBlock) === -1 && !/\{health\}/.test(template)) {
    text = text ? `${text}\n${detailBlock}` : detailBlock;
  }

  if (!text) return { text: null, reason: 'empty' };

  return { text, reason: 'ok' };
};

/** 主聊天上下文：必须同步返回，只读内存缓存 */
export const buildContext = ({ cache, settings, ble }) =>
  evaluateContext({ cache, settings, ble, consumeRandom: true }).text;

/** 设置页预览：不消费随机数，概率按 1 计算 */
export const previewContext = ({ cache, settings, ble }) =>
  evaluateContext({ cache, settings, ble, consumeRandom: false });

export const REASON_TEXT = {
  off: '注入已关闭',
  'no-metrics': '没有勾选任何指标',
  'no-data': '当前没有可用数据（未授权或还没同步）',
  chance: '本轮概率未命中（正式注入时才会随机）',
  empty: '模板渲染后是空的',
  ok: ''
};
