import { icon } from '../icons.js';
import { ring } from '../charts.js';
import { fmtBpm, fmtTime } from '../format.js';
import { todayRow } from '../derive.js';

const signalBars = (rssi) => {
  const strength = typeof rssi === 'number' ? Math.max(0, Math.min(4, Math.round((rssi + 100) / 17))) : 0;
  let html = '<span class="rh-signal" aria-hidden="true">';
  for (let index = 0; index < 4; index += 1) {
    html += `<i class="${index < strength ? 'is-on' : ''}" style="height:${4 + index * 3}px"></i>`;
  }
  return `${html}</span>`;
};

const phaseLabel = (ble) => {
  switch (ble.phase) {
    case 'scanning':
      return '正在扫描';
    case 'connecting':
      return '正在连接';
    case 'connected':
      return '已连接';
    case 'reconnecting':
      return '重连中';
    case 'error':
      return '异常';
    default:
      return ble.connected ? '已连接' : '未连接';
  }
};

const zoneOf = (bpm) => {
  if (!bpm || bpm <= 0) return '';
  if (bpm < 90) return '静息区间';
  if (bpm < 130) return '燃脂区间';
  return '有氧区间';
};

const deviceList = (ble) => {
  if (!ble.devices.length) {
    return `<div class="rh-empty">${ble.phase === 'scanning' ? '正在寻找心率广播设备…' : '还没有发现设备'}</div>`;
  }

  return ble.devices
    .map(
      (device) => `
      <button class="rh-device" data-act="ble-connect" data-address="${device.address}" data-name="${device.name || ''}">
        <span class="rh-device-ico">${icon('bluetooth', { size: 18 })}</span>
        <span class="rh-device-main">
          <span class="rh-device-name">${device.name || '未命名设备'}</span>
          <span class="rh-device-addr">${device.address}</span>
        </span>
        ${signalBars(device.rssi)}
        <span class="rh-device-go">${icon('chevronRight', { size: 16 })}</span>
      </button>`
    )
    .join('');
};

