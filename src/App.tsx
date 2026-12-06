import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Printer,
  ArrowLeftRight,
  ArrowLeft,
  Cpu,
  Award,
  FileText,
} from 'lucide-react';
import { WEEKS } from './data/bm103Data';
import { SubTab, TopMode } from './types/course';
import { AppModeChoice, CourseChoice } from './types/bm101';
import { InteractiveLabs } from './components/InteractiveLabs';
import { HapCards } from './components/HapCards';
import { QuickQuiz } from './components/QuickQuiz';
import { AllA4View, WeekA4View } from './components/A4Summary';
import { AllSlidesView, WeekSlideReader } from './components/SlideReader';
import { ExamCenter } from './components/ExamCenter';
import { SlidePeekModal } from './components/SlidePeekModal';
import { CourseSelectorModal } from './components/CourseSelectorModal';
import { BM101Workspace } from './components/BM101Workspace';
import { MAT101Workspace } from './components/MAT101Workspace';
import { FIZ103Workspace } from './components/FIZ103Workspace';
import { SchedulerWorkspace } from './components/SchedulerWorkspace';
import { ScrollToTopButton, SehaFooter } from './components/SiteFooterAndScrollTop';
import { SidebarTopicSearch } from './components/SidebarTopicSearch';
import {
  DrawerModuleGroup,
  DrawerTopNavItem,
  MenuToRightArrowButton,
  MobileCourseDrawer,
  useMobileLeftDrawerSwipe,
} from './components/MobileCourseDrawer';
import { SearchNavigationTarget } from './utils/topicSearch';
import { trackClarityTag, trackClarityEvent } from './utils/analytics';
import { ModuleEdgeNav } from './components/SwipeDeckPrimitives';
import { WeeklyProgressProvider } from './utils/weeklyProgress';
import { WeeklyProgressBar } from './components/WeeklyProgressBar';

const COURSE_DISPLAY_NAMES: Record<AppModeChoice, string> = {
  bm103: 'BM103',
  bm101: 'BM101',
  mat101: 'MAT101',
  fiz103: 'FIZ103',
  scheduler: 'Ders Programı Tasarla',
};

const BM103_MODE_LABELS: Record<TopMode, string> = {
  learn: 'Haftalık Dersler',
  slides: 'PDF Sayfaları',
  a4: 'A4 Özetler',
  exam: 'Vize Sınav Merkezi',
};

const BM103_SUBTAB_LABELS: Record<SubTab, string> = {
  interactive: 'İnteraktif Konu Anlatımı',
  hap: 'Hap Bilgiler',
  quiz: 'Hızlı Soru Çöz',
  a4: 'Kapsamlı Özet (A4/PDF)',
  slides: 'PDF Sayfaları',
};

