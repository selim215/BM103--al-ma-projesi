import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Printer,
  ArrowLeftRight,
  ArrowLeft,
  ChevronRight,
  Code2,
  Award,
  FileText,
  Sparkles,
} from 'lucide-react';
import { BM101_WEEKS } from '../data/bm101Weeks';
import { BM101_SOLVED_EXAMPLES } from '../data/bm101PracticeAndExams';
import { BM101_PLAYLIST_VIDEOS } from '../data/bm101Youtube';
import { BM101SubTab, BM101TopMode } from '../types/bm101';
import { BM101InteractiveLabs } from './BM101InteractiveLabs';
import { BM101SolvedExamples } from './BM101SolvedExamples';
import { BM101ExtraPractice } from './BM101ExtraPractice';
import { BM101ExamCenter } from './BM101ExamCenter';
import { BM101AllSlidesView, BM101WeekSlideReader } from './BM101SlideReader';
import {
  BM101AllA4View,
  BM101HapCards,
  BM101QuickQuiz,
  BM101WeekA4View,
} from './BM101HapAndQuizAndA4';
import { BM101SlidePeekModal, BM101SlidePeekTarget } from './BM101SlidePeekModal';
import { BM101VideoPlaylistView } from './BM101VideoPlaylistView';
import { YoutubeLogoIcon } from './YoutubeVideoLink';
import { ScrollToTopButton, SehaFooter } from './SiteFooterAndScrollTop';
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

interface BM101WorkspaceProps {
  onOpenCourseSelector: () => void;
  pendingSearchNav?: SearchNavigationTarget | null;
  onConsumeSearchNav?: () => void;
  onCrossCourseNavigate?: (target: SearchNavigationTarget) => void;
  selectorOpen?: boolean;
}

const BM101_TOP_MODE_LABELS: Record<BM101TopMode, string> = {
  learn: 'Haftalık Dersler',
  examples: 'Örnek Çözümleri',
  extra: 'Harici Sorular',
  slides: 'Slaytlar (PDF)',
  a4: 'A4 Özetler',
  exam: 'Vize Sınav Merkezi',
  videos: 'Video Dersler',
};

const BM101_SUBTAB_LABELS: Record<BM101SubTab, string> = {
  interactive: 'İnteraktif Laboratuvar & Bellek',
  slides: 'Görselli PDF Slaytları',
  examples: 'Örnek Çözümleri',
  hap: 'Hap Bilgiler',
  quiz: 'Hızlı Soru Çöz',
  a4: 'A4 Özet',
};

