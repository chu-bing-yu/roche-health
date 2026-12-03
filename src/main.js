import { css } from './style.js';
import { icon } from './icons.js';
import * as bridge from './bridge.js';
import {
  loadSettings,
  saveSettings,
  loadCache,
  saveCache,
  clearCache,
  DEFAULT_SETTINGS,
  DEFAULT_TEMPLATE
} from './store.js';
import { renderOverview, applyOverviewBpm } from './views/overview.js';
import { currentMonth, shiftMonth } from './views/calendar.js';
import { renderTrends } from './views/trends.js';
import { renderRecords } from './views/records.js';
import { renderSettings } from './views/settings.js';
import { renderLive, applyLiveBpm } from './views/live.js';
import { renderDetail } from './views/detail.js';
import { buildContext } from './chat.js';
import { exportCsv, exportJson } from './exporter.js';
import * as bleBridge from './ble.js';
import * as periodStore from './period.js';
import {
  configure as configureCommands,
  setRoche as setCommandRoche,
  noteConversation,
  startCommandBridge,
  stopCommandBridge
} from './commandBridge.js';
import { todayKey } from './format.js';

const ROOT = 'roche-plugin-roche-health';
const VERSION = typeof __VERSION__ === 'string' ? __VERSION__ : '0.0.0';

/** 静态规则：教角色写隐藏标记（不占用每轮注入的概率名额） */
const COMMAND_PROMPT = [
  '【可执行的隐藏指令】',
  '当用户明确要求你定闹钟或安排日程时，除了正常回复，在回复最后单独加一行 HTML 注释（聊天界面不会显示）：',
  '定闹钟：<!-- rh:alarm:07:00|起床 -->',
  '写日程：<!-- rh:calendar:2026-12-05 09:00|项目评审|30 -->（第三段是提前多少分钟提醒，可省略）',
  '只在用户确实提出这类要求时使用，一次最多一条，不要在正文里解释这些注释。'
].join('\n');
const TICK_INTERVAL = 60 * 1000;
const STALE_AFTER = 5 * 60 * 1000;

const DOCK = [
  { id: 'overview', label: '概览', icon: 'overview' },
  { id: 'trends', label: '趋势', icon: 'trends' },
  { id: 'records', label: '记录', icon: 'records' },
  { id: 'settings', label: '设置', icon: 'settings' }
];

const state = {
  container: null,
  roche: null,
  root: null,
  view: 'overview',
  metric: 'steps',
  range: 7,
  date: '',
  calendarMonth: currentMonth(),
  detail: '',
  period: { records: [], notify: null, scheduled: null },
  periodForm: false,
  periodDraft: { date: '', days: 5 },
  lastError: '',
  settings: { ...DEFAULT_SETTINGS },
  status: null,
  cache: null,
  loading: false,
  error: '',
  timer: null,
  onClick: null,
  onInput: null,
  onVisible: null,
  onSchemeChange: null,
  unsubscribeBle: null,
  ble: {
    available: false,
    checked: false,
    supported: false,
    enabled: false,
    connected: false,
    deviceName: '',
    address: '',
    bpm: -1,
    lastTs: 0,
    contact: false,
    phase: 'idle',
    message: '',
    devices: []
  }
};

const resolveTheme = (preference) => {
  if (preference === 'system') {
    const query = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;
    return query && query.matches ? 'light' : 'dark';
  }
  return preference === 'light' ? 'light' : 'dark';
};

const normalizeCache = (result) => {
  const days = result && Array.isArray(result.days) ? result.days.slice() : [];
  return {
    fetchedAt: result && typeof result.fetchedAt === 'number' ? result.fetchedAt : Date.now(),
    granted: result && Array.isArray(result.granted) ? result.granted : [],
    restingHeartRate: result && typeof result.restingHeartRate === 'number' ? result.restingHeartRate : -1,
    days
  };
};

const latestDate = () => {
  if (state.cache && Array.isArray(state.cache.days) && state.cache.days.length) {
    return state.cache.days[state.cache.days.length - 1].date;
  }
  return todayKey();
};

