import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  ExternalLink,
  FileText,
  Lightbulb,
} from 'lucide-react';
import { FIZ103_STUDY_SETS } from '../data/fiz103StudySets';
import { bt, Fiz103Lang, FIZ103StudyQuestion, FIZ103StudySet } from '../types/fiz103';
import { MathText } from './MathText';
import { trackClarityTag } from '../utils/analytics';
import { resolvePdfOpenUrl } from '../utils/pdfLoader';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface FIZ103StudyQuestionsViewProps {
  lang: Fiz103Lang;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number) => void;
  initialSetId?: FIZ103StudySet['id'];
}

export const FIZ103StudyQuestionsView: React.FC<FIZ103StudyQuestionsViewProps> = ({
  lang,
  onPeekSlide,
  initialSetId,
}) => {
  const isEn = lang === 'en';
  const [selectedSetId, setSelectedSetId] = useState<FIZ103StudySet['id']>(
    initialSetId || FIZ103_STUDY_SETS[0].id
  );
  const [activeQIndex, setActiveQIndex] = useState<number>(0);
  const [showAllSteps, setShowAllSteps] = useState<boolean>(true);
  const [partOverrides, setPartOverrides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSetId) {
      setSelectedSetId(initialSetId);
      setActiveQIndex(0);
    }
  }, [initialSetId]);

  const activeSet: FIZ103StudySet =
    FIZ103_STUDY_SETS.find((s) => s.id === selectedSetId) || FIZ103_STUDY_SETS[0];

  const safeQIdx = Math.min(Math.max(0, activeQIndex), activeSet.questions.length - 1);
  const activeQ: FIZ103StudyQuestion = activeSet.questions[safeQIdx];

  const totalQuestionsAllSets = useMemo(
    () => FIZ103_STUDY_SETS.reduce((acc, s) => acc + s.questions.length, 0),
    []
  );

  const totalSubPartsAllSets = useMemo(
    () =>
      FIZ103_STUDY_SETS.reduce(
        (acc, s) => acc + s.questions.reduce((qAcc, q) => qAcc + q.parts.length, 0),
        0
      ),
    []
  );

  const handleSelectSet = (setId: FIZ103StudySet['id']) => {
    setSelectedSetId(setId);
    setActiveQIndex(0);
    const target = FIZ103_STUDY_SETS.find((s) => s.id === setId);
    if (target) {
      trackClarityTag('aktif_konu', `FIZ103 Çalışma Soruları - ${bt(target.title, lang)}`);
    }
  };

  const handleSelectQuestion = (idx: number) => {
    setActiveQIndex(idx);
    const targetQ = activeSet.questions[idx];
    if (targetQ) {
      trackClarityTag('aktif_konu', `${bt(activeSet.title, lang)} - Soru ${targetQ.num}`);
    }
  };

  const isPartStepsVisible = (partKey: string): boolean => {
    if (partKey in partOverrides) {
      return partOverrides[partKey];
    }
    return showAllSteps;
  };

  const togglePartSteps = (partKey: string) => {
    const current = isPartStepsVisible(partKey);
    setPartOverrides((prev) => ({ ...prev, [partKey]: !current }));
  };

  const handleToggleGlobalSteps = () => {
    setShowAllSteps((prev) => !prev);
    setPartOverrides({});
  };

  return (
    <div className="space-y-5">
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#A55704]">
              <BookOpenCheck className="h-3.5 w-3.5" />
              {isEn
                ? `FIZ103 Classical Problem Sets (${FIZ103_STUDY_SETS.length} Sets · ${totalQuestionsAllSets} Problems · ${totalSubPartsAllSets} Parts)`
                : `FIZ103 Klasik Çalışma Soruları (${FIZ103_STUDY_SETS.length} Föy · ${totalQuestionsAllSets} Ana Soru · ${totalSubPartsAllSets} Alt Çözüm)`}
            </div>
            <h1 className="text-xl font-extrabold text-[#09251C] sm:text-2xl">
              {isEn
                ? 'Solved Quizzes & Classical Mechanics Exams — Full Derivations'
                : 'Başkent Quiz-I & Klasik Sınav Arşivi — Adım Adım Çözümler'}
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {isEn
                ? 'Multi-part classical physics problems solved cleanly with FBDs, vector algebra, and energy balance. Hide steps anytime to practice blind.'
                : 'Çok şıklı klasik fizik problemleri tüm ara adımlarıyla çözülmüştür. Kendi çözümünüzü denemek için adımları gizleyebilir veya orijinal PDF sayfalarına tek tıkla bakabilirsiniz.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleGlobalSteps}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-bold transition-colors ${
                showAllSteps
                  ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC] hover:bg-[#0f3a2c]'
                  : 'border-[#A55704] bg-[#F8EADC] text-[#09251C] hover:bg-[#F3D2AF]'
              }`}
            >
              {showAllSteps ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  {isEn ? 'Hide Steps (Self-Practice)' : 'Adımları Gizle (Kendim Çözeyim)'}
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  {isEn ? 'Show All Solution Steps' : 'Tüm Adım Adım Çözümleri Göster'}
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3 Study Set Cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {FIZ103_STUDY_SETS.map((studySet) => {
            const active = studySet.id === activeSet.id;
            const subCount = studySet.questions.reduce((acc, item) => acc + item.parts.length, 0);
            return (
              <button
                key={studySet.id}
                type="button"
                onClick={() => handleSelectSet(studySet.id)}
                className={`flex flex-col justify-between gap-2 rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC] shadow-sm'
                    : 'border-slate-200 bg-[#FAF6F0] text-[#09251C] hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-extrabold ${
                        active ? 'bg-[#A55704] text-[#F8EADC]' : 'bg-[#F8EADC] text-[#A55704]'
                      }`}
                    >
                      {studySet.moduleRange}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        active ? 'text-[#F3D2AF]' : 'text-slate-500'
                      }`}
                    >
                      {studySet.questions.length} {isEn ? 'Qs' : 'Soru'} · {subCount}{' '}
                      {isEn ? 'Parts' : 'Şık'}
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-extrabold sm:text-base">
                    {bt(studySet.title, lang)}
                  </h2>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? 'text-[#F8EADC]/80' : 'text-slate-600'
                    }`}
                  >
                    {bt(studySet.subtitle, lang)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Study Set PDF Quick Actions */}
        <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-[#FAF6F0] px-4 py-3 text-center text-xs text-slate-700 sm:flex-row sm:justify-between sm:text-left">
          <div className="min-w-0">
            <strong className="text-[#09251C]">{activeQ.pdfLabel || activeSet.pdfLabel}</strong>
            <span className="text-slate-500"> · {bt(activeSet.badge, lang)}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() =>
                onPeekSlide(
                  activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl,
                  activeQ.pdfLabel || activeSet.pdfLabel,
                  activeQ.questionPage
                )
              }
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
            >
              <FileText className="h-3.5 w-3.5 text-[#A55704]" />
              {isEn
                ? `Source PDF (p.${activeQ.questionPage})`
                : `Orijinal Soru PDF (s.${activeQ.questionPage})`}
            </button>
            <a
              href={resolvePdfOpenUrl(activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl, activeQ.questionPage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
              {isEn ? 'Open PDF' : 'Yeni Sekmede Aç'}
            </a>
          </div>
        </div>
      </section>

      <SingleQuestionCarouselNav
        heading={bt(activeSet.title, lang)}
        statusRow={
          <span className="font-mono text-slate-600 tabular-nums">
            {activeQ.parts.length} {isEn ? 'Sub-parts' : 'Alt Bölüm'} · {activeSet.questions.length}{' '}
            {isEn ? 'Problems' : 'Soru'}
          </span>
        }
        items={activeSet.questions.map((item, idx): QuestionNavItem => ({
          id: item.id,
          label: `${isEn ? 'Problem' : 'Soru'} ${item.num} / ${activeSet.questions.length}`,
          topic: `${isEn ? 'Topic' : 'Konu'}: ${bt(item.topicTag, lang)}`,
          tone: idx === safeQIdx ? 'active' : 'default',
        }))}
        activeIndex={safeQIdx}
        onSelectIndex={handleSelectQuestion}
      />

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

        <div className="space-y-4 p-4 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>{bt(activeQ.topicTag, lang)}</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(
                      activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl,
                      activeQ.pdfLabel || activeSet.pdfLabel,
                      activeQ.questionPage
                    )
                  }
                  className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                >
                  <FileText className="h-3 w-3" />
                  PDF {isEn ? `p.${activeQ.questionPage}` : `s.${activeQ.questionPage}`}
                </button>
                <a
                  href={resolvePdfOpenUrl(activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl, activeQ.questionPage)}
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
            <h2 className="text-[15px] font-extrabold leading-snug text-[#09251C] sm:text-base">
              {bt(activeQ.title, lang)}
            </h2>
            {activeQ.overviewLatex && (
              <div className="mt-2 text-sm font-medium leading-relaxed text-[#09251C]">
                <MathText text={bt(activeQ.overviewLatex, lang)} />
              </div>
            )}
          </div>

          <div className="space-y-3.5">
            {activeQ.parts.map((part, pIdx) => {
              const partKey = `${activeQ.id}-part-${pIdx}`;
              const stepsVisible = isPartStepsVisible(partKey);

              return (
                <div
                  key={partKey}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-[#FAF6F0]/75 px-4 py-3">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-md bg-[#09251C] px-2 py-0.5 font-mono text-xs font-extrabold text-[#F8EADC]">
                        {part.label}
                      </span>
                      <div className="min-w-0 text-sm font-semibold leading-relaxed text-[#09251C] sm:text-[15px]">
                        <MathText text={bt(part.promptLatex, lang)} />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => togglePartSteps(partKey)}
                      aria-expanded={stepsVisible}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-[#09251C] hover:bg-[#F8EADC]/60"
                    >
                      {stepsVisible ? (
                        <>
                          <span>{isEn ? 'Hide Steps' : 'Adımları Gizle'}</span>
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          <span>{isEn ? 'Show Steps' : 'Adım Adım Çözümü Aç'}</span>
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {stepsVisible ? (
                    <div className="space-y-3 p-4">
                      <div className="space-y-2">
                        {part.steps.map((step, sIdx) => (
                          <div
                            key={`${partKey}-step-${sIdx}`}
                            className="rounded-lg border border-slate-200/80 bg-[#FAF6F0]/45 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 sm:text-sm"
                          >
                            <MathText text={bt(step, lang)} />
                          </div>
                        ))}
                      </div>

                      {part.note && (
                        <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                          <span>
                            <strong>{isEn ? 'Sheet Note: ' : 'Föy Notu: '}</strong>
                            <MathText text={bt(part.note, lang)} />
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/85 px-3.5 py-2 text-xs font-bold text-emerald-950 sm:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                        <span>{isEn ? 'Answer:' : 'Sonuç:'}</span>
                        <span className="font-semibold">
                          <MathText text={bt(part.finalAnswerLatex, lang)} />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-2.5 text-xs text-slate-500">
                      {isEn
                        ? 'Solution steps are hidden — solve on paper first, then click "Show Steps".'
                        : 'Çözüm adımları gizli — soruyu kendiniz çözdükten sonra "Adım Adım Çözümü Aç" butonuna tıklayın.'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[#A55704]/30 bg-[#F8EADC]/55 p-4 text-xs leading-relaxed text-[#09251C] sm:text-sm">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#A55704]" />
            <div>
              <strong className="font-extrabold text-[#A55704]">
                {isEn ? 'Exam Tip & Key Idea: ' : 'Sınav İpucu & Ana Fikir: '}
              </strong>
              <MathText text={bt(activeQ.keyTakeaway, lang)} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              disabled={safeQIdx <= 0}
              onClick={() => handleSelectQuestion(Math.max(0, safeQIdx - 1))}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {safeQIdx > 0
                ? isEn
                  ? `Back to Problem ${activeSet.questions[safeQIdx - 1].num}`
                  : `Soru ${activeSet.questions[safeQIdx - 1].num}'e Dön`
                : isEn
                ? 'Previous'
                : 'Önceki Soru'}
            </button>

            <button
              type="button"
              onClick={() =>
                onPeekSlide(
                  activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl,
                  activeQ.pdfLabel || activeSet.pdfLabel,
                  activeQ.questionPage
                )
              }
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#09251C] hover:bg-[#FAF6F0]"
            >
              <FileText className="h-3.5 w-3.5 text-[#A55704]" />
              {isEn ? `Original PDF (p.${activeQ.questionPage})` : `Orijinal Föy (s.${activeQ.questionPage})`}
            </button>

            <a
              href={resolvePdfOpenUrl(activeQ.pdfUrl || activeQ.pdfFile || activeSet.pdfUrl, activeQ.questionPage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#09251C] hover:bg-[#FAF6F0]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
              {isEn ? 'Open PDF' : 'PDF Aç'}
            </a>

            <button
              type="button"
              disabled={safeQIdx >= activeSet.questions.length - 1}
              onClick={() =>
                handleSelectQuestion(Math.min(activeSet.questions.length - 1, safeQIdx + 1))
              }
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {safeQIdx < activeSet.questions.length - 1
                ? isEn
                  ? `Next: Problem ${activeSet.questions[safeQIdx + 1].num}`
                  : `Soru ${activeSet.questions[safeQIdx + 1].num}'e Geç`
                : isEn
                ? 'Next Problem'
                : 'Sonraki Soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
