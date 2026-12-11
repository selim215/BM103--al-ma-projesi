import React, { useMemo } from 'react';
import { QuizSheet, SourcePageButton } from './shell/QuizSheet';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Printer,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { MAT101Module } from '../types/mat101';
import { LECTURE_NOTES_LABEL, LECTURE_NOTES_PDF, MAT101_MODULES } from '../data/mat101Modules';
import { MathText } from './MathText';
import { trackClarityEvent } from '../utils/analytics';
import { useQuizRetry } from '../utils/useQuizRetry';
import { HapCardSwipeDeck, HapDeckCardItem } from './HapCardSwipeDeck';
import {
  HorizontalA4Page,
  HorizontalA4Pager,
  QuestionNavItem,
  SingleQuestionCarouselNav,
} from './SwipeDeckPrimitives';

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/* ============================================================
   MAT101 HAP KARTLAR (Yığın + Sağa/Sola Kaydırma + Hata Tekrarı)
   ============================================================ */
export const MAT101HapCards: React.FC<{
  module: MAT101Module;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, onPeekSlide }) => {
  const deckItems: HapDeckCardItem[] = useMemo(
    () =>
      module.hapBilgiler.map((item, idx) => ({
        id: `${module.id}-hap-${idx}`,
        badge: item.badge,
        sourceLabel: `${
          item.afterMidterm || module.midtermScope === 'after-midterm' ? 'Final · ' : 'Vize · '
        }Lecture Notes s.${item.pdfPage}`,
        question: <MathText text={item.q} />,
        answer: <MathText text={item.a} />,
        peekSourceLabel: `Sayfa ${item.pdfPage}`,
        onPeekSource: () =>
          onPeekSlide(LECTURE_NOTES_PDF, LECTURE_NOTES_LABEL, item.pdfPage, module.id),
      })),
    [module, onPeekSlide]
  );

  return (
    <section>
      <div className="mb-5">
        <p className="max-w-[60ch] text-[14px] leading-relaxed text-muted">
          Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={module.id} />
    </section>
  );
};

/* ============================================================
   MAT101 HIZLI SORU ÇÖZ (Tek Görünür Kaydırmalı Soru Gezgini)
   ============================================================ */
export const MAT101QuickQuiz: React.FC<{
  module: MAT101Module;
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, answers, onSelect, onReset, onPeekSlide }) => {
  const {
    activePos,
    setActivePos,
    onlyWrong,
    visibleIndices,
    currentOrigIdx,
    wrongCount,
    answeredCount,
    correctCount,
    getDisplayAnswer,
    handleSelectOption,
    toggleOnlyWrong,
    resetRetrySession,
    handleFullReset,
  } = useQuizRetry({
    resetKey: module.id,
    questions: module.quiz,
    answers,
    onSelect,
    onReset,
  });

  const total = module.quiz.length;
  const q = module.quiz[currentOrigIdx];

  const navItems: QuestionNavItem[] = useMemo(
    () =>
      visibleIndices.map((origIdx, pos) => {
        const item = module.quiz[origIdx];
        const chosen = getDisplayAnswer(origIdx);
        let tone: QuestionNavItem['tone'] = 'default';
        if (chosen !== undefined) {
          tone = chosen === item.ans ? 'correct' : 'wrong';
        } else if (pos === activePos) {
          tone = 'active';
        } else if (onlyWrong) {
          tone = 'wrong';
        }
        const matchedSlide = item.pdfPage
          ? module.slides.find((s) => s.n === item.pdfPage) ||
            module.slides.reduce<typeof module.slides[number] | undefined>((best, s) => {
              if (!best) return s;
              return Math.abs(s.n - item.pdfPage!) < Math.abs(best.n - item.pdfPage!) ? s : best;
            }, undefined)
          : undefined;
        return {
          id: `${module.id}-nav-${origIdx}`,
          label: `Soru ${origIdx + 1} / ${total}`,
          topic: matchedSlide ? `Konu: ${matchedSlide.t}` : `Konu: ${module.title}`,
          tone,
        };
      }),
    [module.id, module.title, module.slides, module.quiz, visibleIndices, getDisplayAnswer, activePos, onlyWrong, total]
  );

  if (!q) return null;

  const chosen = getDisplayAnswer(currentOrigIdx);
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.ans;
  const isFinalScope = Boolean(q.afterMidterm || module.midtermScope === 'after-midterm');
  const prevOrigIdx = activePos > 0 ? visibleIndices[activePos - 1] : null;
  const nextOrigIdx =
    activePos < visibleIndices.length - 1 ? visibleIndices[activePos + 1] : null;

  return (
    <QuizSheet
      navItems={navItems}
      activePos={activePos}
      setActivePos={setActivePos}
      visibleCount={visibleIndices.length}
      total={total}
      onlyWrong={onlyWrong}
      wrongCount={wrongCount}
      answeredCount={answeredCount}
      correctCount={correctCount}
      toggleOnlyWrong={toggleOnlyWrong}
      resetRetrySession={resetRetrySession}
      handleFullReset={handleFullReset}
      number={currentOrigIdx + 1}
      answerIndex={q.ans}
      chosen={chosen}
      onChoose={(oIdx) => handleSelectOption(currentOrigIdx, oIdx)}
      prevNumber={prevOrigIdx !== null ? prevOrigIdx + 1 : null}
      nextNumber={nextOrigIdx !== null ? nextOrigIdx + 1 : null}
      question={<MathText text={q.q} />}
      options={q.opts.map((opt, i) => <MathText key={i} text={opt} />)}
      explanation={<MathText text={q.exp} />}
      explanationAction={
        q.pdfPage ? (
          <SourcePageButton
            label={`Notlar s.${q.pdfPage}`}
            onClick={() => onPeekSlide(LECTURE_NOTES_PDF, LECTURE_NOTES_LABEL, q.pdfPage!, module.id)}
          />
        ) : undefined
      }
    />
  );
};

