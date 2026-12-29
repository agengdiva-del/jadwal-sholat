import React, { useState, useEffect } from 'react';
import {
  X,
  Volume2,
  Zap,
  Bell,
  Play,
  Square,
  Check,
  Vibrate,
  Clock,
  Sparkles,
  Lock,
  Monitor,
  Upload,
  RotateCcw,
  Trash2,
  Music,
  Heart,
} from 'lucide-react';
import { AppSettings, PrayerAlertConfig } from '../hooks/useAppSettings';
import { AdzanSoundType, audioEngine } from '../utils/audioEngine';
import { CustomAudioFile, formatAudioSize } from '../utils/audioStorage';
import {
  PrayerName,
  PRAYER_DISPLAY_NAMES,
  CALCULATION_METHODS,
  MADZHAB_OPTIONS,
  CalculationMethodId,
  MadzhabId,
} from '../utils/prayerEngine';
import { requestNotificationPermission } from '../utils/notificationService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (updates: Partial<AppSettings>) => void;
  onUpdatePrayerAlert: (prayer: PrayerName, updates: Partial<PrayerAlertConfig>) => void;
  onTestAllNotifications: () => void;
  inline?: boolean;
}

const ALL_PRAYER_KEYS: PrayerName[] = [
  'fajr',
  'dhuhr',
  'asr',
  'maghrib',
  'isha',
  'imsak',
  'sunrise',
];

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onUpdatePrayerAlert,
  onTestAllNotifications,
  inline = false,
}) => {
  const [playingTestId, setPlayingTestId] = useState<string | null>(null);
  const [customAudios, setCustomAudios] = useState<CustomAudioFile[]>(() =>
    audioEngine.getCustomAudios()
  );
  const [defaultOverrideId, setDefaultOverrideId] = useState<string | null>(() =>
    audioEngine.getDefaultOverrideId()
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadFeedback, setUploadFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showPerPrayerConfig, setShowPerPrayerConfig] = useState(true);
  const [notificationStatus, setNotificationStatus] = useState<string>(() => {
    if (typeof Notification !== 'undefined') {
      return Notification.permission;
    }
    return 'unsupported';
  });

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

  if (!isOpen) return null;

  const handleTestSound = (
    soundType: AdzanSoundType,
    customAudioId?: string,
    testKey: string = 'global',
    title?: string
  ) => {
    if (playingTestId === testKey) {
      audioEngine.stopAll();
      setPlayingTestId(null);
    } else {
      setPlayingTestId(testKey);
      audioEngine.playSound(
        soundType,
        () => setPlayingTestId(null),
        {
          customAudioId,
          previewVolume: settings.volume > 0 ? settings.volume : 0.85,
          metadata: { title: title || 'Tes Suara Adzan', subtitle: 'elArjawy Sholat' },
          vibrate: settings.vibrationEnabled,
        }
      );
    }
  };

  const handleRequestNotification = async () => {
    const granted = await requestNotificationPermission();
    setNotificationStatus(granted ? 'granted' : 'denied');
  };

  const handleUploadCustomFile = async (
    e: React.ChangeEvent<HTMLInputElement>,
    asDefaultOverride: boolean
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    setUploadFeedback(null);
    try {
      const saved = await audioEngine.addCustomAudio(file);
      if (asDefaultOverride) {
        audioEngine.setDefaultOverride(saved.id);
        setDefaultOverrideId(saved.id);
        // Apply immediately to the 5 fardhu prayers so the replaced default is active right away
        const updated = { ...settings.prayerAlerts };
        (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as PrayerName[]).forEach((p) => {
          updated[p] = {
            ...updated[p],
            enabled: true,
            soundType: 'adzan_default',
            customAudioId: undefined,
          };
        });
        onUpdateSettings({ prayerAlerts: updated });
        setUploadFeedback({
          type: 'success',
          text: `Adzan default berhasil diganti dengan "${saved.name}" dan langsung diterapkan ke 5 waktu sholat.`,
        });
      } else {
        setUploadFeedback({
          type: 'success',
          text: `File "${saved.name}" berhasil ditambahkan ke koleksi. Anda dapat memilihnya untuk waktu sholat tertentu atau tekan "Set Default".`,
        });
      }
      audioEngine.triggerVibration([50, 50, 100]);
    } catch (err) {
      console.warn('Error uploading audio:', err);
      setUploadFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Gagal mengunggah file audio. Pastikan format file valid (MP3, WAV, M4A, OGG, MPEG).',
      });
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleSetAsDefault = (audioId: string) => {
    const target = customAudios.find((a) => a.id === audioId);
    audioEngine.setDefaultOverride(audioId);
    setDefaultOverrideId(audioId);
    const updated = { ...settings.prayerAlerts };
    (['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'] as PrayerName[]).forEach((p) => {
      updated[p] = {
        ...updated[p],
        enabled: true,
        soundType: 'adzan_default',
        customAudioId: undefined,
      };
    });
    onUpdateSettings({ prayerAlerts: updated });
    setUploadFeedback({
      type: 'success',
      text: target
        ? `"${target.name}" sekarang menjadi Adzan Default untuk 5 waktu sholat.`
        : 'Adzan Default berhasil diperbarui.',
    });
    audioEngine.triggerVibration([40]);
  };

  const handleRestoreBuiltInDefault = () => {
    audioEngine.setDefaultOverride(null);
    setDefaultOverrideId(null);
    setUploadFeedback({
      type: 'success',
      text: 'Adzan Default dikembalikan ke suara adzan bawaan aplikasi.',
    });
    audioEngine.triggerVibration([40]);
  };

  const handleDeleteAudio = async (id: string) => {
    const target = customAudios.find((a) => a.id === id);
    if (playingTestId === `lib_${id}`) {
      audioEngine.stopAll();
      setPlayingTestId(null);
    }
    await audioEngine.removeCustomAudioById(id);
    // Clean up any prayer referencing this audio ID
    const updated = { ...settings.prayerAlerts };
    (Object.keys(updated) as PrayerName[]).forEach((p) => {
      if (updated[p].soundType === 'adzan_custom' && updated[p].customAudioId === id) {
        updated[p] = { ...updated[p], soundType: 'adzan_default', customAudioId: undefined };
      }
    });
    onUpdateSettings({ prayerAlerts: updated });
    if (target) {
      setUploadFeedback({
        type: 'success',
        text: `File "${target.name}" dihapus dari koleksi.`,
      });
    }
  };

  const getSelectValueForPrayer = (cfg: PrayerAlertConfig): string => {
    if (cfg.soundType === 'adzan_custom' && cfg.customAudioId) {
      return `custom:${cfg.customAudioId}`;
    }
    return cfg.soundType;
  };

  const handleSelectChangeForPrayer = (prayer: PrayerName, value: string) => {
    if (value.startsWith('custom:')) {
      const customId = value.replace('custom:', '');
      onUpdatePrayerAlert(prayer, {
        enabled: true,
        soundType: 'adzan_custom',
        customAudioId: customId,
      });
    } else {
      onUpdatePrayerAlert(prayer, {
        enabled: true,
        soundType: value as AdzanSoundType,
        customAudioId: undefined,
      });
    }
  };

  const defaultOverrideAudio = customAudios.find((a) => a.id === defaultOverrideId);

  const containerClass = inline
    ? 'w-full flex flex-col rounded-3xl bg-stone-900 border border-emerald-500/35 shadow-xl overflow-hidden text-stone-100'
    : 'w-full max-w-md max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-stone-900 border border-emerald-500/40 shadow-2xl overflow-hidden text-stone-100';

  const innerContent = (
      <div className={containerClass}>
        {/* Header */}
        <div className="flex items-center justify-between p-3.5 border-b border-stone-800 bg-emerald-950/40">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="elArjawy Sholat"
              className="w-6 h-6 rounded-lg object-cover border border-amber-400/40 flex-shrink-0"
            />
            <div>
              <h3 className="text-sm font-bold text-white leading-none">Pengaturan Aplikasi</h3>
              <p className="text-[10px] text-emerald-300/80 leading-tight mt-0.5">elArjawy Sholat • Madzhab Syafi&apos;i (Mesir)</p>
            </div>
          </div>
          {!inline && (
            <button
              onClick={() => {
                audioEngine.stopAll();
                setPlayingTestId(null);
                onClose();
              }}
              className="p-1 rounded-full text-stone-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Grouped Settings List */}
        <div className={`${inline ? 'p-3 space-y-3.5' : 'flex-1 overflow-y-auto p-3 space-y-3.5 no-scrollbar'} text-xs`}>
          {/* GROUP 1: TAMPILAN & HEMAT DAYA */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
              Tampilan &amp; Layar
            </span>

            <div className="rounded-2xl bg-stone-950/80 border border-stone-800/80 overflow-hidden divide-y divide-stone-800/60">
              <div className="p-2.5 flex items-center justify-between gap-2">
                <span className="font-semibold text-stone-200">Tema Warna</span>
                <div className="flex rounded-xl bg-stone-900 p-0.5 border border-stone-800">
                  {(['amoled', 'dark', 'light'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => onUpdateSettings({ theme: t })}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold transition ${
                        settings.theme === t
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {t === 'amoled' ? 'AMOLED' : t === 'dark' ? 'Slate' : 'Terang'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Mode Hemat Baterai Ekstra
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Meredam animasi dan siklus komputasi saat latar belakang
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => onUpdateSettings({ batterySaver: !settings.batterySaver })}
                  className={`w-10 h-5 rounded-full transition-colors relative flex-shrink-0 ${
                    settings.batterySaver ? 'bg-amber-500' : 'bg-stone-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform transform absolute top-0.5 ${
                      settings.batterySaver ? 'translate-x-5' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* GROUP 1B: METODE PERHITUNGAN & MADZHAB */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
              Metode Jadwal Sholat &amp; Madzhab
            </span>

            <div className="rounded-2xl bg-stone-950/80 border border-stone-800/80 overflow-hidden divide-y divide-stone-800/60">
              <div className="p-2.5 space-y-1.5">
                <span className="font-semibold text-stone-200 block">
                  Otoritas Perhitungan (Metode Hisab)
                </span>
                <select
                  value={settings.calculationMethod || 'egypt'}
                  onChange={(e) =>
                    onUpdateSettings({ calculationMethod: e.target.value as CalculationMethodId })
                  }
                  className="w-full bg-stone-900 border border-stone-700/80 rounded-xl px-2.5 py-2 text-xs text-emerald-200 font-semibold focus:outline-none focus:border-emerald-500"
                >
                  {(Object.keys(CALCULATION_METHODS) as CalculationMethodId[]).map((id) => (
                    <option key={id} value={id}>
                      {CALCULATION_METHODS[id].name}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-emerald-300/80">
                  {CALCULATION_METHODS[settings.calculationMethod || 'egypt'].description}
                </p>
              </div>

              <div className="p-2.5 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-stone-200">Madzhab Waktu Ashar</span>
                  <div className="flex rounded-xl bg-stone-900 p-0.5 border border-stone-800">
                    {(Object.keys(MADZHAB_OPTIONS) as MadzhabId[]).map((mId) => (
                      <button
                        key={mId}
                        onClick={() => onUpdateSettings({ madzhab: mId })}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition ${
                          (settings.madzhab || 'shafii') === mId
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'text-stone-400 hover:text-stone-200'
                        }`}
                      >
                        {MADZHAB_OPTIONS[mId].shortName}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-[10px] text-stone-400">
                  {MADZHAB_OPTIONS[settings.madzhab || 'shafii'].description}
                </p>
              </div>
            </div>
          </div>

          {/* GROUP 2: AUDIO ADZAN DEFAULT & KUSTOM PER SHOLAT */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
              Audio Adzan (Default &amp; Per Waktu Sholat)
            </span>

            <div className="rounded-2xl bg-stone-950/80 border border-stone-800/80 overflow-hidden divide-y divide-stone-800/60">
              {/* 2A. Status & Ganti Adzan Default */}
              <div className="p-2.5 space-y-2 bg-emerald-950/20">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-bold text-white block text-xs">
                      Adzan Default Utama
                    </span>
                    <span className="text-[10px] text-emerald-300 truncate block">
                      {defaultOverrideAudio
                        ? `🎧 Diganti Kustom: ${defaultOverrideAudio.name}`
                        : '🎵 Adzan Merdu Bawaan Aplikasi'}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() =>
                        handleTestSound(
                          'adzan_default',
                          undefined,
                          'default_btn',
                          defaultOverrideAudio ? defaultOverrideAudio.name : 'Adzan Default'
                        )
                      }
                      className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-emerald-950 border border-emerald-600/50 text-emerald-300 active:scale-95 transition"
                    >
                      {playingTestId === 'default_btn' ? (
                        <>
                          <Square className="w-2.5 h-2.5 fill-current text-red-400" />
                          <span className="text-red-400">Stop</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-2.5 h-2.5 fill-current" />
                          <span>Tes</span>
                        </>
                      )}
                    </button>

                    {defaultOverrideAudio && (
                      <button
                        onClick={handleRestoreBuiltInDefault}
                        className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-lg bg-stone-800 border border-stone-700 text-stone-300 hover:text-white active:scale-95 transition"
                        title="Kembalikan ke Adzan Bawaan"
                      >
                        <RotateCcw className="w-2.5 h-2.5" />
                        <span>Bawaan</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Upload buttons: Replace Default OR Add to Library for specific prayers */}
                <div className="grid grid-cols-2 gap-1.5">
                  <label className="cursor-pointer">
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 text-white font-bold text-[10px] shadow-sm transition active:scale-95 border border-emerald-400/30 text-center">
                      <Upload className="w-3 h-3 flex-shrink-0" />
                      <span>{isUploading ? 'Menyimpan...' : 'Ganti Adzan Default'}</span>
                    </div>
                    <input
                      type="file"
                      accept="audio/*,.mp3,.wav,.ogg,.m4a,.mpeg,.aac,.flac,.opus,.3gp"
                      disabled={isUploading}
                      className="hidden"
                      onChange={(e) => handleUploadCustomFile(e, true)}
                    />
                  </label>

                  <label className="cursor-pointer">
                    <div className="flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-emerald-300 font-bold text-[10px] border border-emerald-700/40 transition active:scale-95 text-center">
                      <Music className="w-3 h-3 flex-shrink-0" />
                      <span>+ Tambah Audio Khusus</span>
                    </div>
                    <input
                      type="file"
                      accept="audio/*,.mp3,.wav,.ogg,.m4a,.mpeg,.aac,.flac,.opus,.3gp"
                      disabled={isUploading}
                      className="hidden"
                      onChange={(e) => handleUploadCustomFile(e, false)}
                    />
                  </label>
                </div>

                {uploadFeedback && (
                  <div
                    className={`rounded-xl px-2.5 py-2 text-[10px] leading-snug border ${
                      uploadFeedback.type === 'success'
                        ? 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200'
                        : 'bg-red-950/60 border-red-500/50 text-red-200'
                    }`}
                  >
                    {uploadFeedback.text}
                  </div>
                )}

                {settings.muteAll && (
                  <p className="text-[9px] text-amber-300/90">
                    Mode bisu sedang aktif untuk jadwal otomatis, namun tombol &ldquo;Tes&rdquo; tetap dapat diputar.
                  </p>
                )}

                {/* Uploaded Audio Library List */}
                {customAudios.length > 0 && (
                  <div className="space-y-1 pt-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-stone-400">
                      Koleksi File Audio Tersimpan ({customAudios.length})
                    </span>
                    <div className="space-y-1 max-h-32 overflow-y-auto no-scrollbar">
                      {customAudios.map((audio) => {
                        const isDefault = audio.id === defaultOverrideId;
                        return (
                          <div
                            key={audio.id}
                            className={`flex items-center justify-between gap-1.5 px-2 py-1.5 rounded-xl border text-[10px] ${
                              isDefault
                                ? 'bg-emerald-950/70 border-emerald-500/60 text-white'
                                : 'bg-stone-900/90 border-stone-800 text-stone-300'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <span className="font-semibold truncate block">{audio.name}</span>
                              <span className="text-[9px] text-stone-400">
                                {formatAudioSize(audio.size)}
                                {isDefault ? ' • Default Aktif' : ''}
                              </span>
                            </div>

                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                onClick={() =>
                                  handleTestSound(
                                    'adzan_custom',
                                    audio.id,
                                    `lib_${audio.id}`,
                                    audio.name
                                  )
                                }
                                className="p-1 rounded-lg bg-stone-800 text-emerald-300 hover:bg-emerald-900"
                                title="Putar Tes"
                              >
                                {playingTestId === `lib_${audio.id}` ? (
                                  <Square className="w-2.5 h-2.5 fill-current text-red-400" />
                                ) : (
                                  <Play className="w-2.5 h-2.5 fill-current" />
                                )}
                              </button>

                              {!isDefault && (
                                <button
                                  onClick={() => handleSetAsDefault(audio.id)}
                                  className="px-1.5 py-0.5 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white font-bold text-[9px]"
                                  title="Jadikan pengganti Adzan Default"
                                >
                                  Set Default
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteAudio(audio.id)}
                                className="p-1 rounded-lg bg-red-950/70 text-red-300 hover:bg-red-900"
                                title="Hapus file audio"
                              >
                                <Trash2 className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* 2B. Pengaturan Audio Per Waktu Sholat (Atur untuk Adzan Tertentu) */}
              <div className="p-2.5 space-y-2">
                <button
                  onClick={() => setShowPerPrayerConfig(!showPerPrayerConfig)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div>
                    <span className="font-bold text-stone-200 block">
                      Atur Suara Untuk Adzan Tertentu
                    </span>
                    <span className="text-[10px] text-stone-400">
                      Set audio berbeda khusus Subuh, Dzuhur, Ashar, Maghrib, Isya, Imsak
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400">
                    {showPerPrayerConfig ? 'Tutup ▲' : 'Atur ▼'}
                  </span>
                </button>

                {showPerPrayerConfig && (
                  <div className="space-y-1.5 pt-1">
                    {ALL_PRAYER_KEYS.map((prayer) => {
                      const cfg = settings.prayerAlerts[prayer] || {
                        enabled: true,
                        soundType: 'adzan_default',
                      };
                      const selectVal = getSelectValueForPrayer(cfg);
                      const testKey = `row_${prayer}`;

                      return (
                        <div
                          key={prayer}
                          className="flex items-center gap-1.5 p-1.5 rounded-xl bg-stone-900/80 border border-stone-800/80"
                        >
                          <input
                            type="checkbox"
                            checked={cfg.enabled}
                            onChange={(e) =>
                              onUpdatePrayerAlert(prayer, { enabled: e.target.checked })
                            }
                            className="rounded accent-emerald-500 w-3.5 h-3.5 cursor-pointer flex-shrink-0"
                            title={`Aktifkan alarm ${PRAYER_DISPLAY_NAMES[prayer]}`}
                          />

                          <span className="text-[11px] font-bold text-stone-200 w-16 truncate flex-shrink-0">
                            {prayer === 'sunrise' ? 'Syuruq' : PRAYER_DISPLAY_NAMES[prayer]}
                          </span>

                          <select
                            value={selectVal}
                            onChange={(e) => handleSelectChangeForPrayer(prayer, e.target.value)}
                            disabled={!cfg.enabled}
                            className="flex-1 min-w-0 bg-stone-950 border border-stone-700/80 rounded-lg px-1.5 py-1 text-[10px] text-emerald-200 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
                          >
                            <option value="adzan_default">
                              {defaultOverrideAudio
                                ? `Adzan Default (${defaultOverrideAudio.name.slice(0, 18)})`
                                : 'Adzan Default (Bawaan)'}
                            </option>
                            <option value="adzan_melodic">Adzan Melodik (Sintetis)</option>
                            <option value="bedug_takbir">Bedug Nusantara</option>
                            <option value="adzan_short">Adzan Pendek (4s)</option>
                            <option value="soft_chime">Notifikasi Halus</option>
                            {customAudios.length > 0 && (
                              <optgroup label="File Audio Kustom Saya">
                                {customAudios.map((a) => (
                                  <option key={a.id} value={`custom:${a.id}`}>
                                    🎧 {a.name}
                                  </option>
                                ))}
                              </optgroup>
                            )}
                          </select>

                          <button
                            onClick={() =>
                              handleTestSound(
                                cfg.soundType,
                                cfg.customAudioId,
                                testKey,
                                `Adzan ${PRAYER_DISPLAY_NAMES[prayer]}`
                              )
                            }
                            className="p-1.5 rounded-lg bg-stone-800 hover:bg-emerald-900 text-emerald-300 flex-shrink-0"
                            title={`Tes suara ${PRAYER_DISPLAY_NAMES[prayer]}`}
                          >
                            {playingTestId === testKey ? (
                              <Square className="w-2.5 h-2.5 fill-current text-red-400" />
                            ) : (
                              <Play className="w-2.5 h-2.5 fill-current" />
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Volume Slider */}
              <div className="p-2.5 flex items-center justify-between gap-3">
                <span className="font-semibold text-stone-200 flex-shrink-0 flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  Volume ({Math.round(settings.volume * 100)}%)
                </span>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.volume}
                  onChange={(e) => onUpdateSettings({ volume: parseFloat(e.target.value) })}
                  className="w-full accent-emerald-500 cursor-pointer h-1.5"
                />
              </div>
            </div>
          </div>

          {/* GROUP 3: NOTIFIKASI BANNER, LAYAR KUNCI & SUARA */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
              Peringatan: Banner, Layar Kunci &amp; Suara
            </span>

            <div className="rounded-2xl bg-stone-950/80 border border-stone-800/80 overflow-hidden divide-y divide-stone-800/60">
              {/* Native Push / Lock Screen Permission Row */}
              <div className="p-2.5 flex items-center justify-between bg-emerald-950/25">
                <div className="flex items-center gap-2">
                  <Bell className="w-3.5 h-3.5 text-emerald-400" />
                  <div>
                    <span className="font-bold text-white block leading-tight">
                      Izin Notifikasi Perangkat
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Wajib aktif agar tampil di Banner &amp; Layar Kunci HP
                    </span>
                  </div>
                </div>
                {notificationStatus !== 'granted' ? (
                  <button
                    onClick={handleRequestNotification}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] flex-shrink-0"
                  >
                    Izinkan
                  </button>
                ) : (
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 flex-shrink-0">
                    <Check className="w-3 h-3" />
                    Aktif
                  </span>
                )}
              </div>

              {/* Banner Alert Toggle */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5 text-emerald-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Tampil di Banner Layar
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Banner mengambang untuk adzan, 7 menit sebelumnya &amp; amalan
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notificationBanner}
                  onChange={(e) => onUpdateSettings({ notificationBanner: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </label>

              {/* Lock Screen Notification Toggle */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-teal-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Tampil di Layar Kunci (Lock Screen)
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Notifikasi persisten &amp; kontrol audio di layar terkunci
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.lockScreenNotification}
                  onChange={(e) =>
                    onUpdateSettings({ lockScreenNotification: e.target.checked })
                  }
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </label>

              {/* Sound on Notification Toggle */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Suara Peringatan &amp; Adzan
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Bunyikan adzan / nada lembut saat peringatan masuk
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.soundOnReminder}
                  onChange={(e) => onUpdateSettings({ soundOnReminder: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </label>

              {/* Early Prayer Alert (7 Menit Sebelum Waktu Sholat) */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Peringatan 7 Menit Sebelum Sholat
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Waktu bersiap wudhu &amp; menyegerakan ke masjid
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.earlyPrayerReminder}
                  onChange={(e) => onUpdateSettings({ earlyPrayerReminder: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </label>

              {/* Early Islamic Event Alert (1 Hari Sebelum Hari Besar) */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  <div>
                    <span className="font-semibold text-stone-200 block leading-tight">
                      Peringatan H-1 Hari Besar Islam
                    </span>
                    <span className="text-[10px] text-stone-400 leading-none">
                      Pengingat 1 hari sebelum puasa sunnah &amp; hari raya
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.earlyEventReminder}
                  onChange={(e) => onUpdateSettings({ earlyEventReminder: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4 cursor-pointer"
                />
              </label>

              {/* Haptic Vibration */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-2">
                  <Vibrate className="w-3.5 h-3.5 text-teal-400" />
                  <span className="font-semibold text-stone-200">Getar Saat Peringatan &amp; Adzan</span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.vibrationEnabled}
                  onChange={(e) => onUpdateSettings({ vibrationEnabled: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4"
                />
              </label>

              {/* Test Banner + Lock Screen + Sound */}
              <div className="p-2.5 bg-stone-900/60">
                <button
                  onClick={async () => {
                    if (notificationStatus !== 'granted') {
                      const ok = await requestNotificationPermission();
                      setNotificationStatus(ok ? 'granted' : 'denied');
                    }
                    onTestAllNotifications();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>Uji Peringatan (Banner + Layar Kunci + Suara)</span>
                </button>
              </div>

              {/* Show Imsak & Sunrise */}
              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <span className="font-semibold text-stone-200 pl-5">Tampilkan Waktu Imsak</span>
                <input
                  type="checkbox"
                  checked={settings.showImsak}
                  onChange={(e) => onUpdateSettings({ showImsak: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4"
                />
              </label>

              <label className="p-2.5 flex items-center justify-between cursor-pointer">
                <span className="font-semibold text-stone-200 pl-5">Tampilkan Waktu Terbit (Syuruq)</span>
                <input
                  type="checkbox"
                  checked={settings.showSunrise}
                  onChange={(e) => onUpdateSettings({ showSunrise: e.target.checked })}
                  className="rounded accent-emerald-500 w-4 h-4"
                />
              </label>
            </div>
          </div>

          {/* GROUP 4: TENTANG elArjawy Sholat */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 px-1">
              Tentang &ldquo;elArjawy Sholat&rdquo;
            </span>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-950/80 via-stone-950/90 to-teal-950/70 border border-emerald-500/35 p-3.5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <img
                  src="/logo.png"
                  alt="elArjawy Sholat"
                  className="w-10 h-10 rounded-xl object-cover border border-amber-400/40 shadow-sm flex-shrink-0"
                />
                <div>
                  <h4 className="text-sm font-extrabold text-white leading-tight">
                    elArjawy Sholat
                  </h4>
                  <p className="text-[10px] text-emerald-300/85">
                    Jadwal Sholat • Metode Mesir • Madzhab Syafi&apos;i
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-black/35 border border-emerald-800/40 p-3 flex items-start gap-2">
                <Heart className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] text-stone-200 leading-relaxed">
                  Jika aplikasi ini membawa manfaat bagi Anda, kami tidak mengharapkan imbalan apa pun. Cukup doakan kami dalam kebaikan, serta mohon hadiah bacaan surah Al-Fatihah untuk kami sekeluarga. Semoga Allah membalas dengan keberkahan untuk kita semua.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
  );

  if (inline) {
    return innerContent;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
      {innerContent}
    </div>
  );
};
