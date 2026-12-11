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
import { readUnitCompletion } from './utils/weeklyProgress';
import {
  SectionHeader,
  ShellMain,
  StudyTopBar,
  UnitPager,
  UnitRail,
  UnitStudyView,
} from './components/shell/StudyShell';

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
    enabled: false,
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
          className={`flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-paper text-ink ${
            selectorOpen ? 'pointer-events-none select-none' : ''
          }`}
        >
          <StudyTopBar
            courseCode="BM103"
            courseTitle="Bilgisayar Mühendisliğinin Temelleri"
            onHome={() => setSelectorOpen(true)}
            onSwitchCourse={() => setSelectorOpen(true)}
            nav={(['learn', 'slides', 'a4', 'exam'] as TopMode[]).map((id) => ({
              id,
              label: BM103_MODE_LABELS[id],
              active: topMode === id,
              onSelect: () => handleSetTopMode(id),
            }))}
            cta={{ label: 'Vize Çöz', onSelect: () => handleSetTopMode('exam') }}
            menuExtra={<SidebarTopicSearch activeCourse="bm103" onSelectResult={handleSearchNavigation} />}
          />

          {topMode === 'learn' && (
            <UnitRail
              label="Vize konuları · haftalar"
              units={WEEKS.map((w) => ({
                id: w.id,
                num: w.tag.replace(/\D+/g, '').padStart(2, '0'),
                title: w.title,
                completion: readUnitCompletion('bm103', w.id),
              }))}
              activeId={weekId}
              onSelect={handleSelectWeek}
            />
          )}

          <ShellMain>
              {topMode === 'learn' && (
                <WeeklyProgressProvider
                  course="bm103"
                  unitId={activeWeek.id}
                  defaultHapTotal={activeWeek.hapBilgiler.length}
                >
                  <UnitStudyView
                    hero={{
                      numberLabel: activeWeek.tag,
                      title: activeWeek.title,
                      description: activeWeek.desc,
                      people: 'Doç. Dr. Feyza YILDIRIM OKAY',
                      source: activeWeek.pdfName,
                    }}
                    hapTotal={activeWeek.hapBilgiler.length}
                    quizAnswered={Object.keys(quizAnswers[activeWeek.id] || {}).length}
                    quizTotal={activeWeek.quiz.length}
                    activeStep={subTab}
                    onSelectStep={(id) => handleSetSubTab(id as SubTab)}
                    steps={[
                      { id: 'interactive', label: 'Konu anlatımı', hint: 'İnteraktif kartlar', track: 'interactive' },
                      { id: 'hap', label: 'Hap bilgiler', hint: `${activeWeek.hapBilgiler.length} kart`, track: 'hap' },
                      { id: 'quiz', label: 'Hızlı sorular', hint: `${activeWeek.quiz.length} soru`, track: 'quiz' },
                      { id: 'a4', label: 'A4 özet', hint: 'Yazdırılabilir' },
                      { id: 'slides', label: 'PDF sayfaları', hint: `${activeWeek.slides.length} sayfa` },
                    ]}
                    aside={
                      <>
                        <SidebarTopicSearch activeCourse="bm103" onSelectResult={handleSearchNavigation} />
                        <p className="text-[12px] leading-relaxed text-muted">
                          İçerikler BM103 ders PDF&apos;lerine dayalıdır ve yalnızca vizelere yardımcı olmak için hazırlanmıştır; sınav soruları farklılık gösterebilir.
                        </p>
                      </>
                    }
                  >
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

                  </UnitStudyView>

                  <UnitPager
                    prev={prevWeek ? { label: prevWeek.tag, title: prevWeek.title, onSelect: () => handleSelectWeek(prevWeek.id) } : null}
                    next={nextWeek ? { label: nextWeek.tag, title: nextWeek.title, onSelect: () => handleSelectWeek(nextWeek.id) } : null}
                  />
                </WeeklyProgressProvider>
              )}

              {topMode !== 'learn' && (
                <SectionHeader
                  kicker="BM103 · Bilgisayar Mühendisliğinin Temelleri"
                  title={BM103_MODE_LABELS[topMode]}
                />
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
          </ShellMain>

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