const viewHtml = () => {
  if (state.view === 'live') {
    return renderLive({ ble: state.ble, cache: state.cache });
  }
  if (state.view === 'trends') {
    return renderTrends({ cache: state.cache, view: state });
  }
  if (state.view === 'records') {
    return renderRecords({ cache: state.cache, view: { ...state, date: state.date || latestDate() } });
  }
  if (state.view === 'settings') {
    return renderSettings({
      status: state.status,
      settings: state.settings,
      cache: state.cache,
      appVersion: VERSION,
      ble: state.ble
    });
  }
  return renderOverview({
    cache: state.cache,
    status: state.status,
    ble: state.ble,
    busy: state.loading
  });
};

const dockHtml = () => {
  if (state.view === 'live') return '';

  return `<nav class="rh-dock">${DOCK.map(
    (item) => `<button class="rh-dock-item${state.view === item.id ? ' is-active' : ''}" data-act="nav" data-value="${item.id}">
      <span class="rh-dock-ico">${icon(item.icon, { size: 18 })}</span>
      <span>${item.label}</span>
    </button>`
  ).join('')}</nav>`;
};

const render = (options = {}) => {
  const animate = options.animate === true;
  if (!state.root) return;

  state.root.dataset.theme = resolveTheme(state.settings.theme);

  const app = state.root.querySelector('.rh-app');
  if (!app) return;

  const banner = !state.status
    ? ''
    : !state.status.available
      ? `<div class="rh-card rh-banner">${
          state.status.sdkStatus === 'provider_update_required'
            ? 'Health Connect 需要更新后才能读取数据'
            : '当前 Roche 未包含健康原生桥，更新到最新 APK 后即可读取'
        }</div>`
      : '';

  const prevMain = app.querySelector('.rh-main');
  const prevScroll = prevMain ? prevMain.scrollTop : 0;

  app.innerHTML = `
    <main class="rh-main">${banner}${viewHtml()}</main>
    ${dockHtml()}
    ${renderDetail({ type: state.detail, cache: state.cache, ble: state.ble })}
  `;

  const nextMain = app.querySelector('.rh-main');
  if (nextMain) {
    nextMain.scrollTop = animate ? 0 : prevScroll;
  }

  const view = app.querySelector('.rh-view');
  if (view && animate) {
    view.classList.add('is-animating');
  }
};

const toast = (message) => {
  if (!state.root) return;
  const node = document.createElement('div');
  node.className = 'rh-toast';
  node.textContent = message;
  state.root.appendChild(node);
  setTimeout(() => {
    if (node.parentNode) node.parentNode.removeChild(node);
  }, 2400);
};

const refresh = async () => {
  if (state.loading) return;
  if (!state.status || !state.status.available) return;

  state.loading = true;
  render();

  try {
    const result = await bridge.readDaily(30);
    state.cache = normalizeCache(result);
    await saveCache(state.roche, state.cache);
    state.error = '';
    if (!state.date) state.date = latestDate();
  } catch (error) {
    state.error = error && error.message ? error.message : '读取失败';
    // 失败保留旧缓存，只提示，不清屏
    toast(state.error);
  } finally {
    state.loading = false;
    render();
  }
};

const patchBle = (patch) => {
  state.ble = { ...state.ble, ...patch };
};

const refreshBleState = async () => {
  try {
    const result = await bleBridge.getBleState();
    patchBle({
      available: true,
      checked: true,
      supported: !!result.supported,
      enabled: !!result.enabled,
      connected: !!result.connected,
      deviceName: result.deviceName || '',
      address: result.address || '',
      bpm: typeof result.bpm === 'number' ? result.bpm : -1,
      lastTs: typeof result.lastTs === 'number' ? result.lastTs : 0,
      contact: !!result.contact,
      phase: result.connected ? 'connected' : state.ble.phase === 'scanning' ? 'scanning' : 'idle'
    });
  } catch (error) {
    patchBle({ available: false, checked: true });
  }

  return state.ble;
};

const onBleDevices = (payload) => {
  const devices = Array.isArray(payload.devices) ? payload.devices : [];
  patchBle({ devices });
  if (state.view === 'live') render();
};

const onBleState = (payload) => {
  const phase = payload.state || 'idle';

  patchBle({
    phase,
    connected: !!payload.connected,
    deviceName: payload.deviceName || state.ble.deviceName,
    address: payload.address || state.ble.address,
    message: payload.message || '',
    bpm: payload.connected ? state.ble.bpm : -1
  });

  if (phase === 'connected') {
    patchBle({ devices: [] });
  }

  if (state.view === 'live' || phase === 'connected' || phase === 'disconnected') {
    render();
  }
};

