import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Bell,
  BellOff,
  Play,
  Square,
  Sun,
  Sunset,
  Moon,
  Sunrise,
  SlidersHorizontal,
  Music,
  Upload,
  X,
  Check,
} from 'lucide-react';
import {
  PrayerName,
  PrayerTimesData,
  NextPrayerInfo,
  PRAYER_DISPLAY_NAMES,
  CALCULATION_METHODS,
  MADZHAB_OPTIONS,
} from '../utils/prayerEngine';
import { AppSettings, PrayerAlertConfig } from '../hooks/useAppSettings';
import { AdzanSoundType, audioEngine } from '../utils/audioEngine';
import { CustomAudioFile, formatAudioSize } from '../utils/audioStorage';
import { RubElHizbIcon } from './IslamicOrnaments';

interface PrayerListProps {
  prayers: PrayerTimesData;
  nextPrayer: NextPrayerInfo;
  settings: AppSettings;
  timezoneLabel?: string;
  onUpdateAlert: (prayer: PrayerName, updates: Partial<PrayerAlertConfig>) => void;
  onPreviewSound: (type: AdzanSoundType, customAudioId?: string, label?: string) => void;
  isPlayingPreview: boolean;
}

export const PrayerList: React.FC<PrayerListProps> = ({
  prayers,
  nextPrayer,
  settings,
  timezoneLabel = 'WIB',
  onUpdateAlert,
  onPreviewSound,
  isPlayingPreview,
}) => {
  const [editingPrayer, setEditingPrayer] = useState<PrayerName | null>(null);
  const [customAudios, setCustomAudios] = useState<CustomAudioFile[]>(() =>
    audioEngine.getCustomAudios()
  );
  const [defaultOverrideId, setDefaultOverrideId] = useState<string | null>(() =>
    audioEngine.getDefaultOverrideId()
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    audioEngine.ensureInitialized().then(() => {
      setCustomAudios([...audioEngine.getCustomAudios()]);
      setDefaultOverrideId(audioEngine.getDefaultOverrideId());
    });
    return audioEngine.subscribe(() => {
      setCustomAudios([...audioEngine.getCustomAudios()]);
      setDefaultOverrideId(audioEngine.getDefaultOverrideId());
    });
  }, []);

  const prayerKeys: PrayerName[] = [
    ...(settings.showImsak ? (['imsak'] as PrayerName[]) : []),
    'fajr',
    ...(settings.showSunrise ? (['sunrise'] as PrayerName[]) : []),
    'dhuhr',
    'asr',
    'maghrib',
    'isha',
  ];

  const getPrayerIcon = (name: PrayerName) => {
    switch (name) {
      case 'imsak':
        return <Moon className="w-3.5 h-3.5 text-teal-400" />;
      case 'fajr':
        return <Sunrise className="w-3.5 h-3.5 text-emerald-400" />;
      case 'sunrise':
        return <Sun className="w-3.5 h-3.5 text-amber-400" />;
      case 'dhuhr':
        return <Sun className="w-3.5 h-3.5 text-emerald-300" />;
      case 'asr':
        return <Sun className="w-3.5 h-3.5 text-teal-400" />;
      case 'maghrib':
        return <Sunset className="w-3.5 h-3.5 text-emerald-400" />;
      case 'isha':
        return <Moon className="w-3.5 h-3.5 text-teal-300" />;
    }
  };

  const getTimeForPrayer = (name: PrayerName): string => {
    return prayers[name] || '--:--';
  };

  const getSoundLabel = (alertConfig: PrayerAlertConfig): string => {
    if (!alertConfig.enabled || settings.muteAll) return 'Bisu';
    if (alertConfig.soundType === 'adzan_custom') {
      const audio = customAudios.find((a) => a.id === alertConfig.customAudioId) || customAudios[0];
      return audio ? `🎧 ${audio.name.replace(/\.[^/.]+$/, '').slice(0, 14)}` : '🎧 Kustom';
    }
    if (alertConfig.soundType === 'adzan_default') {
      const override = customAudios.find((a) => a.id === defaultOverrideId);
      return override
        ? `🔊 Default (${override.name.replace(/\.[^/.]+$/, '').slice(0, 10)})`
        : '🔊 Adzan Default';
    }
    switch (alertConfig.soundType) {
      case 'adzan_melodic':
        return '🎶 Melodik';
      case 'bedug_takbir':
        return '🥁 Bedug';
      case 'adzan_short':
        return '🔔 Pendek 4d';
      case 'soft_chime':
        return '🔔 Halus';
      default:
        return '🔊 Adzan';
    }
  };

  const handleToggleMutePrayer = (name: PrayerName) => {
    const current = settings.prayerAlerts[name] || { enabled: true, soundType: 'adzan_default' };
    onUpdateAlert(name, { enabled: !current.enabled });
  };

  const handleUploadForPrayer = async (
    e: React.ChangeEvent<HTMLInputElement>,
    targetPrayer: PrayerName
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setUploadError(null);
    try {
      const saved = await audioEngine.addCustomAudio(file);
      onUpdateAlert(targetPrayer, {
        enabled: true,
        soundType: 'adzan_custom',
        customAudioId: saved.id,
      });
      audioEngine.triggerVibration([50, 50, 100]);
    } catch (err) {
      console.warn('Upload failed:', err);
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Gagal mengunggah file audio. Pastikan format valid (MP3, WAV, M4A, OGG, MPEG).'
      );
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const nextAlertCfg = settings.prayerAlerts[nextPrayer.name] || {
    enabled: true,
    soundType: 'adzan_default',
  };

  const methodInfo = CALCULATION_METHODS[settings.calculationMethod || 'egypt'];
  const madzhabInfo = MADZHAB_OPTIONS[settings.madzhab || 'shafii'];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between px-1 mb-0.5 gap-2">
        <div className="min-w-0">
          <h2 className="text-[11px] font-bold text-emerald-300 tracking-wider uppercase flex items-center gap-1.5">
            <RubElHizbIcon size={12} className="text-emerald-400 flex-shrink-0" />
            <span className="truncate">Jadwal Waktu Sholat</span>
          </h2>
          <p className="text-[10px] text-stone-400 truncate pl-4">
            {methodInfo.shortName} • Madzhab {madzhabInfo.shortName}
          </p>
        </div>
        <button
          onClick={() =>
            onPreviewSound(
              nextAlertCfg.soundType || 'adzan_default',
              nextAlertCfg.customAudioId,
              `Tes Adzan ${nextPrayer.displayName}`
            )
          }
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-emerald-950/80 border border-emerald-800/60 hover:border-emerald-500 text-emerald-300 text-[10px] font-semibold active:scale-95 transition"
        >
          {isPlayingPreview ? (
            <>
              <Square className="w-2.5 h-2.5 fill-current text-red-400" />
              <span className="text-red-300">Berhenti</span>
            </>
          ) : (
            <>
              <Play className="w-2.5 h-2.5 fill-current" />
              <span>Tes Adzan</span>
            </>
          )}
        </button>
      </div>

      <div className="space-y-1">
        {prayerKeys.map((name) => {
          const isNext = nextPrayer.name === name;
          const time = getTimeForPrayer(name);
          const alertConfig = settings.prayerAlerts[name] || {
            enabled: true,
            soundType: 'adzan_default',
          };
          const isAdzanSound =
            alertConfig.soundType === 'adzan_default' ||
            alertConfig.soundType === 'adzan_custom' ||
            alertConfig.soundType === 'adzan_melodic' ||
            alertConfig.soundType === 'adzan_short' ||
            alertConfig.soundType === 'bedug_takbir';

          return (
            <div
              key={name}
              className={`flex items-center justify-between py-2 px-3 rounded-xl border transition-all ${
                isNext
                  ? 'bg-gradient-to-r from-emerald-950 via-teal-950 to-stone-900 border-emerald-400/80 shadow-md shadow-emerald-950/50 ring-1 ring-emerald-400/50'
                  : 'bg-stone-900/60 dark:bg-stone-900/40 border-stone-800/80 hover:border-emerald-800/60'
              }`}
            >
              {/* Left: Icon & Name & Active Audio Label */}
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition ${
                    isNext
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                      : 'bg-stone-800/70 text-stone-400'
                  }`}
                >
                  {getPrayerIcon(name)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-bold ${isNext ? 'text-white' : 'text-stone-200'}`}
                    >
                      {PRAYER_DISPLAY_NAMES[name]}
                    </span>
                    {isNext && (
                      <span className="text-[8px] font-extrabold uppercase px-1.5 py-0.2 rounded-full bg-emerald-400 text-stone-950 animate-pulse">
                        Kini
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => setEditingPrayer(name)}
                    className="text-[10px] text-emerald-300/80 hover:text-emerald-200 flex items-center gap-1 truncate max-w-[140px]"
                    title="Atur audio khusus untuk waktu sholat ini"
                  >
                    <span className="truncate">{getSoundLabel(alertConfig)}</span>
                  </button>
                </div>
              </div>

              {/* Right: Time & Quick Controls */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <div className="text-right mr-1">
                  <span
                    className={`font-mono text-sm font-extrabold tracking-tight ${
                      isNext ? 'text-emerald-300' : 'text-stone-100'
                    }`}
                  >
                    {time}
                  </span>
                  <span className="text-[9px] text-stone-400 ml-1">{timezoneLabel}</span>
                </div>

                {/* Per-Prayer Audio Settings Button */}
                <button
                  onClick={() => setEditingPrayer(name)}
                  className="w-6 h-6 rounded-lg flex items-center justify-center bg-stone-800/70 hover:bg-emerald-950 text-stone-300 hover:text-emerald-300 border border-stone-700/60 transition active:scale-95"
                  title={`Pilih suara adzan untuk ${PRAYER_DISPLAY_NAMES[name]}`}
                >
                  <SlidersHorizontal className="w-3 h-3" />
                </button>

                {/* Mute / Enable Toggle Button */}
                <button
                  onClick={() => handleToggleMutePrayer(name)}
                  className={`w-6 h-6 rounded-lg flex items-center justify-center transition active:scale-95 ${
                    !alertConfig.enabled || settings.muteAll
                      ? 'bg-stone-800/50 text-stone-500 hover:text-stone-300'
                      : isAdzanSound
                      ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/50'
                      : 'bg-teal-500/25 text-teal-300 border border-teal-400/50'
                  }`}
                  title={
                    !alertConfig.enabled || settings.muteAll
                      ? 'Aktifkan Alarm'
                      : 'Matikan Alarm Sementara'
                  }
                >
                  {!alertConfig.enabled || settings.muteAll ? (
                    <BellOff className="w-3 h-3" />
                  ) : isAdzanSound ? (
                    <Volume2 className="w-3 h-3" />
                  ) : (
                    <Bell className="w-3 h-3" />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Per-Prayer Audio Assignment Quick Modal */}
      {editingPrayer && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md max-h-[82vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-stone-900 border border-emerald-500/50 shadow-2xl overflow-hidden text-stone-100">
            <div className="flex items-center justify-between p-3.5 border-b border-stone-800 bg-emerald-950/50">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Audio Adzan {PRAYER_DISPLAY_NAMES[editingPrayer]}
                  </h3>
                  <p className="text-[10px] text-emerald-300/80">
                    Pilih nada atau unggah file audio khusus untuk waktu {PRAYER_DISPLAY_NAMES[editingPrayer]}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingPrayer(null)}
                className="p-1 rounded-full text-stone-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-xs no-scrollbar">
              {/* Toggle Active */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-stone-950/80 border border-stone-800">
                <span className="font-semibold text-stone-200">
                  Aktifkan Peringatan &amp; Suara {PRAYER_DISPLAY_NAMES[editingPrayer]}
                </span>
                <input
                  type="checkbox"
                  checked={settings.prayerAlerts[editingPrayer]?.enabled ?? true}
                  onChange={(e) => onUpdateAlert(editingPrayer, { enabled: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </div>

              {/* Built-in / Global Default Presets */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
                  Pilihan Bawaan &amp; Default
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {[
                    {
                      id: 'adzan_default' as AdzanSoundType,
                      label: defaultOverrideId
                        ? `Adzan Default (Kustom: ${
                            customAudios.find((a) => a.id === defaultOverrideId)?.name || 'Terpasang'
                          })`
                        : 'Adzan Merdu (Default Bawaan)',
                    },
                    { id: 'adzan_melodic' as AdzanSoundType, label: 'Adzan Melodik (Sintetis)' },
                    { id: 'bedug_takbir' as AdzanSoundType, label: 'Bedug Nusantara' },
                    { id: 'adzan_short' as AdzanSoundType, label: 'Adzan Pendek (4 detik)' },
                    { id: 'soft_chime' as AdzanSoundType, label: 'Notifikasi Halus' },
                  ].map((opt) => {
                    const current = settings.prayerAlerts[editingPrayer];
                    const isSelected = current?.soundType === opt.id && current?.enabled;
                    return (
                      <div
                        key={opt.id}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition ${
                          isSelected
                            ? 'bg-emerald-950/80 border-emerald-500 text-white'
                            : 'bg-stone-950/70 border-stone-800 text-stone-300'
                        }`}
                      >
                        <button
                          onClick={() =>
                            onUpdateAlert(editingPrayer, {
                              enabled: true,
                              soundType: opt.id,
                              customAudioId: undefined,
                            })
                          }
                          className="flex-1 flex items-center gap-2 text-left font-semibold truncate"
                        >
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                          ) : (
                            <div className="w-3.5 h-3.5 rounded-full border border-stone-600 flex-shrink-0" />
                          )}
                          <span className="truncate">{opt.label}</span>
                        </button>
                        <button
                          onClick={() => onPreviewSound(opt.id, undefined, opt.label)}
                          className="ml-2 px-2 py-1 rounded-lg bg-stone-800 hover:bg-emerald-800 text-[10px] font-bold text-emerald-300"
                        >
                          Tes
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Custom Audio Files Library for This Prayer */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    File Audio Kustom Khusus {PRAYER_DISPLAY_NAMES[editingPrayer]}
                  </span>
                </div>

                <label className="block cursor-pointer">
                  <div className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 text-white font-bold text-xs shadow-sm transition active:scale-95 border border-emerald-400/30">
                    <Upload className="w-3.5 h-3.5" />
                    <span>
                      {isUploading
                        ? 'Menyimpan File Audio...'
                        : `Unggah File Audio untuk ${PRAYER_DISPLAY_NAMES[editingPrayer]}`}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="audio/*,.mp3,.wav,.ogg,.m4a,.mpeg,.aac,.flac,.opus,.3gp"
                    disabled={isUploading}
                    className="hidden"
                    onChange={(e) => handleUploadForPrayer(e, editingPrayer)}
                  />
                </label>

                {uploadError && (
                  <p className="text-[10px] text-red-200 bg-red-950/60 border border-red-500/40 rounded-xl px-2.5 py-1.5">
                    {uploadError}
                  </p>
                )}

                {customAudios.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {customAudios.map((audio) => {
                      const current = settings.prayerAlerts[editingPrayer];
                      const isAssigned =
                        current?.soundType === 'adzan_custom' &&
                        current?.customAudioId === audio.id &&
                        current?.enabled;
                      return (
                        <div
                          key={audio.id}
                          className={`flex items-center justify-between p-2.5 rounded-xl border transition ${
                            isAssigned
                              ? 'bg-emerald-950/80 border-emerald-400 text-white'
                              : 'bg-stone-950/70 border-stone-800 text-stone-300'
                          }`}
                        >
                          <button
                            onClick={() =>
                              onUpdateAlert(editingPrayer, {
                                enabled: true,
                                soundType: 'adzan_custom',
                                customAudioId: audio.id,
                              })
                            }
                            className="flex-1 flex items-center gap-2 text-left min-w-0"
                          >
                            {isAssigned ? (
                              <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-stone-600 flex-shrink-0" />
                            )}
                            <div className="min-w-0">
                              <span className="font-semibold block truncate">{audio.name}</span>
                              <span className="text-[10px] text-stone-400">
                                {formatAudioSize(audio.size)}
                              </span>
                            </div>
                          </button>
                          <button
                            onClick={() =>
                              onPreviewSound('adzan_custom', audio.id, audio.name)
                            }
                            className="ml-2 px-2 py-1 rounded-lg bg-stone-800 hover:bg-emerald-800 text-[10px] font-bold text-emerald-300 flex-shrink-0"
                          >
                            Tes
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3 border-t border-stone-800 bg-stone-950/80 flex justify-end">
              <button
                onClick={() => setEditingPrayer(null)}
                className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
              >
                Selesai
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
