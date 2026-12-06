import { GAZI_ACADEMIC_CALENDAR_2026_2027 } from '../data/cengScheduleData';
import { AcademicCalendarEvent } from '../types/scheduler';

const TR_MONTHS: Record<string, number> = {
  ocak: 0,
  şubat: 1,
  subat: 1,
  mart: 2,
  nisan: 3,
  mayıs: 4,
  mayis: 4,
  haziran: 5,
  temmuz: 6,
  ağustos: 7,
  agustos: 7,
  eylül: 8,
  eylul: 8,
  ekim: 9,
  kasım: 10,
  kasim: 10,
  aralık: 11,
  aralik: 11,
};

export interface AnnotatedCalendarEvent extends AcademicCalendarEvent {
  startMs: number;
  endMs: number;
  isPast: boolean;
  isCurrent: boolean;
  daysUntilStart: number;
  intraRatio: number;
}

export function parseTurkishDateRange(dateStr: string): {
  startMs: number;
  endMs: number;
} {
  const cleaned = dateStr.trim().replace(/\s+/g, ' ');
  const parts = cleaned.split(/[–-]/).map((p) => p.trim());

  const parsePart = (
    str: string,
    fallbackMonth?: number,
    fallbackYear?: number
  ) => {
    const tokens = str.split(' ');
    const day = parseInt(tokens[0], 10) || 1;
    let month = fallbackMonth ?? 0;
    let year = fallbackYear ?? 2026;
    for (let i = 1; i < tokens.length; i++) {
      const lower = tokens[i].toLocaleLowerCase('tr-TR');
      if (lower in TR_MONTHS) {
        month = TR_MONTHS[lower];
      } else if (/^\d{4}$/.test(tokens[i])) {
        year = parseInt(tokens[i], 10);
      }
    }
    return { day, month, year };
  };

  if (parts.length === 1) {
    const p = parsePart(parts[0]);
    const ms = Date.UTC(p.year, p.month, p.day);
    return { startMs: ms, endMs: ms };
  }

  const right = parsePart(parts[parts.length - 1]);
  const left = parsePart(parts[0], right.month, right.year);
  return {
    startMs: Date.UTC(left.year, left.month, left.day),
    endMs: Date.UTC(right.year, right.month, right.day),
  };
}

export function parseDotDateMs(dotDate: string): number | null {
  const m = dotDate.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
  if (!m) return null;
  return Date.UTC(
    parseInt(m[3], 10),
    parseInt(m[2], 10) - 1,
    parseInt(m[1], 10)
  );
}

export function getIstanbulTodayInfo(): {
  todayMs: number;
  todayLabel: string;
  todayShortLabel: string;
} {
  const now = new Date();
  const trNow = new Date(
    now.toLocaleString('en-US', { timeZone: 'Europe/Istanbul' })
  );
  const todayMs = Date.UTC(
    trNow.getFullYear(),
    trNow.getMonth(),
    trNow.getDate()
  );
  const todayLabel = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(trNow);
  const todayShortLabel = new Intl.DateTimeFormat('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(trNow);

  return { todayMs, todayLabel, todayShortLabel };
}

export function getAnnotatedCalendarEvents(
  events: AcademicCalendarEvent[] = GAZI_ACADEMIC_CALENDAR_2026_2027
): {
  todayMs: number;
  todayLabel: string;
  todayShortLabel: string;
  entries: AnnotatedCalendarEvent[];
} {
  const { todayMs, todayLabel, todayShortLabel } = getIstanbulTodayInfo();
  const DAY_MS = 86_400_000;

  const entries = events.map((ev) => {
    const range = parseTurkishDateRange(ev.date);
    const isPast = todayMs > range.endMs;
    const isCurrent = todayMs >= range.startMs && todayMs <= range.endMs;
    const daysUntilStart = Math.round((range.startMs - todayMs) / DAY_MS);

    let intraRatio = 0.5;
    if (isCurrent && range.endMs > range.startMs) {
      intraRatio = Math.max(
        0.22,
        Math.min(
          0.78,
          (todayMs - range.startMs) / (range.endMs - range.startMs)
        )
      );
    }

    return {
      ...ev,
      ...range,
      isPast,
      isCurrent,
      daysUntilStart,
      intraRatio,
    };
  });

  return { todayMs, todayLabel, todayShortLabel, entries };
}
