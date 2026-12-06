import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpenCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  ExternalLink,
  FileText,
  KeyRound,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { MAT101_STUDY_SETS } from '../data/mat101StudyQuestions';
import { MAT101StudyQuestion, MAT101StudySet } from '../types/mat101';
import { MathText } from './MathText';
import { trackClarityTag } from '../utils/analytics';
import { resolvePdfOpenUrl } from '../utils/pdfLoader';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface MAT101StudyQuestionsViewProps {
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number) => void;
  initialSetId?: MAT101StudySet['id'];
}

export const MAT101StudyQuestionsView: React.FC<MAT101StudyQuestionsViewProps> = ({
  onPeekSlide,
  initialSetId,
}) => {
  const [selectedSetId, setSelectedSetId] = useState<MAT101StudySet['id']>(
    initialSetId || MAT101_STUDY_SETS[0].id
  );
  const [activeQIndex, setActiveQIndex] = useState<number>(0);
  // Default true because the user wants step-by-step solutions shown immediately; users can toggle to practice blind
  const [showAllSteps, setShowAllSteps] = useState<boolean>(true);
  const [partOverrides, setPartOverrides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialSetId) {
      setSelectedSetId(initialSetId);
      setActiveQIndex(0);
    }
  }, [initialSetId]);

  const activeSet: MAT101StudySet =
    MAT101_STUDY_SETS.find((s) => s.id === selectedSetId) || MAT101_STUDY_SETS[0];

  const safeQIdx = Math.min(Math.max(0, activeQIndex), activeSet.questions.length - 1);
  const activeQ: MAT101StudyQuestion = activeSet.questions[safeQIdx];

  const totalQuestionsAllSets = useMemo(
    () => MAT101_STUDY_SETS.reduce((acc, s) => acc + s.questions.length, 0),
    []
  );

  const totalSubPartsAllSets = useMemo(
    () =>
      MAT101_STUDY_SETS.reduce(
        (acc, s) => acc + s.questions.reduce((qAcc, q) => qAcc + q.parts.length, 0),
        0
      ),
    []
  );

  const handleSelectSet = (setId: MAT101StudySet['id']) => {
    setSelectedSetId(setId);
    setActiveQIndex(0);
    const target = MAT101_STUDY_SETS.find((s) => s.id === setId);
    if (target) {
      trackClarityTag('aktif_konu', `Hocanın Çalışma Soruları - ${target.title}`);
    }
  };

  const handleSelectQuestion = (idx: number) => {
    setActiveQIndex(idx);
    const targetQ = activeSet.questions[idx];
    if (targetQ) {
      trackClarityTag('aktif_konu', `${activeSet.title} - Soru ${targetQ.num}`);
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
      {/* Header & Study Set Selector */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="min-w-0 max-w-3xl">
            <div className="mb-1 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-[#A55704]">
              <BookOpenCheck className="h-3.5 w-3.5" />
              MAT101 Hocanın Çalışma Soruları ({MAT101_STUDY_SETS.length} Föy · {totalQuestionsAllSets} Ana Soru · {totalSubPartsAllSets} Alt Çözüm)
            </div>
            <h1 className="text-xl font-extrabold text-[#09251C] sm:text-2xl">
              Exercise 1, Problem Set 1 &amp; Problem Set 2 — Adım Adım Çözümler
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Derste paylaşılan el yazısı alıştırma föyü (Exercises 1) ve Problem Set 1–2 soruları tüm şıklarıyla birlikte adım adım çözülmüştür. Dilerseniz kendi çözümünüzü denemek için adımları gizleyebilir veya orijinal PDF sayfalarına tek tıkla bakabilirsiniz.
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
                  Adımları Gizle (Kendim Çözeyim)
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Tüm Adım Adım Çözümleri Göster
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3 Study Set Cards */}
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {MAT101_STUDY_SETS.map((studySet) => {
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
                      {studySet.questions.length} Soru · {subCount} Şık
                    </span>
                  </div>
                  <h2 className="mt-2 text-sm font-extrabold sm:text-base">{studySet.title}</h2>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? 'text-[#F8EADC]/80' : 'text-slate-600'
                    }`}
                  >
                    {studySet.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Study Set PDF Quick Actions */}
        <div className="mt-4 flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-[#FAF6F0] px-4 py-3 text-center text-xs text-slate-700 sm:flex-row sm:justify-between sm:text-left">
          <div className="min-w-0">
            <strong className="text-[#09251C]">{activeSet.pdfLabel}</strong>
            <span className="text-slate-500"> · {activeSet.badge}</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => onPeekSlide(activeSet.pdfUrl, activeSet.pdfLabel, activeQ.questionPage)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
            >
              <FileText className="h-3.5 w-3.5 text-[#A55704]" />
              Orijinal Soru PDF (s.{activeQ.questionPage})
            </button>
            <a
              href={resolvePdfOpenUrl(activeSet.pdfUrl, activeQ.questionPage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-[#09251C] hover:bg-[#F5ECE0]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
              Yeni Sekmede Aç
            </a>

            {activeSet.solutionPdfFile && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(
                      activeSet.solutionPdfUrl || activeSet.solutionPdfFile!,
                      activeSet.solutionPdfLabel || 'El Yazısı Çözüm PDF',
                      activeQ.solutionPage || 1
                    )
                  }
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100"
                >
                  <KeyRound className="h-3.5 w-3.5 text-amber-700" />
                  El Yazısı Çözüm (s.{activeQ.solutionPage || 1})
                </button>
                <a
                  href={resolvePdfOpenUrl(activeSet.solutionPdfUrl || activeSet.solutionPdfFile, activeQ.solutionPage || 1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-950 hover:bg-amber-100"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-amber-700" />
                  Çözüm PDF
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Single-Question Swipeable Navigator */}
      <SingleQuestionCarouselNav
        heading={activeSet.title}
        statusRow={
          <span className="font-mono text-slate-600 tabular-nums">
            {activeQ.parts.length} Alt Bölüm · {activeSet.questions.length} Soru
          </span>
        }
        items={activeSet.questions.map((item, idx): QuestionNavItem => ({
          id: item.id,
          label: `Soru ${item.num} / ${activeSet.questions.length}`,
          topic: `Konu: ${item.topicTag}`,
          tone: idx === safeQIdx ? 'active' : 'default',
        }))}
        activeIndex={safeQIdx}
        onSelectIndex={handleSelectQuestion}
      />

      {/* Active Question Step-by-Step Workspace */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

        <div className="space-y-4 p-4 sm:p-6">
          {/* Stem / Header Card */}
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>{activeQ.topicTag}</span>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onPeekSlide(activeSet.pdfUrl, activeSet.pdfLabel, activeQ.questionPage)}
                  className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                >
                  <FileText className="h-3 w-3" />
                  PDF s.{activeQ.questionPage}
                </button>
                <a
                  href={resolvePdfOpenUrl(activeSet.pdfUrl, activeQ.questionPage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#A55704] hover:underline"
                  title="PDF yeni sekmede aç"
                >
                  <ExternalLink className="h-3 w-3" />
                  <span>Aç</span>
                </a>
              </div>
            </div>
            <h2 className="text-[15px] font-extrabold leading-snug text-[#09251C] sm:text-base">
              {activeQ.title}
            </h2>
            {activeQ.overviewLatex && (
              <div className="mt-2 text-sm font-medium leading-relaxed text-[#09251C]">
                <MathText text={activeQ.overviewLatex} />
              </div>
            )}
          </div>

          {/* Sub-parts list */}
          <div className="space-y-3.5">
            {activeQ.parts.map((part, pIdx) => {
              const partKey = `${activeQ.id}-part-${pIdx}`;
              const stepsVisible = isPartStepsVisible(partKey);

              return (
                <div
                  key={partKey}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  {/* Sub-part question row */}
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 bg-[#FAF6F0]/75 px-4 py-3">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span className="mt-0.5 inline-flex shrink-0 items-center justify-center rounded-md bg-[#09251C] px-2 py-0.5 font-mono text-xs font-extrabold text-[#F8EADC]">
                        {part.label}
                      </span>
                      <div className="min-w-0 text-sm font-semibold leading-relaxed text-[#09251C] sm:text-[15px]">
                        <MathText text={part.promptLatex} />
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
                          <span>Adımları Gizle</span>
                          <ChevronUp className="h-3.5 w-3.5" />
                        </>
                      ) : (
                        <>
                          <span>Adım Adım Çözümü Aç</span>
                          <ChevronDown className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>

                  {/* Step-by-step solution + final answer */}
                  {stepsVisible ? (
                    <div className="space-y-3 p-4">
                      <div className="space-y-2">
                        {part.steps.map((step, sIdx) => (
                          <div
                            key={`${partKey}-step-${sIdx}`}
                            className="rounded-lg border border-slate-200/80 bg-[#FAF6F0]/45 px-3.5 py-2.5 text-xs leading-relaxed text-slate-800 sm:text-sm"
                          >
                            <MathText text={step} />
                          </div>
                        ))}
                      </div>

                      {part.note && (
                        <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                          <span>
                            <strong>Föy Notu: </strong>
                            <MathText text={part.note} />
                          </span>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50/85 px-3.5 py-2 text-xs font-bold text-emerald-950 sm:text-sm">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                        <span>Sonuç:</span>
                        <span className="font-semibold">
                          <MathText text={part.finalAnswerLatex} />
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-2.5 text-xs text-slate-500">
                      Çözüm adımları gizli — soruyu kendiniz çözdükten sonra &ldquo;Adım Adım Çözümü Aç&rdquo; butonuna tıklayın.
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key Takeaway */}
          <div className="flex items-start gap-2.5 rounded-xl border border-[#A55704]/30 bg-[#F8EADC]/55 p-4 text-xs leading-relaxed text-[#09251C] sm:text-sm">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#A55704]" />
            <div>
              <strong className="font-extrabold text-[#A55704]">Sınav İpucu &amp; Ana Fikir: </strong>
              <MathText text={activeQ.keyTakeaway} />
            </div>
          </div>

          {/* Symmetrical Bottom Prev/Next Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              disabled={safeQIdx <= 0}
              onClick={() => handleSelectQuestion(Math.max(0, safeQIdx - 1))}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {safeQIdx > 0
                ? `Soru ${activeSet.questions[safeQIdx - 1].num}'e Dön`
                : 'Önceki Soru'}
            </button>

            <button
              type="button"
              onClick={() => onPeekSlide(activeSet.pdfUrl, activeSet.pdfLabel, activeQ.questionPage)}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#09251C] hover:bg-[#FAF6F0]"
            >
              <FileText className="h-3.5 w-3.5 text-[#A55704]" />
              Orijinal Föy (s.{activeQ.questionPage})
            </button>

            <a
              href={resolvePdfOpenUrl(activeSet.pdfUrl, activeQ.questionPage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#09251C] hover:bg-[#FAF6F0]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#A55704]" />
              PDF Aç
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
                ? `Soru ${activeSet.questions[safeQIdx + 1].num}'e Geç`
                : 'Sonraki Soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
