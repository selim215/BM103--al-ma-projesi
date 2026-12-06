export type WeekDay = 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma';

export interface TimeSlot {
  day: WeekDay;
  start: string;
  end: string;
}

export interface AlternativeSectionInfo {
  section: number;
  instructor: string;
  room: string;
}

export interface EnrichedTimeSlot extends TimeSlot {
  courseCode: string;
  courseName: string;
  component: 'theory' | 'lab';
  sectionNum: number;
  instructor: string;
  room: string;
  isOnline?: boolean;
  hasAlternative?: boolean;
  allSections?: AlternativeSectionInfo[];
  primarySection?: number;
}

export interface CourseSection {
  section: number;
  instructor: string;
  room: string;
  slots: TimeSlot[];
}

export interface CourseComponent {
  component: 'theory' | 'lab';
  sections: CourseSection[];
}

export interface SchedulerCourse {
  code: string;
  name: string;
  type: 'departmental' | 'common';
  akts?: number;
  lang?: 'Türkçe' | 'İngilizce';
  components: CourseComponent[];
}

export interface ScheduleDataPayload {
  courses: SchedulerCourse[];
}

export interface ScheduleSelection {
  unitId: string;
  courseCode: string;
  courseName: string;
  component: 'theory' | 'lab' | 'all';
  section: number;
  hasAlternative: boolean;
  allSections: AlternativeSectionInfo[];
  slots: EnrichedTimeSlot[];
}

export type CompactnessLevel = 'good' | 'fair' | 'poor';

export interface ScheduleScore {
  totalGap: number;
  activeDays: number;
  totalHours: number;
  maxDailyGap: number;
  avgGapPerDay: number;
  maxBlockGap: number;
  compactnessBadge: 'İyi' | 'Orta' | 'Kötü';
  compactnessClass: CompactnessLevel;
}

export interface GeneratedSchedule {
  selections: ScheduleSelection[];
  slots: EnrichedTimeSlot[];
  score: ScheduleScore;
  isCustom?: boolean;
  isSavedHydrated?: boolean;
  originalIndex?: number;
}

export interface SavedScheduleSnapshot {
  originalIndex: number;
  selections: ScheduleSelection[];
  slots: EnrichedTimeSlot[];
  score: ScheduleScore;
  savedAt: string;
}

export interface InstructorEntry {
  name: string;
  sections: string[];
}

export type InstructorFiltersMap = Record<string, string[]>;
export type LockedSectionsMap = Record<string, number>;

export interface SectionModalTarget {
  courseCode: string;
  component: 'theory' | 'lab' | 'all';
  currentSection: number;
}

export interface PopoverInspectState {
  block: EnrichedTimeSlot & {
    startIdx: number;
    span: number;
    colorIdx: number;
  };
  x: number;
  y: number;
}

export interface AcademicCalendarEvent {
  date: string;
  title: string;
  term: 'Güz' | 'Bahar' | 'Resmi Tatil';
  highlight?: boolean;
}

export interface MidtermExamInfo {
  courseCode: string;
  courseName: string;
  date: string;
  time: string;
  rooms: string;
  source: 'Bölüm Ara Sınav Programı' | 'Ortak Dersler Duyurusu';
}

export interface DataAuditNote {
  courseCode: string;
  severity: 'info' | 'warning';
  title: string;
  detail: string;
}

export interface UsefulLinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  category: 'akademik' | 'sistem' | 'kampus';
}

export interface GaziDailyMenu {
  dateIso: string;
  displayDate: string;
  soup: string;
  mainDish: string;
  vegetarianDish: string;
  sideDish: string;
  extraItem: string;
  calories: string;
}

export interface GaziMenuApiResponse {
  todayIso: string;
  todayDisplay: string;
  isWeekend: boolean;
  checkedAt: string;
  sourceUrl: string;
  liveFetched: boolean;
  todayMenu: GaziDailyMenu | null;
  nextMenu: GaziDailyMenu | null;
  upcomingMenus: GaziDailyMenu[];
}

