const R = '.roche-plugin-roche-health';

export const css = () => `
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
