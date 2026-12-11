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
    <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-clip bg-paper text-ink">
      <StudyTopBar
        courseCode="FIZ103"
        courseTitle="Fizik I (Mekanik)"
        onHome={onOpenCourseSelector}
        onSwitchCourse={onOpenCourseSelector}
        nav={(['learn', 'midterms', 'study-questions', 'slides', 'a4', 'videos'] as FIZ103TopMode[]).map((id) => ({ id, label: id === 'slides' ? 'Serway PDF' : bt(FIZ103_TOP_MODE_LABELS[id], lang), active: topMode === id, onSelect: () => handleSetTopMode(id) }))}
        cta={{ label: isEn ? 'Solve Past Midterms' : 'Çıkmış Vize Çöz', onSelect: () => handleSetTopMode('midterms') }}
        extra={
          <div className="inline-flex h-10 items-center rounded-full border border-line p-1 text-[12px] font-semibold" role="group" aria-label="Dil seçimi">
            {(['tr', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`h-8 rounded-full px-3 uppercase transition-colors ${lang === l ? 'bg-ink text-paper' : 'text-ink hover:bg-paper-2'}`}
              >
                {l}
              </button>
            ))}
          </div>
        }
        menuExtra={<SidebarTopicSearch activeCourse="fiz103" onSelectResult={handleSearchResult} />}
      />

      {topMode === 'learn' && (
        <UnitRail
          label="Bölümler · vize kapsamı"
          units={FIZ103_MODULES.map((m, i) => ({ id: m.id, num: bt(m.tag, lang).replace(/\D+/g, '').padStart(2, '0'), title: bt(m.title, lang), completion: readUnitCompletion('fiz103', m.id), muted: m.midtermScope === 'after-midterm', groupLabel: m.midtermScope === 'after-midterm' && (i === 0 || FIZ103_MODULES[i - 1].midtermScope !== 'after-midterm') ? 'Final' : undefined }))}
          activeId={moduleId}
          onSelect={handleSelectModule}
        />
      )}

      <ShellMain>
          {topMode === 'learn' && (
            <WeeklyProgressProvider
              course="fiz103"
              unitId={activeModule.id}
              defaultHapTotal={activeModule.hapBilgiler.length}
            >
              <UnitStudyView
                hero={{
                  numberLabel: bt(activeModule.tag, lang),
                  title: bt(activeModule.title, lang),
                  description: <MathText text={bt(activeModule.desc, lang)} />,
                  source: `${bt(activeModule.chapterLabel, lang)} · ${SERWAY_PDF_LABEL} · ${activeModule.pageRange}`,
                  badges: (
                    <>
                      {activeModule.midtermScope === 'full' && (
                        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-medium text-ink">{isEn ? 'Midterm' : 'Vize'}</span>
                      )}
                      {activeModule.midtermScope === 'partial' && (
                        <span className="rounded-full bg-mint px-3 py-1 text-[12px] font-medium text-ink">{isEn ? 'Midterm · last topic' : 'Vize · son konu'}</span>
                      )}
                      {activeModule.midtermScope === 'after-midterm' && (
                        <span className="rounded-full border border-ink px-3 py-1 text-[12px] font-medium text-ink">Final</span>
                      )}
                    </>
                  ),
                  extra: activeModule.midtermScopeNote ? (
                    <p className="mt-5 max-w-[62ch] rounded-2xl bg-paper-2 px-4 py-3 text-[14px] leading-relaxed text-ink/80">
                      {bt(activeModule.midtermScopeNote, lang)}
                    </p>
                  ) : undefined,
                }}
                hapTotal={activeModule.hapBilgiler.length}
                quizAnswered={Object.keys(quizAnswers[activeModule.id] || {}).length}
                quizTotal={activeModule.quiz.length}
                activeStep={subTab}
                onSelectStep={(id) => handleSetSubTab(id as FIZ103SubTab)}
                steps={[
                  { id: 'interactive', label: bt(FIZ103_SUBTAB_LABELS.interactive, lang), track: 'interactive' },
                  { id: 'hap', label: bt(FIZ103_SUBTAB_LABELS.hap, lang), hint: `${activeModule.hapBilgiler.length}`, track: 'hap' },
                  { id: 'quiz', label: bt(FIZ103_SUBTAB_LABELS.quiz, lang), hint: `${activeModule.quiz.length}`, track: 'quiz' },
                  { id: 'a4', label: bt(FIZ103_SUBTAB_LABELS.a4, lang) },
                  { id: 'slides', label: 'Serway PDF', hint: `${activeModule.slides.length}` },
                ]}
                aside={<SidebarTopicSearch activeCourse="fiz103" onSelectResult={handleSearchResult} />}
              >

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

              </UnitStudyView>

              <UnitPager
                prev={prevModule ? { label: bt(prevModule.tag, lang), title: bt(prevModule.title, lang), onSelect: () => handleSelectModule(prevModule.id) } : null}
                next={nextModule ? { label: bt(nextModule.tag, lang), title: bt(nextModule.title, lang), onSelect: () => handleSelectModule(nextModule.id) } : null}
              />
            </WeeklyProgressProvider>
          )}

          {topMode !== 'learn' && (
            <SectionHeader kicker={isEn ? 'FIZ103 · Physics I (Mechanics)' : 'FIZ103 · Fizik I (Mekanik)'} title={topMode === 'slides' ? 'Serway PDF' : bt(FIZ103_TOP_MODE_LABELS[topMode], lang)} />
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
      </ShellMain>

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
