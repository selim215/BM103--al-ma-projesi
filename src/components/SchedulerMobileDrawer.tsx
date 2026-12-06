import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Mail,
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
} from 'lucide-react';
import { SCHEDULER_DAYS, SCHEDULER_DAY_SHORT } from '../data/cengScheduleData';
import {
  InstructorEntry,
  InstructorFiltersMap,
  WeekDay,
} from '../types/scheduler';

interface SchedulerFilterPanelProps {
  darkMode: boolean;
  courseCount: number;
  totalAkts: number;
  freeDays: WeekDay[];
  lunchBreakFilter: boolean;
  noEarlyMorningFilter: boolean;
  compactGapsFilter: boolean;
  earlyFinishFilter: boolean;
  balancedLoadFilter: boolean;
  instructorsByCourse: Record<string, InstructorEntry[]>;
  mandatoryInstructorsByCourse: Record<string, Set<string>>;
  instructorFilters: InstructorFiltersMap;
  onDayToggle: (day: WeekDay) => void;
  onToggleLunchBreak: () => void;
  onToggleNoEarlyMorning: () => void;
  onToggleCompactGaps: () => void;
  onToggleEarlyFinish: () => void;
  onToggleBalancedLoad: () => void;
  onInstructorToggle: (courseCode: string, instName: string) => void;
  onSelectAllInstructors: (courseCode: string) => void;
  onClearAllInstructors: (courseCode: string) => void;
  onGlobalReset: () => void;
  onOpenCurriculumMail: () => void;
}

