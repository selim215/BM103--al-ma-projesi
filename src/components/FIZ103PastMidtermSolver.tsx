import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ExternalLink,
  Eye,
  FileText,
  Lock,
  Repeat,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { FIZ103_PAST_MIDTERMS } from '../data/fiz103PastMidterms';
import {
  Fiz103FrequencyCategory,
  getFiz103OverallTopicStats,
  getFiz103PaperTopicSummary,
} from '../data/fiz103PastMidtermAnalytics';
import { bt, Fiz103Lang, FIZ103PastMidtermPaper, FIZ103PastQuestion } from '../types/fiz103';
import { MathText } from './MathText';
import { YoutubeLogoIcon, YoutubeVideoLink } from './YoutubeVideoLink';
import { trackClarityEvent, trackClarityTag } from '../utils/analytics';
import { resolvePdfOpenUrl } from '../utils/pdfLoader';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface FIZ103PastMidtermSolverProps {
  lang: Fiz103Lang;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number) => void;
}

type StatsFilter = 'all' | 'every-year' | 'frequent-occasional' | 'single-year';

export const FIZ103PastMidtermSolver: React.FC<FIZ103PastMidtermSolverProps> = ({
  lang,
  onPeekSlide,
}) => {
  const isEn = lang === 'en';
  const [selectedPaperId, setSelectedPaperId] = useState<string>(FIZ103_PAST_MIDTERMS[0].id);
  const [activeQIndex, setActiveQIndex] = useState<number>(0);

  // Panels collapsed by default
  const [showGeneralStats, setShowGeneralStats] = useState<boolean>(false);
  const [statsFilter, setStatsFilter] = useState<StatsFilter>('all');
  const [showPaperTopics, setShowPaperTopics] = useState<boolean>(false);
  const [showPaperVideosPanel, setShowPaperVideosPanel] = useState<boolean>(false);

  const [selectedOptions, setSelectedOptions] = useState<Record<string, Record<number, number>>>({});
  const [classicalNotes, setClassicalNotes] = useState<Record<string, Record<number, string>>>({});
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, Record<number, boolean>>>({});

  const activePaper: FIZ103PastMidtermPaper =
    FIZ103_PAST_MIDTERMS.find((p) => p.id === selectedPaperId) || FIZ103_PAST_MIDTERMS[0];

  const paperSummary = useMemo(
    () => getFiz103PaperTopicSummary(activePaper, lang),
    [activePaper, lang]
  );
  const overallStats = useMemo(() => getFiz103OverallTopicStats(lang), [lang]);

  const filteredStatRows = useMemo(() => {
    if (statsFilter === 'all') return overallStats.rows;
    if (statsFilter === 'every-year') {
      return overallStats.rows.filter((r) => r.frequencyCategory === 'every-year');
    }
    if (statsFilter === 'frequent-occasional') {
      return overallStats.rows.filter(
        (r) => r.frequencyCategory === 'frequent' || r.frequencyCategory === 'occasional'
      );
    }
    return overallStats.rows.filter((r) => r.frequencyCategory === 'single-year');
  }, [overallStats.rows, statsFilter]);

  const safeQIdx = Math.min(Math.max(0, activeQIndex), activePaper.questions.length - 1);
  const q: FIZ103PastQuestion = activePaper.questions[safeQIdx];

  const paperSelections = selectedOptions[activePaper.id] || {};
  const paperRevealed = revealedQuestions[activePaper.id] || {};
  const paperNotes = classicalNotes[activePaper.id] || {};

  const isRevealed = !!paperRevealed[q.num];
  const chosenOptIdx = paperSelections[q.num];
  const isMcq = q.type === 'mcq';
  const isCorrect = isMcq && isRevealed && chosenOptIdx === q.correctIndex;

  const mcqList = activePaper.questions.filter((item) => item.type === 'mcq');
  const answeredMcqCount = mcqList.filter((item) => paperRevealed[item.num]).length;
  const correctMcqCount = mcqList.filter(
    (item) => paperRevealed[item.num] && paperSelections[item.num] === item.correctIndex
  ).length;
  const wrongMcqCount = Math.max(0, answeredMcqCount - correctMcqCount);

  const handleSelectPaper = (id: string) => {
    setSelectedPaperId(id);
    setActiveQIndex(0);
    setShowPaperTopics(false);
    setShowPaperVideosPanel(false);
    const targetPaper = FIZ103_PAST_MIDTERMS.find((p) => p.id === id);
    if (targetPaper) {
      trackClarityTag('aktif_konu', `${bt(targetPaper.yearLabel, lang)} - ${targetPaper.pdfLabel}`);
      trackClarityEvent('sinav_baslatildi');
    }
  };

  const getFrequencyBadgeStyle = (category: Fiz103FrequencyCategory) => {
    if (category === 'every-year') {
      return {
        wrapper: 'border-emerald-300 bg-emerald-50 text-emerald-900',
        icon: <Repeat className="h-3.5 w-3.5 shrink-0 text-emerald-700" />,
      };
    }
    if (category === 'frequent' || category === 'occasional') {
      return {
        wrapper: 'border-amber-300 bg-amber-50 text-amber-950',
        icon: <CalendarClock className="h-3.5 w-3.5 shrink-0 text-amber-700" />,
      };
    }
    return {
      wrapper: 'border-[#A55704]/35 bg-[#F8EADC] text-[#09251C]',
      icon: <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#A55704]" />,
    };
  };

  const handlePickMcqOption = (optIdx: number) => {
    if (isRevealed) return;
    trackClarityTag('aktif_konu', `${bt(activePaper.yearLabel, lang)} - Soru ${q.num}`);
    setSelectedOptions((prev) => ({
      ...prev,
      [activePaper.id]: {
        ...(prev[activePaper.id] || {}),
        [q.num]: optIdx,
      },
    }));
    setRevealedQuestions((prev) => {
      const nextPaper = {
        ...(prev[activePaper.id] || {}),
        [q.num]: true,
      };
      if (Object.keys(nextPaper).length === activePaper.questions.length) {
        trackClarityEvent('sinav_tamamlandi');
      }
      return {
        ...prev,
        [activePaper.id]: nextPaper,
      };
    });
  };

  const handleRevealClassical = () => {
    trackClarityTag('aktif_konu', `${bt(activePaper.yearLabel, lang)} - Soru ${q.num}`);
    setRevealedQuestions((prev) => ({
      ...prev,
      [activePaper.id]: {
        ...(prev[activePaper.id] || {}),
        [q.num]: true,
      },
    }));
  };

  const handleResetQuestion = (qNum: number) => {
    setSelectedOptions((prev) => {
      const nextPaper = { ...(prev[activePaper.id] || {}) };
      delete nextPaper[qNum];
      return { ...prev, [activePaper.id]: nextPaper };
    });
    setRevealedQuestions((prev) => {
      const nextPaper = { ...(prev[activePaper.id] || {}) };
      delete nextPaper[qNum];
      return { ...prev, [activePaper.id]: nextPaper };
    });
  };

  const handleResetPaper = () => {
    setSelectedOptions((prev) => ({ ...prev, [activePaper.id]: {} }));
    setRevealedQuestions((prev) => ({ ...prev, [activePaper.id]: {} }));
    setClassicalNotes((prev) => ({ ...prev, [activePaper.id]: {} }));
    setActiveQIndex(0);
  };

  const activeQuestionPdfFile =
    q.officialPdfFile ||
    (isEn && (activePaper.enPdfUrl || activePaper.enPdfFile)
      ? activePaper.enPdfUrl || activePaper.enPdfFile!
      : activePaper.pdfUrl);
  const activeQuestionPdfLabel =
    q.officialPdfLabel ||
    (isEn && activePaper.enPdfFile && activePaper.enPdfLabel
      ? activePaper.enPdfLabel
      : activePaper.pdfLabel);

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="border-b border-slate-200 pb-4 text-center lg:text-left">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#A55704]">
              <Sparkles className="h-3.5 w-3.5" />
              {isEn
                ? `Gazi University FIZ103 Past Midterm Exams (${FIZ103_PAST_MIDTERMS.length} Papers · ${FIZ103_PAST_MIDTERMS.reduce((s, p) => s + p.questions.length, 0)} Questions)`
                : `Gazi Üniversitesi FIZ103 Çıkmış Vize Soruları (${FIZ103_PAST_MIDTERMS.length} Sınav · ${FIZ103_PAST_MIDTERMS.reduce((s, p) => s + p.questions.length, 0)} Soru)`}
            </div>
            <h1 className="text-xl font-extrabold text-[#09251C] sm:text-2xl">
              {isEn
                ? 'Pick Your Answer First, Then Unlock Step-by-Step Solutions'
                : 'Önce İşaretle, Ardından Adım Adım Çözümü Gör'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
              {isEn
                ? 'Solutions remain locked until you commit to an answer. Every step includes FBD reasoning, unit checks, and official answer-key notes.'
                : 'Her soruda çözüm başlangıçta gizlidir. Önce soruyu kendiniz çözüp şıkkı işaretleyin; işaretlediğiniz anda doğruluk durumu ve adım adım fizik çözümü açılır.'}
            </p>
          </div>
        </div>

        {/* Genel Vizeler Konu Analizi & Yıllara Göre İstatistik Tablosu (Varsayılan Kapalı) */}
        <div className="mt-4 rounded-xl border border-[#09251C]/15 bg-[#FAF6F0]">
          <div className="flex flex-col items-center justify-between gap-3 px-4 py-3 text-center sm:flex-row sm:text-left">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#09251C]">
                <BarChart3 className="h-4 w-4 shrink-0 text-[#A55704]" />
                <span>
                  {isEn
                    ? 'Past Midterm Topic Analysis & Year-by-Year Statistics (2022–2027)'
                    : 'Çıkmış Sorular Konu Analizi & Hangi Seneler Soruldu Tablosu (2022–2027)'}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {isEn ? (
                  <>
                    {FIZ103_PAST_MIDTERMS.length} exams ({FIZ103_PAST_MIDTERMS.reduce((s, p) => s + p.questions.length, 0)} questions) analysis:{' '}
                    <strong className="text-emerald-800">{overallStats.summaryCounts.everyYearCount} topics in every paper</strong>,{' '}
                    <strong className="text-amber-900">{overallStats.summaryCounts.frequentOrOccasionalCount} frequent/occasional</strong>,{' '}
                    <strong className="text-[#A55704]">{overallStats.summaryCounts.singleYearCount} single-paper</strong>.
                  </>
                ) : (
                  <>
                    {FIZ103_PAST_MIDTERMS.length} sınav ({FIZ103_PAST_MIDTERMS.reduce((s, p) => s + p.questions.length, 0)} soru) analizi:{' '}
                    <strong className="text-emerald-800">{overallStats.summaryCounts.everyYearCount} konu her sınavda düzenli</strong>,{' '}
                    <strong className="text-amber-900">{overallStats.summaryCounts.frequentOrOccasionalCount} konu sık/ara sıra</strong>,{' '}
                    <strong className="text-[#A55704]">{overallStats.summaryCounts.singleYearCount} konu tek sınavda</strong> soruldu.
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowGeneralStats((v) => !v)}
              aria-expanded={showGeneralStats}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-[#09251C]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F8EADC]/60"
            >
              {showGeneralStats ? (
                <>
                  {isEn ? 'Hide Analysis Table' : 'Tabloyu Gizle'}
                  <ChevronUp className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  {isEn ? 'Open Analysis Table' : 'Analiz Tablosunu Aç'}
                  <ChevronDown className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </div>

          {showGeneralStats && (
            <div className="rounded-b-xl border-t border-slate-200 bg-white p-4">
              <div className="mb-3 grid grid-cols-1 gap-2.5 md:grid-cols-3">
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2 text-xs text-emerald-950">
                  <div className="font-extrabold text-emerald-900">
                    {isEn
                      ? `Asked in Every Paper (${overallStats.years.length}/${overallStats.years.length})`
                      : `Her Sınavda Düzenli Çıkanlar (${overallStats.years.length}/${overallStats.years.length})`}
                  </div>
                  <p className="mt-0.5 leading-relaxed text-emerald-900/90">
                    {isEn
                      ? 'Vectors, 1D/2D kinematics, projectiles, Newton inclines/friction, circular hill-curve, work integral, work-KE & springs appeared in every single exam.'
                      : 'Vektörler, 1B/2B kinematik, eğik atış, Newton eğik düzlem/sürtünme, dairesel tepe-viraj, iş integrali, iş-enerji ve yaylar her sınavda kesin soruldu.'}
                  </p>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
                  <div className="font-extrabold text-amber-900">
                    {isEn ? 'Frequent & Occasional (2–3 Papers)' : 'Sık & Ara Sıra Sorulanlar (2–3 Sınav)'}
                  </div>
                  <p className="mt-0.5 leading-relaxed text-amber-900/90">
                    {isEn
                      ? 'Conical pendulum & polar coords (3/4), rotating table/rotor (all 3 annual exams), dimensions/units (22–23 & 23–24), U(x) potential force (22–23 & 25–26).'
                      : 'Konik sarkaç & kutupsal (3/4), döner tabla/rotor (3 yıllık sınavın tamamı), boyut/anlamlı basamak (22–23 & 23–24), U(x) kuvvet türevi (22–23 & 25–26).'}
                  </p>
                </div>
                <div className="rounded-lg border border-[#A55704]/25 bg-[#F8EADC]/60 px-3 py-2 text-xs text-[#09251C]">
                  <div className="font-extrabold text-[#A55704]">
                    {isEn ? 'Video Direct Links' : 'Doğrudan Konu Videosu'}
                  </div>
                  <p className="mt-0.5 leading-relaxed text-slate-700">
                    {isEn
                      ? 'Every topic row links directly to the matching Necati Çelik lecture and Hilal Küçük extra problem video.'
                      : 'Tablodaki her satırdan doğrudan Necati Çelik konu anlatımı veya Hilal Küçük soru çözüm videosuna gidebilirsiniz.'}
                  </p>
                </div>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                {[
                  {
                    id: 'all' as StatsFilter,
                    label: isEn
                      ? `All (${overallStats.summaryCounts.totalTopics})`
                      : `Tümü (${overallStats.summaryCounts.totalTopics})`,
                  },
                  {
                    id: 'every-year' as StatsFilter,
                    label: isEn
                      ? `Every Paper (${overallStats.summaryCounts.everyYearCount})`
                      : `Her Sınavda (${overallStats.summaryCounts.everyYearCount})`,
                  },
                  {
                    id: 'frequent-occasional' as StatsFilter,
                    label: isEn
                      ? `Frequent / Occasional (${overallStats.summaryCounts.frequentOrOccasionalCount})`
                      : `Sık / Ara Sıra (${overallStats.summaryCounts.frequentOrOccasionalCount})`,
                  },
                  {
                    id: 'single-year' as StatsFilter,
                    label: isEn
                      ? `Single Paper (${overallStats.summaryCounts.singleYearCount})`
                      : `Tek Sınav (${overallStats.summaryCounts.singleYearCount})`,
                  },
                ].map((tab) => {
                  const active = statsFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatsFilter(tab.id)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
                        active
                          ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                          : 'border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:bg-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 bg-[#09251C] text-[#F8EADC]">
                      <th className="px-3 py-2.5 font-bold">
                        {isEn ? 'Topic' : 'Konu Başlığı'}
                      </th>
                      <th className="px-3 py-2.5 font-bold">
                        {isEn ? 'Exam Frequency' : 'Sorulma İstatistiği'}
                      </th>
                      {overallStats.years.map((y) => (
                        <th
                          key={y.key}
                          className="px-2.5 py-2.5 text-center font-mono font-bold tabular-nums"
                        >
                          {y.shortLabel}
                        </th>
                      ))}
                      <th className="px-3 py-2.5 font-bold">
                        {isEn ? 'Topic Video Link' : 'Konunun Video Linki'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredStatRows.map((row) => {
                      const badge = getFrequencyBadgeStyle(row.frequencyCategory);
                      return (
                        <tr key={row.topicId} className="hover:bg-[#FAF6F0]/80">
                          <td className="px-3 py-2.5 align-top">
                            <div className="font-bold text-[#09251C]">{row.title}</div>
                            <div className="mt-0.5 text-[11px] text-slate-500">
                              {row.shortModule} · {isEn ? 'Total' : 'Toplam'} {row.totalQuestions}{' '}
                              {isEn ? 'Qs' : 'soru'} · {row.description}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 align-top">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-bold ${badge.wrapper}`}
                            >
                              {badge.icon}
                              <span>{row.frequencyLabel}</span>
                            </span>
                          </td>
                          {overallStats.years.map((y) => {
                            const count = row.yearCounts[y.key];
                            return (
                              <td
                                key={y.key}
                                className="px-2.5 py-2.5 text-center align-middle font-mono tabular-nums"
                              >
                                {count > 0 ? (
                                  <span
                                    title={`${y.label}: ${count} ${isEn ? 'questions' : 'soru'}`}
                                    className="inline-flex items-center justify-center gap-0.5 rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[11px] font-extrabold text-emerald-800"
                                  >
                                    ✓ {count}
                                  </span>
                                ) : (
                                  <span className="text-slate-300">—</span>
                                )}
                              </td>
                            );
                          })}
                          <td className="px-3 py-2.5 align-top">
                            <div className="flex flex-col items-start gap-1">
                              <YoutubeVideoLink
                                url={row.primaryVideo.url}
                                title={row.primaryVideo.title}
                                label={isEn ? 'Topic Video' : 'Konunun Videosu'}
                                variant="compact"
                              />
                              <a
                                href={row.primaryVideo.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="max-w-[240px] text-[11px] leading-snug text-slate-600 underline-offset-2 hover:text-[#09251C] hover:underline"
                              >
                                {row.primaryVideo.orderLabel} · {row.primaryVideo.title}
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Past Paper Tabs */}
        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {FIZ103_PAST_MIDTERMS.map((paper) => {
            const active = paper.id === activePaper.id;
            const pSolved = paper.questions.filter((item) => revealedQuestions[paper.id]?.[item.num]).length;
            return (
              <button
                key={paper.id}
                type="button"
                onClick={() => handleSelectPaper(paper.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left transition-all ${
                  active
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC] shadow-sm'
                    : 'border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-xs font-extrabold sm:text-sm">
                      {bt(paper.yearLabel, lang)}
                    </span>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-[#A55704] text-[#F8EADC]' : 'bg-[#F8EADC] text-[#A55704]'
                      }`}
                    >
                      {bt(paper.groupLabel, lang)}
                    </span>
                  </div>
                  <div className={`mt-0.5 text-[11px] ${active ? 'text-[#F3D2AF]/90' : 'text-slate-500'}`}>
                    {paper.questions.length} {isEn ? 'Qs' : 'Soru'} · {paper.durationMin} {isEn ? 'min' : 'dk'}
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-md px-2 py-1 font-mono text-xs font-bold tabular-nums ${
                    active ? 'bg-white/15 text-[#F8EADC]' : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  {pSolved}/{paper.questions.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Paper Banner + PDF Peek Controls + Topic Index */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 text-xs text-slate-700">
          <div className="flex flex-col items-center gap-3 border-b border-slate-200 pb-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <div className="min-w-0 flex-1">
              <strong className="text-sm text-[#09251C]">{activePaper.pdfLabel}</strong>{' '}
              <span className="text-slate-600">
                ({activePaper.examDate}) — {bt(activePaper.summaryNote, lang)}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowPaperTopics((v) => !v)}
                aria-expanded={showPaperTopics}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  showPaperTopics
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                    : 'border-slate-300 bg-white text-[#09251C] hover:bg-[#F5ECE0]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 text-[#A55704]" />
                <span>
                  {isEn
                    ? `Exam Topics (${paperSummary.topics.length})`
                    : `Sınav Konuları (${paperSummary.topics.length})`}
                </span>
                {showPaperTopics ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setShowPaperVideosPanel((v) => !v)}
                aria-expanded={showPaperVideosPanel}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                  showPaperVideosPanel
                    ? 'border-[#A55704] bg-[#A55704] text-[#F8EADC]'
                    : 'border-red-200 bg-white text-[#09251C] hover:border-red-300 hover:bg-red-50'
                }`}
              >
                <YoutubeLogoIcon className="h-3.5 w-3.5" />
                <span>
                  {isEn
                    ? `Topic Videos (${paperSummary.allVideos.length})`
                    : `Konuların Videoları (${paperSummary.allVideos.length})`}
                </span>
                {showPaperVideosPanel ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => onPeekSlide(activePaper.pdfUrl, activePaper.pdfLabel, q.questionPage)}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
              >
                <FileText className="h-3.5 w-3.5 text-[#A55704]" />
                {activePaper.enPdfFile ? `TR PDF (s.${q.questionPage})` : isEn ? `PDF (p.${q.questionPage})` : `Orijinal Sayfa (s.${q.questionPage})`}
              </button>

              <a
                href={resolvePdfOpenUrl(activePaper.pdfUrl, q.questionPage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
                {activePaper.enPdfFile ? 'TR Aç' : isEn ? 'Open PDF' : 'Yeni Sekmede Aç'}
              </a>

              {activePaper.enPdfFile && activePaper.enPdfLabel && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onPeekSlide(
                        activePaper.enPdfUrl || activePaper.enPdfFile!,
                        activePaper.enPdfLabel!,
                        q.questionPage
                      )
                    }
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100"
                  >
                    <FileText className="h-3.5 w-3.5 text-[#A55704]" />
                    EN PDF (p.{q.questionPage})
                  </button>
                  <a
                    href={resolvePdfOpenUrl(activePaper.enPdfUrl || activePaper.enPdfFile, q.questionPage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
                    EN Aç
                  </a>
                </>
              )}
            </div>
          </div>

          {showPaperTopics && (
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {paperSummary.topics.map((tItem) => (
                <div
                  key={`${activePaper.id}-topic-${tItem.topicId}`}
                  className="flex flex-col justify-between gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2"
                >
                  <div>
                    <div className="text-xs font-bold text-[#09251C]">{tItem.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {tItem.shortModule} · {tItem.originalTags.join(' · ')}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-slate-100 pt-1">
                    <div className="flex flex-wrap gap-1">
                      {tItem.questions.map((qr) => (
                        <button
                          key={qr.num}
                          type="button"
                          onClick={() => setActiveQIndex(qr.idx)}
                          className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                            qr.idx === safeQIdx
                              ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC]'
                              : 'border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:border-[#A55704]'
                          }`}
                        >
                          {isEn ? `Q${qr.num}` : `S${qr.num}`}
                        </button>
                      ))}
                    </div>
                    {tItem.videos[0] && (
                      <a
                        href={tItem.videos[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`YouTube: ${tItem.videos[0].title}`}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#A55704] hover:underline"
                      >
                        <YoutubeLogoIcon className="h-3 w-3" />
                        <span>Video</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {showPaperVideosPanel && (
            <div className="mt-3 rounded-xl border border-[#A55704]/30 bg-white p-4 shadow-xs">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <YoutubeLogoIcon className="h-4 w-4" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wide text-[#09251C] sm:text-sm">
                    {bt(activePaper.yearLabel, lang)} ({bt(activePaper.groupLabel, lang)}) —{' '}
                    {isEn ? 'Topic Videos' : 'Konuların Videoları'}
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">
                  {isEn
                    ? `${paperSummary.allVideos.length} lecture & problem walkthrough videos`
                    : `Necati Çelik & Hilal Küçük listelerinden ${paperSummary.allVideos.length} video anlatımı`}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {paperSummary.allVideos.map((vid) => (
                  <a
                    key={`${activePaper.id}-vid-${vid.id}`}
                    href={vid.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#FAF6F0]/70 p-3 transition-colors hover:border-[#A55704]/60 hover:bg-[#F8EADC]/40"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#A55704]">
                        <span className="font-mono">{vid.orderLabel}</span>
                        <span>·</span>
                        <span className="font-mono">
                          {isEn ? 'Q' : 'Soru'} {vid.questionNums.join(', ')}
                        </span>
                      </div>
                      <div className="mt-0.5 text-xs font-extrabold text-[#09251C] group-hover:underline">
                        {vid.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-600">
                        {isEn ? 'Topic' : 'Konu'}: {vid.matchedTopics.join(' / ')}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-red-200 bg-white px-2 py-1 text-[11px] font-bold text-[#09251C] group-hover:border-red-300 group-hover:bg-red-50">
                      <YoutubeLogoIcon className="h-3.5 w-3.5" />
                      <span>{isEn ? 'Watch' : 'İzle'}</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleResetPaper}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C]"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#A55704]" />
          {isEn ? 'Reset Exam' : 'Sınavı Sıfırla'}
        </button>
      </div>

      <SingleQuestionCarouselNav
        heading={`${bt(activePaper.yearLabel, lang)} · ${bt(activePaper.groupLabel, lang)}`}
        statusRow={
          <>
            <span className="inline-flex items-center gap-1 text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                {correctMcqCount} {isEn ? 'Correct' : 'Doğru'}
              </span>
            </span>
            <span className="inline-flex items-center gap-1 text-red-600">
              <XCircle className="h-4 w-4 shrink-0" />
              <span>
                {wrongMcqCount} {isEn ? 'Wrong' : 'Yanlış'}
              </span>
            </span>
          </>
        }
        items={activePaper.questions.map((item, idx): QuestionNavItem => {
          const rev = !!paperRevealed[item.num];
          const ans = paperSelections[item.num];
          let tone: QuestionNavItem['tone'] = 'default';
          if (rev) {
            if (item.type === 'mcq') {
              tone = ans === item.correctIndex ? 'correct' : 'wrong';
            } else {
              tone = 'classical';
            }
          } else if (idx === safeQIdx) {
            tone = 'active';
          }
          return {
            id: `${activePaper.id}-nav-${item.num}`,
            label: `${isEn ? 'Q' : 'Soru'} ${item.num} / ${activePaper.questions.length}`,
            topic: `${isEn ? 'Topic' : 'Konu'}: ${bt(item.topicTag, lang)}`,
            tone,
          };
        })}
        activeIndex={safeQIdx}
        onSelectIndex={setActiveQIndex}
      />

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

        <div className="space-y-5 p-5 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
            <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>{isEn ? 'Original Exam Question' : 'Orijinal Sınav Sorusu'}</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(activeQuestionPdfFile, activeQuestionPdfLabel, q.questionPage)
                  }
                  className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                >
                  <FileText className="h-3 w-3" />
                  PDF {isEn ? `p.${q.questionPage}` : `s.${q.questionPage}`}
                </button>
                <a
                  href={resolvePdfOpenUrl(activeQuestionPdfFile, q.questionPage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A55704] hover:underline"
                  title={isEn ? 'Open PDF in new tab' : 'PDF yeni sekmede aç'}
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>{isEn ? 'Open' : 'Aç'}</span>
                </a>
              </div>
            </div>
            <div className="text-[15px] font-semibold leading-relaxed text-[#09251C] sm:text-base">
              <MathText text={bt(q.questionLatex, lang)} />
            </div>
          </div>

          {isMcq && q.options ? (
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                {isRevealed
                  ? isEn
                    ? 'Selected Option & Result'
                    : 'İşaretlenen Seçenek & Sonuç'
                  : isEn
                  ? 'Step 1: Solve and pick an option (Solution unlocks upon selection)'
                  : '1. Adım: Cevabı Hesaplayıp Şıkkı İşaretleyin (Çözüm işaretledikten sonra açılır)'}
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((optLatex, oIdx) => {
                  const letter = String.fromCharCode(65 + oIdx);
                  const isChosen = chosenOptIdx === oIdx;
                  const isRightAnswer = q.correctIndex === oIdx;

                  let btnClass =
                    'border-slate-200 bg-white text-slate-900 hover:border-[#09251C] hover:bg-slate-50';
                  let badgeClass = 'bg-slate-100 text-[#09251C]';

                  if (isRevealed) {
                    if (isRightAnswer) {
                      btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                      badgeClass = 'bg-emerald-600 text-white';
                    } else if (isChosen && !isRightAnswer) {
                      btnClass = 'border-red-400 bg-red-50 text-red-950';
                      badgeClass = 'bg-red-600 text-white';
                    } else {
                      btnClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
                      badgeClass = 'bg-slate-200 text-slate-600';
                    }
                  }

                  return (
                    <button
                      key={`${activePaper.id}-q${q.num}-opt${oIdx}`}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => handlePickMcqOption(oIdx)}
                      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${btnClass} ${
                        isRevealed ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${badgeClass}`}
                      >
                        {letter}
                      </span>
                      <div className="min-w-0 flex-1 text-sm font-medium sm:text-[15px]">
                        <MathText text={bt(optLatex, lang)} />
                      </div>
                      {isRevealed && isRightAnswer && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                      )}
                      {isRevealed && isChosen && !isRightAnswer && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-600">
                {isEn
                  ? 'Step 1: Classical Scratchpad (Unlock solution once ready)'
                  : '1. Adım: Klasik Soru Çözüm Alanı (Kendiniz Çözdükten Sonra Açın)'}
              </div>
              <textarea
                rows={3}
                value={paperNotes[q.num] || ''}
                onChange={(e) =>
                  setClassicalNotes((prev) => ({
                    ...prev,
                    [activePaper.id]: {
                      ...(prev[activePaper.id] || {}),
                      [q.num]: e.target.value,
                    },
                  }))
                }
                placeholder={
                  isEn
                    ? 'Optional notes or intermediate equations...'
                    : 'İsterseniz bulduğunuz ara adımları veya nihai sonucu buraya not edin...'
                }
                className="w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#09251C] focus:outline-none sm:text-sm"
              />
              {!isRevealed && (
                <button
                  type="button"
                  onClick={handleRevealClassical}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#09251C] px-4 py-2.5 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c]"
                >
                  <Eye className="h-4 w-4" />
                  {isEn ? 'Reveal Step-by-Step Solution' : 'Adım Adım Çözümü Göster'}
                </button>
              )}
            </div>
          )}

          {!isRevealed ? (
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-[#FAF6F0] px-4 py-4 text-xs text-slate-600 sm:text-sm">
              <Lock className="h-4 w-4 shrink-0 text-slate-400" />
              <span>
                {isEn
                  ? 'The step-by-step physics walkthrough is hidden until you select an option above.'
                  : 'Adım adım fizik çözümü şu anda gizli. Yukarıdan bir şık işaretlediğinizde detaylı çözüm otomatik olarak açılacaktır.'}
              </span>
            </div>
          ) : (
            <div className="space-y-4 rounded-xl border border-[#09251C]/20 bg-[#FAF6F0] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2.5">
                  {isMcq ? (
                    isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span className="text-sm font-extrabold text-emerald-800 sm:text-base">
                          {isEn ? 'Correct!' : 'Doğru İşaretlediniz!'} ({isEn ? 'Answer' : 'Cevap'}:{' '}
                          {bt(q.correctLabel, lang)})
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-red-600" />
                        <span className="text-sm font-extrabold text-red-800 sm:text-base">
                          {isEn ? 'Incorrect' : 'Yanlış İşaretlediniz'} ·{' '}
                          {isEn ? 'Correct Answer' : 'Doğru Cevap'}: {bt(q.correctLabel, lang)}
                        </span>
                      </>
                    )
                  ) : (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-[#09251C]" />
                      <span className="text-sm font-extrabold text-[#09251C] sm:text-base">
                        {bt(q.correctLabel, lang)}
                      </span>
                    </>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleResetQuestion(q.num)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {isEn ? 'Retry Question' : 'Tekrar Çöz'}
                </button>
              </div>

              {q.officialNote && (
                <div className="flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div>
                    <strong>{isEn ? 'Official Exam Key Note: ' : 'Resmi Anahtar Notu: '}</strong>
                    <MathText text={bt(q.officialNote, lang)} />
                  </div>
                </div>
              )}

              <div className="space-y-2.5">
                <div className="text-xs font-extrabold uppercase tracking-wide text-[#09251C]">
                  {isEn ? 'Step 2: Detailed Step-by-Step Solution' : '2. Adım: Adım Adım Detaylı Çözüm'}
                </div>
                <div className="space-y-2">
                  {q.stepByStepSolution.map((step, sIdx) => (
                    <div
                      key={`${activePaper.id}-q${q.num}-step${sIdx}`}
                      className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-800"
                    >
                      <MathText text={bt(step, lang)} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs leading-relaxed text-emerald-950 sm:text-sm">
                <strong className="font-extrabold text-emerald-900">
                  {isEn ? 'Exam Tip & Key Idea: ' : 'Sınav İpucu & Ana Fikir: '}
                </strong>
                <MathText text={bt(q.keyTakeaway, lang)} />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              disabled={safeQIdx <= 0}
              onClick={() => setActiveQIndex((i) => Math.max(0, i - 1))}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {safeQIdx > 0
                ? isEn
                  ? `Back to Q${activePaper.questions[safeQIdx - 1].num}`
                  : `Soru ${activePaper.questions[safeQIdx - 1].num}'e Dön`
                : isEn
                ? 'Previous'
                : 'Önceki Soru'}
            </button>

            <button
              type="button"
              disabled={safeQIdx >= activePaper.questions.length - 1}
              onClick={() =>
                setActiveQIndex((i) => Math.min(activePaper.questions.length - 1, i + 1))
              }
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {safeQIdx < activePaper.questions.length - 1
                ? isEn
                  ? `Next: Q${activePaper.questions[safeQIdx + 1].num}`
                  : `Soru ${activePaper.questions[safeQIdx + 1].num}'e Geç`
                : isEn
                ? 'Next Question'
                : 'Sonraki Soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
