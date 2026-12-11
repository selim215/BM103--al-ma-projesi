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
import { MathText } from './MathText';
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
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-paper text-ink">
      <StudyTopBar
        courseCode="MAT101"
        courseTitle="Matematik I (Calculus)"
        onHome={onOpenCourseSelector}
        onSwitchCourse={onOpenCourseSelector}
        nav={(['learn', 'midterms', 'study-questions', 'slides', 'a4', 'videos'] as MAT101TopMode[]).map((id) => ({ id, label: MAT101_TOP_MODE_LABELS[id], active: topMode === id, onSelect: () => handleSetTopMode(id) }))}
        cta={{ label: 'Çıkmış Vize Çöz', onSelect: () => handleSetTopMode('midterms') }}
        
        menuExtra={<SidebarTopicSearch activeCourse="mat101" onSelectResult={handleSearchResult} />}
      />

      {topMode === 'learn' && (
        <UnitRail
          label="Modüller · vize kapsamı"
          units={MAT101_MODULES.map((m, i) => ({ id: m.id, num: m.tag.replace(/\D+/g, '').padStart(2, '0'), title: m.title, completion: readUnitCompletion('mat101', m.id), muted: m.midtermScope === 'after-midterm', groupLabel: m.midtermScope === 'after-midterm' && (i === 0 || MAT101_MODULES[i - 1].midtermScope !== 'after-midterm') ? 'Final' : undefined }))}
          activeId={moduleId}
          onSelect={handleSelectModule}
        />
      )}

      <ShellMain>
          {topMode === 'learn' && (
            <WeeklyProgressProvider
              course="mat101"
              unitId={activeModule.id}
              defaultHapTotal={activeModule.hapBilgiler.length}
            >
              {/* Hero Header Card (clean title + description only, no action buttons) */}
              <UnitStudyView
                hero={{
                  numberLabel: activeModule.tag,
                  title: activeModule.title,
                  description: <MathText text={activeModule.desc} />,
                  source: `${activeModule.chapterLabel} · ${LECTURE_NOTES_LABEL} · ${activeModule.pageRange}`,
                  badges: (
                    <>
                      {activeModule.midtermScope === 'full' && (
                        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-medium text-ink">Vize</span>
                      )}
                      {activeModule.midtermScope === 'partial' && (
                        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-medium text-ink">Vize · son konu</span>
                      )}
                      {activeModule.midtermScope === 'after-midterm' && (
                        <span className="rounded-full border border-ink px-3 py-1 text-[12px] font-medium text-ink">Final</span>
                      )}
                    </>
                  ),
                  extra: activeModule.midtermCutoffNote ? (
                    <p className="mt-5 max-w-[62ch] rounded-2xl bg-paper-2 px-4 py-3 text-[14px] leading-relaxed text-ink/80">
                      {activeModule.midtermCutoffNote}
                    </p>
                  ) : undefined,
                }}
                hapTotal={activeModule.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeModule.id] || {}).length}
                quizTotal={activeModule.quiz.length}
                activeStep={subTab}
                onSelectStep={(id) => handleSetSubTab(id as MAT101SubTab)}
                steps={[
                  { id: 'interactive', label: 'Konu anlatımı', hint: 'İnteraktif kartlar', track: 'interactive' },
                  { id: 'hap', label: 'Hap bilgiler', hint: `${activeModule.hapBilgiler.length} kart`, track: 'hap' },
                  { id: 'quiz', label: 'Hızlı sorular', hint: `${activeModule.quiz.length} soru`, track: 'quiz' },
                  { id: 'a4', label: 'A4 özet', hint: 'Yazdırılabilir' },
                  { id: 'slides', label: 'Lecture notes', hint: `${activeModule.slides.length} sayfa` },
                ]}
                aside={<SidebarTopicSearch activeCourse="mat101" onSelectResult={handleSearchResult} />}
              >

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
              </UnitStudyView>

              <UnitPager
                prev={prevModule ? { label: prevModule.tag, title: prevModule.title, onSelect: () => handleSelectModule(prevModule.id) } : null}
                next={nextModule ? { label: `${nextModule.tag} · ${nextModule.midtermScope === 'after-midterm' ? 'Final' : 'Vize'}`, title: nextModule.title, onSelect: () => handleSelectModule(nextModule.id) } : null}
              />
            </WeeklyProgressProvider>
          )}

          {topMode !== 'learn' && (
            <SectionHeader kicker="MAT101 · Matematik I (Calculus)" title={MAT101_TOP_MODE_LABELS[topMode]} />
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
      </ShellMain>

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
