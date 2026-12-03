/**
 * 与宿主原生桥通信。
 * window.Capacitor.Plugins.HealthBridge 由 D:\roche-build 的 HealthBridgePlugin.kt 提供。
 * Capacitor 的 Plugins 会对未注册的名字也返回代理对象，因此必须真实调用一次才能确认可用。
 */

const PLUGIN_NAME = 'HealthBridge';
const TIMEOUT_MS = 20000;

let available = false;

const capacitor = () => (typeof window !== 'undefined' ? window.Capacitor : null);

export const hasCapacitor = () => {
  const cap = capacitor();
  return !!(cap && cap.Plugins);
};

export const getPlugin = () => {
  const cap = capacitor();
  if (!cap || !cap.Plugins) return null;
  return cap.Plugins[PLUGIN_NAME] || null;
};

export const isAvailable = () => available;

const withTimeout = (promise, label) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} 超时，请确认 Roche 已更新到带健康插件的版本`)), TIMEOUT_MS);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });

const call = async (method, args, label) => {
  const plugin = getPlugin();
  if (!plugin || typeof plugin[method] !== 'function') {
    throw new Error('健康原生桥不可用');
  }
  return withTimeout(Promise.resolve(plugin[method](args || {})), label || method);
};

export const probe = async () => {
  if (!hasCapacitor()) {
    available = false;
    return { available: false, sdkStatus: 'unavailable', granted: [], allGranted: false };
  }

  try {
    const result = await call('getStatus', {}, '读取健康桥状态');
    available = !!(result && result.available);
    return {
      available,
      sdkStatus: (result && result.sdkStatus) || 'unavailable',
      granted: Array.isArray(result && result.granted) ? result.granted : [],
      allGranted: !!(result && result.allGranted),
      total: result && typeof result.total === 'number' ? result.total : 0,
      error: result && result.error
    };
  } catch (error) {
    available = false;
    return {
      available: false,
      sdkStatus: 'unavailable',
      granted: [],
      allGranted: false,
      error: error && error.message ? error.message : '健康原生桥不可用'
    };
  }
};

export const requestHealthPermissions = () => call('requestHealthPermissions', {}, '请求健康授权');

export const openHealthSettings = () => call('openHealthSettings', {}, '打开 Health Connect');

export const readDaily = (days = 7) => call('readDaily', { days }, '读取健康数据');

export const getSystemCapabilities = () => call('getSystemCapabilities', {}, '读取系统能力');

export const requestCalendarPermission = () => call('requestCalendarPermission', {}, '申请日历权限');

export const setAlarm = (hour, minute, label) =>
  call('setAlarm', { hour, minute, label }, '设置闹钟');

export const addCalendarEvent = (payload) => call('addCalendarEvent', payload, '写入日程');

/** 用已有数据离线判断某个指标是否已授权（避免 UI 反复请求原生） */
export const hasGranted = (grantedList, permission) =>
  Array.isArray(grantedList) && grantedList.some((item) => String(item).includes(permission));