const onBleSample = (payload) => {
  patchBle({
    bpm: typeof payload.bpm === 'number' ? payload.bpm : -1,
    lastTs: typeof payload.ts === 'number' ? payload.ts : Date.now(),
    contact: !!payload.contact,
    connected: true,
    phase: 'connected'
  });

  if (state.view === 'live') {
    applyLiveBpm(state.root, state.ble);
    return;
  }

  if (state.view === 'overview') {
    applyOverviewBpm(state.root, state.ble);
  }
};

const scrollTop = () => {
  const main = state.root && state.root.querySelector('.rh-main');
  if (main) main.scrollTop = 0;
};

let saveTimer = null;

const scheduleSave = () => {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    saveSettings(state.roche, state.settings);
  }, 400);
};

const onInput = (event) => {
  const el = event.target;
  if (!el || !el.dataset) return;

  const act = el.dataset.act;

  if (act === 'inject-probability') {
    const percent = Number(el.value) || 0;
    state.settings.inject.probability = percent / 100;

    const holder = el.parentElement;
    const label = holder ? holder.querySelector('.rh-prob-value') : null;
    if (label) label.textContent = `${percent}%`;

    scheduleSave();
    return;
  }

  if (act === 'inject-template') {
    state.settings.inject.template = el.value;
    scheduleSave();
  }

  if (act === 'period-date') {
    state.periodDraft = { ...state.periodDraft, date: el.value };
    return;
  }

  if (act === 'period-days') {
    const days = Number(el.value);
    state.periodDraft = {
      ...state.periodDraft,
      days: Number.isFinite(days) && days > 0 ? Math.min(15, Math.round(days)) : 5
    };
  }
};

const tick = async () => {
  if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;

  if (!state.status || !state.status.available) {
    state.status = await bridge.probe();
    render();
  }

  if (!state.status || !state.status.available) return;

  const fetchedAt = state.cache && state.cache.fetchedAt ? state.cache.fetchedAt : 0;
  if (Date.now() - fetchedAt < STALE_AFTER) return;

  await refresh();
};

const getLocalNotifications = () => {
  const cap = typeof window !== 'undefined' ? window.Capacitor : null;
  if (!cap || !cap.Plugins) return null;

  const plugin = cap.Plugins.LocalNotifications;
  return plugin && typeof plugin.schedule === 'function' ? plugin : null;
};

const notifyPeriod = async (stats) => {
  const plugin = getLocalNotifications();
  if (!plugin) return false;

  try {
    if (typeof plugin.checkPermissions === 'function') {
      const current = await plugin.checkPermissions();
      if (!current || current.display !== 'granted') {
        const asked = await plugin.requestPermissions();
        if (!asked || asked.display !== 'granted') return false;
      }
    }

    await plugin.schedule({
      notifications: [
        {
          id: 4201,
          title: periodStore.REMIND_TEXT.title,
          body: periodStore.remindBody(stats),
          schedule: { at: new Date(Date.now() + 1500) }
        }
      ]
    });

    return true;
  } catch (error) {
    return false;
  }
};

const schedulePeriodCalendar = async (stats) => {
  const scheduled = state.period.scheduled;
  if (scheduled && scheduled.cycleStart === stats.nextStart) return false;

  const begin = new Date(`${stats.nextStart}T09:00:00`).getTime();
  if (!Number.isFinite(begin) || begin <= 0) return false;

  const result = await bridge
    .addCalendarEvent({
      title: '经期预计开始',
      begin,
      end: begin + 30 * 60 * 1000,
      description: 'Roche 健康根据经期记录预测',
      reminderMinutes: 1440
    })
    .catch(() => null);

  if (!result || !result.ok) return false;

  state.period.scheduled = { cycleStart: stats.nextStart, at: Date.now() };
  await periodStore.savePeriod(state.roche, state.period);

  return true;
};

