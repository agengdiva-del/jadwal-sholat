import React from 'react';
import {
  MapPin,
  Calendar,
  Navigation,
  Volume2,
  VolumeX,
  Zap,
  Smartphone,
  Sparkles,
  Moon,
  Bell,
  BellOff,
  Timer,
} from 'lucide-react';
import {
  NextPrayerInfo,
  PrayerTimesData,
  PrayerName,
  getTimezoneShortLabel,
  CALCULATION_METHODS,
  MADZHAB_OPTIONS,
} from '../utils/prayerEngine';
import { CityInfo } from '../data/cities';
import { AppSettings } from '../hooks/useAppSettings';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { IslamicStarPattern, RubElHizbIcon } from './IslamicOrnaments';
import { getDetailedHijriDate } from '../data/islamicEvents';

interface CompactMainCardProps {
  nextPrayer: NextPrayerInfo;
  prayers: PrayerTimesData;
  city: CityInfo;
  currentTime: Date;
  settings: AppSettings;
  onOpenCitySelector: () => void;
  onOpenHijriCalendar: () => void;
  onToggleMute: () => void;
  onToggleBatterySaver: () => void;
  onOpenWidgetMode: () => void;
  batteryLevel: number | null;
  isOffline: boolean;
  gpsActive: boolean;
}

const WEEKDAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];


