import React, { useEffect, useMemo, useRef, useState } from 'react';
import { withSheetPresence } from './shell/Presence';
import {
  BookOpen,
  Calendar,
  Check,
  CheckSquare,
  ExternalLink,
  GraduationCap,
  X,
} from 'lucide-react';
import {
  FIRST_YEAR_MIDTERM_DATES,
  OBS_REGISTRATION_STEPS,
} from '../data/cengScheduleData';
import { SchedulerCourse } from '../types/scheduler';
import {
  getAnnotatedCalendarEvents,
  parseDotDateMs,
} from '../utils/academicCalendarUtils';

export type GuideTab = 'midterms' | 'calendar' | 'obs_audit';

interface SchedulerAcademicGuideModalProps {
  open: boolean;
  darkMode: boolean;
  courses: SchedulerCourse[];
  initialTab?: GuideTab;
  onClose: () => void;
}

const TodayTimelineDivider: React.FC<{
  dateLabel: string;
  darkMode: boolean;
}> = ({ dateLabel, darkMode }) => (
  <div className="relative flex items-center py-2.5 pl-7 sm:pl-9">
    {/* Rail dot */}
    <span
      className={`absolute left-[11px] top-1/2 z-10 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 bg-[#DC2626] shadow-sm ${
        darkMode ? 'border-[#18191E]' : 'border-white'
      }`}
      aria-hidden="true"
    />
    <div className="relative flex w-full items-center">
      <div className="h-[2px] w-full bg-[#DC2626]/80" />
      <span
        className={`absolute -top-3 right-2 rounded-md border px-2 py-0.5 font-mono text-[10px] font-extrabold tracking-tight shadow-xs tabular-nums ${
          darkMode
            ? 'border-red-500/50 bg-[#1B1219] text-red-300'
            : 'border-red-300 bg-red-50 text-red-700'
        }`}
      >
        Bugün · {dateLabel}
      </span>
    </div>
  </div>
);

const SchedulerAcademicGuideModalInner: React.FC<
  SchedulerAcademicGuideModalProps
