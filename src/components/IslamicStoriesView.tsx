import React, { useState } from 'react';
import { Sparkles, Copy, Check, Bell, BookOpen } from 'lucide-react';
import { IslamicStory, getDailyFeaturedStory } from '../data/islamicStories';
import { IslamicStarPattern, RubElHizbIcon } from './IslamicOrnaments';
import { audioEngine } from '../utils/audioEngine';
import { sendStoryNotification, requestNotificationPermission } from '../utils/notificationService';

interface IslamicStoriesViewProps {
  currentDate?: Date;
}

const CATEGORY_LABELS: Record<IslamicStory['category'], string> = {
  nabi: 'Kisah Nabi & Rasul',
  sahabat: 'Kisah Sahabat Nabi',
  teladan: 'Teladan Ulama & Salaf',
  hikmah: 'Hikmah Islami',
};

export const IslamicStoriesView: React.FC<IslamicStoriesViewProps> = ({
  currentDate = new Date(),
}) => {
  const [copied, setCopied] = useState(false);
  const [notified, setNotified] = useState(false);

  const story = getDailyFeaturedStory(currentDate);

  const formattedDate = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(currentDate);

  const handleCopyStory = () => {
    const text = `📖 ${story.title}\n${story.subtitle}\n\n${story.content}\n\n💡 Hikmah & Pelajaran:\n${story.moralLesson}\n\n📚 Sumber: ${story.source}\n— Dibagikan via Aplikasi elArjawy Sholat`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    audioEngine.triggerVibration([50]);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendNotification = async () => {
    await requestNotificationPermission();
    await sendStoryNotification(
      story.title,
      story.moralLesson.slice(0, 120),
      story.source,
      { withSound: true, withVibration: true, lockScreen: true }
    );
    audioEngine.playSound('soft_chime', undefined, {
      metadata: { title: story.title, subtitle: story.subtitle },
      vibrate: true,
    });
    setNotified(true);
    setTimeout(() => setNotified(false), 3000);
  };

  return (
    <div className="max-w-md mx-auto pb-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-stone-900 via-emerald-950/70 to-stone-950 border border-emerald-500/45 p-4 shadow-xl text-white">
        <IslamicStarPattern opacity={0.06} />

        <div className="relative z-10 space-y-3">
          {/* Header Badge & Category */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 leading-none block">
                  Kisah Motivasi Hari Ini • Berganti Setiap Hari
                </span>
                <span className="text-[10px] text-stone-400 block mt-0.5 truncate">
                  {formattedDate}
                </span>
              </div>
            </div>

            <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 whitespace-nowrap flex-shrink-0">
              {CATEGORY_LABELS[story.category]}
            </span>
          </div>

          {/* Story Title & Subtitle */}
          <div className="pt-1 border-t border-stone-800/80">
            <h2 className="text-sm font-extrabold text-white leading-snug flex items-start gap-1.5">
              <RubElHizbIcon size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>{story.title}</span>
            </h2>
            <p className="text-[11px] font-semibold text-emerald-300/90 mt-1">
              {story.subtitle}
            </p>
            <span className="inline-block text-[10px] text-stone-400 mt-1.5 bg-black/50 px-2 py-0.5 rounded-md border border-stone-800">
              Sumber: {story.source}
            </span>
          </div>

          {/* Story Narrative */}
          <div className="space-y-2.5 text-stone-200 text-xs leading-relaxed bg-black/45 p-3.5 rounded-xl border border-emerald-900/40">
            {story.content.split('\n\n').map((para, i) => (
              <p key={i} className="text-justify leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Moral Lesson Highlight */}
          <div className="p-3 rounded-xl bg-emerald-950/55 border border-emerald-500/40 flex items-start gap-2 text-[11px]">
            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-emerald-100/95 leading-relaxed">
              <strong className="text-amber-300">Hikmah &amp; Pelajaran Hidup:</strong>{' '}
              {story.moralLesson}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-between text-xs border-t border-stone-800/80">
            <button
              onClick={handleCopyStory}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-[11px] font-semibold active:scale-95 transition"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-stone-400" />
                  <span>Salin Kisah</span>
                </>
              )}
            </button>

            <button
              onClick={handleSendNotification}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-[11px] font-semibold active:scale-95 transition shadow-sm"
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{notified ? 'Terkirim ✓' : 'Kirim Notifikasi HP'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
