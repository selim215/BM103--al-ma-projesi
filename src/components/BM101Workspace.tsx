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
import {
  SectionHeader,
  ShellMain,
  StudyTopBar,
  UnitPager,
  UnitRail,
  UnitStudyView,
} from './shell/StudyShell';
import { WeeklyProgressProvider, readUnitCompletion } from '../utils/weeklyProgress';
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
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-paper text-ink">
      <StudyTopBar
        courseCode="BM101"
        courseTitle="Bilgisayar Programlama I (C Dili)"
        onHome={onOpenCourseSelector}
        onSwitchCourse={onOpenCourseSelector}
        nav={(['learn', 'examples', 'extra', 'slides', 'a4', 'exam', 'videos'] as BM101TopMode[]).map((id) => ({ id, label: BM101_TOP_MODE_LABELS[id], active: topMode === id, onSelect: () => handleSetTopMode(id) }))}
        cta={{ label: 'Vize Çöz', onSelect: () => handleSetTopMode('exam') }}
        
        menuExtra={<SidebarTopicSearch activeCourse="bm101" onSelectResult={handleSearchResult} />}
      />

      {topMode === 'learn' && (
        <UnitRail
          label="Konular · laboratuvarlar"
          units={BM101_WEEKS.map((w) => ({ id: w.id, num: w.tag.replace(/\D+/g, '').padStart(2, '0'), title: w.title, completion: readUnitCompletion('bm101', w.id) }))}
          activeId={weekId}
          onSelect={handleSelectWeek}
        />
      )}

      <ShellMain>
          {topMode === 'learn' && (
            <WeeklyProgressProvider
              course="bm101"
              unitId={activeWeek.id}
              defaultHapTotal={activeWeek.hapBilgiler.length}
            >
              <UnitStudyView
                hero={{
                  numberLabel: activeWeek.tag,
                  title: activeWeek.title,
                  description: activeWeek.desc,
                  people: 'Teorik: Dr. Hüseyin Temuçin · Lab: Arş. Gör. Kevser Özdem Karaca',
                  source: `${activeWeek.pdfName} · ${activeWeek.labPdfName}`,
                }}
                hapTotal={activeWeek.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeWeek.id] || {}).length}
                quizTotal={activeWeek.quiz.length}
                activeStep={subTab}
                onSelectStep={(id) => handleSetSubTab(id as BM101SubTab)}
                steps={[
                  { id: 'interactive', label: 'Laboratuvar ve bellek', hint: 'İnteraktif kartlar', track: 'interactive' },
                  { id: 'slides', label: 'Görselli slaytlar', hint: `${activeWeek.slides.length} slayt` },
                  { id: 'examples', label: 'Örnek çözümleri', hint: `${weekExamplesCount} örnek` },
                  { id: 'hap', label: 'Hap bilgiler', hint: `${activeWeek.hapBilgiler.length} kart`, track: 'hap' },
                  { id: 'quiz', label: 'Hızlı sorular', hint: `${activeWeek.quiz.length} soru`, track: 'quiz' },
                  { id: 'a4', label: 'A4 özet', hint: 'Yazdırılabilir' },
                ]}
                aside={
                  <>
                    <SidebarTopicSearch activeCourse="bm101" onSelectResult={handleSearchResult} />
                    <button
                      type="button"
                      onClick={() => handleSetTopMode('videos')}
                      className="flex w-full items-center gap-3 rounded-2xl border border-line p-3 text-left text-[13px] leading-snug text-ink transition-colors hover:border-ink"
                    >
                      <YoutubeLogoIcon className="h-5 w-5 shrink-0" />
                      <span>C programlama video dersleri · {BM101_PLAYLIST_VIDEOS.length} video</span>
                    </button>
                  </>
                }
              >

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

              </UnitStudyView>

              <UnitPager
                prev={prevWeek ? { label: prevWeek.tag, title: prevWeek.title, onSelect: () => handleSelectWeek(prevWeek.id) } : null}
                next={nextWeek ? { label: nextWeek.tag, title: nextWeek.title, onSelect: () => handleSelectWeek(nextWeek.id) } : null}
              />
            </WeeklyProgressProvider>
          )}

          {topMode !== 'learn' && (
            <SectionHeader kicker="BM101 · Bilgisayar Programlama I (C Dili)" title={BM101_TOP_MODE_LABELS[topMode]} />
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
      </ShellMain>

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