const maybeRemindPeriod = async (force = false) => {
  const remind = state.settings.remind || {};
  if (!remind.notify && !remind.calendar) return;

  const stats = periodStore.periodStats(state.period.records);
  if (!stats.hasData) return;

  const today = periodStore.todayKeyOf();

  if (remind.notify && periodStore.shouldNotify(stats, state.period.notify, today)) {
    const done = await notifyPeriod(stats);
    if (done) {
      state.period.notify = { date: today, cycleStart: stats.nextStart };
      await periodStore.savePeriod(state.roche, state.period);
    }
  }

  const calendarWindow = stats.daysUntil !== null && stats.daysUntil <= 7 && stats.daysUntil >= -3;
  if (remind.calendar && (force || calendarWindow)) {
    await schedulePeriodCalendar(stats);
  }
};

const onClick = async (event) => {
  const target = event.target && event.target.closest ? event.target.closest('[data-act]') : null;
  if (!target || !state.root || !state.root.contains(target)) return;

  const act = target.dataset.act;
  const value = target.dataset.value;

  switch (act) {
    case 'close-app':
      try {
        if (state.roche && state.roche.ui && typeof state.roche.ui.closeApp === 'function') {
          state.roche.ui.closeApp();
          return;
        }
      } catch (error) {
        // 降级到提示
      }
      toast('当前宿主不支持关闭插件');
      return;

    case 'open-live':
      state.view = 'live';
      render({ animate: true });
      refreshBleState().then(() => render());
      return;

    case 'back':
      state.view = 'overview';
      render({ animate: true });
      scrollTop();
      return;

    case 'ble-scan':
      patchBle({ phase: 'scanning', devices: [], message: '' });
      if (state.view === 'live') render();
      try {
        await bleBridge.startScan();
      } catch (error) {
        patchBle({ phase: 'error', message: (error && error.message) || '扫描失败' });
        if (state.view === 'live') render();
      }
      return;

    case 'ble-stop-scan':
      try {
        await bleBridge.stopScan();
      } catch (error) {
        // 忽略
      }
      patchBle({ phase: 'idle' });
      if (state.view === 'live') render();
      return;

    case 'ble-connect':
      patchBle({
        phase: 'connecting',
        deviceName: target.dataset.name || '',
        address: target.dataset.address || '',
        message: ''
      });
      if (state.view === 'live') render();
      try {
        await bleBridge.connect(target.dataset.address, target.dataset.name);
      } catch (error) {
        patchBle({ phase: 'error', message: (error && error.message) || '连接失败' });
        if (state.view === 'live') render();
      }
      return;

    case 'ble-disconnect':
      try {
        await bleBridge.disconnect();
      } catch (error) {
        // 忽略
      }
      patchBle({ phase: 'idle', connected: false, bpm: -1, message: '' });
      if (state.view === 'live') render();
      return;

    case 'nav':
      if (state.view === value) return;
      state.view = value;
      render({ animate: true });
      scrollTop();
      return;

    case 'refresh':
      if (!state.status || !state.status.available) {
        toast('还没有可用的健康原生桥');
        return;
      }
      await refresh();
      return;

    case 'detail':
      state.detail = value || '';
      render();
      return;

    case 'close-detail':
      state.detail = '';
      render();
      return;

    case 'inject-detail':
      state.settings.inject.detail = value === 'detailed' ? 'detailed' : 'basic';
      await saveSettings(state.roche, state.settings);
      render();
      return;

    case 'command-alarm':
      state.settings.commands.alarm = !state.settings.commands.alarm;
      await saveSettings(state.roche, state.settings);
      render();
      toast(state.settings.commands.alarm ? '角色可以代订闹钟了' : '已关闭代订闹钟');
      return;

    case 'command-calendar':
      state.settings.commands.calendar = !state.settings.commands.calendar;
      await saveSettings(state.roche, state.settings);
      render();
      toast(state.settings.commands.calendar ? '角色可以写日程了' : '已关闭写日程');
      return;

    case 'remind-notify':
      state.settings.remind.notify = !state.settings.remind.notify;
      await saveSettings(state.roche, state.settings);
      render();
      toast(state.settings.remind.notify ? '已开启本地通知' : '已关闭本地通知');
      return;

    case 'remind-calendar':
      state.settings.remind.calendar = !state.settings.remind.calendar;
      await saveSettings(state.roche, state.settings);
      render();

      if (state.settings.remind.calendar) {
        // 想静默写入就得先拿日历权限，否则每次都会弹系统界面
        bridge.requestCalendarPermission().catch(() => {});
        toast('已开启日历提醒');
      } else {
        toast('已关闭日历提醒');
      }
      return;

    case 'period-form':
      state.periodForm = !state.periodForm;
      if (state.periodForm && !state.periodDraft.date) {
        state.periodDraft = { date: periodStore.todayKeyOf(), days: 5 };
      }
      render();
      return;

    case 'period-save': {
      const draft = state.periodDraft || {};
      const startDate = periodStore.parseKey(draft.date);

      if (!startDate) {
        toast('请选择有效的开始日期');
        return;
      }

      // 经期开始日不可能是未来，填未来会把预测顶到 40 多天后
      if (draft.date > periodStore.todayKeyOf()) {
        toast('开始日期不能晚于今天');
        return;
      }

      const days = Number(draft.days);
      const record = {
        startDate: draft.date,
        days: Number.isFinite(days) && days > 0 ? Math.min(15, Math.round(days)) : 5
      };

      state.period.records = periodStore.upsertRecord(state.period.records, record);
      state.period.scheduled = null;
      await periodStore.savePeriod(state.roche, state.period);
      state.periodForm = false;
      render();
      toast('已记录');
      maybeRemindPeriod(true);
      return;
    }

    case 'period-delete': {
      const list = state.period.records || [];
      if (!list.length) return;

      const last = list[list.length - 1];
      state.period.records = periodStore.removeRecord(list, last.startDate);
      state.period.scheduled = null;
      state.period.notify = null;
      await periodStore.savePeriod(state.roche, state.period);
      render();
      toast('已删除最近一条');
      return;
    }

    case 'metric':
      state.metric = value;
      render();
      return;

    case 'range':
      state.range = Number(value) === 30 ? 30 : 7;
      render();
      return;

    case 'date':
      state.date = value;
      render();
      return;

    case 'theme':
      state.settings.theme = value;
      await saveSettings(state.roche, state.settings);
      render();
      return;

    case 'toggle-inject':
      state.settings.inject.enabled = !state.settings.inject.enabled;
      await saveSettings(state.roche, state.settings);
      render();
      toast(state.settings.inject.enabled ? '已开启健康概况注入' : '已关闭注入');
      return;

    case 'inject-metric': {
      const list = Array.isArray(state.settings.inject.metrics) ? state.settings.inject.metrics.slice() : [];
      const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
      state.settings.inject.metrics = next;
      await saveSettings(state.roche, state.settings);
      render();
      return;
    }

    case 'inject-reset':
      state.settings.inject.template = DEFAULT_TEMPLATE;
      await saveSettings(state.roche, state.settings);
      render();
      toast('已恢复默认模板');
      return;

    case 'pick-date':
      state.date = value;
      render();
      return;

    case 'cal-prev':
      state.calendarMonth = shiftMonth(state.calendarMonth, -1);
      render();
      return;

    case 'cal-next':
      state.calendarMonth = shiftMonth(state.calendarMonth, 1);
      render();
      return;

    case 'grant':
      try {
        await bridge.requestHealthPermissions();
        state.status = await bridge.probe();
        toast(state.status.allGranted ? '已获得全部授权' : '授权已更新');
        if (state.status.allGranted) await refresh();
        else render();
      } catch (error) {
        toast(error && error.message ? error.message : '请求授权失败');
      }
      return;

    case 'open-hc':
      try {
        await bridge.openHealthSettings();
      } catch (error) {
        toast('当前设备无法打开 Health Connect 设置');
      }
      return;

    case 'go-settings':
      state.view = 'settings';
      render();
      scrollTop();
      return;

    case 'clear-cache':
      await clearCache(state.roche);
      state.cache = null;
      state.date = '';
      render();
      toast('本地缓存已清空');
      return;

    case 'export-csv':
    case 'export-json':
      if (!state.cache || !state.cache.days.length) {
        toast('还没有可导出的数据');
        return;
      }
      try {
        const result = act === 'export-csv' ? await exportCsv(state.cache) : await exportJson(state.cache);
        toast(`已导出到 ${result.location || '下载目录'}`);
      } catch (error) {
        toast(error && error.message ? error.message : '导出失败');
      }
      return;

    default:
      return;
  }
};

