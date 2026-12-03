/**
 * 无头 Edge 冒烟：真实坐标点按 + 命中测试
 * 覆盖：四屏切换、指标胶囊、7/30 天、主题切换、注入开关、chat.contextProvider
 * 运行：node build.mjs && node tests/e2e.mjs
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';

const ROOT = resolve('.');
const EDGE = process.env.EDGE_PATH || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const HTTP_PORT = 8300 + Math.floor(Math.random() * 300);
const CDP_PORT = 9500 + Math.floor(Math.random() * 300);
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json'
};

const results = [];

function check(name, ok, detail) {
  results.push({ name, ok: !!ok, detail: detail === undefined ? '' : String(detail) });
  console.log(`${ok ? 'PASS  ' : 'FAIL  '}${name}${detail === undefined ? '' : `  -> ${detail}`}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function startServer() {
  const server = createServer(async (req, res) => {
    try {
      const url = decodeURIComponent(String(req.url || '/').split('?')[0]);
      const file = resolve(ROOT, `.${url === '/' ? '/preview/index.html' : url}`);
      if (!file.startsWith(ROOT)) {
        res.writeHead(403).end('forbidden');
        return;
      }
      const info = await stat(file);
      if (!info.isFile()) throw new Error('not a file');
      res.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' });
      res.end(await readFile(file));
    } catch (error) {
      res.writeHead(404).end('not found');
    }
  });

  return new Promise((ok) => server.listen(HTTP_PORT, '127.0.0.1', () => ok(server)));
}

async function waitForCdp() {
  for (let i = 0; i < 200; i += 1) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
      const page = list.find((item) => item.type === 'page' && item.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch (error) {
      // 等待端口
    }
    await sleep(200);
  }
  throw new Error('Edge 调试端口没有就绪');
}

function createClient(wsUrl) {
  const ws = new WebSocket(wsUrl);
  let seq = 0;
  const pending = new Map();
  const ready = new Promise((ok, bad) => {
    ws.addEventListener('open', () => ok());
    ws.addEventListener('error', (error) => bad(error));
  });

  ws.addEventListener('message', (event) => {
    let message;
    try {
      message = JSON.parse(event.data);
    } catch (error) {
      return;
    }
    if (!message.id || !pending.has(message.id)) return;
    const task = pending.get(message.id);
    pending.delete(message.id);
    message.error ? task.bad(new Error(message.error.message)) : task.ok(message.result);
  });

  function send(method, params) {
    const id = (seq += 1);
    return ready.then(
      () =>
        new Promise((ok, bad) => {
          pending.set(id, { ok, bad });
          ws.send(JSON.stringify({ id, method, params: params || {} }));
        })
    );
  }

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true
    });
    if (res.exceptionDetails) {
      const details = res.exceptionDetails;
      throw new Error(`页面脚本异常：${(details.exception && details.exception.description) || details.text}`);
    }
    return res.result ? res.result.value : undefined;
  }

  return { send, evaluate, close: () => ws.close() };
}

async function waitFor(client, expression, timeout = 8000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    try {
      const value = await client.evaluate(expression);
      if (value) return value;
    } catch (error) {
      // 页面还在加载
    }
    await sleep(120);
  }
  return null;
}

const centerExpr = (selector) =>
  `(function(){var el=document.querySelector(${JSON.stringify(selector)});` +
  'if(!el)return "";var r=el.getBoundingClientRect();' +
  'if(!r.width||!r.height)return "";' +
  'return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2});})()';

const hitExpr = (selector, x, y) =>
  `(function(){var t=document.querySelector(${JSON.stringify(selector)});` +
  'var el=document.elementFromPoint(' + x + ',' + y + ');' +
  'if(!t||!el)return false;' +
  'return t===el||t.contains(el);})()';

async function tap(client, selector) {
  // 目标可能在滚动容器外，先把元素滚到视口中间
  await client.evaluate(
    `(function(){var el=document.querySelector(${JSON.stringify(selector)});if(el&&el.scrollIntoView)el.scrollIntoView({block:'center'});return true})()`
  );
  await sleep(120);

  const box = await client.evaluate(centerExpr(selector));
  if (!box) return false;

  const point = JSON.parse(box);
  const hit = await client.evaluate(hitExpr(selector, point.x, point.y));
  if (!hit) {
    console.log(`[warn] ${selector} 中心点被遮挡，命中测试失败`);
    return false;
  }

  await client.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await client.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: point.x, y: point.y, button: 'left', clickCount: 1 });
  await sleep(220);
  return true;
}

const server = await startServer();
const profile = mkdtempSync(join(tmpdir(), 'rh-e2e-'));
const edge = spawn(
  EDGE,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--no-first-run',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${profile}`,
    '--window-size=430,900',
    `http://127.0.0.1:${HTTP_PORT}/preview/index.html`
  ],
  { stdio: process.env.E2E_DEBUG || process.argv.includes('--debug') ? 'inherit' : 'ignore' }
);

let client = null;

try {
  client = createClient(await waitForCdp());
  await client.send('Runtime.enable');
  await client.evaluate(
    'window.__errors=[];' +
      'window.addEventListener("error",function(e){window.__errors.push(String(e.message))});' +
      'window.addEventListener("unhandledrejection",function(e){window.__errors.push("rej:"+String((e.reason&&e.reason.message)||e.reason))});true'
  );

  const mounted = await waitFor(client, "!!document.querySelector('.roche-plugin-roche-health')", 15000);
  check('插件挂载成功', mounted);
  if (!mounted) throw new Error('挂载失败');

  const heroValue = await client.evaluate("(document.querySelector('.rh-hero-main')||{}).textContent||''");
  check('今日概览渲染心率数字', /\d/.test(heroValue), heroValue.trim());

  const metricCount = await client.evaluate("document.querySelectorAll('.rh-metric').length");
  check('四宫格指标卡存在', metricCount === 4, `${metricCount} 张`);

  check('点击 Dock「趋势」', await tap(client, '[data-act="nav"][data-value="trends"]'));
  const hasChart = await client.evaluate("!!document.querySelector('.rh-chart-svg')");
  check('趋势页折线图渲染', hasChart === true || hasChart === 1);

  const stepsPath = await client.evaluate("(document.querySelector('.rh-chart-svg path')||{}).getAttribute ? !!document.querySelector('.rh-chart-svg path') : false");
  check('折线图有 path', !!stepsPath);

  check('点击指标「心率」', await tap(client, '[data-act="metric"][data-value="heart"]'));
  const heartActive = await client.evaluate("!!document.querySelector('.rh-pill.is-active[data-value=\"heart\"]')");
  check('心率胶囊选中', heartActive === true);

  check('点击「30 天」', await tap(client, '[data-act="range"][data-value="30"]'));
  const range30 = await client.evaluate("!!document.querySelector('[data-act=\"range\"][data-value=\"30\"].is-active')");
  check('30 天区间生效', range30 === true);

  check('点击 Dock「记录」', await tap(client, '[data-act="nav"][data-value="records"]'));
  const dayCells = await client.evaluate("document.querySelectorAll('.rh-cal-cell:not(.is-empty)').length");
  check('记录页月历渲染', dayCells >= 28, `${dayCells} 格`);

  const monthTitleBefore = await client.evaluate("(document.querySelector('.rh-cal-title')||{}).textContent||''");
  check('点击上个月', await tap(client, '[data-act="cal-prev"]'));
  const monthTitleAfter = await client.evaluate("(document.querySelector('.rh-cal-title')||{}).textContent||''");
  check('月历可切换月份', !!monthTitleAfter && monthTitleBefore !== monthTitleAfter, `${monthTitleBefore} -> ${monthTitleAfter}`);

  check('点击月历日期', await tap(client, '.rh-cal-cell:not(.is-empty):not(.is-selected)'));
  const picked = await client.evaluate("!!document.querySelector('.rh-cal-cell.is-selected')");
  check('日期选中态生效', picked === true);

  check('点击 Dock「设置」', await tap(client, '[data-act="nav"][data-value="settings"]'));
  const permCount = await client.evaluate("document.querySelectorAll('.rh-perm:not(.rh-perm-toggle)').length");
  check('设置页权限标签渲染', permCount === 6, `${permCount} 项`);

  const toggleCount = await client.evaluate("document.querySelectorAll('.rh-perm-toggle').length");
  check('注入指标可多选', toggleCount === 6, `${toggleCount} 项`);

  const permRatio = await client.evaluate(
    "(function(){var list=document.querySelectorAll('.rh-row-value');for(var i=0;i<list.length;i++){var t=(list[i].textContent||'').trim();if(/^\\d+\\/\\d+$/.test(t))return t}return ''})()"
  );
  check('权限计数分母用 total', permRatio === '6/30', permRatio);

  check('点击「浅色」', await tap(client, '[data-act="theme"][data-value="light"]'));
  const theme = await client.evaluate("document.querySelector('.roche-plugin-roche-health').dataset.theme");
  check('浅色主题生效', theme === 'light', theme);

  check('点击「深色」', await tap(client, '[data-act="theme"][data-value="dark"]'));
  const themeBack = await client.evaluate("document.querySelector('.roche-plugin-roche-health').dataset.theme");
  check('深色主题生效', themeBack === 'dark', themeBack);

  check('点击注入开关', await tap(client, '.rh-switch[data-act="toggle-inject"]'));
  const injectOn = await client.evaluate("!!document.querySelector('.rh-switch.is-on')");
  check('注入开关开启', injectOn === true);

  // 概率 0 → 一律不注入
  await client.evaluate(
    "(function(){var el=document.querySelector('[data-act=\"inject-probability\"]');if(!el)return false;el.value='0';el.dispatchEvent(new Event('input',{bubbles:true}));return true})()"
  );
  const blocked = await client.evaluate('window.__plugin.chat.contextProvider({})');
  check('概率 0% 时不注入', blocked === null || blocked === undefined, String(blocked));

  // 概率 100 → 必注入
  await client.evaluate(
    "(function(){var el=document.querySelector('[data-act=\"inject-probability\"]');if(!el)return false;el.value='100';el.dispatchEvent(new Event('input',{bubbles:true}));return true})()"
  );
  const injected = await client.evaluate('window.__plugin.chat.contextProvider({})');
  check('概率 100% 时注入', typeof injected === 'string' && injected.includes('健康概况'));

  // 取消勾选体重 → 体重那一行被丢弃
  check('取消勾选「体重」', await tap(client, '[data-act="inject-metric"][data-value="weight"]'));
  const withoutWeight = await client.evaluate('window.__plugin.chat.contextProvider({})');
  check(
    '未勾选指标不出现在上下文里',
    typeof withoutWeight === 'string' && !withoutWeight.includes('体重'),
    typeof withoutWeight === 'string' ? `含体重=${withoutWeight.includes('体重')}` : String(withoutWeight)
  );

  const context = await client.evaluate('(window.__plugin.chat.contextProvider({})||"")');
  check('contextProvider 输出健康上下文', typeof context === 'string' && context.includes('步数'), context.split('\n')[0] || '(空)');

  const tools = await client.evaluate('JSON.stringify((window.__plugin.chat||{}).tools||[])');
  check('不再注册 chat.tools', tools === '[]', tools);

  // 全部取消勾选的用例放在 e2e 末尾单独验证

  // 图标不再是彩色 emoji
  const emojiCount = await client.evaluate(
    "(function(){var t=document.querySelector('.roche-plugin-roche-health');if(!t)return -1;var m=t.textContent.match(/[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]/gu);return m?m.length:0})()"
  );
  check('页面内无 emoji 图标', emojiCount === 0, emojiCount);

  // 回到概览再点心率卡
  check('回到概览页', await tap(client, '[data-act="nav"][data-value="overview"]'));

  const stepsExtra = await client.evaluate(
    "(function(){var list=document.querySelectorAll('.rh-metric-extra');for(var i=0;i<list.length;i++){var t=list[i].textContent||'';if(t.indexOf('km')>=0||t.indexOf('kcal')>=0)return t}return ''})()"
  );
  check('步数卡显示距离与卡路里', /km|kcal/.test(stepsExtra), stepsExtra);

  const sleepExtra = await client.evaluate(
    "(function(){var list=document.querySelectorAll('.rh-metric-extra');for(var i=0;i<list.length;i++){var t=list[i].textContent||'';if(t.indexOf('深睡')>=0)return t}return ''})()"
  );
  check('睡眠卡显示起止与深睡', /\d{1,2}:\d{2}/.test(sleepExtra) && sleepExtra.indexOf('深睡') >= 0, sleepExtra);

  check('点击心率卡进入实时页', await tap(client, '[data-act="open-live"]'));
  const liveRendered = await waitFor(client, "!!document.querySelector('.rh-live')", 6000);
  check('实时心率页渲染', !!liveRendered);

  // 扫描 → 设备列表
  check('点击扫描手环', await tap(client, '[data-act="ble-scan"]'));
  const deviceShown = await waitFor(client, "document.querySelectorAll('.rh-device').length > 0", 6000);
  check('扫描后出现设备', !!deviceShown);

  // 连接 → BPM
  check('点击设备发起连接', await tap(client, '.rh-device'));
  const bpmShown = await waitFor(
    client,
    "(function(){var el=document.querySelector('.rh-ring-value');return !!(el && /[1-9]/.test(el.textContent))})()",
    8000
  );
  check('连接后显示实时 BPM', !!bpmShown);

  // 连接状态下概览卡应显示实时心率
  check('返回概览（连接中）', await tap(client, '[data-act="back"]'));
  const overviewLive = await client.evaluate("(document.querySelector('.rh-hero-label')||{}).textContent||''");
  check('概览卡显示实时心率', overviewLive === '实时心率', overviewLive);

  const liveContext = await client.evaluate('window.__plugin.chat.contextProvider({})');
  check('注入内容带实时心率', typeof liveContext === 'string' && liveContext.includes('实时'), String(liveContext).slice(0, 40));

  check('再次进入实时页', await tap(client, '[data-act="open-live"]'));

  // 断开
  check('点击断开连接', await tap(client, '[data-act="ble-disconnect"]'));
  const disconnected = await waitFor(client, "!!document.querySelector('[data-act=\"ble-scan\"]')", 5000);
  check('断开后回到扫描态', !!disconnected);

  // 返回概览
  check('点击返回概览', await tap(client, '[data-act="back"]'));
  const backToOverview = await waitFor(client, "!!document.querySelector('.rh-overview')", 5000);
  check('返回到概览页', !!backToOverview);

  // 页内操作不播放入场动画
  check('点击指标胶囊（页内操作）', await tap(client, '[data-act="nav"][data-value="trends"]'));
  await tap(client, '[data-act="metric"][data-value="sleep"]');
  const animating = await client.evaluate(
    "document.querySelectorAll('.rh-view.is-animating').length"
  );
  check('页内重渲染不重播入场动画', animating === 0, animating);

  // 全部取消勾选后不应再注入空壳（此时体重已取消，只需再关掉其余 5 项）
  check('进入设置页', await tap(client, '[data-act="nav"][data-value="settings"]'));
  for (const key of ['steps', 'sleep', 'heart', 'resting', 'spo2']) {
    await tap(client, `[data-act="inject-metric"][data-value="${key}"]`);
  }
  const emptyContext = await client.evaluate('window.__plugin.chat.contextProvider({})');
  check('指标全取消时不注入', emptyContext === null || emptyContext === undefined, String(emptyContext));

  check('回到概览页', await tap(client, '[data-act="nav"][data-value="overview"]'));

  // 左上角退出
  check('点击左上角问候语', await tap(client, '.rh-greet'));
  const closed = await client.evaluate('window.__previewState.closed === true');
  check('点击问候语调用 closeApp', closed === true);

  const bridgeCalls = await client.evaluate('JSON.stringify(window.__previewState.calls||[])');
  check('原生桥被调用 readDaily', String(bridgeCalls).includes('readDaily'));

  const errors = await client.evaluate('JSON.stringify(window.__errors||[])');
  check('无未捕获脚本错误', errors === '[]', errors);
} catch (error) {
  check('e2e 执行', false, error && error.message ? error.message : String(error));
} finally {
  if (client) client.close();
  edge.kill();
  server.close();
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch (error) {
    // 忽略清理失败
  }

  const failed = results.filter((item) => !item.ok).length;
  console.log(`\n${results.length - failed}/${results.length} 通过`);
  if (failed > 0) process.exitCode = 1;
}
