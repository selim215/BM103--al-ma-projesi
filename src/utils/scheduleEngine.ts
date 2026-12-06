import {
  SCHEDULER_DAYS,
  SLOT_LABELS,
  TIME_SLOTS,
} from '../data/cengScheduleData';
import {
  AlternativeSectionInfo,
  EnrichedTimeSlot,
  GeneratedSchedule,
  InstructorEntry,
  InstructorFiltersMap,
  LockedSectionsMap,
  ScheduleDataPayload,
  ScheduleScore,
  ScheduleSelection,
  SchedulerCourse,
  TimeSlot,
  WeekDay,
} from '../types/scheduler';

interface DecisionOption {
  section: number;
  hasAlternative: boolean;
  allSections: AlternativeSectionInfo[];
  slots: EnrichedTimeSlot[];
}

interface DecisionUnit {
  id: string;
  courseCode: string;
  courseName: string;
  type: 'departmental' | 'common';
  component?: 'theory' | 'lab';
  options: DecisionOption[];
}

export function timeToMinutes(t: string): number {
  const [h, m] = t.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function getSlotIndex(t: string): number {
  return (TIME_SLOTS as readonly string[]).indexOf(t);
}

export function getSlotSpan(s: string, e: string): number {
  return Math.max(1, Math.ceil((timeToMinutes(e) - timeToMinutes(s)) / 60));
}

export function doTimesOverlap(a: TimeSlot, b: TimeSlot): boolean {
  if (a.day !== b.day) return false;
  const s1 = timeToMinutes(a.start);
  const e1 = timeToMinutes(a.end);
  const s2 = timeToMinutes(b.start);
  const e2 = timeToMinutes(b.end);
  return !(e1 <= s2 || e2 <= s1);
}

export function hasSlotConflict(existing: TimeSlot[], newSlots: TimeSlot[]): boolean {
  for (const e of existing) {
    for (const n of newSlots) {
      if (doTimesOverlap(e, n)) return true;
    }
  }
  return false;
}

export function getSlotSignature(slots: TimeSlot[]): string {
  return slots
    .map((s) => `${s.day}:${s.start}-${s.end}`)
    .sort()
    .join('|');
}

export function calcScore(slots: EnrichedTimeSlot[]): ScheduleScore {
  const isOnlineSlot = (s: EnrichedTimeSlot) =>
    s.courseCode === 'TAR101' ||
    Boolean(s.isOnline) ||
    s.room === 'UZAKTAN' ||
    s.room === 'ONLINE';

  const byDay: Partial<Record<WeekDay, EnrichedTimeSlot[]>> = {};
  for (const s of slots) {
    if (!byDay[s.day]) byDay[s.day] = [];
    byDay[s.day]!.push(s);
  }

  let totalGap = 0;
  let activeDays = 0;
  let totalHours = 0;
  let maxDailyGap = 0;
  let maxBlockGap = 0;

  for (const d of SCHEDULER_DAYS) {
    const sl = byDay[d];
    if (!sl || sl.length === 0) continue;

    for (const s of sl) {
      totalHours += (timeToMinutes(s.end) - timeToMinutes(s.start)) / 60;
    }

    const f2fSlots = sl.filter((s) => !isOnlineSlot(s));
    if (f2fSlots.length === 0) continue;

    activeDays++;
    const sorted = [...f2fSlots].sort(
      (a, b) => timeToMinutes(a.start) - timeToMinutes(b.start)
    );
    let dayGap = 0;
    for (let i = 1; i < sorted.length; i++) {
      const gap = timeToMinutes(sorted[i].start) - timeToMinutes(sorted[i - 1].end);
      if (gap > 0) {
        dayGap += gap;
        let blocks = 0;
        if (gap > 20 && gap <= 85) blocks = 1;
        else if (gap > 85 && gap <= 135) blocks = 2;
        else if (gap > 135) blocks = 3;
        if (blocks > maxBlockGap) maxBlockGap = blocks;
      }
    }
    totalGap += dayGap;
    maxDailyGap = Math.max(maxDailyGap, dayGap);
  }

  let badge: 'İyi' | 'Orta' | 'Kötü' = 'İyi';
  let badgeClass: 'good' | 'fair' | 'poor' = 'good';
  if (maxBlockGap > 2) {
    badge = 'Kötü';
    badgeClass = 'poor';
  } else if (maxBlockGap === 2) {
    badge = 'Orta';
    badgeClass = 'fair';
  }

  return {
    totalGap,
    activeDays,
    totalHours: Math.round(totalHours * 10) / 10,
    maxDailyGap,
    avgGapPerDay: activeDays > 0 ? Math.round(totalGap / activeDays) : 0,
    maxBlockGap,
    compactnessBadge: badge,
    compactnessClass: badgeClass,
  };
}

export function buildDecisionUnits(
  courses: SchedulerCourse[],
  instructorFilters: InstructorFiltersMap = {},
  lockedSections: LockedSectionsMap = {}
): DecisionUnit[] {
  const units: DecisionUnit[] = [];

  for (const c of courses) {
    const allowedInstructors = instructorFilters[c.code] || null;

    if (c.type === 'common') {
      const lockedSec = lockedSections[c.code];
      const sectionMap: Record<
        number,
        {
          section: number;
          instructor: string;
          room: string;
          slots: EnrichedTimeSlot[];
        }
      > = {};

      for (const comp of c.components) {
        for (const sec of comp.sections) {
          if (lockedSec !== undefined && sec.section !== lockedSec) continue;
          if (
            lockedSec === undefined &&
            allowedInstructors &&
            !allowedInstructors.includes(sec.instructor)
          ) {
            continue;
          }
          if (!sectionMap[sec.section]) {
            sectionMap[sec.section] = {
              section: sec.section,
              instructor: sec.instructor || '',
              room: sec.room || '',
              slots: [],
            };
          }
          sectionMap[sec.section].slots.push(
            ...sec.slots.map((s) => ({
              ...s,
              courseCode: c.code,
              courseName: c.name,
              component: comp.component,
              sectionNum: sec.section,
              instructor: sec.instructor || '',
              room: sec.room || '',
            }))
          );
        }
      }

      const signatureMap: Record<
        string,
        {
          section: number;
          sections: Array<{
            section: number;
            instructor: string;
            room: string;
            slots: EnrichedTimeSlot[];
          }>;
          slots: EnrichedTimeSlot[];
        }
      > = {};

      for (const sec of Object.values(sectionMap)) {
        const sig = getSlotSignature(sec.slots);
        if (!signatureMap[sig]) {
          signatureMap[sig] = { section: sec.section, sections: [sec], slots: sec.slots };
        } else {
          signatureMap[sig].sections.push(sec);
        }
      }

      const options: DecisionOption[] = Object.values(signatureMap).map((grp) => {
        const altSections = grp.sections.map((s) => ({
          section: s.section,
          instructor: s.instructor,
          room: s.room,
        }));
        const enhancedSlots = grp.slots.map((sl) => ({
          ...sl,
          hasAlternative: grp.sections.length > 1,
          allSections: altSections,
          primarySection: grp.section,
        }));
        return {
          section: grp.section,
          hasAlternative: grp.sections.length > 1,
          allSections: altSections,
          slots: enhancedSlots,
        };
      });

      if (options.length > 0) {
        units.push({
          id: c.code,
          courseCode: c.code,
          courseName: c.name,
          type: 'common',
          options,
        });
      }
    } else {
      for (const comp of c.components) {
        const unitId = `${c.code}_${comp.component}`;
        const lockedSec = lockedSections[unitId];

        const filteredSections = comp.sections.filter((sec) => {
          if (lockedSec !== undefined) return sec.section === lockedSec;
          if (allowedInstructors && !allowedInstructors.includes(sec.instructor)) return false;
          return true;
        });

        const signatureMap: Record<
          string,
          {
            section: number;
            sections: typeof filteredSections;
            slots: TimeSlot[];
          }
        > = {};

        for (const sec of filteredSections) {
          const sig = getSlotSignature(sec.slots);
          if (!signatureMap[sig]) {
            signatureMap[sig] = { section: sec.section, sections: [sec], slots: sec.slots };
          } else {
            signatureMap[sig].sections.push(sec);
          }
        }

        const options: DecisionOption[] = Object.values(signatureMap).map((grp) => {
          const altSections = grp.sections.map((s) => ({
            section: s.section,
            instructor: s.instructor,
            room: s.room,
          }));
          const enhancedSlots: EnrichedTimeSlot[] = grp.slots.map((s) => ({
            ...s,
            courseCode: c.code,
            courseName: c.name,
            component: comp.component,
            sectionNum: grp.section,
            instructor: grp.sections[0].instructor || '',
            room: grp.sections[0].room || '',
            hasAlternative: grp.sections.length > 1,
            allSections: altSections,
            primarySection: grp.section,
          }));
          return {
            section: grp.section,
            hasAlternative: grp.sections.length > 1,
            allSections: altSections,
            slots: enhancedSlots,
          };
        });

        if (options.length > 0) {
          units.push({
            id: unitId,
            courseCode: c.code,
            courseName: c.name,
            type: 'departmental',
            component: comp.component,
            options,
          });
        }
      }
    }
  }

  return units;
}

export function generateSchedules(
  courses: SchedulerCourse[],
  freeDays: WeekDay[] = [],
  instructorFilters: InstructorFiltersMap = {},
  maxResults = 500,
  lockedSections: LockedSectionsMap = {},
  previousSelections: ScheduleSelection[] = []
): GeneratedSchedule[] {
  const units = buildDecisionUnits(courses, instructorFilters, lockedSections);
  const totalExpectedUnits = courses.reduce(
    (acc, c) => acc + (c.type === 'common' ? 1 : c.components.length),
    0
  );
  if (units.length < totalExpectedUnits) return [];

  const results: GeneratedSchedule[] = [];

  function bt(
    ui: number,
    currentSlots: EnrichedTimeSlot[],
    currentSelections: ScheduleSelection[]
  ) {
    if (results.length >= maxResults) return;
    if (ui === units.length) {
      results.push({
        selections: [...currentSelections],
        slots: [...currentSlots],
        score: calcScore(currentSlots),
      });
      return;
    }

    const u = units[ui];
    for (const opt of u.options) {
      if (freeDays.length > 0 && opt.slots.some((s) => freeDays.includes(s.day))) continue;
      if (hasSlotConflict(currentSlots, opt.slots)) continue;

      currentSelections.push({
        unitId: u.id,
        courseCode: u.courseCode,
        courseName: u.courseName,
        component: u.component || 'all',
        section: opt.section,
        hasAlternative: opt.hasAlternative,
        allSections: opt.allSections,
        slots: opt.slots,
      });
      currentSlots.push(...opt.slots);

      bt(ui + 1, currentSlots, currentSelections);

      currentSelections.pop();
      currentSlots.splice(currentSlots.length - opt.slots.length, opt.slots.length);
    }
  }

  bt(0, [], []);

  results.sort((a, b) => {
    if (previousSelections && previousSelections.length > 0) {
      let aMatches = 0;
      let bMatches = 0;
      for (const p of previousSelections) {
        if (
          a.selections.some(
            (s) =>
              s.courseCode === p.courseCode &&
              s.component === p.component &&
              s.section === p.section
          )
        ) {
          aMatches++;
        }
        if (
          b.selections.some(
            (s) =>
              s.courseCode === p.courseCode &&
              s.component === p.component &&
              s.section === p.section
          )
        ) {
          bMatches++;
        }
      }
      if (bMatches !== aMatches) return bMatches - aMatches;
    }
    return a.score.totalGap - b.score.totalGap;
  });

  return results;
}

export function extractInstructorsByCourse(
  courses: SchedulerCourse[]
): Record<string, InstructorEntry[]> {
  const map: Record<string, InstructorEntry[]> = {};
  for (const c of courses) {
    const instSet = new Set<string>();
    const instSections: Record<string, string[]> = {};
    for (const comp of c.components) {
      for (const sec of comp.sections) {
        if (sec.instructor) {
          instSet.add(sec.instructor);
          if (!instSections[sec.instructor]) instSections[sec.instructor] = [];
          const label = `${comp.component === 'lab' ? 'Lab ' : ''}Ş.${sec.section}`;
          if (!instSections[sec.instructor].includes(label)) {
            instSections[sec.instructor].push(label);
          }
        }
      }
    }
    map[c.code] = Array.from(instSet).map((name) => ({
      name,
      sections: instSections[name] || [],
    }));
  }
  return map;
}

export function buildAllInstructorFilters(
  courses: SchedulerCourse[]
): InstructorFiltersMap {
  const map = extractInstructorsByCourse(courses);
  const filters: InstructorFiltersMap = {};
  for (const [code, insts] of Object.entries(map)) {
    filters[code] = insts.map((i) => i.name);
  }
  return filters;
}

export function computeMandatoryInstructors(
  courses: SchedulerCourse[]
): Record<string, Set<string>> {
  const mandatoryMap: Record<string, Set<string>> = {};

  for (const c of courses) {
    const reqSet = new Set<string>();
    for (const comp of c.components) {
      const uniqueInsts = new Set(
        comp.sections.map((s) => s.instructor).filter(Boolean)
      );
      if (uniqueInsts.size === 1) {
        const [onlyInst] = Array.from(uniqueInsts);
        reqSet.add(onlyInst);
      }
    }
    mandatoryMap[c.code] = reqSet;
  }

  return mandatoryMap;
}

export function applySmartFilters(
  schedules: GeneratedSchedule[],
  opts: {
    lunchBreakFilter: boolean;
    noEarlyMorningFilter: boolean;
    compactGapsFilter: boolean;
    earlyFinishFilter: boolean;
    balancedLoadFilter: boolean;
  }
): GeneratedSchedule[] {
  const {
    lunchBreakFilter,
    noEarlyMorningFilter,
    compactGapsFilter,
    earlyFinishFilter,
    balancedLoadFilter,
  } = opts;

  if (
    !lunchBreakFilter &&
    !noEarlyMorningFilter &&
    !compactGapsFilter &&
    !earlyFinishFilter &&
    !balancedLoadFilter
  ) {
    return schedules;
  }

  const isOnlineSlot = (s: EnrichedTimeSlot) =>
    s.courseCode === 'TAR101' ||
    Boolean(s.isOnline) ||
    s.room === 'UZAKTAN' ||
    s.room === 'ONLINE';

  return schedules.filter((sch) => {
    const f2fSlots = sch.slots.filter((s) => !isOnlineSlot(s));

    if (noEarlyMorningFilter) {
      if (f2fSlots.some((s) => timeToMinutes(s.start) < 570)) {
        return false;
      }
    }

    if (compactGapsFilter) {
      if (sch.score.maxDailyGap > 130 || sch.score.maxBlockGap > 2) {
        return false;
      }
    }

    if (earlyFinishFilter) {
      if (f2fSlots.some((s) => timeToMinutes(s.end) > 1000)) {
        return false;
      }
    }

    if (balancedLoadFilter) {
      const hoursByDay: Partial<Record<WeekDay, number>> = {};
      for (const s of f2fSlots) {
        hoursByDay[s.day] =
          (hoursByDay[s.day] || 0) + getSlotSpan(s.start, s.end);
      }
      if (Object.values(hoursByDay).some((h) => (h || 0) > 7)) {
        return false;
      }
    }

    if (lunchBreakFilter) {
      const LUNCH_START = 750; // 12:30
      const LUNCH_END = 800; // 13:20
      const daysWithLunchConflict = new Set<WeekDay>();
      for (const slot of f2fSlots) {
        const sStart = timeToMinutes(slot.start);
        const sEnd = timeToMinutes(slot.end);
        if (sStart < LUNCH_END && sEnd > LUNCH_START) {
          daysWithLunchConflict.add(slot.day);
        }
      }
      if (daysWithLunchConflict.size > 1) return false;
    }

    return true;
  });
}

export function normalizeTurkishText(s: string): string {
  if (!s) return '';
  return s
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseCustomCourseJson(raw: string): ScheduleDataPayload | null {
  try {
    const parsed = JSON.parse(raw) as Partial<ScheduleDataPayload>;
    if (!parsed || !Array.isArray(parsed.courses) || parsed.courses.length === 0) {
      return null;
    }
    const valid = parsed.courses.every(
      (c) =>
        typeof c.code === 'string' &&
        typeof c.name === 'string' &&
        Array.isArray(c.components) &&
        c.components.length > 0
    );
    return valid ? (parsed as ScheduleDataPayload) : null;
  } catch {
    return null;
  }
}

// ============================================================
// CLIENT-SIDE EXPORT HELPERS (Zero heavy runtime bundles)
// ============================================================

function triggerFileDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

const CANVAS_COURSE_PALETTE = [
  { bg: '#E8F0FE', border: '#1E40AF', text: '#1E3A8A', muted: '#3B5998' },
  { bg: '#E6F4EA', border: '#15803D', text: '#0F5132', muted: '#2E7D32' },
  { bg: '#FEF3C7', border: '#B45309', text: '#78350F', muted: '#92400E' },
  { bg: '#E0F2FE', border: '#0369A1', text: '#0C4A6E', muted: '#0284C7' },
  { bg: '#FCE7F3', border: '#BE185D', text: '#831843', muted: '#9D174D' },
  { bg: '#F3E8FF', border: '#6D28D9', text: '#4C1D95', muted: '#6D28D9' },
  { bg: '#FFE4E6', border: '#BE123C', text: '#881337', muted: '#9F1239' },
];

export function exportScheduleAsImage(
  schedule: GeneratedSchedule,
  allCourseCodes: string[],
  format: 'png' | 'jpeg',
  filenamePrefix: string,
  darkMode: boolean
) {
  const activeDays = SCHEDULER_DAYS.filter((d) =>
    schedule.slots.some((s) => s.day === d)
  );
  const daysToRender = activeDays.length > 0 ? activeDays : SCHEDULER_DAYS;

  let minIdx = TIME_SLOTS.length - 1;
  let maxIdx = 0;
  for (const s of schedule.slots) {
    const si = getSlotIndex(s.start);
    const span = getSlotSpan(s.start, s.end);
    if (si >= 0) {
      minIdx = Math.min(minIdx, si);
      maxIdx = Math.max(maxIdx, si + span - 1);
    }
  }
  if (minIdx > maxIdx) {
    minIdx = 0;
    maxIdx = 8;
  }

  const rowCount = maxIdx - minIdx + 1;
  const timeColW = 112;
  const dayColW = 215;
  const padX = 36;
  const headerH = 88;
  const thH = 40;
  const rowH = 56;
  const footerH = 44;

  const width = padX * 2 + timeColW + dayColW * daysToRender.length;
  const height = headerH + thH + rowCount * rowH + footerH + 24;

  const dpr = 2;
  const canvas = document.createElement('canvas');
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(dpr, dpr);

  // Canvas Background
  ctx.fillStyle = darkMode ? '#0B111E' : '#FAF7F2';
  ctx.fillRect(0, 0, width, height);

  // Header
  ctx.fillStyle = darkMode ? '#F1F5F9' : '#1E3A5F';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Gazi Üniversitesi Bilgisayar Mühendisliği — Haftalık Ders Programı', padX, 40);

  ctx.fillStyle = darkMode ? '#94A3B8' : '#475569';
  ctx.font = '500 13px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText(
    `2026–2027 Güz Dönemi  ·  ${schedule.score.activeDays} Aktif Gün  ·  ${schedule.score.totalHours} saat  ·  Gün içi toplam ara: ${schedule.score.totalGap} dk (${schedule.score.compactnessBadge})`,
    padX,
    64
  );

  // Table Container
  const tableX = padX;
  const tableY = headerH;
  const tableW = timeColW + dayColW * daysToRender.length;
  const tableH = thH + rowCount * rowH;

  ctx.fillStyle = darkMode ? '#121B2E' : '#FFFFFF';
  ctx.fillRect(tableX, tableY, tableW, tableH);
  ctx.strokeStyle = darkMode ? '#26344D' : '#D6CFC2';
  ctx.lineWidth = 1;
  ctx.strokeRect(tableX, tableY, tableW, tableH);

  // Header Row
  ctx.fillStyle = darkMode ? '#17233B' : '#1E3A5F';
  ctx.fillRect(tableX, tableY, tableW, thH);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAAT', tableX + timeColW / 2, tableY + thH / 2);

  daysToRender.forEach((day, di) => {
    const cx = tableX + timeColW + di * dayColW + dayColW / 2;
    ctx.fillText(day.toLocaleUpperCase('tr-TR'), cx, tableY + thH / 2);
  });

  // Grid Lines + Time Labels
  for (let r = 0; r < rowCount; r++) {
    const si = minIdx + r;
    const ry = tableY + thH + r * rowH;

    ctx.strokeStyle = darkMode ? '#1E293B' : '#ECE6DA';
    ctx.beginPath();
    ctx.moveTo(tableX, ry);
    ctx.lineTo(tableX + tableW, ry);
    ctx.stroke();

    ctx.fillStyle = darkMode ? '#94A3B8' : '#475569';
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(SLOT_LABELS[si], tableX + timeColW / 2, ry + rowH / 2);
  }

  for (let c = 0; c <= daysToRender.length; c++) {
    const vx = tableX + timeColW + c * dayColW;
    ctx.strokeStyle = darkMode ? '#1E293B' : '#ECE6DA';
    ctx.beginPath();
    ctx.moveTo(vx, tableY);
    ctx.lineTo(vx, tableY + tableH);
    ctx.stroke();
  }

  // Course Blocks
  schedule.slots.forEach((slot) => {
    const di = daysToRender.indexOf(slot.day);
    const si = getSlotIndex(slot.start);
    if (di === -1 || si === -1) return;
    const span = getSlotSpan(slot.start, slot.end);
    const palette =
      CANVAS_COURSE_PALETTE[
        Math.max(0, allCourseCodes.indexOf(slot.courseCode)) %
          CANVAS_COURSE_PALETTE.length
      ];

    const bx = tableX + timeColW + di * dayColW + 4;
    const by = tableY + thH + (si - minIdx) * rowH + 4;
    const bw = dayColW - 8;
    const bh = span * rowH - 8;

    ctx.fillStyle = palette.bg;
    ctx.fillRect(bx, by, bw, bh);

    ctx.fillStyle = palette.border;
    ctx.fillRect(bx, by, 4, bh);

    ctx.strokeStyle = palette.border;
    ctx.lineWidth = 0.8;
    ctx.strokeRect(bx, by, bw, bh);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';

    ctx.fillStyle = palette.text;
    ctx.font = '800 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(slot.courseCode, bx + 10, by + 8);

    if (slot.room) {
      ctx.fillStyle = palette.muted;
      ctx.font = '600 10.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(slot.room, bx + bw - 8, by + 9);
      ctx.textAlign = 'left';
    }

    ctx.fillStyle = palette.text;
    ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(
      `${slot.component === 'lab' ? 'Lab' : 'Teori'} · Şube ${slot.sectionNum}`,
      bx + 10,
      by + 26
    );

    if (slot.instructor) {
      ctx.fillStyle = palette.muted;
      ctx.font = '500 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
      const maxInstr = slot.instructor.length > 26
        ? `${slot.instructor.slice(0, 24)}…`
        : slot.instructor;
      ctx.fillText(maxInstr, bx + 10, by + 44);
    }

    if (bh >= 72) {
      ctx.fillStyle = palette.muted;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText(`${slot.start}–${slot.end}`, bx + 10, by + bh - 18);
    }
  });

  // Footer
  ctx.fillStyle = darkMode ? '#64748B' : '#64748B';
  ctx.font = '500 11px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('SeHa Design · Gazi CENG Ders Programı Tasarlayıcı', padX, tableY + tableH + 22);

  const mime = format === 'png' ? 'image/png' : 'image/jpeg';
  const ext = format === 'png' ? 'png' : 'jpg';
  canvas.toBlob(
    (blob) => {
      if (blob) triggerFileDownload(blob, `${filenamePrefix}.${ext}`);
    },
    mime,
    0.95
  );
}

export function exportScheduleAsExcelHtml(
  schedule: GeneratedSchedule,
  filenamePrefix: string
) {
  const activeDays = SCHEDULER_DAYS.filter((d) =>
    schedule.slots.some((s) => s.day === d)
  );
  const days = activeDays.length > 0 ? activeDays : SCHEDULER_DAYS;

  const esc = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const rowsHtml = TIME_SLOTS.map((_, si) => {
    const tds = days
      .map((day) => {
        const found = schedule.slots.find((s) => {
          const sIdx = getSlotIndex(s.start);
          const span = getSlotSpan(s.start, s.end);
          return s.day === day && si >= sIdx && si < sIdx + span;
        });
        if (!found) return '<td style="background:#ffffff;"></td>';
        return `<td style="background:#eef2ff;color:#1e1b4b;font-weight:600;text-align:center;">
          <b>${esc(found.courseCode)}</b> (${found.component === 'lab' ? 'Lab' : 'Teori'} Ş.${found.sectionNum})<br/>
          <small>${esc(found.room || '')} · ${esc(found.instructor || '')}</small>
        </td>`;
      })
      .join('');
    return `<tr><td style="background:#f8fafc;font-weight:700;text-align:center;">${SLOT_LABELS[si]}</td>${tds}</tr>`;
  }).join('');

  const detailRows = schedule.selections
    .map((sel) => {
      const times = sel.slots.map((s) => `${s.day} ${s.start}-${s.end}`).join(', ');
      const rooms = Array.from(new Set(sel.slots.map((s) => s.room).filter(Boolean))).join(', ');
      const instrs = Array.from(
        new Set(sel.slots.map((s) => s.instructor).filter(Boolean))
      ).join(', ');
      return `<tr>
        <td>${esc(sel.courseCode)}</td>
        <td>${esc(sel.courseName)}</td>
        <td>${sel.component === 'lab' ? 'Laboratuvar' : 'Teori'}</td>
        <td>Şube ${sel.section}</td>
        <td>${esc(instrs)}</td>
        <td>${esc(rooms)}</td>
        <td>${esc(times)}</td>
      </tr>`;
    })
    .join('');

  const html = `\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">
  <head><meta charset="utf-8" /></head>
  <body>
    <h3>Gazi Üniversitesi Bilgisayar Mühendisliği — Ders Programım (2026–2027 Güz)</h3>
    <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;font-family:Calibri,sans-serif;font-size:11pt;">
      <thead>
        <tr style="background:#1e3a5f;color:#ffffff;">
          <th>Saat</th>
          ${days.map((d) => `<th>${esc(d)}</th>`).join('')}
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    <br/>
    <h4>Seçili Şubeler ve Öğretim Üyeleri</h4>
    <table border="1" cellspacing="0" cellpadding="6" style="border-collapse:collapse;font-family:Calibri,sans-serif;font-size:10pt;">
      <thead>
        <tr style="background:#1e293b;color:#ffffff;">
          <th>Ders Kodu</th><th>Ders Adı</th><th>Bileşen</th><th>Şube</th><th>Öğretim Üyesi</th><th>Derslik</th><th>Saatler</th>
        </tr>
      </thead>
      <tbody>${detailRows}</tbody>
    </table>
  </body>
</html>`;

  triggerFileDownload(
    new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' }),
    `${filenamePrefix}.xls`
  );
}

export function exportScheduleAsCsv(
  schedule: GeneratedSchedule,
  filenamePrefix: string
) {
  let csv = '\uFEFFSaat;' + SCHEDULER_DAYS.join(';') + '\n';
  TIME_SLOTS.forEach((_, si) => {
    let line = SLOT_LABELS[si];
    SCHEDULER_DAYS.forEach((day) => {
      const found = schedule.slots.find((s) => {
        const sIdx = getSlotIndex(s.start);
        const span = getSlotSpan(s.start, s.end);
        return s.day === day && si >= sIdx && si < sIdx + span;
      });
      line +=
        ';' +
        (found
          ? `"${found.courseCode} Ş.${found.sectionNum} (${found.instructor})"`
          : '""');
    });
    csv += line + '\n';
  });

  triggerFileDownload(
    new Blob([csv], { type: 'text/csv;charset=utf-8;' }),
    `${filenamePrefix}.csv`
  );
}

const DAY_TO_FIRST_FALL_DATE: Record<WeekDay, string> = {
  Pazartesi: '20260921',
  Salı: '20260922',
  Çarşamba: '20260923',
  Perşembe: '20260924',
  Cuma: '20260925',
};

const DAY_TO_RRULE_BYDAY: Record<WeekDay, string> = {
  Pazartesi: 'MO',
  Salı: 'TU',
  Çarşamba: 'WE',
  Perşembe: 'TH',
  Cuma: 'FR',
};

export function exportScheduleAsIcs(
  schedule: GeneratedSchedule,
  filenamePrefix: string
) {
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gazi CENG//Ders Programi Tasarla//TR',
    'CALSCALE:GREGORIAN',
  ];

  schedule.slots.forEach((slot, idx) => {
    const ymd = DAY_TO_FIRST_FALL_DATE[slot.day] || '20260921';
    const startHHMM = slot.start.replace(':', '') + '00';
    const endHHMM = slot.end.replace(':', '') + '00';
    const byDay = DAY_TO_RRULE_BYDAY[slot.day] || 'MO';
    const comp = slot.component === 'lab' ? 'Lab' : 'Teori';

    lines.push('BEGIN:VEVENT');
    lines.push(`UID:gazi-${slot.courseCode}-${slot.sectionNum}-${idx}@seha`);
    lines.push(`SUMMARY:${slot.courseCode} (${comp} · Ş.${slot.sectionNum})`);
    lines.push(`LOCATION:${slot.room || 'Gazi Mühendislik Fakültesi'}`);
    lines.push(
      `DESCRIPTION:${slot.courseName} — ${slot.instructor || 'Öğretim Üyesi'}`
    );
    lines.push(`DTSTART;TZID=Europe/Istanbul:${ymd}T${startHHMM}`);
    lines.push(`DTEND;TZID=Europe/Istanbul:${ymd}T${endHHMM}`);
    lines.push(`RRULE:FREQ=WEEKLY;BYDAY=${byDay};UNTIL=20261231T235959`);
    lines.push('END:VEVENT');
  });

  lines.push('END:VCALENDAR');
  triggerFileDownload(
    new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }),
    `${filenamePrefix}.ics`
  );
}