const mount = async (container, roche) => {
  state.container = container;
  state.roche = roche;

  const root = document.createElement('div');
  root.className = ROOT;
  root.dataset.theme = resolveTheme(state.settings.theme);
  root.innerHTML = `<style>${css()}</style><div class="rh-app"></div>`;
  container.appendChild(root);
  state.root = root;

  state.onClick = onClick;
  root.addEventListener('click', state.onClick);

  state.onInput = onInput;
  root.addEventListener('input', state.onInput);

  if (window.matchMedia) {
    const query = window.matchMedia('(prefers-color-scheme: light)');
    state.onSchemeChange = () => {
      if (state.settings.theme === 'system') render();
    };
    if (query.addEventListener) query.addEventListener('change', state.onSchemeChange);
  }

  render();

  state.settings = await loadSettings(roche);

  const cached = await loadCache(roche);
  if (cached) {
    state.cache = cached;
    state.date = latestDate();
  }
  render();

  state.status = await bridge.probe();
  render();

  try {
    state.unsubscribeBle = await bleBridge.subscribe({
      onDevices: onBleDevices,
      onState: onBleState,
      onSample: onBleSample
    });
  } catch (error) {
    state.unsubscribeBle = null;
  }

  await refreshBleState();

  state.period = await periodStore.loadPeriod(state.roche);

  setCommandRoche(state.roche);
  configureCommands({
    runAlarm: (arg) => {
      if (!state.settings.commands || !state.settings.commands.alarm) {
        return Promise.resolve({ ok: false, reason: 'disabled' });
      }
      return bridge.setAlarm(arg.hour, arg.minute, arg.label);
    },
    runCalendar: (arg) => {
      if (!state.settings.commands || !state.settings.commands.calendar) {
        return Promise.resolve({ ok: false, reason: 'disabled' });
      }
      return bridge.addCalendarEvent({
        title: arg.title,
        begin: arg.begin,
        end: arg.begin + (arg.allDay ? 24 * 60 * 60 * 1000 : 60 * 60 * 1000),
        allDay: arg.allDay,
        reminderMinutes: arg.reminderMinutes,
        description: '由 Roche 健康根据聊天内容创建'
      });
    },
    toast
  });
  startCommandBridge();

  render();

  if (state.status.available && state.status.allGranted) {
    await refresh();
  }

  maybeRemindPeriod();

  if (state.timer) clearInterval(state.timer);
  state.timer = setInterval(tick, TICK_INTERVAL);

  state.onVisible = () => {
    if (document.visibilityState === 'visible') {
      tick();
    }
  };
  document.addEventListener('visibilitychange', state.onVisible);
};

