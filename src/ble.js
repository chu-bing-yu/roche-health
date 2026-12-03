import { getPlugin } from './bridge.js';

const TIMEOUT_MS = 20000;

const withTimeout = (promise, label) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} 超时`)), TIMEOUT_MS);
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

const call = (method, args, label) => {
  const plugin = getPlugin();
  if (!plugin || typeof plugin[method] !== 'function') {
    throw new Error('健康原生桥不可用');
  }
  return withTimeout(Promise.resolve(plugin[method](args || {})), label || method);
};

export const getBleState = () => call('getBleState', {}, '读取蓝牙状态');

export const startScan = () => call('startHeartRateScan', {}, '启动蓝牙扫描');

export const stopScan = () => call('stopHeartRateScan', {}, '停止扫描');

export const connect = (address, name) => call('connectHeartRate', { address, name }, '连接手环');

export const disconnect = () => call('disconnectHeartRate', {}, '断开连接');

/**
 * 订阅 BLE 事件。返回取消订阅函数。
 * 老版本 APK 没有这些事件时静默失败，由 UI 走降级提示。
 */
export const subscribe = async (handlers = {}) => {
  const plugin = getPlugin();
  if (!plugin || typeof plugin.addListener !== 'function') {
    return () => {};
  }

  const handles = [];

  const bind = async (event, handler) => {
    if (typeof handler !== 'function') return;
    try {
      const handle = await plugin.addListener(event, (payload) => handler(payload || {}));
      if (handle && typeof handle.remove === 'function') handles.push(handle);
    } catch (error) {
      // 老版本 APK 没有该事件，忽略
    }
  };

  await bind('hrDevices', handlers.onDevices);
  await bind('hrState', handlers.onState);
  await bind('hrSample', handlers.onSample);

  return () => {
    handles.forEach((handle) => {
      try {
        handle.remove();
      } catch (error) {
        // 忽略
      }
    });
    handles.length = 0;
  };
};
