import { useWeeklyProgress } from '../../utils/weeklyProgress';

export interface UnitProgressNumbers {
  interactive: number;
  hap: number;
  quiz: number;
  overall: number;
}

const pct = (done: number, total: number) =>
  total > 0 ? Math.min(100, Math.round((Math.min(done, total) / total) * 100)) : 0;

/**
 * Live progress for the unit inside a WeeklyProgressProvider.
 * Same arithmetic as the old WeeklyProgressBar, so numbers stay comparable.
 */
export function useUnitProgress(hapTotal: number, quizAnswered: number, quizTotal: number): UnitProgressNumbers {
  const ctx = useWeeklyProgress();
  const interactiveTotal = ctx?.record.interactiveTotal || 0;
  const interactive = pct(ctx?.record.interactiveVisitedIds.length || 0, interactiveTotal);
  const effectiveHapTotal = Math.max(hapTotal, ctx?.record.hapTotal || 0);
  const hap = pct(ctx?.record.hapMasteredIds.length || 0, effectiveHapTotal);
  const quiz = pct(Math.max(0, quizAnswered), quizTotal);

  const areas = [interactive];
  if (effectiveHapTotal > 0) areas.push(hap);
  if (quizTotal > 0) areas.push(quiz);
  const overall = Math.round(areas.reduce((a, b) => a + b, 0) / areas.length);

  return { interactive, hap, quiz, overall };
}
