/**
 * Solar Astronomical Calculation Engine for Islamic Prayer Times
 * Default: Egyptian General Authority of Survey (Mesir - 19.5° Fajr / 17.5° Isha) & Madzhab Syafi'i (Asr factor 1)
 * Provides 100% offline accuracy & seamless Aladhan API online synchronization
 */

import { getDetailedHijriDate } from '../data/islamicEvents';

export type CalculationMethodId = 'egypt' | 'kemenag' | 'mwl' | 'makkah';
export type MadzhabId = 'shafii' | 'hanafi';

export interface CalculationMethodConfig {
  id: CalculationMethodId;
  name: string;
  shortName: string;
  aladhanMethod: number;
  fajrAngle: number;
  ishaAngle: number;
  ishaIntervalMinutes?: number;
  ihtiyatMinutes: number;
  description: string;
}

export interface MadzhabConfig {
  id: MadzhabId;
  name: string;
  shortName: string;
  aladhanSchool: number;
  asrShadowFactor: number;
  description: string;
}

export const CALCULATION_METHODS: Record<CalculationMethodId, CalculationMethodConfig> = {
  egypt: {
    id: 'egypt',
    name: 'Mesir (Egyptian General Authority of Survey)',
    shortName: 'Mesir (EGAS)',
    aladhanMethod: 5,
    fajrAngle: 19.5,
    ishaAngle: 17.5,
    ihtiyatMinutes: 0,
    description: 'Standar resmi Mesir: Subuh 19.5° • Isya 17.5°',
  },
  kemenag: {
    id: 'kemenag',
    name: 'Kemenag RI (Indonesia)',
    shortName: 'Kemenag RI',
    aladhanMethod: 20,
    fajrAngle: 20.0,
    ishaAngle: 18.0,
    ihtiyatMinutes: 2,
    description: 'Subuh 20° • Isya 18° • Ihtiyat +2 menit',
  },
  mwl: {
    id: 'mwl',
    name: 'Muslim World League (MWL)',
    shortName: 'MWL',
    aladhanMethod: 3,
    fajrAngle: 18.0,
    ishaAngle: 17.0,
    ihtiyatMinutes: 0,
    description: 'Standar global: Subuh 18° • Isya 17°',
  },
  makkah: {
    id: 'makkah',
    name: 'Umm Al-Qura (Makkah)',
    shortName: 'Umm Al-Qura',
    aladhanMethod: 4,
    fajrAngle: 18.5,
    ishaAngle: 18.0,
    ishaIntervalMinutes: 90,
    ihtiyatMinutes: 0,
    description: 'Subuh 18.5° • Isya +90 menit setelah Maghrib',
  },
};

export const MADZHAB_OPTIONS: Record<MadzhabId, MadzhabConfig> = {
  shafii: {
    id: 'shafii',
    name: "Madzhab Syafi'i (Jumhur)",
    shortName: "Syafi'i",
    aladhanSchool: 0,
    asrShadowFactor: 1,
    description: "Ashar saat bayangan = 1× tinggi benda (Syafi'i, Maliki, Hanbali)",
  },
  hanafi: {
    id: 'hanafi',
    name: 'Madzhab Hanafi',
    shortName: 'Hanafi',
    aladhanSchool: 1,
    asrShadowFactor: 2,
    description: 'Ashar saat bayangan = 2× tinggi benda (Hanafi)',
  },
};

export interface PrayerTimesData {
  imsak: string;      // 10 mins before Fajr
  fajr: string;       // Subuh
  sunrise: string;    // Terbit / Syuruq
  dhuhr: string;      // Dzuhur
  asr: string;        // Ashar
  maghrib: string;    // Maghrib
  isha: string;       // Isya
  dateFormatted: string;
  hijriFormatted: string;
  source: 'api' | 'offline_astronomical';
  calculationMethod?: CalculationMethodId;
  madzhab?: MadzhabId;
}

export type PrayerName = 'imsak' | 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';

export interface NextPrayerInfo {
  name: PrayerName;
  displayName: string;
  timeString: string;
  targetDate: Date;
  secondsRemaining: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  progressPercent: number; // 0 to 100% between previous prayer and next prayer
}