export const renderLive = ({ ble, cache }) => {
  const row = todayRow(cache);
  const historyAvg = row && typeof row.heartAvg === 'number' ? row.heartAvg : null;
  const live = ble.connected && ble.bpm > 0;
  const value = live ? ble.bpm : null;

  const back = `<button class="rh-back" data-act="back" aria-label="返回">${icon('chevronLeft', { size: 20 })}<span>概览</span></button>`;

  const statusChip = ble.available
    ? `<span class="rh-chip ${ble.connected ? 'is-on' : ble.phase === 'error' ? 'is-off' : ''}"><i></i>${phaseLabel(ble)}</span>`
    : `<span class="rh-chip is-off"><i></i>不支持</span>`;

  if (!ble.checked) {
    return `
      <div class="rh-view">
        <div class="rh-top">${back}${statusChip}</div>
        <div class="rh-card"><div class="rh-empty">正在检测蓝牙能力…</div></div>
      </div>
    `;
  }

  if (!ble.available) {
    return `
      <div class="rh-view">
        <div class="rh-top">${back}${statusChip}</div>
        <div class="rh-card">
          <div class="rh-row-title">需要更新 Roche</div>
          <div class="rh-row-desc">
            当前安装的 Roche 还没有蓝牙心率模块。安装带 BLE 的新版 APK 后，这里可以直接连手环读取实时心率。
            下面仍然显示 Health Connect 里的历史心率。
          </div>
          <div class="rh-history">今日心率均值 <b>${fmtBpm(historyAvg)}</b> bpm</div>
        </div>
      </div>
    `;
  }

  const heroRing = ring({
    value: value,
    min: 45,
    max: 170,
    size: 196,
    stroke: 12,
    caption: live ? zoneOf(value) : '等待连接',
    unit: 'bpm',
    tone: 'heart'
  });

  const controls = ble.connected
    ? `<button class="rh-btn" data-act="ble-disconnect">${icon('power', { size: 16 })}<span>断开连接</span></button>`
    : ble.phase === 'scanning'
      ? `<button class="rh-btn" data-act="ble-stop-scan">${icon('close', { size: 16 })}<span>停止扫描</span></button>`
      : `<button class="rh-btn rh-btn-primary" data-act="ble-scan">${icon('scan', { size: 16 })}<span>扫描手环</span></button>`;

  return `
    <div class="rh-view rh-live">
      <div class="rh-top">${back}${statusChip}</div>

      <div class="rh-card rh-live-hero">
        <div class="rh-live-ring-wrap">
          ${heroRing}
          <div class="rh-live-bpm" hidden></div>
        </div>
        <div class="rh-live-meta">
          <div class="rh-live-device">${ble.connected ? (ble.deviceName || '心率设备') : '未连接设备'}</div>
          <div class="rh-live-sub">${
            live
              ? `${ble.contact ? '接触良好' : '未检测到皮肤接触'} · ${fmtTime(ble.lastTs)}`
              : historyAvg
                ? `HC 今日均值 ${fmtBpm(historyAvg)} bpm`
                : '连上手环后这里显示实时心率'
          }</div>
          <div class="rh-live-actions">${controls}</div>
        </div>
      </div>

      ${ble.message ? `<div class="rh-card rh-live-msg">${ble.message}</div>` : ''}

      <div class="rh-card">
        <div class="rh-section-title">附近的设备</div>
        <div class="rh-devices">${deviceList(ble)}</div>
        ${
          ble.phase === 'scanning'
            ? '<div class="rh-note">扫描只保留 15 秒，找到手环后点一下即可连接。</div>'
            : '<div class="rh-note">只搜索开启了「心率广播」的手环/手表。</div>'
        }
      </div>

      <div class="rh-card">
        <div class="rh-section-title">手环没有出现在列表里？</div>
        <div class="rh-guide">
          <div class="rh-guide-step"><i>1</i><span>在手环上进入「设置」</span></div>
          <div class="rh-guide-step"><i>2</i><span>找到「心率广播」并打勾开启</span></div>
          <div class="rh-guide-step"><i>3</i><span>回到这里重新点「扫描手环」</span></div>
        </div>
        <div class="rh-note">开启广播后手环会持续测量心率，耗电会比平时快一些；不用时记得关掉。</div>
      </div>
    </div>
  `;
};

/** 局部刷新 BPM，避免整页重渲染导致数字闪烁 */
export const applyLiveBpm = (root, ble) => {
  if (!root) return;

  const valueEl = root.querySelector('.rh-ring-value');
  if (valueEl && ble.connected && ble.bpm > 0) {
    valueEl.innerHTML = `${ble.bpm}<span>bpm</span>`;
  }

  const captionEl = root.querySelector('.rh-ring-caption');
  if (captionEl) {
    captionEl.textContent = ble.connected ? zoneOf(ble.bpm) : '等待连接';
  }

  const subEl = root.querySelector('.rh-live-sub');
  if (subEl && ble.connected) {
    subEl.textContent = `${ble.contact ? '接触良好' : '未检测到皮肤接触'} · ${fmtTime(ble.lastTs)}`;
  }

  const deviceEl = root.querySelector('.rh-live-device');
  if (deviceEl && ble.connected) {
    deviceEl.textContent = ble.deviceName || '心率设备';
  }

  const arc = root.querySelector('.rh-ring-arc');
  if (arc && ble.connected && ble.bpm > 0) {
    const size = 196;
    const stroke = 12;
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const ratio = Math.max(0.02, Math.min(1, (ble.bpm - 45) / (170 - 45)));
    arc.setAttribute('stroke-dasharray', `${(circumference * ratio).toFixed(2)} ${(circumference - circumference * ratio).toFixed(2)}`);
  }
};