> = ({ open, darkMode, courses, initialTab = 'midterms', onClose }) => {
  const [tab, setTab] = useState<GuideTab>(initialTab);
  const todayAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open && initialTab) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // Auto-scroll smoothly right to Today's position whenever Academic Calendar tab is opened
  useEffect(() => {
    if (!open || tab !== 'calendar') return;
    const timer = window.setTimeout(() => {
      todayAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [open, tab]);

  const {
    todayMs,
    todayLabel,
    entries: calendarEntries,
  } = useMemo(() => getAnnotatedCalendarEvents(), [open]);

  if (!open) return null;

  const totalAkts = courses.reduce((sum, c) => sum + (c.akts || 0), 0);

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="2026–2027 Akademik Takvim, Ara Sınavlar ve Kayıt Rehberi"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          darkMode
            ? 'border-white/[0.15] bg-[#18191E]/90 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150'
            : 'border-ink/15 bg-paper text-ink'
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-start justify-between gap-4 border-b px-5 py-4 ${
            darkMode
              ? 'border-white/10 bg-white/[0.05]'
              : 'border-b-2 border-accent bg-ink text-paper'
          }`}
        >
          <div>
            <div
              className={`flex items-center gap-2 text-xs font-bold tracking-wide uppercase ${
                darkMode ? 'opacity-75' : 'text-mint'
              }`}
            >
              <GraduationCap className="h-4 w-4 text-[#D97706]" />
              Resmî Gazi CENG 2026–2027 Verileri
            </div>
            <h3 className="mt-1 text-lg font-extrabold tracking-tight">
              Ara Sınav Takvimi, Akademik Takvim &amp; OBS Kayıt Rehberi
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
              darkMode
                ? 'border-white/15 bg-white/10 text-zinc-100 hover:bg-white/20'
                : 'border-accent-100/25 bg-ink-3 text-paper hover:border-accent-100'
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tabs */}
        <div
          className={`flex flex-wrap gap-2 border-b px-5 py-3 ${
            darkMode
              ? 'border-white/10 bg-black/20'
              : 'border-ink/12 bg-paper-2'
          }`}
        >
          {[
            {
              id: 'midterms' as GuideTab,
              label: '1. Sınıf Güz Ara Sınavları',
              icon: Calendar,
            },
            {
              id: 'calendar' as GuideTab,
              label: '2026–2027 Akademik Takvim',
              icon: BookOpen,
            },
            {
              id: 'obs_audit' as GuideTab,
              label: 'AKTS & OBS Kayıt Adımları',
              icon: CheckSquare,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                  active
                    ? darkMode
                      ? 'border-amber-400/60 bg-amber-500 text-zinc-950'
                      : 'border-ink bg-ink text-paper'
                    : darkMode
                    ? 'border-white/12 bg-white/[0.06] text-zinc-300 hover:border-white/30'
                    : 'border-ink/15 bg-white text-ink hover:bg-paper'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {tab === 'midterms' && (
            <div className="space-y-4">
              <p
                className={`text-xs leading-relaxed ${
                  darkMode ? 'text-zinc-300' : 'text-slate-600'
                }`}
              >
                2026–2027 Güz Yarıyılı Bilgisayar Mühendisliği 1. sınıf dersleri için bölüm vize programı ve Mühendislik Fakültesi ortak dersler sınav duyurusundan derlenen resmi sınav takvimi:
              </p>

              <div
                className={`overflow-x-auto rounded-xl border ${
                  darkMode
                    ? 'border-white/12 bg-white/[0.04]'
                    : 'border-ink/15 bg-white'
                }`}
              >
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      className={
                        darkMode
                          ? 'border-b border-white/12 bg-white/[0.06] text-zinc-200'
                          : 'border-b-2 border-accent bg-ink text-paper'
                      }
                    >
                      <th className="px-4 py-3 font-bold">Ders</th>
                      <th className="px-4 py-3 font-bold">Tarih</th>
                      <th className="px-4 py-3 font-bold">Saat</th>
                      <th className="px-4 py-3 font-bold">Salon / Derslikler</th>
                      <th className="px-4 py-3 font-bold">Kaynak</th>
                    </tr>
                  </thead>
                  <tbody>
                    {FIRST_YEAR_MIDTERM_DATES.map((m) => {
                      const examMs = parseDotDateMs(m.date);
                      const isTodayExam = examMs !== null && examMs === todayMs;
                      const isPastExam = examMs !== null && examMs < todayMs;
                      return (
                        <tr
                          key={m.courseCode}
                          className={`${
                            isTodayExam
                              ? darkMode
                                ? 'border-b border-red-500/40 bg-red-950/25'
                                : 'border-b border-red-200 bg-red-50/70'
                              : darkMode
                              ? 'border-b border-white/[0.08] hover:bg-white/[0.05]'
                              : 'border-b border-zinc-900/[0.06] hover:bg-white'
                          } ${isPastExam ? 'opacity-65' : ''}`}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2 font-mono font-extrabold">
                              <span>{m.courseCode}</span>
                              {isTodayExam && (
                                <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-extrabold text-white">
                                  BUGÜN
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] opacity-75">
                              {m.courseName}
                            </div>
                          </td>
                          <td className="px-4 py-3 font-mono font-bold tabular-nums">
                            {m.date}
                          </td>
                          <td className="px-4 py-3 font-mono font-bold tabular-nums">
                            {m.time}
                          </td>
                          <td className="px-4 py-3 text-[11.5px]">{m.rooms}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded border px-2 py-0.5 text-[10.5px] font-semibold ${
                                darkMode
                                  ? 'border-white/15 bg-white/[0.06] text-zinc-300'
                                  : 'border-zinc-900/12 bg-zinc-100 text-zinc-700'
                              }`}
                            >
                              {m.source}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'calendar' && (
            <div className="space-y-3">
              {/* Official source reference strip (no redundant Today card since the line shows Today cleanly) */}
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px]">
                <span className={darkMode ? 'text-zinc-400' : 'text-zinc-600'}>
                  2026–2027 Ön Lisans ve Lisans Eğitim-Öğretim Yılı Resmî Takvimi
                </span>
                <a
                  href="https://gazi.edu.tr/view/page/298956/2026-2027-egitim-ogretim-yili-akademik-takvimi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-accent-dark hover:underline dark:text-amber-400"
                >
                  <span>Resmî Sayfa</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              {/* Chronological Vertical Timeline */}
              <div className="relative pl-1">
                {/* Continuous Vertical Spine */}
                <div
                  aria-hidden="true"
                  className={`absolute top-3 bottom-3 left-[11px] w-[2px] ${
                    darkMode ? 'bg-zinc-700' : 'bg-zinc-300'
                  }`}
                />

                <div className="space-y-2.5">
                  {calendarEntries.map((ev, i) => {
                    const prevEndMs =
                      i > 0 ? calendarEntries[i - 1].endMs : -Infinity;
                    const showDividerBefore =
                      i === 0
                        ? todayMs < ev.startMs
                        : prevEndMs < todayMs && todayMs < ev.startMs;
                    const showDividerAfterLast =
                      i === calendarEntries.length - 1 && todayMs > ev.endMs;

                    return (
                      <React.Fragment key={`${ev.date}-${i}`}>
                        {showDividerBefore && (
                          <div ref={todayAnchorRef}>
                            <TodayTimelineDivider
                              dateLabel={todayLabel}
                              darkMode={darkMode}
                            />
                          </div>
                        )}

                        <div
                          ref={ev.isCurrent ? todayAnchorRef : undefined}
                          className="relative pl-7 sm:pl-9"
                        >
                          {/* Spine Node */}
                          <span
                            aria-hidden="true"
                            className={`absolute left-[11px] top-1/2 z-10 flex h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 ${
                              ev.isCurrent
                                ? `bg-[#DC2626] ring-4 ring-red-500/25 ${
                                    darkMode ? 'border-[#18191E]' : 'border-white'
                                  }`
                                : ev.isPast
                                ? darkMode
                                  ? 'border-zinc-700 bg-zinc-600'
                                  : 'border-white bg-zinc-600'
                                : ev.highlight
                                ? `bg-amber-500 ${
                                    darkMode ? 'border-[#18191E]' : 'border-white'
                                  }`
                                : darkMode
                                ? 'border-zinc-700 bg-zinc-800'
                                : 'border-white bg-accent/70'
                            }`}
                          >
                            {ev.isPast && !ev.isCurrent && (
                              <Check className="h-2 w-2 text-white" />
                            )}
                          </span>

                          {/* Event Card */}
                          <div
                            className={`relative overflow-visible rounded-xl border p-3.5 transition-colors ${
                              ev.isCurrent
                                ? darkMode
                                  ? 'border-[#DC2626]/65 bg-red-950/20'
                                  : 'border-[#DC2626]/55 bg-white shadow-sm'
                                : ev.highlight
                                ? darkMode
                                  ? 'border-amber-500/40 bg-amber-950/15'
                                  : 'border-accent/40 bg-amber-50/70'
                                : darkMode
                                ? 'border-white/10 bg-white/[0.05]'
                                : 'border-ink/12 bg-white'
                            } ${ev.isPast && !ev.isCurrent ? 'opacity-65' : ''}`}
                          >
                            {/* Today Line slicing cleanly across the midpoint of the active event */}
                            {ev.isCurrent && (
                              <div
                                aria-hidden="true"
                                style={{
                                  top: `${Math.round(ev.intraRatio * 100)}%`,
                                }}
                                className="pointer-events-none absolute inset-x-0 z-0 -translate-y-1/2"
                              >
                                <div className="h-[2px] w-full bg-[#DC2626]/30" />
                                <span
                                  className={`absolute -top-5 right-3 rounded border px-2 py-0.5 font-mono text-[10px] font-extrabold shadow-xs tabular-nums ${
                                    darkMode
                                      ? 'border-red-500/60 bg-[#25131B] text-red-200'
                                      : 'border-red-300 bg-red-50 text-red-700'
                                  }`}
                                >
                                  Bugün · {todayLabel}
                                </span>
                              </div>
                            )}

                            <div className="relative z-10 flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-mono text-xs font-extrabold tabular-nums">
                                    {ev.date}
                                  </span>
                                  {ev.isPast && !ev.isCurrent && (
                                    <span className="text-[10px] font-bold opacity-60">
                                      · Geçti
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 text-xs leading-snug font-semibold">
                                  {ev.title}
                                </div>
                              </div>

                              <span
                                className={`shrink-0 rounded border px-2 py-0.5 text-[10px] font-bold ${
                                  ev.term === 'Güz'
                                    ? darkMode
                                      ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                                      : 'border-amber-700/25 bg-amber-50 text-amber-900'
                                    : ev.term === 'Bahar'
                                    ? darkMode
                                      ? 'border-white/20 bg-white/10 text-zinc-200'
                                      : 'border-zinc-900/20 bg-zinc-100 text-zinc-800'
                                    : darkMode
                                    ? 'border-zinc-600 bg-zinc-800 text-zinc-300'
                                    : 'border-zinc-300 bg-zinc-100 text-zinc-700'
                                }`}
                              >
                                {ev.term}
                              </span>
                            </div>
                          </div>
                        </div>

                        {showDividerAfterLast && (
                          <div ref={todayAnchorRef}>
                            <TodayTimelineDivider
                              dateLabel={todayLabel}
                              darkMode={darkMode}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {tab === 'obs_audit' && (
            <div className="space-y-6">
              {/* ECTS Table */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <h4 className="text-sm font-extrabold">
                    1. Yarıyıl Müfredat ve AKTS Dağılımı
                  </h4>
                  <span className="font-mono text-xs font-extrabold tabular-nums">
                    Toplam: {totalAkts} AKTS
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {courses.map((c) => (
                    <div
                      key={c.code}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs ${
                        darkMode
                          ? 'border-white/10 bg-white/[0.05]'
                          : 'border-ink/12 bg-white'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="font-mono font-extrabold">{c.code}</div>
                        <div className="truncate text-[11px] opacity-75">
                          {c.name}
                        </div>
                      </div>
                      <div className="shrink-0 text-right font-mono text-[11px]">
                        <div className="font-bold">{c.akts || '—'} AKTS</div>
                        <div className="opacity-70">{c.lang || 'Türkçe'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* OBS Steps */}
              <div>
                <h4 className="mb-2 text-sm font-extrabold">
                  OBS Ders Kayıt Kontrol Listesi
                </h4>
                <ol className="space-y-2">
                  {OBS_REGISTRATION_STEPS.map((step, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed ${
                        darkMode
                          ? 'border-white/10 bg-white/[0.05]'
                          : 'border-ink/12 bg-white'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded font-mono text-[11px] font-extrabold ${
                          darkMode
                            ? 'bg-amber-500 text-zinc-950'
                            : 'bg-ink text-paper'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const SchedulerAcademicGuideModal = withSheetPresence(SchedulerAcademicGuideModalInner, (p) => Boolean(p.open), 'dialog');
