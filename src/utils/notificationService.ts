/**
 * Native OS Notification, Lock Screen Banner & Vibration Trigger for "elArjawy Sholat"
 * Dispatches rich notifications via Service Worker for Lock Screen & Heads-Up Banner display,
 * with quick action buttons and sound/vibration support.
 */

export interface NotificationDispatchOptions {
  withSound?: boolean;
  withVibration?: boolean;
  lockScreen?: boolean;
  tag?: string;
  data?: Record<string, unknown>;
  actions?: Array<{ action: string; title: string }>;
}

interface ExtendedNotificationOptions extends NotificationOptions {
  vibrate?: number[];
  renotify?: boolean;
  actions?: Array<{ action: string; title: string }>;
}

export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const perm = await Notification.requestPermission();
    return perm === 'granted';
  }

  return false;
}

export function getNotificationPermissionStatus(): NotificationPermission | 'unsupported' {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission;
}

/**
 * Core rich notification dispatcher (Service Worker Lock-Screen & Banner + fallback)
 */
async function dispatchRichNotification(
  title: string,
  body: string,
  opts: NotificationDispatchOptions = {}
): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }

  if (Notification.permission !== 'granted') {
    return false;
  }

  const withSound = opts.withSound !== false;
  const withVibration = opts.withVibration !== false;
  const lockScreen = opts.lockScreen !== false;

  const swOptions: ExtendedNotificationOptions = {
    body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: opts.tag || `elarjawy-sholat-${Date.now()}`,
    requireInteraction: lockScreen,
    renotify: true,
    silent: !withSound,
    vibrate: withVibration ? [300, 120, 400, 120, 500] : undefined,
    data: opts.data || {},
    actions: opts.actions,
  };

  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, swOptions as NotificationOptions);
        return true;
      }
    }
  } catch (e) {
    console.warn('ServiceWorker showNotification failed, falling back to Notification API:', e);
  }

  // Fallback standard Notification API (when SW is not active)
  try {
    new Notification(title, {
      body: swOptions.body,
      icon: swOptions.icon,
      badge: swOptions.badge,
      tag: swOptions.tag,
      requireInteraction: swOptions.requireInteraction,
      silent: swOptions.silent,
      data: swOptions.data,
    });
    return true;
  } catch (e) {
    console.warn('Could not dispatch standard notification:', e);
    return false;
  }
}

export function sendPrayerNotification(
  prayerName: string,
  timeStr: string,
  locationName: string,
  opts: NotificationDispatchOptions = {}
) {
  const title = `🕌 Waktu ${prayerName} Telah Tiba (${timeStr})`;
  const body = `Saatnya menunaikan ibadah Sholat ${prayerName} untuk wilayah ${locationName}. Mari dirikan sholat tepat waktu.`;

  return dispatchRichNotification(title, body, {
    ...opts,
    lockScreen: opts.lockScreen ?? true,
    tag: opts.tag || `prayer-${prayerName}-${new Date().toDateString()}`,
    data: { type: 'prayer', prayerName, timeStr, ...(opts.data || {}) },
    actions: opts.actions || [
      { action: 'stop_adzan', title: '🔇 Matikan Suara' },
      { action: 'open_doa', title: '🤲 Doa Adzan' },
    ],
  });
}

/**
 * Dispatch early reminder 7 minutes before prayer
 */
export function sendEarlyPrayerNotification(
  prayerName: string,
  timeStr: string,
  minutesLeft: number = 7,
  opts: NotificationDispatchOptions = {}
) {
  const title = `⏳ ${minutesLeft} Menit Menuju Waktu ${prayerName} (${timeStr})`;
  const body = `Waktu sholat ${prayerName} akan masuk dalam ${minutesLeft} menit lagi. Mari bersiap berwudhu dan merapikan urusan.`;

  return dispatchRichNotification(title, body, {
    ...opts,
    lockScreen: opts.lockScreen ?? true,
    tag: opts.tag || `early-prayer-${prayerName}-${new Date().toDateString()}`,
    data: { type: 'early_prayer', prayerName, timeStr, ...(opts.data || {}) },
    actions: opts.actions || [{ action: 'open', title: '📅 Lihat Jadwal' }],
  });
}

