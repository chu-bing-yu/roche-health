import { todayRow, sleepSnapshot } from './derive.js';
import { fmtSteps, fmtSleep, fmtBpm, fmtSpo2, fmtWeight, monthDay, todayKey } from './format.js';
import { DEFAULT_TEMPLATE } from './store.js';

export const FRESH_WINDOW_MS = 6 * 60 * 60 * 1000;

const isLiveHeart = (ble) =>
  !!ble && ble.connected === true && typeof ble.bpm === 'number' && ble.bpm > 0;

/** 数据块里每个指标用到的占位符与文案 */
const METRIC_KEYS = ['steps', 'sleep', 'heart', 'resting', 'spo2', 'weight'];

const METRIC_LABEL = {
  steps: '步数',
  sleep: '睡眠',
  heart: '心率',
  resting: '静息心率',
  spo2: '血氧',
  weight: '体重'
};

/** 高级模式的数据块：只包含已勾选且有值的指标 */
export const buildHealthBlock = (values) => {
  const lines = [];

  for (const key of METRIC_KEYS) {
    const value = values[key];
    if (!value) continue;
    lines.push(`- ${METRIC_LABEL[key]}：${value}`);
  }

  return lines.join('\n');
};

/**
 * 逐个占位符求值：某个占位符没有值（未授权 / 未勾选 / 无数据）时，整行丢弃。
 * 全部行都被丢弃则返回 null。
 */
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

  return values;
};

const HEALTH_MARK = '\u0000health\u0000';

/** 高级模式：自由文本 + 数据块（{health} 指定插入位置，不写则追加到末尾） */
const renderAdvanced = (template, values) => {
  const block = buildHealthBlock(values);
  const hasSlot = /\{health\}/.test(template);

  const prepared = template.replace(/\{health\}/g, HEALTH_MARK);
  let text = renderTemplate(prepared, values) || '';

  text = text.split(HEALTH_MARK).join(block).trim();

  if (!hasSlot && block) {
    text = text ? `${text}\n${block}` : block;
  }

  return text || null;
};

/**
 * 唯一求值入口：buildContext 与 previewContext 共用，避免两套逻辑漂移。
 * consumeRandom=false 时不吃随机数、且概率视为 1（预览用）。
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

  const values = buildValues(cache, inject, ble);

  const metricKeys = Object.keys(values).filter((key) => key !== 'date' && key !== 'source');
  if (!metricKeys.length) return { text: null, reason: 'no-data' };

  const template = inject.template || DEFAULT_TEMPLATE;
  const text = inject.mode === 'advanced'
    ? renderAdvanced(template, values)
    : renderTemplate(template, values);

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
