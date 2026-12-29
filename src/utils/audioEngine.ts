/**
 * Audio Engine for "elArjawy Sholat"
 * Supports:
 * - Default recorded Adzan (or user-uploaded custom replacement for the Default Adzan)
 * - Per-prayer custom uploaded audio files stored reliably in IndexedDB
 * - Web Audio API procedural synthesis fallbacks & alert chimes
 * - Lock-screen Media Session metadata & controls while Adzan plays
 */

import {
  CustomAudioFile,
  getAllCustomAudios,
  createCustomAudioFromFile,
  deleteCustomAudioRecord,
  getDefaultOverrideId,
  setDefaultOverrideId as persistDefaultOverrideId,
  migrateLegacyCustomAudio,
  normalizeAudioDataUrl,
} from './audioStorage';

export const DEFAULT_ADZAN_AUDIO_PATH = '/assets/aistudio/WhatsApp_Audio_2026-10-27_at_16.01.07_7b041e01.mpeg';
export const CUSTOM_ADZAN_STORAGE_KEY = 'demi_waktu_custom_adzan_audio';

export type AdzanSoundType =
  | 'adzan_default'
  | 'adzan_custom'
  | 'adzan_melodic'
  | 'bedug_takbir'
  | 'adzan_short'
  | 'soft_chime';

export interface PlaySoundOptions {
  customAudioId?: string;
  previewVolume?: number;
  metadata?: {
    title: string;
    subtitle?: string;
  };
  vibrate?: boolean;
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private activeNodes: { stop?: () => void; disconnect?: () => void }[] = [];
  private currentVolume: number = 0.85;
  private unlocked: boolean = false;
  private currentAudioEl: HTMLAudioElement | null = null;
  private currentObjectUrl: string | null = null;
  private playToken: number = 0;
  private customAudios: CustomAudioFile[] = [];
  private defaultOverrideId: string | null = null;
  private listeners: Set<() => void> = new Set();
  private initializedPromise: Promise<void> | null = null;
  private activeTimeouts: number[] = [];

  constructor() {
    this.defaultOverrideId = getDefaultOverrideId();
    this.initializedPromise = this.initStorage();
  }

  private async initStorage() {
    if (typeof window === 'undefined') return;
    try {
      await migrateLegacyCustomAudio();
      this.customAudios = await getAllCustomAudios();
      this.defaultOverrideId = getDefaultOverrideId();
      // Clear stale override ID if file no longer exists
      if (
        this.defaultOverrideId &&
        !this.customAudios.some((a) => a.id === this.defaultOverrideId)
      ) {
        this.defaultOverrideId = null;
        persistDefaultOverrideId(null);
      }
      this.notifyListeners();
    } catch (e) {
      console.warn('AudioEngine storage init failed:', e);
    }
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((cb) => {
      try {
        cb();
      } catch {}
    });
  }

  public async ensureInitialized(): Promise<void> {
    if (this.initializedPromise) {
      await this.initializedPromise;
    }
  }

  public async refreshCustomAudios(): Promise<CustomAudioFile[]> {
    this.customAudios = await getAllCustomAudios();
    this.notifyListeners();
    return this.customAudios;
  }

  public getCustomAudios(): CustomAudioFile[] {
    return this.customAudios;
  }

  public getCustomAudioById(id?: string | null): CustomAudioFile | undefined {
    if (!id) return undefined;
    return this.customAudios.find((a) => a.id === id);
  }

  public async addCustomAudio(file: File): Promise<CustomAudioFile> {
    await this.ensureInitialized();
    const saved = await createCustomAudioFromFile(file);
    this.customAudios = await getAllCustomAudios();
    this.notifyListeners();
    return saved;
  }

  public async removeCustomAudioById(id: string): Promise<void> {
    await deleteCustomAudioRecord(id);
    if (this.defaultOverrideId === id) {
      this.defaultOverrideId = null;
      persistDefaultOverrideId(null);
    }
    this.customAudios = await getAllCustomAudios();
    this.notifyListeners();
  }

  public setDefaultOverride(id: string | null) {
    this.defaultOverrideId = id;
    persistDefaultOverrideId(id);
    this.notifyListeners();
  }