export const CompactMainCard: React.FC<CompactMainCardProps> = ({
  nextPrayer,
  prayers,
  city,
  currentTime,
  settings,
  onOpenCitySelector,
  onOpenHijriCalendar,
  onToggleMute,
  onToggleBatterySaver,
  onOpenWidgetMode,
  batteryLevel,
  isOffline,
  gpsActive,
}) => {
  const { isInstallable, install } = usePWAInstall();

  const pad = (n: number) => String(n).padStart(2, '0');
  const clockHours = pad(currentTime.getHours());
  const clockMinutes = pad(currentTime.getMinutes());
  const clockSeconds = pad(currentTime.getSeconds());

  const hijriDetails = getDetailedHijriDate(currentTime);
  const gregorianDateFull = `${WEEKDAY_NAMES_ID[currentTime.getDay()]}, ${currentTime.getDate()} ${MONTH_NAMES_ID[currentTime.getMonth()]} ${currentTime.getFullYear()} M`;
  const tzLabel = getTimezoneShortLabel(city.timezone, currentTime);
  const methodInfo = CALCULATION_METHODS[settings.calculationMethod || 'egypt'];
  const madzhabInfo = MADZHAB_OPTIONS[settings.madzhab || 'shafii'];

  // Main 5 prayers list for the quick overview strip
  const mainPrayers: { key: PrayerName; label: string }[] = [
    { key: 'fajr', label: 'Subuh' },
    { key: 'dhuhr', label: 'Dzuhur' },
    { key: 'asr', label: 'Ashar' },
    { key: 'maghrib', label: 'Maghrib' },
    { key: 'isha', label: 'Isya' },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-950 to-stone-950 border border-emerald-500/50 p-3.5 shadow-xl shadow-emerald-950/50 text-white">
      {/* Decorative Islamic Star Pattern */}
      <IslamicStarPattern opacity={0.08} />

      {/* 1. TOP BAR: APP BRAND, SALAM, AND QUICK CONTROLS */}
      <div className="relative z-10 flex items-center justify-between pb-2 border-b border-emerald-900/60">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src="/logo.png"
            alt="elArjawy Sholat"
            className="w-8 h-8 rounded-xl object-cover border border-amber-400/40 shadow-sm flex-shrink-0"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-black tracking-tight text-white leading-none whitespace-nowrap">
                elArjawy Sholat
              </h1>
              {isOffline && (
                <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 whitespace-nowrap">
                  Offline
                </span>
              )}
            </div>
            <p className="text-[10px] text-emerald-300/80 leading-tight whitespace-nowrap">
              Assalamu&apos;alaikum
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={onOpenHijriCalendar}
            className="p-1.5 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-900/50 transition active:scale-95"
            title="Kalender Hijriah & Masehi"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>

          {isInstallable && (
            <button
              onClick={install}
              className="flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm active:scale-95 transition"
              title="Install ke Layar HP"
            >
              <Smartphone className="w-3 h-3" />
              <span>Install</span>
            </button>
          )}

          <button
            onClick={onOpenWidgetMode}
            className="p-1.5 rounded-lg text-stone-400 hover:text-emerald-300 hover:bg-emerald-950/50 transition active:scale-95"
            title="Buka Widget Mengambang"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          </button>

          <button
            onClick={onToggleBatterySaver}
            className={`p-1.5 rounded-lg transition active:scale-95 flex items-center gap-0.5 text-[10px] font-mono ${
              settings.batterySaver
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/60'
            }`}
            title={settings.batterySaver ? 'Hemat Baterai Aktif' : 'Mode Hemat Baterai'}
          >
            <Zap className={`w-3.5 h-3.5 ${settings.batterySaver ? 'text-amber-400 fill-amber-400' : ''}`} />
            {batteryLevel !== null && <span>{batteryLevel}%</span>}
          </button>

          <button
            onClick={onToggleMute}
            className={`p-1.5 rounded-lg transition active:scale-95 ${
              settings.muteAll
                ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                : 'text-stone-400 hover:text-emerald-300 hover:bg-emerald-950/50'
            }`}
            title={settings.muteAll ? 'Suara Dibisukan' : 'Suara Aktif'}
          >
            {settings.muteAll ? (
              <VolumeX className="w-3.5 h-3.5 text-red-400" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* 2. CITY SELECTOR & ACTIVE METHOD ROW */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5 pt-2">
        <button
          onClick={onOpenCitySelector}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-900/40 hover:bg-emerald-800/50 border border-emerald-600/40 text-emerald-200 text-[11px] font-semibold active:scale-95 transition max-w-full"
        >
          {gpsActive ? (
            <Navigation className="w-3 h-3 text-emerald-400 animate-pulse flex-shrink-0" />
          ) : (
            <MapPin className="w-3 h-3 text-emerald-400 flex-shrink-0" />
          )}
          <span className="truncate">{city.name}</span>
          <span className="text-[9px] text-emerald-400 font-bold ml-0.5">Ubah</span>
        </button>

        <span
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 border border-emerald-800/50 text-[10px] font-semibold text-emerald-300/90"
          title={`${methodInfo.name} • ${madzhabInfo.name}`}
        >
          <span>{methodInfo.shortName}</span>
          <span className="text-emerald-600">•</span>
          <span>{madzhabInfo.shortName}</span>
        </span>
      </div>

      {/* 3. CENTERED LARGE REAL-TIME CLOCK -> SMALL COUNTDOWN -> MASEHI & HIJRI DATES */}
      <div className="relative z-10 flex flex-col items-center text-center py-2 space-y-1.5">
        {/* Large Real-Time Clock */}
        <div className="flex items-baseline justify-center gap-1.5 select-none">
          <span className="font-mono text-4xl sm:text-5xl font-black tracking-tight text-white tabular-nums drop-shadow-md leading-none">
            {clockHours}:{clockMinutes}
            {!settings.batterySaver && (
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                :{clockSeconds}
              </span>
            )}
          </span>
          <span className="text-[11px] font-bold text-emerald-300/90 uppercase tracking-wider">
            {tzLabel}
          </span>
        </div>

        {/* Small Countdown Below Real-Time Clock */}
        <div className="w-full max-w-xs space-y-1">
          <div className="inline-flex items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-black/55 border border-emerald-500/35 text-[11px] shadow-inner">
            <RubElHizbIcon size={11} className="text-emerald-400 flex-shrink-0" />
            <span className="text-stone-200 font-semibold">
              Menuju <strong className="text-emerald-300">{nextPrayer.displayName}</strong>{' '}
              <span className="text-stone-400 font-mono">({nextPrayer.timeString})</span>
            </span>
            <span className="text-emerald-500">•</span>
            <span className="inline-flex items-center gap-1 font-mono font-bold text-amber-300 tabular-nums">
              <Timer className="w-3 h-3 text-amber-400" />
              -{pad(nextPrayer.hours)}:{pad(nextPrayer.minutes)}:{pad(nextPrayer.seconds)}
            </span>
          </div>

          <div className="w-4/5 mx-auto h-1 bg-stone-900 rounded-full overflow-hidden border border-emerald-900/60">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${nextPrayer.progressPercent}%` }}
            />
          </div>
        </div>

        {/* Masehi & Hijri Dates Below Countdown */}
        <button
          onClick={onOpenHijriCalendar}
          className="inline-flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2 px-3 py-1.5 rounded-2xl bg-black/45 hover:bg-black/65 border border-emerald-900/50 text-[11px] active:scale-95 transition"
          title="Buka Kalender Masehi & Hijriyah"
        >
          <span className="inline-flex items-center justify-center gap-1 text-stone-200 font-semibold">
            <Calendar className="w-3 h-3 text-emerald-400 flex-shrink-0" />
            <span>{gregorianDateFull}</span>
          </span>
          <span className="hidden sm:inline text-emerald-600">•</span>
          <span className="inline-flex items-center justify-center gap-1 text-emerald-300 font-bold">
            <Moon className="w-3 h-3 text-amber-300 flex-shrink-0" />
            <span>{hijriDetails.formatted}</span>
          </span>
        </button>
      </div>

      {/* 4. BOTTOM 5-PRAYER QUICK RIBBON (Single glance for all prayers) */}
      <div className="relative z-10 pt-2 border-t border-emerald-900/60 mt-1">
        <div className="grid grid-cols-5 gap-1 text-center">
          {mainPrayers.map((p) => {
            const isNext = nextPrayer.name === p.key;
            const timeStr = prayers[p.key] || '--:--';
            const alertCfg = settings.prayerAlerts[p.key] || { enabled: true };

            return (
              <div
                key={p.key}
                className={`py-1.5 px-0.5 rounded-xl transition ${
                  isNext
                    ? 'bg-gradient-to-b from-emerald-500 to-teal-700 text-white font-extrabold shadow-md shadow-emerald-950 ring-1 ring-emerald-300'
                    : 'bg-black/40 text-stone-300 border border-emerald-950/60'
                }`}
              >
                <span className={`text-[10px] block leading-none truncate ${isNext ? 'text-white font-black' : 'text-stone-400'}`}>
                  {p.label}
                </span>
                <span className={`font-mono text-xs block leading-tight mt-0.5 ${isNext ? 'text-emerald-100 font-extrabold' : 'text-stone-200'}`}>
                  {timeStr}
                </span>
                <div className="flex items-center justify-center mt-0.5">
                  {!alertCfg.enabled || settings.muteAll ? (
                    <BellOff className="w-2.5 h-2.5 text-stone-500" />
                  ) : (
                    <Bell className={`w-2.5 h-2.5 ${isNext ? 'text-white' : 'text-emerald-400'}`} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
