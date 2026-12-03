(() => {
  // src/style.js
  var R = ".roche-plugin-roche-health";
  var css = () => `
${R} {
  --rh-bg-a: #05070A;
  --rh-bg-b: #0E151C;
  --rh-card: rgba(255, 255, 255, 0.06);
  --rh-card-strong: rgba(255, 255, 255, 0.1);
  --rh-border: rgba(255, 255, 255, 0.08);
  --rh-text: #F2F6FA;
  --rh-sub: #8A97A6;
  --rh-accent: #22D3C5;
  --rh-accent-soft: #0B1A22;
  --rh-blue: #2F7BFF;
  --rh-pink: #FF4D6D;
  --rh-green: #2FD98C;
  --rh-warn: #FFB020;
  --rh-track: rgba(255, 255, 255, 0.09);
  --rh-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
  --rh-tone-heart-a: #FF4D6D;
  --rh-tone-heart-b: #FF8A5B;
  --rh-tone-calm-a: #2F7BFF;
  --rh-tone-calm-b: #22D3C5;
  --rh-tone-sleep-a: #7C6CFF;
  --rh-tone-sleep-b: #2F7BFF;
  --rh-dock-bg: rgba(12, 18, 24, 0.86);

  width: calc(100% + env(safe-area-inset-left) + env(safe-area-inset-right));
  height: calc(100% + env(safe-area-inset-top) + env(safe-area-inset-bottom));
  margin: calc(0px - env(safe-area-inset-top)) calc(0px - env(safe-area-inset-right))
    calc(0px - env(safe-area-inset-bottom)) calc(0px - env(safe-area-inset-left));
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
  color: var(--rh-text);
  font-family: "PingFang SC", "HarmonyOS Sans SC", system-ui, -apple-system, sans-serif;
  background:
    radial-gradient(120% 60% at 12% 0%, rgba(47, 123, 255, 0.18), transparent 70%),
    radial-gradient(110% 55% at 92% 6%, rgba(34, 211, 197, 0.14), transparent 72%),
    linear-gradient(180deg, var(--rh-bg-a) 0%, var(--rh-bg-b) 100%);
}

${R}[data-theme="light"] {
  --rh-bg-a: #F4F6FA;
  --rh-bg-b: #FFFFFF;
  --rh-card: #FFFFFF;
  --rh-card-strong: #F7F9FC;
  --rh-border: #E6EAF0;
  --rh-text: #0B0F14;
  --rh-sub: #6B7684;
  --rh-accent: #0E9E93;
  --rh-accent-soft: #E6F6F4;
  --rh-blue: #2F7BFF;
  --rh-pink: #E23D5B;
  --rh-green: #17A76B;
  --rh-warn: #C67A00;
  --rh-track: rgba(11, 15, 20, 0.08);
  --rh-shadow: 0 12px 28px rgba(15, 30, 50, 0.08);
  --rh-dock-bg: rgba(255, 255, 255, 0.9);
  background:
    radial-gradient(120% 60% at 10% 0%, rgba(47, 123, 255, 0.10), transparent 68%),
    radial-gradient(110% 55% at 94% 4%, rgba(34, 211, 197, 0.10), transparent 70%),
    linear-gradient(180deg, var(--rh-bg-a) 0%, var(--rh-bg-b) 100%);
}

${R} * { box-sizing: border-box; }

${R} .rh-app {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
}

${R} .rh-top {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: calc(14px + env(safe-area-inset-top)) 20px 10px;
}

${R} .rh-hello { font-size: 22px; font-weight: 700; letter-spacing: 0.2px; }
${R} .rh-date { font-size: 12px; color: var(--rh-sub); margin-top: 3px; }

${R} .rh-chip {
  border: 1px solid var(--rh-border);
  background: var(--rh-card);
  color: var(--rh-text);
  border-radius: 999px;
  padding: 7px 12px;
  font-size: 11px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: transform 0.09s ease;
}
${R} .rh-chip:active { transform: scale(0.96); }
${R} .rh-chip i {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--rh-sub); flex: 0 0 auto;
}
${R} .rh-chip.is-on i { background: var(--rh-green); box-shadow: 0 0 0 3px rgba(47, 217, 140, 0.14); }
${R} .rh-chip.is-off i { background: var(--rh-warn); }

${R} .rh-main {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

${R} .rh-view {
  animation: rh-rise 0.22s ease both;
  padding-bottom: 18px;
}

/* 视图内除顶部栏外的块统一左右留白 */
${R} .rh-view > *:not(.rh-top) {
  margin-left: 16px;
  margin-right: 16px;
}

${R} .rh-view > .rh-chips,
${R} .rh-view > .rh-dates {
  padding-left: 2px;
  padding-right: 2px;
}

${R} .rh-banner {
  font-size: 12px;
  color: var(--rh-warn);
  line-height: 1.7;
  margin-top: 12px;
}

${R} .rh-perms {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}

${R} .rh-perm {
  font-size: 11px;
  padding: 5px 10px;
  border-radius: 999px;
  background: var(--rh-track);
  color: var(--rh-sub);
}

${R} .rh-perm.is-on {
  background: var(--rh-accent-soft);
  color: var(--rh-accent);
}
@keyframes rh-rise {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

${R} .rh-card {
  background: var(--rh-card);
  border: 1px solid var(--rh-border);
  border-radius: 20px;
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: var(--rh-shadow);
}

${R} .rh-hero {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 16px;
  background:
    radial-gradient(85% 120% at 88% 0%, rgba(255, 77, 109, 0.20), transparent 62%),
    var(--rh-card);
}

${R} .rh-hero-info { flex: 1; min-width: 0; }
${R} .rh-hero-label { font-size: 12px; color: var(--rh-sub); letter-spacing: 0.4px; }
${R} .rh-hero-main { font-size: 34px; font-weight: 700; margin: 4px 0 2px; letter-spacing: -0.5px; }
${R} .rh-hero-main small { font-size: 12px; font-weight: 500; color: var(--rh-sub); margin-left: 6px; }
${R} .rh-hero-sub { font-size: 12px; color: var(--rh-sub); }
${R} .rh-hero-sub b { color: var(--rh-text); font-weight: 600; }

${R} .rh-ring { position: relative; width: var(--rh-ring-size); height: var(--rh-ring-size); flex: 0 0 auto; }
${R} .rh-ring svg { display: block; }
${R} .rh-ring-arc { animation: rh-breathe 2.6s ease-in-out infinite; transform-origin: center; }
@keyframes rh-breathe {
  0%, 100% { opacity: 0.88; }
  50% { opacity: 1; }
}
${R} .rh-ring-center {
  position: absolute; inset: 0;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 2px; text-align: center;
}
${R} .rh-ring-value { font-size: 30px; font-weight: 700; letter-spacing: -0.5px; }
${R} .rh-ring-value span { font-size: 11px; color: var(--rh-sub); margin-left: 2px; font-weight: 500; }
${R} .rh-ring-caption { font-size: 11px; color: var(--rh-sub); }

${R} .rh-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
${R} .rh-metric {
  background: var(--rh-card);
  border: 1px solid var(--rh-border);
  border-radius: 18px;
  padding: 14px;
  transition: transform 0.09s ease, background 0.16s ease;
}
${R} .rh-metric:active { transform: scale(0.985); background: var(--rh-card-strong); }
${R} .rh-metric-top { display: flex; align-items: center; justify-content: space-between; }
${R} .rh-metric-label { font-size: 12px; color: var(--rh-sub); }
${R} .rh-metric-emoji { font-size: 13px; opacity: 0.85; }
${R} .rh-metric-value { font-size: 26px; font-weight: 700; margin-top: 8px; letter-spacing: -0.4px; }
${R} .rh-metric-value span { font-size: 11px; color: var(--rh-sub); margin-left: 3px; font-weight: 500; }
${R} .rh-metric-foot { display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 11px; color: var(--rh-sub); }
${R} .rh-trend { font-variant-numeric: tabular-nums; }
${R} .rh-trend.up { color: var(--rh-green); }
${R} .rh-trend.down { color: var(--rh-pink); }
${R} .rh-trend.flat { color: var(--rh-sub); }
${R} .rh-metric .rh-bar { margin-top: 9px; }

${R} .rh-bar { height: 4px; border-radius: 999px; background: var(--rh-track); overflow: hidden; }
${R} .rh-bar > i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--rh-blue), var(--rh-accent)); }

${R} .rh-section-title { font-size: 14px; font-weight: 600; margin: 4px 2px 10px; }
${R} .rh-goal { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
${R} .rh-goal:last-child { margin-bottom: 0; }
${R} .rh-goal-name { font-size: 12px; color: var(--rh-sub); width: 52px; flex: 0 0 auto; }
${R} .rh-goal .rh-bar { flex: 1; height: 6px; }
${R} .rh-goal-value { font-size: 11px; color: var(--rh-sub); width: 64px; text-align: right; flex: 0 0 auto; font-variant-numeric: tabular-nums; }
${R} .rh-summary { font-size: 12px; color: var(--rh-sub); margin-top: 14px; line-height: 1.7; }

${R} .rh-dock {
  flex: 0 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 4px;
  padding: 6px 12px calc(8px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--rh-border);
  background: var(--rh-dock-bg);
  backdrop-filter: blur(14px);
}
${R} .rh-dock-item {
  border: 0; background: transparent; color: var(--rh-sub);
  font-size: 11px; padding: 8px 4px 6px; border-radius: 14px;
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  transition: transform 0.09s ease, color 0.16s ease;
}
${R} .rh-dock-item:active { transform: scale(0.94); }
${R} .rh-dock-item.is-active { color: var(--rh-accent); }
${R} .rh-dock-item.is-active .rh-dock-ico { background: var(--rh-accent-soft); }
${R} .rh-dock-ico {
  width: 30px; height: 30px; border-radius: 11px;
  display: flex; align-items: center; justify-content: center;
  font-size: 15px; background: transparent;
}

${R} .rh-chips { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 10px; margin: 0 -2px 6px; }
${R} .rh-chips::-webkit-scrollbar { display: none; }
${R} .rh-pill {
  flex: 0 0 auto; border: 1px solid var(--rh-border); background: var(--rh-card);
  color: var(--rh-sub); border-radius: 999px; padding: 8px 14px; font-size: 12px;
  transition: transform 0.09s ease;
}
${R} .rh-pill:active { transform: scale(0.96); }
${R} .rh-pill.is-active {
  color: #04121A;
  background: linear-gradient(135deg, var(--rh-blue), var(--rh-accent));
  border-color: transparent;
  font-weight: 600;
}
${R}[data-theme="light"] .rh-pill.is-active { color: #FFFFFF; }

${R} .rh-segment { display: flex; gap: 4px; background: var(--rh-track); border-radius: 14px; padding: 4px; }
${R} .rh-segment button {
  flex: 1; border: 0; background: transparent; color: var(--rh-sub);
  font-size: 12px; padding: 8px 0; border-radius: 10px; transition: all 0.16s ease;
}
${R} .rh-segment button.is-active {
  background: var(--rh-card-strong); color: var(--rh-text); font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}

${R} .rh-chart { margin-top: 2px; }
${R} .rh-chart-svg { display: block; width: 100%; height: 150px; }
${R} .rh-chart-labels { position: relative; height: 16px; margin-top: 2px; }
${R} .rh-chart-labels span {
  position: absolute; top: 0; transform: translateX(-50%);
  font-size: 10px; color: var(--rh-sub); white-space: nowrap;
}
${R} .rh-chart-labels span:first-child { transform: translateX(0); }
${R} .rh-chart-labels span:last-child { transform: translateX(-100%); }
${R} .rh-chart-foot { display: flex; justify-content: space-between; font-size: 11px; color: var(--rh-sub); margin-top: 8px; font-variant-numeric: tabular-nums; }
${R} .rh-chart-empty { padding: 34px 12px; text-align: center; font-size: 12px; color: var(--rh-sub); }

${R} .rh-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
${R} .rh-stat { text-align: center; }
${R} .rh-stat-value { font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; }
${R} .rh-stat-label { font-size: 10px; color: var(--rh-sub); margin-top: 4px; }

${R} .rh-compare { display: flex; flex-direction: column; gap: 10px; }
${R} .rh-compare-row { display: flex; align-items: center; gap: 10px; }
${R} .rh-compare-label { font-size: 11px; color: var(--rh-sub); width: 30px; flex: 0 0 auto; }
${R} .rh-compare-track { flex: 1; height: 8px; border-radius: 999px; background: var(--rh-track); overflow: hidden; }
${R} .rh-compare-track > i { display: block; height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--rh-blue), var(--rh-accent)); }
${R} .rh-compare-track-muted > i { background: var(--rh-sub); opacity: 0.4; }
${R} .rh-compare-value { font-size: 11px; color: var(--rh-sub); width: 62px; text-align: right; font-variant-numeric: tabular-nums; flex: 0 0 auto; }

${R} .rh-dates { display: flex; gap: 8px; overflow-x: auto; padding: 2px 0 12px; }
${R} .rh-dates::-webkit-scrollbar { display: none; }
${R} .rh-date-item {
  flex: 0 0 auto; width: 50px; padding: 9px 0; border-radius: 14px;
  border: 1px solid var(--rh-border); background: var(--rh-card); color: var(--rh-sub);
  font-size: 11px; display: flex; flex-direction: column; align-items: center; gap: 4px;
}
${R} .rh-date-item b { font-size: 15px; color: var(--rh-text); font-weight: 600; }
${R} .rh-date-item.is-active {
  border-color: transparent; color: #04121A;
  background: linear-gradient(135deg, var(--rh-blue), var(--rh-accent));
}
${R} .rh-date-item.is-active b { color: #04121A; }
${R}[data-theme="light"] .rh-date-item.is-active,
${R}[data-theme="light"] .rh-date-item.is-active b { color: #FFFFFF; }
${R} .rh-date-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--rh-accent); }
${R} .rh-date-item.is-active .rh-date-dot { background: currentColor; opacity: 0.7; }

${R} .rh-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--rh-border); }
${R} .rh-row:last-child { border-bottom: 0; }
${R} .rh-row-left { display: flex; align-items: center; gap: 10px; min-width: 0; }
${R} .rh-row-ico {
  width: 32px; height: 32px; border-radius: 11px; flex: 0 0 auto;
  display: flex; align-items: center; justify-content: center;
  background: var(--rh-card-strong); font-size: 14px;
}
${R} .rh-row-title { font-size: 13px; }
${R} .rh-row-desc { font-size: 11px; color: var(--rh-sub); margin-top: 3px; }
${R} .rh-row-value { font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums; }
${R} .rh-row-value span { font-size: 10px; color: var(--rh-sub); margin-left: 3px; font-weight: 500; }
${R} .rh-row-muted .rh-row-value { color: var(--rh-sub); font-weight: 500; }

${R} .rh-btn {
  border: 1px solid var(--rh-border); background: var(--rh-card); color: var(--rh-text);
  border-radius: 13px; padding: 10px 14px; font-size: 12px;
  transition: transform 0.09s ease;
}
${R} .rh-btn:active { transform: scale(0.97); }
${R} .rh-btn-primary {
  border-color: transparent; color: #04121A; font-weight: 600;
  background: linear-gradient(135deg, var(--rh-blue), var(--rh-accent));
}
${R}[data-theme="light"] .rh-btn-primary { color: #FFFFFF; }
${R} .rh-actions { display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap; }

${R} .rh-switch {
  width: 46px; height: 27px; border-radius: 999px; border: 0;
  background: var(--rh-track); position: relative; flex: 0 0 auto;
  transition: background 0.18s ease;
}
${R} .rh-switch > i {
  position: absolute; top: 3px; left: 3px; width: 21px; height: 21px;
  border-radius: 50%; background: #FFFFFF;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s ease;
}
${R} .rh-switch.is-on { background: linear-gradient(135deg, var(--rh-blue), var(--rh-accent)); }
${R} .rh-switch.is-on > i { transform: translateX(19px); }

${R} .rh-note { font-size: 11px; color: var(--rh-sub); line-height: 1.7; margin-top: 10px; }
${R} .rh-empty {
  padding: 26px 16px; text-align: center; font-size: 12px; color: var(--rh-sub); line-height: 1.8;
}
${R} .rh-toast {
  position: absolute; left: 50%; bottom: calc(86px + env(safe-area-inset-bottom));
  transform: translateX(-50%);
  background: rgba(8, 14, 20, 0.92); color: #F2F6FA;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px; padding: 9px 16px; font-size: 12px;
  max-width: 82%; text-align: center; z-index: 5;
  animation: rh-toast-in 0.2s ease both;
  pointer-events: none;
}
${R}[data-theme="light"] .rh-toast { background: rgba(11, 15, 20, 0.9); }
@keyframes rh-toast-in {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

@media (prefers-reduced-motion: reduce) {
  ${R} .rh-view, ${R} .rh-ring-arc, ${R} .rh-toast { animation: none; }
}
`;

  // src/bridge.js
  var PLUGIN_NAME = "HealthBridge";
  var TIMEOUT_MS = 2e4;
  var available = false;
  var capacitor = () => typeof window !== "undefined" ? window.Capacitor : null;
  var hasCapacitor = () => {
    const cap = capacitor();
    return !!(cap && cap.Plugins);
  };
  var getPlugin = () => {
    const cap = capacitor();
    if (!cap || !cap.Plugins) return null;
    return cap.Plugins[PLUGIN_NAME] || null;
  };
  var withTimeout = (promise, label) => new Promise((resolve, reject) => {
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
  var call = async (method, args, label) => {
    const plugin = getPlugin();
    if (!plugin || typeof plugin[method] !== "function") {
      throw new Error("健康原生桥不可用");
    }
    return withTimeout(Promise.resolve(plugin[method](args || {})), label || method);
  };
  var probe = async () => {
    if (!hasCapacitor()) {
      available = false;
      return { available: false, sdkStatus: "unavailable", granted: [], allGranted: false };
    }
    try {
      const result = await call("getStatus", {}, "读取健康桥状态");
      available = !!(result && result.available);
      return {
        available,
        sdkStatus: result && result.sdkStatus || "unavailable",
        granted: Array.isArray(result && result.granted) ? result.granted : [],
        allGranted: !!(result && result.allGranted),
        error: result && result.error
      };
    } catch (error) {
      available = false;
      return {
        available: false,
        sdkStatus: "unavailable",
        granted: [],
        allGranted: false,
        error: error && error.message ? error.message : "健康原生桥不可用"
      };
    }
  };
  var requestHealthPermissions = () => call("requestHealthPermissions", {}, "请求健康授权");
  var openHealthSettings = () => call("openHealthSettings", {}, "打开 Health Connect");
  var readDaily = (days = 7) => call("readDaily", { days }, "读取健康数据");

  // src/store.js
  var SETTINGS_KEY = "rh:settings";
  var CACHE_KEY = "rh:cache";
  var DEFAULT_SETTINGS = {
    theme: "dark",
    inject: false
  };
  var safeGet = async (roche, key, fallback) => {
    try {
      const value = await roche.storage.get(key);
      if (value === void 0 || value === null) return fallback;
      return value;
    } catch (error) {
      return fallback;
    }
  };
  var safeSet = async (roche, key, value) => {
    try {
      await roche.storage.set(key, value);
      return true;
    } catch (error) {
      return false;
    }
  };
  var loadSettings = async (roche) => {
    const saved = await safeGet(roche, SETTINGS_KEY, null);
    if (!saved || typeof saved !== "object") return { ...DEFAULT_SETTINGS };
    return {
      theme: ["dark", "light", "system"].includes(saved.theme) ? saved.theme : DEFAULT_SETTINGS.theme,
      inject: !!saved.inject
    };
  };
  var saveSettings = (roche, settings) => safeSet(roche, SETTINGS_KEY, {
    theme: settings.theme,
    inject: !!settings.inject
  });
  var loadCache = async (roche) => {
    const saved = await safeGet(roche, CACHE_KEY, null);
    if (!saved || typeof saved !== "object" || !Array.isArray(saved.days)) return null;
    return saved;
  };
  var saveCache = (roche, cache) => {
    if (!cache || !Array.isArray(cache.days)) return Promise.resolve(false);
    return safeSet(roche, CACHE_KEY, {
      fetchedAt: cache.fetchedAt,
      granted: cache.granted,
      restingHeartRate: cache.restingHeartRate,
      days: cache.days
    });
  };
  var clearCache = (roche) => {
    try {
      return Promise.resolve(roche.storage.delete(CACHE_KEY)).catch(() => false);
    } catch (error) {
      return Promise.resolve(false);
    }
  };

  // src/charts.js
  var uid = 0;
  var nextId = (prefix) => `${prefix}-${uid += 1}`;
  var num = (value) => typeof value === "number" && Number.isFinite(value) ? value : null;
  var ring = ({
    value,
    min = 40,
    max = 160,
    size = 168,
    stroke = 12,
    caption = "",
    unit = "",
    tone = "heart"
  }) => {
    const safeValue = num(value);
    const ratio = safeValue === null ? 0 : Math.max(0.02, Math.min(1, (safeValue - min) / (max - min)));
    const gradientId = nextId("rh-ring");
    const radius = (size - stroke) / 2;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * ratio;
    return `
    <div class="rh-ring" style="--rh-ring-size:${size}px">
      <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">
        <defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--rh-tone-${tone}-a)" />
            <stop offset="100%" stop-color="var(--rh-tone-${tone}-b)" />
          </linearGradient>
        </defs>
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none"
          stroke="var(--rh-track)" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none"
          stroke="url(#${gradientId})" stroke-width="${stroke}" stroke-linecap="round"
          stroke-dasharray="${dash.toFixed(2)} ${(circumference - dash).toFixed(2)}"
          transform="rotate(-90 ${size / 2} ${size / 2})" class="rh-ring-arc" />
      </svg>
      <div class="rh-ring-center">
        <div class="rh-ring-value">${safeValue === null ? "—" : Math.round(safeValue)}<span>${unit}</span></div>
        <div class="rh-ring-caption">${caption}</div>
      </div>
    </div>
  `;
  };
  var line = ({ points, width = 320, height = 150, unit = "", higherBetter = true }) => {
    const values = points.map((point) => num(point.value));
    const real = values.filter((value) => value !== null);
    if (real.length < 2) {
      return `<div class="rh-chart-empty">数据还不够，继续戴着手环记录两天</div>`;
    }
    const gradientId = nextId("rh-area");
    const padX = 8;
    const padTop = 18;
    const padBottom = 16;
    const innerW = width - padX * 2;
    const innerH = height - padTop - padBottom;
    const max = Math.max(...real);
    const min = Math.min(...real);
    const span = max - min || Math.max(1, Math.abs(max) * 0.1);
    const top = max + span * 0.18;
    const bottom = Math.max(0, min - span * 0.18);
    const range = top - bottom || 1;
    const xOf = (index) => padX + (points.length === 1 ? innerW / 2 : index / (points.length - 1) * innerW);
    const yOf = (value) => padTop + innerH - (value - bottom) / range * innerH;
    const coords = values.map((value, index) => value === null ? null : { x: xOf(index), y: yOf(value), value });
    const segments = [];
    let current = [];
    coords.forEach((point) => {
      if (point) {
        current.push(point);
      } else if (current.length) {
        segments.push(current);
        current = [];
      }
    });
    if (current.length) segments.push(current);
    const pathOf = (segment) => segment.map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ");
    const strokePaths = segments.filter((segment) => segment.length > 1).map((segment) => `<path d="${pathOf(segment)}" fill="none" stroke="var(--rh-accent)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />`).join("");
    const dots = segments.filter((segment) => segment.length === 1).map((segment) => `<circle cx="${segment[0].x.toFixed(1)}" cy="${segment[0].y.toFixed(1)}" r="3" fill="var(--rh-accent)" />`).join("");
    const mainSegment = segments.slice().sort((a, b) => b.length - a.length)[0] || [];
    const areaPath = mainSegment.length > 1 ? `${pathOf(mainSegment)} L${mainSegment[mainSegment.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L${mainSegment[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z` : "";
    const average = real.reduce((acc, value) => acc + value, 0) / real.length;
    const averageY = yOf(average);
    const maxPoint = coords.filter(Boolean).reduce((acc, point) => !acc || point.value > acc.value ? point : acc, null);
    const minPoint = coords.filter(Boolean).reduce((acc, point) => !acc || point.value < acc.value ? point : acc, null);
    const extremeDots = [maxPoint, minPoint].filter(Boolean).map(
      (point) => `<circle cx="${point.x.toFixed(1)}" cy="${point.y.toFixed(1)}" r="3.4" fill="var(--rh-accent-soft)" stroke="var(--rh-accent)" stroke-width="1.6" />`
    ).join("");
    const formatValue2 = (value) => {
      if (value === null) return "—";
      if (Math.abs(value) >= 100) return Math.round(value).toLocaleString("zh-CN");
      return value.toFixed(1).replace(/\.0$/, "");
    };
    const labels = points.map((point, index) => ({ index, date: point.date })).filter((item) => item.index === 0 || item.index === points.length - 1 || item.index === Math.floor(points.length / 2)).map(
      (item) => `<span style="left:${xOf(item.index) / width * 100}%">${String(item.date || "").slice(5)}</span>`
    ).join("");
    return `
    <div class="rh-chart">
      <svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" class="rh-chart-svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradientId}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--rh-accent)" stop-opacity="0.26" />
            <stop offset="100%" stop-color="var(--rh-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        ${areaPath ? `<path d="${areaPath}" fill="url(#${gradientId})" />` : ""}
        <line x1="${padX}" y1="${averageY.toFixed(1)}" x2="${width - padX}" y2="${averageY.toFixed(1)}"
          stroke="var(--rh-sub)" stroke-width="1" stroke-dasharray="4 5" opacity="0.55" />
        ${strokePaths}
        ${dots}
        ${extremeDots}
      </svg>
      <div class="rh-chart-labels">${labels}</div>
      <div class="rh-chart-foot">
        <span>均值 ${formatValue2(average)}${unit}</span>
        <span>最高 ${formatValue2(maxPoint ? maxPoint.value : null)}${unit}</span>
        <span>最低 ${formatValue2(minPoint ? minPoint.value : null)}${unit}</span>
      </div>
    </div>
  `;
  };
  var compareBars = ({ current, previous, unit = "", formatter = (v) => String(v) }) => {
    if (current === null && previous === null) {
      return `<div class="rh-chart-empty">最近两周数据不足</div>`;
    }
    const max = Math.max(current || 0, previous || 0, 1);
    const widthOf = (value) => `${Math.max(2, (value || 0) / max * 100)}%`;
    return `
    <div class="rh-compare">
      <div class="rh-compare-row">
        <span class="rh-compare-label">本周</span>
        <div class="rh-compare-track"><i style="width:${widthOf(current)}"></i></div>
        <span class="rh-compare-value">${current === null ? "—" : formatter(current)}${unit}</span>
      </div>
      <div class="rh-compare-row">
        <span class="rh-compare-label">上周</span>
        <div class="rh-compare-track rh-compare-track-muted"><i style="width:${widthOf(previous)}"></i></div>
        <span class="rh-compare-value">${previous === null ? "—" : formatter(previous)}${unit}</span>
      </div>
    </div>
  `;
  };
  var bar = (ratio) => {
    const percent = Math.max(0, Math.min(1, ratio || 0)) * 100;
    return `<div class="rh-bar"><i style="width:${percent.toFixed(1)}%"></i></div>`;
  };

  // src/format.js
  var WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
  var pad2 = (value) => String(value).padStart(2, "0");
  var todayKey = (date = /* @__PURE__ */ new Date()) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  var parseDateKey = (key) => {
    const [y, m, d] = String(key || "").split("-").map(Number);
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  };
  var monthDay = (key) => {
    const date = parseDateKey(key);
    if (!date) return "—";
    return `${date.getMonth() + 1}月${date.getDate()}日`;
  };
  var weekday = (key) => {
    const date = parseDateKey(key);
    return date ? WEEKDAYS[date.getDay()] : "";
  };
  var greeting = () => {
    const hour = (/* @__PURE__ */ new Date()).getHours();
    if (hour < 6) return "夜深了";
    if (hour < 11) return "早上好";
    if (hour < 14) return "中午好";
    if (hour < 18) return "下午好";
    return "晚上好";
  };
  var isNum = (value) => typeof value === "number" && Number.isFinite(value) && value >= 0;
  var fmtSteps = (value) => isNum(value) ? Math.round(value).toLocaleString("zh-CN") : "—";
  var fmtSleep = (minutes) => {
    if (!isNum(minutes)) return "—";
    const h = Math.floor(minutes / 60);
    const m = Math.round(minutes % 60);
    if (h <= 0) return `${m} 分`;
    return `${h} 小时${m > 0 ? ` ${m} 分` : ""}`;
  };
  var fmtBpm = (value) => isNum(value) && value > 0 ? String(Math.round(value)) : "—";
  var fmtSpo2 = (value) => isNum(value) && value > 0 ? value.toFixed(1).replace(/\.0$/, "") : "—";
  var fmtWeight = (value) => isNum(value) && value > 0 ? value.toFixed(1).replace(/\.0$/, "") : "—";
  var compare = (current, previous, unit = "") => {
    if (!isNum(current) || !isNum(previous) || previous === 0) {
      return { text: "", dir: "none" };
    }
    const diff = current - previous;
    const ratio = Math.abs(diff / previous);
    if (ratio < 0.01) return { text: "持平", dir: "flat" };
    const arrow = diff > 0 ? "↑" : "↓";
    const readable = Math.abs(diff) >= 100 ? Math.round(Math.abs(diff)).toLocaleString("zh-CN") : Math.abs(diff).toFixed(1).replace(/\.0$/, "");
    return { text: `${arrow}${readable}${unit}`, dir: diff > 0 ? "up" : "down" };
  };
  var fmtTime = (timestamp) => {
    if (!timestamp) return "尚未读取";
    const date = new Date(timestamp);
    return `${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  };

  // src/derive.js
  var METRICS = {
    steps: { label: "步数", unit: "步", goal: 8e3, higherBetter: true },
    sleep: { label: "睡眠", unit: "小时", goal: 8, higherBetter: true },
    heart: { label: "心率", unit: "bpm", goal: 0, higherBetter: false },
    spo2: { label: "血氧", unit: "%", goal: 95, higherBetter: true },
    weight: { label: "体重", unit: "kg", goal: 0, higherBetter: false }
  };
  var findRow = (cache, dateKey) => {
    if (!cache || !Array.isArray(cache.days)) return null;
    return cache.days.find((row2) => row2 && row2.date === dateKey) || null;
  };
  var todayRow = (cache) => findRow(cache, todayKey());
  var previousRow = (cache) => {
    if (!cache || !Array.isArray(cache.days)) return null;
    const key = todayKey();
    const index = cache.days.findIndex((row2) => row2 && row2.date === key);
    if (index > 0) return cache.days[index - 1];
    if (index < 0) return cache.days[cache.days.length - 2] || null;
    return null;
  };
  var metricValue = (row2, metric) => {
    if (!row2) return null;
    switch (metric) {
      case "steps":
        return typeof row2.steps === "number" ? row2.steps : null;
      case "sleep":
        return typeof row2.sleepMinutes === "number" ? row2.sleepMinutes / 60 : null;
      case "heart":
        return typeof row2.heartAvg === "number" ? row2.heartAvg : null;
      case "spo2":
        return typeof row2.spo2 === "number" ? row2.spo2 : null;
      case "weight":
        return typeof row2.weightKg === "number" ? row2.weightKg : null;
      default:
        return null;
    }
  };
  var series = (cache, metric, days) => {
    if (!cache || !Array.isArray(cache.days)) return [];
    const slice = cache.days.slice(-days);
    return slice.map((row2) => ({
      date: row2.date,
      value: metricValue(row2, metric)
    }));
  };
  var stats = (points) => {
    const values = points.map((p) => p.value).filter((v) => typeof v === "number");
    if (!values.length) {
      return { count: 0, avg: null, max: null, min: null, goalDays: 0 };
    }
    const sum = values.reduce((acc, v) => acc + v, 0);
    return {
      count: values.length,
      avg: sum / values.length,
      max: Math.max(...values),
      min: Math.min(...values),
      goalDays: 0
    };
  };
  var goalDays = (points, metric) => {
    const config = METRICS[metric];
    if (!config || !config.goal) return 0;
    return points.filter((point) => {
      if (typeof point.value !== "number") return false;
      return config.higherBetter ? point.value >= config.goal : point.value <= config.goal;
    }).length;
  };
  var weekCompare = (cache, metric) => {
    if (!cache || !Array.isArray(cache.days)) return null;
    const rows = cache.days.slice();
    const last7 = rows.slice(-7);
    const prev7 = rows.slice(-14, -7);
    const average = (list) => {
      const values = list.map((row2) => metricValue(row2, metric)).filter((v) => typeof v === "number");
      if (!values.length) return null;
      return values.reduce((acc, v) => acc + v, 0) / values.length;
    };
    const current = average(last7);
    const previous = average(prev7);
    if (current === null && previous === null) return null;
    return {
      current,
      previous,
      delta: current !== null && previous !== null && previous !== 0 ? (current - previous) / previous * 100 : null
    };
  };
  var progress = (value, goal) => {
    if (typeof value !== "number" || !goal) return 0;
    return Math.max(0, Math.min(1, value / goal));
  };
  var sleepSummary = (minutes) => {
    if (typeof minutes !== "number") return "—";
    if (minutes >= 420) return "睡眠充足";
    if (minutes >= 300) return "睡眠偏少";
    return "睡眠不足";
  };
  var healthSummary = (row2, resting) => {
    if (!row2) return "还没有读到今天的健康数据";
    const parts = [];
    if (typeof row2.steps === "number") {
      parts.push(row2.steps >= 8e3 ? "步数达标" : `还差 ${Math.max(0, 8e3 - row2.steps).toLocaleString("zh-CN")} 步`);
    }
    if (typeof row2.sleepMinutes === "number") {
      parts.push(sleepSummary(row2.sleepMinutes));
    }
    if (typeof resting === "number" && resting > 0) {
      parts.push(resting <= 70 ? "静息心率平稳" : "静息心率偏高");
    }
    return parts.length ? parts.join(" · ") : "数据还不够，先戴一天手环吧";
  };

  // src/views/overview.js
  var trendHtml = (current, previous, unit) => {
    const result = compare(current, previous, unit);
    if (!result.text) return '<span class="rh-trend flat">—</span>';
    return `<span class="rh-trend ${result.dir}">${result.text}</span>`;
  };
  var renderOverview = ({ cache, status }) => {
    const today = todayRow(cache);
    const previous = previousRow(cache);
    const resting = cache && typeof cache.restingHeartRate === "number" ? cache.restingHeartRate : null;
    const heartValue = today && typeof today.heartAvg === "number" ? today.heartAvg : resting;
    const steps = today ? today.steps : null;
    const sleepMinutes = today ? today.sleepMinutes : null;
    const spo2 = today ? today.spo2 : null;
    const weight = today ? today.weightKg : null;
    const stepsGoal = 8e3;
    const sleepGoal = 480;
    const pill = status && status.available ? `<button class="rh-chip is-on" data-act="go-settings"><i></i>Health Connect</button>` : `<button class="rh-chip is-off" data-act="go-settings"><i></i>未连接</button>`;
    return `
    <div class="rh-view rh-overview">
      <div class="rh-top">
        <div>
          <div class="rh-hello">${greeting()}</div>
          <div class="rh-date">${monthDay(todayKeySafe(cache))} ${weekday(todayKeySafe(cache))}</div>
        </div>
        ${pill}
      </div>

      <div class="rh-card rh-hero">
        <div class="rh-hero-info">
          <div class="rh-hero-label">今日心率</div>
          <div class="rh-hero-main">${fmtBpm(heartValue)}<small>bpm</small></div>
          <div class="rh-hero-sub">静息 <b>${fmtBpm(resting)}</b> bpm · 睡眠 <b>${fmtSleep(sleepMinutes)}</b></div>
        </div>
        ${ring({
      value: heartValue,
      min: 45,
      max: 150,
      size: 132,
      stroke: 10,
      caption: sleepSummary(sleepMinutes),
      unit: "bpm",
      tone: "heart"
    })}
      </div>

      <div class="rh-grid">
        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">步数</span>
            <span class="rh-metric-emoji">👟</span>
          </div>
          <div class="rh-metric-value">${fmtSteps(steps)}<span>步</span></div>
          <div class="rh-metric-foot">${trendHtml(steps, previous && previous.steps, "")}<span>较昨日</span></div>
          ${bar(progress(steps, stepsGoal))}
        </div>

        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">睡眠</span>
            <span class="rh-metric-emoji">🌙</span>
          </div>
          <div class="rh-metric-value">${fmtSleep(sleepMinutes)}</div>
          <div class="rh-metric-foot">${trendHtml(sleepMinutes, previous && previous.sleepMinutes, "分")}<span>较昨日</span></div>
          ${bar(progress(sleepMinutes, sleepGoal))}
        </div>

        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">血氧</span>
            <span class="rh-metric-emoji">🫁</span>
          </div>
          <div class="rh-metric-value">${fmtSpo2(spo2)}<span>%</span></div>
          <div class="rh-metric-foot">${trendHtml(spo2, previous && previous.spo2, "%")}<span>较昨日</span></div>
          ${bar(progress(typeof spo2 === "number" ? spo2 - 90 : null, 10))}
        </div>

        <div class="rh-metric">
          <div class="rh-metric-top">
            <span class="rh-metric-label">体重</span>
            <span class="rh-metric-emoji">⚖️</span>
          </div>
          <div class="rh-metric-value">${fmtWeight(weight)}<span>kg</span></div>
          <div class="rh-metric-foot">${trendHtml(weight, previous && previous.weightKg, "kg")}<span>较昨日</span></div>
          ${bar(0)}
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">今日目标</div>
        <div class="rh-goal">
          <span class="rh-goal-name">步数</span>
          ${bar(progress(steps, stepsGoal))}
          <span class="rh-goal-value">${steps === null || steps === void 0 ? "—" : `${Math.round(steps / stepsGoal * 100)}%`}</span>
        </div>
        <div class="rh-goal">
          <span class="rh-goal-name">睡眠</span>
          ${bar(progress(sleepMinutes, sleepGoal))}
          <span class="rh-goal-value">${sleepMinutes === null || sleepMinutes === void 0 ? "—" : `${Math.round(sleepMinutes / sleepGoal * 100)}%`}</span>
        </div>
        <div class="rh-goal">
          <span class="rh-goal-name">静息心率</span>
          ${bar(typeof resting === "number" && resting > 0 ? Math.max(0, Math.min(1, (75 - resting) / 25)) : 0)}
          <span class="rh-goal-value">${fmtBpm(resting)}</span>
        </div>
        <div class="rh-summary">${healthSummary(today, resting)}</div>
      </div>
    </div>
  `;
  };
  var todayKeySafe = (cache) => {
    if (cache && Array.isArray(cache.days) && cache.days.length) {
      return cache.days[cache.days.length - 1].date;
    }
    const now = /* @__PURE__ */ new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };

  // src/views/trends.js
  var METRIC_ORDER = ["steps", "sleep", "heart", "spo2", "weight"];
  var formatValue = (metric, value) => {
    if (typeof value !== "number") return "—";
    if (metric === "steps") return Math.round(value).toLocaleString("zh-CN");
    if (metric === "sleep") return value.toFixed(1);
    if (metric === "weight") return value.toFixed(1);
    if (metric === "spo2") return value.toFixed(1).replace(/\.0$/, "");
    return String(Math.round(value));
  };
  var renderTrends = ({ cache, view }) => {
    const metric = METRICS[view.metric] ? view.metric : "steps";
    const range = view.range === 30 ? 30 : 7;
    const config = METRICS[metric];
    const points = series(cache, metric, range);
    const summary = stats(points);
    const reached = goalDays(points, metric);
    const week = weekCompare(cache, metric);
    const chips = METRIC_ORDER.map((key) => {
      const item = METRICS[key];
      return `<button class="rh-pill${key === metric ? " is-active" : ""}" data-act="metric" data-value="${key}">${item.label}</button>`;
    }).join("");
    const statCells = [
      { label: "平均", value: formatValue(metric, summary.avg) },
      { label: "最高", value: formatValue(metric, summary.max) },
      { label: "最低", value: formatValue(metric, summary.min) },
      { label: config.goal ? "达标天数" : "记录天数", value: config.goal ? String(reached) : String(summary.count) }
    ].map(
      (cell) => `<div class="rh-stat"><div class="rh-stat-value">${cell.value}</div><div class="rh-stat-label">${cell.label}</div></div>`
    ).join("");
    return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">趋势</div>
          <div class="rh-date">最近 ${range} 天 · ${config.label}</div>
        </div>
      </div>

      <div class="rh-chips">${chips}</div>

      <div class="rh-card">
        <div class="rh-segment" style="margin-bottom:14px">
          <button data-act="range" data-value="7" class="${range === 7 ? "is-active" : ""}">7 天</button>
          <button data-act="range" data-value="30" class="${range === 30 ? "is-active" : ""}">30 天</button>
        </div>
        ${line({
      points,
      unit: config.unit === "bpm" || config.unit === "%" ? "" : config.unit,
      higherBetter: config.higherBetter
    })}
      </div>

      <div class="rh-card">
        <div class="rh-stats">${statCells}</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">本周与上周</div>
        ${compareBars({
      current: week ? week.current : null,
      previous: week ? week.previous : null,
      unit: config.unit === "小时" ? " h" : "",
      formatter: (value) => formatValue(metric, value)
    })}
        <div class="rh-note">${week && week.delta !== null ? `较上周${week.delta >= 0 ? "上升" : "下降"} ${Math.abs(week.delta).toFixed(1)}%` : "两周数据不足，暂时无法对比"}</div>
      </div>
    </div>
  `;
  };

  // src/views/records.js
  var dateStrip = (cache, selected) => {
    const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
    if (!days.length) return "";
    return days.map((row2) => {
      const date = parseDateKey(row2.date);
      const hasData = ["steps", "sleepMinutes", "heartAvg", "spo2", "weightKg"].some(
        (key) => typeof row2[key] === "number"
      );
      return `<button class="rh-date-item${row2.date === selected ? " is-active" : ""}" data-act="date" data-value="${row2.date}">
        <span>${date ? `${date.getMonth() + 1}/${date.getDate()}` : "—"}</span>
        <b>${weekday(row2.date).replace("周", "")}</b>
        <i class="rh-date-dot" style="opacity:${hasData ? 1 : 0}"></i>
      </button>`;
    }).join("");
  };
  var row = ({ icon, title, desc, value, unit, muted }) => `
  <div class="rh-row${muted ? " rh-row-muted" : ""}">
    <div class="rh-row-left">
      <span class="rh-row-ico">${icon}</span>
      <div>
        <div class="rh-row-title">${title}</div>
        <div class="rh-row-desc">${desc}</div>
      </div>
    </div>
    <div class="rh-row-value">${value}${unit ? `<span>${unit}</span>` : ""}</div>
  </div>
`;
  var renderRecords = ({ cache, view }) => {
    const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
    const selected = view.date || (days.length ? days[days.length - 1].date : "");
    if (!days.length) {
      return `
      <div class="rh-view">
        <div class="rh-top"><div><div class="rh-hello">记录</div><div class="rh-date">按日查看</div></div></div>
        <div class="rh-card"><div class="rh-empty">还没有读到数据<br />点击右下角刷新，或先在设置里完成授权</div></div>
      </div>
    `;
    }
    const record = findRow(cache, selected) || {};
    const missing = (key) => typeof record[key] !== "number";
    return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">记录</div>
          <div class="rh-date">${monthDay(selected)} ${weekday(selected)}</div>
        </div>
        <button class="rh-chip" data-act="refresh"><i></i>刷新</button>
      </div>

      <div class="rh-dates">${dateStrip(cache, selected)}</div>

      <div class="rh-card">
        ${row({ icon: "👟", title: "步数", desc: "目标 8000 步", value: fmtSteps(record.steps), unit: "步", muted: missing("steps") })}
        ${row({ icon: "🌙", title: "睡眠", desc: "目标 8 小时", value: fmtSleep(record.sleepMinutes), unit: "", muted: missing("sleepMinutes") })}
        ${row({
      icon: "❤️",
      title: "心率",
      desc: missing("heartAvg") ? "未授权或无记录" : `区间 ${fmtBpm(record.heartMin)} - ${fmtBpm(record.heartMax)} bpm`,
      value: fmtBpm(record.heartAvg),
      unit: "bpm",
      muted: missing("heartAvg")
    })}
        ${row({ icon: "🫁", title: "血氧", desc: "当日平均", value: fmtSpo2(record.spo2), unit: "%", muted: missing("spo2") })}
        ${row({ icon: "⚖️", title: "体重", desc: "当日最后一次", value: fmtWeight(record.weightKg), unit: "kg", muted: missing("weightKg") })}
      </div>

      <div class="rh-card">
        <div class="rh-section-title">导出</div>
        <div class="rh-note">导出文件会保存到「下载 / RocheBackups」目录，包含最近 30 天的日汇总。</div>
        <div class="rh-actions">
          <button class="rh-btn rh-btn-primary" data-act="export-csv">导出 CSV</button>
          <button class="rh-btn" data-act="export-json">导出 JSON</button>
        </div>
      </div>
    </div>
  `;
  };

  // src/views/settings.js
  var PERMISSION_LABEL = {
    READ_STEPS: "步数",
    READ_SLEEP: "睡眠",
    READ_HEART_RATE: "心率",
    READ_RESTING_HEART_RATE: "静息心率",
    READ_OXYGEN_SATURATION: "血氧",
    READ_WEIGHT: "体重"
  };
  var permissionList = (granted) => {
    const list = Array.isArray(granted) ? granted : [];
    return Object.keys(PERMISSION_LABEL).map((key) => {
      const on = list.some((item) => String(item).includes(key));
      return `<span class="rh-perm${on ? " is-on" : ""}">${PERMISSION_LABEL[key]}</span>`;
    }).join("");
  };
  var statusText = (status) => {
    if (!status) return "正在检测…";
    if (!status.available) {
      if (status.sdkStatus === "provider_update_required") return "需要更新 Health Connect";
      if (status.sdkStatus === "unavailable") return "Health Connect 不可用";
      return "原生桥未安装（需要更新 Roche APK）";
    }
    if (!status.allGranted) return "部分指标尚未授权";
    return "已授权全部指标";
  };
  var renderSettings = ({ status, settings, cache, appVersion }) => {
    const theme = settings.theme || "dark";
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
          <button data-act="theme" data-value="dark" class="${theme === "dark" ? "is-active" : ""}">深色</button>
          <button data-act="theme" data-value="light" class="${theme === "light" ? "is-active" : ""}">浅色</button>
          <button data-act="theme" data-value="system" class="${theme === "system" ? "is-active" : ""}">跟随系统</button>
        </div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">健康数据权限</div>
        <div class="rh-row" style="border-bottom:0;padding-top:4px">
          <div class="rh-row-left">
            <span class="rh-row-ico">🔐</span>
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
            <span class="rh-row-ico">💬</span>
            <div>
              <div class="rh-row-title">注入主聊天</div>
              <div class="rh-row-desc">开启后角色能读到今日健康概况</div>
            </div>
          </div>
          <button class="rh-switch${inject ? " is-on" : ""}" data-act="toggle-inject"><i></i></button>
        </div>
        <div class="rh-note">最后读取：${fmtTime(cache && cache.fetchedAt)}；数据超过 6 小时后不再注入，避免角色用到过时信息。</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">数据</div>
        <div class="rh-row" style="padding-top:4px">
          <div class="rh-row-left">
            <span class="rh-row-ico">🗂️</span>
            <div>
              <div class="rh-row-title">本地缓存</div>
              <div class="rh-row-desc">最近 ${dayCount} 天的日汇总</div>
            </div>
          </div>
          <button class="rh-btn" data-act="refresh">刷新</button>
        </div>
        <div class="rh-row" style="border-bottom:0">
          <div class="rh-row-left">
            <span class="rh-row-ico">🧹</span>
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
      </div>
    </div>
  `;
  };

  // src/chat.js
  var FRESH_WINDOW_MS = 6 * 60 * 60 * 1e3;
  var buildContext = ({ cache, settings }) => {
    if (!settings || !settings.inject) return null;
    if (!cache || !cache.fetchedAt) return null;
    if (Date.now() - cache.fetchedAt > FRESH_WINDOW_MS) return null;
    const row2 = todayRow(cache);
    if (!row2) return null;
    const resting = typeof cache.restingHeartRate === "number" && cache.restingHeartRate > 0 ? cache.restingHeartRate : null;
    const lines = [];
    lines.push("【用户今日健康概况 · 来自手机 Health Connect】");
    lines.push(`日期：${monthDay(row2.date)}`);
    let hasData = false;
    if (typeof row2.steps === "number") {
      lines.push(`步数：${fmtSteps(row2.steps)} 步`);
      hasData = true;
    }
    if (typeof row2.sleepMinutes === "number") {
      lines.push(`睡眠：${fmtSleep(row2.sleepMinutes)}`);
      hasData = true;
    }
    if (typeof row2.heartAvg === "number") {
      const range = typeof row2.heartMin === "number" && typeof row2.heartMax === "number" ? `（区间 ${fmtBpm(row2.heartMin)}–${fmtBpm(row2.heartMax)}）` : "";
      lines.push(`心率均值：${fmtBpm(row2.heartAvg)} bpm${range}`);
      hasData = true;
    }
    if (resting !== null) {
      lines.push(`静息心率：${fmtBpm(resting)} bpm`);
      hasData = true;
    }
    if (typeof row2.spo2 === "number") {
      lines.push(`血氧：${fmtSpo2(row2.spo2)}%`);
      hasData = true;
    }
    if (typeof row2.weightKg === "number") {
      lines.push(`体重：${fmtWeight(row2.weightKg)} kg`);
      hasData = true;
    }
    if (!hasData) return null;
    lines.push(
      "这些是设备同步来的客观数据。请在对话里自然地体现你注意到了对方今天的身体状态，不要逐条复述数字，不要编造这里没有给出的指标，也不要把它当成医疗诊断。"
    );
    return lines.join("\n");
  };
  var buildSnapshot = ({ cache }) => {
    const row2 = cache ? todayRow(cache) : null;
    if (!row2) return { available: false };
    return {
      available: true,
      date: row2.date,
      steps: typeof row2.steps === "number" ? row2.steps : null,
      sleepMinutes: typeof row2.sleepMinutes === "number" ? row2.sleepMinutes : null,
      heartAvg: typeof row2.heartAvg === "number" ? row2.heartAvg : null,
      heartMin: typeof row2.heartMin === "number" ? row2.heartMin : null,
      heartMax: typeof row2.heartMax === "number" ? row2.heartMax : null,
      restingHeartRate: cache && cache.restingHeartRate > 0 ? cache.restingHeartRate : null,
      spo2: typeof row2.spo2 === "number" ? row2.spo2 : null,
      weightKg: typeof row2.weightKg === "number" ? row2.weightKg : null,
      fetchedAt: cache.fetchedAt || null
    };
  };

  // src/exporter.js
  var CSV_COLUMNS = [
    ["date", "日期"],
    ["steps", "步数"],
    ["sleepMinutes", "睡眠分钟"],
    ["heartAvg", "心率均值"],
    ["heartMin", "心率最低"],
    ["heartMax", "心率最高"],
    ["spo2", "血氧"],
    ["weightKg", "体重kg"]
  ];
  var downloads = () => {
    const cap = typeof window !== "undefined" ? window.Capacitor : null;
    if (!cap || !cap.Plugins) return null;
    return cap.Plugins.RocheDownloads || null;
  };
  var stamp = () => {
    const now = /* @__PURE__ */ new Date();
    const pad = (value) => String(value).padStart(2, "0");
    return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;
  };
  var writeTextFile = async (fileName, mimeType, text) => {
    const plugin = downloads();
    if (!plugin) {
      throw new Error("没有可用的导出接口（需要 Roche APK）");
    }
    const begun = await plugin.beginTextFile({ fileName, mimeType });
    const fileId = begun && begun.fileId;
    if (!fileId) {
      throw new Error("创建文件失败");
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
      }
      throw error;
    }
  };
  var escapeCsv = (value) => {
    if (value === null || value === void 0 || Number.isNaN(value)) return "";
    const text = String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  var exportCsv = async (cache) => {
    const days = cache && Array.isArray(cache.days) ? cache.days : [];
    const header = CSV_COLUMNS.map(([, label]) => escapeCsv(label)).join(",");
    const rows = days.map((day) => CSV_COLUMNS.map(([key]) => escapeCsv(day[key])).join(","));
    const content = [header, ...rows].join("\r\n");
    return writeTextFile(`roche-health-${stamp()}.csv`, "text/csv", content);
  };
  var exportJson = async (cache) => {
    const payload = {
      source: "roche-health",
      exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
      fetchedAt: cache && cache.fetchedAt ? cache.fetchedAt : null,
      restingHeartRate: cache ? cache.restingHeartRate : null,
      days: cache && Array.isArray(cache.days) ? cache.days : []
    };
    return writeTextFile(
      `roche-health-${stamp()}.json`,
      "application/json",
      JSON.stringify(payload, null, 2)
    );
  };

  // src/main.js
  var ROOT = "roche-plugin-roche-health";
  var VERSION = true ? "0.1.0" : "0.0.0";
  var REFRESH_INTERVAL = 5 * 60 * 1e3;
  var DOCK = [
    { id: "overview", label: "概览", icon: "🫀" },
    { id: "trends", label: "趋势", icon: "📈" },
    { id: "records", label: "记录", icon: "🗓️" },
    { id: "settings", label: "设置", icon: "⚙️" }
  ];
  var state = {
    container: null,
    roche: null,
    root: null,
    view: "overview",
    metric: "steps",
    range: 7,
    date: "",
    settings: { ...DEFAULT_SETTINGS },
    status: null,
    cache: null,
    loading: false,
    error: "",
    timer: null,
    onClick: null,
    onSchemeChange: null
  };
  var resolveTheme = (preference) => {
    if (preference === "system") {
      const query = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
      return query && query.matches ? "light" : "dark";
    }
    return preference === "light" ? "light" : "dark";
  };
  var normalizeCache = (result) => {
    const days = result && Array.isArray(result.days) ? result.days.slice() : [];
    return {
      fetchedAt: result && typeof result.fetchedAt === "number" ? result.fetchedAt : Date.now(),
      granted: result && Array.isArray(result.granted) ? result.granted : [],
      restingHeartRate: result && typeof result.restingHeartRate === "number" ? result.restingHeartRate : -1,
      days
    };
  };
  var latestDate = () => {
    if (state.cache && Array.isArray(state.cache.days) && state.cache.days.length) {
      return state.cache.days[state.cache.days.length - 1].date;
    }
    return todayKey();
  };
  var viewHtml = () => {
    if (state.view === "trends") {
      return renderTrends({ cache: state.cache, view: state });
    }
    if (state.view === "records") {
      return renderRecords({ cache: state.cache, view: { ...state, date: state.date || latestDate() } });
    }
    if (state.view === "settings") {
      return renderSettings({
        status: state.status,
        settings: state.settings,
        cache: state.cache,
        appVersion: VERSION
      });
    }
    return renderOverview({ cache: state.cache, status: state.status });
  };
  var dockHtml = () => `<nav class="rh-dock">${DOCK.map(
    (item) => `<button class="rh-dock-item${state.view === item.id ? " is-active" : ""}" data-act="nav" data-value="${item.id}">
      <span class="rh-dock-ico">${item.icon}</span>
      <span>${item.label}</span>
    </button>`
  ).join("")}</nav>`;
  var render = () => {
    if (!state.root) return;
    state.root.dataset.theme = resolveTheme(state.settings.theme);
    const app = state.root.querySelector(".rh-app");
    if (!app) return;
    const banner = !state.status ? "" : !state.status.available ? `<div class="rh-card rh-banner">${state.status.sdkStatus === "provider_update_required" ? "Health Connect 需要更新后才能读取数据" : "当前 Roche 未包含健康原生桥，更新到最新 APK 后即可读取"}</div>` : "";
    app.innerHTML = `
    <main class="rh-main">${banner}${viewHtml()}</main>
    ${dockHtml()}
  `;
  };
  var toast = (message) => {
    if (!state.root) return;
    const node = document.createElement("div");
    node.className = "rh-toast";
    node.textContent = message;
    state.root.appendChild(node);
    setTimeout(() => {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 2400);
  };
  var refresh = async () => {
    if (state.loading) return;
    if (!state.status || !state.status.available) return;
    state.loading = true;
    render();
    try {
      const result = await readDaily(30);
      state.cache = normalizeCache(result);
      await saveCache(state.roche, state.cache);
      state.error = "";
      if (!state.date) state.date = latestDate();
    } catch (error) {
      state.error = error && error.message ? error.message : "读取失败";
    } finally {
      state.loading = false;
      render();
    }
  };
  var scrollTop = () => {
    const main = state.root && state.root.querySelector(".rh-main");
    if (main) main.scrollTop = 0;
  };
  var onClick = async (event) => {
    const target = event.target && event.target.closest ? event.target.closest("[data-act]") : null;
    if (!target || !state.root || !state.root.contains(target)) return;
    const act = target.dataset.act;
    const value = target.dataset.value;
    switch (act) {
      case "nav":
        if (state.view === value) return;
        state.view = value;
        render();
        scrollTop();
        return;
      case "refresh":
        if (!state.status || !state.status.available) {
          toast("还没有可用的健康原生桥");
          return;
        }
        await refresh();
        return;
      case "metric":
        state.metric = value;
        render();
        return;
      case "range":
        state.range = Number(value) === 30 ? 30 : 7;
        render();
        return;
      case "date":
        state.date = value;
        render();
        return;
      case "theme":
        state.settings.theme = value;
        await saveSettings(state.roche, state.settings);
        render();
        return;
      case "toggle-inject":
        state.settings.inject = !state.settings.inject;
        await saveSettings(state.roche, state.settings);
        render();
        toast(state.settings.inject ? "已开启健康概况注入" : "已关闭注入");
        return;
      case "grant":
        try {
          await requestHealthPermissions();
          state.status = await probe();
          toast(state.status.allGranted ? "已获得全部授权" : "授权已更新");
          if (state.status.allGranted) await refresh();
          else render();
        } catch (error) {
          toast(error && error.message ? error.message : "请求授权失败");
        }
        return;
      case "open-hc":
        try {
          await openHealthSettings();
        } catch (error) {
          toast("当前设备无法打开 Health Connect 设置");
        }
        return;
      case "go-settings":
        state.view = "settings";
        render();
        scrollTop();
        return;
      case "clear-cache":
        await clearCache(state.roche);
        state.cache = null;
        state.date = "";
        render();
        toast("本地缓存已清空");
        return;
      case "export-csv":
      case "export-json":
        if (!state.cache || !state.cache.days.length) {
          toast("还没有可导出的数据");
          return;
        }
        try {
          const result = act === "export-csv" ? await exportCsv(state.cache) : await exportJson(state.cache);
          toast(`已导出到 ${result.location || "下载目录"}`);
        } catch (error) {
          toast(error && error.message ? error.message : "导出失败");
        }
        return;
      default:
        return;
    }
  };
  var mount = async (container, roche) => {
    state.container = container;
    state.roche = roche;
    const root = document.createElement("div");
    root.className = ROOT;
    root.dataset.theme = resolveTheme(state.settings.theme);
    root.innerHTML = `<style>${css()}</style><div class="rh-app"></div>`;
    container.appendChild(root);
    state.root = root;
    state.onClick = onClick;
    root.addEventListener("click", state.onClick);
    if (window.matchMedia) {
      const query = window.matchMedia("(prefers-color-scheme: light)");
      state.onSchemeChange = () => {
        if (state.settings.theme === "system") render();
      };
      if (query.addEventListener) query.addEventListener("change", state.onSchemeChange);
    }
    render();
    state.settings = await loadSettings(roche);
    const cached = await loadCache(roche);
    if (cached) {
      state.cache = cached;
      state.date = latestDate();
    }
    render();
    state.status = await probe();
    render();
    if (state.status.available && state.status.allGranted) {
      await refresh();
    }
    if (state.timer) clearInterval(state.timer);
    state.timer = setInterval(() => {
      if (state.status && state.status.available) refresh();
    }, REFRESH_INTERVAL);
  };
  var unmount = (container) => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    if (window.matchMedia && state.onSchemeChange) {
      const query = window.matchMedia("(prefers-color-scheme: light)");
      if (query.removeEventListener) query.removeEventListener("change", state.onSchemeChange);
    }
    if (state.root && state.onClick) {
      state.root.removeEventListener("click", state.onClick);
    }
    state.root = null;
    state.roche = null;
    state.container = null;
    state.onClick = null;
    state.onSchemeChange = null;
    if (container) container.replaceChildren();
  };
  var register = () => {
    if (!window.RochePlugin || typeof window.RochePlugin.register !== "function") {
      console.warn("[roche-health] 未检测到 RochePlugin 运行时，插件未注册");
      return;
    }
    window.RochePlugin.register({
      id: "roche-health",
      name: "Roche 健康",
      version: VERSION,
      apps: [
        {
          id: "roche-health-home",
          name: "健康",
          icon: "heart",
          iconImage: "",
          mount,
          unmount
        }
      ],
      chat: {
        scope: { conversationTypes: ["direct", "group"] },
        contextProvider: () => {
          try {
            return buildContext({ cache: state.cache, settings: state.settings });
          } catch (error) {
            return null;
          }
        },
        tools: [
          {
            id: "health_today",
            description: "查询用户今天的健康数据（步数、睡眠、心率、血氧、体重）。仅在对话确实需要身体状态时调用。",
            parameters: { type: "object", properties: {} },
            execute: () => {
              try {
                return buildSnapshot({ cache: state.cache });
              } catch (error) {
                return { available: false };
              }
            }
          }
        ]
      }
    });
  };
  register();
})();