  public getDefaultOverrideId(): string | null {
    return this.defaultOverrideId;
  }

  public getDefaultOverrideAudio(): CustomAudioFile | undefined {
    if (!this.defaultOverrideId) return undefined;
    return this.customAudios.find((a) => a.id === this.defaultOverrideId);
  }

  public hasCustomAudio(): boolean {
    return this.customAudios.length > 0;
  }

  public getCustomAudioName(id?: string): string | null {
    if (id) {
      return this.getCustomAudioById(id)?.name || null;
    }
    const override = this.getDefaultOverrideAudio();
    if (override) return override.name;
    return this.customAudios[0]?.name || null;
  }

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Unlock AudioContext on first user interaction (required by mobile browsers/Android WebView)
   */
  public unlockAudio() {
    if (this.unlocked) return;
    try {
      const ctx = this.getContext();
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      this.unlocked = true;
    } catch {
      // ignore
    }
  }

  public setVolume(vol: number) {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    if (this.currentAudioEl) {
      try {
        this.currentAudioEl.volume = this.currentVolume;
      } catch {}
    }
  }

  public getVolume(): number {
    return this.currentVolume;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  private setLockScreenMediaSession(title: string, subtitle?: string) {
    try {
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title,
          artist: subtitle || 'elArjawy Sholat — Pengingat Sholat',
          album: 'Adzan & Pengingat Ibadah',
          artwork: [
            { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          ],
        });
        navigator.mediaSession.playbackState = 'playing';
        navigator.mediaSession.setActionHandler('pause', () => this.stopAll());
        navigator.mediaSession.setActionHandler('stop', () => this.stopAll());
      }
    } catch {}
  }

  private clearLockScreenMediaSession() {
    try {
      if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none';
      }
    } catch {}
  }

  private revokeCurrentObjectUrl() {
    if (this.currentObjectUrl) {
      try {
        URL.revokeObjectURL(this.currentObjectUrl);
      } catch {}
      this.currentObjectUrl = null;
    }
  }

  public stopAll() {
    this.playToken += 1;
    this.isPlaying = false;
    this.clearLockScreenMediaSession();

    for (const tid of this.activeTimeouts) {
      clearTimeout(tid);
    }
    this.activeTimeouts = [];

    if (this.currentAudioEl) {
      try {
        this.currentAudioEl.pause();
        this.currentAudioEl.currentTime = 0;
        this.currentAudioEl.src = '';
        this.currentAudioEl = null;
      } catch {}
    }
    this.revokeCurrentObjectUrl();

    for (const node of this.activeNodes) {
      try {
        if (node.stop) node.stop();
        if (node.disconnect) node.disconnect();
      } catch {
        // ignore already stopped
      }
    }
    this.activeNodes = [];
  }

  /**
   * Play vibration feedback on supported Android / mobile devices
   */
  public triggerVibration(pattern: number[] = [300, 150, 400, 150, 600]) {
    try {
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(pattern);
      }
    } catch {}
  }

  /**
   * Play selected adzan/alert sound
   * - If type is 'adzan_default': plays custom override if user replaced default, else built-in DEFAULT_ADZAN_AUDIO_PATH.
   * - If type is 'adzan_custom': plays customAudioId if provided, else first uploaded custom audio, else default.
   */
  public async playSound(
    type: AdzanSoundType = 'adzan_default',
    onEnded?: () => void,
    options?: PlaySoundOptions
  ) {
    this.stopAll();
    const token = this.playToken;
    this.unlockAudio();
    await this.ensureInitialized();

    // Abort if stopped or superseded while waiting for IndexedDB initialization
    if (token !== this.playToken) return;

    const effectiveVolume =
      typeof options?.previewVolume === 'number'
        ? Math.max(0, Math.min(1, options.previewVolume))
        : this.currentVolume;

    this.isPlaying = true;
    if (options?.vibrate !== false) {
      this.triggerVibration();
    }

    const mediaTitle = options?.metadata?.title || 'Adzan elArjawy Sholat';
    const mediaSubtitle = options?.metadata?.subtitle || 'Waktu Sholat Telah Tiba';
    this.setLockScreenMediaSession(mediaTitle, mediaSubtitle);

    const handleComplete = () => {
      if (token !== this.playToken) return;
      this.revokeCurrentObjectUrl();
      this.clearLockScreenMediaSession();
      this.isPlaying = false;
      if (onEnded) onEnded();
    };

    const createSynthDestination = (): { ctx: AudioContext; gain: GainNode } | null => {
      try {
        const ctx = this.getContext();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(effectiveVolume, ctx.currentTime);
        masterGain.connect(ctx.destination);
        return { ctx, gain: masterGain };
      } catch {
        return null;
      }
    };

    switch (type) {
      case 'adzan_custom': {
        const targetCustom =
          (options?.customAudioId ? this.getCustomAudioById(options.customAudioId) : undefined) ||
          this.getDefaultOverrideAudio() ||
          this.customAudios[0];

        if (targetCustom?.dataUrl) {
          const normalized = normalizeAudioDataUrl(
            targetCustom.dataUrl,
            targetCustom.mimeType || 'audio/mpeg'
          );
          this.playAdzanAudioFile(
            normalized,
            effectiveVolume,
            handleComplete,
            token,
            targetCustom.mimeType
          );
        } else {
          this.playAdzanAudioFile(DEFAULT_ADZAN_AUDIO_PATH, effectiveVolume, handleComplete, token);
        }
        break;
      }
      case 'adzan_default': {
        const defaultOverride = this.getDefaultOverrideAudio();
        if (defaultOverride?.dataUrl) {
          const normalized = normalizeAudioDataUrl(
            defaultOverride.dataUrl,
            defaultOverride.mimeType || 'audio/mpeg'
          );
          this.playAdzanAudioFile(
            normalized,
            effectiveVolume,
            handleComplete,
            token,
            defaultOverride.mimeType
          );
        } else {
          this.playAdzanAudioFile(DEFAULT_ADZAN_AUDIO_PATH, effectiveVolume, handleComplete, token);
        }
        break;
      }
      case 'bedug_takbir': {
        const synth = createSynthDestination();
        if (synth) this.playBedugTakbir(synth.ctx, synth.gain, handleComplete);
        else handleComplete();
        break;
      }
      case 'adzan_short': {
        const synth = createSynthDestination();
        if (synth) this.playAdzanShort(synth.ctx, synth.gain, handleComplete);
        else handleComplete();
        break;
      }
      case 'soft_chime': {
        const synth = createSynthDestination();
        if (synth) this.playSoftChime(synth.ctx, synth.gain, handleComplete);
        else handleComplete();
        break;
      }
      case 'adzan_melodic':
      default: {
        const synth = createSynthDestination();
        if (synth) this.playAdzanMelodic(synth.ctx, synth.gain, handleComplete);
        else handleComplete();
        break;
      }
    }
  }

  /**
   * Convert base64 data URL into a Blob Object URL for reliable playback on Android WebView / mobile browsers.
   */
  private createPlayableUrl(url: string, fallbackMime = 'audio/mpeg'): string {
    if (!url.startsWith('data:')) return url;
    try {
      const commaIdx = url.indexOf(',');
      if (commaIdx === -1) return url;
      const meta = url.slice(5, commaIdx);
      const mimeMatch = meta.match(/^([^;]+)/);
      const mime =
        mimeMatch && mimeMatch[1].startsWith('audio/') ? mimeMatch[1] : fallbackMime;
      const b64 = url.slice(commaIdx + 1);
      const byteString = atob(b64);
      const bytes = new Uint8Array(byteString.length);
      for (let i = 0; i < byteString.length; i++) {
        bytes[i] = byteString.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mime });
      const objectUrl = URL.createObjectURL(blob);
      this.revokeCurrentObjectUrl();
      this.currentObjectUrl = objectUrl;
      return objectUrl;
    } catch {
      return url;
    }
  }

  /**
   * Plays an audio file (built-in MPEG or custom uploaded DataURL)
   * Features graceful fallback to melodic procedural synthesis if offline or blocked
   */
  private playAdzanAudioFile(
    url: string,
    volume: number,
    onEnded: () => void,
    token: number,
    mimeType?: string
  ) {
    const fallbackToSynth = () => {
      if (token !== this.playToken || !this.isPlaying) return;
      this.currentAudioEl = null;
      this.revokeCurrentObjectUrl();
      try {
        const ctx = this.getContext();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(volume, ctx.currentTime);
        masterGain.connect(ctx.destination);
        this.playAdzanMelodic(ctx, masterGain, onEnded);
      } catch {
        onEnded();
      }
    };

    try {
      const playableUrl = this.createPlayableUrl(url, mimeType || 'audio/mpeg');
      const audio = new Audio(playableUrl);
      this.currentAudioEl = audio;
      audio.volume = volume;
      audio.preload = 'auto';

      let isFinished = false;
      const finishPlayback = () => {
        if (isFinished || token !== this.playToken) return;
        isFinished = true;
        if (this.currentAudioEl === audio) {
          this.currentAudioEl = null;
        }
        this.revokeCurrentObjectUrl();
        this.isPlaying = false;
        this.clearLockScreenMediaSession();
        onEnded();
      };

      audio.onended = finishPlayback;
      audio.onerror = (e) => {
        console.warn('Audio element error, falling back to melodic synth:', e);
        if (this.isPlaying && this.currentAudioEl === audio && token === this.playToken) {
          fallbackToSynth();
        }
      };

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          console.warn('Audio play prevented by browser policy, falling back to WebAudio synth:', err);
          if (this.isPlaying && this.currentAudioEl === audio && token === this.playToken) {
            fallbackToSynth();
          }
        });
      }
    } catch (err) {
      console.warn('Failed to initialize Audio element, falling back to WebAudio:', err);
      fallbackToSynth();
    }
  }

  /**
   * Synthesize resonant traditional Mosque Bedug (Nusantara Drum)
   */
  private playBedugTakbir(ctx: AudioContext, destination: GainNode, onEnded?: () => void) {
    const startTime = ctx.currentTime;
    const strikeTimes = [0, 0.6, 1.2, 1.7, 2.3, 2.7, 3.1, 3.8, 4.4, 5.0, 5.6];

    strikeTimes.forEach((t) => {
      const strikeStart = startTime + t;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      osc.frequency.setValueAtTime(95, strikeStart);
      osc.frequency.exponentialRampToValueAtTime(42, strikeStart + 0.09);

      gain.gain.setValueAtTime(0, strikeStart);
      gain.gain.linearRampToValueAtTime(0.85, strikeStart + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, strikeStart + 0.55);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, strikeStart);

      osc.connect(gain);
      gain.connect(filter);
      filter.connect(destination);

      osc.start(strikeStart);
      osc.stop(strikeStart + 0.6);
      this.activeNodes.push(osc, gain, filter);
    });

    const totalDuration = 6.2;
    const tid = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (onEnded) onEnded();
      }
    }, totalDuration * 1000);
    this.activeTimeouts.push(tid);
  }

  /**
   * Melodic Adzan synthesis (Bayati/Hijaz vocal overtones & microtonal inflections)
   */
  private playAdzanMelodic(ctx: AudioContext, destination: GainNode, onEnded?: () => void) {
    const startTime = ctx.currentTime + 0.1;

    const melody: { f: number; dur: number; bendTo?: number }[] = [
      { f: 293.66, dur: 0.9, bendTo: 311.13 },
      { f: 369.99, dur: 1.2, bendTo: 392.00 },
      { f: 440.00, dur: 1.5, bendTo: 415.30 },
      { f: 369.99, dur: 1.8, bendTo: 293.66 },
      { f: 0, dur: 0.5 },
      { f: 293.66, dur: 0.8, bendTo: 329.63 },
      { f: 369.99, dur: 1.1, bendTo: 392.00 },
      { f: 440.00, dur: 1.6, bendTo: 466.16 },
      { f: 392.00, dur: 1.2, bendTo: 369.99 },
      { f: 293.66, dur: 2.2, bendTo: 293.66 },
      { f: 0, dur: 0.6 },
      { f: 369.99, dur: 1.2, bendTo: 392.00 },
      { f: 440.00, dur: 1.4, bendTo: 466.16 },
      { f: 440.00, dur: 1.2, bendTo: 392.00 },
      { f: 369.99, dur: 1.5, bendTo: 311.13 },
      { f: 293.66, dur: 2.8, bendTo: 293.66 },
    ];

    let currentT = startTime;

    melody.forEach((note) => {
      if (note.f > 0) {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const subOsc = ctx.createOscillator();

        const noteGain = ctx.createGain();
        const formantFilter = ctx.createBiquadFilter();

        osc1.type = 'sawtooth';
        osc2.type = 'triangle';
        subOsc.type = 'sine';

        osc1.frequency.setValueAtTime(note.f, currentT);
        osc2.frequency.setValueAtTime(note.f * 1.002, currentT);
        subOsc.frequency.setValueAtTime(note.f / 2, currentT);

        if (note.bendTo) {
          osc1.frequency.linearRampToValueAtTime(note.bendTo, currentT + note.dur * 0.75);
          osc2.frequency.linearRampToValueAtTime(note.bendTo * 1.002, currentT + note.dur * 0.75);
        }

        formantFilter.type = 'bandpass';
        formantFilter.frequency.setValueAtTime(750, currentT);
        formantFilter.Q.setValueAtTime(3.5, currentT);

        noteGain.gain.setValueAtTime(0, currentT);
        noteGain.gain.linearRampToValueAtTime(0.5, currentT + 0.12);
        noteGain.gain.setValueAtTime(0.45, currentT + note.dur - 0.15);
        noteGain.gain.linearRampToValueAtTime(0.001, currentT + note.dur);

        osc1.connect(formantFilter);
        osc2.connect(formantFilter);
        subOsc.connect(noteGain);
        formantFilter.connect(noteGain);
        noteGain.connect(destination);

        osc1.start(currentT);
        osc2.start(currentT);
        subOsc.start(currentT);

        const stopT = currentT + note.dur;
        osc1.stop(stopT);
        osc2.stop(stopT);
        subOsc.stop(stopT);

        this.activeNodes.push(osc1, osc2, subOsc, noteGain, formantFilter);
      }
      currentT += note.dur;
    });

    const totalSeconds = currentT - startTime + 0.5;
    const tid = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (onEnded) onEnded();
      }
    }, totalSeconds * 1000);
    this.activeTimeouts.push(tid);
  }

  /**
   * Short 4-second Takbir Call
   */
  private playAdzanShort(ctx: AudioContext, destination: GainNode, onEnded?: () => void) {
    const startTime = ctx.currentTime + 0.05;
    const notes = [
      { f: 293.66, dur: 0.7, bend: 329.63 },
      { f: 369.99, dur: 0.9, bend: 392.00 },
      { f: 440.00, dur: 1.1, bend: 415.30 },
      { f: 369.99, dur: 1.4, bend: 293.66 },
    ];

    let t = startTime;
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, t);
      osc.frequency.linearRampToValueAtTime(n.bend, t + n.dur * 0.8);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.6, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + n.dur);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(t);
      osc.stop(t + n.dur);
      this.activeNodes.push(osc, gain);
      t += n.dur;
    });

    const tid = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (onEnded) onEnded();
      }
    }, (t - startTime + 0.3) * 1000);
    this.activeTimeouts.push(tid);
  }

  /**
   * Soft Chime (Gentle Bell/Kalimba for early reminders & habits)
   */
  private playSoftChime(ctx: AudioContext, destination: GainNode, onEnded?: () => void) {
    const startTime = ctx.currentTime + 0.05;
    const chords = [523.25, 659.25, 783.99, 1046.5];

    chords.forEach((freq, idx) => {
      const t = startTime + idx * 0.22;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.45, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);

      osc.connect(gain);
      gain.connect(destination);

      osc.start(t);
      osc.stop(t + 1.7);
      this.activeNodes.push(osc, gain);
    });

    const tid = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        if (onEnded) onEnded();
      }
    }, 2800);
    this.activeTimeouts.push(tid);
  }
}

export const audioEngine = new AudioEngine();