/* ============================================================
   MAT101 A4 ÖZETLER (Yan Yana Kaydırmalı Sayfalar + Tam Baskı)
   ============================================================ */
export const MAT101A4Sheet: React.FC<{
  module: MAT101Module;
  sectionsSubset?: MAT101Module['summaryA4'];
  pageSubtitle?: string;
}> = ({ module, sectionsSubset, pageSubtitle }) => {
  const sections = sectionsSubset || module.summaryA4;
  return (
    <article className="a4-sheet mx-auto w-full max-w-[min(210mm,100%)] overflow-hidden rounded-xl border border-slate-300 bg-white p-4 text-[#111827] shadow-sm sm:p-8">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-accent [overflow-wrap:anywhere]">
            MAT101 Matematik I (Calculus) · {module.tag}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-ink [overflow-wrap:anywhere]">
            {module.title} — Özet
          </h2>
        </div>
        <div className="min-w-0 text-left text-xs text-slate-600 sm:text-right">
          <div>{module.chapterLabel}</div>
          <div className="[overflow-wrap:anywhere]">
            {LECTURE_NOTES_LABEL} · {module.pageRange}
          </div>
        </div>
      </header>

      <div className="a4-cols grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((sec, idx) => (
          <section key={idx} className="a4-section min-w-0">
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-accent [overflow-wrap:anywhere]">
              <MathText text={sec.h} />
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-snug text-slate-800 [overflow-wrap:anywhere]">
              {sec.items.map((item, iIdx) => (
                <li key={iIdx} className="min-w-0">
                  <MathText text={item} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
};

export const MAT101WeekA4View: React.FC<{ module: MAT101Module }> = ({ module }) => {
  const sectionGroups = useMemo(() => chunkArray(module.summaryA4, 2), [module.summaryA4]);
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      sectionGroups.map((group, idx) => ({
        id: `${module.id}-a4-p-${idx}`,
        label: `${module.tag} · Bölüm ${idx + 1}/${sectionGroups.length}`,
        content: (
          <MAT101A4Sheet
            module={module}
            sectionsSubset={group}
            pageSubtitle={`Sayfa ${idx + 1}/${sectionGroups.length}`}
          />
        ),
      })),
    [module, sectionGroups]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <div>
          <h3 className="text-base font-bold text-ink">MAT101 A4 Formül &amp; Konu Özeti</h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Sayfaları yan yana kaydırarak inceleyin veya tümünü A4 PDF olarak yazdırın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackClarityEvent('a4_ozet_indirildi');
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs sm:text-sm font-bold text-paper hover:bg-accent-dark"
        >
          <Printer className="h-4 w-4" />
          A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey={module.id} />

      <div className="print-only-container hidden print:block">
        <MAT101A4Sheet module={module} />
      </div>
    </div>
  );
};

export const MAT101AllA4View: React.FC = () => {
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      MAT101_MODULES.map((m) => ({
        id: `all-a4-${m.id}`,
        label: `${m.tag} — ${m.title}`,
        content: <MAT101A4Sheet module={m} />,
      })),
    []
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-ink">
            MAT101 Tüm Modüller A4 Özet Paketi (Chapter 0–6)
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Modül özetlerini yan yana kaydırarak görüntüleyin veya tamamını tek seferde A4 PDF olarak yazdırın.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            trackClarityEvent('a4_ozet_indirildi');
            window.print();
          }}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs sm:text-sm font-bold text-paper hover:bg-accent-dark"
        >
          <Printer className="h-4 w-4" />
          Tümünü A4 Yazdır / PDF Kaydet
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey="mat101-all-a4" />

      <div className="print-only-container hidden print:block space-y-6">
        {MAT101_MODULES.map((m, idx) => (
          <div key={m.id} className={idx > 0 ? 'a4-page-break' : ''}>
            <MAT101A4Sheet module={m} />
          </div>
        ))}
      </div>
    </div>
  );
};