export default function App() {
  const [courseChoice, setCourseChoice] = useState<AppModeChoice | null>(null);
  const [selectorOpen, setSelectorOpen] = useState<boolean>(true);
  const [mobileScreen, setMobileScreen] = useState<'home' | 'content'>('home');
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(56);

  const [topMode, setTopMode] = useState<TopMode>('learn');
  const [weekId, setWeekId] = useState<string>('w1');
  const [subTab, setSubTab] = useState<SubTab>('interactive');
  const [slideIdx, setSlideIdx] = useState<number>(0);

  const [allSlidesWeekId, setAllSlidesWeekId] = useState<string>('w1');
  const [allSlidesIdx, setAllSlidesIdx] = useState<number>(0);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, Record<number, number>>>({});

  const [peekSlide, setPeekSlide] = useState<{ weekId: string; slideNum: number } | null>(null);
  const [pendingSearchNav, setPendingSearchNav] = useState<SearchNavigationTarget | null>(null);

  const activeWeekIndex = Math.max(
    0,
    WEEKS.findIndex((w) => w.id === weekId)
  );
  const activeWeek = WEEKS[activeWeekIndex] || WEEKS[0];
  const prevWeek = activeWeekIndex > 0 ? WEEKS[activeWeekIndex - 1] : null;
  const nextWeek = activeWeekIndex < WEEKS.length - 1 ? WEEKS[activeWeekIndex + 1] : null;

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
  }, [courseChoice]);

  useMobileLeftDrawerSwipe({
    enabled: !selectorOpen && !peekSlide && (!courseChoice || courseChoice === 'bm103'),
    isOpen: drawerOpen,
    onOpen: () => setDrawerOpen(true),
    onClose: () => setDrawerOpen(false),
  });

  const applyBm103SearchNav = useCallback((target: SearchNavigationTarget) => {
    if (target.topMode === 'exam') {
      setTopMode('exam');
    } else if (target.topMode === 'a4') {
      setTopMode('a4');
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
      } else {
        setSubTab('interactive');
        setSlideIdx(0);
      }
    }
    setMobileScreen('content');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Initial page load clarity tracking
  useEffect(() => {
    trackClarityTag('aktif_ders', 'BM103');
    trackClarityTag('aktif_modul', 'Haftalık Dersler');
    trackClarityTag('aktif_konu', `${activeWeek.tag}: ${activeWeek.title}`);
  }, []);

  const handleSetTopMode = (mode: TopMode) => {
    setTopMode(mode);
    setMobileScreen('content');
    trackClarityTag('aktif_modul', BM103_MODE_LABELS[mode] || mode);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSetSubTab = (tab: SubTab) => {
    setSubTab(tab);
    setMobileScreen('content');
    trackClarityTag('aktif_modul', BM103_SUBTAB_LABELS[tab] || tab);
    trackClarityEvent('modul_degisti');
  };

  useEffect(() => {
    if (
      (!courseChoice || courseChoice === 'bm103') &&
      pendingSearchNav &&
      pendingSearchNav.course === 'bm103'
    ) {
      applyBm103SearchNav(pendingSearchNav);
      setPendingSearchNav(null);
    }
  }, [courseChoice, pendingSearchNav, applyBm103SearchNav]);

  const handleSearchNavigation = (target: SearchNavigationTarget) => {
    if (target.course === 'bm103') {
      applyBm103SearchNav(target);
      return;
    }
    setPendingSearchNav(target);
    setCourseChoice(target.course);
    setSelectorOpen(false);
    trackClarityTag('aktif_ders', COURSE_DISPLAY_NAMES[target.course] || target.course.toUpperCase());
    trackClarityEvent('ders_secildi');
  };

  const handleSelectCourse = (choice: AppModeChoice) => {
    setCourseChoice(choice);
    setSelectorOpen(false);
    setDrawerOpen(false);
    setMobileScreen('home');
    const name = COURSE_DISPLAY_NAMES[choice] || String(choice).toUpperCase();
    trackClarityTag('aktif_ders', name);
    trackClarityEvent('ders_secildi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWeek = (id: string) => {
    setWeekId(id);
    setTopMode('learn');
    setSlideIdx(0);
    setMobileScreen('content');
    const w = WEEKS.find((item) => item.id === id);
    if (w) trackClarityTag('aktif_konu', `${w.tag}: ${w.title}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectWeekSubTab = (id: string, targetTab: SubTab) => {
    setWeekId(id);
    setTopMode('learn');
    setSubTab(targetTab);
    setSlideIdx(0);
    setMobileScreen('content');
    const w = WEEKS.find((item) => item.id === id);
    if (w) trackClarityTag('aktif_konu', `${w.tag}: ${w.title}`);
    trackClarityTag('aktif_modul', BM103_SUBTAB_LABELS[targetTab] || targetTab);
    trackClarityEvent('modul_degisti');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFullReader = (targetWeekId: string, slideNum: number) => {
    const w = WEEKS.find((x) => x.id === targetWeekId);
    if (!w) return;
    const idx = w.slides.findIndex((s) => s.n === slideNum);
    setAllSlidesWeekId(targetWeekId);
    setAllSlidesIdx(idx >= 0 ? idx : 0);
    setTopMode('slides');
    setMobileScreen('content');
    trackClarityTag('aktif_konu', `${w.tag} - Sayfa ${slideNum}`);
  };

  const handlePeekSlideBySource = (srcLabel: string) => {
    let targetWeekId = 'w2';
    if (srcLabel.includes('Ders Tanıtımı')) targetWeekId = 'w1';
    else {
      const match = srcLabel.match(/Hafta\s*(\d+)/i);
      if (match) targetWeekId = `w${match[1]}`;
    }
    const pageMatch = srcLabel.match(/(?:Sayfa|Slayt)\s*(\d+)/i);
    const slideNum = pageMatch ? parseInt(pageMatch[1], 10) : 1;
    setPeekSlide({ weekId: targetWeekId, slideNum });
    trackClarityTag('aktif_konu', srcLabel);
  };

  const bm103DrawerTopNavItems: DrawerTopNavItem[] = [
    {
      id: 'slides',
      label: 'PDF Sayfaları',
      subtitle: `${WEEKS.length} Hafta Ders Slayt Arşivi`,
      isActive: topMode === 'slides',
      icon: <FileText className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('slides'),
    },
    {
      id: 'a4',
      label: 'A4 Özetler',
      subtitle: 'Yazdırılabilir Kapsamlı Özetler',
      isActive: topMode === 'a4',
      icon: <Printer className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('a4'),
    },
    {
      id: 'exam',
      label: 'Vize Sınav Merkezi',
      subtitle: '3 Vize Senaryosu & Çözüm Rehberi',
      isActive: topMode === 'exam',
      icon: <Award className="h-4 w-4" />,
      onSelect: () => handleSetTopMode('exam'),
    },
  ];

  const bm103DrawerModules: DrawerModuleGroup[] = WEEKS.map((w) => {
    const isWeekActive = topMode === 'learn' && weekId === w.id && mobileScreen === 'content';
    return {
      id: w.id,
      tag: w.tag,
      title: w.title,
      subtitle: w.pdfName,
      isActive: topMode === 'learn' && weekId === w.id,
      actions: [
        {
          id: `${w.id}-interactive`,
          kind: 'interactive',
          label: 'İnteraktif Laboratuvar',
          isActive: isWeekActive && subTab === 'interactive',
          onSelect: () => handleSelectWeekSubTab(w.id, 'interactive'),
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
          label: 'Kapsamlı Özet (A4/PDF)',
          isActive: isWeekActive && subTab === 'a4',
          onSelect: () => handleSelectWeekSubTab(w.id, 'a4'),
        },
        {
          id: `${w.id}-slides`,
          kind: 'slides',
          label: `PDF Sayfaları (${w.slides.length})`,
          isActive: isWeekActive && subTab === 'slides',
          onSelect: () => handleSelectWeekSubTab(w.id, 'slides'),
        },
      ],
    };
  });

  return (
    <>
      {courseChoice === 'bm101' ? (
        <BM101Workspace
          onOpenCourseSelector={() => setSelectorOpen(true)}
          pendingSearchNav={pendingSearchNav}
          onConsumeSearchNav={() => setPendingSearchNav(null)}
          onCrossCourseNavigate={(target) => {
            setPendingSearchNav(target);
            setCourseChoice(target.course);
          }}
          selectorOpen={selectorOpen}
        />
      ) : courseChoice === 'mat101' ? (
        <MAT101Workspace
          onOpenCourseSelector={() => setSelectorOpen(true)}
          pendingSearchNav={pendingSearchNav}
          onConsumeSearchNav={() => setPendingSearchNav(null)}
          onCrossCourseNavigate={(target) => {
            setPendingSearchNav(target);
            setCourseChoice(target.course);
          }}
          selectorOpen={selectorOpen}
        />
      ) : courseChoice === 'fiz103' ? (
        <FIZ103Workspace
          onOpenCourseSelector={() => setSelectorOpen(true)}
          pendingSearchNav={pendingSearchNav}
          onConsumeSearchNav={() => setPendingSearchNav(null)}
          onCrossCourseNavigate={(target) => {
            setPendingSearchNav(target);
            setCourseChoice(target.course);
          }}
          selectorOpen={selectorOpen}
        />
      ) : courseChoice === 'scheduler' ? (
        <SchedulerWorkspace
          onOpenCourseSelector={() => setSelectorOpen(true)}
          selectorOpen={selectorOpen}
        />
      ) : (
        <div
          className={`flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-[#FAF6F0] text-[#09251C] ${
            selectorOpen ? 'pointer-events-none select-none' : ''
          }`}
        >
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
                  BM103 Bilgisayar Mühendisliğinin Temelleri
                </button>
              </div>

              {/* Zone 2: Desktop single-line text nav links */}
              <nav className="hidden items-center gap-6 lg:flex">
                {[
                  { id: 'learn', label: 'Haftalık Dersler' },
                  { id: 'slides', label: 'PDF Sayfaları' },
                  { id: 'a4', label: 'A4 Özetler' },
                  { id: 'exam', label: 'Vize Sınav Merkezi' },
                ].map((nav) => {
                  const active = topMode === nav.id;
                  return (
                    <button
                      key={nav.id}
                      type="button"
                      onClick={() => handleSetTopMode(nav.id as TopMode)}
                      className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-semibold transition-colors ${
                        active
                          ? 'border-[#F3D2AF] text-[#F8EADC]'
                          : 'border-transparent text-[#F8EADC]/75 hover:border-[#F3D2AF]/60 hover:text-[#F8EADC]'
                      }`}
                    >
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
            courseCode="BM103"
            courseFullTitle="BM103 Bilgisayar Mühendisliğinin Temelleri"
            activeModuleId={weekId}
            isOnHomeOverview={mobileScreen === 'home'}
            topNavItems={bm103DrawerTopNavItems}
            modules={bm103DrawerModules}
            onGoHome={() => {
              setMobileScreen('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSwitchCourse={() => setSelectorOpen(true)}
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
                activeCourse="bm103"
                onSelectResult={handleSearchNavigation}
              />

              {/* Course Switcher Box */}
              <div className="mb-4 rounded-lg border border-red-300/70 bg-white p-3 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#09251C]">
                    <Cpu className="h-3.5 w-3.5 shrink-0 text-red-700" />
                    Aktif Ders: BM103
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectorOpen(true)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#09251C]/20 bg-[#FAF6F0] px-2.5 py-1.5 text-[11px] font-bold text-[#09251C] hover:bg-[#09251C] hover:text-[#F8EADC]"
                  >
                    <ArrowLeftRight className="h-3 w-3" />
                    Ders Değiştir
                  </button>
                </div>
              </div>

              <div className="mb-3 px-2 text-xs font-bold tracking-wide text-[#09251C]/70">
                Vize Konuları ve Haftalar
              </div>

              <div className="space-y-1.5">
                {WEEKS.map((w) => {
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
                          {w.pdfName}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop-only Info & Warning Cards (hidden on Mobile/Tablet Home View) */}
              <div className="hidden lg:block">
                <hr className="my-4 border-[#09251C]/10" />

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-950">
                  <div className="font-bold">Vize Kapsamı ve Kaynak Sadakati</div>
                  <p className="mt-1 leading-relaxed text-emerald-900">
                    Buradaki tüm modüller vize sınavı kapsamındadır. İçerikler ve hocanın soru metodlarına özel 3 vize senaryosu yalnızca BM103 ders PDF&apos;lerine dayalıdır.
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

            {/* Main Content Area */}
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
                    ? `${activeWeek.tag} · ${BM103_SUBTAB_LABELS[subTab]}`
                    : BM103_MODE_LABELS[topMode]}
                </span>
              </div>

              {topMode === 'learn' && (
                <WeeklyProgressProvider
                  course="bm103"
                  unitId={activeWeek.id}
                  defaultHapTotal={activeWeek.hapBilgiler.length}
                >
                  {/* Hero Header Card (clean title + description only, no action buttons) */}
                  <section className="no-print rounded-xl bg-[#09251C] p-4 text-[#F8EADC] sm:p-6">
                    <div className="min-w-0 max-w-3xl">
                      <div className="mb-1 text-xs font-semibold text-[#F3D2AF] [overflow-wrap:anywhere]">
                        Doç. Dr. Feyza YILDIRIM OKAY · {activeWeek.tag} · {activeWeek.pdfName}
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
                      { id: 'interactive', label: 'İnteraktif Konu Anlatımı' },
                      { id: 'hap', label: `Hap Bilgiler (${activeWeek.hapBilgiler.length})` },
                      { id: 'quiz', label: `Hızlı Soru Çöz (${activeWeek.quiz.length})` },
                      { id: 'a4', label: 'Kapsamlı Özet (A4/PDF)' },
                      { id: 'slides', label: `PDF Sayfaları (${activeWeek.slides.length})` },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleSetSubTab(tab.id as SubTab)}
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

                  {/* Active Sub-tab Content */}
                  {subTab === 'interactive' && (
                    <InteractiveLabs
                      week={activeWeek}
                      onPeekSlide={(wId, sNum) => setPeekSlide({ weekId: wId, slideNum: sNum })}
                      onJumpToWeek={(targetId) => handleSelectWeek(targetId)}
                    />
                  )}

                  {subTab === 'hap' && (
                    <HapCards
                      week={activeWeek}
                      onPeekSlide={(wId, sNum) => setPeekSlide({ weekId: wId, slideNum: sNum })}
                    />
                  )}

                  {subTab === 'quiz' && (
                    <QuickQuiz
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
                    />
                  )}

                  {subTab === 'a4' && <WeekA4View week={activeWeek} />}

                  {subTab === 'slides' && (
                    <WeekSlideReader
                      week={activeWeek}
                      slideIdx={slideIdx}
                      onChangeSlideIdx={(idx) => {
                        setSlideIdx(idx);
                        const s = activeWeek.slides[idx];
                        if (s) {
                          trackClarityTag('aktif_konu', `${activeWeek.tag} - Sayfa ${s.n}: ${s.t}`);
                        }
                      }}
                    />
                  )}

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

              {topMode === 'slides' && (
                <AllSlidesView
                  selectedWeekId={allSlidesWeekId}
                  selectedSlideIdx={allSlidesIdx}
                  onSelectWeek={(wId) => {
                    setAllSlidesWeekId(wId);
                    const targetW = WEEKS.find((w) => w.id === wId);
                    if (targetW) {
                      trackClarityTag('aktif_konu', `${targetW.tag} - ${targetW.title}`);
                    }
                  }}
                  onSelectSlideIdx={(idx) => {
                    setAllSlidesIdx(idx);
                    const targetW = WEEKS.find((w) => w.id === allSlidesWeekId);
                    const s = targetW?.slides[idx];
                    if (s && targetW) {
                      trackClarityTag('aktif_konu', `${targetW.tag} - Sayfa ${s.n}: ${s.t}`);
                    }
                  }}
                />
              )}

              {topMode === 'a4' && <AllA4View />}

              {topMode === 'exam' && (
                <ExamCenter onPeekSlideBySource={handlePeekSlideBySource} />
              )}
            </main>
          </div>

          <SlidePeekModal
            peek={peekSlide}
            onClose={() => setPeekSlide(null)}
            onOpenFullReader={handleOpenFullReader}
          />

          {!selectorOpen && <ScrollToTopButton />}

          <footer className="mt-auto">
            <SehaFooter variant="light" />
          </footer>
        </div>
      )}

      <CourseSelectorModal
        open={selectorOpen}
        currentCourse={courseChoice}
        onSelectCourse={handleSelectCourse}
        onClose={courseChoice ? () => setSelectorOpen(false) : undefined}
      />
    </>
  );
}