const unmount = (container) => {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }

  if (window.matchMedia && state.onSchemeChange) {
    const query = window.matchMedia('(prefers-color-scheme: light)');
    if (query.removeEventListener) query.removeEventListener('change', state.onSchemeChange);
  }

  stopCommandBridge();

  if (state.unsubscribeBle) {
    try {
      state.unsubscribeBle();
    } catch (error) {
      // 忽略
    }
    state.unsubscribeBle = null;
  }

  if (state.onVisible) {
    document.removeEventListener('visibilitychange', state.onVisible);
    state.onVisible = null;
  }

  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }

  if (state.root && state.onClick) {
    state.root.removeEventListener('click', state.onClick);
  }

  if (state.root && state.onInput) {
    state.root.removeEventListener('input', state.onInput);
  }

  state.root = null;
  state.roche = null;
  state.container = null;
  state.onClick = null;
  state.onSchemeChange = null;

  if (container) container.replaceChildren();
};

const register = () => {
  if (!window.RochePlugin || typeof window.RochePlugin.register !== 'function') {
    console.warn('[roche-health] 未检测到 RochePlugin 运行时，插件未注册');
    return;
  }

  window.RochePlugin.register({
    id: 'roche-health',
    name: 'Roche 健康',
    version: VERSION,
    apps: [
      {
        id: 'roche-health-home',
        name: '健康',
        icon: 'heart',
        iconImage: '',
        mount,
        unmount
      }
    ],
    chat: {
      scope: { conversationTypes: ['direct', 'group'] },
      promptOnly: COMMAND_PROMPT,
      contextProvider: (ctx) => {
        try {
          noteConversation(ctx);
          return buildContext({ cache: state.cache, settings: state.settings, ble: state.ble });
        } catch (error) {
          return null;
        }
      }
    }
  });
};

register();