export const BM101Workspace: React.FC<BM101WorkspaceProps> = ({
  onOpenCourseSelector,
  pendingSearchNav,
  onConsumeSearchNav,
  onCrossCourseNavigate,
  selectorOpen = false,
}) => {
  const [topMode, setTopMode] = useState<BM101TopMode>('learn');
  const [mobileScreen, setMobileScreen] = useState<'home' | 'content'>('home');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(56);

  const [weekId, setWeekId] = useState<string>('w1');
  const [subTab, setSubTab] = useState<BM101SubTab>('interactive');
  const [slideIdx, setSlideIdx] = useState<number>(0);

  const [allSlidesWeekId, setAllSlidesWeekId] = useState<string>('w1');
  const [allSlidesIdx, setAllSlidesIdx] = useState<number>(0);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});
  const [peekSlide, setPeekSlide] = useState<BM101SlidePeekTarget | null>(null);

  const activeWeekIndex = Math.max(
    0,
    BM101_WEEKS.findIndex((w) => w.id === weekId)
  );
  const activeWeek = BM101_WEEKS[activeWeekIndex] || BM101_WEEKS[0];
  const prevWeek = activeWeekIndex > 0 ? BM101_WEEKS[activeWeekIndex - 1] : null;
  const nextWeek = activeWeekIndex < BM101_WEEKS.length - 1 ? BM101_WEEKS[activeWeekIndex + 1] : null;
  const weekExamplesCount = BM101_SOLVED_EXAMPLES.filter((e) => e.weekId === activeWeek.id).length;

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

  const handleSetTopMode = (mode: BM101TopMode) => {
    setTopMode(mode);
    setMobileScreen('content');
    const label = BM101_TOP_MODE_LABELS[mode] || mode;
    trackClarityTag('aktif_modul', label);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSetSubTab = (tab: BM101SubTab) => {
    setSubTab(tab);
    setMobileScreen('content');
    const label = BM101_SUBTAB_LABELS[tab] || tab;
    trackClarityTag('aktif_modul', label);
    trackClarityEvent('modul_degisti');
  };

  const handleSelectWeek = (id: string) => {
    setWeekId(id);
    setTopMode('learn');
    setSlideIdx(0);
    setMobileScreen('content');
    const target = BM101_WEEKS.find((w) => w.id === id);
    if (target) {
      trackClarityTag('aktif_konu', `${target.tag} - ${target.title}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWeekSubTab = (id: string, targetTab: BM101SubTab) => {
    setWeekId(id);
    setTopMode('learn');
    setSubTab(targetTab);
    setSlideIdx(0);
    setMobileScreen('content');
    const target = BM101_WEEKS.find((w) => w.id === id);
    if (target) {
      trackClarityTag('aktif_konu', `${target.tag} - ${target.title}`);
    }
    trackClarityTag('aktif_modul', BM101_SUBTAB_LABELS[targetTab] || targetTab);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePeekSlide = (
    pdfFile: string,
    pdfLabel: string,
    slideNum: number,
    targetWeekId?: string
  ) => {
    setPeekSlide({
      pdfFile,
      pdfLabel,
      slideNum,
      weekId: targetWeekId || activeWeek.id,
    });
    trackClarityTag('aktif_konu', `${pdfLabel} - Slayt ${slideNum}`);
  };

  const handleOpenFullReader = (targetWeekId: string, idx: number) => {
    setAllSlidesWeekId(targetWeekId);
    setAllSlidesIdx(idx >= 0 ? idx : 0);
    setTopMode('slides');
    setMobileScreen('content');
    const target = BM101_WEEKS.find((w) => w.id === targetWeekId);
    const s = target?.slides[idx];
    trackClarityTag(
      'aktif_konu',
      s && target ? `${target.tag} - Slayt ${s.n}: ${s.t}` : `${targetWeekId} - Slayt ${idx + 1}`
    );
  };

  const applyBm101SearchNav = useCallback((target: SearchNavigationTarget) => {
    if (target.kind === 'pdf-page' && target.pdfFile && target.pageNumber) {
      if (target.unitId) setWeekId(target.unitId);
      setPeekSlide({
        pdfFile: target.pdfFile,
        pdfLabel: target.pdfLabel || target.pdfFile,
        slideNum: target.pageNumber,
        weekId: target.unitId,
      });
      trackClarityTag('aktif_konu', `${target.pdfLabel || target.pdfFile} - Slayt ${target.pageNumber}`);
      return;
    }
    if (target.topMode === 'extra') {
      setTopMode('extra');
      trackClarityTag('aktif_modul', 'Harici Sorular');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'exam') {
      setTopMode('exam');
      trackClarityTag('aktif_modul', 'Vize Sınav Merkezi');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'examples') {
      setTopMode('examples');
      trackClarityTag('aktif_modul', 'Örnek Çözümleri');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'slides') {
      if (target.unitId) setAllSlidesWeekId(target.unitId);
      setAllSlidesIdx(target.slideIdx ?? 0);
      setTopMode('slides');
      trackClarityTag('aktif_modul', 'Slaytlar (PDF)');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'a4') {
      setTopMode('a4');
      trackClarityTag('aktif_modul', 'A4 Özetler');
      trackClarityEvent('modul_degisti');
    } else if (target.topMode === 'videos') {
      setTopMode('videos');
      trackClarityTag('aktif_modul', 'Video Dersler');
      trackClarityEvent('modul_degisti');
    } else {
      if (target.unitId) setWeekId(target.unitId);
      setTopMode('learn');
      if (target.subTab === 'slides') {
        setSubTab('slides');
        setSlideIdx(target.slideIdx ?? 0);
      } else if (target.subTab === 'hap') {
        setSubTab('hap');
      } else if (target.subTab === 'a4') {
        setSubTab('a4');
      } else if (target.subTab === 'examples') {
        setSubTab('examples');
      } else {
        setSubTab('interactive');
        setSlideIdx(0);
      }
    }
    setMobileScreen('content');
    const topicName = target.unitId
      ? BM101_WEEKS.find((w) => w.id === target.unitId)?.title || target.unitId
      : target.pdfLabel || 'BM101 Konu';
    trackClarityTag('aktif_konu', topicName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (pendingSearchNav && pendingSearchNav.course === 'bm101') {
      applyBm101SearchNav(pendingSearchNav);
      onConsumeSearchNav?.();
    }
  }, [pendingSearchNav, applyBm101SearchNav, onConsumeSearchNav]);

  const handleSearchResult = (target: SearchNavigationTarget) => {
    const topicName = target.unitId
      ? BM101_WEEKS.find((w) => w.id === target.unitId)?.title || target.unitId
      : target.pdfLabel || 'BM101 Konu';
    trackClarityTag('aktif_konu', topicName);
    if (target.course === 'bm101') {
      applyBm101SearchNav(target);
    } else {
      trackClarityEvent('ders_secildi');
      onCrossCourseNavigate?.(target);
    }
  };

  const drawerTopNavItems: DrawerTopNavItem[] = [
    {
      id: 'examples',
      label: 'Örnek Çözümleri',
      subtitle: 'Adım Adım C Programlama & Bellek',
      isActive: topMode === 'examples',
      icon: <Code2 className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('examples'),
    },
    {
      id: 'extra',
      label: 'Harici Sorular',
      subtitle: 'Ekstra Uygulama & Sınav Tarzı Sorular',
      isActive: topMode === 'extra',
      icon: <Sparkles className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('extra'),
    },
    {
      id: 'slides',
      label: 'Slaytlar (17 PDF)',
      subtitle: '10 Teorik + 7 Lab Slayt Arşivi',
      isActive: topMode === 'slides',
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('slides'),
    },
    {
      id: 'a4',
      label: 'A4 Özetler',
      subtitle: 'Yazdırılabilir C Dili Özet Sayfaları',
      isActive: topMode === 'a4',
      icon: <Printer className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('a4'),
    },
    {
      id: 'exam',
      label: 'Vize Sınav Merkezi',
      subtitle: 'Deneme & Vize Simülasyonu',
      isActive: topMode === 'exam',
      icon: <Award className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('exam'),
    },
    {
      id: 'videos',
      label: 'Video Dersler',
      subtitle: `C Programlama · ${BM101_PLAYLIST_VIDEOS.length} Video`,
      isActive: topMode === 'videos',
      icon: <YoutubeLogoIcon className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('videos'),
    },
  ];

  const drawerModules: DrawerModuleGroup[] = BM101_WEEKS.map((w) => {
    const isWeekActive = topMode === 'learn' && weekId === w.id && mobileScreen === 'content';
    const wExamplesCount = BM101_SOLVED_EXAMPLES.filter((e) => e.weekId === w.id).length;

    return {
      id: w.id,
      tag: w.tag,
      title: w.title,
      subtitle: `${w.pdfName} + ${w.labPdfName}`,
      isActive: topMode === 'learn' && weekId === w.id,
      actions: [
        {
          id: `${w.id}-interactive`,
          kind: 'interactive',
          label: 'İnteraktif Laboratuvar & Bellek',
          isActive: isWeekActive && subTab === 'interactive',
          onSelect: () => handleSelectWeekSubTab(w.id, 'interactive'),
        },
        {
          id: `${w.id}-slides`,
          kind: 'slides',
          label: `Görselli PDF Slaytları (${w.slides.length})`,
          isActive: isWeekActive && subTab === 'slides',
          onSelect: () => handleSelectWeekSubTab(w.id, 'slides'),
        },
        {
          id: `${w.id}-examples`,
          kind: 'examples',
          label: `Örnek Çözümleri (${wExamplesCount})`,
          isActive: isWeekActive && subTab === 'examples',
          onSelect: () => handleSelectWeekSubTab(w.id, 'examples'),
        },
        {
          id: `${w.id}-hap`,
          kind: 'hap',
          label: `Hap Bilgiler (${w.hapBilgiler.length})`,
          isActive: isWeekActive && subTab === 'hap',
          onSelect: () => handleSelectWeekSubTab(w.id, 'hap'),
        },
        {
          id: `${w.id}-quiz`,
          kind: 'quiz',
          label: `Hızlı Soru Çöz (${w.quiz.length})`,
          isActive: isWeekActive && subTab === 'quiz',
          onSelect: () => handleSelectWeekSubTab(w.id, 'quiz'),
        },
        {
          id: `${w.id}-a4`,
          kind: 'a4',
          label: 'A4 Özet',
          isActive: isWeekActive && subTab === 'a4',
          onSelect: () => handleSelectWeekSubTab(w.id, 'a4'),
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
              BM101 Bilgisayar Programlama I (C Dili)
            </button>
          </div>

          {/* Zone 2: Desktop Nav Links */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
            {[
              { id: 'learn', label: 'Haftalık Dersler' },
              { id: 'examples', label: 'Örnek Çözümleri' },
              { id: 'extra', label: 'Harici Sorular' },
              { id: 'exam', label: 'Vize Sınav Merkezi' },
              { id: 'videos', label: 'Video Dersler', isVideo: true },
            ].map((nav) => {
              const active = topMode === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleSetTopMode(nav.id as BM101TopMode)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 py-1 text-xs font-semibold transition-colors xl:text-sm ${
                    active
                      ? 'border-[#F3D2AF] text-[#F8EADC]'
                      : 'border-transparent text-[#F8EADC]/75 hover:border-[#F3D2AF]/60 hover:text-[#F8EADC]'
                  }`}
                >
                  {nav.isVideo && <YoutubeLogoIcon className="h-3.5 w-3.5" />}
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Desktop-only Primary CTA (removed on Mobile & Tablet < lg) */}
          <div className="hidden shrink-0 lg:block">
            <button
              type="button"
              onClick={() => handleSetTopMode('exam')}
              className="shrink-0 whitespace-nowrap rounded-lg bg-[#A55704] px-4 py-2 text-xs font-bold text-[#F8EADC] transition-colors hover:bg-[#894603]"
            >
              Vize Çöz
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
        courseCode="BM101"
        courseFullTitle="BM101 Bilgisayar Programlama I (C Dili)"
        activeModuleId={weekId}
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
        {/* Sidebar (On < lg Home View: ONLY Konu Arama, Aktif Ders & Hafta Listesi) */}
        <aside
          className={`${
            mobileScreen === 'home' ? 'block' : 'hidden lg:block'
          } no-print sidebar-scroll rounded-xl border border-[#09251C]/15 bg-[#F5ECE0] p-3.5 shadow-sm sm:p-4 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6.25rem)] lg:overflow-y-auto lg:overscroll-contain`}
        >
          {/* Top Topic & PDF Search */}
          <SidebarTopicSearch
            activeCourse="bm101"
            onSelectResult={handleSearchResult}
          />

          {/* Course Switcher Box */}
          <div className="mb-4 rounded-lg border border-sky-300/80 bg-white p-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#09251C]">
                <Code2 className="h-3.5 w-3.5 shrink-0 text-sky-700" />
                Aktif Ders: BM101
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

          <div className="mb-3 px-2 text-xs font-bold tracking-wide text-[#09251C]/70">
            BM101 Konular &amp; Laboratuvarlar
          </div>

          <div className="space-y-1.5">
            {BM101_WEEKS.map((w) => {
              const isSelected = topMode === 'learn' && weekId === w.id;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => handleSelectWeek(w.id)}
                  className={`flex w-full items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-[#A55704]/45 bg-white shadow-xs'
                      : 'border-transparent bg-white/65 hover:border-[#A55704]/25 hover:bg-white'
                  }`}
                >
                  <span
                    className={`mt-0.5 shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-bold ${
                      isSelected ? 'bg-[#A55704] text-[#F8EADC]' : 'bg-[#09251C] text-[#F8EADC]'
                    }`}
                  >
                    {w.tag}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-snug text-[#09251C]">
                      {w.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-slate-500">
                      {w.pdfName} + {w.labPdfName}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Desktop-only Quick Links & Guarantees (hidden on Mobile/Tablet Home View) */}
          <div className="hidden lg:block">
            <hr className="my-4 border-[#09251C]/10" />

            {/* Quick Secondary Links inside Sidebar */}
            <div className="mb-4 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleSetTopMode('slides')}
                className={`rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  topMode === 'slides'
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                    : 'border-[#09251C]/15 bg-white text-[#09251C] hover:bg-[#FAF6F0]'
                }`}
              >
                17 PDF Arşivi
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
                onClick={() => handleSetTopMode('videos')}
                className={`col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-bold transition-colors ${
                  topMode === 'videos'
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                    : 'border-[#09251C]/20 bg-white text-[#09251C] hover:bg-[#F8EADC]/50'
                }`}
              >
                <YoutubeLogoIcon className="h-3.5 w-3.5" />
                Video Dersler ({BM101_PLAYLIST_VIDEOS.length} Video)
              </button>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
              <div className="font-bold">İzole BM101 Kaynak Garantisi</div>
              <p className="mt-1 leading-relaxed text-emerald-900">
                Bu bölümde yalnızca yüklenen 10 ders ve 7 laboratuvar BM101 PDF&apos;i kullanılır. BM103 içerikleri kesinlikle karıştırılmaz.
              </p>
            </div>

            <div className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50/80 p-3 text-xs text-amber-950">
              <div className="font-bold">Bilgilendirme &amp; Sınav Uyarısı</div>
              <p className="mt-1 leading-relaxed text-amber-900">
                Bu içerikler yalnızca vizelere yardımcı olunması için hazırlanılmıştır. Kesinlik içermez; sınav soruları farklılık gösterebilir.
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
              <span>Ana Sayfa / Konular</span>
            </button>
            <span className="text-[11px] font-bold text-[#09251C]/75">
              {topMode === 'learn'
                ? `${activeWeek.tag} · ${BM101_SUBTAB_LABELS[subTab]}`
                : BM101_TOP_MODE_LABELS[topMode]}
            </span>
          </div>

          {/* Desktop Extra Area: Clickable Strip to Open Ordered C Programming Video Playlist */}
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
                    <span>C Programlama ve Algoritma Mantığı Video Dersleri ({BM101_PLAYLIST_VIDEOS.length} Video)</span>
                    <span className="rounded bg-[#F3D2AF] px-2 py-0.5 text-[10px] font-extrabold text-[#7C3F02]">
                      Fehmi UYAR · Ders 1–10 Uyumlu
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Tüm oynatma listesindeki videoları konu gruplarıyla sırayla gör; ilgili videoya veya BM101 haftasına doğrudan geç.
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
              course="bm101"
              unitId={activeWeek.id}
              defaultHapTotal={activeWeek.hapBilgiler.length}
            >
              <section className="no-print rounded-xl bg-[#09251C] p-4 text-[#F8EADC] sm:p-6">
                <div className="min-w-0 max-w-3xl">
                  <div className="mb-1 text-xs font-semibold text-[#F3D2AF] [overflow-wrap:anywhere]">
                    Teorik: Dr. Hüseyin Temuçin · Lab: Arş. Gör. Kevser Özdem Karaca · {activeWeek.tag} · {activeWeek.pdfName} &amp; {activeWeek.labPdfName}
                  </div>
                  <h1 className="text-balance text-2xl font-extrabold leading-tight [overflow-wrap:anywhere] sm:text-3xl">
                    {activeWeek.title}
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-[#F8EADC]/80">
                    {activeWeek.desc}
                  </p>
                </div>
              </section>

              <WeeklyProgressBar
                unitTag={activeWeek.tag}
                hapTotal={activeWeek.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeWeek.id] || {}).length}
                quizTotal={activeWeek.quiz.length}
                activeSubTab={subTab}
                onJumpSubTab={(t) => handleSetSubTab(t)}
              />

              {/* Sub-tab Segmented Bar (centered) */}
              <div className="no-print flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-[#09251C]/10 bg-white p-2">
                {[
                  { id: 'interactive', label: 'İnteraktif Laboratuvar & Bellek' },
                  { id: 'slides', label: `Görselli PDF Slaytları (${activeWeek.slides.length})` },
                  { id: 'examples', label: `Örnek Çözümleri (${weekExamplesCount})` },
                  { id: 'hap', label: `Hap Bilgiler (${activeWeek.hapBilgiler.length})` },
                  { id: 'quiz', label: `Hızlı Soru Çöz (${activeWeek.quiz.length})` },
                  { id: 'a4', label: 'A4 Özet' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSetSubTab(tab.id as BM101SubTab)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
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
                <BM101InteractiveLabs
                  week={activeWeek}
                  onPeekSlide={(pFile, pLabel, sNum) =>
                    handlePeekSlide(pFile, pLabel, sNum, activeWeek.id)
                  }
                />
              )}

              {subTab === 'slides' && (
                <BM101WeekSlideReader
                  week={activeWeek}
                  slideIdx={slideIdx}
                  onChangeSlideIdx={(idx) => {
                    setSlideIdx(idx);
                    const s = activeWeek.slides[idx];
                    if (s) {
                      trackClarityTag('aktif_konu', `${activeWeek.tag} - Slayt ${s.n}: ${s.t}`);
                    }
                  }}
                />
              )}

              {subTab === 'examples' && (
                <BM101SolvedExamples
                  filterWeekId={activeWeek.id}
                  onPeekSlide={handlePeekSlide}
                />
              )}

              {subTab === 'hap' && (
                <BM101HapCards week={activeWeek} onPeekSlide={handlePeekSlide} />
              )}

              {subTab === 'quiz' && (
                <BM101QuickQuiz
                  week={activeWeek}
                  answers={quizAnswers[activeWeek.id] || {}}
                  onSelect={(qIdx, oIdx) =>
                    setQuizAnswers((prev) => ({
                      ...prev,
                      [activeWeek.id]: {
                        ...(prev[activeWeek.id] || {}),
                        [qIdx]: oIdx,
                      },
                    }))
                  }
                  onReset={() => {
                    setQuizAnswers((prev) => ({
                      ...prev,
                      [activeWeek.id]: {},
                    }));
                  }}
                  onPeekSlide={handlePeekSlide}
                />
              )}

              {subTab === 'a4' && <BM101WeekA4View week={activeWeek} />}

              <ModuleEdgeNav
                currentTag={activeWeek.tag}
                currentTitle={activeWeek.title}
                prevLabel={prevWeek?.tag}
                onPrev={prevWeek ? () => handleSelectWeek(prevWeek.id) : undefined}
                nextLabel={nextWeek?.tag}
                onNext={nextWeek ? () => handleSelectWeek(nextWeek.id) : undefined}
              />
            </WeeklyProgressProvider>
          )}

          {topMode === 'examples' && (
            <BM101SolvedExamples onPeekSlide={handlePeekSlide} />
          )}

          {topMode === 'extra' && (
            <BM101ExtraPractice onPeekSlide={handlePeekSlide} />
          )}

          {topMode === 'slides' && (
            <BM101AllSlidesView
              selectedWeekId={allSlidesWeekId}
              selectedSlideIdx={allSlidesIdx}
              onSelectWeek={(wId) => {
                setAllSlidesWeekId(wId);
                const target = BM101_WEEKS.find((w) => w.id === wId);
                if (target) {
                  trackClarityTag('aktif_konu', `${target.tag} - ${target.title}`);
                }
              }}
              onSelectSlideIdx={(idx) => {
                setAllSlidesIdx(idx);
                const target = BM101_WEEKS.find((w) => w.id === allSlidesWeekId);
                const s = target?.slides[idx];
                if (s && target) {
                  trackClarityTag('aktif_konu', `${target.tag} - Slayt ${s.n}: ${s.t}`);
                }
              }}
            />
          )}

          {topMode === 'a4' && <BM101AllA4View />}

          {topMode === 'exam' && (
            <BM101ExamCenter onPeekSlide={handlePeekSlide} />
          )}

          {topMode === 'videos' && (
            <BM101VideoPlaylistView
              onNavigateToWeek={(wId) => handleSelectWeek(wId)}
              onBackToLearn={() => handleSetTopMode('learn')}
            />
          )}
        </main>
      </div>

      <BM101SlidePeekModal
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
