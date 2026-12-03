import { todayRow, sleepSnapshot } from './derive.js';
import { fmtSteps, fmtSleep, fmtBpm, fmtSpo2, fmtWeight, monthDay, todayKey } from './format.js';

export const FRESH_WINDOW_MS = 6 * 60 * 60 * 1000;

const isLiveHeart = (ble) =>
  !!ble && ble.connected === true && typeof ble.bpm === 'number' && ble.bpm > 0;

/**
 * 逐个占位符求值：某个占位符没有值（未授权 / 未勾选 / 无数据）时，整行丢弃。
 * 全部行都被丢弃则返回 null，完全不影响主聊天。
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

  if (metrics.has('sleep') && typeof sleep.minutes === 'number' && sleep.minutes > 0) {
    values.sleep = `${fmtSleep(sleep.minutes)}${sleep.isLastNight ? '（昨夜）' : ''}`;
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

/**
 * 主聊天上下文。必须同步返回（chat.contextProvider 每轮都会调用），
 * 因此只读内存缓存，不发起网络或原生调用。
 */
export const buildContext = ({ cache, settings, ble }) => {
  const inject = settings && settings.inject;
  if (!inject || !inject.enabled) return null;

  const probability = typeof inject.probability === 'number' ? inject.probability : 1;
  if (probability <= 0) return null;
  if (Math.random() >= probability) return null;

  const live = isLiveHeart(ble);
  const fresh = cache && cache.fetchedAt && Date.now() - cache.fetchedAt <= FRESH_WINDOW_MS;

  if (!fresh && !live) return null;

  const values = buildValues(cache, inject, ble);
  return renderTemplate(inject.template, values);
};

/** 供 chat.tools 使用的结构化摘要 */
export const buildSnapshot = ({ cache, ble }) => {
  const row = cache ? todayRow(cache) : null;
  const live = isLiveHeart(ble);

  if (!row && !live) return { available: false };

  return {
    available: true,
    date: row ? row.date : todayKey(),
    steps: row && typeof row.steps === 'number' ? row.steps : null,
    sleepMinutes: (() => {
      const sleep = sleepSnapshot(cache);
      return typeof sleep.minutes === 'number' ? sleep.minutes : null;
    })(),
    liveHeartRate: live ? ble.bpm : null,
    heartAvg: row && typeof row.heartAvg === 'number' ? row.heartAvg : null,
    heartMin: row && typeof row.heartMin === 'number' ? row.heartMin : null,
    heartMax: row && typeof row.heartMax === 'number' ? row.heartMax : null,
    restingHeartRate: cache && cache.restingHeartRate > 0 ? cache.restingHeartRate : null,
    spo2: row && typeof row.spo2 === 'number' ? row.spo2 : null,
    weightKg: row && typeof row.weightKg === 'number' ? row.weightKg : null,
    fetchedAt: cache ? cache.fetchedAt || null : null
  };
};
