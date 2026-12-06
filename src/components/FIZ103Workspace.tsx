import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  Atom,
  Award,
  BookOpenCheck,
  ChevronRight,
  FileText,
  Flag,
  Languages,
  Printer,
} from 'lucide-react';
import { FIZ103_MODULES, SERWAY_PDF_LABEL } from '../data/fiz103Modules';
import {
  bt,
  Fiz103Lang,
  FIZ103StudySet,
  FIZ103SubTab,
  FIZ103TopMode,
} from '../types/fiz103';
import { FIZ103InteractiveLabs } from './FIZ103InteractiveLabs';
import { FIZ103PastMidtermSolver } from './FIZ103PastMidtermSolver';
import { FIZ103StudyQuestionsView } from './FIZ103StudyQuestionsView';
import { FIZ103AllSlidesView, FIZ103ModuleSlideReader } from './FIZ103LectureReader';
import {
  FIZ103AllA4View,
  FIZ103HapCards,
  FIZ103QuickQuiz,
  FIZ103WeekA4View,
} from './FIZ103HapAndQuizAndA4';
import { FIZ103SlidePeekModal, FIZ103SlidePeekTarget } from './FIZ103SlidePeekModal';
import { ScrollToTopButton, SehaFooter } from './SiteFooterAndScrollTop';
import { YoutubeLogoIcon } from './YoutubeVideoLink';
import { FIZ103VideoPlaylistView } from './FIZ103VideoPlaylistView';
import { SidebarTopicSearch } from './SidebarTopicSearch';
import {
  DrawerModuleGroup,
  DrawerTopNavItem,
  MenuToRightArrowButton,
  MobileCourseDrawer,
  useMobileLeftDrawerSwipe,
} from './MobileCourseDrawer';
import { SearchNavigationTarget } from '../utils/topicSearch';
import { trackClarityEvent, trackClarityTag } from '../utils/analytics';
import { ModuleEdgeNav } from './SwipeDeckPrimitives';
import { WeeklyProgressProvider } from '../utils/weeklyProgress';
import { WeeklyProgressBar } from './WeeklyProgressBar';

interface FIZ103WorkspaceProps {
  onOpenCourseSelector: () => void;
  pendingSearchNav?: SearchNavigationTarget | null;
  onConsumeSearchNav?: () => void;
  onCrossCourseNavigate?: (target: SearchNavigationTarget) => void;
  selectorOpen?: boolean;
}

const FIZ103_TOP_MODE_LABELS: Record<FIZ103TopMode, { tr: string; en: string }> = {
  learn: { tr: 'Konu Anlatımı', en: 'Modules' },
  midterms: { tr: 'Çıkmış Vizeler', en: 'Past Midterms' },
  'study-questions': { tr: 'Klasik Çalışma Soruları', en: 'Classical Study Sets' },
  slides: { tr: 'Serway Kitabı (PDF)', en: 'Serway Textbook (PDF)' },
  a4: { tr: 'A4 Özetler', en: 'A4 Sheets' },
  videos: { tr: 'Video Dersler', en: 'Video Lectures' },
};

const FIZ103_SUBTAB_LABELS: Record<FIZ103SubTab, { tr: string; en: string }> = {
  interactive: { tr: 'İnteraktif Konu Anlatımı', en: 'Interactive Lab' },
  hap: { tr: 'Hap Bilgiler', en: 'Key Insights' },
  quiz: { tr: 'Hızlı Soru Çöz', en: 'Practice Quiz' },
  a4: { tr: 'A4 Özet', en: 'A4 Summary' },
  slides: { tr: 'Serway PDF', en: 'Serway PDF' },
};

const LAST_MODULE_STORAGE_KEY = 'fiz103_last_module_v1';
const LANG_STORAGE_KEY = 'fiz103_lang_v1';

