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
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 520px;
  margin: 0 auto;
}

/* 卡片详情弹层（绝对定位在 .rh-app 内，不使用 position:fixed） */
${R} .rh-sheet-mask {
  position: absolute;
  inset: 0;
  background: rgba(4, 8, 14, 0.55);
  backdrop-filter: blur(2px);
  animation: rh-fade 0.16s ease both;
  z-index: 20;
}
${R} .rh-sheet {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 78%;
  display: flex;
  flex-direction: column;
  background: var(--rh-bg-b);
  border-radius: 22px 22px 0 0;
  border-top: 1px solid var(--rh-border);
  box-shadow: 0 -18px 40px rgba(4, 10, 18, 0.28);
  animation: rh-sheet-up 0.22s cubic-bezier(0.22, 0.8, 0.3, 1) both;
  z-index: 21;
  padding-bottom: env(safe-area-inset-bottom);
}
${R} .rh-sheet-head {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 18px 10px;
  font-size: 16px;
  font-weight: 600;
}
${R} .rh-sheet-close {
  border: 0;
  background: var(--rh-track);
  color: var(--rh-sub);
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
${R} .rh-sheet-close:active { opacity: 0.6; }
${R} .rh-sheet-body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 0 18px 18px;
}
${R} .rh-sheet-sep {
  margin: 16px 0 8px;
  font-size: 11px;
  color: var(--rh-sub);
}
${R} .rh-kv {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  padding: 9px 0;
  border-bottom: 1px solid var(--rh-border);
  font-size: 13px;
}
${R} .rh-kv:last-child { border-bottom: 0; }
${R} .rh-kv-label {
  color: var(--rh-sub);
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}
${R} .rh-kv-label i {
  font-style: normal;
  font-size: 10px;
  opacity: 0.7;
}
${R} .rh-kv-value {
  color: var(--rh-text);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

@keyframes rh-sheet-up {
  from { transform: translateY(24px); opacity: 0.6; }
  to { transform: translateY(0); opacity: 1; }
}
@keyframes rh-fade {
  from { opacity: 0; }
  to { opacity: 1; }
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
${R} .rh-chip:active { background: var(--rh-card-strong); }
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
  padding-bottom: 18px;
}

/* 只有切换 tab 时才播放入场动效，页内重渲染不重播 */
${R} .rh-view.is-animating {
  animation: rh-rise 0.22s ease both;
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

${R} .rh-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
  /* 同一行的两张卡等高，矮卡把进度条压到底，不留空洞 */
  align-items: stretch;
}
${R} .rh-metric {
  background: var(--rh-card);
  border: 1px solid var(--rh-border);
  border-radius: 18px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  min-width: 0;
  cursor: pointer;
  transition: background 0.16s ease;
}
${R} .rh-metric:active { background: var(--rh-card-strong); }
${R} .rh-metric-top { display: flex; align-items: center; justify-content: space-between; }
${R} .rh-metric-label { font-size: 12px; color: var(--rh-sub); }
${R} .rh-metric-emoji { font-size: 13px; opacity: 0.85; }
${R} .rh-metric-value {
  font-size: 26px;
  font-weight: 700;
  margin-top: 8px;
  letter-spacing: -0.4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
${R} .rh-metric-sub {
  margin-top: 5px;
  font-size: 10px;
  line-height: 1.5;
  color: var(--rh-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
${R} .rh-metric-value span { font-size: 11px; color: var(--rh-sub); margin-left: 3px; font-weight: 500; }
${R} .rh-metric-foot { display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 11px; color: var(--rh-sub); }
${R} .rh-trend { font-variant-numeric: tabular-nums; }
${R} .rh-trend.up { color: var(--rh-green); }
${R} .rh-trend.down { color: var(--rh-pink); }
${R} .rh-trend.flat { color: var(--rh-sub); }
${R} .rh-metric .rh-bar { margin-top: auto; padding-top: 10px; }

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
${R} .rh-dock-item:active { opacity: 0.6; }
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
${R} .rh-pill:active { opacity: 0.75; }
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
${R} .rh-btn:active { opacity: 0.7; }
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

/* ---------- 顶部退出入口 ---------- */
${R} .rh-greet {
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transition: opacity 0.12s ease;
}
${R} .rh-greet:active { opacity: 0.6; }

${R} .rh-hero-btn {
  width: auto;
  text-align: left;
  color: inherit;
  font: inherit;
  display: flex;
  align-items: center;
  gap: 14px;
}
${R} .rh-hero-foot {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
  font-size: 11px;
  color: var(--rh-accent);
}
${R} .rh-hero-foot span { color: var(--rh-sub); }

${R} .rh-metric-ico { color: var(--rh-sub); display: inline-flex; }

${R} .rh-metric-extra {
  margin-top: 6px;
  font-size: 10px;
  line-height: 1.5;
  color: var(--rh-sub);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

${R} .rh-updated {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 10px;
  font-size: 10px;
  color: var(--rh-sub);
  opacity: 0.8;
  border: 0;
  background: transparent;
  padding: 0;
  font-family: inherit;
  transition: opacity 0.12s ease;
}
${R} .rh-updated:active { opacity: 0.5; }

${R} .rh-top-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
}
${R} .rh-refresh i {
  font-style: normal;
  font-size: 11px;
  margin-left: 4px;
  color: inherit;
}
${R} .rh-refresh { color: var(--rh-sub); }
${R} .rh-refresh:active { opacity: 0.6; }

/* 分段控件 */
${R} .rh-seg {
  display: flex;
  gap: 6px;
  background: var(--rh-track);
  border-radius: 12px;
  padding: 3px;
}
${R} .rh-seg-item {
  flex: 1;
  border: 0;
  background: transparent;
  color: var(--rh-sub);
  font: inherit;
  font-size: 12px;
  padding: 7px 0;
  border-radius: 10px;
  transition: background 0.14s ease, color 0.14s ease;
}
${R} .rh-seg-item.is-on {
  background: var(--rh-card);
  color: var(--rh-text);
  font-weight: 600;
}

/* 注入预览 */
${R} .rh-preview {
  margin: 0;
  padding: 12px;
  border-radius: 12px;
  border: 1px solid var(--rh-border);
  background: var(--rh-card-strong);
  color: var(--rh-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  line-height: 1.7;
  white-space: pre-wrap;
  word-break: break-word;
  max-height: 168px;
  overflow: auto;
}

/* 经期表单 */
${R} .rh-period-form {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
${R} .rh-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 12px;
  color: var(--rh-sub);
}
${R} .rh-field input {
  flex: 0 0 55%;
  border-radius: 10px;
  border: 1px solid var(--rh-border);
  background: var(--rh-card-strong);
  color: var(--rh-text);
  font: inherit;
  font-size: 12px;
  padding: 8px 10px;
  outline: none;
}
${R} .rh-field input:focus { border-color: var(--rh-accent); }

/* ---------- 实时心率页 ---------- */
${R} .rh-back {
  border: 0;
  background: transparent;
  color: var(--rh-sub);
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 4px 6px 4px 0;
  font-size: 13px;
  transition: opacity 0.12s ease;
}
${R} .rh-back:active { opacity: 0.6; }

${R} .rh-live-hero {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 18px 16px;
  background:
    radial-gradient(85% 130% at 20% 0%, rgba(255, 77, 109, 0.16), transparent 62%),
    var(--rh-card);
}
${R} .rh-live-ring-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
}
${R} .rh-live-bpm { display: none; }
${R} .rh-live-meta { flex: 1; min-width: 0; }
${R} .rh-live-device {
  font-size: 15px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
${R} .rh-live-sub {
  font-size: 11px;
  color: var(--rh-sub);
  margin-top: 6px;
  line-height: 1.6;
}
${R} .rh-live-actions { margin-top: 12px; display: flex; gap: 8px; }
${R} .rh-live-msg {
  font-size: 12px;
  color: var(--rh-warn);
  line-height: 1.6;
}

${R} .rh-devices { display: flex; flex-direction: column; gap: 8px; }
${R} .rh-device {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  text-align: left;
  border: 1px solid var(--rh-border);
  background: var(--rh-card-strong);
  border-radius: 14px;
  padding: 11px 12px;
  color: var(--rh-text);
  transition: background 0.12s ease;
}
${R} .rh-device:active { background: var(--rh-track); }
${R} .rh-device-ico { color: var(--rh-accent); display: inline-flex; flex: 0 0 auto; }
${R} .rh-device-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
${R} .rh-device-name {
  font-size: 13px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
${R} .rh-device-addr {
  font-size: 10px;
  color: var(--rh-sub);
  font-variant-numeric: tabular-nums;
}
${R} .rh-device-go { color: var(--rh-sub); display: inline-flex; flex: 0 0 auto; }
${R} .rh-signal { display: inline-flex; align-items: flex-end; gap: 2px; height: 16px; flex: 0 0 auto; }
${R} .rh-signal i {
  width: 3px;
  border-radius: 2px;
  background: var(--rh-track);
  display: block;
}
${R} .rh-signal i.is-on { background: var(--rh-accent); }

${R} .rh-guide { display: flex; flex-direction: column; gap: 10px; margin-top: 4px; }
${R} .rh-guide-step { display: flex; align-items: center; gap: 10px; font-size: 12px; color: var(--rh-sub); }
${R} .rh-guide-step i {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 1px solid var(--rh-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-style: normal;
  font-size: 11px;
  color: var(--rh-text);
  flex: 0 0 auto;
}
${R} .rh-history { margin-top: 12px; font-size: 12px; color: var(--rh-sub); }
${R} .rh-history b { color: var(--rh-text); font-size: 16px; }

/* ---------- 注入配置 ---------- */
${R} .rh-perm {
  border: 0;
  font: inherit;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}
${R} .rh-perm:active { opacity: 0.7; }

${R} .rh-sub {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--rh-border);
}
${R} .rh-sub-label {
  font-size: 12px;
  color: var(--rh-sub);
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
${R} .rh-sub-label b {
  color: var(--rh-accent);
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}

${R} .rh-range {
  width: 100%;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  border-radius: 999px;
  background: var(--rh-track);
  outline: none;
}
${R} .rh-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--rh-accent);
  border: 2px solid var(--rh-bg-b);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

${R} .rh-template {
  width: 100%;
  min-height: 140px;
  resize: vertical;
  border-radius: 14px;
  border: 1px solid var(--rh-border);
  background: var(--rh-card-strong);
  color: var(--rh-text);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
  line-height: 1.7;
  padding: 12px;
  outline: none;
}
${R} .rh-template:focus { border-color: var(--rh-accent); }

/* ---------- 月历 ---------- */
${R} .rh-calendar { width: 100%; }
${R} .rh-cal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
${R} .rh-cal-title { font-size: 14px; font-weight: 600; }
${R} .rh-cal-nav {
  border: 0;
  background: transparent;
  color: var(--rh-sub);
  padding: 6px;
  border-radius: 10px;
  display: inline-flex;
  transition: background 0.12s ease;
}
${R} .rh-cal-nav:active { background: var(--rh-track); }

${R} .rh-cal-week {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
  margin-bottom: 4px;
}
${R} .rh-cal-week span {
  text-align: center;
  font-size: 10px;
  color: var(--rh-sub);
  padding: 4px 0;
}

${R} .rh-cal-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
${R} .rh-cal-cell {
  position: relative;
  height: 38px;
  border: 1px solid transparent;
  background: transparent;
  border-radius: 12px;
  color: var(--rh-text);
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: background 0.12s ease;
}
${R} .rh-cal-cell.is-empty { visibility: hidden; }
${R} .rh-cal-cell:active { background: var(--rh-track); }
${R} .rh-cal-cell.is-selected {
  border-color: var(--rh-accent);
  color: var(--rh-accent);
  font-weight: 600;
}
${R} .rh-cal-dot {
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--rh-accent);
  opacity: 0.7;
}
${R} .rh-cal-cell.is-selected .rh-cal-dot { opacity: 1; }
${R} .rh-cal-hint {
  margin-top: 10px;
  font-size: 11px;
  color: var(--rh-sub);
  text-align: center;
}

${R} .rh-hero-btn.is-live { border-color: rgba(255, 77, 109, 0.3); }

@media (prefers-reduced-motion: reduce) {
  ${R} .rh-view, ${R} .rh-ring-arc, ${R} .rh-toast { animation: none; }
}
`;

  // src/icons.js
  var PATHS = {
    steps: '<path d="M9 4.2c1.5 0 2.7 1.5 2.7 3.3S10.5 10.8 9 10.8 6.3 9.3 6.3 7.5 7.5 4.2 9 4.2Z"/><path d="M6.4 13.4c1.4 0 2.4 1.2 2.4 2.7s-1 2.7-2.4 2.7-2.4-1.2-2.4-2.7 1-2.7 2.4-2.7Z"/>',
    sleep: '<path d="M20 14.4A8.2 8.2 0 0 1 9.6 4a8.2 8.2 0 1 0 10.4 10.4Z"/>',
    heart: '<path d="M12 20.4S4.6 15.9 4.6 10.5A3.9 3.9 0 0 1 12 8.1a3.9 3.9 0 0 1 7.4 2.4c0 5.4-7.4 9.9-7.4 9.9Z"/>',
    spo2: '<path d="M12 3.6c3 3.7 5.5 6.5 5.5 9.5A5.5 5.5 0 0 1 6.5 13.1c0-3 2.5-5.8 5.5-9.5Z"/>',
    weight: '<rect x="4" y="5" width="16" height="14" rx="3.4"/><path d="M9 10.6a3 3 0 0 1 6 0"/>',
    overview: '<rect x="4" y="4" width="7" height="7" rx="2.2"/><rect x="13" y="4" width="7" height="7" rx="2.2"/><rect x="4" y="13" width="7" height="7" rx="2.2"/><rect x="13" y="13" width="7" height="7" rx="2.2"/>',
    trends: '<path d="M4 16.5l5-5 4 3 6.5-7.5"/><path d="M4 20h16"/>',
    records: '<rect x="4" y="5" width="16" height="15" rx="3.2"/><path d="M8 3.2v3.6M16 3.2v3.6M4 10.2h16"/>',
    settings: '<path d="M5 7.5h14M5 12h14M5 16.5h14"/><circle cx="9" cy="7.5" r="1.9"/><circle cx="15" cy="12" r="1.9"/><circle cx="9" cy="16.5" r="1.9"/>',
    bluetooth: '<path d="M12 3.2v17.6"/><path d="M8 6.6l8 4.9-4 3.1"/><path d="M8 17.9l8-4.9-4-3.1"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4.2v4.2h-4.2"/>',
    close: '<path d="M6.4 6.4l11.2 11.2M17.6 6.4L6.4 17.6"/>',
    chevronLeft: '<path d="M15 5l-7 7 7 7"/>',
    chevronRight: '<path d="M9 5l7 7-7 7"/>',
    scan: '<circle cx="12" cy="12" r="2.1"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8"/><path d="M18.4 5.6a9 9 0 0 1 0 12.8"/>',
    power: '<path d="M12 3.8v7.6"/><path d="M6.6 7.2a7.6 7.6 0 1 0 10.8 0"/>',
    check: '<path d="M5 12.8l4.4 4.4L19 7.6"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6V12l3 1.8"/>'
  };
  var icon = (name, options = {}) => {
    const path = PATHS[name] || PATHS.overview;
    const size = options.size || 20;
    const className = options.className ? ` class="${options.className}"` : "";
    return `<svg${className} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${path}</svg>`;
  };
  var iconNames = Object.keys(PATHS);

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
        total: result && typeof result.total === "number" ? result.total : 0,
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
  var requestCalendarPermission = () => call("requestCalendarPermission", {}, "申请日历权限");
  var setAlarm = (hour, minute, label) => call("setAlarm", { hour, minute, label }, "设置闹钟");
  var addCalendarEvent = (payload) => call("addCalendarEvent", payload, "写入日程");

  // src/store.js
  var SETTINGS_KEY = "rh:settings";
  var CACHE_KEY = "rh:cache";
  var INJECT_METRICS = ["steps", "sleep", "heart", "resting", "spo2", "weight"];
  var DEFAULT_TEMPLATE = [
    "【用户今日健康概况 · 来自{source}】",
    "日期：{date}",
    "步数：{steps}",
    "睡眠：{sleep}",
    "心率：{heart}",
    "静息心率：{resting}",
    "血氧：{spo2}",
    "体重：{weight}",
    "这些是设备同步来的客观数据。请在对话里自然地体现你注意到了对方今天的身体状态，不要逐条复述数字，不要编造这里没有给出的指标，也不要把它当成医疗诊断。"
  ].join("\n");
  var DEFAULT_INJECT = {
    enabled: false,
    detail: "basic",
    probability: 1,
    metrics: INJECT_METRICS.slice(),
    template: DEFAULT_TEMPLATE
  };
  var DEFAULT_REMIND = {
    notify: true,
    calendar: true
  };
  var DEFAULT_COMMANDS = {
    alarm: true,
    calendar: true
  };
  var DEFAULT_SETTINGS = {
    theme: "dark",
    inject: { ...DEFAULT_INJECT },
    remind: { ...DEFAULT_REMIND },
    commands: { ...DEFAULT_COMMANDS }
  };
  var clamp01 = (value) => Math.min(1, Math.max(0, value));
  var normalizeInject = (raw) => {
    if (typeof raw === "boolean") {
      return { ...DEFAULT_INJECT, enabled: raw };
    }
    if (!raw || typeof raw !== "object") {
      return { ...DEFAULT_INJECT };
    }
    const metrics = Array.isArray(raw.metrics) ? raw.metrics.filter((item) => INJECT_METRICS.includes(item)) : INJECT_METRICS.slice();
    return {
      enabled: !!raw.enabled,
      detail: raw.detail === "detailed" || raw.mode === "advanced" ? "detailed" : "basic",
      probability: typeof raw.probability === "number" ? clamp01(raw.probability) : DEFAULT_INJECT.probability,
      metrics,
      template: typeof raw.template === "string" && raw.template.trim() ? raw.template : DEFAULT_TEMPLATE
    };
  };
  var normalizeCommands = (raw) => {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_COMMANDS };
    return {
      alarm: raw.alarm !== false,
      calendar: raw.calendar !== false
    };
  };
  var normalizeRemind = (raw) => {
    if (!raw || typeof raw !== "object") return { ...DEFAULT_REMIND };
    return {
      notify: raw.notify !== false,
      calendar: raw.calendar !== false
    };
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
    if (!saved || typeof saved !== "object") {
      return {
        theme: DEFAULT_SETTINGS.theme,
        inject: { ...DEFAULT_INJECT },
        remind: { ...DEFAULT_REMIND },
        commands: { ...DEFAULT_COMMANDS }
      };
    }
    return {
      theme: ["dark", "light", "system"].includes(saved.theme) ? saved.theme : DEFAULT_SETTINGS.theme,
      inject: normalizeInject(saved.inject),
      remind: normalizeRemind(saved.remind),
      commands: normalizeCommands(saved.commands)
    };
  };
  var saveSettings = (roche, settings) => safeSet(roche, SETTINGS_KEY, {
    theme: settings.theme,
    inject: normalizeInject(settings.inject),
    remind: normalizeRemind(settings.remind),
    commands: normalizeCommands(settings.commands)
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
  var fmtDistance = (meters) => {
    if (!isNum(meters) || meters <= 0) return "";
    if (meters >= 1e3) return `${(meters / 1e3).toFixed(1)} km`;
    return `${Math.round(meters)} m`;
  };
  var fmtCalories = (kcal) => {
    if (!isNum(kcal) || kcal <= 0) return "";
    return `${Math.round(kcal)} kcal`;
  };
  var fmtClock = (iso) => {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return `${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
  };
  var fmtSleepCompact = (minutes) => {
    if (!isNum(minutes) || minutes <= 0) return "—";
    const total = Math.round(minutes);
    const hours = Math.floor(total / 60);
    const rest = total % 60;
    if (hours <= 0) return `${rest}m`;
    return rest > 0 ? `${hours}h${rest}m` : `${hours}h`;
  };
  var fmtClockRange = (startIso, endIso) => {
    const start = fmtClock(startIso);
    const end = fmtClock(endIso);
    if (!start || !end) return "";
    return `${start}–${end}`;
  };
  var fmtDurationShort = (minutes) => {
    if (!isNum(minutes) || minutes <= 0) return "";
    const total = Math.round(minutes);
    const hours = Math.floor(total / 60);
    const rest = total % 60;
    if (hours <= 0) return `${rest}m`;
    return rest > 0 ? `${hours}h${rest}m` : `${hours}h`;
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
  var EMPTY_SLEEP = {
    night: null,
    naps: [],
    total: null,
    date: "",
    isLastNight: false
  };
  var segOf = (raw) => {
    if (!raw) return null;
    const minutes = typeof raw.minutes === "number" ? raw.minutes : null;
    const start = raw.start || "";
    const end = raw.end || "";
    if (minutes === null && !start) return null;
    return {
      minutes: minutes || 0,
      start,
      end,
      deep: typeof raw.deepMinutes === "number" ? raw.deepMinutes : null,
      awakeCount: typeof raw.awakeCount === "number" ? raw.awakeCount : 0,
      segments: typeof raw.segments === "number" ? raw.segments : 1
    };
  };
  var sumMinutes = (list) => list.reduce((sum, item) => sum + (item.minutes || 0), 0);
  var fallbackNight = (startIso, endIso, minutes, deep) => minutes && minutes > 0 ? {
    minutes,
    start: startIso || "",
    end: endIso || "",
    deep: typeof deep === "number" ? deep : null,
    awakeCount: 0,
    segments: 1
  } : null;
  var ageDaysOf = (iso) => {
    if (!iso) return 99;
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 99;
    return (Date.now() - date.getTime()) / 864e5;
  };
  var sleepSnapshot = (cache) => {
    if (!cache) return { ...EMPTY_SLEEP, naps: [] };
    const lastNight = cache.lastNight;
    if (lastNight && typeof lastNight.totalMinutes === "number" && lastNight.totalMinutes > 0) {
      const nights = segOf(lastNight) || fallbackNight(lastNight.start, lastNight.end, lastNight.totalMinutes, lastNight.deepMinutes);
      const naps = Array.isArray(lastNight.naps) ? lastNight.naps.map(segOf).filter((item) => item && item.minutes > 0) : [];
      if (nights) {
        return {
          night: nights,
          naps,
          total: nights.minutes + sumMinutes(naps),
          date: dateKeyOfIso(lastNight.end),
          isLastNight: ageDaysOf(lastNight.end) <= 1
        };
      }
    }
    const rows = Array.isArray(cache.days) ? cache.days : [];
    for (let index = rows.length - 1; index >= 0; index -= 1) {
      const row2 = rows[index];
      if (!row2 || !Array.isArray(row2.sleepSessions) || !row2.sleepSessions.length) continue;
      const all = row2.sleepSessions.map(segOf).filter((item) => item && item.minutes > 0);
      if (!all.length) continue;
      const naps = all.filter((item) => isNapSeg(item.start));
      const nightSegs = all.filter((item) => !isNapSeg(item.start));
      const night = nightSegs.length ? {
        minutes: sumMinutes(nightSegs),
        start: nightSegs[0].start,
        end: nightSegs[nightSegs.length - 1].end,
        deep: nightSegs.reduce((sum, item) => sum + (item.deep || 0), 0) || null,
        awakeCount: nightSegs.reduce((sum, item) => sum + (item.awakeCount || 0), 0),
        segments: nightSegs.length
      } : null;
      return {
        night,
        naps,
        total: sumMinutes(all),
        date: row2.date,
        isLastNight: ageDaysOf(row2.date) <= 1
      };
    }
    const last = cache.lastSleep;
    if (last && typeof last.totalMinutes === "number" && last.totalMinutes > 0 && ageDaysOf(last.end) <= 2) {
      const night = fallbackNight(last.start, last.end, last.totalMinutes, last.deepMinutes);
      return {
        night,
        naps: [],
        total: night ? night.minutes : null,
        date: dateKeyOfIso(last.end),
        isLastNight: ageDaysOf(last.end) <= 1
      };
    }
    for (let index = rows.length - 1; index >= 0; index -= 1) {
      const row2 = rows[index];
      if (!row2 || typeof row2.sleepMinutes !== "number" || row2.sleepMinutes <= 0) continue;
      if (ageDaysOf(row2.date) > 2) break;
      const night = fallbackNight(row2.sleepStart, row2.sleepEnd, row2.sleepMinutes, row2.sleepDeepMinutes);
      return {
        night,
        naps: [],
        total: night ? night.minutes : null,
        date: row2.date,
        isLastNight: ageDaysOf(row2.date) <= 1
      };
    }
    return { ...EMPTY_SLEEP, naps: [] };
  };
  var isNapSeg = (iso) => {
    const date = iso ? new Date(iso) : null;
    if (!date || Number.isNaN(date.getTime())) return false;
    const hour = date.getHours();
    return hour >= 12 && hour < 18;
  };
  var dateKeyOfIso = (iso) => {
    const date = iso ? new Date(iso) : null;
    if (!date || Number.isNaN(date.getTime())) return "";
    return keyOf(date);
  };
  var keyOf = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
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
  var heartZone = (bpm) => {
    if (typeof bpm !== "number" || bpm <= 0) return "";
    if (bpm < 90) return "静息区间";
    if (bpm < 130) return "燃脂区间";
    return "有氧区间";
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
  var renderOverview = ({ cache, status, ble, busy }) => {
    const today = todayRow(cache);
    const previous = previousRow(cache);
    const sleep = sleepSnapshot(cache);
    const resting = cache && typeof cache.restingHeartRate === "number" ? cache.restingHeartRate : null;
    const live = !!ble && ble.connected === true && typeof ble.bpm === "number" && ble.bpm > 0;
    const heartValue = live ? ble.bpm : today && typeof today.heartAvg === "number" ? today.heartAvg : resting;
    const steps = today ? today.steps : null;
    const sleepNight = sleep.night;
    const sleepMinutes = sleepNight ? sleepNight.minutes : null;
    const napMinutes = (sleep.naps || []).reduce((sum, nap) => sum + (nap.minutes || 0), 0);
    const spo2 = today ? today.spo2 : null;
    const weight = today ? today.weightKg : null;
    const stepsGoal = 8e3;
    const sleepGoal = 480;
    const pill = status && status.available ? `<button class="rh-chip is-on" data-act="go-settings"><i></i>Health Connect</button>` : `<button class="rh-chip is-off" data-act="go-settings"><i></i>未连接</button>`;
    const updated = cache && cache.fetchedAt ? fmtTime(cache.fetchedAt) : "尚未读取";
    const stepsExtra = [
      fmtDistance(today && today.distanceMeters),
      fmtCalories(today && today.calories)
    ].filter(Boolean).join(" · ");
    const nightLine = (() => {
      if (!sleepNight) return "";
      const parts = [];
      const range = fmtClockRange(sleepNight.start, sleepNight.end);
      if (range) parts.push(`夜睡 ${range}`);
      const deep = fmtDurationShort(sleepNight.deep);
      if (deep) parts.push(`深睡 ${deep}`);
      if (sleepNight.awakeCount > 0) parts.push(`清醒 ${sleepNight.awakeCount} 次`);
      return parts.join(" · ");
    })();
    const napLine = (() => {
      if (!sleep.naps || !sleep.naps.length) return "";
      if (sleep.naps.length === 1) {
        const nap = sleep.naps[0];
        const range = fmtClockRange(nap.start, nap.end);
        return `午睡 ${range ? `${range} ` : ""}${fmtDurationShort(nap.minutes)}`;
      }
      return `午睡 ${sleep.naps.length} 段 ${fmtDurationShort(napMinutes)}`;
    })();
    return `
    <div class="rh-view rh-overview">
      <div class="rh-top">
        <button class="rh-greet" data-act="close-app" aria-label="退出健康 App">
          <span class="rh-hello">${greeting()}</span>
          <span class="rh-date">${monthDay(todayKeySafe(cache))} ${weekday(todayKeySafe(cache))}</span>
        </button>
        <div class="rh-top-actions">
          <button class="rh-chip rh-refresh" data-act="refresh" aria-label="同步健康数据">
            ${icon("refresh", { size: 13 })}<i>${busy ? "同步中" : "刷新"}</i>
          </button>
          ${pill}
        </div>
      </div>

      <button class="rh-card rh-hero rh-hero-btn${live ? " is-live" : ""}" data-act="open-live">
        <div class="rh-hero-info">
          <div class="rh-hero-label">${live ? "实时心率" : "今日心率"}</div>
          <div class="rh-hero-main">${fmtBpm(heartValue)}<small>bpm</small></div>
          <div class="rh-hero-sub">${live ? `<b>${ble.deviceName || "手环"}</b> · ${heartZone(ble.bpm)}` : `静息 <b>${fmtBpm(resting)}</b> bpm · 昨夜睡眠 <b>${fmtSleep(sleepMinutes)}</b>`}</div>
          <div class="rh-hero-foot">${live ? `实时更新 ${fmtTime(ble.lastTs)} ${icon("chevronRight", { size: 14 })}` : `实时心率 <span>连接手环</span> ${icon("chevronRight", { size: 14 })}`}</div>
        </div>
        ${ring({
      value: heartValue,
      min: 45,
      max: 150,
      size: 132,
      stroke: 10,
      caption: live ? heartZone(ble.bpm) : "今日均值",
      unit: "bpm",
      tone: "heart"
    })}
      </button>

      <div class="rh-grid">
        <div class="rh-metric" data-act="detail" data-value="steps">
          <div class="rh-metric-top">
            <span class="rh-metric-label">步数</span>
            <span class="rh-metric-ico">${icon("steps", { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSteps(steps)}<span>步</span></div>
          ${stepsExtra ? `<div class="rh-metric-extra">${stepsExtra}</div>` : ""}
          <div class="rh-metric-foot">${trendHtml(steps, previous && previous.steps, "")}<span>较昨日</span></div>
          ${bar(progress(steps, stepsGoal))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="sleep">
          <div class="rh-metric-top">
            <span class="rh-metric-label">昨夜睡眠</span>
            <span class="rh-metric-ico">${icon("sleep", { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSleepCompact(sleepMinutes)}</div>
          ${nightLine ? `<div class="rh-metric-sub">${nightLine}</div>` : ""}
          ${napLine ? `<div class="rh-metric-extra">${napLine}</div>` : ""}
          <div class="rh-metric-foot">${trendHtml(sleepMinutes, previous && previous.sleepMinutes, "分")}<span>较前夜</span></div>
          ${bar(progress(sleepMinutes, sleepGoal))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="spo2">
          <div class="rh-metric-top">
            <span class="rh-metric-label">血氧</span>
            <span class="rh-metric-ico">${icon("spo2", { size: 16 })}</span>
          </div>
          <div class="rh-metric-value">${fmtSpo2(spo2)}<span>%</span></div>
          <div class="rh-metric-foot">${trendHtml(spo2, previous && previous.spo2, "%")}<span>较昨日</span></div>
          ${bar(progress(typeof spo2 === "number" ? spo2 - 90 : null, 10))}
        </div>

        <div class="rh-metric" data-act="detail" data-value="weight">
          <div class="rh-metric-top">
            <span class="rh-metric-label">体重</span>
            <span class="rh-metric-ico">${icon("weight", { size: 16 })}</span>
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
        <button class="rh-updated" data-act="refresh">
          ${icon("clock", { size: 12 })}<span>上次更新 ${updated}${busy ? " · 同步中" : ""}</span>
        </button>
      </div>
    </div>
  `;
  };
  var applyOverviewBpm = (root, ble) => {
    if (!root || !ble || !ble.connected || !(ble.bpm > 0)) return;
    const valueEl = root.querySelector(".rh-hero-main");
    if (valueEl) valueEl.innerHTML = `${ble.bpm}<small>bpm</small>`;
    const labelEl = root.querySelector(".rh-hero-label");
    if (labelEl) labelEl.textContent = "实时心率";
    const subEl = root.querySelector(".rh-hero-sub");
    if (subEl) subEl.innerHTML = `<b>${ble.deviceName || "手环"}</b> · ${heartZone(ble.bpm)}`;
    const footEl = root.querySelector(".rh-hero-foot");
    if (footEl) footEl.textContent = `实时更新 ${fmtTime(ble.lastTs)}`;
    const ringValue = root.querySelector(".rh-ring-value");
    if (ringValue) ringValue.innerHTML = `${ble.bpm}<span>bpm</span>`;
    const caption = root.querySelector(".rh-ring-caption");
    if (caption) caption.textContent = heartZone(ble.bpm);
    const arc = root.querySelector(".rh-ring-arc");
    if (arc) {
      const size = 132;
      const stroke = 10;
      const radius = (size - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      const ratio = Math.max(0.02, Math.min(1, (ble.bpm - 45) / (150 - 45)));
      arc.setAttribute(
        "stroke-dasharray",
        `${(circumference * ratio).toFixed(2)} ${(circumference - circumference * ratio).toFixed(2)}`
      );
    }
  };
  var todayKeySafe = (cache) => {
    if (cache && Array.isArray(cache.days) && cache.days.length) {
      return cache.days[cache.days.length - 1].date;
    }
    const now = /* @__PURE__ */ new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  };

  // src/views/calendar.js
  var WEEK_LABELS = ["一", "二", "三", "四", "五", "六", "日"];
  var pad22 = (value) => String(value).padStart(2, "0");
  var currentMonth = () => {
    const now = /* @__PURE__ */ new Date();
    return { year: now.getFullYear(), month: now.getMonth() + 1 };
  };
  var shiftMonth = (month, delta) => {
    const year = month && month.year ? month.year : (/* @__PURE__ */ new Date()).getFullYear();
    const index = month && month.month ? month.month : (/* @__PURE__ */ new Date()).getMonth() + 1;
    const base = new Date(year, index - 1 + delta, 1);
    return { year: base.getFullYear(), month: base.getMonth() + 1 };
  };
  var rangeOf = (cache) => {
    if (!cache || !Array.isArray(cache.days) || !cache.days.length) return null;
    const dates = cache.days.map((row2) => row2.date).filter(Boolean).sort();
    return { first: dates[0], last: dates[dates.length - 1] };
  };
  var renderCalendar = ({ cache, selected, month }) => {
    const year = month && month.year ? month.year : (/* @__PURE__ */ new Date()).getFullYear();
    const monthIndex = month && month.month ? month.month : (/* @__PURE__ */ new Date()).getMonth() + 1;
    const first = new Date(year, monthIndex - 1, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const daysInMonth = new Date(year, monthIndex, 0).getDate();
    const dataDates = new Set(
      (cache && Array.isArray(cache.days) ? cache.days : []).map((row2) => row2.date)
    );
    const cells = [];
    for (let index = 0; index < startOffset; index += 1) {
      cells.push('<span class="rh-cal-cell is-empty"></span>');
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const key = `${year}-${pad22(monthIndex)}-${pad22(day)}`;
      const isSelected = key === selected;
      const hasData = dataDates.has(key);
      cells.push(
        `<button class="rh-cal-cell${isSelected ? " is-selected" : ""}" data-act="pick-date" data-value="${key}"><span>${day}</span>` + (hasData ? '<i class="rh-cal-dot"></i>' : "") + "</button>"
      );
    }
    while (cells.length % 7 !== 0 || cells.length < 35) {
      cells.push('<span class="rh-cal-cell is-empty"></span>');
    }
    const range = rangeOf(cache);
    const monthStart = `${year}-${pad22(monthIndex)}-01`;
    const monthEnd = `${year}-${pad22(monthIndex)}-${pad22(daysInMonth)}`;
    const outOfRange = range ? monthEnd < range.first || monthStart > range.last : true;
    return `
    <div class="rh-calendar">
      <div class="rh-cal-head">
        <button class="rh-cal-nav" data-act="cal-prev" aria-label="上个月">${icon("chevronLeft", { size: 18 })}</button>
        <span class="rh-cal-title">${year} 年 ${monthIndex} 月</span>
        <button class="rh-cal-nav" data-act="cal-next" aria-label="下个月">${icon("chevronRight", { size: 18 })}</button>
      </div>
      <div class="rh-cal-week">${WEEK_LABELS.map((label) => `<span>${label}</span>`).join("")}</div>
      <div class="rh-cal-grid">${cells.join("")}</div>
      ${outOfRange ? '<div class="rh-cal-hint">该月不在本地缓存范围内（只保留最近 30 天）</div>' : ""}
    </div>
  `;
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

  // src/period.js
  var STORE_KEY = "rh:period";
  var DEFAULT_CYCLE = 28;
  var DEFAULT_DAYS = 5;
  var MIN_CYCLE = 21;
  var MAX_CYCLE = 45;
  var MAX_RECORDS = 60;
  var REMIND_TEXT = {
    title: "经期提醒",
    today: "预计今天经期开始，注意保暖和休息。",
    soon: (days) => `预计 ${days} 天后经期开始，记得提前准备。`,
    late: (days) => `经期已推迟 ${days} 天，可以留意一下身体状态。`
  };
  var keyOf2 = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  var parseKey = (key) => {
    const parts = String(key || "").split("-").map(Number);
    if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return null;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return Number.isNaN(date.getTime()) ? null : date;
  };
  var todayKeyOf = () => keyOf2(/* @__PURE__ */ new Date());
  var daysBetween = (fromKey, toKey) => {
    const from = parseKey(fromKey);
    const to = parseKey(toKey);
    if (!from || !to) return null;
    return Math.round((to.getTime() - from.getTime()) / 864e5);
  };
  var emptyState = () => ({ records: [], notify: null, scheduled: null });
  var loadPeriod = async (roche) => {
    try {
      const saved = await roche.storage.get(STORE_KEY);
      if (!saved || typeof saved !== "object" || !Array.isArray(saved.records)) return emptyState();
      return {
        records: saved.records.filter((item) => item && parseKey(item.startDate)).map((item) => ({
          startDate: item.startDate,
          days: typeof item.days === "number" && item.days > 0 ? Math.min(15, Math.round(item.days)) : DEFAULT_DAYS
        })).sort((a, b) => a.startDate.localeCompare(b.startDate)),
        notify: saved.notify || null,
        scheduled: saved.scheduled || null
      };
    } catch (error) {
      return emptyState();
    }
  };
  var savePeriod = async (roche, state2) => {
    const next = {
      records: (state2.records || []).slice(-MAX_RECORDS),
      notify: state2.notify || null,
      scheduled: state2.scheduled || null
    };
    try {
      await roche.storage.set(STORE_KEY, next);
      return true;
    } catch (error) {
      return false;
    }
  };
  var upsertRecord = (records, record) => {
    const list = (records || []).filter((item) => item.startDate !== record.startDate);
    list.push(record);
    return list.sort((a, b) => a.startDate.localeCompare(b.startDate));
  };
  var removeRecord = (records, startDate) => (records || []).filter((item) => item.startDate !== startDate);
  var periodStats = (records) => {
    const list = (records || []).slice().sort((a, b) => a.startDate.localeCompare(b.startDate));
    if (!list.length) {
      return {
        hasData: false,
        avgCycle: DEFAULT_CYCLE,
        lastStart: "",
        lastDays: DEFAULT_DAYS,
        nextStart: "",
        daysUntil: null,
        phase: "none"
      };
    }
    const last = list[list.length - 1];
    const gaps = [];
    for (let index = 1; index < list.length; index += 1) {
      const gap = daysBetween(list[index - 1].startDate, list[index].startDate);
      if (gap && gap >= MIN_CYCLE && gap <= MAX_CYCLE) gaps.push(gap);
    }
    const recent2 = gaps.slice(-6);
    const avgCycle = recent2.length ? Math.round(recent2.reduce((sum, gap) => sum + gap, 0) / recent2.length) : DEFAULT_CYCLE;
    const nextDate = parseKey(last.startDate);
    let nextStart = "";
    let daysUntil = null;
    if (nextDate) {
      nextDate.setDate(nextDate.getDate() + avgCycle);
      nextStart = keyOf2(nextDate);
      daysUntil = daysBetween(todayKeyOf(), nextStart);
    }
    let phase = "normal";
    if (daysUntil === null) phase = "none";
    else if (daysUntil < 0) phase = "late";
    else if (daysUntil <= 3) phase = "soon";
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
  var shouldNotify = (stats2, notify, today) => {
    if (!stats2 || !stats2.hasData) return false;
    if (stats2.daysUntil === null || stats2.daysUntil < 0 || stats2.daysUntil > 3) return false;
    if (notify && notify.date === today && notify.cycleStart === stats2.nextStart) return false;
    return true;
  };
  var remindBody = (stats2) => {
    if (!stats2 || stats2.daysUntil === null) return REMIND_TEXT.today;
    if (stats2.daysUntil <= 0) return REMIND_TEXT.today;
    return REMIND_TEXT.soon(stats2.daysUntil);
  };

  // src/views/records.js
  var row = ({ ico, title, desc, value, unit, muted }) => `
  <div class="rh-row${muted ? " rh-row-muted" : ""}">
    <div class="rh-row-left">
      <span class="rh-row-ico">${icon(ico, { size: 16 })}</span>
      <div>
        <div class="rh-row-title">${title}</div>
        <div class="rh-row-desc">${desc}</div>
      </div>
    </div>
    <div class="rh-row-value">${value}${unit ? `<span>${unit}</span>` : ""}</div>
  </div>
`;
  var periodCard = (period, view) => {
    const stats2 = periodStats(period && period.records ? period.records : []);
    const formOpen = !!view.periodForm;
    const draft = view.periodDraft || { date: todayKeyOf(), days: 5 };
    const countdown = stats2.daysUntil === null ? "暂无预测" : stats2.daysUntil >= 0 ? `距下次还有 ${stats2.daysUntil} 天` : `已推迟 ${Math.abs(stats2.daysUntil)} 天`;
    const summary = stats2.hasData ? `
      <div class="rh-row">
        <div class="rh-row-left">
          <div>
            <div class="rh-row-title">最近一次</div>
            <div class="rh-row-desc">${monthDay(stats2.lastStart)} 开始 · 持续 ${stats2.lastDays} 天</div>
          </div>
        </div>
        <div class="rh-row-value">
          <span>下次</span>${stats2.nextStart ? monthDay(stats2.nextStart) : "—"}
        </div>
      </div>
      <div class="rh-note">平均周期 ${stats2.avgCycle} 天 · ${countdown}</div>
    ` : '<div class="rh-empty">还没有记录。经期数据不上传，只能手动记。</div>';
    const form = formOpen ? `
      <div class="rh-period-form">
        <label class="rh-field">
          <span>开始日期</span>
          <input type="date" data-act="period-date" value="${draft.date || todayKeyOf()}" />
        </label>
        <label class="rh-field">
          <span>持续天数</span>
          <input type="number" min="1" max="15" data-act="period-days" value="${draft.days || 5}" />
        </label>
        <div class="rh-actions">
          <button class="rh-btn rh-btn-primary" data-act="period-save">保存</button>
        </div>
      </div>
    ` : "";
    return `
    <div class="rh-card">
      <div class="rh-section-title">经期</div>
      ${summary}
      ${form}
      <div class="rh-actions">
        <button class="rh-btn" data-act="period-form">${formOpen ? "取消" : "记录经期"}</button>
        ${stats2.hasData ? '<button class="rh-btn" data-act="period-delete">删除最近一条</button>' : ""}
      </div>
      <div class="rh-note">提醒会写入系统日历（提前一天和当天各一条），前提是设置里开着日历提醒。</div>
    </div>
  `;
  };
  var renderRecords = ({ cache, view }) => {
    const days = cache && Array.isArray(cache.days) ? cache.days.slice(-30) : [];
    const selected = view.date || (days.length ? days[days.length - 1].date : "");
    const month = view.calendarMonth;
    const calendar = renderCalendar({ cache, selected, month });
    const period = view.period || { records: [] };
    if (!days.length) {
      return `
      <div class="rh-view">
        <div class="rh-top"><div><div class="rh-hello">记录</div><div class="rh-date">按日查看</div></div></div>
        <div class="rh-card">${calendar}</div>
        <div class="rh-card"><div class="rh-empty">还没有读到数据<br />先在设置里完成授权，或点上方的刷新</div></div>
        ${periodCard(period, view)}
      </div>
    `;
    }
    const record = findRow(cache, selected) || {};
    const missing = (key) => typeof record[key] !== "number";
    const sessions = Array.isArray(record.sleepSessions) ? record.sleepSessions.slice() : [];
    const mainSleep = sessions.sort((a, b) => (b.minutes || 0) - (a.minutes || 0))[0] || null;
    const sleepDesc = (() => {
      if (mainSleep) {
        const range = fmtClockRange(mainSleep.start, mainSleep.end);
        const deep = fmtDurationShort(mainSleep.deepMinutes);
        const parts = [range, deep ? `深睡 ${deep}` : ""].filter(Boolean);
        if (parts.length) return parts.join(" · ");
      }
      const legacyRange = fmtClockRange(record.sleepStart, record.sleepEnd);
      const legacyDeep = fmtDurationShort(record.sleepDeepMinutes);
      const legacy = [legacyRange, legacyDeep ? `深睡 ${legacyDeep}` : ""].filter(Boolean);
      return legacy.length ? legacy.join(" · ") : "目标 8 小时";
    })();
    return `
    <div class="rh-view">
      <div class="rh-top">
        <div>
          <div class="rh-hello">记录</div>
          <div class="rh-date">${selected ? `${monthDay(selected)} ${weekday(selected)}` : "按日查看"}</div>
        </div>
        <button class="rh-chip" data-act="refresh"><i></i>刷新</button>
      </div>

      <div class="rh-card">${calendar}</div>

      <div class="rh-card">
        ${row({ ico: "steps", title: "步数", desc: "目标 8000 步", value: fmtSteps(record.steps), unit: "步", muted: missing("steps") })}
        ${row({
      ico: "sleep",
      title: "睡眠",
      desc: sleepDesc,
      value: fmtSleep(record.sleepMinutes),
      unit: "",
      muted: missing("sleepMinutes")
    })}
        ${row({
      ico: "heart",
      title: "心率",
      desc: missing("heartAvg") ? "未授权或无记录" : `区间 ${fmtBpm(record.heartMin)} - ${fmtBpm(record.heartMax)} bpm`,
      value: fmtBpm(record.heartAvg),
      unit: "bpm",
      muted: missing("heartAvg")
    })}
        ${row({ ico: "spo2", title: "血氧", desc: "当日平均", value: fmtSpo2(record.spo2), unit: "%", muted: missing("spo2") })}
        ${row({ ico: "weight", title: "体重", desc: "当日最后一次", value: fmtWeight(record.weightKg), unit: "kg", muted: missing("weightKg") })}
      </div>

      ${periodCard(period, view)}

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

  // src/chat.js
  var FRESH_WINDOW_MS = 6 * 60 * 60 * 1e3;
  var isLiveHeart = (ble) => !!ble && ble.connected === true && typeof ble.bpm === "number" && ble.bpm > 0;
  var EXTRA_LABEL = {
    sleepRange: "入睡-起床",
    sleepSegments: "睡眠段数",
    deep: "深睡",
    light: "浅睡",
    rem: "REM",
    awakeCount: "夜间清醒",
    naps: "午睡",
    distance: "距离",
    calories: "总消耗",
    activeCalories: "活动消耗",
    floors: "爬楼层数",
    exerciseMinutes: "运动时长",
    hrv: "HRV",
    respiratoryRate: "呼吸频率",
    bodyTemp: "体温",
    bodyFat: "体脂率",
    muscleMass: "肌肉量",
    bloodPressure: "血压",
    glucose: "血糖",
    hydration: "饮水",
    intake: "摄入热量",
    vo2Max: "最大摄氧量"
  };
  var renderTemplate = (template, values) => {
    const lines = String(template || "").split("\n");
    const kept = [];
    for (const raw of lines) {
      const line2 = raw.replace(/\s+$/, "");
      const tokens = [...line2.matchAll(/\{(\w+)\}/g)];
      if (!tokens.length) {
        kept.push(line2);
        continue;
      }
      let text = line2;
      let missing = false;
      for (const token of tokens) {
        const key = token[1];
        const value = values[key];
        if (value === void 0 || value === null || value === "") {
          missing = true;
          break;
        }
        text = text.split(token[0]).join(String(value));
      }
      if (!missing) kept.push(text);
    }
    const result = kept.join("\n").trim();
    return result || null;
  };
  var buildValues = (cache, inject, ble) => {
    const metrics = new Set(Array.isArray(inject.metrics) ? inject.metrics : []);
    const row2 = todayRow(cache);
    const sleep = sleepSnapshot(cache);
    const live = isLiveHeart(ble);
    const values = {};
    values.date = monthDay(row2 ? row2.date : todayKey());
    values.source = live ? "手环实时心率 + Health Connect" : "Health Connect";
    if (metrics.has("steps") && row2 && typeof row2.steps === "number") {
      values.steps = `${fmtSteps(row2.steps)} 步`;
    }
    const sleepMinutes = sleep.night ? sleep.night.minutes : null;
    if (metrics.has("sleep") && typeof sleepMinutes === "number" && sleepMinutes > 0) {
      const naps = sleep.naps && sleep.naps.length ? `，另有午睡 ${fmtSleep(sleep.naps.reduce((sum, nap) => sum + (nap.minutes || 0), 0))}` : "";
      values.sleep = `${fmtSleep(sleepMinutes)}${sleep.isLastNight ? "（昨夜）" : ""}${naps}`;
    }
    if (metrics.has("heart")) {
      if (live) {
        values.heart = `${ble.bpm} bpm（手环实时）`;
      } else if (row2 && typeof row2.heartAvg === "number") {
        values.heart = `${fmtBpm(row2.heartAvg)} bpm`;
      }
    }
    if (metrics.has("resting") && cache && typeof cache.restingHeartRate === "number" && cache.restingHeartRate > 0) {
      values.resting = `${fmtBpm(cache.restingHeartRate)} bpm`;
    }
    if (metrics.has("spo2") && row2 && typeof row2.spo2 === "number") {
      values.spo2 = `${fmtSpo2(row2.spo2)}%`;
    }
    if (metrics.has("weight") && row2 && typeof row2.weightKg === "number") {
      values.weight = `${fmtWeight(row2.weightKg)} kg`;
    }
    return { values, row: row2, sleep };
  };
  var buildExtra = (cache, row2, sleep) => {
    const extra = {};
    const night = sleep.night;
    if (night) {
      const range = fmtClockRange(night.start, night.end);
      if (range) extra.sleepRange = range;
      if (night.segments > 1) extra.sleepSegments = `${night.segments} 段`;
      if (night.deep) extra.deep = fmtDurationShort(night.deep);
      if (night.light) extra.light = fmtDurationShort(night.light);
      if (night.rem) extra.rem = fmtDurationShort(night.rem);
      if (night.awakeCount > 0) extra.awakeCount = `${night.awakeCount} 次`;
    }
    if (sleep.naps && sleep.naps.length) {
      extra.naps = sleep.naps.map((nap) => {
        const range = fmtClockRange(nap.start, nap.end);
        return `${range ? `${range} ` : ""}${fmtDurationShort(nap.minutes)}`;
      }).join("、");
    }
    if (row2) {
      const distance = fmtDistance(row2.distanceMeters);
      if (distance) extra.distance = distance;
      const calories = fmtCalories(row2.calories);
      if (calories) extra.calories = calories;
      if (row2.activeCalories) extra.activeCalories = `${Math.round(row2.activeCalories)} kcal`;
      if (row2.floors) extra.floors = `${Math.round(row2.floors)} 层`;
      if (row2.exerciseMinutes) extra.exerciseMinutes = `${Math.round(row2.exerciseMinutes)} 分钟`;
      if (row2.hrvMs) extra.hrv = `${Math.round(row2.hrvMs)} ms`;
      if (row2.respiratoryRate) extra.respiratoryRate = `${row2.respiratoryRate} 次/分`;
      if (row2.bodyTempC) extra.bodyTemp = `${row2.bodyTempC} ℃`;
      if (row2.bodyFatPct) extra.bodyFat = `${row2.bodyFatPct}%`;
      if (row2.leanMassKg) extra.muscleMass = `${row2.leanMassKg} kg`;
      if (row2.systolic && row2.diastolic) extra.bloodPressure = `${Math.round(row2.systolic)}/${Math.round(row2.diastolic)} mmHg`;
      if (row2.glucoseMmol) extra.glucose = `${row2.glucoseMmol} mmol/L`;
      if (row2.hydrationMl) extra.hydration = `${Math.round(row2.hydrationMl)} ml`;
      if (row2.intakeCalories) extra.intake = `${Math.round(row2.intakeCalories)} kcal`;
      if (row2.vo2Max) extra.vo2Max = String(row2.vo2Max);
    }
    return extra;
  };
  var buildDetailBlock = (extra) => {
    const lines = [];
    for (const key of Object.keys(extra)) {
      const value = extra[key];
      if (!value) continue;
      lines.push(`- ${EXTRA_LABEL[key] || key}：${value}`);
    }
    return lines.length ? `【详细数据】
${lines.join("\n")}` : "";
  };
  var evaluateContext = ({ cache, settings, ble, consumeRandom = true }) => {
    const inject = settings && settings.inject;
    if (!inject || !inject.enabled) return { text: null, reason: "off" };
    const metrics = Array.isArray(inject.metrics) ? inject.metrics : [];
    if (!metrics.length) return { text: null, reason: "no-metrics" };
    if (consumeRandom) {
      const probability = typeof inject.probability === "number" ? inject.probability : 1;
      if (probability <= 0) return { text: null, reason: "chance" };
      if (Math.random() >= probability) return { text: null, reason: "chance" };
    }
    const live = isLiveHeart(ble);
    const fresh = cache && cache.fetchedAt && Date.now() - cache.fetchedAt <= FRESH_WINDOW_MS;
    if (!fresh && !live) return { text: null, reason: "no-data" };
    const { values, row: row2, sleep } = buildValues(cache, inject, ble);
    const metricKeys = Object.keys(values).filter((key) => key !== "date" && key !== "source");
    if (!metricKeys.length) return { text: null, reason: "no-data" };
    const detail = inject.detail === "detailed";
    const extra = detail ? buildExtra(cache, row2, sleep) : {};
    const detailBlock = detail ? buildDetailBlock(extra) : "";
    const merged = { ...values, ...extra };
    if (detailBlock) merged.health = detailBlock;
    const template = inject.template || DEFAULT_TEMPLATE;
    let text = renderTemplate(template, merged) || "";
    if (detailBlock && text.indexOf(detailBlock) === -1 && !/\{health\}/.test(template)) {
      text = text ? `${text}
${detailBlock}` : detailBlock;
    }
    if (!text) return { text: null, reason: "empty" };
    return { text, reason: "ok" };
  };
  var buildContext = ({ cache, settings, ble }) => evaluateContext({ cache, settings, ble, consumeRandom: true }).text;
  var previewContext = ({ cache, settings, ble }) => evaluateContext({ cache, settings, ble, consumeRandom: false });
  var REASON_TEXT = {
    off: "注入已关闭",
    "no-metrics": "没有勾选任何指标",
    "no-data": "当前没有可用数据（未授权或还没同步）",
    chance: "本轮概率未命中（正式注入时才会随机）",
    empty: "模板渲染后是空的",
    ok: ""
  };

  // src/views/settings.js
  var METRIC_LABEL = {
    steps: "步数",
    sleep: "睡眠",
    heart: "心率",
    resting: "静息心率",
    spo2: "血氧",
    weight: "体重"
  };
  var escapeHtml = (value) => String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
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
  var renderSettings = ({ status, settings, cache, appVersion, ble }) => {
    const theme = settings.theme || "dark";
    const injectConfig = settings.inject || {};
    const inject = !!injectConfig.enabled;
    const injectDetail = injectConfig.detail === "detailed" ? "detailed" : "basic";
    const remind = settings.remind || DEFAULT_REMIND;
    const commands = settings.commands || DEFAULT_COMMANDS;
    const preview = previewContext({ cache, settings, ble });
    const probabilityPercent = Math.round(
      (typeof injectConfig.probability === "number" ? injectConfig.probability : 1) * 100
    );
    const injectMetrics = Array.isArray(injectConfig.metrics) && injectConfig.metrics.length ? injectConfig.metrics : INJECT_METRICS.slice();
    const injectTemplate = injectConfig.template || DEFAULT_TEMPLATE;
    const dayCount = cache && Array.isArray(cache.days) ? cache.days.length : 0;
    const grantedCount = status && Array.isArray(status.granted) ? status.granted.length : 0;
    const totalCount = status && typeof status.total === "number" && status.total > 0 ? status.total : 6;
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
            <span class="rh-row-ico">${icon("heart", { size: 16 })}</span>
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
            <span class="rh-row-ico">${icon("trends", { size: 16 })}</span>
            <div>
              <div class="rh-row-title">注入主聊天</div>
              <div class="rh-row-desc">开启后角色能读到今日健康概况</div>
            </div>
          </div>
          <button class="rh-switch${inject ? " is-on" : ""}" data-act="toggle-inject"><i></i></button>
        </div>

        <div class="rh-sub">
          <div class="rh-sub-label">注入内容</div>
          <div class="rh-seg">
            <button class="rh-seg-item${injectDetail === "basic" ? " is-on" : ""}" data-act="inject-detail" data-value="basic">基本信息</button>
            <button class="rh-seg-item${injectDetail === "detailed" ? " is-on" : ""}" data-act="inject-detail" data-value="detailed">详细信息</button>
          </div>
          <div class="rh-note">${injectDetail === "detailed" ? "详细信息会额外带上入睡/起床时间、深浅睡、清醒次数、午睡、距离、卡路里、HRV、血压、血糖等所有能读到的字段。" : "基本信息只带勾选的 6 项指标。"}</div>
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
      return `<button class="rh-perm rh-perm-toggle${on ? " is-on" : ""}" data-act="inject-metric" data-value="${key}">${METRIC_LABEL[key]}</button>`;
    }).join("")}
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
          <pre class="rh-preview">${preview.reason === "ok" ? escapeHtml(preview.text) : escapeHtml(REASON_TEXT[preview.reason] || "当前不会注入")}</pre>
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
          <button class="rh-switch${commands.alarm ? " is-on" : ""}" data-act="command-alarm"><i></i></button>
        </div>
        <div class="rh-row" style="border-bottom:0;padding:0;margin-top:14px">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">写日程</div>
              <div class="rh-row-desc">角色提到具体时间安排时写入系统日历</div>
            </div>
          </div>
          <button class="rh-switch${commands.calendar ? " is-on" : ""}" data-act="command-calendar"><i></i></button>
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
          <button class="rh-switch${remind.notify ? " is-on" : ""}" data-act="remind-notify"><i></i></button>
        </div>
        <div class="rh-row" style="border-bottom:0;padding:0;margin-top:14px">
          <div class="rh-row-left">
            <div>
              <div class="rh-row-title">写入系统日历</div>
              <div class="rh-row-desc">提前一天与当天各一条日历提醒</div>
            </div>
          </div>
          <button class="rh-switch${remind.calendar ? " is-on" : ""}" data-act="remind-calendar"><i></i></button>
        </div>
        <div class="rh-note">两个开关都可以单独关掉，关掉后不会产生任何通知或日历事件。</div>
      </div>

      <div class="rh-card">
        <div class="rh-section-title">数据</div>
        <div class="rh-row" style="padding-top:4px">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon("records", { size: 16 })}</span>
            <div>
              <div class="rh-row-title">本地缓存</div>
              <div class="rh-row-desc">最近 ${dayCount} 天的日汇总</div>
            </div>
          </div>
          <button class="rh-btn" data-act="refresh">刷新</button>
        </div>
        <div class="rh-row" style="border-bottom:0">
          <div class="rh-row-left">
            <span class="rh-row-ico">${icon("close", { size: 16 })}</span>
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
          <button class="rh-btn" data-act="close-app">${icon("power", { size: 14 })}<span>退出健康 App</span></button>
        </div>
      </div>
    </div>
  `;
  };

  // src/views/live.js
  var signalBars = (rssi) => {
    const strength = typeof rssi === "number" ? Math.max(0, Math.min(4, Math.round((rssi + 100) / 17))) : 0;
    let html = '<span class="rh-signal" aria-hidden="true">';
    for (let index = 0; index < 4; index += 1) {
      html += `<i class="${index < strength ? "is-on" : ""}" style="height:${4 + index * 3}px"></i>`;
    }
    return `${html}</span>`;
  };
  var phaseLabel = (ble) => {
    switch (ble.phase) {
      case "scanning":
        return "正在扫描";
      case "connecting":
        return "正在连接";
      case "connected":
        return "已连接";
      case "reconnecting":
        return "重连中";
      case "error":
        return "异常";
      default:
        return ble.connected ? "已连接" : "未连接";
    }
  };
  var zoneOf = heartZone;
  var deviceList = (ble) => {
    if (!ble.devices.length) {
      return `<div class="rh-empty">${ble.phase === "scanning" ? "正在寻找心率广播设备…" : "还没有发现设备"}</div>`;
    }
    return ble.devices.map(
      (device) => `
      <button class="rh-device" data-act="ble-connect" data-address="${device.address}" data-name="${device.name || ""}">
        <span class="rh-device-ico">${icon("bluetooth", { size: 18 })}</span>
        <span class="rh-device-main">
          <span class="rh-device-name">${device.name || "未命名设备"}</span>
          <span class="rh-device-addr">${device.address}</span>
        </span>
        ${signalBars(device.rssi)}
        <span class="rh-device-go">${icon("chevronRight", { size: 16 })}</span>
      </button>`
    ).join("");
  };
  var renderLive = ({ ble, cache }) => {
    const row2 = todayRow(cache);
    const historyAvg = row2 && typeof row2.heartAvg === "number" ? row2.heartAvg : null;
    const live = ble.connected && ble.bpm > 0;
    const value = live ? ble.bpm : null;
    const back = `<button class="rh-back" data-act="back" aria-label="返回">${icon("chevronLeft", { size: 20 })}<span>概览</span></button>`;
    const statusChip = ble.available ? `<span class="rh-chip ${ble.connected ? "is-on" : ble.phase === "error" ? "is-off" : ""}"><i></i>${phaseLabel(ble)}</span>` : `<span class="rh-chip is-off"><i></i>不支持</span>`;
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
      value,
      min: 45,
      max: 170,
      size: 196,
      stroke: 12,
      caption: live ? zoneOf(value) : "等待连接",
      unit: "bpm",
      tone: "heart"
    });
    const controls = ble.connected ? `<button class="rh-btn" data-act="ble-disconnect">${icon("power", { size: 16 })}<span>断开连接</span></button>` : ble.phase === "scanning" ? `<button class="rh-btn" data-act="ble-stop-scan">${icon("close", { size: 16 })}<span>停止扫描</span></button>` : `<button class="rh-btn rh-btn-primary" data-act="ble-scan">${icon("scan", { size: 16 })}<span>扫描手环</span></button>`;
    return `
    <div class="rh-view rh-live">
      <div class="rh-top">${back}${statusChip}</div>

      <div class="rh-card rh-live-hero">
        <div class="rh-live-ring-wrap">
          ${heroRing}
          <div class="rh-live-bpm" hidden></div>
        </div>
        <div class="rh-live-meta">
          <div class="rh-live-device">${ble.connected ? ble.deviceName || "心率设备" : "未连接设备"}</div>
          <div class="rh-live-sub">${live ? `${ble.contact ? "接触良好" : "未检测到皮肤接触"} · ${fmtTime(ble.lastTs)}` : historyAvg ? `HC 今日均值 ${fmtBpm(historyAvg)} bpm` : "连上手环后这里显示实时心率"}</div>
          <div class="rh-live-actions">${controls}</div>
        </div>
      </div>

      ${ble.message ? `<div class="rh-card rh-live-msg">${ble.message}</div>` : ""}

      <div class="rh-card">
        <div class="rh-section-title">附近的设备</div>
        <div class="rh-devices">${deviceList(ble)}</div>
        ${ble.phase === "scanning" ? '<div class="rh-note">扫描只保留 15 秒，找到手环后点一下即可连接。</div>' : '<div class="rh-note">只搜索开启了「心率广播」的手环/手表。</div>'}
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
  var applyLiveBpm = (root, ble) => {
    if (!root) return;
    const valueEl = root.querySelector(".rh-ring-value");
    if (valueEl && ble.connected && ble.bpm > 0) {
      valueEl.innerHTML = `${ble.bpm}<span>bpm</span>`;
    }
    const captionEl = root.querySelector(".rh-ring-caption");
    if (captionEl) {
      captionEl.textContent = ble.connected ? zoneOf(ble.bpm) : "等待连接";
    }
    const subEl = root.querySelector(".rh-live-sub");
    if (subEl && ble.connected) {
      subEl.textContent = `${ble.contact ? "接触良好" : "未检测到皮肤接触"} · ${fmtTime(ble.lastTs)}`;
    }
    const deviceEl = root.querySelector(".rh-live-device");
    if (deviceEl && ble.connected) {
      deviceEl.textContent = ble.deviceName || "心率设备";
    }
    const arc = root.querySelector(".rh-ring-arc");
    if (arc && ble.connected && ble.bpm > 0) {
      const size = 196;
      const stroke = 12;
      const radius = (size - stroke) / 2;
      const circumference = 2 * Math.PI * radius;
      const ratio = Math.max(0.02, Math.min(1, (ble.bpm - 45) / (170 - 45)));
      arc.setAttribute("stroke-dasharray", `${(circumference * ratio).toFixed(2)} ${(circumference - circumference * ratio).toFixed(2)}`);
    }
  };

  // src/views/detail.js
  var recent = (cache, days = 7) => cache && Array.isArray(cache.days) ? cache.days.slice(-days) : [];
  var kv = (label, value, hint) => `
  <div class="rh-kv">
    <span class="rh-kv-label">${label}${hint ? `<i>${hint}</i>` : ""}</span>
    <span class="rh-kv-value">${value || "—"}</span>
  </div>
`;
  var trendList = (rows, picker, formatter) => {
    if (!rows.length) return '<div class="rh-empty">还没有足够的数据</div>';
    return rows.slice().reverse().map((row2) => {
      const value = picker(row2);
      return `
        <div class="rh-kv">
          <span class="rh-kv-label">${monthDay(row2.date)}</span>
          <span class="rh-kv-value">${value === null || value === void 0 ? "—" : formatter(value)}</span>
        </div>`;
    }).join("");
  };
  var buildBody = (type, cache, ble) => {
    const rows = recent(cache, 7);
    const row2 = todayRow(cache) || {};
    const sleep = sleepSnapshot(cache);
    if (type === "steps") {
      return `
      ${kv("今日步数", row2.steps === void 0 ? "" : `${fmtSteps(row2.steps)} 步`)}
      ${kv("距离", fmtDistance(row2.distanceMeters))}
      ${kv("总消耗", fmtCalories(row2.calories))}
      ${kv("活动消耗", row2.activeCalories ? `${Math.round(row2.activeCalories)} kcal` : "")}
      ${kv("爬楼层数", row2.floors ? `${Math.round(row2.floors)} 层` : "")}
      ${kv("运动时长", row2.exerciseMinutes ? `${Math.round(row2.exerciseMinutes)} 分钟` : "")}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.steps, (value) => `${fmtSteps(value)} 步`)}
    `;
    }
    if (type === "sleep") {
      const night = sleep.night;
      const naps = sleep.naps || [];
      return `
      ${kv("夜睡时长", night ? fmtSleep(night.minutes) : "")}
      ${kv("入睡 - 起床", night ? fmtClockRange(night.start, night.end) : "")}
      ${kv("深睡", night && night.deep ? fmtDurationShort(night.deep) : "")}
      ${kv("夜间清醒", night && night.awakeCount ? `${night.awakeCount} 次` : "")}
      ${kv("睡眠段数", night && night.segments > 1 ? `${night.segments} 段` : "1 段")}
      ${naps.length ? `<div class="rh-sheet-sep">午睡</div>${naps.map(
        (nap) => kv(
          fmtClockRange(nap.start, nap.end) || "午睡",
          fmtDurationShort(nap.minutes)
        )
      ).join("")}` : ""}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.sleepMinutes, (value) => fmtSleep(value))}
    `;
    }
    if (type === "heart") {
      const live = ble && ble.connected && ble.bpm > 0;
      const value = live ? ble.bpm : row2.heartAvg;
      return `
      ${kv(live ? "实时心率" : "今日均值", value ? `${fmtBpm(value)} bpm` : "")}
      ${kv("区间", live ? heartZone(ble.bpm) : row2.heartMin && row2.heartMax ? `${fmtBpm(row2.heartMin)} - ${fmtBpm(row2.heartMax)} bpm` : "")}
      ${kv("静息心率", cache && cache.restingHeartRate > 0 ? `${fmtBpm(cache.restingHeartRate)} bpm` : "")}
      ${kv("HRV", row2.hrvMs ? `${Math.round(row2.hrvMs)} ms` : "")}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.heartAvg, (item) => `${fmtBpm(item)} bpm`)}
    `;
    }
    if (type === "spo2") {
      return `
      ${kv("今日平均", row2.spo2 ? `${fmtSpo2(row2.spo2)}%` : "")}
      ${kv("呼吸频率", row2.respiratoryRate ? `${row2.respiratoryRate} 次/分` : "")}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.spo2, (item) => `${fmtSpo2(item)}%`)}
    `;
    }
    if (type === "weight") {
      return `
      ${kv("今日体重", row2.weightKg ? `${fmtWeight(row2.weightKg)} kg` : "")}
      ${kv("体脂率", row2.bodyFatPct ? `${row2.bodyFatPct}%` : "")}
      ${kv("瘦体重", row2.leanMassKg ? `${row2.leanMassKg} kg` : "")}
      ${kv("基础代谢", row2.bmrKcal ? `${Math.round(row2.bmrKcal)} kcal` : "")}
      ${kv("身高", cache && cache.heightCm ? `${cache.heightCm} cm` : "")}
      <div class="rh-sheet-sep">最近 7 天</div>
      ${trendList(rows, (item) => item.weightKg, (item) => `${fmtWeight(item)} kg`)}
    `;
    }
    return '<div class="rh-empty">暂无详情</div>';
  };
  var TITLES = {
    steps: "步数与活动",
    sleep: "睡眠",
    heart: "心率",
    spo2: "血氧",
    weight: "身体成分"
  };
  var renderDetail = ({ type, cache, ble }) => {
    if (!type || !TITLES[type]) return "";
    return `
    <div class="rh-sheet-mask" data-act="close-detail"></div>
    <section class="rh-sheet" role="dialog">
      <div class="rh-sheet-head">
        <span>${TITLES[type]}</span>
        <button class="rh-sheet-close" data-act="close-detail" aria-label="关闭">${icon("close", { size: 18 })}</button>
      </div>
      <div class="rh-sheet-body">${buildBody(type, cache, ble)}</div>
    </section>
  `;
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

  // src/ble.js
  var TIMEOUT_MS2 = 2e4;
  var withTimeout2 = (promise, label) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} 超时`)), TIMEOUT_MS2);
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
  var call2 = (method, args, label) => {
    const plugin = getPlugin();
    if (!plugin || typeof plugin[method] !== "function") {
      throw new Error("健康原生桥不可用");
    }
    return withTimeout2(Promise.resolve(plugin[method](args || {})), label || method);
  };
  var getBleState = () => call2("getBleState", {}, "读取蓝牙状态");
  var startScan = () => call2("startHeartRateScan", {}, "启动蓝牙扫描");
  var stopScan = () => call2("stopHeartRateScan", {}, "停止扫描");
  var connect = (address, name) => call2("connectHeartRate", { address, name }, "连接手环");
  var disconnect = () => call2("disconnectHeartRate", {}, "断开连接");
  var subscribe = async (handlers = {}) => {
    const plugin = getPlugin();
    if (!plugin || typeof plugin.addListener !== "function") {
      return () => {
      };
    }
    const handles = [];
    const bind = async (event, handler) => {
      if (typeof handler !== "function") return;
      try {
        const handle = await plugin.addListener(event, (payload) => handler(payload || {}));
        if (handle && typeof handle.remove === "function") handles.push(handle);
      } catch (error) {
      }
    };
    await bind("hrDevices", handlers.onDevices);
    await bind("hrState", handlers.onState);
    await bind("hrSample", handlers.onSample);
    return () => {
      handles.forEach((handle) => {
        try {
          handle.remove();
        } catch (error) {
        }
      });
      handles.length = 0;
    };
  };

  // src/commands.js
  var MARK_TYPES = ["alarm", "calendar"];
  var COMMENT_PATTERN = /<!--\s*rh\s*:\s*([a-zA-Z]+)\s*(?::\s*([\s\S]*?))?\s*-{1,2}\s*-?\s*>/g;
  var INLINE_PATTERN = /\[\[\s*rh\s*:\s*([a-zA-Z]+)\s*(?::\s*([^\]\n]*))?\]\]/g;
  var PLACEHOLDER_WORDS = [
    "HH:mm",
    "hh:mm",
    "YYYY-MM-DD",
    "yyyy-mm-dd",
    "闹钟时间",
    "日程标题",
    "提前分钟",
    "标签",
    "标题",
    "日期"
  ];
  var MAX_PER_ROUND = 4;
  var isPlaceholderArg = (text) => {
    const value = String(text == null ? "" : text).trim();
    if (!value) return true;
    return PLACEHOLDER_WORDS.some((word) => value.indexOf(word) !== -1);
  };
  var normalizeType = (raw) => {
    const type = String(raw || "").toLowerCase();
    return MARK_TYPES.indexOf(type) === -1 ? "" : type;
  };
  var parseAlarmArg = (raw) => {
    const parts = String(raw || "").split("|");
    const time = (parts[0] || "").trim();
    const label = (parts[1] || "").trim();
    const matched = /^(\d{1,2}):(\d{2})$/.exec(time);
    if (!matched) return null;
    const hour = Number(matched[1]);
    const minute = Number(matched[2]);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null;
    if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    if (isPlaceholderArg(label)) return { hour, minute, label: "健康提醒" };
    return { hour, minute, label };
  };
  var parseCalendarArg = (raw) => {
    const parts = String(raw || "").split("|");
    const when = (parts[0] || "").trim();
    const title = (parts[1] || "").trim();
    const remindRaw = (parts[2] || "").trim();
    const matched = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?$/.exec(when);
    if (!matched || !title) return null;
    if (isPlaceholderArg(title) || isPlaceholderArg(when)) return null;
    const hasTime = !!matched[4];
    const date = new Date(
      Number(matched[1]),
      Number(matched[2]) - 1,
      Number(matched[3]),
      hasTime ? Number(matched[4]) : 9,
      hasTime ? Number(matched[5]) : 0,
      0,
      0
    );
    if (Number.isNaN(date.getTime())) return null;
    const remind = Number(remindRaw);
    return {
      title,
      begin: date.getTime(),
      allDay: !hasTime,
      reminderMinutes: Number.isFinite(remind) && remindRaw !== "" ? remind : hasTime ? 30 : 0
    };
  };
  var parseCommands = (text) => {
    const source = String(text || "");
    if (!source) return [];
    const out = [];
    const collect = (pattern) => {
      pattern.lastIndex = 0;
      let matched;
      while ((matched = pattern.exec(source)) !== null) {
        const type = normalizeType(matched[1]);
        if (!type) continue;
        const arg = String(matched[2] == null ? "" : matched[2]).replace(/\s+/g, " ").trim();
        if (!arg) continue;
        if (type === "alarm" && !parseAlarmArg(arg)) continue;
        if (type === "calendar" && !parseCalendarArg(arg)) continue;
        out.push({ type, arg, raw: String(matched[0]) });
        if (out.length >= MAX_PER_ROUND) return;
      }
    };
    collect(COMMENT_PATTERN);
    if (out.length < MAX_PER_ROUND) collect(INLINE_PATTERN);
    return out;
  };
  var commandContentKey = (cmd) => `c|${cmd.type}|${cmd.arg || ""}`;
  var commandKey = (conversationId, messageId, cmd) => [conversationId || "", messageId || "未命名", cmd.raw || cmd.type].join("|");

  // src/commandBridge.js
  var POLL_MS = 2500;
  var MAX_EXECUTED = 160;
  var CONTENT_TTL = 60 * 1e3;
  var MAX_FAILURES = 5;
  var runtime = {
    roche: null,
    conversationId: "",
    lastMessageId: "",
    executed: [],
    timer: null,
    failures: 0,
    degraded: false,
    handlers: {
      runAlarm: null,
      runCalendar: null,
      toast: null
    }
  };
  var pad23 = (value) => String(value).padStart(2, "0");
  var configure = (handlers = {}) => {
    runtime.handlers = {
      runAlarm: handlers.runAlarm || null,
      runCalendar: handlers.runCalendar || null,
      toast: handlers.toast || null
    };
  };
  var setRoche = (roche) => {
    runtime.roche = roche || null;
  };
  var noteConversation = (ctx) => {
    if (!ctx) return;
    const id = ctx.conversationId || ctx.conversation && ctx.conversation.id || "";
    if (id) runtime.conversationId = id;
    if (runtime.degraded) {
      runtime.degraded = false;
      runtime.failures = 0;
    }
  };
  var pickMessages = (raw) => {
    if (Array.isArray(raw)) return raw;
    if (raw && Array.isArray(raw.messages)) return raw.messages;
    if (raw && Array.isArray(raw.items)) return raw.items;
    return [];
  };
  var messageText = (msg) => msg ? String(msg.content || msg.text || msg.body || "") : "";
  var messageIdOf = (msg, index) => String(msg && (msg.id || msg.messageId || msg.createdAt) || `idx-${index}`);
  var isAssistant = (msg) => {
    if (!msg) return false;
    const role = String(msg.role || msg.senderType || (msg.isMe ? "user" : "assistant")).toLowerCase();
    return role !== "user";
  };
  var alreadyDone = (key) => {
    const now = Date.now();
    return runtime.executed.some((item) => {
      if (item.k !== key) return false;
      if (key.indexOf("c|") === 0) return true;
      return now - (item.at || 0) < CONTENT_TTL;
    });
  };
  var markDone = (key, contentKey) => {
    const now = Date.now();
    runtime.executed.push({ k: key, at: now });
    if (contentKey) runtime.executed.push({ k: contentKey, at: now });
    if (runtime.executed.length > MAX_EXECUTED) {
      runtime.executed.splice(0, runtime.executed.length - MAX_EXECUTED);
    }
  };
  var runOne = async (cmd) => {
    const handlers = runtime.handlers;
    try {
      if (cmd.type === "alarm" && handlers.runAlarm) {
        const arg = parseAlarmArg(cmd.arg);
        if (!arg) return;
        const result = await handlers.runAlarm(arg);
        if (result && result.ok && handlers.toast) {
          handlers.toast(`已设 ${pad23(arg.hour)}:${pad23(arg.minute)} 闹钟`);
        }
        return;
      }
      if (cmd.type === "calendar" && handlers.runCalendar) {
        const arg = parseCalendarArg(cmd.arg);
        if (!arg) return;
        const result = await handlers.runCalendar(arg);
        if (result && result.ok && handlers.toast) {
          handlers.toast(result.method === "intent" ? "已打开日历，确认后保存" : `已写入日程：${arg.title}`);
        }
      }
    } catch (error) {
    }
  };
  var pollOnce = async () => {
    if (runtime.degraded) return;
    if (!runtime.conversationId) return;
    const roche = runtime.roche;
    if (!roche || !roche.memory || typeof roche.memory.getShortTerm !== "function") return;
    let raw = null;
    try {
      raw = await roche.memory.getShortTerm({ conversationId: runtime.conversationId, limit: 8 });
    } catch (error) {
      runtime.failures += 1;
      if (runtime.failures >= MAX_FAILURES) runtime.degraded = true;
      return;
    }
    runtime.failures = 0;
    const messages = pickMessages(raw);
    if (!messages.length) return;
    const pending = [];
    for (let index = messages.length - 1; index >= 0; index -= 1) {
      const msg = messages[index];
      if (!isAssistant(msg)) continue;
      const id = messageIdOf(msg, index);
      if (runtime.lastMessageId && id === runtime.lastMessageId) break;
      const cmds = parseCommands(messageText(msg));
      if (cmds.length) pending.push({ id, cmds });
    }
    if (!pending.length) return;
    runtime.lastMessageId = pending[0].id;
    for (const item of pending) {
      for (const cmd of item.cmds) {
        const key = commandKey(runtime.conversationId, item.id, cmd);
        const contentKey = commandContentKey(cmd);
        if (alreadyDone(key) || alreadyDone(contentKey)) continue;
        markDone(key, contentKey);
        await runOne(cmd);
      }
    }
  };
  var startCommandBridge = () => {
    if (runtime.timer) return;
    runtime.timer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      pollOnce().catch(() => {
      });
    }, POLL_MS);
  };
  var stopCommandBridge = () => {
    if (runtime.timer) {
      clearInterval(runtime.timer);
      runtime.timer = null;
    }
    runtime.conversationId = "";
    runtime.lastMessageId = "";
    runtime.executed = [];
    runtime.failures = 0;
    runtime.degraded = false;
  };

  // src/main.js
  var ROOT = "roche-plugin-roche-health";
  var VERSION = true ? "0.6.0" : "0.0.0";
  var COMMAND_PROMPT = [
    "【可执行的隐藏指令】",
    "当用户明确要求你定闹钟或安排日程时，除了正常回复，在回复最后单独加一行 HTML 注释（聊天界面不会显示）：",
    "定闹钟：<!-- rh:alarm:07:00|起床 -->",
    "写日程：<!-- rh:calendar:2026-12-05 09:00|项目评审|30 -->（第三段是提前多少分钟提醒，可省略）",
    "只在用户确实提出这类要求时使用，一次最多一条，不要在正文里解释这些注释。"
  ].join("\n");
  var TICK_INTERVAL = 60 * 1e3;
  var STALE_AFTER = 5 * 60 * 1e3;
  var DOCK = [
    { id: "overview", label: "概览", icon: "overview" },
    { id: "trends", label: "趋势", icon: "trends" },
    { id: "records", label: "记录", icon: "records" },
    { id: "settings", label: "设置", icon: "settings" }
  ];
  var state = {
    container: null,
    roche: null,
    root: null,
    view: "overview",
    metric: "steps",
    range: 7,
    date: "",
    calendarMonth: currentMonth(),
    detail: "",
    period: { records: [], notify: null, scheduled: null },
    periodForm: false,
    periodDraft: { date: "", days: 5 },
    lastError: "",
    settings: { ...DEFAULT_SETTINGS },
    status: null,
    cache: null,
    loading: false,
    error: "",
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
      deviceName: "",
      address: "",
      bpm: -1,
      lastTs: 0,
      contact: false,
      phase: "idle",
      message: "",
      devices: []
    }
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
    if (state.view === "live") {
      return renderLive({ ble: state.ble, cache: state.cache });
    }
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
  var dockHtml = () => {
    if (state.view === "live") return "";
    return `<nav class="rh-dock">${DOCK.map(
      (item) => `<button class="rh-dock-item${state.view === item.id ? " is-active" : ""}" data-act="nav" data-value="${item.id}">
      <span class="rh-dock-ico">${icon(item.icon, { size: 18 })}</span>
      <span>${item.label}</span>
    </button>`
    ).join("")}</nav>`;
  };
  var render = (options = {}) => {
    const animate = options.animate === true;
    if (!state.root) return;
    state.root.dataset.theme = resolveTheme(state.settings.theme);
    const app = state.root.querySelector(".rh-app");
    if (!app) return;
    const banner = !state.status ? "" : !state.status.available ? `<div class="rh-card rh-banner">${state.status.sdkStatus === "provider_update_required" ? "Health Connect 需要更新后才能读取数据" : "当前 Roche 未包含健康原生桥，更新到最新 APK 后即可读取"}</div>` : "";
    const prevMain = app.querySelector(".rh-main");
    const prevScroll = prevMain ? prevMain.scrollTop : 0;
    app.innerHTML = `
    <main class="rh-main">${banner}${viewHtml()}</main>
    ${dockHtml()}
    ${renderDetail({ type: state.detail, cache: state.cache, ble: state.ble })}
  `;
    const nextMain = app.querySelector(".rh-main");
    if (nextMain) {
      nextMain.scrollTop = animate ? 0 : prevScroll;
    }
    const view = app.querySelector(".rh-view");
    if (view && animate) {
      view.classList.add("is-animating");
    }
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
      toast(state.error);
    } finally {
      state.loading = false;
      render();
    }
  };
  var patchBle = (patch) => {
    state.ble = { ...state.ble, ...patch };
  };
  var refreshBleState = async () => {
    try {
      const result = await getBleState();
      patchBle({
        available: true,
        checked: true,
        supported: !!result.supported,
        enabled: !!result.enabled,
        connected: !!result.connected,
        deviceName: result.deviceName || "",
        address: result.address || "",
        bpm: typeof result.bpm === "number" ? result.bpm : -1,
        lastTs: typeof result.lastTs === "number" ? result.lastTs : 0,
        contact: !!result.contact,
        phase: result.connected ? "connected" : state.ble.phase === "scanning" ? "scanning" : "idle"
      });
    } catch (error) {
      patchBle({ available: false, checked: true });
    }
    return state.ble;
  };
  var onBleDevices = (payload) => {
    const devices = Array.isArray(payload.devices) ? payload.devices : [];
    patchBle({ devices });
    if (state.view === "live") render();
  };
  var onBleState = (payload) => {
    const phase = payload.state || "idle";
    patchBle({
      phase,
      connected: !!payload.connected,
      deviceName: payload.deviceName || state.ble.deviceName,
      address: payload.address || state.ble.address,
      message: payload.message || "",
      bpm: payload.connected ? state.ble.bpm : -1
    });
    if (phase === "connected") {
      patchBle({ devices: [] });
    }
    if (state.view === "live" || phase === "connected" || phase === "disconnected") {
      render();
    }
  };
  var onBleSample = (payload) => {
    patchBle({
      bpm: typeof payload.bpm === "number" ? payload.bpm : -1,
      lastTs: typeof payload.ts === "number" ? payload.ts : Date.now(),
      contact: !!payload.contact,
      connected: true,
      phase: "connected"
    });
    if (state.view === "live") {
      applyLiveBpm(state.root, state.ble);
      return;
    }
    if (state.view === "overview") {
      applyOverviewBpm(state.root, state.ble);
    }
  };
  var scrollTop = () => {
    const main = state.root && state.root.querySelector(".rh-main");
    if (main) main.scrollTop = 0;
  };
  var saveTimer = null;
  var scheduleSave = () => {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      saveTimer = null;
      saveSettings(state.roche, state.settings);
    }, 400);
  };
  var onInput = (event) => {
    const el = event.target;
    if (!el || !el.dataset) return;
    const act = el.dataset.act;
    if (act === "inject-probability") {
      const percent = Number(el.value) || 0;
      state.settings.inject.probability = percent / 100;
      const holder = el.parentElement;
      const label = holder ? holder.querySelector(".rh-prob-value") : null;
      if (label) label.textContent = `${percent}%`;
      scheduleSave();
      return;
    }
    if (act === "inject-template") {
      state.settings.inject.template = el.value;
      scheduleSave();
    }
    if (act === "period-date") {
      state.periodDraft = { ...state.periodDraft, date: el.value };
      return;
    }
    if (act === "period-days") {
      const days = Number(el.value);
      state.periodDraft = {
        ...state.periodDraft,
        days: Number.isFinite(days) && days > 0 ? Math.min(15, Math.round(days)) : 5
      };
    }
  };
  var tick = async () => {
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    if (!state.status || !state.status.available) {
      state.status = await probe();
      render();
    }
    if (!state.status || !state.status.available) return;
    const fetchedAt = state.cache && state.cache.fetchedAt ? state.cache.fetchedAt : 0;
    if (Date.now() - fetchedAt < STALE_AFTER) return;
    await refresh();
  };
  var getLocalNotifications = () => {
    const cap = typeof window !== "undefined" ? window.Capacitor : null;
    if (!cap || !cap.Plugins) return null;
    const plugin = cap.Plugins.LocalNotifications;
    return plugin && typeof plugin.schedule === "function" ? plugin : null;
  };
  var notifyPeriod = async (stats2) => {
    const plugin = getLocalNotifications();
    if (!plugin) return false;
    try {
      if (typeof plugin.checkPermissions === "function") {
        const current = await plugin.checkPermissions();
        if (!current || current.display !== "granted") {
          const asked = await plugin.requestPermissions();
          if (!asked || asked.display !== "granted") return false;
        }
      }
      await plugin.schedule({
        notifications: [
          {
            id: 4201,
            title: REMIND_TEXT.title,
            body: remindBody(stats2),
            schedule: { at: new Date(Date.now() + 1500) }
          }
        ]
      });
      return true;
    } catch (error) {
      return false;
    }
  };
  var schedulePeriodCalendar = async (stats2) => {
    const scheduled = state.period.scheduled;
    if (scheduled && scheduled.cycleStart === stats2.nextStart) return false;
    const begin = (/* @__PURE__ */ new Date(`${stats2.nextStart}T09:00:00`)).getTime();
    if (!Number.isFinite(begin) || begin <= 0) return false;
    const result = await addCalendarEvent({
      title: "经期预计开始",
      begin,
      end: begin + 30 * 60 * 1e3,
      description: "Roche 健康根据经期记录预测",
      reminderMinutes: 1440
    }).catch(() => null);
    if (!result || !result.ok) return false;
    state.period.scheduled = { cycleStart: stats2.nextStart, at: Date.now() };
    await savePeriod(state.roche, state.period);
    return true;
  };
  var maybeRemindPeriod = async (force = false) => {
    const remind = state.settings.remind || {};
    if (!remind.notify && !remind.calendar) return;
    const stats2 = periodStats(state.period.records);
    if (!stats2.hasData) return;
    const today = todayKeyOf();
    if (remind.notify && shouldNotify(stats2, state.period.notify, today)) {
      const done = await notifyPeriod(stats2);
      if (done) {
        state.period.notify = { date: today, cycleStart: stats2.nextStart };
        await savePeriod(state.roche, state.period);
      }
    }
    const calendarWindow = stats2.daysUntil !== null && stats2.daysUntil <= 7 && stats2.daysUntil >= -3;
    if (remind.calendar && (force || calendarWindow)) {
      await schedulePeriodCalendar(stats2);
    }
  };
  var onClick = async (event) => {
    const target = event.target && event.target.closest ? event.target.closest("[data-act]") : null;
    if (!target || !state.root || !state.root.contains(target)) return;
    const act = target.dataset.act;
    const value = target.dataset.value;
    switch (act) {
      case "close-app":
        try {
          if (state.roche && state.roche.ui && typeof state.roche.ui.closeApp === "function") {
            state.roche.ui.closeApp();
            return;
          }
        } catch (error) {
        }
        toast("当前宿主不支持关闭插件");
        return;
      case "open-live":
        state.view = "live";
        render({ animate: true });
        refreshBleState().then(() => render());
        return;
      case "back":
        state.view = "overview";
        render({ animate: true });
        scrollTop();
        return;
      case "ble-scan":
        patchBle({ phase: "scanning", devices: [], message: "" });
        if (state.view === "live") render();
        try {
          await startScan();
        } catch (error) {
          patchBle({ phase: "error", message: error && error.message || "扫描失败" });
          if (state.view === "live") render();
        }
        return;
      case "ble-stop-scan":
        try {
          await stopScan();
        } catch (error) {
        }
        patchBle({ phase: "idle" });
        if (state.view === "live") render();
        return;
      case "ble-connect":
        patchBle({
          phase: "connecting",
          deviceName: target.dataset.name || "",
          address: target.dataset.address || "",
          message: ""
        });
        if (state.view === "live") render();
        try {
          await connect(target.dataset.address, target.dataset.name);
        } catch (error) {
          patchBle({ phase: "error", message: error && error.message || "连接失败" });
          if (state.view === "live") render();
        }
        return;
      case "ble-disconnect":
        try {
          await disconnect();
        } catch (error) {
        }
        patchBle({ phase: "idle", connected: false, bpm: -1, message: "" });
        if (state.view === "live") render();
        return;
      case "nav":
        if (state.view === value) return;
        state.view = value;
        render({ animate: true });
        scrollTop();
        return;
      case "refresh":
        if (!state.status || !state.status.available) {
          toast("还没有可用的健康原生桥");
          return;
        }
        await refresh();
        return;
      case "detail":
        state.detail = value || "";
        render();
        return;
      case "close-detail":
        state.detail = "";
        render();
        return;
      case "inject-detail":
        state.settings.inject.detail = value === "detailed" ? "detailed" : "basic";
        await saveSettings(state.roche, state.settings);
        render();
        return;
      case "command-alarm":
        state.settings.commands.alarm = !state.settings.commands.alarm;
        await saveSettings(state.roche, state.settings);
        render();
        toast(state.settings.commands.alarm ? "角色可以代订闹钟了" : "已关闭代订闹钟");
        return;
      case "command-calendar":
        state.settings.commands.calendar = !state.settings.commands.calendar;
        await saveSettings(state.roche, state.settings);
        render();
        toast(state.settings.commands.calendar ? "角色可以写日程了" : "已关闭写日程");
        return;
      case "remind-notify":
        state.settings.remind.notify = !state.settings.remind.notify;
        await saveSettings(state.roche, state.settings);
        render();
        toast(state.settings.remind.notify ? "已开启本地通知" : "已关闭本地通知");
        return;
      case "remind-calendar":
        state.settings.remind.calendar = !state.settings.remind.calendar;
        await saveSettings(state.roche, state.settings);
        render();
        if (state.settings.remind.calendar) {
          requestCalendarPermission().catch(() => {
          });
          toast("已开启日历提醒");
        } else {
          toast("已关闭日历提醒");
        }
        return;
      case "period-form":
        state.periodForm = !state.periodForm;
        if (state.periodForm && !state.periodDraft.date) {
          state.periodDraft = { date: todayKeyOf(), days: 5 };
        }
        render();
        return;
      case "period-save": {
        const draft = state.periodDraft || {};
        const startDate = parseKey(draft.date);
        if (!startDate) {
          toast("请选择有效的开始日期");
          return;
        }
        if (draft.date > todayKeyOf()) {
          toast("开始日期不能晚于今天");
          return;
        }
        const days = Number(draft.days);
        const record = {
          startDate: draft.date,
          days: Number.isFinite(days) && days > 0 ? Math.min(15, Math.round(days)) : 5
        };
        state.period.records = upsertRecord(state.period.records, record);
        state.period.scheduled = null;
        await savePeriod(state.roche, state.period);
        state.periodForm = false;
        render();
        toast("已记录");
        maybeRemindPeriod(true);
        return;
      }
      case "period-delete": {
        const list = state.period.records || [];
        if (!list.length) return;
        const last = list[list.length - 1];
        state.period.records = removeRecord(list, last.startDate);
        state.period.scheduled = null;
        state.period.notify = null;
        await savePeriod(state.roche, state.period);
        render();
        toast("已删除最近一条");
        return;
      }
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
        state.settings.inject.enabled = !state.settings.inject.enabled;
        await saveSettings(state.roche, state.settings);
        render();
        toast(state.settings.inject.enabled ? "已开启健康概况注入" : "已关闭注入");
        return;
      case "inject-metric": {
        const list = Array.isArray(state.settings.inject.metrics) ? state.settings.inject.metrics.slice() : [];
        const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
        state.settings.inject.metrics = next;
        await saveSettings(state.roche, state.settings);
        render();
        return;
      }
      case "inject-reset":
        state.settings.inject.template = DEFAULT_TEMPLATE;
        await saveSettings(state.roche, state.settings);
        render();
        toast("已恢复默认模板");
        return;
      case "pick-date":
        state.date = value;
        render();
        return;
      case "cal-prev":
        state.calendarMonth = shiftMonth(state.calendarMonth, -1);
        render();
        return;
      case "cal-next":
        state.calendarMonth = shiftMonth(state.calendarMonth, 1);
        render();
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
    state.onInput = onInput;
    root.addEventListener("input", state.onInput);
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
    try {
      state.unsubscribeBle = await subscribe({
        onDevices: onBleDevices,
        onState: onBleState,
        onSample: onBleSample
      });
    } catch (error) {
      state.unsubscribeBle = null;
    }
    await refreshBleState();
    state.period = await loadPeriod(state.roche);
    setRoche(state.roche);
    configure({
      runAlarm: (arg) => {
        if (!state.settings.commands || !state.settings.commands.alarm) {
          return Promise.resolve({ ok: false, reason: "disabled" });
        }
        return setAlarm(arg.hour, arg.minute, arg.label);
      },
      runCalendar: (arg) => {
        if (!state.settings.commands || !state.settings.commands.calendar) {
          return Promise.resolve({ ok: false, reason: "disabled" });
        }
        return addCalendarEvent({
          title: arg.title,
          begin: arg.begin,
          end: arg.begin + (arg.allDay ? 24 * 60 * 60 * 1e3 : 60 * 60 * 1e3),
          allDay: arg.allDay,
          reminderMinutes: arg.reminderMinutes,
          description: "由 Roche 健康根据聊天内容创建"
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
      if (document.visibilityState === "visible") {
        tick();
      }
    };
    document.addEventListener("visibilitychange", state.onVisible);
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
    stopCommandBridge();
    if (state.unsubscribeBle) {
      try {
        state.unsubscribeBle();
      } catch (error) {
      }
      state.unsubscribeBle = null;
    }
    if (state.onVisible) {
      document.removeEventListener("visibilitychange", state.onVisible);
      state.onVisible = null;
    }
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (state.root && state.onClick) {
      state.root.removeEventListener("click", state.onClick);
    }
    if (state.root && state.onInput) {
      state.root.removeEventListener("input", state.onInput);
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
})();
