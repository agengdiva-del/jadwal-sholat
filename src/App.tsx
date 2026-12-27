/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { CompactMainCard } from './components/CompactMainCard';
import { PrayerList } from './components/PrayerList';
import { IslamicStoriesView } from './components/IslamicStoriesView';
import { DzikirDoaSection } from './components/DzikirDoaSection';
import { ContextualSunnahCard } from './components/ContextualSunnahCard';
import { HijriCalendarView } from './components/HijriCalendarView';
import { IstiqomahTracker } from './components/IstiqomahTracker';
import { DailyHaditsCard } from './components/DailyHaditsCard';
import { CitySelectorModal } from './components/CitySelectorModal';
import { SettingsModal } from './components/SettingsModal';
import { MiniWidgetFloating, WidgetGuideModal } from './components/MiniWidget';
import { AdzanRingingBanner, ActiveBannerAlert } from './components/AdzanRingingBanner';
import { BottomNav, ActiveTab } from './components/BottomNav';
import { useAppSettings } from './hooks/useAppSettings';
import {
  getPrayerTimes,
  getNextPrayer,
  PrayerTimesData,
  NextPrayerInfo,
  calculateAstronomicalPrayerTimes,
  getTimeZoneOffsetHours,
  getTimezoneShortLabel,
  CalculationMethodId,
  MadzhabId,
  PrayerName,
  ADZAN_PRAYERS,
  PRAYER_DISPLAY_NAMES,
} from './utils/prayerEngine';
import { CityInfo, DEFAULT_CITY, POPULAR_CITIES } from './data/cities';
import { audioEngine, AdzanSoundType } from './utils/audioEngine';
import {
  sendPrayerNotification,
  sendEarlyPrayerNotification,
  sendEarlyEventNotification,
  sendHabitReminderNotification,
  sendTestNotification,
  requestNotificationPermission,
} from './utils/notificationService';
import { getDetailedHijriDate, getTomorrowIslamicEvents } from './data/islamicEvents';
import { getContextualSunnahPractices } from './data/sunnahPractices';
import { getTodayHabits } from './data/istiqomahHabits';
import { Volume2, VolumeX, Zap, Sparkles, BookOpen, Clock, Bell, X } from 'lucide-react';