export const FIZ103Workspace: React.FC<FIZ103WorkspaceProps> = ({
  onOpenCourseSelector,
  pendingSearchNav,
  onConsumeSearchNav,
  onCrossCourseNavigate,
  selectorOpen = false,
}) => {
  const [lang, setLang] = useState<Fiz103Lang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'tr') return saved;
    } catch {
      // ignore storage errors
    }
    return 'tr';
  });
  const isEn = lang === 'en';

  const [topMode, setTopMode] = useState<FIZ103TopMode>('learn');
  const [mobileScreen, setMobileScreen] = useState<'home' | 'content'>('home');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(56);

  const [moduleId, setModuleId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_MODULE_STORAGE_KEY);
      if (saved && FIZ103_MODULES.some((m) => m.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'f1';
  });

  const [subTab, setSubTab] = useState<FIZ103SubTab>('interactive');
  const [slideIdx, setSlideIdx] = useState<number>(0);

  const [allSlidesModuleId, setAllSlidesModuleId] = useState<string>('f1');
  const [allSlidesIdx, setAllSlidesIdx] = useState<number>(0);
  const [directPdfPage, setDirectPdfPage] = useState<number | undefined>(undefined);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [peekSlide, setPeekSlide] = useState<FIZ103SlidePeekTarget | null>(null);
  const [studySetId, setStudySetId] = useState<FIZ103StudySet['id'] | undefined>(undefined);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    const updateHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(Math.max(48, Math.round(headerRef.current.getBoundingClientRect().height)));
      }
    };
    updateHeight();
    window.addEventListener('resize', updateHeight);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && headerRef.current) {
      ro = new ResizeObserver(updateHeight);
      ro.observe(headerRef.current);
    }
    return () => {
      window.removeEventListener('resize', updateHeight);
      ro?.disconnect();
    };
  }, []);

  useMobileLeftDrawerSwipe({
    enabled: !selectorOpen && !peekSlide,
    isOpen: drawerOpen,
    onOpen: () => setDrawerOpen(true),
    onClose: () => setDrawerOpen(false),
  });

  const handleSetTopMode = (mode: FIZ103TopMode) => {
    setTopMode(mode);
    setMobileScreen('content');
    trackClarityTag('aktif_modul', FIZ103_TOP_MODE_LABELS[mode]?.tr || mode);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSetSubTab = (tab: FIZ103SubTab) => {
    setSubTab(tab);
    setMobileScreen('content');
    trackClarityTag('aktif_modul', FIZ103_SUBTAB_LABELS[tab]?.tr || tab);
    trackClarityEvent('modul_degisti');
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(LAST_MODULE_STORAGE_KEY, moduleId);
    } catch {
      // ignore
    }
  }, [moduleId]);

  const activeIndex = Math.max(
    0,
    FIZ103_MODULES.findIndex((m) => m.id === moduleId)
  );
  const activeModule = FIZ103_MODULES[activeIndex] || FIZ103_MODULES[0];
  const prevModule = activeIndex > 0 ? FIZ103_MODULES[activeIndex - 1] : null;
  const nextModule =
    activeIndex + 1 < FIZ103_MODULES.length ? FIZ103_MODULES[activeIndex + 1] : null;

  const handleSelectModule = (id: string) => {
    setModuleId(id);
    setTopMode('learn');
    setSlideIdx(0);
    setMobileScreen('content');
    const mod = FIZ103_MODULES.find((m) => m.id === id);
    if (mod) {
      trackClarityTag('aktif_konu', `${mod.tag.tr} - ${mod.title.tr}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModuleSubTab = (id: string, targetTab: FIZ103SubTab) => {
    setModuleId(id);
    setTopMode('learn');
    setSubTab(targetTab);
    setSlideIdx(0);
    setMobileScreen('content');
    const mod = FIZ103_MODULES.find((m) => m.id === id);
    if (mod) {
      trackClarityTag('aktif_konu', `${mod.tag.tr} - ${mod.title.tr}`);
    }
    trackClarityTag('aktif_modul', FIZ103_SUBTAB_LABELS[targetTab]?.tr || targetTab);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePeekSlide = (
    pdfFile: string,
    pdfLabel: string,
    slideNum: number,
    targetModuleId?: string
  ) => {
    setPeekSlide({
      pdfFile,
      pdfLabel,
      slideNum,
      moduleId: targetModuleId,
    });
    trackClarityTag('aktif_konu', `${pdfLabel} - Sayfa ${slideNum}`);
  };

  const handleOpenFullReader = (targetModuleId: string, pageNum: number) => {
    const mod = FIZ103_MODULES.find((m) => m.id === targetModuleId);
    const idx = mod ? mod.slides.findIndex((s) => s.n === pageNum) : -1;
    setAllSlidesModuleId(targetModuleId);
    if (idx >= 0) {
      setAllSlidesIdx(idx);
      setDirectPdfPage(undefined);
    } else {
      setDirectPdfPage(pageNum);
    }
    setTopMode('slides');
    setMobileScreen('content');
    trackClarityTag('aktif_konu', mod ? `${mod.tag.tr} - Sayfa ${pageNum}` : `Sayfa ${pageNum}`);
  };

  const handleNavigateFromPlaylist = (targetModuleId: string, serwayPage?: number) => {
    setModuleId(targetModuleId);
    setTopMode('learn');
    setSubTab('interactive');
    setMobileScreen('content');
    const mod = FIZ103_MODULES.find((m) => m.id === targetModuleId);
    if (serwayPage) {
      const idx = mod ? mod.slides.findIndex((s) => s.n === serwayPage) : -1;
      setSlideIdx(idx >= 0 ? idx : 0);
      trackClarityTag('aktif_konu', mod ? `${mod.tag.tr} - Sayfa ${serwayPage}` : `Sayfa ${serwayPage}`);
    } else {
      setSlideIdx(0);
      if (mod) trackClarityTag('aktif_konu', `${mod.tag.tr} - ${mod.title.tr}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyFiz103SearchNav = useCallback((target: SearchNavigationTarget) => {
    if (target.kind === 'pdf-page' && target.pdfFile && target.pageNumber) {
      if (target.unitId) setModuleId(target.unitId);
      setPeekSlide({
        pdfFile: target.pdfFile,
        pdfLabel: target.pdfLabel || target.pdfFile,
        slideNum: target.pageNumber,
        moduleId: target.unitId,
      });
      trackClarityTag('aktif_konu', `${target.pdfLabel || target.pdfFile} - Sayfa ${target.pageNumber}`);
      return;
    }
    if (target.topMode === 'midterms') {
      setTopMode('midterms');
      trackClarityTag('aktif_modul', 'Çıkmış Vizeler');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'study-questions') {
      if (
        target.studySetId === 'baskent-quiz-1' ||
        target.studySetId === 'serway-ch1-4-classics' ||
        target.studySetId === 'serway-ch5-7-work-energy'
      ) {
        setStudySetId(target.studySetId);
      }
      setTopMode('study-questions');
      trackClarityTag('aktif_modul', 'Klasik Çalışma Soruları');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'videos') {
      setTopMode('videos');
      trackClarityTag('aktif_modul', 'Video Dersler');
      trackClarityEvent('modul_degisti');
    } else {
      if (target.unitId) setModuleId(target.unitId);
      setTopMode('learn');
      if (target.subTab === 'slides') {
        setSubTab('slides');
        setSlideIdx(target.slideIdx ?? 0);
      } else if (target.subTab === 'hap') {
        setSubTab('hap');
      } else if (target.subTab === 'a4') {
        setSubTab('a4');
      } else {
        setSubTab('interactive');
        setSlideIdx(0);
      }
    }
    setMobileScreen('content');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (pendingSearchNav && pendingSearchNav.course === 'fiz103') {
      applyFiz103SearchNav(pendingSearchNav);
      onConsumeSearchNav?.();
    }
  }, [pendingSearchNav, applyFiz103SearchNav, onConsumeSearchNav]);

  const handleSearchResult = (target: SearchNavigationTarget) => {
    if (target.course === 'fiz103') {
      applyFiz103SearchNav(target);
    } else {
      trackClarityEvent('ders_secildi');
      onCrossCourseNavigate?.(target);
    }
  };

  const drawerTopNavItems: DrawerTopNavItem[] = [
    {
      id: 'midterms',
      label: isEn ? 'Past Midterms' : 'Çıkmış Vizeler',
      subtitle: isEn ? '2022–2027 · 5 Midterms (95 Qs)' : '2022–2027 · 5 Vize (95 Soru)',
      isActive: topMode === 'midterms',
      icon: <Award className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('midterms'),
    },
    {
      id: 'study-questions',
      label: isEn ? 'Classical Study Sets' : 'Klasik Çalışma Soruları',
      subtitle: isEn ? '3 Solved Classical Sets' : '3 Çözümlü Klasik Föy',
      isActive: topMode === 'study-questions',
      icon: <BookOpenCheck className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('study-questions'),
    },
    {
      id: 'slides',
      label: isEn ? 'Serway Book (PDF)' : 'Serway Kitabı (PDF)',
      subtitle: isEn ? '246 Pages · Ch. 1–7' : '246 Sayfa · Bölüm 1–7',
      isActive: topMode === 'slides',
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('slides'),
    },
    {
      id: 'a4',
      label: isEn ? 'A4 Formula Sheets' : 'A4 Özetler',
      subtitle: isEn ? 'Printable Formula Summaries' : 'Yazdırılabilir Formül & Özet',
      isActive: topMode === 'a4',
      icon: <Printer className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('a4'),
    },
    {
      id: 'videos',
      label: isEn ? 'Video Lectures' : 'Video Dersler',
      subtitle: isEn ? '94 Physics Videos (2 Playlists)' : '94 Fizik Videosu (2 Liste)',
      isActive: topMode === 'videos',
      icon: <YoutubeLogoIcon className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('videos'),
    },
  ];

  const drawerModules: DrawerModuleGroup[] = FIZ103_MODULES.map((m, idx) => {
    const isFirstAfterMidterm =
      m.midtermScope === 'after-midterm' &&
      (idx === 0 || FIZ103_MODULES[idx - 1].midtermScope !== 'after-midterm');
    const isModActive = topMode === 'learn' && moduleId === m.id && mobileScreen === 'content';

    return {
      id: m.id,
      tag: bt(m.tag, lang),
      title: bt(m.title, lang),
      subtitle: `${bt(m.chapterLabel, lang)} · ${m.pageRange}`,
      isActive: topMode === 'learn' && moduleId === m.id,
      dividerTitle: isFirstAfterMidterm ? (isEn ? 'Final Topics' : 'Final Konuları') : undefined,
      badgeText:
        m.midtermScope === 'partial'
          ? isEn
            ? 'Midterm Cutoff (7.6–7.8)'
            : 'Vize Son (7.6–7.8)'
          : m.midtermScope === 'after-midterm'
          ? 'Final'
          : isEn
          ? 'Midterm'
          : 'Vize',
      badgeTone: m.midtermScope === 'after-midterm' ? 'slate' : 'amber',
      actions: [
        {
          id: `${m.id}-interactive`,
          kind: 'interactive',
          label: isEn ? 'Interactive Lab' : 'İnteraktif Laboratuvar',
          isActive: isModActive && subTab === 'interactive',
          onSelect: () => handleSelectModuleSubTab(m.id, 'interactive'),
        },
        {
          id: `${m.id}-hap`,
          kind: 'hap',
          label: `${isEn ? 'Key Insights' : 'Hap Bilgiler'} (${m.hapBilgiler.length})`,
          isActive: isModActive && subTab === 'hap',
          onSelect: () => handleSelectModuleSubTab(m.id, 'hap'),
        },
        {
          id: `${m.id}-quiz`,
          kind: 'quiz',
          label: `${isEn ? 'Practice Quiz' : 'Hızlı Soru Çöz'} (${m.quiz.length})`,
          isActive: isModActive && subTab === 'quiz',
          onSelect: () => handleSelectModuleSubTab(m.id, 'quiz'),
        },
        {
          id: `${m.id}-a4`,
          kind: 'a4',
          label: isEn ? 'A4 Summary' : 'A4 Özet',
          isActive: isModActive && subTab === 'a4',
          onSelect: () => handleSelectModuleSubTab(m.id, 'a4'),
        },
        {
          id: `${m.id}-slides`,
          kind: 'slides',
          label: `Serway PDF (${m.slides.length})`,
          isActive: isModActive && subTab === 'slides',
          onSelect: () => handleSelectModuleSubTab(m.id, 'slides'),
        },
      ],
    };
  });

  return (
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF6F0] text-[#09251C]">
      {/* Top Bar */}
      <header
        ref={headerRef}
        className="no-print fixed inset-x-0 top-0 z-40 w-full max-w-full border-b-2 border-[#A55704] bg-[#09251C] text-[#F8EADC] lg:sticky"
      >
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-5 sm:px-5 sm:py-3.5">
          {/* Zone 1: Menu Toggle + Full Course Title */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 lg:flex-initial">
            <MenuToRightArrowButton
              isOpen={drawerOpen}
              onToggle={() => setDrawerOpen((v) => !v)}
            />
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileScreen('home');
                  setDrawerOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  handleSetTopMode('learn');
                }
              }}
              className="min-w-0 text-left text-[15px] font-extrabold leading-snug tracking-tight text-[#F8EADC] hover:text-[#F3D2AF] sm:text-lg"
            >
              {isEn ? 'FIZ103 Physics I (Mechanics)' : 'FIZ103 Fizik I (Mekanik)'}
            </button>
          </div>

          {/* Zone 2: Desktop Single-line Nav Links */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
            {[
              { id: 'learn', label: bt(FIZ103_TOP_MODE_LABELS.learn, lang) },
              { id: 'midterms', label: bt(FIZ103_TOP_MODE_LABELS.midterms, lang) },
              { id: 'study-questions', label: bt(FIZ103_TOP_MODE_LABELS['study-questions'], lang) },
              { id: 'slides', label: 'Serway PDF' },
              { id: 'a4', label: bt(FIZ103_TOP_MODE_LABELS.a4, lang) },
              { id: 'videos', label: bt(FIZ103_TOP_MODE_LABELS.videos, lang), isVideo: true },
            ].map((nav) => {
              const active = topMode === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleSetTopMode(nav.id as FIZ103TopMode)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 py-1 text-xs font-semibold transition-colors xl:text-sm ${
                    active
                      ? 'border-[#F3D2AF] text-[#F8EADC]'
                      : 'border-transparent text-[#F8EADC]/75 hover:border-[#F3D2AF]/60 hover:text-[#F8EADC]'
                  }`}
                >
                  {nav.isVideo && <YoutubeLogoIcon className="h-3.5 w-3.5" />}
                  <span>{nav.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Bilingual TR / EN Switcher (Always visible) + Desktop CTA */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              className="inline-flex items-center rounded-lg border border-[#F3D2AF]/30 bg-white/10 p-0.5 text-[11px] font-extrabold"
              role="group"
              aria-label="Language toggle"
            >
              <Languages className="ml-1.5 mr-1 hidden h-3.5 w-3.5 text-[#F3D2AF] sm:block" />
              <button
                type="button"
                onClick={() => setLang('tr')}
                className={`rounded-md px-2 py-1 transition-colors ${
                  lang === 'tr' ? 'bg-[#A55704] text-[#F8EADC]' : 'text-[#F8EADC]/75 hover:text-white'
                }`}
              >
                TR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-md px-2 py-1 transition-colors ${
                  lang === 'en' ? 'bg-[#A55704] text-[#F8EADC]' : 'text-[#F8EADC]/75 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleSetTopMode('midterms')}
              className="hidden lg:inline-flex shrink-0 whitespace-nowrap rounded-lg bg-[#A55704] px-4 py-2 text-xs font-bold text-[#F8EADC] transition-colors hover:bg-[#894603]"
            >
              {isEn ? 'Solve Past Midterms' : 'Çıkmış Vize Çöz'}
            </button>
          </div>
        </div>
      </header>
      <div className="no-print shrink-0 lg:hidden" style={{ height: headerHeight }} aria-hidden="true" />

      {/* Mobile & Tablet (< lg) Left Slide-Out Drawer */}
      <MobileCourseDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        topOffset={headerHeight}
        courseCode="FIZ103"
        courseFullTitle={isEn ? 'FIZ103 Physics I (Mechanics)' : 'FIZ103 Fizik I (Mekanik)'}
        activeModuleId={moduleId}
        isOnHomeOverview={mobileScreen === 'home'}
        topNavItems={drawerTopNavItems}
        modules={drawerModules}
        onGoHome={() => {
          setMobileScreen('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSwitchCourse={onOpenCourseSelector}
      />

      {/* Main App Shell */}
      <div className="mx-auto grid w-full max-w-[min(1380px,100%)] min-w-0 flex-1 grid-cols-1 items-start gap-5 px-3.5 py-4 sm:px-5 sm:py-6 lg:grid-cols-[290px_1fr] lg:gap-6">
        <aside
          className={`${
            mobileScreen === 'home' ? 'block' : 'hidden lg:block'
          } no-print sidebar-scroll rounded-xl border border-[#09251C]/15 bg-[#F5ECE0] p-3.5 shadow-sm sm:p-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.25rem)] lg:overflow-y-auto lg:overscroll-contain`}
        >
          <SidebarTopicSearch activeCourse="fiz103" onSelectResult={handleSearchResult} />

          <div className="mb-3 rounded-lg border border-amber-300/90 bg-white p-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#09251C]">
                <Atom className="h-3.5 w-3.5 shrink-0 text-[#A55704]" />
                {isEn ? 'Active: FIZ103' : 'Aktif Ders: FIZ103'}
              </span>
              <button
                type="button"
                onClick={onOpenCourseSelector}
                className="inline-flex items-center gap-1 rounded-md border border-[#09251C]/20 bg-[#FAF6F0] px-2.5 py-1.5 text-[11px] font-bold text-[#09251C] hover:bg-[#09251C] hover:text-[#F8EADC]"
              >
                <ArrowLeftRight className="h-3 w-3" />
                {isEn ? 'Switch Course' : 'Ders Değiştir'}
              </button>
            </div>
          </div>

          <div className="mb-2.5 px-1 text-xs font-bold tracking-wide text-[#09251C]/70">
            {isEn
              ? 'Midterm Topics (Ch. 1 – 7.8)'
              : 'Vize Konuları (Bölüm 1 – 7.8)'}
          </div>

          <div className="space-y-1.5">
            {FIZ103_MODULES.map((m, idx) => {
              const isSelected = topMode === 'learn' && moduleId === m.id;
              const isFirstAfterMidterm =
                m.midtermScope === 'after-midterm' &&
                (idx === 0 || FIZ103_MODULES[idx - 1].midtermScope !== 'after-midterm');

              return (
                <React.Fragment key={m.id}>
                  {isFirstAfterMidterm && (
                    <div className="pt-3 pb-1">
                      <div className="flex items-center gap-2 border-t border-dashed border-[#A55704]/50 pt-2.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#A55704]">
                          {isEn ? 'Final Topics' : 'Final Konuları'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-500">
                        {isEn
                          ? 'Topics after Sec. 7.8 (Ch. 8) are for the Final exam.'
                          : 'Bölüm 7.8 sonrası (Bölüm 8) final içindir.'}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => handleSelectModule(m.id)}
                    className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'border-[#A55704]/45 bg-white shadow-xs'
                        : m.midtermScope === 'after-midterm'
                        ? 'border-transparent bg-white/45 opacity-85 hover:border-[#09251C]/20 hover:bg-white hover:opacity-100'
                        : 'border-transparent bg-white/65 hover:border-[#A55704]/25 hover:bg-white'
                    }`}
                  >
                    <span
                      className={`mt-0.5 shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-bold ${
                        isSelected
                          ? 'bg-[#A55704] text-[#F8EADC]'
                          : m.midtermScope === 'after-midterm'
                          ? 'bg-slate-500 text-white'
                          : 'bg-[#09251C] text-[#F8EADC]'
                      }`}
                    >
                      {bt(m.tag, lang)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-snug text-[#09251C]">
                        {bt(m.title, lang)}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="truncate">
                          {bt(m.chapterLabel, lang)} · {m.pageRange}
                        </span>
                        {m.midtermScope === 'full' && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                            {isEn ? 'Midterm' : 'Vize'}
                          </span>
                        )}
                        {m.midtermScope === 'partial' && (
                          <span className="rounded bg-[#F3D2AF]/70 px-1.5 py-0.5 text-[10px] font-bold text-[#7C3F02]">
                            {isEn ? 'Midterm Cutoff (7.6–7.8)' : 'Vize Son (7.6–7.8)'}
                          </span>
                        )}
                        {m.midtermScope === 'after-midterm' && (
                          <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                            Final
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          <div className="hidden lg:block">
            <hr className="my-4 border-[#09251C]/10" />

            <div className="mb-4 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleSetTopMode('midterms')}
                className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  topMode === 'midterms'
                    ? 'border-[#A55704] bg-[#A55704] text-[#F8EADC]'
                    : 'border-[#A55704]/30 bg-[#F8EADC]/60 text-[#7C3F02] hover:bg-[#F3D2AF]/60'
                }`}
              >
                {isEn ? '5 Past Midterms' : '5 Çıkmış Vize'}
              </button>
              <button
                type="button"
                onClick={() => handleSetTopMode('a4')}
                className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  topMode === 'a4'
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                    : 'border-[#09251C]/15 bg-white text-[#09251C] hover:bg-[#FAF6F0]'
                }`}
              >
                {isEn ? 'All A4 Sheets' : 'Tüm A4 Özet'}
              </button>
              <button
                type="button"
                onClick={() => handleSetTopMode('study-questions')}
                className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  topMode === 'study-questions'
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                    : 'border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#F8EADC]/50'
                }`}
              >
                <BookOpenCheck
                  className={`h-3.5 w-3.5 ${
                    topMode === 'study-questions' ? 'text-[#F3D2AF]' : 'text-[#A55704]'
                  }`}
                />
                {isEn ? 'Classical Study Sets (3 Sets)' : 'Klasik Çalışma Soruları (3 Föy)'}
              </button>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
              <div className="font-bold">
                {isEn ? 'Isolated FIZ103 Sources' : 'İzole FIZ103 Kaynak Garantisi'}
              </div>
              <p className="mt-1 leading-relaxed text-emerald-900">
                {isEn
                  ? 'Built exclusively from Serway Physics I (Ch. 1–7 · 246 pages), 5 official Gazi midterm PDFs (95 questions), and Başkent/Gazi classical problem sets.'
                  : 'Bu bölümde yalnızca vize kapsamındaki Serway (Bölüm 1–7 · 246 sayfa), 5 resmi Gazi çıkmış vize PDF’i (95 soru) ve Başkent/Gazi klasik çözüm föyleri kullanılır.'}
              </p>
            </div>

            <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
              <div className="font-bold">
                {isEn ? 'Midterm Scope Reminder' : 'Vize Kapsamı & Sınav Uyarısı'}
              </div>
              <p className="mt-1 leading-relaxed text-amber-900">
                {isEn
                  ? 'Midterm includes Ch. 1 through Potential Energy (7.6) and Conservative & Nonconservative Forces (7.7–7.8). Section 7.9 (Energy Diagrams) is excluded from the midterm.'
                  : 'Vizede Bölüm 1’den Potansiyel Enerji ve Korunumlu/Korunumsuz Kuvvetlere (7.6–7.8) kadar olan konular dahildir. Serway 7.9 Enerji Şemaları vize kapsamı dışındadır.'}
              </p>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main
          className={`${
            mobileScreen === 'content' ? 'block' : 'hidden lg:block'
          } w-full max-w-full min-w-0 space-y-4 sm:space-y-5`}
        >
          <div className="no-print flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#09251C]/12 bg-[#F5ECE0] px-3 py-2 lg:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileScreen('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#09251C]/20 bg-white px-3 py-1.5 text-xs font-extrabold text-[#09251C] shadow-xs active:scale-[0.98]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A55704]" />
              <span>{isEn ? 'Home / Modules' : 'Ana Sayfa / Modüller'}</span>
            </button>
            <span className="text-[11px] font-bold text-[#09251C]/75">
              {topMode === 'learn'
                ? `${bt(activeModule.tag, lang)} · ${bt(FIZ103_SUBTAB_LABELS[subTab], lang)}`
                : bt(FIZ103_TOP_MODE_LABELS[topMode], lang)}
            </span>
          </div>

          {/* Desktop Video Playlists Banner */}
          {topMode !== 'videos' && (
            <button
              type="button"
              onClick={() => {
                handleSetTopMode('videos');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="no-print group hidden w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-[#A55704]/30 bg-white px-4 py-3 text-left shadow-xs transition-all hover:border-[#A55704]/70 hover:bg-[#F8EADC]/45 lg:flex"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#A55704]/25 bg-[#F8EADC]">
                  <YoutubeLogoIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-[#09251C] sm:text-sm">
                    <span>
                      {isEn
                        ? 'FIZ103 Video Lectures & Extra Problem Solving (94 Videos)'
                        : 'FIZ103 Konu Anlatımı & Ekstra Soru Çözümü Listeleri (94 Video)'}
                    </span>
                    <span className="rounded bg-[#F3D2AF] px-2 py-0.5 text-[10px] font-extrabold text-[#7C3F02]">
                      Necati Çelik (31) + Hilal Küçük (63)
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {isEn
                      ? 'Watch topic lectures and extra physics problem walkthroughs mapped directly to Serway pages.'
                      : 'Konu anlatım ve ekstra soru çözüm videolarını Serway sayfa numaralarıyla eşleştirilmiş olarak izleyin.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#A55704] px-3.5 py-2 text-xs font-bold text-[#F8EADC] transition-colors group-hover:bg-[#894603]">
                <span>{isEn ? 'Open Playlists' : 'Listeyi Aç'}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}

          {topMode === 'learn' && (
            <WeeklyProgressProvider
              course="fiz103"
              unitId={activeModule.id}
              defaultHapTotal={activeModule.hapBilgiler.length}
            >
              <section className="no-print rounded-xl bg-[#09251C] p-4 text-[#F8EADC] sm:p-6">
                <div className="min-w-0 max-w-3xl">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F3D2AF] [overflow-wrap:anywhere]">
                    <span>
                      {isEn ? 'FIZ103 Physics I' : 'FIZ103 Fizik I'} · {bt(activeModule.tag, lang)} ·{' '}
                      {bt(activeModule.chapterLabel, lang)} · {SERWAY_PDF_LABEL} ({activeModule.pageRange})
                    </span>
                    {activeModule.midtermScope === 'full' && (
                      <span className="rounded bg-emerald-500/25 px-2 py-0.5 text-[11px] font-bold text-emerald-200">
                        {isEn ? 'Midterm' : 'Vize'}
                      </span>
                    )}
                    {activeModule.midtermScope === 'partial' && (
                      <span className="rounded bg-[#A55704]/35 px-2 py-0.5 text-[11px] font-bold text-[#F3D2AF]">
                        {isEn
                          ? 'Midterm Cutoff · Potential Energy & Conservative Forces (7.6–7.8)'
                          : 'Vize · Son Konu: Potansiyel Enerji & Korunumlu Kuvvetler (7.6–7.8)'}
                      </span>
                    )}
                    {activeModule.midtermScope === 'after-midterm' && (
                      <span className="rounded bg-slate-500/40 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                        Final
                      </span>
                    )}
                  </div>
                  <h1 className="text-balance text-2xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-3xl">
                    {bt(activeModule.title, lang)}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#F8EADC]/80">
                    {bt(activeModule.desc, lang)}
                  </p>
                </div>

                {activeModule.midtermScopeNote && (
                  <div
                    className={`mt-4 flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                      activeModule.midtermScope === 'partial'
                        ? 'border-[#F3D2AF]/35 bg-[#A55704]/25 text-[#F8EADC]'
                        : 'border-[#F3D2AF]/25 bg-white/10 text-[#F8EADC]/85'
                    }`}
                  >
                    {activeModule.midtermScope === 'partial' ? (
                      <Flag className="mt-0.5 h-4 w-4 shrink-0 text-[#F3D2AF]" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#F3D2AF]" />
                    )}
                    <span>{bt(activeModule.midtermScopeNote, lang)}</span>
                  </div>
                )}
              </section>

              <WeeklyProgressBar
                unitTag={bt(activeModule.tag, lang)}
                hapTotal={activeModule.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeModule.id] || {}).length}
                quizTotal={activeModule.quiz.length}
                lang={lang}
                activeSubTab={subTab}
                onJumpSubTab={(t) => handleSetSubTab(t)}
              />

              <div className="no-print flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#09251C]/10 bg-white p-2">
                {[
                  { id: 'interactive' as FIZ103SubTab, label: bt(FIZ103_SUBTAB_LABELS.interactive, lang) },
                  {
                    id: 'hap' as FIZ103SubTab,
                    label: `${bt(FIZ103_SUBTAB_LABELS.hap, lang)} (${activeModule.hapBilgiler.length})`,
                  },
                  {
                    id: 'quiz' as FIZ103SubTab,
                    label: `${bt(FIZ103_SUBTAB_LABELS.quiz, lang)} (${activeModule.quiz.length})`,
                  },
                  { id: 'a4' as FIZ103SubTab, label: bt(FIZ103_SUBTAB_LABELS.a4, lang) },
                  {
                    id: 'slides' as FIZ103SubTab,
                    label: `Serway PDF (${activeModule.slides.length})`,
                  },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSetSubTab(tab.id)}
                    className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                      subTab === tab.id
                        ? 'bg-[#09251C] text-[#F8EADC]'
                        : 'text-slate-600 hover:bg-[#FAF6F0] hover:text-[#09251C]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {subTab === 'interactive' && (
                <FIZ103InteractiveLabs
                  module={activeModule}
                  lang={lang}
                  onPeekSlide={(pFile, pLabel, sNum, mId) =>
                    handlePeekSlide(pFile, pLabel, sNum, mId)
                  }
                />
              )}

              {subTab === 'hap' && (
                <FIZ103HapCards
                  module={activeModule}
                  lang={lang}
                  onPeekSlide={handlePeekSlide}
                />
              )}

              {subTab === 'quiz' && (
                <FIZ103QuickQuiz
                  module={activeModule}
                  lang={lang}
                  answers={quizAnswers[activeModule.id] || {}}
                  onSelect={(qIdx, oIdx) =>
                    setQuizAnswers((prev) => ({
                      ...prev,
                      [activeModule.id]: {
                        ...(prev[activeModule.id] || {}),
                        [qIdx]: oIdx,
                      },
                    }))
                  }
                  onReset={() => {
                    setQuizAnswers((prev) => ({
                      ...prev,
                      [activeModule.id]: {},
                    }));
                  }}
                  onPeekSlide={handlePeekSlide}
                />
              )}

              {subTab === 'a4' && <FIZ103WeekA4View module={activeModule} lang={lang} />}

              {subTab === 'slides' && (
                <FIZ103ModuleSlideReader
                  module={activeModule}
                  lang={lang}
                  slideIdx={slideIdx}
                  onChangeSlideIdx={(idx) => {
                    setSlideIdx(idx);
                    const s = activeModule.slides[idx];
                    if (s) {
                      trackClarityTag('aktif_konu', `${activeModule.tag.tr} - Sayfa ${s.n}: ${s.t.tr}`);
                    }
                  }}
                />
              )}

              <ModuleEdgeNav
                currentTag={bt(activeModule.tag, lang)}
                currentTitle={bt(activeModule.title, lang)}
                prevLabel={prevModule ? bt(prevModule.tag, lang) : undefined}
                onPrev={prevModule ? () => handleSelectModule(prevModule.id) : undefined}
                nextLabel={nextModule ? bt(nextModule.tag, lang) : undefined}
                nextSubLabel={
                  nextModule?.midtermScope === 'after-midterm'
                    ? '(Final)'
                    : isEn
                    ? '(Midterm)'
                    : '(Vize)'
                }
                onNext={nextModule ? () => handleSelectModule(nextModule.id) : undefined}
              />
            </WeeklyProgressProvider>
          )}

          {topMode === 'midterms' && (
            <FIZ103PastMidtermSolver
              lang={lang}
              onPeekSlide={(pFile, pLabel, sNum) => handlePeekSlide(pFile, pLabel, sNum)}
            />
          )}

          {topMode === 'study-questions' && (
            <FIZ103StudyQuestionsView
              lang={lang}
              initialSetId={studySetId}
              onPeekSlide={(pFile, pLabel, sNum) => handlePeekSlide(pFile, pLabel, sNum)}
            />
          )}

          {topMode === 'slides' && (
            <FIZ103AllSlidesView
              lang={lang}
              selectedModuleId={allSlidesModuleId}
              selectedSlideIdx={allSlidesIdx}
              directPageNum={directPdfPage}
              onSelectModule={(mId) => setAllSlidesModuleId(mId)}
              onSelectSlideIdx={(idx) => setAllSlidesIdx(idx)}
            />
          )}

          {topMode === 'a4' && <FIZ103AllA4View lang={lang} />}

          {topMode === 'videos' && (
            <FIZ103VideoPlaylistView
              lang={lang}
              onNavigateToTopic={handleNavigateFromPlaylist}
              onBackToLearn={() => handleSetTopMode('learn')}
            />
          )}
        </main>
      </div>

      <FIZ103SlidePeekModal
        peek={peekSlide}
        lang={lang}
        onClose={() => setPeekSlide(null)}
        onOpenFullReader={handleOpenFullReader}
      />

      <ScrollToTopButton />

      <footer className="mt-auto">
        <SehaFooter variant="light" />
      </footer>
    </div>
  );
};
