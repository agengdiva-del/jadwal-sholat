import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Moon,
  Award,
  Heart,
  CalendarDays,
  RotateCcw,
} from 'lucide-react';
import {
  HIJRI_MONTHS,
  MAJOR_ISLAMIC_EVENTS,
  getDetailedHijriDate,
  getUpcomingIslamicEvents,
  getHijriMonthDays,
  getGregorianMonthDays,
  UpcomingEventInfo,
} from '../data/islamicEvents';
import { IslamicStarPattern, RubElHizbIcon } from './IslamicOrnaments';

interface HijriCalendarViewProps {
  currentDate: Date;
}

type CalendarMode = 'hijri' | 'masehi';

const GREGORIAN_MONTHS_FULL = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const GREGORIAN_MONTHS_SHORT = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];
const DAY_LABELS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEKDAY_NAMES_FULL = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function isSameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatFullGregorianWithDay(date: Date): string {
  return `${WEEKDAY_NAMES_FULL[date.getDay()]}, ${date.getDate()} ${GREGORIAN_MONTHS_FULL[date.getMonth()]} ${date.getFullYear()} M`;
}

export const HijriCalendarView: React.FC<HijriCalendarViewProps> = ({ currentDate }) => {
  const hijriToday = useMemo(() => getDetailedHijriDate(currentDate), [
    currentDate.getFullYear(),
    currentDate.getMonth(),
    currentDate.getDate(),
  ]);

  const [calendarMode, setCalendarMode] = useState<CalendarMode>('hijri');

  // Navigation state for Hijri view (monthIndex + year)
  const [selectedHijriYear, setSelectedHijriYear] = useState<number>(hijriToday.year);
  const [selectedHijriMonthIndex, setSelectedHijriMonthIndex] = useState<number>(hijriToday.monthIndex);

  // Navigation state for Masehi view (monthIndex + year)
  const [selectedGregYear, setSelectedGregYear] = useState<number>(currentDate.getFullYear());
  const [selectedGregMonthIndex, setSelectedGregMonthIndex] = useState<number>(currentDate.getMonth());

  const [selectedDayDetails, setSelectedDayDetails] = useState<{
    hijriDay: number;
    hijriMonth: string;
    hijriYear: number;
    gregorianStr: string;
    event?: UpcomingEventInfo;
    isAyyamulBidh: boolean;
  } | null>(null);

  const upcomingEvents = useMemo(
    () => getUpcomingIslamicEvents(hijriToday, currentDate),
    [hijriToday, currentDate]
  );

  // Exact day cells for Hijri mode (aligned to true weekday columns)
  const hijriMonthCells = useMemo(
    () => getHijriMonthDays(selectedHijriYear, selectedHijriMonthIndex),
    [selectedHijriYear, selectedHijriMonthIndex]
  );

  // Exact day cells for Masehi mode (aligned to true weekday columns)
  const gregMonthCells = useMemo(
    () => getGregorianMonthDays(selectedGregYear, selectedGregMonthIndex),
    [selectedGregYear, selectedGregMonthIndex]
  );

  const isViewingTodayMonth =
    calendarMode === 'hijri'
      ? selectedHijriYear === hijriToday.year && selectedHijriMonthIndex === hijriToday.monthIndex
      : selectedGregYear === currentDate.getFullYear() &&
        selectedGregMonthIndex === currentDate.getMonth();

  const handlePrevMonth = () => {
    if (calendarMode === 'hijri') {
      if (selectedHijriMonthIndex === 0) {
        setSelectedHijriMonthIndex(11);
        setSelectedHijriYear((y) => y - 1);
      } else {
        setSelectedHijriMonthIndex((m) => m - 1);
      }
    } else {
      if (selectedGregMonthIndex === 0) {
        setSelectedGregMonthIndex(11);
        setSelectedGregYear((y) => y - 1);
      } else {
        setSelectedGregMonthIndex((m) => m - 1);
      }
    }
  };

  const handleNextMonth = () => {
    if (calendarMode === 'hijri') {
      if (selectedHijriMonthIndex === 11) {
        setSelectedHijriMonthIndex(0);
        setSelectedHijriYear((y) => y + 1);
      } else {
        setSelectedHijriMonthIndex((m) => m + 1);
      }
    } else {
      if (selectedGregMonthIndex === 11) {
        setSelectedGregMonthIndex(0);
        setSelectedGregYear((y) => y + 1);
      } else {
        setSelectedGregMonthIndex((m) => m + 1);
      }
    }
  };

  const handleJumpToday = () => {
    setSelectedHijriYear(hijriToday.year);
    setSelectedHijriMonthIndex(hijriToday.monthIndex);
    setSelectedGregYear(currentDate.getFullYear());
    setSelectedGregMonthIndex(currentDate.getMonth());
  };

  const handleSwitchMode = (mode: CalendarMode) => {
    setCalendarMode(mode);
    // Sync viewed month when switching modes if currently on today's month
    if (mode === 'masehi' && selectedHijriYear === hijriToday.year && selectedHijriMonthIndex === hijriToday.monthIndex) {
      setSelectedGregYear(currentDate.getFullYear());
      setSelectedGregMonthIndex(currentDate.getMonth());
    } else if (mode === 'hijri' && selectedGregYear === currentDate.getFullYear() && selectedGregMonthIndex === currentDate.getMonth()) {
      setSelectedHijriYear(hijriToday.year);
      setSelectedHijriMonthIndex(hijriToday.monthIndex);
    }
  };

  // Compute span label for corresponding other calendar in current month view
  const monthSubLabel = useMemo(() => {
    if (calendarMode === 'hijri' && hijriMonthCells.length > 0) {
      const firstG = hijriMonthCells[0].gregorianDate;
      const lastG = hijriMonthCells[hijriMonthCells.length - 1].gregorianDate;
      if (firstG.getMonth() === lastG.getMonth()) {
        return `${GREGORIAN_MONTHS_SHORT[firstG.getMonth()]} ${firstG.getFullYear()} M`;
      }
      if (firstG.getFullYear() === lastG.getFullYear()) {
        return `${GREGORIAN_MONTHS_SHORT[firstG.getMonth()]} – ${GREGORIAN_MONTHS_SHORT[lastG.getMonth()]} ${firstG.getFullYear()} M`;
      }
      return `${GREGORIAN_MONTHS_SHORT[firstG.getMonth()]} ${firstG.getFullYear()} – ${GREGORIAN_MONTHS_SHORT[lastG.getMonth()]} ${lastG.getFullYear()} M`;
    }
    if (calendarMode === 'masehi' && gregMonthCells.length > 0) {
      const firstH = gregMonthCells[0].hijri;
      const lastH = gregMonthCells[gregMonthCells.length - 1].hijri;
      if (firstH.monthIndex === lastH.monthIndex) {
        return `${firstH.monthName} ${firstH.year} H`;
      }
      if (firstH.year === lastH.year) {
        return `${firstH.monthName} – ${lastH.monthName} ${firstH.year} H`;
      }
      return `${firstH.monthName} ${firstH.year} – ${lastH.monthName} ${lastH.year} H`;
    }
    return '';
  }, [calendarMode, hijriMonthCells, gregMonthCells]);

  const leadingEmptyCount =
    calendarMode === 'hijri'
      ? hijriMonthCells[0]?.weekday ?? 0
      : gregMonthCells[0]?.weekday ?? 0;

  const currentHijriMonthObj = HIJRI_MONTHS[selectedHijriMonthIndex];
  const gregorianTodayFullStr = formatFullGregorianWithDay(currentDate);

  return (
    <div className="space-y-2 max-w-md mx-auto">
      {/* 1. SLIM DUAL DATE HEADER */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-stone-900 border border-emerald-500/50 p-3 shadow-md text-white">
        <IslamicStarPattern opacity={0.06} />

        <div className="relative z-10 space-y-2">
          {/* Today's synchronized Hijri + Day/Masehi date */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white leading-tight">
                <Moon className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                <span className="truncate">
                  {hijriToday.day} {hijriToday.monthName} {hijriToday.year} H
                </span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-emerald-300/85 mt-0.5 font-medium">
                <CalendarDays className="w-2.5 h-2.5 text-emerald-400 flex-shrink-0" />
                <span className="truncate">{gregorianTodayFullStr}</span>
              </div>
            </div>

            {/* Mode Switcher: Hijriyah | Masehi */}
            <div className="flex items-center bg-black/55 p-0.5 rounded-xl border border-emerald-800/60 flex-shrink-0 text-[10px] font-bold">
              <button
                onClick={() => handleSwitchMode('hijri')}
                className={`px-2 py-1 rounded-lg transition ${
                  calendarMode === 'hijri'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Hijriyah
              </button>
              <button
                onClick={() => handleSwitchMode('masehi')}
                className={`px-2 py-1 rounded-lg transition ${
                  calendarMode === 'masehi'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Masehi
              </button>
            </div>
          </div>

          {/* Month & Year Navigation Bar */}
          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-emerald-900/50">
            <button
              onClick={handlePrevMonth}
              className="p-1 rounded-lg bg-black/45 border border-emerald-800/50 text-stone-300 hover:text-white transition active:scale-95"
              title="Bulan Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="text-center min-w-0 flex-1">
              <div className="flex items-center justify-center gap-1.5">
                <span className="text-xs font-extrabold text-white truncate">
                  {calendarMode === 'hijri'
                    ? `${currentHijriMonthObj.name} ${selectedHijriYear} H`
                    : `${GREGORIAN_MONTHS_FULL[selectedGregMonthIndex]} ${selectedGregYear} M`}
                </span>
                {!isViewingTodayMonth && (
                  <button
                    onClick={handleJumpToday}
                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-300 text-[9px] font-bold transition active:scale-95"
                    title="Kembali ke Bulan Ini"
                  >
                    <RotateCcw className="w-2.5 h-2.5" />
                    <span>Hari Ini</span>
                  </button>
                )}
              </div>
              {monthSubLabel && (
                <span className="text-[10px] text-emerald-300/80 block leading-tight">
                  {monthSubLabel}
                </span>
              )}
            </div>

            <button
              onClick={handleNextMonth}
              className="p-1 rounded-lg bg-black/45 border border-emerald-800/50 text-stone-300 hover:text-white transition active:scale-95"
              title="Bulan Berikutnya"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. GRID KALENDER PADAT (100% SINGKRON HARI & TANGGAL) */}
      <div className="rounded-2xl bg-stone-900/80 border border-stone-800/90 p-2.5 shadow-md">
        {/* Day of Week Labels (Min..Sab matching Date.getDay() 0..6) */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1">
          {DAY_LABELS.map((lbl, i) => (
            <span
              key={lbl}
              className={`text-[9px] font-bold uppercase tracking-tight ${
                i === 0 ? 'text-rose-400' : i === 5 ? 'text-emerald-400' : 'text-stone-400'
              }`}
            >
              {lbl}
            </span>
          ))}
        </div>

        {/* Aligned Day Cells Grid */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {/* Leading empty slots so Day 1 sits on its true weekday column */}
          {Array.from({ length: leadingEmptyCount }).map((_, emptyIdx) => (
            <div key={`empty-${emptyIdx}`} className="h-11 rounded-lg bg-stone-950/20" />
          ))}

          {calendarMode === 'hijri'
            ? hijriMonthCells.map((cell) => {
                const isToday = isSameCalendarDay(cell.gregorianDate, currentDate);
                const isAyyamulBidh =
                  cell.hijriDay === 13 || cell.hijriDay === 14 || cell.hijriDay === 15;
                const gregDayNum = cell.gregorianDate.getDate();
                const gregMonthName = GREGORIAN_MONTHS_SHORT[cell.gregorianDate.getMonth()];
                const isSunday = cell.weekday === 0;
                const isFriday = cell.weekday === 5;

                const dayEvent = MAJOR_ISLAMIC_EVENTS.find(
                  (e) => e.hijriMonthIndex === selectedHijriMonthIndex && e.hijriDay === cell.hijriDay
                );

                return (
                  <button
                    key={cell.hijriDay}
                    onClick={() =>
                      setSelectedDayDetails({
                        hijriDay: cell.hijriDay,
                        hijriMonth: currentHijriMonthObj.name,
                        hijriYear: selectedHijriYear,
                        gregorianStr: formatFullGregorianWithDay(cell.gregorianDate),
                        event: dayEvent
                          ? {
                              ...dayEvent,
                              daysLeft: 0,
                              isToday,
                              isTomorrow: false,
                              gregorianDate: cell.gregorianDate,
                            }
                          : undefined,
                        isAyyamulBidh,
                      })
                    }
                    className={`relative py-1 px-0.5 rounded-lg flex flex-col items-center justify-center h-11 transition active:scale-95 border ${
                      isToday
                        ? 'bg-gradient-to-b from-emerald-500 to-teal-700 border-emerald-300 text-white font-extrabold shadow-sm ring-1 ring-emerald-300'
                        : isAyyamulBidh
                        ? 'bg-teal-950/70 border-teal-500/50 text-teal-200'
                        : dayEvent
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                        : 'bg-stone-950/50 border-stone-800/80 text-stone-300 hover:bg-stone-800/50'
                    }`}
                  >
                    {/* Top: Hijri Day Number */}
                    <span
                      className={`text-[11px] font-bold font-mono leading-none ${
                        isToday
                          ? 'text-white'
                          : isSunday
                          ? 'text-rose-300'
                          : isFriday
                          ? 'text-emerald-300'
                          : 'text-stone-100'
                      }`}
                    >
                      {cell.hijriDay}
                    </span>

                    {/* Dot indicator */}
                    <div className="h-1 flex items-center justify-center my-0.5">
                      {isToday ? (
                        <span className="w-1 h-1 rounded-full bg-white" />
                      ) : dayEvent ? (
                        <span className="w-1 h-1 rounded-full bg-amber-400" />
                      ) : isAyyamulBidh ? (
                        <span className="w-1 h-1 rounded-full bg-teal-400" />
                      ) : null}
                    </div>

                    {/* Bottom: Exact Masehi Date & Month */}
                    <span
                      className={`text-[8px] font-mono leading-none ${
                        isToday ? 'text-emerald-100 font-bold' : 'text-stone-400'
                      }`}
                    >
                      {gregDayNum} {gregMonthName}
                    </span>
                  </button>
                );
              })
            : gregMonthCells.map((cell) => {
                const isToday = isSameCalendarDay(cell.gregorianDate, currentDate);
                const isAyyamulBidh =
                  cell.hijri.day === 13 || cell.hijri.day === 14 || cell.hijri.day === 15;
                const gregDayNum = cell.gregorianDate.getDate();
                const isSunday = cell.weekday === 0;
                const isFriday = cell.weekday === 5;

                const dayEvent = MAJOR_ISLAMIC_EVENTS.find(
                  (e) => e.hijriMonthIndex === cell.hijri.monthIndex && e.hijriDay === cell.hijri.day
                );

                return (
                  <button
                    key={gregDayNum}
                    onClick={() =>
                      setSelectedDayDetails({
                        hijriDay: cell.hijri.day,
                        hijriMonth: cell.hijri.monthName,
                        hijriYear: cell.hijri.year,
                        gregorianStr: formatFullGregorianWithDay(cell.gregorianDate),
                        event: dayEvent
                          ? {
                              ...dayEvent,
                              daysLeft: 0,
                              isToday,
                              isTomorrow: false,
                              gregorianDate: cell.gregorianDate,
                            }
                          : undefined,
                        isAyyamulBidh,
                      })
                    }
                    className={`relative py-1 px-0.5 rounded-lg flex flex-col items-center justify-center h-11 transition active:scale-95 border ${
                      isToday
                        ? 'bg-gradient-to-b from-emerald-500 to-teal-700 border-emerald-300 text-white font-extrabold shadow-sm ring-1 ring-emerald-300'
                        : isAyyamulBidh
                        ? 'bg-teal-950/70 border-teal-500/50 text-teal-200'
                        : dayEvent
                        ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                        : 'bg-stone-950/50 border-stone-800/80 text-stone-300 hover:bg-stone-800/50'
                    }`}
                  >
                    {/* Top: Masehi Day Number */}
                    <span
                      className={`text-[11px] font-bold font-mono leading-none ${
                        isToday
                          ? 'text-white'
                          : isSunday
                          ? 'text-rose-300'
                          : isFriday
                          ? 'text-emerald-300'
                          : 'text-stone-100'
                      }`}
                    >
                      {gregDayNum}
                    </span>

                    {/* Dot indicator */}
                    <div className="h-1 flex items-center justify-center my-0.5">
                      {isToday ? (
                        <span className="w-1 h-1 rounded-full bg-white" />
                      ) : dayEvent ? (
                        <span className="w-1 h-1 rounded-full bg-amber-400" />
                      ) : isAyyamulBidh ? (
                        <span className="w-1 h-1 rounded-full bg-teal-400" />
                      ) : null}
                    </div>

                    {/* Bottom: Exact Hijri Day & Short Month */}
                    <span
                      className={`text-[8px] font-mono leading-none truncate max-w-full ${
                        isToday ? 'text-emerald-100 font-bold' : 'text-stone-400'
                      }`}
                    >
                      {cell.hijri.day} {cell.hijri.monthName.slice(0, 3)}
                    </span>
                  </button>
                );
              })}
        </div>

        {/* Compact Legend */}
        <div className="flex items-center justify-center gap-3 mt-1.5 pt-1 border-t border-stone-800/80 text-[9px] text-stone-400">
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Hari Ini</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            <span>Ayyamul Bidh (13-15)</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span>Hari Besar</span>
          </div>
        </div>
      </div>

      {/* 3. RINGKASAN HARI BESAR ISLAM (COMPACT SCROLLABLE ROWS) */}
      <div className="rounded-2xl bg-stone-900/80 border border-stone-800/90 p-2.5 shadow-md">
        <div className="flex items-center justify-between mb-1.5 px-0.5">
          <h3 className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1">
            <Award className="w-3 h-3 text-emerald-400" />
            <span>Peringatan Hari Besar Islam</span>
          </h3>
          <span className="text-[9px] text-stone-400">Ketuk untuk rincian</span>
        </div>

        {/* Slim Scrollable Rows */}
        <div className="space-y-1 max-h-56 overflow-y-auto no-scrollbar pr-0.5">
          {upcomingEvents.map((event) => {
            const eventHijriYear = event.gregorianDate
              ? getDetailedHijriDate(event.gregorianDate).year
              : hijriToday.year;
            return (
              <div
                key={event.id}
                onClick={() =>
                  setSelectedDayDetails({
                    hijriDay: event.hijriDay,
                    hijriMonth: HIJRI_MONTHS[event.hijriMonthIndex].name,
                    hijriYear: eventHijriYear,
                    gregorianStr: event.gregorianDate
                      ? formatFullGregorianWithDay(event.gregorianDate)
                      : `${event.daysLeft} hari mendatang`,
                    event,
                    isAyyamulBidh: false,
                  })
                }
                className="flex items-center justify-between py-1.5 px-2.5 rounded-xl bg-stone-950/60 hover:bg-stone-800/60 border border-stone-800/70 transition cursor-pointer text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-md flex-shrink-0 ${
                      event.category === 'hari_raya'
                        ? 'bg-amber-500/20 text-amber-300'
                        : event.category.startsWith('puasa')
                        ? 'bg-teal-500/20 text-teal-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                    }`}
                  >
                    {event.category === 'hari_raya'
                      ? 'Raya'
                      : event.category.startsWith('puasa')
                      ? 'Puasa'
                      : 'Sejarah'}
                  </span>
                  <span className="font-semibold text-white text-[11px] truncate">
                    {event.title}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
                  <span className="text-[10px] text-stone-400 font-mono">
                    {event.hijriDay} {HIJRI_MONTHS[event.hijriMonthIndex].name.slice(0, 3)}
                  </span>
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded-md font-bold ${
                      event.daysLeft === 0
                        ? 'bg-emerald-500 text-stone-950 animate-pulse'
                        : event.daysLeft === 1
                        ? 'bg-amber-400 text-stone-950'
                        : event.daysLeft <= 30
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : 'bg-stone-800 text-stone-400'
                    }`}
                  >
                    {event.daysLeft === 0
                      ? 'HARI INI'
                      : event.daysLeft === 1
                      ? 'BESOK'
                      : `${event.daysLeft}h`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* DUAL DATE DETAIL MODAL */}
      {selectedDayDetails && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-md max-h-[80vh] flex flex-col rounded-t-3xl sm:rounded-3xl bg-stone-900 border border-emerald-500/50 shadow-2xl overflow-hidden text-stone-100">
            <div className="flex items-center justify-between p-3.5 border-b border-stone-800 bg-emerald-950/40">
              <div className="flex items-center gap-1.5">
                <RubElHizbIcon size={16} className="text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Rincian Tanggal Bersanding</h3>
              </div>
              <button
                onClick={() => setSelectedDayDetails(null)}
                className="p-1 rounded-full text-stone-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs no-scrollbar">
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50">
                  <span className="text-[9px] uppercase font-bold text-emerald-400 block mb-0.5">
                    Kalender Hijriyah
                  </span>
                  <p className="text-xs font-extrabold text-white">
                    {selectedDayDetails.hijriDay} {selectedDayDetails.hijriMonth}
                  </p>
                  <p className="text-[10px] text-stone-400">{selectedDayDetails.hijriYear} H</p>
                </div>

                <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                  <span className="text-[9px] uppercase font-bold text-stone-400 block mb-0.5">
                    Kalender Masehi
                  </span>
                  <p className="text-xs font-bold text-stone-100 leading-snug">
                    {selectedDayDetails.gregorianStr}
                  </p>
                </div>
              </div>

              {selectedDayDetails.isAyyamulBidh && (
                <div className="p-2.5 rounded-xl bg-teal-950/50 border border-teal-500/40 text-teal-200 text-[11px]">
                  <strong className="block text-teal-300 font-bold mb-0.5">
                    Hari Puasa Sunnah Ayyamul Bidh
                  </strong>
                  Disunnahkan berpuasa pada tanggal 13, 14, dan 15 bulan Hijriyah dengan pahala seperti berpuasa setahun penuh jika rutin dikerjakan.
                </div>
              )}

              {selectedDayDetails.event && (
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/50 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-emerald-400" />
                      Peringatan: {selectedDayDetails.event.title}
                    </span>
                    <p className="text-[11px] text-stone-200 leading-relaxed">
                      {selectedDayDetails.event.virtue}
                    </p>
                  </div>

                  {selectedDayDetails.event.practiceGuide && (
                    <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800">
                      <strong className="text-amber-400 text-[10px] block mb-0.5">
                        Amalan yang Dianjurkan:
                      </strong>
                      <p className="text-[11px] text-stone-300 leading-relaxed">
                        {selectedDayDetails.event.practiceGuide}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-2.5 border-t border-stone-800">
              <button
                onClick={() => setSelectedDayDetails(null)}
                className="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
