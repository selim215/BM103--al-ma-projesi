import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  Bookmark,
  Calendar,
  CalendarPlus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Clock,
  Download,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Info,
  Layers,
  Lightbulb,
  Loader2,
  Mail,
  MapPin,
  Maximize2,
  Minimize2,
  Moon,
  Paperclip,
  Printer,
  Send,
  Sun,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  DEFAULT_CENG_COURSES_DATA,
  FALLBACK_GAZI_MENUS,
  FIRST_YEAR_MIDTERM_DATES,
  GAZI_USEFUL_LINKS,
  SCHEDULER_DAYS,
  SCHEDULER_DAY_SHORT,
  SLOT_LABELS,
  TIME_SLOTS,
} from '../data/cengScheduleData';
import {
  CourseSection,
  GaziMenuApiResponse,
  GeneratedSchedule,
  InstructorFiltersMap,
  LockedSectionsMap,
  PopoverInspectState,
  SavedScheduleSnapshot,
  SectionModalTarget,
  WeekDay,
} from '../types/scheduler';
import {
  applySmartFilters,
  buildAllInstructorFilters,
  computeMandatoryInstructors,
  doTimesOverlap,
  exportScheduleAsCsv,
  exportScheduleAsExcelHtml,
  exportScheduleAsIcs,
  exportScheduleAsImage,
  extractInstructorsByCourse,
  generateSchedules,
  getSlotIndex,
  getSlotSpan,
  normalizeTurkishText,
} from '../utils/scheduleEngine';
import {
  AssistantCommandResult,
  SchedulerAssistantDrawer,
} from './SchedulerAssistantDrawer';
import { SchedulerSectionModal } from './SchedulerSectionModal';
import {
  GuideTab,
  SchedulerAcademicGuideModal,
} from './SchedulerAcademicGuideModal';
import { DailyMenuAndCalendarHub } from './DailyMenuAndCalendarHub';
import {
  SchedulerFilterPanelContent,
  SchedulerMobileDrawer,
} from './SchedulerMobileDrawer';
import { MenuToRightArrowButton } from './MobileCourseDrawer';
import { SehaFooter } from './SiteFooterAndScrollTop';
import {
  GAZI_CAMPUS_PHOTO_FILE,
  GAZI_CAMPUS_PHOTO_URL,
  GAZI_LOGO_FILE,
  GAZI_LOGO_URL,
  handleR2ImageError,
} from '../utils/pdfLoader';

interface SchedulerWorkspaceProps {
  onOpenCourseSelector: () => void;
  selectorOpen: boolean;
}

const FEEDBACK_TARGET_EMAIL = 'selimh.aytekin@gmail.com';
const SUPABASE_URL = 'https://ktbgmjuyozeqwengzwow.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_yW4-noWuMACSaB9kVkHv4A_a1btDvH4';
const TOOL_VOTE_STORAGE_KEY = 'sinavyoldasim_tool_voted';

type ToolVoteKey = 'liked' | 'helpful' | 'improve';

const FEEDBACK_TOPICS = [
  'Faydalı oldu, eline sağlık',
  'Eksik ders / PDF bildir',
  'Hata / Kırık link var',
  'Yeni özellik önerisi',
] as const;

function getIstanbulDateIso(): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Istanbul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const y = parts.find((p) => p.type === 'year')?.value || '2026';
  const m = parts.find((p) => p.type === 'month')?.value || '11';
  const d = parts.find((p) => p.type === 'day')?.value || '24';
  return `${y}-${m}-${d}`;
}

const STORAGE_KEYS = {
  theme: 'ders_programi_theme',
  saved: 'saved_schedules',
  autoLandscape: 'ders_programi_auto_landscape',
} as const;

const COURSE_BLOCK_LIGHT = [
  'border-l-[#3F3F46] border-zinc-900/15 bg-white/75 backdrop-blur-md text-zinc-900 hover:border-zinc-900/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]',
  'border-l-[#0F766E] border-teal-700/20 bg-teal-50/75 backdrop-blur-md text-teal-950 hover:border-teal-600/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
  'border-l-[#B45309] border-amber-700/25 bg-amber-50/80 backdrop-blur-md text-amber-950 hover:border-amber-600/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
  'border-l-[#15803D] border-emerald-700/20 bg-emerald-50/75 backdrop-blur-md text-emerald-950 hover:border-emerald-600/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
  'border-l-[#9D174D] border-pink-700/20 bg-pink-50/75 backdrop-blur-md text-pink-950 hover:border-pink-600/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
  'border-l-[#6D28D9] border-violet-700/20 bg-violet-50/75 backdrop-blur-md text-violet-950 hover:border-violet-600/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
  'border-l-[#BE123C] border-rose-700/20 bg-rose-50/75 backdrop-blur-md text-rose-950 hover:border-rose-600/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]',
];

const COURSE_BLOCK_DARK = [
  'border-l-zinc-300 border-white/15 bg-zinc-800/72 backdrop-blur-md text-zinc-100 hover:border-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]',
  'border-l-teal-400 border-teal-400/25 bg-teal-950/55 backdrop-blur-md text-teal-100 hover:border-teal-400/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
  'border-l-amber-400 border-amber-400/30 bg-amber-950/50 backdrop-blur-md text-amber-100 hover:border-amber-400/65 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
  'border-l-emerald-400 border-emerald-400/25 bg-emerald-950/50 backdrop-blur-md text-emerald-100 hover:border-emerald-400/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
  'border-l-pink-400 border-pink-400/25 bg-pink-950/50 backdrop-blur-md text-pink-100 hover:border-pink-400/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
  'border-l-violet-400 border-violet-400/25 bg-violet-950/50 backdrop-blur-md text-violet-100 hover:border-violet-400/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
  'border-l-rose-400 border-rose-400/25 bg-rose-950/50 backdrop-blur-md text-rose-100 hover:border-rose-400/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]',
];

interface ToastState {
  message: string;
  tone: 'info' | 'success' | 'warning';
}

