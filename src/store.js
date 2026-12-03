const SETTINGS_KEY = 'rh:settings';
const CACHE_KEY = 'rh:cache';

export const DEFAULT_SETTINGS = {
  theme: 'dark',
  inject: false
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
  if (!saved || typeof saved !== 'object') return { ...DEFAULT_SETTINGS };

  return {
    theme: ['dark', 'light', 'system'].includes(saved.theme) ? saved.theme : DEFAULT_SETTINGS.theme,
    inject: !!saved.inject
  };
};

export const saveSettings = (roche, settings) =>
  safeSet(roche, SETTINGS_KEY, {
    theme: settings.theme,
    inject: !!settings.inject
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
