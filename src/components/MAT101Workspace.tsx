import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Printer,
  ArrowLeftRight,
  ArrowLeft,
  Sigma,
  Award,
  ChevronRight,
  Flag,
  AlertTriangle,
  BookOpenCheck,
  FileText,
} from 'lucide-react';
import { LECTURE_NOTES_LABEL, MAT101_MODULES } from '../data/mat101Modules';
import { MAT101StudySet, MAT101SubTab, MAT101TopMode } from '../types/mat101';
import { MAT101InteractiveLabs } from './MAT101InteractiveLabs';
import { MAT101PastMidtermSolver } from './MAT101PastMidtermSolver';
import { MAT101StudyQuestionsView } from './MAT101StudyQuestionsView';
import { MAT101AllSlidesView, MAT101ModuleSlideReader } from './MAT101LectureReader';
import {
  MAT101AllA4View,
  MAT101HapCards,
  MAT101QuickQuiz,
  MAT101WeekA4View,
} from './MAT101HapAndQuizAndA4';
import { MAT101SlidePeekModal, MAT101SlidePeekTarget } from './MAT101SlidePeekModal';
import { ScrollToTopButton, SehaFooter } from './SiteFooterAndScrollTop';
import { YoutubeLogoIcon } from './YoutubeVideoLink';
import { MAT101VideoPlaylistView } from './MAT101VideoPlaylistView';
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

interface MAT101WorkspaceProps {
  onOpenCourseSelector: () => void;
  pendingSearchNav?: SearchNavigationTarget | null;
  onConsumeSearchNav?: () => void;
  onCrossCourseNavigate?: (target: SearchNavigationTarget) => void;
  selectorOpen?: boolean;
}

const MAT101_TOP_MODE_LABELS: Record<MAT101TopMode, string> = {
  learn: 'Konu Anlatımı',
  midterms: 'Çıkmış Vize Çözümleri',
  'study-questions': 'Hocanın Çalışma Soruları',
  slides: 'Lecture Notes (PDF)',
  a4: 'A4 Özetler',
  videos: 'Video Dersler',
};

const MAT101_SUBTAB_LABELS: Record<MAT101SubTab, string> = {
  interactive: 'İnteraktif Konu Anlatımı',
  hap: 'Hap Bilgiler',
  quiz: 'Hızlı Soru Çöz',
  a4: 'A4 Özet',
  slides: 'Lecture Notes',
};

const LAST_MODULE_STORAGE_KEY = 'mat101_last_module_v1';

