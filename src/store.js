const SETTINGS_KEY = 'rh:settings';
const CACHE_KEY = 'rh:cache';

export const INJECT_METRICS = ['steps', 'sleep', 'heart', 'resting', 'spo2', 'weight'];

export const DEFAULT_TEMPLATE = [
  '【用户今日健康概况 · 来自{source}】',
  '日期：{date}',
  '步数：{steps}',
  '睡眠：{sleep}',
  '心率：{heart}',
  '静息心率：{resting}',
  '血氧：{spo2}',
  '体重：{weight}',
  '这些是设备同步来的客观数据。请在对话里自然地体现你注意到了对方今天的身体状态，不要逐条复述数字，不要编造这里没有给出的指标，也不要把它当成医疗诊断。'
].join('\n');

export const INJECT_DETAILS = ['basic', 'detailed'];

export const DEFAULT_INJECT = {
  enabled: false,
  detail: 'basic',
  probability: 1,
  metrics: INJECT_METRICS.slice(),
  template: DEFAULT_TEMPLATE
};

export const DEFAULT_REMIND = {
  notify: true,
  calendar: true
};

/** 角色能否代订闹钟 / 写日程 */
export const DEFAULT_COMMANDS = {
  alarm: true,
  calendar: true
};

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  inject: { ...DEFAULT_INJECT },
  remind: { ...DEFAULT_REMIND },
  commands: { ...DEFAULT_COMMANDS }
};

const clamp01 = (value) => Math.min(1, Math.max(0, value));

/** 兼容旧版本把 inject 存成 boolean 的情况 */
const normalizeInject = (raw) => {
  if (typeof raw === 'boolean') {
    return { ...DEFAULT_INJECT, enabled: raw };
  }

  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_INJECT };
  }

  const metrics = Array.isArray(raw.metrics)
    ? raw.metrics.filter((item) => INJECT_METRICS.includes(item))
    : INJECT_METRICS.slice();

  return {
    enabled: !!raw.enabled,
    detail: raw.detail === 'detailed' || raw.mode === 'advanced' ? 'detailed' : 'basic',
    probability: typeof raw.probability === 'number' ? clamp01(raw.probability) : DEFAULT_INJECT.probability,
    metrics,
    template: typeof raw.template === 'string' && raw.template.trim() ? raw.template : DEFAULT_TEMPLATE
  };
};

const normalizeCommands = (raw) => {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_COMMANDS };

  return {
    alarm: raw.alarm !== false,
    calendar: raw.calendar !== false
  };
};

const normalizeRemind = (raw) => {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_REMIND };

  return {
    notify: raw.notify !== false,
    calendar: raw.calendar !== false
  };
};

const safeGet = async (roche, key, fallback) => {
  try {
    const value = await roche.storage.get(key);
    if (value === undefined || value === null) return fallback;
    return value;
  } catch (error) {
    return fallback;
  }
};

const safeSet = async (roche, key, value) => {
  try {
    await roche.storage.set(key, value);
    return true;
  } catch (error) {
    return false;
  }
};

export const loadSettings = async (roche) => {
  const saved = await safeGet(roche, SETTINGS_KEY, null);
  if (!saved || typeof saved !== 'object') {
    return {
      theme: DEFAULT_SETTINGS.theme,
      inject: { ...DEFAULT_INJECT },
      remind: { ...DEFAULT_REMIND },
      commands: { ...DEFAULT_COMMANDS }
    };
  }

  return {
    theme: ['dark', 'light', 'system'].includes(saved.theme) ? saved.theme : DEFAULT_SETTINGS.theme,
    inject: normalizeInject(saved.inject),
    remind: normalizeRemind(saved.remind),
    commands: normalizeCommands(saved.commands)
  };
};

export const saveSettings = (roche, settings) =>
  safeSet(roche, SETTINGS_KEY, {
    theme: settings.theme,
    inject: normalizeInject(settings.inject),
    remind: normalizeRemind(settings.remind),
    commands: normalizeCommands(settings.commands)
  });

export const loadCache = async (roche) => {
  const saved = await safeGet(roche, CACHE_KEY, null);
  if (!saved || typeof saved !== 'object' || !Array.isArray(saved.days)) return null;
  return saved;
};

export const saveCache = (roche, cache) => {
  if (!cache || !Array.isArray(cache.days)) return Promise.resolve(false);
  return safeSet(roche, CACHE_KEY, {
    fetchedAt: cache.fetchedAt,
    granted: cache.granted,
    restingHeartRate: cache.restingHeartRate,
    days: cache.days
  });
};

export const clearCache = (roche) => {
  try {
    return Promise.resolve(roche.storage.delete(CACHE_KEY)).catch(() => false);
  } catch (error) {
    return Promise.resolve(false);
  }
};
