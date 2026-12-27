import React from 'react';
import {
  VolumeX,
  Clock,
  BookOpen,
  Sparkles,
  Calendar,
  CheckCircle2,
  X,
  Volume2,
  Lock,
} from 'lucide-react';
import { PrayerName, PRAYER_DISPLAY_NAMES } from '../utils/prayerEngine';

export interface ActiveBannerAlert {
  id: string;
  type: 'early_prayer' | 'early_event' | 'habit' | 'test';
  title: string;
  subtitle: string;
  badge: string;
  timeStr?: string;
  habitId?: string;
}

interface AdzanRingingBannerProps {
  ringingPrayer: PrayerName | null;
  ringingTime: string;
  ringingAudioLabel?: string;
  timezoneLabel?: string;
  activeReminder?: ActiveBannerAlert | null;
  onStopAdzan: () => void;
  onSnooze: () => void;
  onOpenDoa: () => void;
  onDismissReminder?: () => void;
  onActionReminder?: (reminder: ActiveBannerAlert) => void;
}

export const AdzanRingingBanner: React.FC<AdzanRingingBannerProps> = ({
  ringingPrayer,
  ringingTime,
  ringingAudioLabel,
  timezoneLabel = 'WIB',
  activeReminder,
  onStopAdzan,
  onSnooze,
  onOpenDoa,
  onDismissReminder,
  onActionReminder,
}) => {
  // Priority 1: Exact Adzan Ringing Banner (Full High-Priority Heads-Up Banner)
  if (ringingPrayer) {
    const displayName = PRAYER_DISPLAY_NAMES[ringingPrayer];

    return (
      <div className="fixed top-3 left-3 right-3 z-50 max-w-md mx-auto animate-in slide-in-from-top-4 duration-300">
        <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-950 to-stone-900 border-2 border-emerald-400 shadow-2xl shadow-emerald-900/90 text-white">
          <div className="flex items-center gap-3">
            {/* Animated Logo icon */}
            <img
              src="/logo.png"
              alt="elArjawy Sholat"
              className="w-12 h-12 rounded-2xl object-cover border border-amber-400/50 flex-shrink-0 animate-pulse shadow-lg shadow-emerald-500/30"
            />

            {/* Text Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center flex-wrap gap-1.5">
                <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-emerald-400 text-stone-950">
                  Waktu Sholat
                </span>
                <span className="text-xs text-emerald-300 font-mono font-bold">
                  {ringingTime} {timezoneLabel}
                </span>
                {ringingAudioLabel && (
                  <span className="text-[10px] text-amber-200 bg-black/40 px-2 py-0.5 rounded-full border border-emerald-700/50 truncate max-w-[140px]">
                    🎵 {ringingAudioLabel}
                  </span>
                )}
              </div>
              <h3 className="text-base font-extrabold text-white truncate mt-0.5">
                Adzan {displayName} Berkumandang
              </h3>
              <p className="text-xs text-emerald-200/90 truncate">
                Mari bersegera menunaikan sholat berjamaah
              </p>
            </div>
          </div>

          {/* Lock Screen & Banner status strip */}
          <div className="mt-2.5 flex items-center justify-between text-[10px] text-emerald-300/80 bg-black/35 px-2.5 py-1 rounded-xl border border-emerald-800/40">
            <span className="flex items-center gap-1">
              <Volume2 className="w-3 h-3 text-emerald-400 animate-pulse" />
              Suara Adzan Aktif
            </span>
            <span className="flex items-center gap-1">
              <Lock className="w-3 h-3 text-teal-400" />
              Tampil di Banner &amp; Layar Kunci
            </span>
          </div>

          {/* Buttons for Quick Mute / Snooze / Doa */}
          <div className="grid grid-cols-3 gap-2 mt-2.5 pt-2.5 border-t border-emerald-800/60">
            <button
              onClick={onStopAdzan}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-xs font-bold active:scale-95 transition shadow-sm"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Matikan</span>
            </button>

            <button
              onClick={onSnooze}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold active:scale-95 transition"
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Snooze</span>
            </button>

            <button
              onClick={onOpenDoa}
              className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-emerald-100 text-xs font-semibold active:scale-95 transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Doa Adzan</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Priority 2: Other Heads-Up Reminder Banner (7-min Early, H-1 Event, Habit, Test)
  if (!activeReminder) return null;

  const badgeColors =
    activeReminder.type === 'early_prayer'
      ? 'bg-amber-400 text-stone-950'
      : activeReminder.type === 'early_event'
      ? 'bg-teal-400 text-stone-950'
      : 'bg-emerald-400 text-stone-950';

  const borderColors =
    activeReminder.type === 'early_prayer'
      ? 'border-amber-400/90 shadow-amber-950/70'
      : 'border-emerald-400/90 shadow-emerald-950/70';

  const IconComp =
    activeReminder.type === 'early_prayer' ? (
      <Clock className="w-5 h-5" />
    ) : activeReminder.type === 'early_event' ? (
      <Calendar className="w-5 h-5" />
    ) : (
      <Sparkles className="w-5 h-5" />
    );

  return (
    <div className="fixed top-3 left-3 right-3 z-50 max-w-md mx-auto animate-in slide-in-from-top-4 duration-300">
      <div
        className={`p-3.5 rounded-3xl bg-gradient-to-r from-emerald-950 via-stone-900 to-teal-950 border-2 ${borderColors} shadow-2xl text-white`}
      >
        <div className="flex items-start gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 flex items-center justify-center flex-shrink-0">
            {IconComp}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`text-[9px] uppercase font-extrabold px-2 py-0.5 rounded-full ${badgeColors}`}>
                {activeReminder.badge}
              </span>
              {activeReminder.timeStr && (
                <span className="text-[11px] font-mono font-bold text-emerald-300">
                  {activeReminder.timeStr} {timezoneLabel}
                </span>
              )}
            </div>
            <h4 className="text-sm font-extrabold text-white leading-snug mt-0.5">
              {activeReminder.title}
            </h4>
            <p className="text-[11px] text-stone-200/90 leading-relaxed mt-0.5 line-clamp-2">
              {activeReminder.subtitle}
            </p>
          </div>

          {onDismissReminder && (
            <button
              onClick={onDismissReminder}
              className="p-1 rounded-full text-stone-400 hover:text-white flex-shrink-0"
              aria-label="Tutup banner"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 mt-2.5 pt-2 border-t border-emerald-800/50">
          {onActionReminder && (
            <button
              onClick={() => onActionReminder(activeReminder)}
              className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95 transition"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>
                {activeReminder.type === 'habit'
                  ? 'Buka Istiqomah'
                  : activeReminder.type === 'early_event'
                  ? 'Lihat Kalender'
                  : 'Tutup & Bersiap'}
              </span>
            </button>
          )}

          {onDismissReminder && (
            <button
              onClick={onDismissReminder}
              className="flex items-center justify-center gap-1 py-1.5 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold active:scale-95 transition"
            >
              <VolumeX className="w-3.5 h-3.5" />
              <span>Hentikan Suara</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
