/* 本地预览用的假宿主：模拟 RochePlugin 运行时 + Capacitor HealthBridge 原生桥 */
(function () {
  const MAX_DAYS = 30;
  const today = new Date();

  const pad = (value) => String(value).padStart(2, '0');
  const keyOf = (date) =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

  const days = [];

  for (let offset = MAX_DAYS - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);

    const wave = Math.sin(offset / 2.4);
    const steps = Math.round(6200 + wave * 3400 + (offset % 5) * 260);
    const sleepMinutes = Math.round(380 + wave * 70);
    const heartAvg = Math.round(68 + wave * 7);
    const spo2 = Number((96.4 + wave * 1.2).toFixed(1));
    const weightKg = Number((69.4 + Math.cos(offset / 3) * 0.5).toFixed(1));

    const bed = new Date(date);
    bed.setHours(23, 10, 0, 0);
    const wake = new Date(date);
    wake.setDate(date.getDate() + 1);
    wake.setHours(7, 5, 0, 0);

    const safeSteps = Math.max(800, steps);
    const safeSleep = Math.max(180, sleepMinutes);

    // 夜睡拆成两段（中途醒过一次）+ 一段午睡，用来验证「零散多段」展示
    const midNight = new Date(date);
    midNight.setDate(date.getDate() + 1);
    midNight.setHours(3, 20, 0, 0);
    const resume = new Date(date);
    resume.setDate(date.getDate() + 1);
    resume.setHours(3, 40, 0, 0);
    const napStart = new Date(date);
    napStart.setHours(13, 20, 0, 0);
    const napEnd = new Date(date);
    napEnd.setHours(14, 5, 0, 0);

    const firstHalf = Math.round(safeSleep * 0.46);
    const secondHalf = Math.round(safeSleep * 0.42);
    const napMinutes = 45;

    const sessions = [
      {
        start: bed.toISOString(),
        end: midNight.toISOString(),
        minutes: firstHalf,
        segments: 1,
        awakeCount: 0,
        deepMinutes: Math.round(firstHalf * 0.26),
        lightMinutes: Math.round(firstHalf * 0.56),
        remMinutes: Math.round(firstHalf * 0.18)
      },
      {
        start: resume.toISOString(),
        end: wake.toISOString(),
        minutes: secondHalf,
        segments: 1,
        awakeCount: 1,
        deepMinutes: Math.round(secondHalf * 0.24),
        lightMinutes: Math.round(secondHalf * 0.58),
        remMinutes: Math.round(secondHalf * 0.18)
      },
      {
        start: napStart.toISOString(),
        end: napEnd.toISOString(),
        minutes: napMinutes,
        segments: 1,
        awakeCount: 0
      }
    ];

    days.push({
      date: keyOf(date),
      sleepSessions: sessions,
      steps: safeSteps,
      distanceMeters: Math.round(safeSteps * 0.72),
      calories: Math.round(safeSteps * 0.042),
      activeCalories: Math.round(safeSteps * 0.032),
      floors: Math.round(2 + Math.abs(wave) * 6),
      exerciseMinutes: Math.round(20 + Math.abs(wave) * 25),
      sleepMinutes: safeSleep,
      sleepStart: bed.toISOString(),
      sleepEnd: wake.toISOString(),
      sleepDeepMinutes: Math.round(safeSleep * 0.28),
      sleepLightMinutes: Math.round(safeSleep * 0.5),
      sleepRemMinutes: Math.round(safeSleep * 0.18),
      sleepAwakeMinutes: Math.max(0, safeSleep - Math.round(safeSleep * 0.96)),
      heartAvg,
      heartMin: heartAvg - 14,
      heartMax: heartAvg + 42,
      hrvMs: Math.round(42 + Math.abs(wave) * 18),
      spo2,
      respiratoryRate: Number((14.5 + wave * 0.8).toFixed(1)),
      bodyTempC: Number((36.4 + wave * 0.2).toFixed(1)),
      weightKg,
      bodyFatPct: Number((18.2 + wave * 0.6).toFixed(1)),
      leanMassKg: Number((weightKg * 0.82).toFixed(1)),
      bmrKcal: Math.round(1500 + wave * 40),
      systolic: Math.round(118 + wave * 3),
      diastolic: Math.round(76 + wave * 2)
    });
  }

  const storage = new Map();

  window.__previewMessages = window.__previewMessages || [];

  const roche = {
    memory: {
      getShortTerm: () => Promise.resolve({ messages: window.__previewMessages })
    },
    storage: {
      get: (key) => Promise.resolve(storage.has(key) ? JSON.parse(JSON.stringify(storage.get(key))) : undefined),
      set: (key, value) => {
        storage.set(key, JSON.parse(JSON.stringify(value)));
        return Promise.resolve(true);
      },
      delete: (key) => {
        storage.delete(key);
        return Promise.resolve(true);
      }
    },
    ui: {
      toast: (message) => console.log('[toast]', message),
      confirm: () => Promise.resolve(true),
      closeApp: () => {
        window.__previewState.closed = true;
      }
    }
  };

  const granted = [
    'android.permission.health.READ_STEPS',
    'android.permission.health.READ_SLEEP',
    'android.permission.health.READ_HEART_RATE',
    'android.permission.health.READ_RESTING_HEART_RATE',
    'android.permission.health.READ_OXYGEN_SATURATION',
    'android.permission.health.READ_WEIGHT'
  ];

  let permissionGranted = true;

  window.__previewState = { permissionGranted: true, calls: [] };

  const HealthBridge = {
    getStatus() {
      window.__previewState.calls.push('getStatus');
      return Promise.resolve({
        available: true,
        sdkStatus: 'available',
        granted: permissionGranted ? granted : granted.slice(0, 2),
        allGranted: permissionGranted,
        total: 30
      });
    },
    requestHealthPermissions() {
      window.__previewState.calls.push('requestHealthPermissions');
      permissionGranted = true;
      window.__previewState.permissionGranted = true;
      return Promise.resolve({ granted, allGranted: true });
    },
    openHealthSettings() {
      window.__previewState.calls.push('openHealthSettings');
      return Promise.resolve({ opened: true });
    },
    readDaily(options) {
      window.__previewState.calls.push(`readDaily:${(options && options.days) || 7}`);
      const size = Math.max(1, Math.min(MAX_DAYS, Number(options && options.days) || 7));
      const slice = days.slice(-size);
      const latest = slice[slice.length - 1];

      return Promise.resolve({
        fetchedAt: Date.now(),
        granted,
        total: 30,
        restingHeartRate: 62,
        heightCm: 172,
        lastNight:
          latest && Array.isArray(latest.sleepSessions) && latest.sleepSessions.length >= 2
            ? {
                start: latest.sleepSessions[0].start,
                end: latest.sleepSessions[1].end,
                totalMinutes: latest.sleepSessions[0].minutes + latest.sleepSessions[1].minutes,
                segments: 2,
                awakeCount: 1,
                deepMinutes:
                  (latest.sleepSessions[0].deepMinutes || 0) + (latest.sleepSessions[1].deepMinutes || 0),
                lightMinutes:
                  (latest.sleepSessions[0].lightMinutes || 0) + (latest.sleepSessions[1].lightMinutes || 0),
                remMinutes:
                  (latest.sleepSessions[0].remMinutes || 0) + (latest.sleepSessions[1].remMinutes || 0),
                naps: latest.sleepSessions.slice(2)
              }
            : null,
        days: slice
      });
    }
  };

  /* ---------------- BLE mock ---------------- */
  const listeners = { hrDevices: [], hrState: [], hrSample: [] };
  const emit = (event, payload) => {
    (listeners[event] || []).forEach((callback) => {
      try {
        callback(payload);
      } catch (error) {
        console.error(error);
      }
    });
  };

  const fakeDevice = { name: 'HUAWEI Band 9', address: 'C4:2F:90:1A:2B:3C', rssi: -57 };
  let bleConnected = false;
  let bleBpm = 76;
  let bleTimer = null;

  const stopBleTimer = () => {
    if (bleTimer) {
      clearInterval(bleTimer);
      bleTimer = null;
    }
  };

  Object.assign(HealthBridge, {
    addListener(event, callback) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(callback);
      return Promise.resolve({
        remove: () => {
          listeners[event] = (listeners[event] || []).filter((item) => item !== callback);
        }
      });
    },
    getBleState() {
      return Promise.resolve({
        supported: true,
        enabled: true,
        connected: bleConnected,
        deviceName: bleConnected ? fakeDevice.name : '',
        address: bleConnected ? fakeDevice.address : '',
        bpm: bleConnected ? bleBpm : -1,
        lastTs: Date.now(),
        contact: true
      });
    },
    startHeartRateScan() {
      window.__previewState.calls.push('startHeartRateScan');
      setTimeout(() => emit('hrDevices', { devices: [fakeDevice] }), 200);
      return Promise.resolve({ started: true });
    },
    stopHeartRateScan() {
      return Promise.resolve({ stopped: true });
    },
    connectHeartRate(options) {
      window.__previewState.calls.push('connectHeartRate');
      const name = (options && options.name) || fakeDevice.name;

      setTimeout(() => {
        bleConnected = true;
        emit('hrState', {
          state: 'connected',
          connected: true,
          deviceName: name,
          address: (options && options.address) || fakeDevice.address
        });

        stopBleTimer();
        bleTimer = setInterval(() => {
          bleBpm = 68 + Math.round(Math.random() * 18);
          emit('hrSample', { bpm: bleBpm, contact: true, ts: Date.now() });
        }, 900);
      }, 250);

      return Promise.resolve({ connecting: true });
    },
    disconnectHeartRate() {
      stopBleTimer();
      bleConnected = false;
      emit('hrState', { state: 'idle', connected: false, deviceName: '', address: '' });
      return Promise.resolve({ disconnected: true });
    },
    getSystemCapabilities() {
      return Promise.resolve({ alarm: true, calendar: true, notifications: true });
    },
    requestCalendarPermission() {
      return Promise.resolve({ granted: true });
    },
    setAlarm(options) {
      window.__previewState.calls.push('setAlarm');
      window.__previewState.lastAlarm = options || null;
      return Promise.resolve({ ok: true, hour: options && options.hour, minute: options && options.minute });
    },
    addCalendarEvent(options) {
      window.__previewState.calls.push('addCalendarEvent');
      window.__previewState.lastEvent = options || null;
      return Promise.resolve({ ok: true, method: 'direct' });
    }
  });

  const scheduledNotifications = [];

  window.Capacitor = {
    Plugins: {
      HealthBridge,
      LocalNotifications: {
        checkPermissions: () => Promise.resolve({ display: 'granted' }),
        requestPermissions: () => Promise.resolve({ display: 'granted' }),
        schedule: (payload) => {
          window.__previewState.calls.push('scheduleNotification');
          scheduledNotifications.push(payload);
          return Promise.resolve({ notifications: (payload && payload.notifications) || [] });
        }
      }
    }
  };

  window.__previewBle = { emit, listeners };
  window.__previewNotifications = scheduledNotifications;

  window.RochePlugin = {
    register(plugin) {
      window.__plugin = plugin;
      const host = document.getElementById('host');
      plugin.apps[0].mount(host, roche);
    }
  };
})();