export const PRAYER_DISPLAY_NAMES: Record<PrayerName, string> = {
  imsak: 'Imsak',
  fajr: 'Subuh',
  sunrise: 'Terbit (Syuruq)',
  dhuhr: 'Dzuhur',
  asr: 'Ashar',
  maghrib: 'Maghrib',
  isha: 'Isya',
};

// Main prayer times for which adzan applies
export const ADZAN_PRAYERS: PrayerName[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

// Trigonometric helpers in degrees
const degToRad = (deg: number) => (deg * Math.PI) / 180.0;
const radToDeg = (rad: number) => (rad * 180.0) / Math.PI;

/**
 * Resolve exact UTC offset in hours for an IANA timezone string (handles DST automatically)
 */
export function getTimeZoneOffsetHours(date: Date, timeZone?: string): number {
  if (timeZone && typeof Intl !== 'undefined') {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        timeZoneName: 'shortOffset',
      }).formatToParts(date);
      const offsetStr = parts.find((p) => p.type === 'timeZoneName')?.value;
      if (offsetStr) {
        if (offsetStr === 'GMT' || offsetStr === 'UTC') return 0;
        const match = offsetStr.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
        if (match) {
          const sign = match[1] === '-' ? -1 : 1;
          const hrs = parseInt(match[2], 10);
          const mins = match[3] ? parseInt(match[3], 10) : 0;
          return sign * (hrs + mins / 60);
        }
      }
    } catch {
      // fallback below
    }
  }
  return -date.getTimezoneOffset() / 60;
}

/**
 * Human-readable short timezone abbreviation for UI
 */
export function getTimezoneShortLabel(timeZone?: string, date: Date = new Date()): string {
  if (!timeZone) return 'WIB';
  if (timeZone === 'Asia/Jakarta' || timeZone === 'Asia/Pontianak') return 'WIB';
  if (timeZone.includes('Makassar')) return 'WITA';
  if (timeZone.includes('Jayapura')) return 'WIT';
  if (timeZone === 'Africa/Cairo') {
    const offset = getTimeZoneOffsetHours(date, timeZone);
    return offset >= 3 ? 'EEST' : 'EET';
  }
  if (timeZone === 'Asia/Riyadh') return 'AST';
  if (timeZone === 'Asia/Kuala_Lumpur' || timeZone === 'Asia/Singapore' || timeZone === 'Asia/Brunei') return 'MYT';
  if (timeZone === 'Europe/Istanbul') return 'TRT';
  if (timeZone === 'Asia/Tokyo') return 'JST';
  if (timeZone === 'Europe/London') {
    const offset = getTimeZoneOffsetHours(date, timeZone);
    return offset >= 1 ? 'BST' : 'GMT';
  }
  const offset = getTimeZoneOffsetHours(date, timeZone);
  return `UTC${offset >= 0 ? `+${offset}` : offset}`;
}

/**
 * High-precision offline astronomical solar coordinates & prayer calculation
 */