export const MAT101Workspace: React.FC<MAT101WorkspaceProps> = ({
  onOpenCourseSelector,
  pendingSearchNav,
  onConsumeSearchNav,
  onCrossCourseNavigate,
  selectorOpen = false,
}) => {
  const [topMode, setTopMode] = useState<MAT101TopMode>('learn');
  const [mobileScreen, setMobileScreen] = useState<'home' | 'content'>('home');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(56);

  const [moduleId, setModuleId] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(LAST_MODULE_STORAGE_KEY);
      if (saved && MAT101_MODULES.some((m) => m.id === saved)) {
        return saved;
      }
    } catch {
      // ignore storage errors
    }
    return 'm1';
  });

  const [subTab, setSubTab] = useState<MAT101SubTab>('interactive');
  const [slideIdx, setSlideIdx] = useState<number>(0);

  const [allSlidesModuleId, setAllSlidesModuleId] = useState<string>('m1');
  const [allSlidesIdx, setAllSlidesIdx] = useState<number>(0);
  const [directPdfPage, setDirectPdfPage] = useState<number | undefined>(undefined);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [peekSlide, setPeekSlide] = useState<MAT101SlidePeekTarget | null>(null);
  const [studySetId, setStudySetId] = useState<MAT101StudySet['id'] | undefined>(undefined);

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

  const handleSetTopMode = (mode: MAT101TopMode) => {
    setTopMode(mode);
    setMobileScreen('content');
    const label = MAT101_TOP_MODE_LABELS[mode] || mode;
    trackClarityTag('aktif_modul', label);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSetSubTab = (tab: MAT101SubTab) => {
    setSubTab(tab);
    setMobileScreen('content');
    const label = MAT101_SUBTAB_LABELS[tab] || tab;
    trackClarityTag('aktif_modul', label);
    trackClarityEvent('modul_degisti');
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(LAST_MODULE_STORAGE_KEY, moduleId);
    } catch {
      // ignore storage errors
    }
  }, [moduleId]);

  const activeIndex = Math.max(
    0,
    MAT101_MODULES.findIndex((m) => m.id === moduleId)
  );
  const activeModule = MAT101_MODULES[activeIndex] || MAT101_MODULES[0];
  const prevModule = activeIndex > 0 ? MAT101_MODULES[activeIndex - 1] : null;
  const nextModule =
    activeIndex + 1 < MAT101_MODULES.length ? MAT101_MODULES[activeIndex + 1] : null;

  const handleSelectModule = (id: string) => {
    setModuleId(id);
    setTopMode('learn');
    setSlideIdx(0);
    setMobileScreen('content');
    const mod = MAT101_MODULES.find((m) => m.id === id);
    if (mod) {
      trackClarityTag('aktif_konu', `${mod.tag} - ${mod.title}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModuleSubTab = (id: string, targetTab: MAT101SubTab) => {
    setModuleId(id);
    setTopMode('learn');
    setSubTab(targetTab);
    setSlideIdx(0);
    setMobileScreen('content');
    const mod = MAT101_MODULES.find((m) => m.id === id);
    if (mod) {
      trackClarityTag('aktif_konu', `${mod.tag} - ${mod.title}`);
    }
    trackClarityTag('aktif_modul', MAT101_SUBTAB_LABELS[targetTab] || targetTab);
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
    const mod = MAT101_MODULES.find((m) => m.id === targetModuleId);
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
    trackClarityTag('aktif_konu', mod ? `${mod.tag} - Sayfa ${pageNum}` : `Sayfa ${pageNum}`);
  };

  const handleNavigateFromPlaylist = (targetModuleId: string, slidePage?: number) => {
    setModuleId(targetModuleId);
    setTopMode('learn');
    setSubTab('interactive');
    setMobileScreen('content');
    const mod = MAT101_MODULES.find((m) => m.id === targetModuleId);
    if (slidePage) {
      const idx = mod ? mod.slides.findIndex((s) => s.n === slidePage) : -1;
      setSlideIdx(idx >= 0 ? idx : 0);
      trackClarityTag('aktif_konu', mod ? `${mod.tag} - Sayfa ${slidePage}` : `Sayfa ${slidePage}`);
    } else {
      setSlideIdx(0);
      if (mod) trackClarityTag('aktif_konu', `${mod.tag} - ${mod.title}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const applyMat101SearchNav = useCallback((target: SearchNavigationTarget) => {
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
      trackClarityTag('aktif_modul', 'Çıkmış Vize Çözümleri');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'study-questions') {
      if (
        target.studySetId === 'exercise-1' ||
        target.studySetId === 'problem-set-1' ||
        target.studySetId === 'problem-set-2'
      ) {
        setStudySetId(target.studySetId);
      } else {
        setStudySetId(undefined);
      }
      setTopMode('study-questions');
      trackClarityTag('aktif_modul', 'Hocanın Çalışma Soruları');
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
    const topicName = target.unitId
      ? MAT101_MODULES.find((m) => m.id === target.unitId)?.title || target.unitId
      : target.pdfLabel || 'MAT101 Konu';
    trackClarityTag('aktif_konu', topicName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (pendingSearchNav && pendingSearchNav.course === 'mat101') {
      applyMat101SearchNav(pendingSearchNav);
      onConsumeSearchNav?.();
    }
  }, [pendingSearchNav, applyMat101SearchNav, onConsumeSearchNav]);

  const handleSearchResult = (target: SearchNavigationTarget) => {
    const topicName = target.unitId
      ? MAT101_MODULES.find((m) => m.id === target.unitId)?.title || target.unitId
      : target.pdfLabel || 'MAT101 Konu';
    trackClarityTag('aktif_konu', topicName);
    if (target.course === 'mat101') {
      applyMat101SearchNav(target);
    } else {
      trackClarityEvent('ders_secildi');
      onCrossCourseNavigate?.(target);
    }
  };

  const drawerTopNavItems: DrawerTopNavItem[] = [
    {
      id: 'midterms',
      label: 'Çıkmış Vizeler',
      subtitle: '2022–2027 · 10 Vize Çözümü',
      isActive: topMode === 'midterms',
      icon: <Award className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('midterms'),
    },
    {
      id: 'study-questions',
      label: 'Hocanın Çalışma Soruları',
      subtitle: '3 Çalışma Föyü & Çözümler',
      isActive: topMode === 'study-questions',
      icon: <BookOpenCheck className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('study-questions'),
    },
    {
      id: 'slides',
      label: 'Lecture Notes (PDF)',
      subtitle: '210 Sayfa Konu Slaytları',
      isActive: topMode === 'slides',
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('slides'),
    },
    {
      id: 'a4',
      label: 'A4 Özetler',
      subtitle: 'Yazdırılabilir Formül & Özet',
      isActive: topMode === 'a4',
      icon: <Printer className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('a4'),
    },
    {
      id: 'videos',
      label: 'Video Dersler',
      subtitle: 'Kalkülüs 1 Sıralı 122 Video',
      isActive: topMode === 'videos',
      icon: <YoutubeLogoIcon className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('videos'),
    },
  ];

  const drawerModules: DrawerModuleGroup[] = MAT101_MODULES.map((m, idx) => {
    const isFirstAfterMidterm =
      m.midtermScope === 'after-midterm' &&
      (idx === 0 || MAT101_MODULES[idx - 1].midtermScope !== 'after-midterm');
    const isModActive = topMode === 'learn' && moduleId === m.id && mobileScreen === 'content';

    return {
      id: m.id,
      tag: m.tag,
      title: m.title,
      subtitle: `${m.chapterLabel} · ${m.pageRange}`,
      isActive: topMode === 'learn' && moduleId === m.id,
      dividerTitle: isFirstAfterMidterm ? 'Final Konuları' : undefined,
      dividerHint: isFirstAfterMidterm
        ? 'Yüksek Mertebeden Türevler sonrası final içindir.'
        : undefined,
      badgeText:
        m.midtermScope === 'partial'
          ? 'Vize (Son Konu: Yük. Mer. Türev)'
          : m.midtermScope === 'after-midterm'
          ? 'Final'
          : 'Vize',
      badgeTone: m.midtermScope === 'after-midterm' ? 'slate' : 'amber',
      actions: [
        {
          id: `${m.id}-interactive`,
          kind: 'interactive',
          label: 'İnteraktif Laboratuvar',
          isActive: isModActive && subTab === 'interactive',
          onSelect: () => handleSelectModuleSubTab(m.id, 'interactive'),
        },
        {
          id: `${m.id}-hap`,
          kind: 'hap',
          label: `Hap Bilgiler (${m.hapBilgiler.length})`,
          isActive: isModActive && subTab === 'hap',
          onSelect: () => handleSelectModuleSubTab(m.id, 'hap'),
        },
        {
          id: `${m.id}-quiz`,
          kind: 'quiz',
          label: `Hızlı Soru Çöz (${m.quiz.length})`,
          isActive: isModActive && subTab === 'quiz',
          onSelect: () => handleSelectModuleSubTab(m.id, 'quiz'),
        },
        {
          id: `${m.id}-a4`,
          kind: 'a4',
          label: 'A4 Özet',
          isActive: isModActive && subTab === 'a4',
          onSelect: () => handleSelectModuleSubTab(m.id, 'a4'),
        },
        {
          id: `${m.id}-slides`,
          kind: 'slides',
          label: `Lecture Notes (${m.slides.length})`,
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
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between gap-3 px-3.5 py-2.5 sm:gap-6 sm:px-5 sm:py-3.5">
          {/* Zone 1: Mobile/Tablet Menu Button + Full Course Title */}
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
              MAT101 Matematik I (Calculus)
            </button>
          </div>

          {/* Zone 2: Desktop Single-line Nav Links */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
            {[
              { id: 'learn', label: 'Konu Anlatımı' },
              { id: 'midterms', label: 'Çıkmış Vizeler' },
              { id: 'study-questions', label: 'Hocanın Çalışma Soruları' },
              { id: 'slides', label: 'Lecture Notes' },
              { id: 'a4', label: 'A4 Özetler' },
              { id: 'videos', label: 'Video Dersler', isVideo: true },
            ].map((nav) => {
              const active = topMode === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleSetTopMode(nav.id as MAT101TopMode)}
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

          {/* Zone 3: Desktop-only Primary CTA (removed on Mobile & Tablet < lg) */}
          <div className="hidden shrink-0 lg:block">
            <button
              type="button"
              onClick={() => handleSetTopMode('midterms')}
              className="shrink-0 whitespace-nowrap rounded-lg bg-[#A55704] px-4 py-2 text-xs font-bold text-[#F8EADC] transition-colors hover:bg-[#894603]"
            >
              Çıkmış Vize Çöz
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
        courseCode="MAT101"
        courseFullTitle="MAT101 Matematik I (Calculus)"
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
        {/* Sidebar (On < lg Home View: ONLY Konu Arama, Aktif Ders, İlerleme & Modül Listesi) */}
        <aside
          className={`${
            mobileScreen === 'home' ? 'block' : 'hidden lg:block'
          } no-print sidebar-scroll rounded-xl border border-[#09251C]/15 bg-[#F5ECE0] p-3.5 shadow-sm sm:p-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.25rem)] lg:overflow-y-auto lg:overscroll-contain`}
        >
          {/* Top Topic & PDF Search */}
          <SidebarTopicSearch
            activeCourse="mat101"
            onSelectResult={handleSearchResult}
          />

          {/* Course Switcher Box */}
          <div className="mb-3 rounded-lg border border-emerald-300/80 bg-white p-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#09251C]">
                <Sigma className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                Aktif Ders: MAT101
              </span>
              <button
                type="button"
                onClick={onOpenCourseSelector}
                className="inline-flex items-center gap-1 rounded-md border border-[#09251C]/20 bg-[#FAF6F0] px-2.5 py-1.5 text-[11px] font-bold text-[#09251C] hover:bg-[#09251C] hover:text-[#F8EADC]"
              >
                <ArrowLeftRight className="h-3 w-3" />
                Ders Değiştir
              </button>
            </div>
          </div>

          <div className="mb-2.5 px-1 text-xs font-bold tracking-wide text-[#09251C]/70">
            Vize Kapsamı (Yüksek Mertebeden Türeve Kadar)
          </div>

          <div className="space-y-1.5">
            {MAT101_MODULES.map((m, idx) => {
              const isSelected = topMode === 'learn' && moduleId === m.id;
              const isFirstAfterMidterm =
                m.midtermScope === 'after-midterm' &&
                (idx === 0 || MAT101_MODULES[idx - 1].midtermScope !== 'after-midterm');

              return (
                <React.Fragment key={m.id}>
                  {isFirstAfterMidterm && (
                    <div className="pt-3 pb-1">
                      <div className="flex items-center gap-2 border-t border-dashed border-[#A55704]/50 pt-2.5">
                        <span className="text-[11px] font-extrabold uppercase tracking-wide text-[#A55704]">
                          Final Konuları
                        </span>
                      </div>
                      <p className="mt-0.5 text-[10px] leading-snug text-slate-500">
                        Yüksek Mertebeden Türevler sonrası final içindir.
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
                      {m.tag}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold leading-snug text-[#09251C]">
                        {m.title}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                        <span className="truncate">
                          {m.chapterLabel} · {m.pageRange}
                        </span>
                        {m.midtermScope === 'full' && (
                          <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                            Vize
                          </span>
                        )}
                        {m.midtermScope === 'partial' && (
                          <span className="rounded bg-[#F3D2AF]/70 px-1.5 py-0.5 text-[10px] font-bold text-[#7C3F02]">
                            Vize (Son Konu)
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

          {/* Desktop-only Quick Shortcuts & Guarantees (hidden on Mobile/Tablet Home View) */}
          <div className="hidden lg:block">
            <hr className="my-4 border-[#09251C]/10" />

            {/* Quick Action Shortcut for Past Midterms, A4 & Study Sets */}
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
                10 Çıkmış Vize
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
                Tüm A4 Özet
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
                Hocanın Çalışma Soruları (3 Föy)
              </button>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
              <div className="font-bold">İzole MAT101 Kaynak Garantisi</div>
              <p className="mt-1 leading-relaxed text-emerald-900">
                Bu bölümde yalnızca yüklenen 210 sayfalık Lecture Notes ve 2022–2027 arası 10 çıkmış MAT101 vize PDF&apos;i kullanılır. BM103/BM101 içerikleri karıştırılmaz.
              </p>
            </div>

            <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
              <div className="font-bold">Vize Kapsamı &amp; Sınav Uyarısı</div>
              <p className="mt-1 leading-relaxed text-amber-900">
                Vizede sorulacak <strong>son konu Yüksek Mertebeden Türevler</strong>&apos;dir (Modül 5 · s. 117–118). Sonrasındaki konular vizede yoktur. İçerikler yardımcı amaçlıdır; kesinlik içermez.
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
          {/* Mobile & Tablet (< lg) Return to Home Overview Bar */}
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
              <span>Ana Sayfa / Modüller</span>
            </button>
            <span className="text-[11px] font-bold text-[#09251C]/75">
              {topMode === 'learn'
                ? `${activeModule.tag} · ${MAT101_SUBTAB_LABELS[subTab]}`
                : MAT101_TOP_MODE_LABELS[topMode]}
            </span>
          </div>

          {/* Desktop Extra Area: Clickable Strip to Open Ordered Calculus-1 Video Playlist */}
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
                    <span>Kalkülüs 1 Sıralı Video Ders Listesi (122 Video)</span>
                    <span className="rounded bg-[#F3D2AF] px-2 py-0.5 text-[10px] font-extrabold text-[#7C3F02]">
                      + Yüksek Mertebe Türevler (VİZE SON YER)
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Tüm oynatma listesindeki videoları konu başlıklarıyla sırayla gör; ilgili videoya veya MAT101 konusuna doğrudan geç.
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#A55704] px-3.5 py-2 text-xs font-bold text-[#F8EADC] transition-colors group-hover:bg-[#894603]">
                <span>Listeyi Aç</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}

          {topMode === 'learn' && (
            <WeeklyProgressProvider
              course="mat101"
              unitId={activeModule.id}
              defaultHapTotal={activeModule.hapBilgiler.length}
            >
              {/* Hero Header Card (clean title + description only, no action buttons) */}
              <section className="no-print rounded-xl bg-[#09251C] p-4 text-[#F8EADC] sm:p-6">
                <div className="min-w-0 max-w-3xl">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#F3D2AF] [overflow-wrap:anywhere]">
                    <span>
                      MAT101 Matematik I · {activeModule.tag} · {activeModule.chapterLabel} · {LECTURE_NOTES_LABEL} ({activeModule.pageRange})
                    </span>
                    {activeModule.midtermScope === 'full' && (
                      <span className="rounded bg-emerald-500/25 px-2 py-0.5 text-[11px] font-bold text-emerald-200">
                        Vize
                      </span>
                    )}
                    {activeModule.midtermScope === 'partial' && (
                      <span className="rounded bg-[#A55704]/35 px-2 py-0.5 text-[11px] font-bold text-[#F3D2AF]">
                        Vize · Son Konu: Yüksek Mertebeden Türevler (s. 117–118)
                      </span>
                    )}
                    {activeModule.midtermScope === 'after-midterm' && (
                      <span className="rounded bg-white/15 px-2 py-0.5 text-[11px] font-bold text-[#F8EADC]/90">
                        Final
                      </span>
                    )}
                  </div>
                  <h1 className="text-balance text-2xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-3xl">
                    {activeModule.title}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#F8EADC]/80">
                    {activeModule.desc}
                  </p>
                </div>

                {activeModule.midtermCutoffNote && (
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
                    <span>{activeModule.midtermCutoffNote}</span>
                  </div>
                )}
              </section>

              <WeeklyProgressBar
                unitTag={activeModule.tag}
                hapTotal={activeModule.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeModule.id] || {}).length}
                quizTotal={activeModule.quiz.length}
                activeSubTab={subTab}
                onJumpSubTab={(t) => handleSetSubTab(t)}
              />

              {/* Sub-tab Segmented Bar (centered) */}
              <div className="no-print flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#09251C]/10 bg-white p-2">
                {[
                  { id: 'interactive', label: 'İnteraktif Konu Anlatımı' },
                  { id: 'hap', label: `Hap Bilgiler (${activeModule.hapBilgiler.length})` },
                  { id: 'quiz', label: `Hızlı Soru Çöz (${activeModule.quiz.length})` },
                  { id: 'a4', label: 'A4 Özet' },
                  { id: 'slides', label: `Lecture Notes (${activeModule.slides.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSetSubTab(tab.id as MAT101SubTab)}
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
                <MAT101InteractiveLabs
                  module={activeModule}
                  onPeekSlide={(pFile, pLabel, sNum, mId) =>
                    handlePeekSlide(pFile, pLabel, sNum, mId)
                  }
                />
              )}

              {subTab === 'hap' && (
                <MAT101HapCards
                  module={activeModule}
                  onPeekSlide={handlePeekSlide}
                />
              )}

              {subTab === 'quiz' && (
                <MAT101QuickQuiz
                  module={activeModule}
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

              {subTab === 'a4' && <MAT101WeekA4View module={activeModule} />}

              {subTab === 'slides' && (
                <MAT101ModuleSlideReader
                  module={activeModule}
                  slideIdx={slideIdx}
                  onChangeSlideIdx={(idx) => {
                    setSlideIdx(idx);
                    const s = activeModule.slides[idx];
                    if (s) {
                      trackClarityTag('aktif_konu', `${activeModule.tag} - Sayfa ${s.n}: ${s.t}`);
                    }
                  }}
                />
              )}

              {/* Edge-pinned vertical-rectangle Prev / Next Module Footer */}
              <ModuleEdgeNav
                currentTag={activeModule.tag}
                currentTitle={activeModule.title}
                prevLabel={prevModule?.tag}
                onPrev={prevModule ? () => handleSelectModule(prevModule.id) : undefined}
                nextLabel={nextModule?.tag}
                nextSubLabel={nextModule?.midtermScope === 'after-midterm' ? '(Final)' : '(Vize)'}
                onNext={nextModule ? () => handleSelectModule(nextModule.id) : undefined}
              />
            </WeeklyProgressProvider>
          )}

          {topMode === 'midterms' && (
            <MAT101PastMidtermSolver
              onPeekSlide={(pFile, pLabel, sNum) => handlePeekSlide(pFile, pLabel, sNum)}
            />
          )}

          {topMode === 'study-questions' && (
            <MAT101StudyQuestionsView
              initialSetId={studySetId}
              onPeekSlide={(pFile, pLabel, sNum) => handlePeekSlide(pFile, pLabel, sNum)}
            />
          )}

          {topMode === 'slides' && (
            <MAT101AllSlidesView
              selectedModuleId={allSlidesModuleId}
              selectedSlideIdx={allSlidesIdx}
              directPageNum={directPdfPage}
              onSelectModule={(mId) => {
                setAllSlidesModuleId(mId);
                const mod = MAT101_MODULES.find((m) => m.id === mId);
                if (mod) {
                  trackClarityTag('aktif_konu', `${mod.tag} - ${mod.title}`);
                }
              }}
              onSelectSlideIdx={(idx) => {
                setAllSlidesIdx(idx);
                const mod = MAT101_MODULES.find((m) => m.id === allSlidesModuleId);
                const s = mod?.slides[idx];
                if (s && mod) {
                  trackClarityTag('aktif_konu', `${mod.tag} - Sayfa ${s.n}: ${s.t}`);
                }
              }}
            />
          )}

          {topMode === 'a4' && <MAT101AllA4View />}

          {topMode === 'videos' && (
            <MAT101VideoPlaylistView
              onNavigateToTopic={handleNavigateFromPlaylist}
              onBackToLearn={() => handleSetTopMode('learn')}
            />
          )}
        </main>
      </div>

      <MAT101SlidePeekModal
        peek={peekSlide}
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
