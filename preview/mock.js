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

    days.push({
      date: keyOf(date),
      steps: Math.max(800, steps),
      sleepMinutes: Math.max(180, sleepMinutes),
      heartAvg,
      heartMin: heartAvg - 14,
      heartMax: heartAvg + 42,
      spo2,
      weightKg
    });
  }

  const storage = new Map();

  const roche = {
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
      closeApp: () => {}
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
        allGranted: permissionGranted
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
      return Promise.resolve({
        fetchedAt: Date.now(),
        granted,
        restingHeartRate: 62,
        days: days.slice(-size)
      });
    }
  };

  window.Capacitor = { Plugins: { HealthBridge } };

  window.RochePlugin = {
    register(plugin) {
      window.__plugin = plugin;
      const host = document.getElementById('host');
      plugin.apps[0].mount(host, roche);
    }
  };
})();
