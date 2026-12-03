import { fmtTime } from '../format.js';
import { icon } from '../icons.js';
import { INJECT_METRICS, DEFAULT_TEMPLATE, DEFAULT_REMIND, DEFAULT_COMMANDS } from '../store.js';
import { previewContext, REASON_TEXT } from '../chat.js';

const METRIC_LABEL = {
  steps: '步数',
  sleep: '睡眠',
  heart: '心率',
  resting: '静息心率',
  spo2: '血氧',
  weight: '体重'
};

const escapeHtml = (value) =>
  String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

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

export const renderSettings = ({ status, settings, cache, appVersion, ble }) => {
  const theme = settings.theme || 'dark';
  const injectConfig = settings.inject || {};
  const inject = !!injectConfig.enabled;
  const injectDetail = injectConfig.detail === 'detailed' ? 'detailed' : 'basic';
  const remind = settings.remind || DEFAULT_REMIND;
  const commands = settings.commands || DEFAULT_COMMANDS;
  const preview = previewContext({ cache, settings, ble });
  const probabilityPercent = Math.round(
    (typeof injectConfig.probability === 'number' ? injectConfig.probability : 1) * 100
  );
  const injectMetrics = Array.isArray(injectConfig.metrics) && injectConfig.metrics.length
    ? injectConfig.metrics
    : INJECT_METRICS.slice();
  const injectTemplate = injectConfig.template || DEFAULT_TEMPLATE;
  const dayCount = cache && Array.isArray(cache.days) ? cache.days.length : 0;
  const grantedCount = status && Array.isArray(status.granted) ? status.granted.length : 0;
  const totalCount = status && typeof status.total === 'number' && status.total > 0 ? status.total : 6;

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
          <div class="rh-row-value" style="font-size:12px">${grantedCount}/${totalCount}</div>
        </div>
        <div class="rh-perms">${permissionList(status && status.granted)}</div>
        <div class="rh-note">上面只列出常用 6 项；实际一次申请 ${totalCount} 项，含距离、卡路里、爬楼、HRV、体脂、血压、血糖、营养、饮水等，方便以后直接加卡片。</div>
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

        <div class="rh-sub">
          <div class="rh-sub-label">注入内容</div>
          <div class="rh-seg">
            <button class="rh-seg-item${injectDetail === 'basic' ? ' is-on' : ''}" data-act="inject-detail" data-value="basic">基本信息</button>
            <button class="rh-seg-item${injectDetail === 'detailed' ? ' is-on' : ''}" data-act="inject-detail" data-value="detailed">详细信息</button>
          </div>
          <div class="rh-note">${
            injectDetail === 'detailed'
              ? '详细信息会额外带上入睡/起床时间、深浅睡、清醒次数、午睡、距离、卡路里、HRV、血压、血糖等所有能读到的字段。'
              : '基本信息只带勾选的 6 项指标。'
          }</div>
        </div>

        <div class="rh-sub">
          <div class="rh-sub-label">每轮命中概率 <b class="rh-prob-value">${probabilityPercent}%</b></div>
          <input class="rh-range" type="range" min="0" max="100" step="5"
            value="${probabilityPercent}" data-act="inject-probability" />
          <div class="rh-note">每轮聊天按这个概率决定带不带健康上下文；0% 等于关闭。</div>
        </div>

        <div class="rh-sub">
          <div class="rh-sub-label">注入哪些指标</div>
          <div class="rh-perms">
            ${INJECT_METRICS.map((key) => {
              const on = injectMetrics.includes(key);
              return `<button class="rh-perm rh-perm-toggle${on ? ' is-on' : ''}" data-act="inject-metric" data-value="${key}">${METRIC_LABEL[key]}</button>`;
            }).join('')}
          </div>
          <div class="rh-note">未勾选的指标不会进入上下文，即使模板里写了对应占位符。</div>
        </div>

        <div class="rh-sub">
          <div class="rh-sub-label">提示词模板</div>
          <textarea class="rh-template" rows="8" spellcheck="false" data-act="inject-template">${escapeHtml(
            injectTemplate
          )}</textarea>
          <div class="rh-note">
            可用占位符：{date} {steps} {sleep} {heart} {resting} {spo2} {weight} {source}，详细信息模式还会补 {sleepRange} {deep} {light} {awakeCount} {naps} {distance} {calories} {hrv} 等。某项没有数据时，包含它的那一行会自动隐藏。
          </div>
          <div class="rh-actions">
            <button class="rh-btn" data-act="inject-reset">恢复默认模板</button>
          </div>
        </div>

        <div class="rh-sub">
          <div class="rh-sub-label">本轮会注入什么</div>
          <pre class="rh-preview">${
            preview.reason === 'ok'
              ? escapeHtml(preview.text)
              : escapeHtml(REASON_TEXT[preview.reason] || '当前不会注入')
          }</pre>
          <div class="rh-note">未勾选的指标会让对应整行消失，不是变成空值；删掉模板里的占位符只会让那行变成固定文案。</div>
        </div>

        <div class="rh-note">最后读取：${fmtTime(cache && cache.fetchedAt)}；数据超过 6 小时后不再注入，避免角色用到过时信息。</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">角色能力</div>
        <div class="rh-row" style="border-bottom:0;padding:0">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">代订闹钟</div>
              <div class="rh-row-desc">角色说「7 点叫我」时会真的写进系统闹钟</div>
            </div>
          </div>
          <button class="rh-switch${commands.alarm ? ' is-on' : ''}" data-act="command-alarm"><i></i></button>
        </div>
        <div class="rh-row" style="border-bottom:0;padding:0;margin-top:14px">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">写日程</div>
              <div class="rh-row-desc">角色提到具体时间安排时写入系统日历</div>
            </div>
          </div>
          <button class="rh-switch${commands.calendar ? ' is-on' : ''}" data-act="command-calendar"><i></i></button>
        </div>
        <div class="rh-note">关闭后角色仍会正常回复，只是不会再真的去设闹钟或写日历。</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">经期提醒</div>
        <div class="rh-row" style="border-bottom:0;padding:0">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">本地通知</div>
              <div class="rh-row-desc">打开 App 时检查，临近预测日期弹一条</div>
            </div>
          </div>
          <button class="rh-switch${remind.notify ? ' is-on' : ''}" data-act="remind-notify"><i></i></button>
        </div>
        <div class="rh-row" style="border-bottom:0;padding:0;margin-top:14px">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">写入系统日历</div>
              <div class="rh-row-desc">提前一天与当天各一条日历提醒</div>
            </div>
          </div>
          <button class="rh-switch${remind.calendar ? ' is-on' : ''}" data-act="remind-calendar"><i></i></button>
        </div>
        <div class="rh-note">两个开关都可以单独关掉，关掉后不会产生任何通知或日历事件。</div>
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