export const SchedulerWorkspace: React.FC<SchedulerWorkspaceProps> = ({
  onOpenCourseSelector,
  selectorOpen,
}) => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return saved ? saved === 'dark' : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [darkMode]);

  // Core Course Dataset
  const courseData = DEFAULT_CENG_COURSES_DATA;

  // Scheduling Filters
  const [freeDays, setFreeDays] = useState<WeekDay[]>(['Cuma']);
  const [instructorFilters, setInstructorFilters] = useState<InstructorFiltersMap>(
    () => buildAllInstructorFilters(DEFAULT_CENG_COURSES_DATA.courses)
  );
  const [lockedSections, setLockedSections] = useState<LockedSectionsMap>({});
  const [lunchBreakFilter, setLunchBreakFilter] = useState(false);
  const [noEarlyMorningFilter, setNoEarlyMorningFilter] = useState(false);
  const [compactGapsFilter, setCompactGapsFilter] = useState(false);
  const [earlyFinishFilter, setEarlyFinishFilter] = useState(false);
  const [balancedLoadFilter, setBalancedLoadFilter] = useState(false);

  // Navigation & Active Display
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageInputValue, setPageInputValue] = useState('1');
  const [customSchedule, setCustomSchedule] =
    useState<GeneratedSchedule | null>(null);

  // Viewport Display Modes (Portrait Fit + Landscape/Manual Fullscreen)
  const [fitToScreen, setFitToScreen] = useState(true);
  const [autoLandscapeFullscreen, setAutoLandscapeFullscreen] = useState<boolean>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.autoLandscape);
        return raw ? raw === 'true' : true;
      } catch {
        return true;
      }
    }
  );
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.autoLandscape,
        String(autoLandscapeFullscreen)
      );
    } catch {
      // Ignore
    }
  }, [autoLandscapeFullscreen]);

  const [isMobileLandscape, setIsMobileLandscape] = useState(false);
  const [manualFullscreen, setManualFullscreen] = useState<boolean | null>(
    null
  );

  useEffect(() => {
    const checkOrientation = () => {
      const landscape =
        window.innerWidth > window.innerHeight && window.innerHeight <= 560;
      setIsMobileLandscape((prev) => {
        if (prev && !landscape) {
          setManualFullscreen((m) => (m === false ? null : m));
        }
        return landscape;
      });
    };
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    window.addEventListener('orientationchange', checkOrientation);
    return () => {
      window.removeEventListener('resize', checkOrientation);
      window.removeEventListener('orientationchange', checkOrientation);
    };
  }, []);

  const isFullscreenMode =
    manualFullscreen !== null
      ? manualFullscreen
      : autoLandscapeFullscreen && isMobileLandscape;

  // Modals / Popovers / Drawers
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeBlock, setActiveBlock] = useState<
    PopoverInspectState['block'] | null
  >(null);
  const popoverAnchorElRef = useRef<HTMLDivElement | null>(null);
  const popoverBoxRef = useRef<HTMLDivElement | null>(null);
  const [popoverCoords, setPopoverCoords] = useState<{
    left: number;
    top: number;
  }>({ left: 16, top: 16 });

  const [sectionModalTarget, setSectionModalTarget] =
    useState<SectionModalTarget | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guideInitialTab, setGuideInitialTab] = useState<GuideTab>('midterms');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isSemestersMenuOpen, setIsSemestersMenuOpen] = useState(false);
  const [showAllWeekdays, setShowAllWeekdays] = useState(false);
  const footerRef = useRef<HTMLElement>(null);
  const [assistantBottomPx, setAssistantBottomPx] = useState(18);

  const openGuideWithTab = useCallback((tab: GuideTab) => {
    setGuideInitialTab(tab);
    setIsGuideOpen(true);
  }, []);

  // Toast
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string, tone: ToastState['tone'] = 'info') => {
      setToast({ message, tone });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 4000);
    },
    []
  );

  // Saved Favorites ("Alternatiflerim")
  const [savedSchedules, setSavedSchedules] = useState<SavedScheduleSnapshot[]>(
    () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.saved);
        return raw ? (JSON.parse(raw) as SavedScheduleSnapshot[]) : [];
      } catch {
        return [];
      }
    }
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedSchedules));
    } catch {
      // Ignore
    }
  }, [savedSchedules]);

  // Quick Tool Votes (Supabase)
  const [activeReaction, setActiveReaction] = useState<ToolVoteKey | null>(
    () => {
      try {
        const saved = localStorage.getItem(TOOL_VOTE_STORAGE_KEY);
        if (saved === 'liked' || saved === 'helpful' || saved === 'improve') {
          return saved;
        }
        return null;
      } catch {
        return null;
      }
    }
  );
  const [reactionCounts, setReactionCounts] = useState<{
    liked: number;
    helpful: number;
    improve: number;
  }>({
    liked: 0,
    helpful: 0,
    improve: 0,
  });
  const isSubmittingVoteRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    const fetchToolVotes = async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/rest/v1/tool_votes?select=*`,
          {
            headers: {
              apikey: SUPABASE_ANON_KEY,
              Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            },
          }
        );
        if (!res.ok) return;
        const rows = (await res.json()) as Array<Record<string, unknown>>;
        if (!Array.isArray(rows) || cancelled) return;

        const next = { liked: 0, helpful: 0, improve: 0 };
        for (const row of rows) {
          const vals = Object.values(row).map((v) =>
            String(v ?? '').toLowerCase()
          );
          const countVal = Math.max(
            0,
            Number(
              row.count ?? row.votes ?? row.total ?? row.vote_count ?? 0
            ) || 0
          );
          if (vals.includes('liked')) next.liked = countVal;
          else if (vals.includes('helpful')) next.helpful = countVal;
          else if (vals.includes('improve')) next.improve = countVal;
        }
        setReactionCounts(next);
      } catch {
        // Keep current counts on transient network failure
      }
    };
    fetchToolVotes();
    return () => {
      cancelled = true;
    };
  }, []);

  // Mail Composer & Feedback Modal State
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [mailComposerMode, setMailComposerMode] = useState<
    'feedback' | 'curriculum'
  >('feedback');
  const [mailDepartmentInfo, setMailDepartmentInfo] = useState('');
  const [feedbackSender, setFeedbackSender] = useState('');
  const [feedbackNote, setFeedbackNote] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const autoTopicDraftRef = useRef<string>('');
  const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isSendingFeedback, setIsSendingFeedback] = useState(false);
  const mailFileInputRef = useRef<HTMLInputElement>(null);

  const openMailComposer = useCallback((mode: 'feedback' | 'curriculum') => {
    setMailComposerMode(mode);
    setIsSemestersMenuOpen(false);
    setMobileDrawerOpen(false);
    setIsFeedbackModalOpen(true);
  }, []);

  // Daily Live Cafeteria Menu State ("Günün Yemeği")
  const [menuData, setMenuData] = useState<GaziMenuApiResponse | null>(null);
  const [isMenuLoading, setIsMenuLoading] = useState(false);
  const lastMenuDayRef = useRef<string>(getIstanbulDateIso());

  const loadDailyMenu = useCallback(async (forceRefresh = false) => {
    setIsMenuLoading(true);
    const todayIso = getIstanbulDateIso();
    lastMenuDayRef.current = todayIso;
    try {
      const res = await fetch(
        `/api/gazi-menu${forceRefresh ? '?refresh=1' : ''}`,
        { cache: 'no-store' }
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = (await res.json()) as GaziMenuApiResponse;
      setMenuData(payload);
    } catch {
      const todayFallback =
        FALLBACK_GAZI_MENUS.find((m) => m.dateIso === todayIso) || null;
      const nextFallback =
        FALLBACK_GAZI_MENUS.find((m) => m.dateIso > todayIso) || null;
      const now = new Date();
      const dayOfWeek = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Europe/Istanbul',
        weekday: 'short',
      }).format(now);
      setMenuData({
        todayIso,
        todayDisplay: new Intl.DateTimeFormat('tr-TR', {
          timeZone: 'Europe/Istanbul',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          weekday: 'long',
        }).format(now),
        isWeekend: dayOfWeek === 'Sat' || dayOfWeek === 'Sun',
        checkedAt: now.toISOString(),
        sourceUrl: 'https://mediko.gazi.edu.tr/view/page/20412/yemek-listesi',
        liveFetched: false,
        todayMenu: todayFallback,
        nextMenu: nextFallback,
        upcomingMenus: FALLBACK_GAZI_MENUS.filter((m) => m.dateIso >= todayIso).slice(
          0,
          5
        ),
      });
    } finally {
      setIsMenuLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDailyMenu(false);
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        const currentIso = getIstanbulDateIso();
        if (currentIso !== lastMenuDayRef.current) {
          loadDailyMenu(false);
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [loadDailyMenu]);

  useEffect(() => {
    const updateAssistantOffset = () => {
      const base = window.innerWidth >= 640 ? 22 : 16;
      if (isFullscreenMode || !footerRef.current) {
        setAssistantBottomPx(base);
        return;
      }
      const rect = footerRef.current.getBoundingClientRect();
      const overlap = Math.max(0, window.innerHeight - rect.top);
      setAssistantBottomPx(overlap > 0 ? Math.round(overlap + 14) : base);
    };

    updateAssistantOffset();
    window.addEventListener('scroll', updateAssistantOffset, { passive: true });
    window.addEventListener('resize', updateAssistantOffset);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && footerRef.current) {
      ro = new ResizeObserver(updateAssistantOffset);
      ro.observe(footerRef.current);
    }

    return () => {
      window.removeEventListener('scroll', updateAssistantOffset);
      window.removeEventListener('resize', updateAssistantOffset);
      ro?.disconnect();
    };
  }, [isFullscreenMode, savedSchedules.length]);

  // Derived Metadata
  const instructorsByCourse = useMemo(
    () => extractInstructorsByCourse(courseData.courses),
    [courseData]
  );

  const mandatoryInstructorsByCourse = useMemo(
    () => computeMandatoryInstructors(courseData.courses),
    [courseData]
  );

  const allCourseCodes = useMemo(
    () => courseData.courses.map((c) => c.code),
    [courseData]
  );

  const totalAkts = useMemo(
    () => courseData.courses.reduce((sum, c) => sum + (c.akts || 0), 0),
    [courseData]
  );

  // Schedule Generation
  const rawSchedules = useMemo(
    () =>
      generateSchedules(
        courseData.courses,
        freeDays,
        instructorFilters,
        500,
        lockedSections
      ),
    [courseData, freeDays, instructorFilters, lockedSections]
  );

  const filteredSchedules = useMemo(
    () =>
      applySmartFilters(rawSchedules, {
        lunchBreakFilter,
        noEarlyMorningFilter,
        compactGapsFilter,
        earlyFinishFilter,
        balancedLoadFilter,
      }),
    [
      rawSchedules,
      lunchBreakFilter,
      noEarlyMorningFilter,
      compactGapsFilter,
      earlyFinishFilter,
      balancedLoadFilter,
    ]
  );

  useEffect(() => {
    setCurrentIndex(0);
    setActiveBlock(null);
  }, [filteredSchedules]);

  useEffect(() => {
    setPageInputValue(
      filteredSchedules.length > 0 ? String(currentIndex + 1) : ''
    );
    setActiveBlock(null);
  }, [currentIndex, filteredSchedules.length]);

  // Live anchor-tracking popover positioner ("tıkladığım tuşu takip etsin ek açıklama kısmı")
  const recomputePopoverPosition = useCallback(() => {
    const anchor = popoverAnchorElRef.current;
    if (!anchor || !document.body.contains(anchor)) {
      setActiveBlock(null);
      return;
    }

    const rect = anchor.getBoundingClientRect();
    if (
      rect.bottom < -12 ||
      rect.top > window.innerHeight + 12 ||
      rect.right < -12 ||
      rect.left > window.innerWidth + 12
    ) {
      // Clicked block scrolled completely off screen
      setActiveBlock(null);
      return;
    }

    const popW =
      popoverBoxRef.current?.offsetWidth ||
      Math.min(340, window.innerWidth - 20);
    const popH = popoverBoxRef.current?.offsetHeight || 290;
    const margin = 10;

    // Prefer right side -> flip left side -> center below/above if narrow mobile screen
    let left = rect.right + 10;
    if (left + popW > window.innerWidth - margin) {
      const tryLeft = rect.left - popW - 10;
      if (tryLeft >= margin) {
        left = tryLeft;
      } else {
        left = Math.max(
          margin,
          Math.min(
            rect.left + rect.width / 2 - popW / 2,
            window.innerWidth - popW - margin
          )
        );
      }
    }

    // Align vertically with button top (or just below button on tight horizontal fit)
    let top = rect.top;
    if (left < rect.right && left + popW > rect.left) {
      // Horizontally overlapping (mobile narrow viewport) -> place cleanly below or above anchor
      const belowTop = rect.bottom + 8;
      if (belowTop + popH <= window.innerHeight - margin) {
        top = belowTop;
      } else {
        const aboveTop = rect.top - popH - 8;
        top = aboveTop >= margin ? aboveTop : Math.max(margin, window.innerHeight - popH - margin);
      }
    } else {
      top = Math.max(margin, Math.min(rect.top, window.innerHeight - popH - margin));
    }

    setPopoverCoords({ left: Math.round(left), top: Math.round(top) });
  }, []);

  useLayoutEffect(() => {
    if (!activeBlock) return;
    recomputePopoverPosition();
    const rafId = window.requestAnimationFrame(recomputePopoverPosition);

    const handleScrollOrResize = () => {
      recomputePopoverPosition();
    };

    window.addEventListener('scroll', handleScrollOrResize, {
      passive: true,
      capture: true,
    });
    window.addEventListener('resize', handleScrollOrResize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [activeBlock, recomputePopoverPosition]);

  // Global Dismiss Listeners & Keyboard Nav
  useEffect(() => {
    const closeMenus = () => {
      setActiveBlock(null);
      setIsExportOpen(false);
      setIsSemestersMenuOpen(false);
    };
    window.addEventListener('click', closeMenus);
    return () => window.removeEventListener('click', closeMenus);
  }, []);

  useEffect(() => {
    if (selectorOpen || isGuideOpen || sectionModalTarget || isFeedbackModalOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeBlock) {
        setActiveBlock(null);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (filteredSchedules.length === 0) return;
      const total = filteredSchedules.length;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCustomSchedule(null);
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCustomSchedule(null);
        setCurrentIndex((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCustomSchedule(null);
        setCurrentIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCustomSchedule(null);
        setCurrentIndex(total - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    filteredSchedules.length,
    selectorOpen,
    isGuideOpen,
    sectionModalTarget,
    isFeedbackModalOpen,
    activeBlock,
  ]);

  const currentSchedule =
    customSchedule || filteredSchedules[currentIndex] || null;

  // Compute Weekly Grid
  const tableGrid = useMemo(() => {
    if (!currentSchedule) {
      return {
        blocks: [] as Array<PopoverInspectState['block']>,
        occCells: {} as Record<string, boolean>,
        visibleDays: SCHEDULER_DAYS,
        minIdx: 0,
        maxIdx: 8,
      };
    }

    const blocks: Array<PopoverInspectState['block']> = [];
    const occCells: Record<string, boolean> = {};

    for (const slot of currentSchedule.slots) {
      const si = getSlotIndex(slot.start);
      const span = getSlotSpan(slot.start, slot.end);
      if (si === -1) continue;
      blocks.push({
        ...slot,
        startIdx: si,
        span,
        colorIdx: Math.max(0, allCourseCodes.indexOf(slot.courseCode)) % 7,
      });
      for (let i = 0; i < span; i++) {
        occCells[`${slot.day}-${si + i}`] = true;
      }
    }

    const activeDays = SCHEDULER_DAYS.filter((d) =>
      currentSchedule.slots.some((s) => s.day === d)
    );
    const visibleDays = showAllWeekdays
      ? SCHEDULER_DAYS
      : activeDays.length > 0
      ? activeDays
      : SCHEDULER_DAYS;

    let minIdx = TIME_SLOTS.length - 1;
    let maxIdx = 0;
    for (const b of blocks) {
      minIdx = Math.min(minIdx, b.startIdx);
      maxIdx = Math.max(maxIdx, b.startIdx + b.span - 1);
    }
    if (minIdx > maxIdx) {
      minIdx = 0;
      maxIdx = 8;
    }

    return { blocks, occCells, visibleDays, minIdx, maxIdx };
  }, [currentSchedule, allCourseCodes, showAllWeekdays]);

  // Handlers
  const handleGlobalReset = useCallback(() => {
    setInstructorFilters(buildAllInstructorFilters(courseData.courses));
    setLockedSections({});
    setFreeDays([]);
    setLunchBreakFilter(false);
    setNoEarlyMorningFilter(false);
    setCompactGapsFilter(false);
    setEarlyFinishFilter(false);
    setBalancedLoadFilter(false);
    setCustomSchedule(null);
    setCurrentIndex(0);
    showToast(
      'Tüm filtreler ve kilitler sıfırlandı; tüm alternatifler gösteriliyor.',
      'info'
    );
  }, [courseData.courses, showToast]);

  const handleDayToggle = (day: WeekDay) => {
    setCustomSchedule(null);
    setFreeDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleInstructorToggle = (courseCode: string, instName: string) => {
    if (mandatoryInstructorsByCourse[courseCode]?.has(instName)) {
      return;
    }
    setCustomSchedule(null);
    setInstructorFilters((prev) => {
      const cur = prev[courseCode] || [];
      const updated = cur.includes(instName)
        ? cur.filter((n) => n !== instName)
        : [...cur, instName];
      return { ...prev, [courseCode]: updated };
    });
  };

  const handleSelectAllInstructors = (courseCode: string) => {
    setCustomSchedule(null);
    const list = instructorsByCourse[courseCode] || [];
    setInstructorFilters((prev) => ({
      ...prev,
      [courseCode]: list.map((i) => i.name),
    }));
  };

  const handleClearAllInstructors = (courseCode: string) => {
    setCustomSchedule(null);
    const mandatory = Array.from(
      mandatoryInstructorsByCourse[courseCode] || []
    );
    setInstructorFilters((prev) => ({ ...prev, [courseCode]: mandatory }));
  };

  const handleApplyManualSection = useCallback(
    (
      courseCode: string,
      component: 'theory' | 'lab' | 'all',
      targetSection: CourseSection
    ) => {
      const baseSchedule =
        customSchedule || filteredSchedules[currentIndex] || null;
      const targetCourse = courseData.courses.find(
        (c) => c.code === courseCode
      );
      if (!targetCourse) return;

      const compType = component || 'all';
      const targetUnitId =
        targetCourse.type === 'common'
          ? courseCode
          : `${courseCode}_${compType}`;

      const nextLocked: LockedSectionsMap = {
        ...lockedSections,
        [targetUnitId]: targetSection.section,
      };
      const nextInstructorFilters: InstructorFiltersMap = {
        ...instructorFilters,
      };

      if (targetSection.instructor) {
        const curInsts = nextInstructorFilters[courseCode] || [];
        if (!curInsts.includes(targetSection.instructor)) {
          nextInstructorFilters[courseCode] = [
            ...curInsts,
            targetSection.instructor,
          ];
        }
      }

      let updatedFreeDays = [...freeDays];
      const targetDays = new Set(targetSection.slots.map((s) => s.day));
      if (updatedFreeDays.some((d) => targetDays.has(d))) {
        updatedFreeDays = updatedFreeDays.filter((d) => !targetDays.has(d));
      }

      if (baseSchedule) {
        baseSchedule.selections.forEach((sel) => {
          if (
            sel.courseCode === courseCode &&
            (compType === 'all' || sel.component === compType)
          ) {
            return;
          }
          const hasConflict = sel.slots.some((s) =>
            targetSection.slots.some((ts) => doTimesOverlap(s, ts))
          );
          if (hasConflict) {
            const confUnitId =
              sel.unitId ||
              (sel.component === 'all'
                ? sel.courseCode
                : `${sel.courseCode}_${sel.component}`);
            delete nextLocked[confUnitId];
            const allInsts = (instructorsByCourse[sel.courseCode] || []).map(
              (i) => i.name
            );
            if (allInsts.length > 0) {
              nextInstructorFilters[sel.courseCode] = allInsts;
            }
          }
        });
      }

      const prevSelections = baseSchedule ? baseSchedule.selections : [];

      let candidates = generateSchedules(
        courseData.courses,
        updatedFreeDays,
        nextInstructorFilters,
        500,
        nextLocked,
        prevSelections
      );

      if (candidates.length === 0 && updatedFreeDays.length > 0) {
        updatedFreeDays = [];
        candidates = generateSchedules(
          courseData.courses,
          [],
          nextInstructorFilters,
          500,
          nextLocked,
          prevSelections
        );
      }

      if (candidates.length === 0) {
        for (const c of courseData.courses) {
          if (c.code !== courseCode) {
            const allInsts = (instructorsByCourse[c.code] || []).map(
              (i) => i.name
            );
            if (allInsts.length > 0) {
              nextInstructorFilters[c.code] = allInsts;
            }
          }
        }
        candidates = generateSchedules(
          courseData.courses,
          updatedFreeDays,
          nextInstructorFilters,
          500,
          nextLocked,
          prevSelections
        );
      }

      if (candidates.length === 0 && Object.keys(nextLocked).length > 1) {
        const singleLock: LockedSectionsMap = {
          [targetUnitId]: targetSection.section,
        };
        candidates = generateSchedules(
          courseData.courses,
          updatedFreeDays,
          nextInstructorFilters,
          500,
          singleLock,
          prevSelections
        );
        if (candidates.length > 0) {
          Object.keys(nextLocked).forEach((k) => {
            if (k !== targetUnitId) delete nextLocked[k];
          });
        }
      }

      if (candidates.length === 0) {
        setSectionModalTarget(null);
        showToast(
          `${courseCode} Şube ${targetSection.section}, tek şubeli zorunlu derslerle doğrudan çakıştığı için uygun program bulunamadı. Mevcut programınız korundu.`,
          'warning'
        );
        return;
      }

      setLunchBreakFilter(false);
      setNoEarlyMorningFilter(false);
      setCompactGapsFilter(false);
      setEarlyFinishFilter(false);
      setBalancedLoadFilter(false);
      setLockedSections(nextLocked);
      setInstructorFilters(nextInstructorFilters);
      if (updatedFreeDays.length !== freeDays.length) {
        setFreeDays(updatedFreeDays);
      }
      setCustomSchedule(null);
      setCurrentIndex(0);
      setSectionModalTarget(null);

      showToast(
        `${courseCode} Şube ${targetSection.section} kilitlendi (${candidates.length} çakışmasız kombinasyon).`,
        'success'
      );
    },
    [
      customSchedule,
      filteredSchedules,
      currentIndex,
      courseData.courses,
      lockedSections,
      instructorFilters,
      freeDays,
      instructorsByCourse,
      showToast,
    ]
  );

  // Bookmark & Hydrate
  const isCurrentSaved = useMemo(() => {
    if (!currentSchedule) return false;
    const key = JSON.stringify(currentSchedule.selections);
    return savedSchedules.some((s) => JSON.stringify(s.selections) === key);
  }, [currentSchedule, savedSchedules]);

  const handleToggleBookmark = () => {
    if (!currentSchedule) return;
    const key = JSON.stringify(currentSchedule.selections);
    const existingIdx = savedSchedules.findIndex(
      (s) => JSON.stringify(s.selections) === key
    );
    if (existingIdx >= 0) {
      setSavedSchedules((prev) => prev.filter((_, i) => i !== existingIdx));
      showToast('Program favorilerden kaldırıldı.', 'info');
    } else {
      setSavedSchedules((prev) => [
        ...prev,
        {
          originalIndex: customSchedule
            ? customSchedule.originalIndex ?? 0
            : currentIndex,
          selections: JSON.parse(JSON.stringify(currentSchedule.selections)),
          slots: JSON.parse(JSON.stringify(currentSchedule.slots)),
          score: JSON.parse(JSON.stringify(currentSchedule.score)),
          savedAt: new Date().toISOString(),
        },
      ]);
      showToast('Program "Alternatiflerim" listesine kaydedildi.', 'success');
    }
  };

  const handleLoadSavedSchedule = (saved: SavedScheduleSnapshot) => {
    const newFilters: InstructorFiltersMap = {};
    for (const code of allCourseCodes) {
      newFilters[code] = [];
    }
    saved.slots.forEach((slot) => {
      if (slot.courseCode && slot.instructor) {
        if (!newFilters[slot.courseCode]) newFilters[slot.courseCode] = [];
        if (!newFilters[slot.courseCode].includes(slot.instructor)) {
          newFilters[slot.courseCode].push(slot.instructor);
        }
      }
    });
    for (const code of allCourseCodes) {
      if (!newFilters[code] || newFilters[code].length === 0) {
        newFilters[code] = (instructorsByCourse[code] || []).map((i) => i.name);
      }
    }

    const daysInSaved = new Set(saved.slots.map((s) => s.day));
    setFreeDays((prev) => prev.filter((d) => !daysInSaved.has(d)));
    setInstructorFilters(newFilters);
    setCustomSchedule({
      selections: JSON.parse(JSON.stringify(saved.selections)),
      slots: JSON.parse(JSON.stringify(saved.slots)),
      score: JSON.parse(JSON.stringify(saved.score)),
      isCustom: true,
      isSavedHydrated: true,
      originalIndex: saved.originalIndex,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      `Kayıtlı Program #${saved.originalIndex + 1} yüklendi.`,
      'success'
    );
  };

  // Turkish NLP Command Processor
  const handleExecuteAssistantCommand = useCallback(
    (rawQuery: string): AssistantCommandResult => {
      const norm = normalizeTurkishText(rawQuery);
      const courses = courseData.courses;
      const actions: string[] = [];

      if (
        /(?:sifirla|reset|temizle|varsayilan|tum filtreleri kaldir|basa don)/i.test(
          norm
        )
      ) {
        setInstructorFilters(buildAllInstructorFilters(courses));
        setLockedSections({});
        setFreeDays([]);
        setLunchBreakFilter(false);
        setNoEarlyMorningFilter(false);
        setCompactGapsFilter(false);
        setEarlyFinishFilter(false);
        setBalancedLoadFilter(false);
        setCustomSchedule(null);
        setCurrentIndex(0);
        return {
          success: true,
          count: 0,
          message:
            'Tüm filtreler ve kilitler sıfırlandı. Bütün şubeler yeniden aktif edildi.',
        };
      }

      const nextInstructorFilters: InstructorFiltersMap = {
        ...instructorFilters,
      };
      let nextFreeDays: WeekDay[] = [...freeDays];
      let nextLunch = lunchBreakFilter;
      let nextNoEarlyMorning = noEarlyMorningFilter;
      let nextCompactGaps = compactGapsFilter;
      let nextEarlyFinish = earlyFinishFilter;
      let nextBalancedLoad = balancedLoadFilter;
      let manualAssignment: {
        courseCode: string;
        sectionNum: number;
      } | null = null;

      courses.forEach((c) => {
        const instList = instructorsByCourse[c.code] || [];
        instList.forEach((inst) => {
          const normInst = normalizeTurkishText(inst.name);
          const parts = normInst
            .split(' ')
            .filter(
              (p) =>
                !['doc', 'dr', 'prof', 'ogr', 'gor', 'uyesi', 'ars'].includes(
                  p
                ) && p.length > 2
            );
          if (parts.some((p) => norm.includes(p))) {
            const isMandatory =
              mandatoryInstructorsByCourse[c.code]?.has(inst.name) ?? false;
            const negated = new RegExp(
              `(?:${parts.join('|')})(?:\\s+(?:hoca|hocam|ogretim|uyesi))*\\s*(?:olmasin|istemiyorum|haric|harici|cikar|olmasa)`,
              'i'
            ).test(norm);
            if (negated) {
              if (isMandatory) {
                actions.push(
                  `${inst.name} (${c.code}) tek şube olduğu için zorunlu tutuldu`
                );
              } else {
                nextInstructorFilters[c.code] = (
                  nextInstructorFilters[c.code] || []
                ).filter((n) => n !== inst.name);
                actions.push(`${inst.name} (${c.code}) hariç tutuldu`);
              }
            } else {
              const mandatorySet = Array.from(
                mandatoryInstructorsByCourse[c.code] || []
              );
              nextInstructorFilters[c.code] = Array.from(
                new Set([...mandatorySet, inst.name])
              );
              actions.push(`${inst.name} (${c.code}) seçildi`);
            }
          }
        });
      });

      if (
        /(?:08\s*30\s*olmasin|sabah\s*olmasin|sabah\s*ders\s*istemiyorum|erken\s*olmasin|gec\s*baslasin|09\s*30\s*dan\s*sonra|10\s*dan\s*sonra)/i.test(
          norm
        )
      ) {
        nextNoEarlyMorning = true;
        actions.push('08:30 dersleri filtrelendi');
      } else if (/(?:08\s*30\s*olsun|sabah\s*olsun|erken\s*olabilir)/i.test(norm)) {
        nextNoEarlyMorning = false;
        actions.push('08:30 kısıtı kaldırıldı');
      }

      if (
        /(?:uzun\s*ara\s*olmasin|ara\s*bosluk\s*olmasin|aralik\s*az|blok\s*ders|bitisik\s*program)/i.test(
          norm
        )
      ) {
        nextCompactGaps = true;
        actions.push('uzun ara boşlukları kısıtlandı');
      } else if (/(?:uzun\s*ara\s*olsun|ara\s*filtresini\s*kapat)/i.test(norm)) {
        nextCompactGaps = false;
        actions.push('ara boşluk kısıtı kaldırıldı');
      }

      if (
        /(?:16\s*20\s*sonrasi\s*olmasin|erken\s*bitsin|aksam\s*olmasin|17\s*20\s*olmasin)/i.test(
          norm
        )
      ) {
        nextEarlyFinish = true;
        actions.push('dersler en geç 16:20 bitecek şekilde filtrelendi');
      } else if (/(?:gec\s*bitebilir|aksam\s*olsun)/i.test(norm)) {
        nextEarlyFinish = false;
        actions.push('erken bitiş kısıtı kaldırıldı');
      }

      if (/(?:dengeli\s*yuk|6\s*saat|cok\s*yogun\s*olmasin)/i.test(norm)) {
        nextBalancedLoad = true;
        actions.push('günlük ders yükü en fazla 6 saat olarak filtrelendi');
      }

      if (
        /(?:ogle\s*molasi|ogle\s*arasi|yemek\s*arasi|12\s*30\s*bos|ogle\s*yemegi)/i.test(
          norm
        )
      ) {
        if (/(?:olmasin|kapat|istemiyorum)/i.test(norm)) {
          nextLunch = false;
          actions.push('öğle molası filtresi kapatıldı');
        } else {
          nextLunch = true;
          actions.push('öğle molası filtresi açıldı');
        }
      }

      const dayMatchers: Array<{ regexKey: string; day: WeekDay }> = [
        { regexKey: 'pazartesi', day: 'Pazartesi' },
        { regexKey: 'sali', day: 'Salı' },
        { regexKey: 'carsamba', day: 'Çarşamba' },
        { regexKey: 'persembe', day: 'Perşembe' },
        { regexKey: 'cuma|cumayi', day: 'Cuma' },
      ];
      dayMatchers.forEach(({ regexKey, day }) => {
        if (
          new RegExp(
            `(?:${regexKey})\\s*(?:bos|tatil|olmasin|ders\\s*istemiyorum)`,
            'i'
          ).test(norm)
        ) {
          if (!nextFreeDays.includes(day)) nextFreeDays.push(day);
          actions.push(`${day} boş bırakıldı`);
        } else if (
          new RegExp(`(?:${regexKey})\\s*(?:ac|ders\\s*olsun|acilsin)`, 'i').test(
            norm
          )
        ) {
          nextFreeDays = nextFreeDays.filter((d) => d !== day);
          actions.push(`${day} derslere açıldı`);
        }
      });

      const secMatch = norm.match(
        /(bm101|bm103|mat199|fiz103|math101|eng103|tar101|fizik|matematik|programlama)\s*(?:dersi)?\s*(?:sube|subesi|s|ş)?\s*(\d+)/i
      );
      if (secMatch) {
        let code = secMatch[1].toUpperCase();
        if (code === 'FIZIK') code = 'FIZ103';
        if (code === 'MATEMATIK') code = 'MATH101';
        if (code === 'PROGRAMLAMA') code = 'BM101';
        const secNum = parseInt(secMatch[2], 10);
        if (courses.some((c) => c.code === code)) {
          manualAssignment = { courseCode: code, sectionNum: secNum };
          actions.push(`${code} Şube ${secNum} atanıyor`);
        }
      }

      if (actions.length === 0) {
        return {
          success: false,
          count: 0,
          message:
            'Komutu anlayamadım. Örnekler:\n• "Esra Hoca ve 08:30 olmasın"\n• "Uzun ara olmasın"\n• "16:20 sonrası ders olmasın"\n• "BM101 Şube 2 olsun"\n• "Cuma boş olsun"\n• "Tüm filtreleri sıfırla"',
        };
      }

      const simRaw = generateSchedules(
        courses,
        nextFreeDays,
        nextInstructorFilters,
        500
      );
      const simFiltered = applySmartFilters(simRaw, {
        lunchBreakFilter: nextLunch,
        noEarlyMorningFilter: nextNoEarlyMorning,
        compactGapsFilter: nextCompactGaps,
        earlyFinishFilter: nextEarlyFinish,
        balancedLoadFilter: nextBalancedLoad,
      });

      setInstructorFilters(nextInstructorFilters);
      setFreeDays(nextFreeDays);
      setLunchBreakFilter(nextLunch);
      setNoEarlyMorningFilter(nextNoEarlyMorning);
      setCompactGapsFilter(nextCompactGaps);
      setEarlyFinishFilter(nextEarlyFinish);
      setBalancedLoadFilter(nextBalancedLoad);
      setCustomSchedule(null);
      setCurrentIndex(0);

      if (manualAssignment) {
        const { courseCode, sectionNum } = manualAssignment;
        const c = courses.find((x) => x.code === courseCode);
        if (c) {
          const comp = c.type === 'departmental' ? 'theory' : 'all';
          const compObj =
            c.type === 'departmental'
              ? c.components.find((x) => x.component === comp)
              : c.components[0];
          const secObj = compObj?.sections.find((s) => s.section === sectionNum);
          if (secObj) {
            handleApplyManualSection(c.code, comp, secObj);
          }
        }
      }

      const summary = actions.join(' ve ');
      const cap = summary.charAt(0).toUpperCase() + summary.slice(1);
      return {
        success: true,
        count: simFiltered.length,
        message:
          simFiltered.length > 0
            ? `${cap}. Uygun ${simFiltered.length} program bulundu.`
            : `${cap}, ancak mevcut kısıtlarla çakışmasız sonuç çıkmadı. Filtreleri biraz esnetebilirsiniz.`,
      };
    },
    [
      courseData.courses,
      instructorFilters,
      freeDays,
      lunchBreakFilter,
      noEarlyMorningFilter,
      compactGapsFilter,
      earlyFinishFilter,
      balancedLoadFilter,
      instructorsByCourse,
      mandatoryInstructorsByCourse,
      handleApplyManualSection,
    ]
  );

  // Strict Numeric Page Jump Handlers
  const handlePageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const clean = e.target.value.replace(/[^0-9]/g, '');
    if (clean === '') {
      setPageInputValue('');
      return;
    }
    let num = parseInt(clean, 10);
    if (isNaN(num)) {
      setPageInputValue('');
      return;
    }
    if (filteredSchedules.length > 0 && num > filteredSchedules.length) {
      num = filteredSchedules.length;
    }
    if (num < 1) num = 1;
    setPageInputValue(String(num));
    setCustomSchedule(null);
    setCurrentIndex(num - 1);
  };

  const handlePageInputBlur = () => {
    if (!pageInputValue.trim()) {
      setPageInputValue(
        filteredSchedules.length > 0 ? String(currentIndex + 1) : ''
      );
      return;
    }
    let num = parseInt(pageInputValue, 10);
    if (isNaN(num) || num < 1) num = 1;
    if (filteredSchedules.length > 0 && num > filteredSchedules.length) {
      num = filteredSchedules.length;
    }
    setPageInputValue(String(num));
    setCustomSchedule(null);
    setCurrentIndex(num - 1);
  };

  // Supabase Vote Handler (Single vote per device via localStorage lock)
  const handleReactionClick = async (key: ToolVoteKey) => {
    if (isSubmittingVoteRef.current) return;
    try {
      const locked = localStorage.getItem(TOOL_VOTE_STORAGE_KEY);
      if (activeReaction || locked) return;
    } catch {
      if (activeReaction) return;
    }

    isSubmittingVoteRef.current = true;
    setActiveReaction(key);
    setReactionCounts((prev) => ({
      ...prev,
      [key]: prev[key] + 1,
    }));
    try {
      localStorage.setItem(TOOL_VOTE_STORAGE_KEY, key);
    } catch {
      // Ignore storage failures
    }

    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/rpc/increment_tool_vote`,
        {
          method: 'POST',
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ target_vote: key }),
        }
      );
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
    } catch {
      setActiveReaction(null);
      setReactionCounts((prev) => ({
        ...prev,
        [key]: Math.max(0, prev[key] - 1),
      }));
      try {
        localStorage.removeItem(TOOL_VOTE_STORAGE_KEY);
      } catch {
        // Ignore
      }
      showToast('Oyunuz kaydedilemedi, lütfen tekrar deneyin.', 'warning');
    } finally {
      isSubmittingVoteRef.current = false;
    }
  };

  const handleToggleFeedbackTopic = (topic: string) => {
    const nextTopics = selectedTopics.includes(topic)
      ? selectedTopics.filter((t) => t !== topic)
      : [...selectedTopics, topic];
    setSelectedTopics(nextTopics);

    const isUntouchedOrEmpty =
      feedbackNote.trim() === '' ||
      feedbackNote === autoTopicDraftRef.current;

    if (isUntouchedOrEmpty) {
      const nextDraft = nextTopics.join(' · ');
      autoTopicDraftRef.current = nextDraft;
      setFeedbackNote(nextDraft);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleAttachFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const incoming = Array.from(fileList);
    setAttachedFiles((prev) => {
      const merged = [...prev];
      for (const file of incoming) {
        if (merged.length >= 5) {
          showToast('En fazla 5 dosya ekleyebilirsiniz.', 'warning');
          break;
        }
        const alreadyExists = merged.some(
          (f) => f.name === file.name && f.size === file.size
        );
        if (!alreadyExists) {
          merged.push(file);
        }
      }
      const totalBytes = merged.reduce((sum, f) => sum + f.size, 0);
      if (totalBytes > 8 * 1024 * 1024) {
        showToast(
          'Toplam dosya boyutu 8 MB sınırını aşıyor; lütfen daha küçük dosyalar seçin.',
          'warning'
        );
        return prev;
      }
      return merged;
    });
  };

  // Automatic Instant Email Sending (with optional device file attachments on curriculum tab)
  const handleSendFeedbackEmail = async () => {
    const senderText = feedbackSender.trim();
    const messageText = feedbackNote.trim();
    const deptText = mailDepartmentInfo.trim();
    const isCurriculum = mailComposerMode === 'curriculum';
    const effectiveFiles = isCurriculum ? attachedFiles : [];
    const topicsLine =
      selectedTopics.length > 0 ? selectedTopics.join(', ') : '';

    const hasContent =
      Boolean(messageText) ||
      selectedTopics.length > 0 ||
      (isCurriculum && (Boolean(deptText) || effectiveFiles.length > 0));
    if (!senderText) {
      showToast('Lütfen adınızı veya e-posta adresinizi girin.', 'warning');
      return;
    }
    if (!hasContent || isSendingFeedback) return;

    setIsSendingFeedback(true);
    const subjectLine = isCurriculum
      ? 'Gazi Ders Programı — Bölüm / Sınıf Ders & Hoca Verisi'
      : 'Gazi CENG Ders Programı Tasarlayıcı — Yeni Görüş & Not';
    const activeSummary = currentSchedule
      ? currentSchedule.selections
          .map((s) => `${s.courseCode}: Ş.${s.section}`)
          .join(', ')
      : 'Seçili program yok';

    const combinedMessage = [
      topicsLine ? `Konular: ${topicsLine}` : '',
      isCurriculum && deptText ? `Bölüm / Sınıf: ${deptText}` : '',
      messageText ||
        (effectiveFiles.length > 0 ? '(Ekli dosya ile gönderildi)' : ''),
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      let response: Response;
      if (effectiveFiles.length > 0) {
        const formData = new FormData();
        formData.append('_subject', subjectLine);
        formData.append('_template', 'table');
        formData.append('_captcha', 'false');
        formData.append(
          'tur',
          isCurriculum ? 'Bölüm / Sınıf Ders Verisi' : 'Görüş & Not'
        );
        if (topicsLine) formData.append('konular', topicsLine);
        if (deptText) formData.append('bolumSinif', deptText);
        formData.append('gonderen', senderText);
        formData.append('mesaj', combinedMessage);
        formData.append('aktifProgram', activeSummary);
        formData.append('tarih', new Date().toLocaleString('tr-TR'));
        effectiveFiles.forEach((file, idx) => {
          formData.append(
            idx === 0 ? 'attachment' : `attachment${idx + 1}`,
            file
          );
        });

        response = await fetch(
          `https://formsubmit.co/ajax/${FEEDBACK_TARGET_EMAIL}`,
          {
            method: 'POST',
            headers: {
              Accept: 'application/json',
            },
            body: formData,
          }
        );
      } else {
        response = await fetch(
          `https://formsubmit.co/ajax/${FEEDBACK_TARGET_EMAIL}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: subjectLine,
              _template: 'table',
              _captcha: 'false',
              tur: isCurriculum ? 'Bölüm / Sınıf Ders Verisi' : 'Görüş & Not',
              ...(topicsLine ? { konular: topicsLine } : {}),
              ...(isCurriculum && deptText ? { bolumSinif: deptText } : {}),
              gonderen: senderText,
              mesaj: combinedMessage,
              aktifProgram: activeSummary,
              tarih: new Date().toLocaleString('tr-TR'),
            }),
          }
        );
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as { success?: boolean | string };
      if (data.success === false || data.success === 'false') {
        throw new Error('Mail servisi başarısız yanıt döndürdü');
      }

      setFeedbackNote('');
      setFeedbackSender('');
      setMailDepartmentInfo('');
      setSelectedTopics([]);
      autoTopicDraftRef.current = '';
      setAttachedFiles([]);
      setIsFeedbackModalOpen(false);
      showToast(
        isCurriculum
          ? 'Bölüm ve sınıf ders veriniz e-posta ile başarıyla gönderildi!'
          : 'Görüş ve notunuz e-posta olarak başarıyla gönderildi!',
        'success'
      );
    } catch {
      const mailBodyText = `${
        topicsLine ? `Konular: ${topicsLine}\n` : ''
      }${
        isCurriculum && deptText ? `Bölüm / Sınıf: ${deptText}\n` : ''
      }Gönderen: ${senderText}\n\nNot:\n${
        messageText || '(Mesaj girilmedi)'
      }${
        effectiveFiles.length > 0
          ? `\n\nEklenen Dosyalar (${effectiveFiles.length}): ${effectiveFiles
              .map((f) => f.name)
              .join(', ')} (Lütfen e-posta uygulamanızda ekleyin)`
          : ''
      }\n\nAktif Program: ${activeSummary}`;

      try {
        await navigator.clipboard?.writeText(mailBodyText);
      } catch {
        // Ignore clipboard errors
      }
      const subject = encodeURIComponent(subjectLine);
      const body = encodeURIComponent(mailBodyText);
      window.location.href = `mailto:${FEEDBACK_TARGET_EMAIL}?subject=${subject}&body=${body}`;
      setFeedbackNote('');
      setMailDepartmentInfo('');
      setSelectedTopics([]);
      autoTopicDraftRef.current = '';
      setAttachedFiles([]);
      setIsFeedbackModalOpen(false);
      showToast(
        'E-posta uygulamanız başlatıldı; yazdığınız bilgiler kopyalandı.',
        'info'
      );
    } finally {
      setIsSendingFeedback(false);
    }
  };

  const handleExport = (
    kind: 'pdf' | 'excel' | 'csv' | 'png' | 'jpeg' | 'ics'
  ) => {
    setIsExportOpen(false);
    if (!currentSchedule) return;
    const prefix = `gazi_ceng_program_${
      customSchedule ? 'ozel' : currentIndex + 1
    }`;
    if (kind === 'pdf') {
      window.print();
      return;
    }
    if (kind === 'excel') {
      exportScheduleAsExcelHtml(currentSchedule, prefix);
      showToast('Excel uyumlu tablo (.xls) indirildi.', 'success');
      return;
    }
    if (kind === 'csv') {
      exportScheduleAsCsv(currentSchedule, prefix);
      showToast('CSV tablo dosyası indirildi.', 'success');
      return;
    }
    if (kind === 'png' || kind === 'jpeg') {
      exportScheduleAsImage(
        currentSchedule,
        allCourseCodes,
        kind,
        prefix,
        darkMode
      );
      showToast(`${kind.toUpperCase()} görseli indirildi.`, 'success');
      return;
    }
    if (kind === 'ics') {
      exportScheduleAsIcs(currentSchedule, prefix);
      showToast('Takvim dosyası (.ics) indirildi.', 'success');
    }
  };

  const surfacePanel = darkMode
    ? 'border-white/[0.13] bg-[#1C1D22]/70 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.14)]'
    : 'border-[#09251C]/12 bg-white text-[#09251C] shadow-xs';

  const subtleSurface = darkMode
    ? 'border-white/[0.09] bg-white/[0.045] backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
    : 'border-[#09251C]/10 bg-[#FAF6F0]';

  const mutedText = darkMode ? 'text-zinc-400' : 'text-slate-600';

  const sharedFilterProps = {
    darkMode,
    courseCount: courseData.courses.length,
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
    onDayToggle: handleDayToggle,
    onToggleLunchBreak: () => {
      setCustomSchedule(null);
      setLunchBreakFilter((v) => !v);
    },
    onToggleNoEarlyMorning: () => {
      setCustomSchedule(null);
      setNoEarlyMorningFilter((v) => !v);
    },
    onToggleCompactGaps: () => {
      setCustomSchedule(null);
      setCompactGapsFilter((v) => !v);
    },
    onToggleEarlyFinish: () => {
      setCustomSchedule(null);
      setEarlyFinishFilter((v) => !v);
    },
    onToggleBalancedLoad: () => {
      setCustomSchedule(null);
      setBalancedLoadFilter((v) => !v);
    },
    onInstructorToggle: handleInstructorToggle,
    onSelectAllInstructors: handleSelectAllInstructors,
    onClearAllInstructors: handleClearAllInstructors,
    onGlobalReset: handleGlobalReset,
    onOpenCurriculumMail: () => openMailComposer('curriculum'),
  };

  const renderScheduleTable = (compactFullscreen = false) => {
    if (!currentSchedule) return null;
    const useFitLayout = compactFullscreen || fitToScreen;

    return (
      <div
        className={`rounded-2xl border ${
          compactFullscreen ? 'flex-1 min-h-0 overflow-auto' : ''
        } ${
          useFitLayout ? 'overflow-x-hidden md:overflow-x-auto' : 'overflow-x-auto'
        } ${
          darkMode
            ? 'border-white/[0.12] bg-[#141519]/55 backdrop-blur-xl'
            : 'border-[#09251C]/15 bg-white'
        }`}
      >
        <table
          className={`w-full border-collapse ${
            useFitLayout
              ? 'table-fixed md:min-w-[680px]'
              : 'min-w-[680px]'
          } ${compactFullscreen ? 'h-full' : ''}`}
        >
          <thead className={compactFullscreen ? 'sticky top-0 z-10' : ''}>
            <tr
              className={
                darkMode
                  ? 'border-b border-white/12 bg-zinc-900/80 text-zinc-200'
                  : 'border-b-2 border-[#A55704] bg-[#09251C] text-[#F8EADC]'
              }
            >
              <th
                className={`${
                  useFitLayout
                    ? 'w-[44px] sm:w-24 md:w-28 px-1 sm:px-3'
                    : 'w-24 sm:w-28 px-2.5 sm:px-3'
                } py-2 sm:py-3 text-right font-mono text-[10px] sm:text-[11px] font-bold tracking-wider uppercase`}
              >
                Saat
              </th>
              {tableGrid.visibleDays.map((day) => (
                <th
                  key={day}
                  className={`${
                    useFitLayout ? 'px-1 sm:px-2.5' : 'px-3'
                  } py-2 sm:py-3 text-center text-[11px] sm:text-xs font-extrabold tracking-wide uppercase`}
                >
                  <span className={useFitLayout ? 'md:hidden' : 'hidden'}>
                    {SCHEDULER_DAY_SHORT[day]}
                  </span>
                  <span className={useFitLayout ? 'hidden md:inline' : 'inline'}>
                    {day}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from(
              { length: tableGrid.maxIdx - tableGrid.minIdx + 1 },
              (_, idx) => tableGrid.minIdx + idx
            ).map((si) => (
              <tr
                key={si}
                className={
                  darkMode
                    ? 'border-b border-white/[0.07] last:border-b-0'
                    : 'border-b border-[#09251C]/[0.08] last:border-b-0'
                }
              >
                <td
                  className={`border-r text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                    useFitLayout
                      ? 'px-1 sm:px-3 text-[9.5px] sm:text-[11px]'
                      : 'px-2.5 sm:px-3 text-[11px]'
                  } ${compactFullscreen ? 'py-1' : 'py-1.5 sm:py-2'} ${
                    darkMode
                      ? 'border-white/[0.09] bg-white/[0.03] text-zinc-400'
                      : 'border-[#09251C]/[0.1] bg-[#F5ECE0] text-[#09251C]/75'
                  }`}
                >
                  <span className={useFitLayout ? 'sm:hidden' : 'hidden'}>
                    {TIME_SLOTS[si]}
                  </span>
                  <span className={useFitLayout ? 'hidden sm:inline' : 'inline'}>
                    {SLOT_LABELS[si]}
                  </span>
                </td>

                {tableGrid.visibleDays.map((day) => {
                  const block = tableGrid.blocks.find(
                    (b) => b.day === day && b.startIdx === si
                  );
                  if (block) {
                    const palette = darkMode
                      ? COURSE_BLOCK_DARK[block.colorIdx]
                      : COURSE_BLOCK_LIGHT[block.colorIdx];
                    const isSelectedBlock =
                      activeBlock &&
                      activeBlock.courseCode === block.courseCode &&
                      activeBlock.day === block.day &&
                      activeBlock.start === block.start &&
                      activeBlock.sectionNum === block.sectionNum;

                    return (
                      <td
                        key={day}
                        rowSpan={block.span}
                        className={`border-r align-top last:border-r-0 ${
                          compactFullscreen
                            ? 'h-9 p-0.5'
                            : useFitLayout
                            ? 'h-11 sm:h-14 p-0.5 sm:p-1.5'
                            : 'h-14 p-1.5'
                        } ${darkMode ? 'border-white/[0.07]' : 'border-zinc-900/[0.06]'}`}
                      >
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (isSelectedBlock) {
                              setActiveBlock(null);
                              popoverAnchorElRef.current = null;
                              return;
                            }
                            popoverAnchorElRef.current = e.currentTarget;
                            setActiveBlock(block);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSectionModalTarget({
                                courseCode: block.courseCode,
                                component: block.component,
                                currentSection: block.sectionNum,
                              });
                            }
                          }}
                          className={`flex h-full cursor-pointer flex-col justify-between rounded-md sm:rounded-lg border border-l-[3px] sm:border-l-4 text-left transition-all ${
                            compactFullscreen
                              ? 'min-h-[34px] p-1 sm:p-1.5'
                              : useFitLayout
                              ? 'min-h-[42px] sm:min-h-[54px] p-1 sm:p-2'
                              : 'min-h-[54px] p-2'
                          } ${palette} ${
                            isSelectedBlock
                              ? 'ring-2 ring-amber-500/80 shadow-md'
                              : ''
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`truncate font-mono font-extrabold ${
                                  useFitLayout
                                    ? 'text-[9.5px] sm:text-xs'
                                    : 'text-xs'
                                }`}
                              >
                                {block.courseCode}
                              </span>
                              {block.room && (
                                <span
                                  className={`truncate font-mono font-bold opacity-75 ${
                                    useFitLayout
                                      ? 'hidden sm:inline text-[10px]'
                                      : 'text-[10px]'
                                  }`}
                                >
                                  {block.room}
                                </span>
                              )}
                            </div>

                            <div
                              className={`font-bold leading-tight ${
                                useFitLayout
                                  ? 'text-[9px] sm:mt-0.5 sm:text-[11px]'
                                  : 'mt-0.5 text-[11px]'
                              }`}
                            >
                              {block.component === 'lab' ? 'Lab' : 'Teori'} · Ş.
                              {block.sectionNum}
                            </div>

                            {block.instructor && (
                              <div
                                className={`truncate opacity-85 ${
                                  useFitLayout
                                    ? 'hidden sm:block mt-0.5 text-[10.5px]'
                                    : 'mt-0.5 text-[10.5px]'
                                }`}
                                title={block.instructor}
                              >
                                {block.instructor}
                              </div>
                            )}
                          </div>

                          <div
                            className={`flex items-center justify-between gap-1 ${
                              useFitLayout ? 'mt-0.5 sm:mt-1.5' : 'mt-1.5'
                            }`}
                          >
                            <span
                              className={`font-mono opacity-70 tabular-nums ${
                                useFitLayout
                                  ? 'hidden sm:inline text-[10px]'
                                  : 'text-[10px]'
                              }`}
                            >
                              {block.start}–{block.end}
                            </span>
                            {block.hasAlternative &&
                              block.allSections &&
                              block.allSections.length > 1 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveBlock(null);
                                    setSectionModalTarget({
                                      courseCode: block.courseCode,
                                      component: block.component,
                                      currentSection: block.sectionNum,
                                    });
                                  }}
                                  className={`no-print rounded border font-extrabold ${
                                    useFitLayout
                                      ? 'px-1 py-0 text-[8.5px] sm:px-1.5 sm:py-0.5 sm:text-[10px]'
                                      : 'px-1.5 py-0.5 text-[10px]'
                                  } ${
                                    darkMode
                                      ? 'border-amber-400/40 bg-amber-500/20 text-amber-200 hover:bg-amber-500/35'
                                      : 'border-amber-400 bg-amber-100 text-amber-950 hover:bg-amber-200'
                                  }`}
                                >
                                  +{block.allSections.length - 1}
                                  <span className="hidden sm:inline"> Alt.</span>
                                </button>
                              )}
                          </div>
                        </div>
                      </td>
                    );
                  } else if (!tableGrid.occCells[`${day}-${si}`]) {
                    return (
                      <td
                        key={day}
                        className={`border-r last:border-r-0 ${
                          compactFullscreen
                            ? 'h-9'
                            : useFitLayout
                            ? 'h-11 sm:h-14'
                            : 'h-14'
                        } ${darkMode ? 'border-white/[0.06]' : 'border-zinc-900/[0.05]'}`}
                      />
                    );
                  }
                  return null;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div
      className={`relative flex w-full flex-col transition-colors duration-200 ${
        isFullscreenMode
          ? 'h-[100dvh] overflow-hidden'
          : 'min-h-screen overflow-x-clip'
      } ${
        darkMode
          ? 'bg-[#111216] text-zinc-100'
          : 'bg-[#FAF6F0] text-[#09251C]'
      }`}
    >
      {/* Frosted Liquid Glass Ambient Backdrop (Dark Mode) */}
      {darkMode && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <img
            src={GAZI_CAMPUS_PHOTO_URL}
            alt=""
            referrerPolicy="no-referrer"
            onError={(e) => handleR2ImageError(e.currentTarget, GAZI_CAMPUS_PHOTO_FILE)}
            className="h-full w-full object-cover object-center opacity-[0.14] grayscale-[30%]"
          />
          <div className="absolute -top-32 -left-24 h-[440px] w-[440px] rounded-full bg-zinc-600/20 blur-3xl" />
          <div className="absolute top-1/3 -right-28 h-[480px] w-[480px] rounded-full bg-amber-700/12 blur-3xl" />
          <div className="absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full bg-zinc-500/15 blur-3xl" />
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={`no-print fixed top-4 right-4 z-[95] flex max-w-sm items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-bold backdrop-blur-2xl shadow-xl ${
            toast.tone === 'success'
              ? darkMode
                ? 'border-emerald-500/40 bg-[#1B221E]/88 text-emerald-200'
                : 'border-emerald-500/35 bg-white text-emerald-950'
              : toast.tone === 'warning'
              ? darkMode
                ? 'border-amber-500/45 bg-[#241D15]/88 text-amber-200'
                : 'border-amber-400 bg-amber-50 text-amber-950'
              : darkMode
              ? 'border-white/15 bg-[#1C1D22]/88 text-zinc-100'
              : 'border-[#09251C]/15 bg-white text-[#09251C]'
          }`}
        >
          <Info className="h-4 w-4 shrink-0 text-amber-500" />
          <span className="flex-1 leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Bildirimi kapat"
            className="opacity-65 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Top Studio Header — Dark Liquid Glass / Light Forest Green Course Header */}
      <header
        className={`no-print relative z-30 shrink-0 border-b transition-colors ${
          darkMode
            ? 'border-[#C86414]/45 bg-[#17181D]/78 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.75),inset_0_-1px_0_rgba(255,255,255,0.08)]'
            : 'border-b-2 border-[#A55704] bg-[#09251C] text-[#F8EADC]'
        }`}
      >
        <div
          className={`mx-auto flex w-full items-center justify-between gap-2 sm:gap-3 ${
            isFullscreenMode
              ? 'max-w-none px-3 py-1.5 sm:px-5 sm:py-2'
              : 'max-w-[1460px] px-3 py-2.5 sm:px-6 sm:py-3'
          }`}
        >
          {/* Left: Mobile Drawer Button + Prominent Orange-Brown Back-to-Courses Button + Curriculum Menu */}
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <MenuToRightArrowButton
              isOpen={mobileDrawerOpen}
              onToggle={() => setMobileDrawerOpen((v) => !v)}
              tone="dark"
            />

            <button
              type="button"
              onClick={onOpenCourseSelector}
              title="Ders seçimine geri dön"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E58A3C]/75 bg-gradient-to-b from-[#C85E08] to-[#984204] px-2.5 py-1.5 text-[11px] font-extrabold text-[#FFF8F0] shadow-[0_6px_18px_-4px_rgba(165,87,4,0.55),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:from-[#D46A12] hover:to-[#A84A06] active:scale-[0.98] sm:px-3.5 sm:text-xs"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden lg:inline">Derslere Dön</span>
              <span className="lg:hidden">Dersler</span>
            </button>

            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSemestersMenuOpen((v) => !v);
                }}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  darkMode
                    ? 'border-white/15 bg-white/[0.08] text-zinc-200 hover:bg-white/[0.15]'
                    : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
                }`}
              >
                <span>2026–2027 Güz · 1. Sınıf</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>

              {isSemestersMenuOpen && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className={`absolute left-0 z-50 mt-2 w-80 rounded-2xl border p-2.5 shadow-2xl ${
                    darkMode
                      ? 'border-white/15 bg-[#1C1D22]/92 text-zinc-100 backdrop-blur-2xl'
                      : 'border-[#09251C]/15 bg-white text-[#09251C]'
                  }`}
                >
                  <div className="px-2 py-1 text-[11px] font-bold tracking-wide uppercase opacity-60">
                    Müfredat Kaynağı
                  </div>

                  <div
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-bold ${
                      darkMode
                        ? 'bg-white/10 text-zinc-100'
                        : 'bg-[#F5ECE0] text-[#09251C]'
                    }`}
                  >
                    <span>1. Sınıf Güz (30 AKTS · 7 Ders)</span>
                    <span className="font-mono text-[10px]">AKTİF</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openMailComposer('curriculum')}
                    className={`mt-2 flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition-colors ${
                      darkMode
                        ? 'border-white/10 bg-white/[0.05] hover:border-amber-400/60 hover:bg-white/[0.1]'
                        : 'border-[#09251C]/12 bg-[#FAF6F0] hover:border-[#A55704]/60 hover:bg-[#F5ECE0]'
                    }`}
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A55704]" />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-extrabold leading-snug">
                        Farklı Bölüm / Sınıf Ekle
                      </div>
                      <p className={`mt-0.5 text-[11px] leading-relaxed ${mutedText}`}>
                        Mail ile bölümünün ve sınıfının derslerini ve şubelere giren hocaları gönderebilirsiniz.
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold ${
                          darkMode ? 'text-amber-400' : 'text-[#A55704]'
                        }`}
                      >
                        <span>Mail sayfasını aç →</span>
                      </span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Center Brand */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <img
              src={GAZI_LOGO_URL}
              alt="Gazi Üniversitesi Logosu"
              referrerPolicy="no-referrer"
              onError={(e) => handleR2ImageError(e.currentTarget, GAZI_LOGO_FILE)}
              className="h-8 w-8 shrink-0 rounded-full border border-white/15 bg-white/95 object-contain p-0.5 shadow-sm sm:h-10 sm:w-10"
            />
            <div className="min-w-0">
              <div
                className={`truncate text-[9.5px] font-bold tracking-wider uppercase sm:text-[11px] ${
                  darkMode ? 'text-amber-300' : 'text-[#F3D2AF]'
                }`}
              >
                Gazi Üniversitesi · Bilgisayar Müh.
              </div>
              <h1 className="font-nyt-headline truncate text-sm font-extrabold tracking-tight text-[#F8EADC] sm:text-xl">
                Kendi Ders Programını Tasarla
              </h1>
            </div>
          </div>

          {/* Right Utility Actions (Desktop visible; on mobile kept minimal & accessible via drawer) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => openGuideWithTab('midterms')}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                darkMode
                  ? 'border-sky-400/35 bg-sky-500/18 text-sky-100 hover:bg-sky-500/28'
                  : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
              }`}
            >
              <Calendar
                className={`h-3.5 w-3.5 ${
                  darkMode ? 'text-sky-300' : 'text-[#F3D2AF]'
                }`}
              />
              <span>Ara Sınav &amp; Akademik Takvim</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              title={darkMode ? 'Açık Temaya Geç' : 'Koyu Temaya Geç'}
              className={`hidden lg:inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                darkMode
                  ? 'border-amber-400/35 bg-amber-500/18 text-amber-100 hover:bg-amber-500/28'
                  : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
              }`}
            >
              {darkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" />
                  <span>Açık</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#F3D2AF]" />
                  <span>Koyu</span>
                </>
              )}
            </button>

            {/* Single Top-Right Fullscreen Toggle Button (toggles both ways + flips arrow direction) */}
            <button
              type="button"
              onClick={() =>
                setManualFullscreen((prev) =>
                  prev === null ? !isFullscreenMode : !prev
                )
              }
              title={
                isFullscreenMode ? 'Eski Haline Döndür' : 'Tam Ekran Büyüt'
              }
              aria-label={
                isFullscreenMode ? 'Eski Haline Döndür' : 'Tam Ekran Büyüt'
              }
              className={`inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border transition-all duration-300 ${
                isFullscreenMode
                  ? 'border-amber-400 bg-amber-400 text-zinc-950 shadow-sm'
                  : darkMode
                  ? 'border-emerald-400/35 bg-emerald-500/18 text-emerald-200 hover:bg-emerald-500/28'
                  : 'border-[#F3D2AF]/25 bg-[#0d3528] text-[#F8EADC] hover:border-[#F3D2AF]'
              }`}
            >
              <span
                className={`inline-flex transition-transform duration-300 ${
                  isFullscreenMode ? 'rotate-180' : 'rotate-0'
                }`}
              >
                {isFullscreenMode ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2
                    className={`h-4 w-4 ${
                      darkMode ? 'text-emerald-300' : 'text-[#F3D2AF]'
                    }`}
                  />
                )}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Interactive Swipe-Following Mobile Drawer (< lg) */}
      <SchedulerMobileDrawer
        {...sharedFilterProps}
        isOpen={mobileDrawerOpen}
        onOpen={() => setMobileDrawerOpen(true)}
        onClose={() => setMobileDrawerOpen(false)}
        enabled={
          !selectorOpen &&
          !isGuideOpen &&
          !sectionModalTarget &&
          !isFeedbackModalOpen
        }
        autoLandscapeFullscreen={autoLandscapeFullscreen}
        onToggleAutoLandscape={() => setAutoLandscapeFullscreen((v) => !v)}
        onOpenCourseSelector={onOpenCourseSelector}
        onOpenGuide={() => openGuideWithTab('midterms')}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
      />

      {/* Main Studio Body */}
      <div
        className={`relative z-10 mx-auto w-full flex-1 ${
          isFullscreenMode
            ? 'flex min-h-0 max-w-none flex-col px-2.5 pt-3.5 pb-2.5 sm:px-5 sm:pt-4 sm:pb-4'
            : 'max-w-[1460px] px-3 pt-4 pb-5 sm:px-6 sm:pt-6 sm:pb-7'
        }`}
      >
        <div
          className={
            isFullscreenMode
              ? 'flex min-h-0 flex-1 flex-col'
              : 'grid grid-cols-1 items-start gap-6 lg:grid-cols-[376px_1fr] xl:grid-cols-[412px_1fr]'
          }
        >
          {/* Widened Desktop Left Sidebar (visible on lg+, mobile uses slide-out drawer) */}
          {!isFullscreenMode && (
            <aside className="no-print hidden lg:block lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto lg:pr-1 sidebar-scroll">
              <SchedulerFilterPanelContent {...sharedFilterProps} />
            </aside>
          )}

          {/* Main Timetable Viewport */}
          <main
            className={
              isFullscreenMode
                ? 'flex min-h-0 min-w-0 flex-1 flex-col'
                : 'min-w-0 space-y-4 sm:space-y-5'
            }
          >
            {!currentSchedule ? (
              <div className={`rounded-2xl border p-8 sm:p-10 text-center ${surfacePanel}`}>
                <Calendar className="mx-auto h-10 w-10 text-amber-500 opacity-80" />
                <h2 className="mt-3 text-base sm:text-lg font-extrabold">
                  Seçilen Kısıtlara Uygun Program Bulunamadı
                </h2>
                <p className={`mx-auto mt-1.5 max-w-md text-xs leading-relaxed ${mutedText}`}>
                  Sol menüdeki boş gün kısıtlarından birini kaldırın, hoca seçimlerinizi genişletin veya filtreleri sıfırlayarak tüm kombinasyonları tekrar oluşturun.
                </p>
                <button
                  type="button"
                  onClick={handleGlobalReset}
                  className={`mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-extrabold transition-colors ${
                    darkMode
                      ? 'bg-rose-500 text-white hover:bg-rose-400'
                      : 'bg-[#09251C] text-[#F8EADC] hover:bg-[#103b2d]'
                  }`}
                >
                  <span>Tüm Filtreleri Sıfırla</span>
                </button>
              </div>
            ) : (
              <section
                className={
                  isFullscreenMode
                    ? `flex min-h-0 flex-1 flex-col overflow-visible rounded-2xl border p-2.5 sm:p-3.5 ${surfacePanel}`
                    : `rounded-2xl border p-3 sm:p-5 ${surfacePanel}`
                }
              >
                {/* Print Header */}
                <div className="hidden print:mb-4 print:block">
                  <h2 className="text-lg font-extrabold">
                    Gazi Üniversitesi Bilgisayar Mühendisliği — Haftalık Ders Programı
                  </h2>
                  <p className="text-xs text-zinc-600">
                    2026–2027 Güz · {currentSchedule.score.activeDays} Gün ·{' '}
                    {currentSchedule.score.totalHours} saat · Gün içi ara:{' '}
                    {currentSchedule.score.totalGap} dk
                  </p>
                </div>

                {/* Top 4-Cell Architectural Metric Strip (hidden in Fullscreen Mode to maximize schedule space) */}
                {!isFullscreenMode && (
                  <div
                    className={`no-print grid grid-cols-2 divide-y sm:grid-cols-4 sm:divide-x sm:divide-y-0 rounded-xl border ${
                      darkMode
                        ? 'divide-white/10 border-white/12 bg-white/[0.04]'
                        : 'divide-[#09251C]/10 border-[#09251C]/12 bg-[#FAF6F0]'
                    }`}
                  >
                    <div className="p-2.5 sm:p-3.5">
                      <div className="font-mono text-base sm:text-xl font-extrabold tabular-nums">
                        {customSchedule ? 1 : filteredSchedules.length}
                      </div>
                      <div className={`text-[10.5px] sm:text-[11px] font-semibold ${mutedText}`}>
                        Tekil Alternatif
                      </div>
                    </div>
                    <div className="p-2.5 sm:p-3.5">
                      <div className="font-mono text-base sm:text-xl font-extrabold tabular-nums">
                        {currentSchedule.score.activeDays} Gün
                      </div>
                      <div className={`text-[10.5px] sm:text-[11px] font-semibold ${mutedText}`}>
                        Yüz Yüze Aktif Gün
                      </div>
                    </div>
                    <div className="p-2.5 sm:p-3.5">
                      <div className="font-mono text-base sm:text-xl font-extrabold tabular-nums">
                        {currentSchedule.score.totalGap} dk
                      </div>
                      <div className={`text-[10.5px] sm:text-[11px] font-semibold ${mutedText}`}>
                        Gün İçi Toplam Ara
                      </div>
                    </div>
                    <div className="p-2.5 sm:p-3.5">
                      <div className="font-mono text-base sm:text-xl font-extrabold tabular-nums">
                        {currentSchedule.score.totalHours} sa
                      </div>
                      <div className={`text-[10.5px] sm:text-[11px] font-semibold ${mutedText}`}>
                        Haftalık Yük ({totalAkts} AKTS)
                      </div>
                    </div>
                  </div>
                )}

                {/* Pagination + Primary Actions Bar */}
                <div
                  className={`no-print flex flex-wrap items-center justify-between gap-2 ${
                    isFullscreenMode ? 'mb-2.5 shrink-0 sm:mb-3' : 'mt-3 sm:mt-4'
                  }`}
                >
                  {!customSchedule ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={currentIndex <= 0}
                        onClick={() => setCurrentIndex(0)}
                        title="İlk Program"
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border disabled:opacity-30 ${
                          darkMode
                            ? 'border-white/15 bg-white/[0.06] hover:border-white/35'
                            : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                        }`}
                      >
                        <ChevronsLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={currentIndex <= 0}
                        onClick={() =>
                          setCurrentIndex((i) => Math.max(0, i - 1))
                        }
                        title="Önceki Program (Sol Ok)"
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border disabled:opacity-30 ${
                          darkMode
                            ? 'border-white/15 bg-white/[0.06] hover:border-white/35'
                            : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                        }`}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-1 px-1 text-xs font-bold">
                        <span className="hidden sm:inline">Program</span>
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label="Program Numarası"
                          value={pageInputValue}
                          onChange={handlePageInputChange}
                          onBlur={handlePageInputBlur}
                          className={`h-8 sm:h-9 w-12 sm:w-14 rounded-lg border text-center font-mono text-xs font-extrabold tabular-nums outline-none ${
                            darkMode
                              ? 'border-white/15 bg-black/30 text-zinc-100 focus:border-amber-400'
                              : 'border-[#09251C]/18 bg-white text-[#09251C] focus:border-[#09251C]'
                          }`}
                        />
                        <span className="font-mono text-xs opacity-65 tabular-nums">
                          / {filteredSchedules.length}
                        </span>
                      </div>

                      <button
                        type="button"
                        disabled={currentIndex >= filteredSchedules.length - 1}
                        onClick={() =>
                          setCurrentIndex((i) =>
                            Math.min(filteredSchedules.length - 1, i + 1)
                          )
                        }
                        title="Sonraki Program (Sağ Ok)"
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border disabled:opacity-30 ${
                          darkMode
                            ? 'border-white/15 bg-white/[0.06] hover:border-white/35'
                            : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                        }`}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        disabled={currentIndex >= filteredSchedules.length - 1}
                        onClick={() =>
                          setCurrentIndex(filteredSchedules.length - 1)
                        }
                        title="Son Program"
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg border disabled:opacity-30 ${
                          darkMode
                            ? 'border-white/15 bg-white/[0.06] hover:border-white/35'
                            : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                        }`}
                      >
                        <ChevronsRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`flex flex-wrap items-center gap-2 rounded-lg border px-2.5 py-1 text-xs font-bold ${
                        darkMode
                          ? 'border-amber-500/40 bg-amber-950/30 text-amber-200'
                          : 'border-amber-300 bg-amber-50/90 text-amber-950'
                      }`}
                    >
                      <span>
                        {customSchedule.isSavedHydrated
                          ? `Kayıtlı #${
                              (customSchedule.originalIndex ?? 0) + 1
                            }`
                          : 'Özel Seçim'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setCustomSchedule(null)}
                        className="underline hover:opacity-80"
                      >
                        Otomatik Liste
                      </button>
                    </div>
                  )}

                  {/* Deduplicated Compact Action Toolbar */}
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {isFullscreenMode && (
                      <span className="hidden sm:inline font-mono text-[11px] font-bold opacity-75 tabular-nums">
                        {currentSchedule.score.activeDays} Gün ·{' '}
                        {currentSchedule.score.totalGap} dk ara
                      </span>
                    )}

                    {!isFullscreenMode && (
                      <span
                        className={`hidden sm:inline rounded-md border px-2.5 py-1 text-xs font-extrabold ${
                          currentSchedule.score.compactnessClass === 'good'
                            ? darkMode
                              ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
                              : 'border-emerald-600/30 bg-emerald-50/90 text-emerald-900'
                            : currentSchedule.score.compactnessClass === 'fair'
                            ? darkMode
                              ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                              : 'border-amber-300 bg-amber-50 text-amber-800'
                            : darkMode
                            ? 'border-red-500/40 bg-red-500/15 text-red-300'
                            : 'border-red-300 bg-red-50 text-red-800'
                        }`}
                      >
                        {currentSchedule.score.compactnessBadge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={handleToggleBookmark}
                      title="Favorilere Kaydet"
                      className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 text-xs font-bold transition-colors ${
                        isCurrentSaved
                          ? darkMode
                            ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                            : 'border-[#A55704] bg-[#F8EADC] text-[#7C3F02]'
                          : darkMode
                          ? 'border-amber-400/35 bg-amber-500/12 text-amber-200 hover:border-amber-400 hover:bg-amber-500/22'
                          : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${
                          isCurrentSaved ? 'fill-current' : ''
                        }`}
                      />
                      <span className="hidden sm:inline">
                        {isCurrentSaved ? 'Kaydedildi' : 'Kaydet'}
                      </span>
                    </button>

                    {/* Export Menu */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsExportOpen((v) => !v);
                        }}
                        className={`inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg px-2.5 sm:px-3.5 text-xs font-bold transition-colors ${
                          darkMode
                            ? 'bg-gradient-to-b from-emerald-500 to-emerald-600 text-white shadow-sm hover:from-emerald-400 hover:to-emerald-500'
                            : 'bg-[#09251C] text-[#F8EADC] hover:bg-[#103b2d]'
                        }`}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Dışa Aktar</span>
                        <ChevronDown className="h-3.5 w-3.5" />
                      </button>

                      {isExportOpen && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className={`absolute right-0 z-50 mt-2 w-60 rounded-2xl border p-1.5 backdrop-blur-2xl shadow-2xl ${
                            darkMode
                              ? 'border-white/15 bg-[#1C1D22]/92 text-zinc-100'
                              : 'border-white/90 bg-white/92 text-zinc-900 ring-1 ring-zinc-900/[0.08]'
                          }`}
                        >
                          {[
                            {
                              id: 'pdf' as const,
                              label: 'Yazdır / PDF Kaydet',
                              sub: 'A4 Temiz Baskı',
                              icon: Printer,
                            },
                            {
                              id: 'excel' as const,
                              label: 'Excel Tablosu (.xls)',
                              sub: 'Renkli Matris + Detay',
                              icon: FileSpreadsheet,
                            },
                            {
                              id: 'csv' as const,
                              label: 'CSV Dosyası (.csv)',
                              sub: 'Salt Veri',
                              icon: FileText,
                            },
                            {
                              id: 'png' as const,
                              label: 'PNG Görseli İndir',
                              sub: '2x Yüksek Kalite',
                              icon: Layers,
                            },
                            {
                              id: 'jpeg' as const,
                              label: 'JPEG Görseli İndir',
                              sub: 'Paylaşım Formatı',
                              icon: Layers,
                            },
                            {
                              id: 'ics' as const,
                              label: 'Takvime Aktar (.ics)',
                              sub: 'Google / Apple Takvim',
                              icon: CalendarPlus,
                            },
                          ].map((opt) => {
                            const Icon = opt.icon;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => handleExport(opt.id)}
                                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors ${
                                  darkMode
                                    ? 'hover:bg-white/10'
                                    : 'hover:bg-zinc-900/[0.06]'
                                }`}
                              >
                                <Icon className="h-4 w-4 shrink-0 text-amber-500" />
                                <div className="min-w-0 flex-1">
                                  <div className="font-bold">{opt.label}</div>
                                  <div className="text-[10.5px] opacity-65">
                                    {opt.sub}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Compactness Progress Bar & View Options */}
                {!isFullscreenMode && (
                  <div className="no-print mt-3 mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-[180px] flex-1 items-center gap-3">
                      <div
                        className={`h-2 flex-1 overflow-hidden rounded-full ${
                          darkMode ? 'bg-white/10' : 'bg-[#09251C]/10'
                        }`}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            currentSchedule.score.compactnessClass === 'good'
                              ? darkMode
                                ? 'bg-emerald-400'
                                : 'bg-[#09251C]'
                              : currentSchedule.score.compactnessClass === 'fair'
                              ? 'bg-amber-500'
                              : 'bg-red-600'
                          }`}
                          style={{
                            width: `${Math.max(
                              6,
                              Math.min(
                                100,
                                100 - currentSchedule.score.totalGap / 3
                              )
                            )}%`,
                          }}
                        />
                      </div>
                      <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums opacity-75">
                        Ort. {currentSchedule.score.avgGapPerDay} dk ara
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold opacity-80 md:hidden">
                        <input
                          type="checkbox"
                          checked={fitToScreen}
                          onChange={() => setFitToScreen((v) => !v)}
                          className="h-3.5 w-3.5 accent-[#B45309]"
                        />
                        <span>Ekrana sığdır</span>
                      </label>

                      <label className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold opacity-80">
                        <input
                          type="checkbox"
                          checked={showAllWeekdays}
                          onChange={() => setShowAllWeekdays((v) => !v)}
                          className="h-3.5 w-3.5 accent-[#B45309]"
                        />
                        <span>Boş gün sütunu</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Weekly Schedule Table */}
                {renderScheduleTable(isFullscreenMode)}

                {/* Selected Section Combinations Strip */}
                {!isFullscreenMode && (
                  <div className="no-print mt-4">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs font-extrabold">
                        Seçili Şube Kombinasyonları{' '}
                        <span className={`font-normal ${mutedText}`}>
                          (Değiştirmek için derse dokunun)
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {currentSchedule.selections.map((sel, idx) => {
                        const compLabel =
                          sel.component === 'lab'
                            ? ' Lab'
                            : sel.component === 'theory' &&
                              courseData.courses.find(
                                (c) => c.code === sel.courseCode
                              )?.type === 'departmental'
                            ? ' Teori'
                            : '';
                        const altInfo =
                          sel.hasAlternative && sel.allSections.length > 1
                            ? ` (Alt: ${sel.allSections
                                .map((a) => `Ş.${a.section}`)
                                .join(', ')})`
                            : '';
                        return (
                          <button
                            key={`${sel.unitId}-${idx}`}
                            type="button"
                            onClick={() =>
                              setSectionModalTarget({
                                courseCode: sel.courseCode,
                                component: sel.component,
                                currentSection: sel.section,
                              })
                            }
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-colors ${
                              darkMode
                                ? 'border-white/12 bg-white/[0.05] text-zinc-200 hover:border-white/35 hover:bg-white/[0.1]'
                                : 'border-zinc-900/12 bg-white/75 text-zinc-900 hover:border-zinc-900/35 hover:bg-white'
                            }`}
                          >
                            <span>
                              {sel.courseCode}
                              {compLabel} → Ş.{sel.section}
                              {altInfo}
                            </span>
                            <ArrowLeftRight className="h-3 w-3 opacity-60" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Saved Alternatives Panel ("Alternatiflerim") */}
            {!isFullscreenMode && savedSchedules.length > 0 && (
              <section
                className={`no-print rounded-2xl border p-4 sm:p-5 ${surfacePanel}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bookmark className="h-4 w-4 fill-amber-500 text-amber-500" />
                    <h2 className="text-sm font-extrabold">Alternatiflerim</h2>
                  </div>
                  <span className="font-mono text-xs font-bold opacity-70 tabular-nums">
                    {savedSchedules.length} Kayıtlı
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                  {savedSchedules.map((saved, idx) => (
                    <div
                      key={`${saved.savedAt}-${idx}`}
                      className={`group flex items-start justify-between gap-2 rounded-xl border p-3.5 transition-colors ${subtleSurface} ${
                        darkMode
                          ? 'hover:border-white/30'
                          : 'hover:border-zinc-900/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleLoadSavedSchedule(saved)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="text-xs font-extrabold">
                          Program #{saved.originalIndex + 1}
                        </div>
                        <div
                          className={`mt-1 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] tabular-nums ${mutedText}`}
                        >
                          <span>{saved.score.activeDays} Gün</span>
                          <span>{saved.score.totalGap} dk ara</span>
                          <span>{saved.score.totalHours} sa</span>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSavedSchedules((prev) =>
                            prev.filter((_, i) => i !== idx)
                          );
                          showToast('Kayıt kaldırıldı.', 'info');
                        }}
                        aria-label="Kaydı sil"
                        className="rounded p-1 opacity-50 hover:bg-red-500/15 hover:text-red-500 hover:opacity-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Unified Main Screen Hub: Günün Yemeği (Mediko) + Akademik Takvim */}
            {!isFullscreenMode && (
              <DailyMenuAndCalendarHub
                darkMode={darkMode}
                menuData={menuData}
                isMenuLoading={isMenuLoading}
                onRefreshMenu={() => loadDailyMenu(true)}
                onOpenFullCalendar={() => openGuideWithTab('calendar')}
              />
            )}

            {/* Useful Links (Gazi Blue) + Compact Reaction & Feedback Card */}
            {!isFullscreenMode && (
              <div className="no-print grid grid-cols-1 gap-4 xl:grid-cols-12">
                {/* Useful Links Panel — Gazi University Blue Theme */}
                <section
                  className={`rounded-2xl border p-4 sm:p-5 xl:col-span-7 ${
                    darkMode
                      ? 'border-sky-400/25 bg-[#0D1E36]/75 text-sky-50 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_14px_38px_-14px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(125,211,252,0.14)]'
                      : 'border-[#1E4F8A]/20 bg-white text-[#09251C] shadow-xs'
                  }`}
                >
                  <div
                    className={`flex items-center justify-between gap-2 border-b pb-3 ${
                      darkMode ? 'border-sky-400/20' : 'border-[#1E4F8A]/15'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          darkMode
                            ? 'border border-sky-400/30 bg-[#1E5AA8]/35 text-sky-300'
                            : 'bg-[#1E4F8A] text-white'
                        }`}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </span>
                      <h2
                        className={`text-sm font-extrabold ${
                          darkMode ? 'text-sky-50' : 'text-[#0F2D52]'
                        }`}
                      >
                        Faydalı Linkler
                      </h2>
                    </div>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        darkMode ? 'text-sky-300' : 'text-[#1E4F8A]'
                      }`}
                    >
                      {GAZI_USEFUL_LINKS.length} Portal
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {GAZI_USEFUL_LINKS.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors ${
                          darkMode
                            ? 'border-sky-400/25 bg-[#122B4D]/70 text-sky-50 hover:border-sky-300/60 hover:bg-[#193B68]/85'
                            : 'border-[#1E4F8A]/20 bg-[#EEF4FB] text-[#0F2D52] hover:border-[#1E4F8A]/55 hover:bg-[#E1ECFA]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="truncate text-xs font-extrabold">
                            {link.title}
                          </div>
                          <div
                            className={`truncate text-[10.5px] ${
                              darkMode ? 'text-sky-200/75' : 'text-[#1E4F8A]/80'
                            }`}
                          >
                            {link.subtitle}
                          </div>
                        </div>
                        <ExternalLink
                          className={`h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            darkMode
                              ? 'text-sky-300/75 group-hover:text-sky-200'
                              : 'text-[#1E4F8A]/70 group-hover:text-[#1E4F8A]'
                          }`}
                        />
                      </a>
                    ))}
                  </div>
                </section>

                {/* Compact, Symmetrical Geometric Reaction & Feedback Card */}
                <section
                  className={`flex flex-col justify-between rounded-2xl border p-4 sm:p-5 xl:col-span-5 ${surfacePanel}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b pb-3 border-current/10">
                      <div className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-[#A55704]"
                        />
                        <span className="text-sm font-extrabold">
                          Bu araç nasıldı?
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openMailComposer('feedback')}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors ${
                          darkMode
                            ? 'border-amber-400/35 bg-amber-500/15 text-amber-200 hover:border-amber-400 hover:bg-amber-500/25'
                            : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                        }`}
                      >
                        <Mail className="h-3 w-3 text-[#A55704]" />
                        <span>Görüş &amp; Not Ekle</span>
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {[
                        {
                          key: 'liked' as const,
                          label: 'Beğendim',
                          Icon: ThumbsUp,
                          badgeShape: 'rounded-full',
                        },
                        {
                          key: 'helpful' as const,
                          label: 'Faydalı',
                          Icon: Lightbulb,
                          badgeShape: 'rounded-[5px] rotate-45',
                          iconClass: '-rotate-45',
                        },
                        {
                          key: 'improve' as const,
                          label: 'Geliştir',
                          Icon: ThumbsDown,
                          badgeShape: 'rounded-lg',
                        },
                      ].map(({ key, label, Icon, badgeShape, iconClass }) => {
                        const active = activeReaction === key;
                        const lockedOut = Boolean(activeReaction) && !active;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleReactionClick(key)}
                            aria-pressed={active}
                            className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-3 text-center transition-all ${
                              active
                                ? darkMode
                                  ? 'border-amber-400/70 bg-amber-500/25 text-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                                  : 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                                : darkMode
                                ? `border-white/10 bg-white/[0.05] text-zinc-300 ${
                                    lockedOut
                                      ? 'cursor-default opacity-60'
                                      : 'hover:border-white/25'
                                  }`
                                : `border-[#09251C]/12 bg-[#FAF6F0] text-[#09251C] ${
                                    lockedOut
                                      ? 'cursor-default opacity-60'
                                      : 'hover:border-[#09251C]/35 hover:bg-[#F5ECE0]'
                                  }`
                            }`}
                          >
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center ${badgeShape} ${
                                active
                                  ? darkMode
                                    ? 'bg-amber-400/25 text-amber-200'
                                    : 'bg-white/15 text-[#F3D2AF]'
                                  : darkMode
                                  ? 'bg-white/10'
                                  : 'bg-white shadow-2xs'
                              }`}
                            >
                              <Icon className={`h-3.5 w-3.5 ${iconClass || ''}`} />
                            </span>
                            <span className="text-[11px] font-bold leading-none">
                              {label}
                            </span>
                            <span className="font-mono text-[10.5px] font-extrabold leading-none tabular-nums opacity-75">
                              {reactionCounts[key]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className={`mt-3 text-[11px] leading-relaxed ${mutedText}`}>
                    Eksik şube, hatalı saat veya yeni özellik önerilerinizi sağ üstteki not butonundan doğrudan iletebilirsiniz.
                  </p>
                </section>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Live Anchor-Tracking Block Inspector Popover */}
      {activeBlock && (
        <div
          ref={popoverBoxRef}
          onClick={(e) => e.stopPropagation()}
          style={{
            left: `${popoverCoords.left}px`,
            top: `${popoverCoords.top}px`,
          }}
          className={`no-print fixed z-[65] w-[min(340px,calc(100vw-20px))] rounded-2xl border p-4 shadow-2xl ${
            darkMode
              ? 'border-white/15 bg-[#1C1D22]/88 text-zinc-100 backdrop-blur-2xl backdrop-saturate-150'
              : 'border-[#09251C]/15 bg-white text-[#09251C]'
          }`}
        >
          <div className="flex items-start justify-between gap-2 border-b pb-2.5 border-current/10">
            <div>
              <div className="font-mono text-sm font-extrabold">
                {activeBlock.courseCode} (
                {activeBlock.component === 'lab' ? 'Laboratuvar' : 'Teori'})
              </div>
              <div className={`text-xs ${mutedText}`}>
                {activeBlock.courseName}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveBlock(null);
                popoverAnchorElRef.current = null;
              }}
              aria-label="Kapat"
              className="rounded p-1 opacity-60 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-3 space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="font-semibold">
                {activeBlock.instructor || 'Belirtilmedi'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="font-mono font-bold">
                Şube {activeBlock.sectionNum}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="font-mono font-semibold">
                {activeBlock.room || 'Belirtilmedi'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-amber-500" />
              <span className="font-mono font-semibold tabular-nums">
                {activeBlock.day} {activeBlock.start}–{activeBlock.end}
              </span>
            </div>

            {(() => {
              const midterm = FIRST_YEAR_MIDTERM_DATES.find(
                (m) => m.courseCode === activeBlock.courseCode
              );
              if (!midterm) return null;
              return (
                <div
                  className={`mt-2 rounded-lg border px-2.5 py-2 text-[11px] ${subtleSurface}`}
                >
                  <span className="font-bold">2026 Güz Vizesi: </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {midterm.date} · {midterm.time}
                  </span>
                </div>
              );
            })()}
          </div>

          {activeBlock.hasAlternative &&
            activeBlock.allSections &&
            activeBlock.allSections.length > 1 && (
              <div
                className={`mt-3 rounded-lg border p-2.5 text-[11px] ${
                  darkMode
                    ? 'border-amber-500/35 bg-amber-950/25 text-amber-200'
                    : 'border-amber-300 bg-amber-50 text-amber-950'
                }`}
              >
                <div className="font-extrabold">
                  Aynı saatteki alternatif şubeler:
                </div>
                <ul className="mt-1 space-y-0.5">
                  {activeBlock.allSections.map((alt) => (
                    <li key={alt.section}>
                      Ş.{alt.section}: {alt.instructor}{' '}
                      {alt.room ? `(${alt.room})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}

          <button
            type="button"
            onClick={() => {
              const b = activeBlock;
              setActiveBlock(null);
              popoverAnchorElRef.current = null;
              setSectionModalTarget({
                courseCode: b.courseCode,
                component: b.component,
                currentSection: b.sectionNum,
              });
            }}
            className={`mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-extrabold transition-colors ${
              darkMode
                ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400'
                : 'bg-[#09251C] text-[#F8EADC] hover:bg-[#103b2d]'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            <span>Tüm Şubeleri Gör &amp; Değiştir</span>
          </button>
        </div>
      )}

      {/* Instant Email Composer Modal (Feedback & Curriculum Data + Device File Upload) */}
      {isFeedbackModalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-zinc-950/65 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => !isSendingFeedback && setIsFeedbackModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl border p-4 sm:p-5 shadow-2xl ${
              darkMode
                ? 'border-white/15 bg-[#18191E]/92 text-zinc-100 backdrop-blur-2xl'
                : 'border-[#09251C]/15 bg-[#FAF6F0] text-[#09251C]'
            }`}
          >
            <div className="flex items-center justify-between border-b pb-3 border-current/10">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#A55704]" />
                <h3 className="text-sm font-extrabold">
                  Görüş, Öneri ve Geri Bildirim
                </h3>
              </div>
              <button
                type="button"
                disabled={isSendingFeedback}
                onClick={() => setIsFeedbackModalOpen(false)}
                aria-label="Kapat"
                className="opacity-65 hover:opacity-100 disabled:opacity-30"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Mode Switcher */}
            <div
              className={`mt-3 grid grid-cols-2 gap-1.5 rounded-lg border p-1 text-[11px] font-bold ${
                darkMode
                  ? 'border-white/10 bg-black/25'
                  : 'border-[#09251C]/15 bg-[#F5ECE0]'
              }`}
            >
              <button
                type="button"
                onClick={() => setMailComposerMode('curriculum')}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  mailComposerMode === 'curriculum'
                    ? darkMode
                      ? 'bg-sky-500 text-zinc-950'
                      : 'bg-[#09251C] text-[#F8EADC]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Ders &amp; Hoca Verisi
              </button>
              <button
                type="button"
                onClick={() => setMailComposerMode('feedback')}
                className={`rounded-md px-2.5 py-1.5 transition-colors ${
                  mailComposerMode === 'feedback'
                    ? darkMode
                      ? 'bg-amber-500 text-zinc-950'
                      : 'bg-[#09251C] text-[#F8EADC]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                Görüş &amp; Öneri
              </button>
            </div>

            <p className={`mt-3 text-xs leading-relaxed ${mutedText}`}>
              {mailComposerMode === 'curriculum'
                ? 'Eksik ders, şube veya hoca bilgisini dosya ya da notla iletin.'
                : 'Hata, kırık link veya yeni özellik önerinizi yazın.'}
            </p>

            {mailComposerMode === 'curriculum' && (
              <input
                type="text"
                value={mailDepartmentInfo}
                onChange={(e) => setMailDepartmentInfo(e.target.value)}
                placeholder="Bölüm ve Sınıf (örn: Bilgisayar Müh. · 2. Sınıf Güz)"
                className={`mt-3 w-full rounded-lg border px-3 py-2 text-xs outline-none ${
                  darkMode
                    ? 'border-white/15 bg-black/25 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400'
                    : 'border-[#09251C]/18 bg-white text-[#09251C] placeholder:text-slate-500 focus:border-[#09251C]'
                }`}
              />
            )}

            <input
              type="text"
              required
              aria-required="true"
              value={feedbackSender}
              onChange={(e) => setFeedbackSender(e.target.value)}
              placeholder="Adınız veya e-posta"
              className={`mt-2.5 w-full rounded-lg border px-3 py-2 text-xs outline-none ${
                darkMode
                  ? 'border-white/15 bg-black/25 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400'
                  : 'border-[#09251C]/18 bg-white text-[#09251C] placeholder:text-slate-500 focus:border-[#09251C]'
              }`}
            />

            {/* One-Click Multi-Select Topic Chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {FEEDBACK_TOPICS.map((topic) => {
                const isSelected = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleFeedbackTopic(topic)}
                    className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                      isSelected
                        ? darkMode
                          ? 'border-amber-400 bg-amber-500/25 text-amber-200'
                          : 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                        : darkMode
                        ? 'border-white/15 bg-white/[0.06] text-zinc-300 hover:border-amber-400/50 hover:text-amber-200'
                        : 'border-[#09251C]/18 bg-white text-[#09251C] hover:border-[#A55704]/60 hover:bg-[#F5ECE0]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <textarea
              rows={4}
              value={feedbackNote}
              onChange={(e) => setFeedbackNote(e.target.value)}
              placeholder="Mesajınızı buraya yazın..."
              className={`mt-2.5 w-full rounded-lg border p-3 text-xs outline-none ${
                darkMode
                  ? 'border-white/15 bg-black/25 text-zinc-100 placeholder:text-zinc-500 focus:border-amber-400'
                  : 'border-[#09251C]/18 bg-white text-[#09251C] placeholder:text-slate-500 focus:border-[#09251C]'
              }`}
            />

            {/* Device File Upload Panel (Only on Ders & Hoca Verisi tab) */}
            {mailComposerMode === 'curriculum' && (
              <div className="mt-3">
                <input
                  ref={mailFileInputRef}
                  type="file"
                  multiple
                  accept=".pdf,.xlsx,.xls,.csv,.json,.txt,.doc,.docx,image/*"
                  className="hidden"
                  onChange={(e) => {
                    handleAttachFiles(e.target.files);
                    e.target.value = '';
                  }}
                />

                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => mailFileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      mailFileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragActive(true);
                  }}
                  onDragLeave={() => setIsDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragActive(false);
                    handleAttachFiles(e.dataTransfer.files);
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-4 text-center transition-colors ${
                    isDragActive
                      ? 'border-amber-400 bg-amber-500/15'
                      : darkMode
                      ? 'border-white/15 bg-white/[0.04] hover:border-amber-400/60'
                      : 'border-[#09251C]/20 bg-white hover:border-[#A55704]'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full ${
                      darkMode
                        ? 'bg-amber-500/15 text-amber-400'
                        : 'bg-[#F8EADC] text-[#A55704]'
                    }`}
                  >
                    <Upload className="h-4 w-4" />
                  </div>
                  <div className="mt-2 text-xs font-extrabold">
                    Dosya yükle veya sürükle bırak
                  </div>
                  <div className={`mt-0.5 text-[11px] ${mutedText}`}>
                    PDF, Excel, CSV veya görsel (en fazla 5 dosya, toplam 8 MB)
                  </div>
                </div>

                {attachedFiles.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {attachedFiles.map((file, idx) => (
                      <li
                        key={`${file.name}-${file.size}-${idx}`}
                        className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${
                          darkMode
                            ? 'border-white/12 bg-white/[0.05] text-zinc-200'
                            : 'border-[#09251C]/15 bg-white text-[#09251C]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <Paperclip className="h-3.5 w-3.5 shrink-0 text-[#A55704]" />
                          <span className="truncate font-semibold">
                            {file.name}
                          </span>
                          <span className="shrink-0 font-mono text-[10.5px] opacity-65 tabular-nums">
                            ({formatFileSize(file.size)})
                          </span>
                        </div>
                        <button
                          type="button"
                          disabled={isSendingFeedback}
                          onClick={() =>
                            setAttachedFiles((prev) =>
                              prev.filter((_, i) => i !== idx)
                            )
                          }
                          aria-label={`${file.name} dosyasını kaldır`}
                          className="rounded p-1 opacity-60 hover:bg-red-500/15 hover:text-red-500 hover:opacity-100"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                disabled={isSendingFeedback}
                onClick={() => setIsFeedbackModalOpen(false)}
                className={`rounded-lg border px-4 py-2 text-xs font-bold disabled:opacity-40 ${
                  darkMode
                    ? 'border-white/15 bg-white/10 text-zinc-300'
                    : 'border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#F5ECE0]'
                }`}
              >
                Kapat
              </button>
              <button
                type="button"
                disabled={
                  !feedbackSender.trim() ||
                  (!feedbackNote.trim() &&
                    selectedTopics.length === 0 &&
                    !(
                      mailComposerMode === 'curriculum' &&
                      (mailDepartmentInfo.trim() || attachedFiles.length > 0)
                    )) ||
                  isSendingFeedback
                }
                onClick={handleSendFeedbackEmail}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-extrabold disabled:opacity-40 ${
                  darkMode
                    ? 'bg-emerald-500 text-zinc-950 hover:bg-emerald-400'
                    : 'bg-[#09251C] text-[#F8EADC] hover:bg-[#103b2d]'
                }`}
              >
                {isSendingFeedback ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>Gönderiliyor...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-3.5 w-3.5" />
                    <span>Mail Gönder</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals & Drawers */}
      <SchedulerSectionModal
        open={Boolean(sectionModalTarget)}
        modalData={sectionModalTarget}
        courseData={courseData}
        currentSchedule={currentSchedule}
        darkMode={darkMode}
        onClose={() => setSectionModalTarget(null)}
        onApplySection={(code, comp, sec) =>
          handleApplyManualSection(code, comp, sec)
        }
      />

      <SchedulerAcademicGuideModal
        open={isGuideOpen}
        darkMode={darkMode}
        courses={courseData.courses}
        initialTab={guideInitialTab}
        onClose={() => setIsGuideOpen(false)}
      />

      {!isFullscreenMode && (
        <SchedulerAssistantDrawer
          open={isAssistantOpen}
          darkMode={darkMode}
          bottomOffsetPx={assistantBottomPx}
          onToggle={() => setIsAssistantOpen((v) => !v)}
          onExecuteCommand={handleExecuteAssistantCommand}
        />
      )}

      {!isFullscreenMode && (
        <footer ref={footerRef} className="relative z-10 mt-auto">
          <SehaFooter
            variant={darkMode ? 'glass-dark' : 'light'}
            backdropImageUrl={darkMode ? GAZI_CAMPUS_PHOTO_URL : undefined}
          />
        </footer>
      )}
    </div>
  );
};