export const SchedulerFilterPanelContent: React.FC<SchedulerFilterPanelProps> = ({
  darkMode,
  courseCount,
  totalAkts,
  freeDays,
  lunchBreakFilter,
  noEarlyMorningFilter,
  compactGapsFilter,
  earlyFinishFilter,
  balancedLoadFilter,
  instructorsByCourse,
  mandatoryInstructorsByCourse,
  instructorFilters,
  onDayToggle,
  onToggleLunchBreak,
  onToggleNoEarlyMorning,
  onToggleCompactGaps,
  onToggleEarlyFinish,
  onToggleBalancedLoad,
  onInstructorToggle,
  onSelectAllInstructors,
  onClearAllInstructors,
  onGlobalReset,
  onOpenCurriculumMail,
}) => {
  const surfacePanel = darkMode
    ? 'border-white/[0.13] bg-[#1C1D22]/70 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]'
    : 'border-[#09251C]/15 bg-[#F5ECE0] text-[#09251C] shadow-xs';
  const subtleSurface = darkMode
    ? 'border-white/[0.09] bg-white/[0.045] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
    : 'border-[#09251C]/10 bg-white shadow-2xs';
  const mutedText = darkMode ? 'text-zinc-400' : 'text-slate-600';

  const activeSmartFilterCount = [
    noEarlyMorningFilter,
    compactGapsFilter,
    earlyFinishFilter,
    balancedLoadFilter,
    lunchBreakFilter,
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* 1. Day Constraints (Single clean toggle grid, zero duplicate checkboxes) */}
      <section className={`rounded-2xl border p-4 ${surfacePanel}`}>
        <div className="flex items-center justify-between gap-2 border-b pb-2.5 border-current/10">
          <h2 className="text-sm font-extrabold">Boş Bırakılacak Günler</h2>
          <span className="font-mono text-xs font-bold tabular-nums opacity-75">
            {freeDays.length} Seçili
          </span>
        </div>

        <p className={`mt-2 text-[11px] leading-snug ${mutedText}`}>
          Okula gitmek istemediğiniz günleri işaretleyin.
        </p>

        <div className="mt-2.5 grid grid-cols-5 gap-1.5">
          {SCHEDULER_DAYS.map((day) => {
            const selected = freeDays.includes(day);
            return (
              <button
                key={day}
                type="button"
                onClick={() => onDayToggle(day)}
                title={`${day} gününü boş bırak`}
                className={`rounded-lg border py-2 text-center text-xs font-extrabold transition-all ${
                  selected
                    ? darkMode
                      ? 'border-emerald-400/60 bg-emerald-500/25 text-emerald-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                      : 'border-[#09251C] bg-[#09251C] text-[#F8EADC] shadow-xs'
                    : darkMode
                    ? 'border-white/10 bg-white/[0.05] text-zinc-300 hover:border-white/25 hover:bg-white/[0.1]'
                    : 'border-[#09251C]/12 bg-white text-[#09251C] hover:border-[#09251C]/35 hover:bg-[#FAF6F0]'
                }`}
              >
                {SCHEDULER_DAY_SHORT[day]}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Practical & High-Impact Smart Filters */}
      <section className={`rounded-2xl border p-4 ${surfacePanel}`}>
        <div className="flex items-center justify-between gap-2 border-b pb-2.5 border-current/10">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-extrabold">Akıllı Filtreler</h2>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums opacity-75">
            {activeSmartFilterCount} Aktif
          </span>
        </div>

        <div className="mt-3 space-y-2">
          {[
            {
              key: 'noEarly',
              checked: noEarlyMorningFilter,
              onChange: onToggleNoEarlyMorning,
              title: '08:30 Dersi Olmasın',
              desc: 'Sabah ilk oturum (08:30–09:20) olmadan 09:30+ başlangıç',
            },
            {
              key: 'compactGaps',
              checked: compactGapsFilter,
              onChange: onToggleCompactGaps,
              title: 'Uzun Ara Boşluğu Olmasın',
              desc: 'Kampüste gün içi 2+ saatlik uzun beklemeleri eler',
            },
            {
              key: 'earlyFinish',
              checked: earlyFinishFilter,
              onChange: onToggleEarlyFinish,
              title: 'Erken Bitiş (≤ 16:20)',
              desc: 'Yüz yüze tüm dersler en geç 16:20’de sona erer',
            },
            {
              key: 'balancedLoad',
              checked: balancedLoadFilter,
              onChange: onToggleBalancedLoad,
              title: 'Dengeli Günlük Yük (≤ 7 Sa)',
              desc: 'Tek günde 7 ders saatini aşan yoğun maraton günlerini eler',
            },
            {
              key: 'lunchBreak',
              checked: lunchBreakFilter,
              onChange: onToggleLunchBreak,
              title: 'Öğle Yemeği Arası Bırak',
              desc: '12:30–13:20 yemek arası korunur (en fazla 1 gün toleranslı)',
            },
          ].map((item) => (
            <label
              key={item.key}
              className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3 transition-all ${
                item.checked
                  ? darkMode
                    ? 'border-amber-400/40 bg-amber-500/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]'
                    : 'border-[#09251C]/35 bg-white shadow-xs'
                  : subtleSurface
              }`}
            >
              <div>
                <div className="text-xs font-extrabold">{item.title}</div>
                <div className={`mt-0.5 text-[11px] leading-snug ${mutedText}`}>
                  {item.desc}
                </div>
              </div>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={item.onChange}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#A55704]"
              />
            </label>
          ))}
        </div>
      </section>

      {/* 3. Instructor Filters — Mandatory single-option teachers shown locked with grey tick */}
      <section className={`rounded-2xl border p-4 ${surfacePanel}`}>
        <div className="flex items-center justify-between gap-2 border-b pb-2.5 border-current/10">
          <h2 className="text-sm font-extrabold">Öğretim Üyesi Filtresi</h2>
          <span className={`text-[11px] font-semibold ${mutedText}`}>
            Anlık Güncelleme
          </span>
        </div>

        <div className="mt-3 max-h-[440px] space-y-3 overflow-y-auto overflow-x-hidden pr-1 sidebar-scroll">
          {Object.entries(instructorsByCourse).map(([courseCode, instList]) => {
            if (!instList || instList.length === 0) return null;
            const mandatorySet =
              mandatoryInstructorsByCourse[courseCode] || new Set<string>();
            const selectableList = instList.filter(
              (i) => !mandatorySet.has(i.name)
            );
            const hasOnlyMandatory = selectableList.length === 0;
            const allowed = instructorFilters[courseCode] || [];
            const allSelectableChecked = selectableList.every((i) =>
              allowed.includes(i.name)
            );

            return (
              <div
                key={courseCode}
                className={`rounded-xl border p-3 ${subtleSurface}`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-extrabold">
                    <span>{courseCode}</span>
                    <span className="font-normal opacity-65 tabular-nums">
                      (
                      {
                        instList.filter(
                          (i) =>
                            mandatorySet.has(i.name) || allowed.includes(i.name)
                        ).length
                      }
                      /{instList.length})
                    </span>
                  </div>
                  {hasOnlyMandatory ? (
                    <span className="rounded bg-zinc-500/15 px-1.5 py-0.5 text-[10px] font-bold text-zinc-500 dark:text-zinc-400">
                      Sabit
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        allSelectableChecked
                          ? onClearAllInstructors(courseCode)
                          : onSelectAllInstructors(courseCode)
                      }
                      className="text-[11px] font-bold text-[#B45309] hover:underline dark:text-amber-400"
                    >
                      {allSelectableChecked ? 'Temizle' : 'Tümü'}
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  {instList.map((inst) => {
                    const isMandatory = mandatorySet.has(inst.name);
                    const checked = isMandatory || allowed.includes(inst.name);
                    return (
                      <label
                        key={inst.name}
                        title={
                          isMandatory
                            ? 'Tek öğretim üyesi olduğu için programda zorunlu olarak yer alır'
                            : undefined
                        }
                        className={`flex items-start gap-2.5 rounded-lg px-2 py-1.5 text-xs transition-colors ${
                          isMandatory
                            ? 'cursor-not-allowed opacity-65'
                            : darkMode
                            ? 'cursor-pointer hover:bg-white/[0.08]'
                            : 'cursor-pointer hover:bg-white/90'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={isMandatory}
                          onChange={() => {
                            if (!isMandatory) {
                              onInstructorToggle(courseCode, inst.name);
                            }
                          }}
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isMandatory
                              ? 'cursor-not-allowed accent-zinc-400 opacity-70'
                              : 'accent-[#B45309]'
                          }`}
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 font-semibold leading-snug break-words">
                            <span>{inst.name}</span>
                            {isMandatory && (
                              <span className="rounded bg-zinc-500/15 px-1.5 py-0.2 text-[9.5px] font-bold text-zinc-500 dark:text-zinc-400">
                                Zorunlu
                              </span>
                            )}
                          </div>
                          <div
                            className={`mt-0.5 font-mono text-[10.5px] leading-snug break-words tabular-nums ${mutedText}`}
                          >
                            {inst.sections.join(', ')}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Actions, Reset & Curriculum Contribution via Mail */}
      <section className={`rounded-2xl border p-4 ${surfacePanel}`}>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold">Müfredat Havuzu</span>
          <span className="font-mono font-bold tabular-nums opacity-75">
            {courseCount} Ders · {totalAkts} AKTS
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onGlobalReset}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
              darkMode
                ? 'border-rose-400/35 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                : 'border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#FAF6F0]'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Filtreleri Sıfırla</span>
          </button>

          <button
            type="button"
            onClick={onOpenCurriculumMail}
            title="Mail ile bölümünün ve sınıfının derslerini ve şubelere giren hocaları gönder"
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
              darkMode
                ? 'border-sky-400/40 bg-sky-500/18 text-sky-200 hover:bg-sky-500/28'
                : 'border-[#A55704]/35 bg-[#F8EADC] text-[#7C3F02] hover:bg-[#F3D2AF]/70'
            }`}
          >
            <Mail className={`h-3.5 w-3.5 ${darkMode ? 'text-sky-300' : 'text-[#A55704]'}`} />
            <span>Ders / Hoca Gönder</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenCurriculumMail}
          className={`mt-2.5 w-full rounded-xl border px-3 py-2 text-left text-[11px] leading-snug transition-colors ${
            darkMode
              ? 'border-white/10 bg-white/[0.04] text-zinc-300 hover:border-sky-400/50'
              : 'border-[#09251C]/12 bg-white text-[#09251C]/80 hover:border-[#A55704]/50 hover:bg-[#FAF6F0]'
          }`}
        >
          Mail ile bölümünün ve sınıfının derslerini ve şubelere giren hocaları gönderebilirsiniz.
        </button>
      </section>
    </div>
  );
};

function hasHorizontalScrollAncestor(target: EventTarget | null): boolean {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== document.body) {
    if (el.hasAttribute('data-no-drawer-swipe')) return true;
    const tag = el.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      tag === 'CANVAS'
    ) {
      return true;
    }
    const style = window.getComputedStyle(el);
    if (
      (style.overflowX === 'auto' || style.overflowX === 'scroll') &&
      el.scrollWidth > el.clientWidth + 4
    ) {
      return true;
    }
    el = el.parentElement;
  }
  return false;
}

interface SchedulerMobileDrawerProps extends SchedulerFilterPanelProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  enabled: boolean;
  autoLandscapeFullscreen: boolean;
  onToggleAutoLandscape: () => void;
  onOpenCourseSelector: () => void;
  onOpenGuide: () => void;
  onToggleDarkMode: () => void;
}

