import {
  parseCommands,
  parseAlarmArg,
  parseCalendarArg,
  commandKey,
  commandContentKey
} from './commands.js';

/**
 * 角色标记指令桥：轮询最近消息，解析 <!-- rh:alarm --> / <!-- rh:calendar --> 并执行。
 * 不走 chat.tools，避免多一次模型请求。
 */

const POLL_MS = 2500;
const MAX_EXECUTED = 160;
const CONTENT_TTL = 60 * 1000;
const MAX_FAILURES = 5;

const runtime = {
  roche: null,
  conversationId: '',
  lastMessageId: '',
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

const pad2 = (value) => String(value).padStart(2, '0');

export const configure = (handlers = {}) => {
  runtime.handlers = {
    runAlarm: handlers.runAlarm || null,
    runCalendar: handlers.runCalendar || null,
    toast: handlers.toast || null
  };
};

export const setRoche = (roche) => {
  runtime.roche = roche || null;
};

/** contextProvider 每轮都会带上会话信息，用它记住当前会话 */
export const noteConversation = (ctx) => {
  if (!ctx) return;

  const id = ctx.conversationId || (ctx.conversation && ctx.conversation.id) || '';
  if (id) runtime.conversationId = id;

  if (runtime.degraded) {
    runtime.degraded = false;
    runtime.failures = 0;
  }
};

const pickMessages = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (raw && Array.isArray(raw.messages)) return raw.messages;
  if (raw && Array.isArray(raw.items)) return raw.items;
  return [];
};

const messageText = (msg) => (msg ? String(msg.content || msg.text || msg.body || '') : '');

const messageIdOf = (msg, index) =>
  String((msg && (msg.id || msg.messageId || msg.createdAt)) || `idx-${index}`);

const isAssistant = (msg) => {
  if (!msg) return false;
  const role = String(msg.role || msg.senderType || (msg.isMe ? 'user' : 'assistant')).toLowerCase();
  return role !== 'user';
};

const alreadyDone = (key) => {
  const now = Date.now();

  return runtime.executed.some((item) => {
    if (item.k !== key) return false;
    if (key.indexOf('c|') === 0) return true;
    return now - (item.at || 0) < CONTENT_TTL;
  });
};

const markDone = (key, contentKey) => {
  const now = Date.now();
  runtime.executed.push({ k: key, at: now });

  if (contentKey) runtime.executed.push({ k: contentKey, at: now });
  if (runtime.executed.length > MAX_EXECUTED) {
    runtime.executed.splice(0, runtime.executed.length - MAX_EXECUTED);
  }
};

const runOne = async (cmd) => {
  const handlers = runtime.handlers;

  try {
    if (cmd.type === 'alarm' && handlers.runAlarm) {
      const arg = parseAlarmArg(cmd.arg);
      if (!arg) return;

      const result = await handlers.runAlarm(arg);
      if (result && result.ok && handlers.toast) {
        handlers.toast(`已设 ${pad2(arg.hour)}:${pad2(arg.minute)} 闹钟`);
      }
      return;
    }

    if (cmd.type === 'calendar' && handlers.runCalendar) {
      const arg = parseCalendarArg(cmd.arg);
      if (!arg) return;

      const result = await handlers.runCalendar(arg);
      if (result && result.ok && handlers.toast) {
        handlers.toast(result.method === 'intent' ? '已打开日历，确认后保存' : `已写入日程：${arg.title}`);
      }
    }
  } catch (error) {
    // 单条指令失败不影响后续
  }
};

const pollOnce = async () => {
  if (runtime.degraded) return;
  if (!runtime.conversationId) return;

  const roche = runtime.roche;
  if (!roche || !roche.memory || typeof roche.memory.getShortTerm !== 'function') return;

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

export const startCommandBridge = () => {
  if (runtime.timer) return;

  runtime.timer = setInterval(() => {
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
    pollOnce().catch(() => {});
  }, POLL_MS);
};

export const stopCommandBridge = () => {
  if (runtime.timer) {
    clearInterval(runtime.timer);
    runtime.timer = null;
  }

  runtime.conversationId = '';
  runtime.lastMessageId = '';
  runtime.executed = [];
  runtime.failures = 0;
  runtime.degraded = false;
};
