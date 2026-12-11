import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type CourseProgressId = 'bm103' | 'bm101' | 'mat101' | 'fiz103';

export interface UnitProgressRecord {
  interactiveTotal: number;
  interactiveVisitedIds: string[];
  hapTotal: number;
  hapMasteredIds: string[];
}

type ProgressStoreMap = Record<string, UnitProgressRecord>;

const PROGRESS_STORAGE_KEY = 'sinavyoldasim_weekly_progress_v1';

function readProgressStore(): ProgressStoreMap {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressStoreMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeProgressStore(store: ProgressStoreMap): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function makeUnitKey(course: CourseProgressId, unitId: string): string {
  return `${course}:${unitId}`;
}

const EMPTY_RECORD: UnitProgressRecord = {
  interactiveTotal: 0,
  interactiveVisitedIds: [],
  hapTotal: 0,
  hapMasteredIds: [],
};

interface WeeklyProgressContextValue {
  course: CourseProgressId;
  unitId: string;
  record: UnitProgressRecord;
  reportInteractiveCard: (totalCards: number, visitedCardId: string) => void;
  reportHapTotal: (totalCards: number) => void;
  reportHapMastered: (cardId: string, totalCards: number) => void;
  resetHapProgress: () => void;
}

const WeeklyProgressContext = createContext<WeeklyProgressContextValue | null>(null);

interface WeeklyProgressProviderProps {
  course: CourseProgressId;
  unitId: string;
  defaultHapTotal?: number;
  children: React.ReactNode;
}

export const WeeklyProgressProvider: React.FC<WeeklyProgressProviderProps> = ({
  course,
  unitId,
  defaultHapTotal = 0,
  children,
}) => {
  const [store, setStore] = useState<ProgressStoreMap>(() => readProgressStore());
  const unitKey = makeUnitKey(course, unitId);

  useEffect(() => {
    if (defaultHapTotal <= 0) return;
    setStore((prev) => {
      const existing = prev[unitKey] || EMPTY_RECORD;
      if (existing.hapTotal === defaultHapTotal) return prev;
      const next: ProgressStoreMap = {
        ...prev,
        [unitKey]: {
          ...existing,
          hapTotal: defaultHapTotal,
        },
      };
      writeProgressStore(next);
      return next;
    });
  }, [unitKey, defaultHapTotal]);

  const reportInteractiveCard = useCallback(
    (totalCards: number, visitedCardId: string) => {
      if (!visitedCardId || totalCards <= 0) return;
      setStore((prev) => {
        const existing = prev[unitKey] || EMPTY_RECORD;
        const alreadyHasId = existing.interactiveVisitedIds.includes(visitedCardId);
        if (alreadyHasId && existing.interactiveTotal === totalCards) {
          return prev;
        }
        const nextVisited = alreadyHasId
          ? existing.interactiveVisitedIds
          : [...existing.interactiveVisitedIds, visitedCardId];
        const next: ProgressStoreMap = {
          ...prev,
          [unitKey]: {
            ...existing,
            interactiveTotal: totalCards,
            interactiveVisitedIds: nextVisited,
          },
        };
        writeProgressStore(next);
        return next;
      });
    },
    [unitKey]
  );

  const reportHapTotal = useCallback(
    (totalCards: number) => {
      if (totalCards <= 0) return;
      setStore((prev) => {
        const existing = prev[unitKey] || EMPTY_RECORD;
        if (existing.hapTotal === totalCards) return prev;
        const next: ProgressStoreMap = {
          ...prev,
          [unitKey]: {
            ...existing,
            hapTotal: totalCards,
          },
        };
        writeProgressStore(next);
        return next;
      });
    },
    [unitKey]
  );

  const reportHapMastered = useCallback(
    (cardId: string, totalCards: number) => {
      if (!cardId || totalCards <= 0) return;
      setStore((prev) => {
        const existing = prev[unitKey] || EMPTY_RECORD;
        const alreadyHasId = existing.hapMasteredIds.includes(cardId);
        if (alreadyHasId && existing.hapTotal === totalCards) {
          return prev;
        }
        const nextMastered = alreadyHasId
          ? existing.hapMasteredIds
          : [...existing.hapMasteredIds, cardId];
        const next: ProgressStoreMap = {
          ...prev,
          [unitKey]: {
            ...existing,
            hapTotal: totalCards,
            hapMasteredIds: nextMastered,
          },
        };
        writeProgressStore(next);
        return next;
      });
    },
    [unitKey]
  );

  const resetHapProgress = useCallback(() => {
    setStore((prev) => {
      const existing = prev[unitKey] || EMPTY_RECORD;
      if (existing.hapMasteredIds.length === 0) return prev;
      const next: ProgressStoreMap = {
        ...prev,
        [unitKey]: {
          ...existing,
          hapMasteredIds: [],
        },
      };
      writeProgressStore(next);
      return next;
    });
  }, [unitKey]);

  const record = store[unitKey] || EMPTY_RECORD;

  const value = useMemo<WeeklyProgressContextValue>(
    () => ({
      course,
      unitId,
      record,
      reportInteractiveCard,
      reportHapTotal,
      reportHapMastered,
      resetHapProgress,
    }),
    [
      course,
      unitId,
      record,
      reportInteractiveCard,
      reportHapTotal,
      reportHapMastered,
      resetHapProgress,
    ]
  );

  return (
    <WeeklyProgressContext.Provider value={value}>
      {children}
    </WeeklyProgressContext.Provider>
  );
};

export function useWeeklyProgress(): WeeklyProgressContextValue | null {
  return useContext(WeeklyProgressContext);
}

/**
 * Read-only completion for a unit outside its provider (week strip, home page).
 * Counts the two areas that persist: interactive cards visited and hap cards mastered.
 * Returns null when the unit was never opened.
 */
export function readUnitCompletion(course: CourseProgressId, unitId: string): number | null {
  const rec = readProgressStore()[makeUnitKey(course, unitId)];
  if (!rec) return null;
  const parts: number[] = [];
  if (rec.interactiveTotal > 0) {
    parts.push(Math.min(1, rec.interactiveVisitedIds.length / rec.interactiveTotal));
  }
  if (rec.hapTotal > 0) {
    parts.push(Math.min(1, rec.hapMasteredIds.length / rec.hapTotal));
  }
  if (parts.length === 0) return 0;
  return Math.round((parts.reduce((a, b) => a + b, 0) / parts.length) * 100);
}

/** Average completion across the given units; units never opened count as 0. */
export function readCourseCompletion(course: CourseProgressId, unitIds: string[]): number {
  if (unitIds.length === 0) return 0;
  const sum = unitIds.reduce((acc, id) => acc + (readUnitCompletion(course, id) ?? 0), 0);
  return Math.round(sum / unitIds.length);
}