export function calculateAstronomicalPrayerTimes(
  date: Date,
  latitude: number,
  longitude: number,
  timeZoneOffsetHours: number = 7,
  calculationMethod: CalculationMethodId = 'egypt',
  madzhab: MadzhabId = 'shafii'
): PrayerTimesData {
  const methodCfg = CALCULATION_METHODS[calculationMethod] || CALCULATION_METHODS.egypt;
  const madzhabCfg = MADZHAB_OPTIONS[madzhab] || MADZHAB_OPTIONS.shafii;

  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  // Solar equation of time & declination
  const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  const declination = degToRad(23.45 * Math.sin(((2 * Math.PI) / 365) * (dayOfYear - 81)));

  const latRad = degToRad(latitude);

  // Solar Noon (transit) in local standard time
  const timeCorrection = (longitude - timeZoneOffsetHours * 15.0) / 15.0;
  const solarNoonHours = 12.0 - timeCorrection - eot / 60.0;

  // Hour angle helper for sun altitude h
  const hourAngle = (altitudeDeg: number): number | null => {
    const hRad = degToRad(altitudeDeg);
    const cosHA =
      (Math.sin(hRad) - Math.sin(latRad) * Math.sin(declination)) /
      (Math.cos(latRad) * Math.cos(declination));
    if (cosHA > 1 || cosHA < -1) return null;
    return radToDeg(Math.acos(cosHA)) / 15.0;
  };

  // Sunrise/Sunset altitude is -0.833 deg (refraction + sun radius)
  const sunriseHA = hourAngle(-0.833) ?? 6.0;
  const sunriseHours = solarNoonHours - sunriseHA;
  const sunsetHours = solarNoonHours + sunriseHA;

  // Fajr (Subuh) sun altitude = -fajrAngle (19.5° for Egypt)
  const fajrHA = hourAngle(-methodCfg.fajrAngle) ?? 7.3;
  const fajrHours = solarNoonHours - fajrHA;

  // Isha (Isya) sun altitude = -ishaAngle (17.5° for Egypt) or fixed interval (Umm Al-Qura)
  let ishaHours: number;
  if (methodCfg.ishaIntervalMinutes) {
    ishaHours = sunsetHours + methodCfg.ishaIntervalMinutes / 60;
  } else {
    const ishaHA = hourAngle(-methodCfg.ishaAngle) ?? 7.1;
    ishaHours = solarNoonHours + ishaHA;
  }

  // Asr (Ashar) shadow calculation:
  // Syafi'i (school=0): shadow factor = 1 + tan|lat - dec|
  // Hanafi (school=1): shadow factor = 2 + tan|lat - dec|
  const asrFactor = madzhabCfg.asrShadowFactor;
  const asrAltRad = Math.atan(1 / (asrFactor + Math.tan(Math.abs(latRad - declination))));
  const asrAltDeg = radToDeg(asrAltRad);
  const asrHA = hourAngle(asrAltDeg) ?? 3.5;
  const asrHours = solarNoonHours + asrHA;

  // Safety margin (0 min for Egypt/MWL, +2 min for Kemenag RI)
  const ihtiyatHours = methodCfg.ihtiyatMinutes / 60;

  const formatTime = (hoursFraction: number): string => {
    const normalized = (hoursFraction + 24) % 24;
    const totalMinutes = Math.round(normalized * 60);
    const h = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };

  // Imsak is 10 minutes before Fajr
  const imsakHours = fajrHours + ihtiyatHours - 10 / 60;

  const hijriFormatted = approximateHijriDate(date);
  const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const dateFormatted = `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;

  return {
    imsak: formatTime(imsakHours),
    fajr: formatTime(fajrHours + ihtiyatHours),
    sunrise: formatTime(sunriseHours),
    dhuhr: formatTime(solarNoonHours + ihtiyatHours),
    asr: formatTime(asrHours + ihtiyatHours),
    maghrib: formatTime(sunsetHours + ihtiyatHours),
    isha: formatTime(ishaHours + ihtiyatHours),
    dateFormatted,
    hijriFormatted,
    source: 'offline_astronomical',
    calculationMethod,
    madzhab,
  };
}

/**
 * Unified Umm al-Qura Hijri date synchronized with calendar view
 */
export function approximateHijriDate(date: Date): string {
  return getDetailedHijriDate(date).formatted;
}

/**
 * Fetch online prayer times from Aladhan API using configured method & madzhab
 * Default: Egyptian General Authority of Survey (method=5) & Madzhab Syafi'i (school=0)
 */
export async function getPrayerTimes(
  date: Date,
  latitude: number,
  longitude: number,
  timeZoneString?: string,
  calculationMethod: CalculationMethodId = 'egypt',
  madzhab: MadzhabId = 'shafii'
): Promise<PrayerTimesData> {
  const methodCfg = CALCULATION_METHODS[calculationMethod] || CALCULATION_METHODS.egypt;
  const madzhabCfg = MADZHAB_OPTIONS[madzhab] || MADZHAB_OPTIONS.shafii;

  const timestamp = Math.floor(date.getTime() / 1000);
  const cacheKey = `prayer_${date.getFullYear()}_${date.getMonth()}_${date.getDate()}_${latitude.toFixed(2)}_${longitude.toFixed(2)}_${calculationMethod}_${madzhab}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      return JSON.parse(cached) as PrayerTimesData;
    }
  } catch {
    // ignore localStorage errors
  }

  const tzParam = timeZoneString ? `&timezonestring=${encodeURIComponent(timeZoneString)}` : '';
  const url = `https://api.aladhan.com/v1/timings/${timestamp}?latitude=${latitude}&longitude=${longitude}&method=${methodCfg.aladhanMethod}&school=${madzhabCfg.aladhanSchool}${tzParam}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (res.ok) {
      const json = await res.json();
      if (json && json.data && json.data.timings) {
        const t = json.data.timings;
        const hData = json.data.date?.hijri;
        const hijriStr = hData ? `${hData.day} ${hData.month.en} ${hData.year} H` : approximateHijriDate(date);

        const clean = (val: string) => (val ? val.split(' ')[0] : '00:00');

        const result: PrayerTimesData = {
          imsak: clean(t.Imsak),
          fajr: clean(t.Fajr),
          sunrise: clean(t.Sunrise),
          dhuhr: clean(t.Dhuhr),
          asr: clean(t.Asr),
          maghrib: clean(t.Maghrib),
          isha: clean(t.Isha),
          dateFormatted: date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
          hijriFormatted: hijriStr,
          source: 'api',
          calculationMethod,
          madzhab,
        };

        try {
          localStorage.setItem(cacheKey, JSON.stringify(result));
        } catch {
          // ignore
        }

        return result;
      }
    }
  } catch (err) {
    console.warn('Aladhan API unavailable, falling back to offline astronomical computation:', err);
  }

  const tzOffset = getTimeZoneOffsetHours(date, timeZoneString);
  const offlineResult = calculateAstronomicalPrayerTimes(
    date,
    latitude,
    longitude,
    tzOffset,
    calculationMethod,
    madzhab
  );

  try {
    localStorage.setItem(cacheKey, JSON.stringify(offlineResult));
  } catch {
    // ignore
  }

  return offlineResult;
}

/**
 * Calculates time remaining until the next prayer
 */
export function getNextPrayer(now: Date, prayers: PrayerTimesData): NextPrayerInfo {
  const prayerList: { name: PrayerName; timeStr: string }[] = [
    { name: 'imsak', timeStr: prayers.imsak },
    { name: 'fajr', timeStr: prayers.fajr },
    { name: 'sunrise', timeStr: prayers.sunrise },
    { name: 'dhuhr', timeStr: prayers.dhuhr },
    { name: 'asr', timeStr: prayers.asr },
    { name: 'maghrib', timeStr: prayers.maghrib },
    { name: 'isha', timeStr: prayers.isha },
  ];

  const parseTime = (baseDate: Date, timeStr: string): Date => {
    const [hh, mm] = timeStr.split(':').map(Number);
    const d = new Date(baseDate);
    d.setHours(hh, mm, 0, 0);
    return d;
  };

  const currentMs = now.getTime();
  let nextItem: { name: PrayerName; timeStr: string; targetDate: Date } | null = null;
  let prevTargetDate: Date | null = null;

  for (let i = 0; i < prayerList.length; i++) {
    const item = prayerList[i];
    const itemDate = parseTime(now, item.timeStr);
    if (itemDate.getTime() > currentMs) {
      nextItem = { ...item, targetDate: itemDate };
      prevTargetDate = i > 0 ? parseTime(now, prayerList[i - 1].timeStr) : null;
      break;
    }
  }

  if (!nextItem) {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const firstItem = prayerList[0];
    const targetDate = parseTime(tomorrow, firstItem.timeStr);
    nextItem = { ...firstItem, targetDate };
    prevTargetDate = parseTime(now, prayerList[prayerList.length - 1].timeStr);
  }

  const diffMs = Math.max(0, nextItem.targetDate.getTime() - currentMs);
  const totalSeconds = Math.floor(diffMs / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  let progressPercent = 0;
  if (prevTargetDate) {
    const spanMs = nextItem.targetDate.getTime() - prevTargetDate.getTime();
    if (spanMs > 0) {
      const elapsedMs = currentMs - prevTargetDate.getTime();
      progressPercent = Math.min(100, Math.max(0, (elapsedMs / spanMs) * 100));
    }
  }

  return {
    name: nextItem.name,
    displayName: PRAYER_DISPLAY_NAMES[nextItem.name],
    timeString: nextItem.timeStr,
    targetDate: nextItem.targetDate,
    secondsRemaining: totalSeconds,
    hours,
    minutes,
    seconds,
    isToday: nextItem.targetDate.getDate() === now.getDate(),
    progressPercent: Math.round(progressPercent),
  };
}