export const SchedulerMobileDrawer: React.FC<SchedulerMobileDrawerProps> = ({
  isOpen,
  onOpen,
  onClose,
  enabled,
  autoLandscapeFullscreen,
  onToggleAutoLandscape,
  onOpenCourseSelector,
  onOpenGuide,
  onToggleDarkMode,
  ...filterProps
}) => {
  const { darkMode } = filterProps;
  const drawerRef = useRef<HTMLElement>(null);
  const [dragging, setDragging] = useState(false);
  const [dragTranslateX, setDragTranslateX] = useState<number | null>(null);
  const [drawerWidth, setDrawerWidth] = useState(340);

  // Compute responsive drawer width
  useEffect(() => {
    const syncWidth = () => {
      setDrawerWidth(Math.min(Math.round(window.innerWidth * 0.88), 375));
    };
    syncWidth();
    window.addEventListener('resize', syncWidth);
    return () => window.removeEventListener('resize', syncWidth);
  }, []);

  // Lock body scroll when drawer is open on mobile
  useEffect(() => {
    if (!isOpen || window.innerWidth >= 1024) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  // Escape closes
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  // Continuous finger-tracking left/right swipe ("çektiğin kadar gözüksün ... aynı şekilde geri sürülsün")
  useEffect(() => {
    if (!enabled) return;

    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let tracking = false;
    let lockedHorizontal = false;
    let startedOpen = false;
    let lastTranslate = 0;

    const onTouchStart = (e: TouchEvent) => {
      if (window.innerWidth >= 1024) return;
      if (e.touches.length !== 1) {
        tracking = false;
        return;
      }
      const touch = e.touches[0];
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = performance.now();
      startedOpen = isOpen;
      lockedHorizontal = false;
      lastTranslate = isOpen ? 0 : -drawerWidth;

      if (!isOpen) {
        const insideHScroll = hasHorizontalScrollAncestor(e.target);
        if (insideHScroll && startX > 36) {
          tracking = false;
          return;
        }
      }
      tracking = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!tracking || window.innerWidth >= 1024) return;
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!lockedHorizontal) {
        // Ignore tiny movements or vertical scrolling gestures inside/outside drawer
        if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx) * 0.95) {
          tracking = false;
          return;
        }
        if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
          if (!startedOpen && dx < 0) {
            tracking = false;
            return;
          }
          if (startedOpen && dx > 0) {
            tracking = false;
            return;
          }
          lockedHorizontal = true;
          setDragging(true);
        } else {
          return;
        }
      }

      if (startedOpen) {
        // Closing gesture: 0 down to -drawerWidth
        const clamped = Math.max(-drawerWidth, Math.min(0, dx));
        lastTranslate = clamped;
        setDragTranslateX(clamped);
      } else {
        // Opening gesture: -drawerWidth up to 0
        const clamped = Math.max(-drawerWidth, Math.min(0, -drawerWidth + dx));
        lastTranslate = clamped;
        setDragTranslateX(clamped);
      }
    };

    const finishGesture = () => {
      if (!tracking) return;
      const wasLocked = lockedHorizontal;
      tracking = false;
      lockedHorizontal = false;

      if (!wasLocked) return;

      const elapsed = Math.max(1, performance.now() - startTime);
      const visibleRatio = Math.max(
        0,
        Math.min(1, (drawerWidth + lastTranslate) / drawerWidth)
      );

      setDragging(false);
      setDragTranslateX(null);

      if (startedOpen) {
        const closedAmount = -lastTranslate;
        const speed = closedAmount / elapsed;
        if (visibleRatio < 0.74 || speed > 0.35) {
          onClose();
        }
      } else {
        const openedAmount = drawerWidth + lastTranslate;
        const speed = openedAmount / elapsed;
        if (visibleRatio > 0.26 || speed > 0.35) {
          onOpen();
        }
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', finishGesture, { passive: true });
    document.addEventListener('touchcancel', finishGesture, { passive: true });

    return () => {
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', finishGesture);
      document.removeEventListener('touchcancel', finishGesture);
    };
  }, [enabled, isOpen, drawerWidth, onOpen, onClose]);

  const currentTranslateX =
    dragTranslateX !== null
      ? dragTranslateX
      : isOpen
      ? 0
      : -drawerWidth - 8;

  const progress = Math.max(
    0,
    Math.min(1, (drawerWidth + currentTranslateX) / drawerWidth)
  );
  const interactiveVisible = isOpen || dragging || dragTranslateX !== null;

  return (
    <>
      {/* Left-edge subtle vertical handle indicator ("sol çizgi") for mobile */}
      {!isOpen && enabled && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Filtre ve ayar yan panelini aç"
          title="Sağa kaydırarak veya dokunarak filtre panelini aç"
          className="no-print fixed top-1/2 left-0 z-[55] flex -translate-y-1/2 items-center py-4 pr-2 pl-0.5 lg:hidden"
        >
          <span
            className={`block h-16 w-1.5 rounded-r-full shadow-sm transition-all ${
              darkMode
                ? 'bg-amber-400/75 hover:w-2 hover:bg-amber-400'
                : 'bg-[#A55704]/75 hover:w-2 hover:bg-[#A55704]'
            }`}
          />
        </button>
      )}

      {/* Slide-out Left Panel */}
      <div
        className={`no-print fixed inset-0 z-[60] lg:hidden ${
          interactiveVisible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!isOpen && !dragging}
      >
        {/* Dynamic opacity backdrop */}
        <div
          onClick={onClose}
          style={{
            opacity: progress * 0.55,
            transition: dragging
              ? 'none'
              : 'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="absolute inset-0 bg-zinc-950 backdrop-blur-[2px]"
        />

        <aside
          ref={drawerRef}
          aria-label="Mobil Filtre ve Ayar Paneli"
          style={{
            width: `${drawerWidth}px`,
            transform: `translate3d(${currentTranslateX}px, 0, 0)`,
            transition: dragging
              ? 'none'
              : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`relative flex h-full max-h-dvh flex-col overflow-hidden border-r backdrop-blur-2xl backdrop-saturate-150 shadow-2xl will-change-transform ${
            darkMode
              ? 'border-white/[0.14] bg-[#141519]/88 text-zinc-100'
              : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C]'
          }`}
        >
          {/* Drawer Header */}
          <div
            className={`shrink-0 border-b px-4 py-3 ${
              darkMode
                ? 'border-white/10 bg-[#1B1C22]/85 text-zinc-100 backdrop-blur-xl'
                : 'border-b-2 border-[#A55704] bg-[#09251C] text-[#F8EADC]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-wide">
                <SlidersHorizontal
                  className={`h-3.5 w-3.5 ${
                    darkMode ? 'text-amber-400' : 'text-[#F3D2AF]'
                  }`}
                />
                <span>Filtreler &amp; Araçlar</span>
              </div>
              <span className="font-mono text-[10px] opacity-65">
                Sürükle / Kaydır
              </span>
            </div>

            {/* Compact Single-Place Quick Utilities */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCourseSelector();
                }}
                className="flex items-center justify-center gap-1 rounded-lg border border-[#E58A3C]/70 bg-gradient-to-b from-[#C85E08] to-[#984204] px-2 py-1.5 text-[11px] font-extrabold text-[#FFF8F0] shadow-sm transition-all hover:from-[#D46A12] hover:to-[#A84A06]"
              >
                <ArrowLeft className="h-3 w-3 shrink-0" />
                <span>Dersler</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenGuide();
                }}
                className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors ${
                  darkMode
                    ? 'border-sky-400/35 bg-sky-500/20 text-sky-100 hover:bg-sky-500/30'
                    : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
                }`}
              >
                <Calendar
                  className={`h-3 w-3 shrink-0 ${
                    darkMode ? 'text-sky-300' : 'text-[#F3D2AF]'
                  }`}
                />
                <span>Takvim</span>
              </button>

              <button
                type="button"
                onClick={onToggleDarkMode}
                className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors ${
                  darkMode
                    ? 'border-amber-400/35 bg-amber-500/20 text-amber-100 hover:bg-amber-500/30'
                    : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
                }`}
              >
                {darkMode ? (
                  <>
                    <Sun className="h-3 w-3 shrink-0 text-amber-300" />
                    <span>Açık</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-3 w-3 shrink-0 text-[#F3D2AF]" />
                    <span>Koyu</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Drawer Body */}
          <div
            className="sidebar-scroll min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-3.5 pt-3.5 pb-12"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Mobile Display Mode Toggle inside Drawer */}
            <label
              className={`flex cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 text-xs ${
                darkMode
                  ? 'border-white/[0.13] bg-[#1C1D22]/75 text-zinc-100 backdrop-blur-xl'
                  : 'border-[#09251C]/15 bg-[#F5ECE0] text-[#09251C] shadow-xs'
              }`}
            >
              <div>
                <div className="font-extrabold">
                  Yan Çevirince Tam Ekran
                </div>
                <div
                  className={`mt-0.5 text-[11px] leading-snug ${
                    darkMode ? 'text-zinc-400' : 'text-slate-600'
                  }`}
                >
                  Telefonu yan tuttuğunuzda tablo ekranı tam kaplasın
                </div>
              </div>
              <input
                type="checkbox"
                checked={autoLandscapeFullscreen}
                onChange={onToggleAutoLandscape}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[#A55704]"
              />
            </label>

            <SchedulerFilterPanelContent {...filterProps} />
          </div>
        </aside>
      </div>
    </>
  );
};
