import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { withSheetPresence } from './shell/Presence';
import {
  AlertTriangle,
  Check,
  Clock,
  Layers,
  MapPin,
  User,
  X,
} from 'lucide-react';
import {
  CourseSection,
  GeneratedSchedule,
  ScheduleDataPayload,
  SectionModalTarget,
} from '../types/scheduler';
import { doTimesOverlap } from '../utils/scheduleEngine';

interface SchedulerSectionModalProps {
  open: boolean;
  modalData: SectionModalTarget | null;
  courseData: ScheduleDataPayload;
  currentSchedule: GeneratedSchedule | null;
  darkMode: boolean;
  onClose: () => void;
  onApplySection: (
    courseCode: string,
    component: 'theory' | 'lab' | 'all',
    targetSection: CourseSection,
    isForcedConflict: boolean
  ) => void;
}

const SchedulerSectionModalInner: React.FC<SchedulerSectionModalProps> = ({
  open,
  modalData,
  courseData,
  currentSchedule,
  darkMode,
  onClose,
  onApplySection,
}) => {
  const courses = courseData.courses;
  const [activeCourseCode, setActiveCourseCode] = useState<string>(
    () => modalData?.courseCode || courses[0]?.code || 'BM101'
  );
  const [activeComp, setActiveComp] = useState<'theory' | 'lab' | 'all'>(
    () => modalData?.component || 'all'
  );
  const [confirmTarget, setConfirmTarget] = useState<{
    courseCode: string;
    component: 'theory' | 'lab' | 'all';
    section: CourseSection;
    conflictingCourseNames: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    if (modalData?.courseCode) {
      setActiveCourseCode(modalData.courseCode);
      const c = courses.find((item) => item.code === modalData.courseCode);
      if (c?.type === 'departmental') {
        const comps = c.components.map((cp) => cp.component);
        if (
          modalData.component !== 'all' &&
          comps.includes(modalData.component)
        ) {
          setActiveComp(modalData.component);
        } else {
          setActiveComp(comps[0] || 'theory');
        }
      } else {
        setActiveComp('all');
      }
    }
    setConfirmTarget(null);
  }, [open, modalData, courses]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (confirmTarget) setConfirmTarget(null);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, confirmTarget, onClose]);

  const selectedCourse = useMemo(
    () => courses.find((c) => c.code === activeCourseCode) || courses[0],
    [courses, activeCourseCode]
  );

  const isDept = selectedCourse?.type === 'departmental';
  const availableComps = useMemo(
    () =>
      isDept
        ? selectedCourse.components.map((c) => c.component)
        : (['all'] as Array<'theory' | 'lab' | 'all'>),
    [isDept, selectedCourse]
  );

  const handleCourseTabChange = (code: string) => {
    setActiveCourseCode(code);
    const nextCourse = courses.find((c) => c.code === code);
    if (nextCourse?.type === 'departmental') {
      setActiveComp(nextCourse.components[0]?.component || 'theory');
    } else {
      setActiveComp('all');
    }
    setConfirmTarget(null);
  };

  const sections = useMemo(() => {
    if (!selectedCourse) return [];
    if (isDept) {
      const compObj = selectedCourse.components.find(
        (c) => c.component === activeComp
      );
      return compObj ? compObj.sections : selectedCourse.components[0]?.sections || [];
    }
    return selectedCourse.components[0]?.sections || [];
  }, [selectedCourse, isDept, activeComp]);

  const activeSelection = useMemo(() => {
    if (!currentSchedule) return null;
    return currentSchedule.selections.find(
      (s) =>
        s.courseCode === activeCourseCode &&
        (activeComp === 'all' || s.component === activeComp)
    );
  }, [currentSchedule, activeCourseCode, activeComp]);

  const checkSectionConflict = useCallback(
    (sec: CourseSection) => {
      const isCurrent = Boolean(
        activeSelection && activeSelection.section === sec.section
      );
      if (!currentSchedule) {
        return { isCurrent, hasConflict: false, conflictingCourseNames: '' };
      }
      const otherSlots = currentSchedule.slots.filter(
        (s) =>
          !(
            s.courseCode === activeCourseCode &&
            (activeComp === 'all' || s.component === activeComp)
          )
      );
      const conflicts = otherSlots.filter((os) =>
        sec.slots.some((ss) => doTimesOverlap(os, ss))
      );
      const conflictingCourseNames = Array.from(
        new Set(conflicts.map((c) => `${c.courseCode} (${c.courseName})`))
      ).join(', ');

      return {
        isCurrent,
        hasConflict: conflicts.length > 0,
        conflictingCourseNames,
      };
    },
    [activeSelection, currentSchedule, activeCourseCode, activeComp]
  );

  if (!open || !currentSchedule || !selectedCourse) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-sm sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Manuel Şube Seçimi"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${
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
              <Layers className="h-3.5 w-3.5 text-[#D97706]" />
              Manuel Şube Seçimi &amp; Çakışma Çözücü
            </div>
            <h3 className="mt-1 text-lg font-extrabold tracking-tight">
              {selectedCourse.code} — {selectedCourse.name}
              {activeComp !== 'all'
                ? activeComp === 'lab'
                  ? ' (Laboratuvar)'
                  : ' (Teori)'
                : ''}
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

        {/* Course Switcher Tabs */}
        <div
          className={`flex flex-wrap gap-1.5 border-b px-5 py-3 ${
            darkMode
              ? 'border-white/10 bg-black/20'
              : 'border-ink/12 bg-paper-2'
          }`}
        >
          {courses.map((c) => {
            const active = c.code === activeCourseCode;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => handleCourseTabChange(c.code)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition-colors ${
                  active
                    ? darkMode
                      ? 'border-amber-400/60 bg-amber-500 text-zinc-950'
                      : 'border-ink bg-ink text-paper'
                    : darkMode
                    ? 'border-white/12 bg-white/[0.06] text-zinc-300 hover:border-white/30'
                    : 'border-ink/15 bg-white text-ink hover:bg-paper'
                }`}
              >
                {c.code}
              </button>
            );
          })}
        </div>

        {/* Component Sub-tabs for departmental courses with lab+theory */}
        {isDept && availableComps.length > 1 && (
          <div
            className={`flex gap-2 border-b px-5 py-2.5 ${
              darkMode
                ? 'border-white/10 bg-white/[0.03]'
                : 'border-ink/10 bg-white'
            }`}
          >
            {availableComps.map((comp) => {
              const active = comp === activeComp;
              return (
                <button
                  key={comp}
                  type="button"
                  onClick={() => {
                    setActiveComp(comp);
                    setConfirmTarget(null);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-accent text-paper shadow-xs'
                      : darkMode
                      ? 'bg-white/10 text-zinc-300 hover:bg-white/15'
                      : 'border border-ink/15 bg-paper text-ink hover:bg-paper-2'
                  }`}
                >
                  {comp === 'lab' ? 'Laboratuvar Şubeleri' : 'Teori Şubeleri'}
                </button>
              );
            })}
          </div>
        )}

        {/* Section List */}
        <div className="flex-1 space-y-2.5 overflow-y-auto p-5">
          {sections.map((sec) => {
            const { isCurrent, hasConflict, conflictingCourseNames } =
              checkSectionConflict(sec);

            return (
              <div
                key={sec.section}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 sm:flex-row sm:items-center ${
                  isCurrent
                    ? darkMode
                      ? 'border-emerald-400/40 bg-emerald-950/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                      : 'border-ink/35 bg-paper-2 shadow-xs'
                    : hasConflict
                    ? darkMode
                      ? 'border-red-500/40 bg-red-950/25'
                      : 'border-red-300 bg-red-50/80'
                    : darkMode
                    ? 'border-white/10 bg-white/[0.05]'
                    : 'border-ink/12 bg-white'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-extrabold">
                      Şube {sec.section}
                    </span>
                    {isCurrent ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                          darkMode
                            ? 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200'
                            : 'border-ink/20 bg-ink text-paper'
                        }`}
                      >
                        <Check className="h-3 w-3" /> Aktif Şube
                      </span>
                    ) : hasConflict ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                          darkMode
                            ? 'border-red-500/40 bg-red-500/20 text-red-300'
                            : 'border-red-300 bg-red-100 text-red-900'
                        }`}
                      >
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        {conflictingCourseNames} ile Çakışıyor
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-bold ${
                          darkMode
                            ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                            : 'border-emerald-700/25 bg-emerald-50 text-emerald-900'
                        }`}
                      >
                        Çakışmasız (Uygun)
                      </span>
                    )}
                  </div>

                  <div
                    className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${
                      darkMode ? 'text-zinc-300' : 'text-slate-700'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <User className="h-3.5 w-3.5 opacity-70" />
                      {sec.instructor || 'Öğretim Üyesi Belirtilmedi'}
                    </span>
                    {sec.room && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold">
                        <MapPin className="h-3.5 w-3.5 opacity-70" />
                        {sec.room}
                      </span>
                    )}
                  </div>

                  <div
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums ${
                      darkMode ? 'text-zinc-400' : 'text-slate-600'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5 opacity-70" />
                    {sec.slots.map((s) => `${s.day} ${s.start}–${s.end}`).join(' · ')}
                  </div>
                </div>

                <div className="shrink-0">
                  {isCurrent ? (
                    <button
                      type="button"
                      disabled
                      className={`w-full rounded-lg border px-4 py-2 text-xs font-bold opacity-60 sm:w-auto ${
                        darkMode
                          ? 'border-white/15 bg-white/10 text-zinc-300'
                          : 'border-ink/15 bg-paper text-slate-600'
                      }`}
                    >
                      Seçili
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (hasConflict) {
                          setConfirmTarget({
                            courseCode: activeCourseCode,
                            component: activeComp,
                            section: sec,
                            conflictingCourseNames,
                          });
                        } else {
                          onApplySection(activeCourseCode, activeComp, sec, false);
                          onClose();
                        }
                      }}
                      className={`w-full rounded-lg px-4 py-2 text-xs font-bold transition-colors sm:w-auto ${
                        hasConflict
                          ? 'border border-red-500/60 bg-red-600 text-white hover:bg-red-700'
                          : darkMode
                          ? 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400'
                          : 'bg-ink text-paper hover:bg-ink-3'
                      }`}
                    >
                      {hasConflict ? 'Çakışmayı Çöz & Seç' : 'Bu Şubeyi Seç'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two-step Conflict Confirmation Dialog */}
      {confirmTarget && (
        <div
          className="sy-dialog-scrim fixed inset-0 z-[80] flex items-center justify-center bg-ink/45 p-4 backdrop-blur-md"
          onClick={() => setConfirmTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`sy-dialog-panel w-full max-w-md rounded-2xl border p-5 backdrop-blur-2xl shadow-2xl ${
              darkMode
                ? 'border-red-500/40 bg-[#18191E]/92 text-zinc-100'
                : 'border-red-300 bg-white/95 text-zinc-900'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-500/15 text-red-500">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-base font-extrabold">
                  Yine de seçmek istiyor musunuz?
                </h4>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    darkMode ? 'text-zinc-300' : 'text-zinc-600'
                  }`}
                >
                  Bu seçim, çakışan derslerin şubelerini otomatik olarak değiştirerek sıfır çakışmalı yeni kombinasyonlar arayacaktır.
                </p>
              </div>
            </div>

            <div
              className={`mt-4 rounded-lg border p-3 text-xs leading-relaxed ${
                darkMode
                  ? 'border-red-500/35 bg-red-950/30 text-red-200'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="font-bold">
                {confirmTarget.courseCode} · Şube {confirmTarget.section.section} kilitlenecek
              </div>
              <div className="mt-1 opacity-90">
                Serbest bırakılacak çakışan ders(ler): {confirmTarget.conflictingCourseNames}
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmTarget(null)}
                className={`rounded-lg border px-4 py-2 text-xs font-bold ${
                  darkMode
                    ? 'border-white/15 bg-white/10 text-zinc-200 hover:bg-white/20'
                    : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50'
                }`}
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = confirmTarget;
                  setConfirmTarget(null);
                  onClose();
                  onApplySection(
                    target.courseCode,
                    target.component,
                    target.section,
                    true
                  );
                }}
                className="rounded-lg bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
              >
                Yine de Değiştir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const SchedulerSectionModal = withSheetPresence(SchedulerSectionModalInner, (p) => Boolean(p.open), 'dialog');
