/**
 * 角色标记指令：模型在回复正文里写 HTML 注释，聊天渲染时不可见，
 * 插件轮询到后自己执行，省掉工具调用带来的第二次模型请求。
 *
 * 纯函数，不碰 DOM / storage / 网络，方便单测。
 */

export const MARK_TYPES = ['alarm', 'calendar'];

/** 推荐写法：<!-- rh:alarm:07:00|起床 --> */
const COMMENT_PATTERN = /<!--\s*rh\s*:\s*([a-zA-Z]+)\s*(?::\s*([\s\S]*?))?\s*-{1,2}\s*-?\s*>/g;

/** 兼容裸标记：[[rh:alarm:07:00|起床]] */
const INLINE_PATTERN = /\[\[\s*rh\s*:\s*([a-zA-Z]+)\s*(?::\s*([^\]\n]*))?\]\]/g;

/** 模型照抄提示词示例时会出现这些词，命中直接丢弃 */
const PLACEHOLDER_WORDS = [
  'HH:mm',
  'hh:mm',
  'YYYY-MM-DD',
  'yyyy-mm-dd',
  '闹钟时间',
  '日程标题',
  '提前分钟',
  '标签',
  '标题',
  '日期'
];

const MAX_PER_ROUND = 4;

export const isPlaceholderArg = (text) => {
  const value = String(text == null ? '' : text).trim();
  if (!value) return true;
  return PLACEHOLDER_WORDS.some((word) => value.indexOf(word) !== -1);
};

const normalizeType = (raw) => {
  const type = String(raw || '').toLowerCase();
  return MARK_TYPES.indexOf(type) === -1 ? '' : type;
};

/** 解析 `07:00|起床` */
export const parseAlarmArg = (raw) => {
  const parts = String(raw || '').split('|');
  const time = (parts[0] || '').trim();
  const label = (parts[1] || '').trim();
  const matched = /^(\d{1,2}):(\d{2})$/.exec(time);

  if (!matched) return null;

  const hour = Number(matched[1]);
  const minute = Number(matched[2]);

  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return null;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  if (isPlaceholderArg(label)) return { hour, minute, label: '健康提醒' };

  return { hour, minute, label };
};

/** 解析 `2026-12-05 09:00|项目评审|30` */
export const parseCalendarArg = (raw) => {
  const parts = String(raw || '').split('|');
  const when = (parts[0] || '').trim();
  const title = (parts[1] || '').trim();
  const remindRaw = (parts[2] || '').trim();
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
    reminderMinutes: Number.isFinite(remind) && remindRaw !== '' ? remind : hasTime ? 30 : 0
  };
};

/**
 * @param {string} text 模型回复正文
 * @returns {Array<{type:string, arg:string, raw:string}>}
 */
export const parseCommands = (text) => {
  const source = String(text || '');
  if (!source) return [];

  const out = [];

  const collect = (pattern) => {
    pattern.lastIndex = 0;
    let matched;

    while ((matched = pattern.exec(source)) !== null) {
      const type = normalizeType(matched[1]);
      if (!type) continue;

      const arg = String(matched[2] == null ? '' : matched[2]).replace(/\s+/g, ' ').trim();
      if (!arg) continue;

      if (type === 'alarm' && !parseAlarmArg(arg)) continue;
      if (type === 'calendar' && !parseCalendarArg(arg)) continue;

      out.push({ type, arg, raw: String(matched[0]) });
      if (out.length >= MAX_PER_ROUND) return;
    }
  };

  collect(COMMENT_PATTERN);
  if (out.length < MAX_PER_ROUND) collect(INLINE_PATTERN);

  return out;
};

/** 去掉标记，避免把指令原文展示给用户 */
export const stripCommands = (text) =>
  String(text || '')
    .replace(COMMENT_PATTERN, '')
    .replace(INLINE_PATTERN, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const commandContentKey = (cmd) => `c|${cmd.type}|${cmd.arg || ''}`;

export const commandKey = (conversationId, messageId, cmd) =>
  [conversationId || '', messageId || '未命名', cmd.raw || cmd.type].join('|');
