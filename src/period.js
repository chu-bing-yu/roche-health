/**
 * 经期记录（纯本地）：Health Sync 不上传经期，所以这里全部由用户手动记录。
 * 只做四件事：存记录、算平均周期、预测下次、判断要不要提醒。
 */

const STORE_KEY = 'rh:period';

export const DEFAULT_CYCLE = 28;
export const DEFAULT_DAYS = 5;
const MIN_CYCLE = 21;
const MAX_CYCLE = 45;
const MAX_RECORDS = 60;

/** 提醒文案集中在这里，后续要改只动这一处 */
export const REMIND_TEXT = {
  title: '经期提醒',
  today: '预计今天经期开始，注意保暖和休息。',
  soon: (days) => `预计 ${days} 天后经期开始，记得提前准备。`,
  late: (days) => `经期已推迟 ${days} 天，可以留意一下身体状态。`
};

export const keyOf = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export const parseKey = (key) => {
  const parts = String(key || '').split('-').map(Number);
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const todayKeyOf = () => keyOf(new Date());

const daysBetween = (fromKey, toKey) => {
  const from = parseKey(fromKey);
  const to = parseKey(toKey);
  if (!from || !to) return null;
  return Math.round((to.getTime() - from.getTime()) / 86400000);
};

const emptyState = () => ({ records: [], notify: null, scheduled: null });

export const loadPeriod = async (roche) => {
  try {
    const saved = await roche.storage.get(STORE_KEY);
    if (!saved || typeof saved !== 'object' || !Array.isArray(saved.records)) return emptyState();

    return {
      records: saved.records
        .filter((item) => item && parseKey(item.startDate))
        .map((item) => ({
          startDate: item.startDate,
          days: typeof item.days === 'number' && item.days > 0 ? Math.min(15, Math.round(item.days)) : DEFAULT_DAYS
        }))
        .sort((a, b) => a.startDate.localeCompare(b.startDate)),
      notify: saved.notify || null,
      scheduled: saved.scheduled || null
    };
  } catch (error) {
    return emptyState();
  }
};

export const savePeriod = async (roche, state) => {
  const next = {
    records: (state.records || []).slice(-MAX_RECORDS),
    notify: state.notify || null,
    scheduled: state.scheduled || null
  };

  try {
    await roche.storage.set(STORE_KEY, next);
    return true;
  } catch (error) {
    return false;
  }
};

export const upsertRecord = (records, record) => {
  const list = (records || []).filter((item) => item.startDate !== record.startDate);
  list.push(record);
  return list.sort((a, b) => a.startDate.localeCompare(b.startDate));
};

export const removeRecord = (records, startDate) =>
  (records || []).filter((item) => item.startDate !== startDate);

/** 平均周期：相邻记录间隔求均值，夹在 21–45，数据不足用 28 */
export const periodStats = (records) => {
  const list = (records || []).slice().sort((a, b) => a.startDate.localeCompare(b.startDate));

  if (!list.length) {
    return {
      hasData: false,
      avgCycle: DEFAULT_CYCLE,
      lastStart: '',
      lastDays: DEFAULT_DAYS,
      nextStart: '',
      daysUntil: null,
      phase: 'none'
    };
  }

  const last = list[list.length - 1];
  const gaps = [];

  for (let index = 1; index < list.length; index += 1) {
    const gap = daysBetween(list[index - 1].startDate, list[index].startDate);
    if (gap && gap >= MIN_CYCLE && gap <= MAX_CYCLE) gaps.push(gap);
  }

  const recent = gaps.slice(-6);
  const avgCycle = recent.length
    ? Math.round(recent.reduce((sum, gap) => sum + gap, 0) / recent.length)
    : DEFAULT_CYCLE;

  const nextDate = parseKey(last.startDate);
  let nextStart = '';
  let daysUntil = null;

  if (nextDate) {
    nextDate.setDate(nextDate.getDate() + avgCycle);
    nextStart = keyOf(nextDate);
    daysUntil = daysBetween(todayKeyOf(), nextStart);
  }

  let phase = 'normal';
  if (daysUntil === null) phase = 'none';
  else if (daysUntil < 0) phase = 'late';
  else if (daysUntil <= 3) phase = 'soon';

  return {
    hasData: true,
    avgCycle,
    lastStart: last.startDate,
    lastDays: last.days,
    nextStart,
    daysUntil,
    phase
  };
};

/** 距预测 0–3 天且当天没提醒过才提醒 */
export const shouldNotify = (stats, notify, today) => {
  if (!stats || !stats.hasData) return false;
  if (stats.daysUntil === null || stats.daysUntil < 0 || stats.daysUntil > 3) return false;
  if (notify && notify.date === today && notify.cycleStart === stats.nextStart) return false;
  return true;
};

export const remindBody = (stats) => {
  if (!stats || stats.daysUntil === null) return REMIND_TEXT.today;
  if (stats.daysUntil <= 0) return REMIND_TEXT.today;
  return REMIND_TEXT.soon(stats.daysUntil);
};
