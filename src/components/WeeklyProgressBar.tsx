import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useWeeklyProgress } from '../utils/weeklyProgress';

interface WeeklyProgressBarProps {
  unitTag: string;
  hapTotal: number;
  quizAnswered: number;
  quizTotal: number;
  lang?: 'tr' | 'en';
  activeSubTab?: string;
  onJumpSubTab?: (tab: 'interactive' | 'hap' | 'quiz') => void;
}

export const WeeklyProgressBar: React.FC<WeeklyProgressBarProps> = ({
  unitTag,
  hapTotal,
  quizAnswered,
  quizTotal,
  lang = 'tr',
  activeSubTab,
  onJumpSubTab,
}) => {
  const ctx = useWeeklyProgress();
  const isEn = lang === 'en';

  const interactiveTotal = ctx?.record.interactiveTotal || 0;
  const interactiveDone = Math.min(
    interactiveTotal,
    ctx?.record.interactiveVisitedIds.length || 0
  );
  const interactivePct =
    interactiveTotal > 0
      ? Math.min(100, Math.round((interactiveDone / interactiveTotal) * 100))
      : 0;

  const effectiveHapTotal = Math.max(hapTotal, ctx?.record.hapTotal || 0);
  const hapDone = Math.min(
    effectiveHapTotal,
    ctx?.record.hapMasteredIds.length || 0
  );
  const hapPct =
    effectiveHapTotal > 0
      ? Math.min(100, Math.round((hapDone / effectiveHapTotal) * 100))
      : 0;

  const safeQuizDone = Math.min(quizTotal, Math.max(0, quizAnswered));
  const quizPct =
    quizTotal > 0
      ? Math.min(100, Math.round((safeQuizDone / quizTotal) * 100))
      : 0;

  const activeAreas: number[] = [interactivePct];
  if (effectiveHapTotal > 0) activeAreas.push(hapPct);
  if (quizTotal > 0) activeAreas.push(quizPct);

  const overallPct =
    activeAreas.length > 0
      ? Math.round(
          activeAreas.reduce((sum, val) => sum + val, 0) / activeAreas.length
        )
      : 0;

  const isCompleted = overallPct === 100;

  const items: Array<{
    id: 'interactive' | 'hap' | 'quiz';
    label: string;
    pct: number;
    detail: string;
    barColor: string;
  }> = [
    {
      id: 'interactive',
      label: isEn ? 'Interactive' : 'İnteraktif',
      pct: interactivePct,
      detail:
        interactiveTotal > 0
          ? `${interactiveDone}/${interactiveTotal}`
          : isEn
          ? 'Open'
          : 'Açılmadı',
      barColor: 'bg-accent',
    },
    {
      id: 'hap',
      label: isEn ? 'Key Insights' : 'Hap Bilgi',
      pct: hapPct,
      detail: `${hapDone}/${effectiveHapTotal}`,
      barColor: 'bg-emerald-600',
    },
    {
      id: 'quiz',
      label: isEn ? 'Practice Quiz' : 'Hızlı Soru',
      pct: quizPct,
      detail: `${safeQuizDone}/${quizTotal}`,
      barColor: 'bg-ink',
    },
  ];

  return (
    <section
      aria-label={isEn ? 'Weekly Completion Progress' : 'Haftalık Tamamlanma İlerlemesi'}
      className="no-print rounded-xl border border-ink/12 bg-white px-4 py-3.5 shadow-2xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
          {isCompleted && (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          )}
          <span>
            {unitTag} ·{' '}
            {isEn ? 'Weekly Completion' : 'Haftalık Tamamlanma Oranı'}
          </span>
        </div>

        <span
          className={`font-mono text-xs font-extrabold tabular-nums ${
            isCompleted ? 'text-emerald-700' : 'text-ink'
          }`}
        >
          %{overallPct}
        </span>
      </div>

      {/* Main Overall Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={overallPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={isEn ? 'Weekly overall progress' : 'Genel haftalık ilerleme'}
        className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-paper-2"
      >
        <div
          style={{ width: `${overallPct}%` }}
          className={`h-full rounded-full transition-[width] duration-300 ease-out ${
            isCompleted
              ? 'bg-emerald-600'
              : 'bg-gradient-to-r from-ink via-[#134636] to-accent'
          }`}
        />
      </div>

      {/* 3-Area Breakdown */}
      <div className="mt-3 grid grid-cols-3 gap-2">
        {items.map((item) => {
          const isCurrent = activeSubTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onJumpSubTab?.(item.id)}
              className={`rounded-lg border px-2.5 py-2 text-left transition-colors ${
                isCurrent
                  ? 'border-ink/35 bg-paper'
                  : 'border-ink/10 bg-paper/55 hover:border-ink/25 hover:bg-paper'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-[11px] font-bold text-ink">
                <span className="truncate">{item.label}</span>
                <span className="shrink-0 font-mono text-[10.5px] font-extrabold tabular-nums">
                  %{item.pct}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white">
                <div
                  style={{ width: `${item.pct}%` }}
                  className={`h-full rounded-full transition-[width] duration-300 ease-out ${item.barColor}`}
                />
              </div>
              <div className="mt-1 font-mono text-[10px] font-semibold text-slate-500 tabular-nums">
                {item.detail}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
