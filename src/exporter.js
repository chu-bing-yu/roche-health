/**
 * 导出日汇总。复用宿主已有的 RocheDownloads 原生插件：
 *   beginTextFile({ fileName, mimeType }) -> { fileId }
 *   appendTextFile({ fileId, text })
 *   finishFile({ fileId }) -> { fileName, location, uri }
 */

const CSV_COLUMNS = [
  ['date', '日期'],
  ['steps', '步数'],
  ['sleepMinutes', '睡眠分钟'],
  ['heartAvg', '心率均值'],
  ['heartMin', '心率最低'],
  ['heartMax', '心率最高'],
  ['spo2', '血氧'],
  ['weightKg', '体重kg']
];

const downloads = () => {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  if (!cap || !cap.Plugins) return null;
  return cap.Plugins.RocheDownloads || null;
};

export const canExport = () => {
  const plugin = downloads();
  return !!(plugin && typeof plugin.beginTextFile === 'function');
};

const stamp = () => {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
};

const writeTextFile = async (fileName, mimeType, text) => {
  const plugin = downloads();
  if (!plugin) {
    throw new Error('没有可用的导出接口（需要 Roche APK）');
  }

  const begun = await plugin.beginTextFile({ fileName, mimeType });
  const fileId = begun && begun.fileId;
  if (!fileId) {
    throw new Error('创建文件失败');
  }

  try {
    const chunkSize = 32 * 1024;
    for (let offset = 0; offset < text.length; offset += chunkSize) {
      await plugin.appendTextFile({ fileId, text: text.slice(offset, offset + chunkSize) });
    }
    const finished = await plugin.finishFile({ fileId });
    return finished || {};
  } catch (error) {
    try {
      await plugin.abortFile({ fileId });
    } catch (ignored) {
      // 忽略清理失败
    }
    throw error;
  }
};

const escapeCsv = (value) => {
  if (value === null || value === undefined || Number.isNaN(value)) return '';
  const text = String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export const exportCsv = async (cache) => {
  const days = cache && Array.isArray(cache.days) ? cache.days : [];
  const header = CSV_COLUMNS.map(([, label]) => escapeCsv(label)).join(',');
  const rows = days.map((day) => CSV_COLUMNS.map(([key]) => escapeCsv(day[key])).join(','));

  const content = [header, ...rows].join('\r\n');
  return writeTextFile(`roche-health-${stamp()}.csv`, 'text/csv', content);
};

export const exportJson = async (cache) => {
  const payload = {
    source: 'roche-health',
    exportedAt: new Date().toISOString(),
    fetchedAt: cache && cache.fetchedAt ? cache.fetchedAt : null,
    restingHeartRate: cache ? cache.restingHeartRate : null,
    days: cache && Array.isArray(cache.days) ? cache.days : []
  };

  return writeTextFile(
    `roche-health-${stamp()}.json`,
    'application/json',
    JSON.stringify(payload, null, 2)
  );
};