export default function App() {
  const {
    settings,
    updateSettings,
    toggleMuteAll,
    setPrayerAlert,
    batteryLevel,
  } = useAppSettings();

  // Navigation tab
  const [activeTab, setActiveTab] = useState<ActiveTab>('schedule');

  // Sub-tab for compact home view: 'prayers' | 'sunnah' | 'hadits'
  const [homeSubTab, setHomeSubTab] = useState<'prayers' | 'sunnah' | 'hadits'>('prayers');

  // Time & Location
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [city, setCity] = useState<CityInfo>(settings.selectedCity || DEFAULT_CITY);
  const [gpsActive, setGpsActive] = useState<boolean>(settings.locationMode === 'gps');
  const [isLocatingGPS, setIsLocatingGPS] = useState<boolean>(false);

  // Prayer data
  const [prayers, setPrayers] = useState<PrayerTimesData>(() => {
    const initialCity = settings.selectedCity || DEFAULT_CITY;
    const now = new Date();
    return calculateAstronomicalPrayerTimes(
      now,
      initialCity.latitude,
      initialCity.longitude,
      getTimeZoneOffsetHours(now, initialCity.timezone),
      settings.calculationMethod || 'egypt',
      settings.madzhab || 'shafii'
    );
  });
  const [nextPrayer, setNextPrayer] = useState<NextPrayerInfo>(() =>
    getNextPrayer(new Date(), prayers)
  );

  // Modals & Floating Widgets
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);
  const [isWidgetGuideOpen, setIsWidgetGuideOpen] = useState(false);
  const [isMiniWidgetOpen, setIsMiniWidgetOpen] = useState(false);

  // Audio & Alarm & Banners
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);
  const [ringingPrayer, setRingingPrayer] = useState<PrayerName | null>(null);
  const [ringingTime, setRingingTime] = useState<string>('');
  const [ringingAudioLabel, setRingingAudioLabel] = useState<string>('');
  const [activeReminder, setActiveReminder] = useState<ActiveBannerAlert | null>(null);
  const [isOffline, setIsOffline] = useState<boolean>(typeof navigator !== 'undefined' ? !navigator.onLine : false);
  const [notifPermission, setNotifPermission] = useState<string>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'
  );
  const [dismissNotifPrompt, setDismissNotifPrompt] = useState(false);

  const triggeredPrayersRef = useRef<Set<string>>(new Set());
  const lastFetchedDateRef = useRef<string>('');

  // Unlock AudioContext on first tap & listen to Service Worker notification actions
  useEffect(() => {
    const handleFirstTouch = () => {
      audioEngine.unlockAudio();
      window.removeEventListener('touchstart', handleFirstTouch);
      window.removeEventListener('click', handleFirstTouch);
    };
    window.addEventListener('touchstart', handleFirstTouch, { passive: true });
    window.addEventListener('click', handleFirstTouch, { passive: true });

    const handleSwMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'NOTIFICATION_ACTION') {
        const action = event.data.action;
        if (action === 'stop_adzan') {
          audioEngine.stopAll();
          setRingingPrayer(null);
          setActiveReminder(null);
        } else if (action === 'open_doa') {
          audioEngine.stopAll();
          setRingingPrayer(null);
          setActiveTab('istiqomah');
        } else if (action === 'open_calendar') {
          setActiveTab('calendar');
        } else if (action === 'open_istiqomah') {
          setActiveTab('istiqomah');
        }
      }
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', handleSwMessage);
    }

    return () => {
      window.removeEventListener('touchstart', handleFirstTouch);
      window.removeEventListener('click', handleFirstTouch);
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.removeEventListener('message', handleSwMessage);
      }
    };
  }, []);

  // Online / Offline status monitoring
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Fetch or calculate prayer times whenever city, date, method, or madzhab changes
  const fetchPrayers = useCallback(
    async (
      targetDate: Date,
      targetCity: CityInfo,
      calculationMethod: CalculationMethodId = 'egypt',
      madzhab: MadzhabId = 'shafii'
    ) => {
      try {
        const data = await getPrayerTimes(
          targetDate,
          targetCity.latitude,
          targetCity.longitude,
          targetCity.timezone,
          calculationMethod,
          madzhab
        );
        setPrayers(data);
        setNextPrayer(getNextPrayer(targetDate, data));
      } catch (err) {
        console.warn('Error fetching prayer times, using offline formula', err);
        const fallback = calculateAstronomicalPrayerTimes(
          targetDate,
          targetCity.latitude,
          targetCity.longitude,
          getTimeZoneOffsetHours(targetDate, targetCity.timezone),
          calculationMethod,
          madzhab
        );
        setPrayers(fallback);
        setNextPrayer(getNextPrayer(targetDate, fallback));
      }
    },
    []
  );

  useEffect(() => {
    const now = new Date();
    lastFetchedDateRef.current = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
    fetchPrayers(
      now,
      city,
      settings.calculationMethod || 'egypt',
      settings.madzhab || 'shafii'
    );
  }, [city, settings.calculationMethod, settings.madzhab, fetchPrayers]);

  // Battery-Conscious Clock Loop & Real-Time Adzan Checking
  useEffect(() => {
    let timerId: NodeJS.Timeout;

    const checkAlarmAndTick = () => {
      const now = new Date();
      setCurrentTime(now);

      const next = getNextPrayer(now, prayers);
      setNextPrayer(next);

      const pad = (n: number) => String(n).padStart(2, '0');
      const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const todayDateStr = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;

      // Automatically refresh prayer times after midnight rollover
      if (lastFetchedDateRef.current && lastFetchedDateRef.current !== todayDateStr) {
        lastFetchedDateRef.current = todayDateStr;
        fetchPrayers(
          now,
          city,
          settings.calculationMethod || 'egypt',
          settings.madzhab || 'shafii'
        );
      }

      const currentTotalMin = now.getHours() * 60 + now.getMinutes();

      // Helper to resolve audio display label
      const getAudioLabel = (soundType: AdzanSoundType, customAudioId?: string): string => {
        if (soundType === 'adzan_custom') {
          return audioEngine.getCustomAudioName(customAudioId) || 'Audio Kustom';
        }
        if (soundType === 'adzan_default') {
          const override = audioEngine.getDefaultOverrideAudio();
          return override ? override.name : 'Adzan Default';
        }
        if (soundType === 'bedug_takbir') return 'Bedug Nusantara';
        if (soundType === 'adzan_melodic') return 'Adzan Melodik';
        if (soundType === 'adzan_short') return 'Adzan Pendek';
        return 'Notifikasi Halus';
      };

      // Check 1: Exact Prayer Time Trigger (including imsak / sunrise if configured enabled)
      const scheduledPrayers: PrayerName[] = [...ADZAN_PRAYERS, 'imsak', 'sunrise'];
      scheduledPrayers.forEach((prayerName) => {
        const prayerTime = prayers[prayerName];
        if (!prayerTime) return;

        const [ph, pm] = prayerTime.split(':').map(Number);
        const prayerTotalMin = ph * 60 + pm;
        const diffMinutes = prayerTotalMin - currentTotalMin;
        const alertConfig = settings.prayerAlerts[prayerName];

        // Trigger within exact minute or 1-minute wake-up grace window
        if ((prayerTime === timeStr || diffMinutes === 0) && alertConfig?.enabled) {
          const key = `${todayDateStr}_${prayerName}`;
          if (!triggeredPrayersRef.current.has(key)) {
            triggeredPrayersRef.current.add(key);

            const prayerLabel = PRAYER_DISPLAY_NAMES[prayerName];
            const shouldSound = !settings.muteAll && settings.soundOnReminder;

            if (settings.lockScreenNotification) {
              sendPrayerNotification(prayerLabel, prayerTime, city.name, {
                withSound: shouldSound,
                withVibration: settings.vibrationEnabled,
                lockScreen: true,
              });
            }

            if (settings.notificationBanner) {
              setRingingPrayer(prayerName);
              setRingingTime(prayerTime);
              setRingingAudioLabel(getAudioLabel(alertConfig.soundType, alertConfig.customAudioId));
            }

            if (shouldSound) {
              audioEngine.playSound(
                alertConfig.soundType,
                () => setRingingPrayer(null),
                {
                  customAudioId: alertConfig.customAudioId,
                  metadata: {
                    title: `Adzan ${prayerLabel} (${prayerTime} ${getTimezoneShortLabel(city.timezone, now)})`,
                    subtitle: `elArjawy Sholat • ${city.name}`,
                  },
                  vibrate: settings.vibrationEnabled,
                }
              );
            }
          }
        }

        // Check 2: 7-Minute Early Prayer Reminder (only for 5 fardhu prayers)
        if (settings.earlyPrayerReminder && ADZAN_PRAYERS.includes(prayerName)) {
          const earlyMins = settings.earlyPrayerReminderMinutes || 7;
          if (diffMinutes === earlyMins) {
            const earlyKey = `early7m_${todayDateStr}_${prayerName}`;
            if (!triggeredPrayersRef.current.has(earlyKey)) {
              triggeredPrayersRef.current.add(earlyKey);
              const prayerLabel = PRAYER_DISPLAY_NAMES[prayerName];
              const shouldSound = !settings.muteAll && settings.soundOnReminder;
              const tzLabel = getTimezoneShortLabel(city.timezone, now);

              if (settings.lockScreenNotification) {
                sendEarlyPrayerNotification(prayerLabel, prayerTime, earlyMins, {
                  withSound: shouldSound,
                  withVibration: settings.vibrationEnabled,
                  lockScreen: true,
                });
              }

              if (settings.notificationBanner) {
                setActiveReminder({
                  id: earlyKey,
                  type: 'early_prayer',
                  badge: `⏳ ${earlyMins} Menit Lagi`,
                  title: `Menuju Waktu Sholat ${prayerLabel}`,
                  subtitle: `Bersiap berwudhu dan merapikan urusan. Waktu ${prayerLabel} masuk pukul ${prayerTime} ${tzLabel}.`,
                  timeStr: prayerTime,
                });
              }

              if (shouldSound) {
                audioEngine.playSound('soft_chime', undefined, {
                  metadata: {
                    title: `${earlyMins} Menit Menuju ${prayerLabel}`,
                    subtitle: `Pukul ${prayerTime} ${tzLabel} • ${city.name}`,
                  },
                  vibrate: settings.vibrationEnabled,
                });
              }
            }
          }
        }
      });

      // Check 3: 1-Day Early Reminder for Major Islamic Events (Peringatan H-1 Hari Besar)
      if (settings.earlyEventReminder) {
        const eventKey = `early_event_${todayDateStr}`;
        if (!triggeredPrayersRef.current.has(eventKey)) {
          const hijri = getDetailedHijriDate(now);
          const tomorrowEvents = getTomorrowIslamicEvents(hijri, now);
          if (tomorrowEvents.length > 0) {
            triggeredPrayersRef.current.add(eventKey);
            const firstEv = tomorrowEvents[0];
            const shouldSound = !settings.muteAll && settings.soundOnReminder;

            if (settings.lockScreenNotification) {
              tomorrowEvents.forEach((ev) => {
                sendEarlyEventNotification(ev.title, ev.virtue || ev.description, {
                  withSound: shouldSound,
                  withVibration: settings.vibrationEnabled,
                  lockScreen: true,
                });
              });
            }

            if (settings.notificationBanner) {
              setActiveReminder({
                id: eventKey,
                type: 'early_event',
                badge: '🌙 Besok Hari Besar Islam',
                title: firstEv.title,
                subtitle: firstEv.virtue || firstEv.description,
              });
            }
          }
        }
      }

      // Check 4: Istiqomah Daily Habit Reminders
      const todayHabits = getTodayHabits(now);
      todayHabits.forEach((habit) => {
        if (habit.reminderTime && habit.reminderTime === timeStr) {
          const habitKey = `habit_${todayDateStr}_${habit.id}`;
          if (!triggeredPrayersRef.current.has(habitKey)) {
            triggeredPrayersRef.current.add(habitKey);
            const shouldSound = !settings.muteAll && settings.soundOnReminder;

            if (settings.lockScreenNotification) {
              sendHabitReminderNotification(habit.title, habit.subtitle, timeStr, {
                withSound: shouldSound,
                withVibration: settings.vibrationEnabled,
                lockScreen: true,
              });
            }

            if (settings.notificationBanner) {
              setActiveReminder({
                id: habitKey,
                type: 'habit',
                badge: '✨ Amalan Istiqomah',
                title: habit.title,
                subtitle: habit.subtitle,
                timeStr,
                habitId: habit.id,
              });
            }

            if (shouldSound) {
              audioEngine.playSound('soft_chime', undefined, {
                metadata: {
                  title: `Pengingat Amalan: ${habit.title}`,
                  subtitle: habit.subtitle,
                },
                vibrate: settings.vibrationEnabled,
              });
            }
          }
        }
      });
    };

    const intervalMs = settings.batterySaver && document.hidden ? 10000 : 1000;
    timerId = setInterval(checkAlarmAndTick, intervalMs);

    const handleVisibility = () => {
      if (!document.hidden) {
        checkAlarmAndTick();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(timerId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [prayers, city, settings, fetchPrayers]);

  const handlePreviewSound = (type: AdzanSoundType, customAudioId?: string, label?: string) => {
    if (isPlayingPreview) {
      audioEngine.stopAll();
      setIsPlayingPreview(false);
    } else {
      setIsPlayingPreview(true);
      audioEngine.playSound(
        type,
        () => setIsPlayingPreview(false),
        {
          customAudioId,
          metadata: { title: label || 'Pratinjau Suara Adzan', subtitle: 'elArjawy Sholat' },
          vibrate: settings.vibrationEnabled,
        }
      );
    }
  };

  const handleStopAdzan = () => {
    audioEngine.stopAll();
    setRingingPrayer(null);
  };

  const handleSnooze = () => {
    audioEngine.stopAll();
    setRingingPrayer(null);
    setTimeout(() => {
      if (!settings.muteAll && settings.soundOnReminder) {
        audioEngine.playSound('soft_chime', undefined, {
          metadata: { title: 'Pengingat Ulang Sholat', subtitle: 'elArjawy Sholat' },
        });
      }
    }, 5 * 60 * 1000);
  };

  const handleOpenDoaFromBanner = () => {
    handleStopAdzan();
    setActiveTab('istiqomah');
  };

  const handleDismissReminder = () => {
    audioEngine.stopAll();
    setActiveReminder(null);
  };

  const handleActionReminder = (reminder: ActiveBannerAlert) => {
    audioEngine.stopAll();
    setActiveReminder(null);
    if (reminder.type === 'habit') {
      setActiveTab('istiqomah');
    } else if (reminder.type === 'early_event') {
      setActiveTab('calendar');
    }
  };

  const handleTestAllNotifications = () => {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}`;

    // 1. Trigger OS Lock-Screen & Banner Notification
    if (settings.lockScreenNotification) {
      sendTestNotification({
        withSound: settings.soundOnReminder && !settings.muteAll,
        withVibration: settings.vibrationEnabled,
        lockScreen: true,
      });
    }

    // 2. Trigger In-App Heads-Up Banner
    if (settings.notificationBanner) {
      setActiveReminder({
        id: `test_${Date.now()}`,
        type: 'test',
        badge: '🧪 Uji Banner & Layar Kunci',
        title: 'Notifikasi Banner, Layar Kunci & Suara Aktif!',
        subtitle:
          'Peringatan waktu sholat, 7 menit sebelumnya, H-1 hari besar, dan amalan istiqomah siap tampil di layar Anda.',
        timeStr,
      });
    }

    // 3. Trigger Configured Audio Sound
    if (settings.soundOnReminder && !settings.muteAll) {
      const cfg = settings.prayerAlerts[nextPrayer.name] || { soundType: 'adzan_default' };
      audioEngine.playSound(
        cfg.soundType,
        undefined,
        {
          customAudioId: cfg.customAudioId,
          metadata: {
            title: `Tes Adzan ${nextPrayer.displayName} (${timeStr})`,
            subtitle: `elArjawy Sholat • ${city.name}`,
          },
          vibrate: settings.vibrationEnabled,
        }
      );
    }
  };

  const handleUseGPS = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setActiveReminder({
          id: `gps_unsupported_${Date.now()}`,
          type: 'test',
          badge: '📍 GPS Tidak Tersedia',
          title: 'Perangkat tidak mendukung GPS',
          subtitle: 'Silakan pilih kota Anda secara manual dari daftar lokasi.',
        });
        resolve(false);
        return;
      }

      setIsLocatingGPS(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsLocatingGPS(false);
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          let closestCity = DEFAULT_CITY;
          let minDistance = Infinity;

          POPULAR_CITIES.forEach((c) => {
            const d = Math.hypot(c.latitude - lat, c.longitude - lng);
            if (d < minDistance) {
              minDistance = d;
              closestCity = c;
            }
          });

          const gpsCity: CityInfo = {
            id: 'gps-current',
            name: `GPS: ${closestCity.name}`,
            province: closestCity.province,
            country: closestCity.country,
            latitude: lat,
            longitude: lng,
            timezone: closestCity.timezone,
          };

          setCity(gpsCity);
          setGpsActive(true);
          updateSettings({
            locationMode: 'gps',
            selectedCity: gpsCity,
          });
          resolve(true);
        },
        (err) => {
          setIsLocatingGPS(false);
          console.warn('Geolocation error:', err);
          resolve(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  };

  const handleSelectCity = (newCity: CityInfo) => {
    setCity(newCity);
    setGpsActive(false);
    updateSettings({
      locationMode: 'manual',
      selectedCity: newCity,
    });
  };

  const hijriDateDetails = getDetailedHijriDate(currentTime);
  const contextualSunnah = getContextualSunnahPractices(currentTime, hijriDateDetails.day, prayers);

  return (
    <div className="min-h-screen bg-[#eef4f1] text-stone-900 dark:bg-stone-950 dark:text-stone-100 flex flex-col font-sans transition-colors pb-20 selection:bg-emerald-500 selection:text-stone-950">
      {/* Top Bar for secondary tabs (Calendar, Istiqomah, Stories) */}
      {activeTab !== 'schedule' && activeTab !== 'settings' && (
        <header className="sticky top-0 z-30 w-full px-3 py-2 backdrop-blur-md bg-white/90 dark:bg-stone-950/85 border-b border-emerald-200 dark:border-emerald-950/80 transition-colors">
          <div className="max-w-md mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="elArjawy Sholat"
                className="w-6 h-6 rounded-lg object-cover border border-amber-400/40 flex-shrink-0"
              />
              <h1 className="text-sm font-extrabold text-emerald-950 dark:text-white whitespace-nowrap">elArjawy Sholat</h1>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={toggleMuteAll}
                className={`p-1.5 rounded-lg transition ${
                  settings.muteAll ? 'bg-red-500/20 text-red-500 dark:text-red-400' : 'text-stone-500 dark:text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400'
                }`}
                title={settings.muteAll ? 'Suara Dibisukan' : 'Suara Aktif'}
              >
                {settings.muteAll ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>

              <button
                onClick={() => updateSettings({ batterySaver: !settings.batterySaver })}
                className={`p-1.5 rounded-lg transition ${
                  settings.batterySaver ? 'bg-amber-500/20 text-amber-600 dark:text-amber-300' : 'text-stone-500 dark:text-stone-400'
                }`}
                title="Hemat Baterai"
              >
                <Zap className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Ringing & Reminder Alert Banner (Banner, Lock Screen & Sound) */}
      <AdzanRingingBanner
        ringingPrayer={ringingPrayer}
        ringingTime={ringingTime}
        ringingAudioLabel={ringingAudioLabel}
        timezoneLabel={getTimezoneShortLabel(city.timezone, currentTime)}
        activeReminder={activeReminder}
        onStopAdzan={handleStopAdzan}
        onSnooze={handleSnooze}
        onOpenDoa={handleOpenDoaFromBanner}
        onDismissReminder={handleDismissReminder}
        onActionReminder={handleActionReminder}
      />

      {/* Main Viewport */}
      <main className="flex-1 w-full max-w-md mx-auto px-3 pt-2 pb-4">
        {/* Compact Notification Permission Bar (only if permission not yet decided) */}
        {notifPermission === 'default' && !dismissNotifPrompt && (
          <div className="mb-2 p-2.5 rounded-2xl bg-gradient-to-r from-emerald-950/90 to-teal-950/90 border border-emerald-500/40 flex items-center justify-between gap-2 text-xs shadow-sm">
            <div className="flex items-center gap-2 min-w-0">
              <Bell className="w-4 h-4 text-amber-300 flex-shrink-0 animate-pulse" />
              <span className="text-[11px] text-emerald-100 leading-tight">
                Aktifkan notifikasi agar Adzan &amp; pengingat tampil di <strong>Banner &amp; Layar Kunci</strong>
              </span>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <button
                onClick={async () => {
                  const granted = await requestNotificationPermission();
                  setNotifPermission(granted ? 'granted' : 'denied');
                }}
                className="px-2.5 py-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-extrabold text-[10px] active:scale-95 transition"
              >
                Aktifkan
              </button>
              <button
                onClick={() => setDismissNotifPrompt(true)}
                className="p-1 text-stone-400 hover:text-white"
                aria-label="Tutup"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 1: COMPACT SINGLE-SCREEN HOME VIEW                    */}
        {/* ======================================================== */}
        {activeTab === 'schedule' && (
          <div className="space-y-2.5 animate-in fade-in duration-150">
            {/* Unified Compact Main Card (Brand + Salam + Location + Countdown + 5-Prayer Ribbon) */}
            <CompactMainCard
              nextPrayer={nextPrayer}
              prayers={prayers}
              city={city}
              currentTime={currentTime}
              settings={settings}
              onOpenCitySelector={() => setIsCityModalOpen(true)}
              onOpenHijriCalendar={() => setActiveTab('calendar')}
              onToggleMute={toggleMuteAll}
              onToggleBatterySaver={() => updateSettings({ batterySaver: !settings.batterySaver })}
              onOpenWidgetMode={() => setIsMiniWidgetOpen(true)}
              batteryLevel={batteryLevel}
              isOffline={isOffline}
              gpsActive={gpsActive}
            />

            {/* Compact Segmented Control (Pill Tabs) for Secondary Views */}
            <div className="flex rounded-xl bg-stone-900/90 p-1 border border-emerald-900/70 shadow-sm">
              <button
                onClick={() => setHomeSubTab('prayers')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1 active:scale-95 ${
                  homeSubTab === 'prayers'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-sm border border-emerald-400/30'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Jadwal Lengkap</span>
              </button>

              <button
                onClick={() => setHomeSubTab('sunnah')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1 active:scale-95 ${
                  homeSubTab === 'sunnah'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-sm border border-emerald-400/30'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sunnah Hari Ini</span>
              </button>

              <button
                onClick={() => setHomeSubTab('hadits')}
                className={`flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1 active:scale-95 ${
                  homeSubTab === 'hadits'
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-sm border border-emerald-400/30'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Hadits Harian</span>
              </button>
            </div>

            {/* Sub-view Content: Fits neatly in the remaining single-screen height */}
            <div className="transition-all duration-200">
              {homeSubTab === 'prayers' && (
                <PrayerList
                  prayers={prayers}
                  nextPrayer={nextPrayer}
                  settings={settings}
                  timezoneLabel={getTimezoneShortLabel(city.timezone, currentTime)}
                  onUpdateAlert={(prayerName, updates) => setPrayerAlert(prayerName, updates)}
                  onPreviewSound={handlePreviewSound}
                  isPlayingPreview={isPlayingPreview}
                />
              )}

              {homeSubTab === 'sunnah' && (
                <ContextualSunnahCard
                  activePractices={contextualSunnah.activePractices}
                  allPractices={contextualSunnah.allPractices}
                  fridaySpecial={contextualSunnah.fridaySpecial}
                  fastingSpecial={contextualSunnah.fastingSpecial}
                />
              )}

              {homeSubTab === 'hadits' && (
                <DailyHaditsCard currentDate={currentTime} />
              )}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: KALENDER HIJRIAH & MASEHI BERDAMPINGAN            */}
        {/* ======================================================== */}
        {activeTab === 'calendar' && (
          <div className="animate-in fade-in duration-150">
            <HijriCalendarView currentDate={currentTime} />
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: ISTIQOMAH AMALAN & EVALUASI 30 HARI               */}
        {/* ======================================================== */}
        {activeTab === 'istiqomah' && (
          <div className="space-y-3 animate-in fade-in duration-150">
            <IstiqomahTracker currentDate={currentTime} />
            <DzikirDoaSection />
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: 1001 KISAH ISLAMI, PARA NABI & SAHABAT            */}
        {/* ======================================================== */}
        {activeTab === 'stories' && (
          <div className="animate-in fade-in duration-150">
            <IslamicStoriesView currentDate={currentTime} />
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: PENGATURAN (Inline view above BottomNav)          */}
        {/* ======================================================== */}
        {activeTab === 'settings' && (
          <div className="animate-in fade-in duration-150">
            <SettingsModal
              isOpen={true}
              inline={true}
              onClose={() => setActiveTab('schedule')}
              settings={settings}
              onUpdateSettings={updateSettings}
              onUpdatePrayerAlert={setPrayerAlert}
              onOpenWidgetGuide={() => setIsWidgetGuideOpen(true)}
              onTestAllNotifications={handleTestAllNotifications}
            />
          </div>
        )}
      </main>

      {/* Floating Mini Widget */}
      {isMiniWidgetOpen && (
        <MiniWidgetFloating
          nextPrayer={nextPrayer}
          city={city}
          isMuted={settings.muteAll}
          onToggleMute={toggleMuteAll}
          onExpand={() => {
            setIsMiniWidgetOpen(false);
            setActiveTab('schedule');
          }}
          onCloseWidget={() => setIsMiniWidgetOpen(false)}
        />
      )}

      {/* Modals */}
      <CitySelectorModal
        isOpen={isCityModalOpen}
        onClose={() => setIsCityModalOpen(false)}
        selectedCity={city}
        onSelectCity={handleSelectCity}
        onUseGPS={handleUseGPS}
        isLocatingGPS={isLocatingGPS}
        gpsActive={gpsActive}
      />

      <WidgetGuideModal
        isOpen={isWidgetGuideOpen}
        onClose={() => setIsWidgetGuideOpen(false)}
      />

      {/* Bottom Thumb Navigation */}
      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  );
}
