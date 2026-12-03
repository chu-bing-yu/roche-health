import { fmtTime } from '../format.js';
import { icon } from '../icons.js';

const PERMISSION_LABEL = {
  READ_STEPS: '步数',
  READ_SLEEP: '睡眠',
  READ_HEART_RATE: '心率',
  READ_RESTING_HEART_RATE: '静息心率',
  READ_OXYGEN_SATURATION: '血氧',
  READ_WEIGHT: '体重'
};

const permissionList = (granted) => {
  const list = Array.isArray(granted) ? granted : [];
  return Object.keys(PERMISSION_LABEL)
    .map((key) => {
      const on = list.some((item) => String(item).includes(key));
      return `<span class="rh-perm${on ? ' is-on' : ''}">${PERMISSION_LABEL[key]}</span>`;
    })
    .join('');
};

const statusText = (status) => {
  if (!status) return '正在检测…';
  if (!status.available) {
    if (status.sdkStatus === 'provider_update_required') return '需要更新 Health Connect';
    if (status.sdkStatus === 'unavailable') return 'Health Connect 不可用';
    return '原生桥未安装（需要更新 Roche APK）';
  }
  if (!status.allGranted) return '部分指标尚未授权';
  return '已授权全部指标';
};

export const renderSettings = ({ status, settings, cache, appVersion }) => {
  const theme = settings.theme || 'dark';
  const inject = !!settings.inject;
  const dayCount = cache && Array.isArray(cache.days) ? cache.days.length : 0;

  return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">设置</div>
          <div class="rh-date">Roche 健康 v${appVersion}</div>
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">外观</div>
        <div class="rh-segment">
          <button data-act="theme" data-value="dark" class="${theme === 'dark' ? 'is-active' : ''}">深色</button>
          <button data-act="theme" data-value="light" class="${theme === 'light' ? 'is-active' : ''}">浅色</button>
          <button data-act="theme" data-value="system" class="${theme === 'system' ? 'is-active' : ''}">跟随系统</button>
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">健康数据权限</div>
        <div class="rh-row" style="border-bottom:0;padding-top:4px">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon('heart', { size: 16 })}</span>
            <div>
              <div class="rh-row-title">Health Connect</div>
              <div class="rh-row-desc">${statusText(status)}</div>
            </div>
          </div>
          <div class="rh-row-value" style="font-size:12px">${status && status.granted ? status.granted.length : 0}/6</div>
        </div>
        <div class="rh-perms">${permissionList(status && status.granted)}</div>
        <div class="rh-actions">
          <button class="rh-btn rh-btn-primary" data-act="grant">请求授权</button>
          <button class="rh-btn" data-act="open-hc">打开 Health Connect</button>
        </div>
        <div class="rh-note">数据由「健康数据共享」读取，只在手机本地处理，不上传任何服务器。</div>
      </div>

      <div class="rh-card">
        <div class="rh-row" style="border-bottom:0;padding:0">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon('trends', { size: 16 })}</span>
            <div>
              <div class="rh-row-title">注入主聊天</div>
              <div class="rh-row-desc">开启后角色能读到今日健康概况</div>
            </div>
          </div>
          <button class="rh-switch${inject ? ' is-on' : ''}" data-act="toggle-inject"><i></i></button>
        </div>
        <div class="rh-note">最后读取：${fmtTime(cache && cache.fetchedAt)}；数据超过 6 小时后不再注入，避免角色用到过时信息。</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">数据</div>
        <div class="rh-row" style="padding-top:4px">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon('records', { size: 16 })}</span>
            <div>
              <div class="rh-row-title">本地缓存</div>
              <div class="rh-row-desc">最近 ${dayCount} 天的日汇总</div>
            </div>
          </div>
          <button class="rh-btn" data-act="refresh">刷新</button>
        </div>
        <div class="rh-row" style="border-bottom:0">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon('close', { size: 16 })}</span>
            <div>
              <div class="rh-row-title">清空缓存</div>
              <div class="rh-row-desc">不会删除 Health Connect 里的原始数据</div>
            </div>
          </div>
          <button class="rh-btn" data-act="clear-cache">清空</button>
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-note">
          健康数据来自系统「健康数据共享」（Health Connect）。
          若某项显示为「未授权」，请点击「请求授权」或在系统设置中勾选对应指标。
          <br />Roche 健康 v${appVersion}
        </div>
        <div class="rh-actions">
          <button class="rh-btn" data-act="close-app">${icon('power', { size: 14 })}<span>退出健康 App</span></button>
        </div>
      </div>
    </div>
  `;
};
