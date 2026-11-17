/**
 * IndexedDB Storage Manager for Custom Adzan Audio Files
 * Supports storing multiple large audio files (MP3, WAV, M4A, MPEG, OGG)
 * without hitting localStorage 5MB quota limits.
 */

export interface CustomAudioFile {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl: string;
  createdAt: number;
}

const DB_NAME = 'demi_waktu_audio_db';
const DB_VERSION = 1;
const STORE_NAME = 'custom_audios';
const DEFAULT_OVERRIDE_KEY = 'demi_waktu_default_adzan_override_id';
const LEGACY_CUSTOM_KEY = 'demi_waktu_custom_adzan_audio';

function openAudioDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB tidak didukung oleh browser ini.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Gagal membuka database audio.'));
  });
}

export async function getAllCustomAudios(): Promise<CustomAudioFile[]> {
  try {
    const db = await openAudioDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = (req.result as CustomAudioFile[]) || [];
        list.sort((a, b) => b.createdAt - a.createdAt);
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  } catch (e) {
    console.warn('Could not read custom audios from IndexedDB:', e);
    return [];
  }
}

export async function saveCustomAudioRecord(record: CustomAudioFile): Promise<CustomAudioFile> {
  const db = await openAudioDB();
  return await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.put(record);
    req.onsuccess = () => resolve(record);
    req.onerror = () => reject(req.error);
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Format file audio tidak valid.'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('Gagal membaca file audio.'));
    reader.readAsDataURL(file);
  });
}

export async function createCustomAudioFromFile(file: File): Promise<CustomAudioFile> {
  const dataUrl = await readFileAsDataUrl(file);
  const record: CustomAudioFile = {
    id: `audio_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: file.name,
    mimeType: file.type || 'audio/mpeg',
    size: file.size,
    dataUrl,
    createdAt: Date.now(),
  };
  return await saveCustomAudioRecord(record);
}

export async function deleteCustomAudioRecord(id: string): Promise<void> {
  const db = await openAudioDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const req = store.delete(id);
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });

  if (getDefaultOverrideId() === id) {
    setDefaultOverrideId(null);
  }
}

export function getDefaultOverrideId(): string | null {
  try {
    return localStorage.getItem(DEFAULT_OVERRIDE_KEY);
  } catch {
    return null;
  }
}

export function setDefaultOverrideId(id: string | null): void {
  try {
    if (id) {
      localStorage.setItem(DEFAULT_OVERRIDE_KEY, id);
    } else {
      localStorage.removeItem(DEFAULT_OVERRIDE_KEY);
    }
  } catch {}
}

/**
 * Migrates legacy single custom audio in localStorage to IndexedDB
 */
export async function migrateLegacyCustomAudio(): Promise<CustomAudioFile | null> {
  try {
    const legacyData = localStorage.getItem(LEGACY_CUSTOM_KEY);
    if (!legacyData) return null;

    const legacyName = localStorage.getItem(LEGACY_CUSTOM_KEY + '_name') || 'Adzan Kustom Tersimpan.mp3';
    const record: CustomAudioFile = {
      id: 'audio_legacy_migrated',
      name: legacyName,
      mimeType: 'audio/mpeg',
      size: Math.round((legacyData.length * 3) / 4),
      dataUrl: legacyData,
      createdAt: Date.now(),
    };
    await saveCustomAudioRecord(record);
    localStorage.removeItem(LEGACY_CUSTOM_KEY);
    localStorage.removeItem(LEGACY_CUSTOM_KEY + '_name');
    return record;
  } catch (e) {
    console.warn('Legacy custom audio migration skipped:', e);
    return null;
  }
}

export function formatAudioSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