/**
 * Dispatch early reminder 1 day before major Islamic event / holy day
 */
export function sendEarlyEventNotification(
  eventTitle: string,
  eventVirtue: string,
  opts: NotificationDispatchOptions = {}
) {
  const title = `🌙 Besok: ${eventTitle}`;
  const body = `Peringatan hari besar besok: ${eventVirtue.slice(0, 140)}... Siapkan niat dan amalan terbaik Anda.`;

  return dispatchRichNotification(title, body, {
    ...opts,
    lockScreen: opts.lockScreen ?? true,
    tag: opts.tag || `early-event-${eventTitle}-${new Date().toDateString()}`,
    data: { type: 'early_event', eventTitle, ...(opts.data || {}) },
    actions: opts.actions || [{ action: 'open_calendar', title: '🌙 Lihat Kalender' }],
  });
}

/**
 * Dispatch Istiqomah daily habit reminder
 */
export function sendHabitReminderNotification(
  habitTitle: string,
  habitSubtitle: string,
  timeStr: string,
  opts: NotificationDispatchOptions = {}
) {
  const title = `✨ Pengingat Amalan Istiqomah (${timeStr})`;
  const body = `Waktunya menunaikan: ${habitTitle}. ${habitSubtitle}`;

  return dispatchRichNotification(title, body, {
    ...opts,
    lockScreen: opts.lockScreen ?? true,
    tag: opts.tag || `habit-${habitTitle}-${new Date().toDateString()}`,
    data: { type: 'habit', habitTitle, ...(opts.data || {}) },
    actions: opts.actions || [{ action: 'open_istiqomah', title: '✅ Tandai Selesai' }],
  });
}

/**
 * Dispatch Daily Hadits motivation notification (Banner + Lock Screen + Sound)
 */
export function sendHaditsNotification(
  title: string,
  matanPreview: string,
  source: string,
  opts: NotificationDispatchOptions = {}
) {
  return dispatchRichNotification(
    `📖 ${title}`,
    `${matanPreview} — (${source})`,
    {
      ...opts,
      lockScreen: opts.lockScreen ?? true,
      tag: opts.tag || `hadits-${new Date().toDateString()}`,
      data: { type: 'hadits', title, ...(opts.data || {}) },
      actions: opts.actions || [{ action: 'open', title: '📖 Baca Hikmah' }],
    }
  );
}

/**
 * Dispatch Daily Islamic Story motivation notification (Banner + Lock Screen + Sound)
 */
export function sendStoryNotification(
  title: string,
  moralPreview: string,
  source: string,
  opts: NotificationDispatchOptions = {}
) {
  return dispatchRichNotification(
    `✨ Kisah Hari Ini: ${title}`,
    `${moralPreview} — (${source})`,
    {
      ...opts,
      lockScreen: opts.lockScreen ?? true,
      tag: opts.tag || `story-${new Date().toDateString()}`,
      data: { type: 'story', title, ...(opts.data || {}) },
      actions: opts.actions || [{ action: 'open', title: '✨ Baca Kisah' }],
    }
  );
}

/**
 * Dispatch test notification for user verification (Banner + Lock Screen + Sound)
 */
export function sendTestNotification(opts: NotificationDispatchOptions = {}) {
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  return dispatchRichNotification(
    `🕌 Tes Notifikasi elArjawy Sholat (${timeStr})`,
    'Notifikasi aktif di Banner, Layar Kunci, dan Suara. Peringatan adzan & amalan siap berjalan otomatis.',
    {
      ...opts,
      lockScreen: true,
      withSound: true,
      withVibration: true,
      tag: `test-notification-${Date.now()}`,
      actions: [
        { action: 'stop_adzan', title: '🔇 Matikan Suara' },
        { action: 'open_doa', title: '🤲 Buka Aplikasi' },
      ],
    }
  );
}
