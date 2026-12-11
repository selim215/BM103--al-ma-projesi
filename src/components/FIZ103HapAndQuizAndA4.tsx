import React, { useMemo } from 'react';
import { QuizSheet, SourcePageButton } from './shell/QuizSheet';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Lightbulb,
  Printer,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { bt, Fiz103Lang, FIZ103Module } from '../types/fiz103';
import { FIZ103_MODULES, SERWAY_PDF_FILE, SERWAY_PDF_LABEL } from '../data/fiz103Modules';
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
   FIZ103 HAP KARTLAR (Yığın + Sağa/Sola Kaydırma + Hata Tekrarı)
   ============================================================ */
export const FIZ103HapCards: React.FC<{
  module: FIZ103Module;
  lang: Fiz103Lang;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, lang, onPeekSlide }) => {
  const isEn = lang === 'en';
  const deckItems: HapDeckCardItem[] = useMemo(
    () =>
      module.hapBilgiler.map((item, idx) => ({
        id: `${module.id}-hap-${idx}`,
        badge: bt(item.badge, lang),
        sourceLabel: `${
          item.afterMidterm || module.midtermScope === 'after-midterm'
            ? 'Final · '
            : isEn
            ? 'Midterm · '
            : 'Vize · '
        }Serway ${isEn ? 'p.' : 's.'}${item.pdfPage}`,
        question: <MathText text={bt(item.q, lang)} />,
        answer: <MathText text={bt(item.a, lang)} />,
        peekSourceLabel: `${isEn ? 'Page' : 'Sayfa'} ${item.pdfPage}`,
        onPeekSource: () =>
          onPeekSlide(SERWAY_PDF_FILE, SERWAY_PDF_LABEL, item.pdfPage, module.id),
      })),
    [module, lang, isEn, onPeekSlide]
  );

  return (
    <section>
      <div className="mb-5">
        <p className="max-w-[60ch] text-[14px] leading-relaxed text-muted">
          {isEn
            ? 'Tap a card to flip and reveal the answer; swipe right if you know it, left to review again at the end of the deck.'
            : 'Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.'}
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={`${module.id}-${lang}`} />
    </section>
  );
};

/* ============================================================
   FIZ103 HIZLI SORU ÇÖZ (Tek Görünür Kaydırmalı Soru Gezgini)
   ============================================================ */
export const FIZ103QuickQuiz: React.FC<{
  module: FIZ103Module;
  lang: Fiz103Lang;
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, moduleId?: string) => void;
}> = ({ module, lang, answers, onSelect, onReset, onPeekSlide }) => {
  const isEn = lang === 'en';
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
          label: `${isEn ? 'Q' : 'Soru'} ${origIdx + 1} / ${total}`,
          topic: matchedSlide
            ? `${isEn ? 'Topic' : 'Konu'}: ${bt(matchedSlide.t, lang)}`
            : `${isEn ? 'Topic' : 'Konu'}: ${bt(module.title, lang)}`,
          tone,
        };
      }),
    [module, lang, isEn, visibleIndices, getDisplayAnswer, activePos, onlyWrong, total]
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
      lang={lang}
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
      question={<MathText text={bt(q.q, lang)} />}
      questionExtra={
        <span className="inline-flex rounded-full border border-ink px-2.5 py-0.5 text-[12px] font-medium text-ink">
          {isFinalScope ? 'Final' : isEn ? 'Midterm' : 'Vize'}
        </span>
      }
      options={q.opts.map((opt, i) => <MathText key={i} text={bt(opt, lang)} />)}
      explanation={
        <div className="space-y-3">
          <ol className="space-y-2">
            {q.expSteps.map((step, sIdx) => (
              <li key={sIdx} className="flex gap-3">
                <span className="mt-0.5 font-mono text-[12px] text-muted">{String(sIdx + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <MathText text={bt(step, lang)} />
                </span>
              </li>
            ))}
          </ol>
          <p className="rounded-xl bg-mint-50 px-4 py-3">
            <strong className="font-semibold">{isEn ? 'Exam insight: ' : 'Sınav ipucu: '}</strong>
            <MathText text={bt(q.keyTakeaway, lang)} />
          </p>
        </div>
      }
      explanationAction={
        q.pdfPage ? (
          <SourcePageButton
            label={`Serway ${isEn ? 'p.' : 's.'}${q.pdfPage}`}
            onClick={() => onPeekSlide(SERWAY_PDF_FILE, SERWAY_PDF_LABEL, q.pdfPage!, module.id)}
          />
        ) : undefined
      }
    />
  );
};

/* ============================================================
   FIZ103 A4 ÖZETLER (Yan Yana Kaydırmalı Sayfalar + Tam Baskı)
   ============================================================ */
export const FIZ103A4Sheet: React.FC<{
  module: FIZ103Module;
  lang: Fiz103Lang;
  sectionsSubset?: FIZ103Module['summaryA4'];
  pageSubtitle?: string;
}> = ({ module, lang, sectionsSubset, pageSubtitle }) => {
  const isEn = lang === 'en';
  const sections = sectionsSubset || module.summaryA4;
  return (
    <article className="a4-sheet mx-auto w-full max-w-[min(210mm,100%)] overflow-hidden rounded-xl border border-slate-300 bg-white p-4 text-[#111827] shadow-sm sm:p-8">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-accent [overflow-wrap:anywhere]">
            {isEn ? 'FIZ103 Physics I (Mechanics)' : 'FIZ103 Fizik I (Mekanik)'} · {bt(module.tag, lang)}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-ink [overflow-wrap:anywhere]">
            {bt(module.title, lang)} — {isEn ? 'Summary' : 'Özet'}
          </h2>
        </div>
        <div className="min-w-0 text-left text-xs text-slate-600 sm:text-right">
          <div>{bt(module.chapterLabel, lang)}</div>
          <div className="[overflow-wrap:anywhere]">
            {SERWAY_PDF_LABEL} · {module.pageRange}
          </div>
        </div>
      </header>

      <div className="a4-cols grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((sec, idx) => (
          <section key={idx} className="a4-section min-w-0">
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-accent [overflow-wrap:anywhere]">
              <MathText text={bt(sec.h, lang)} />
            </h3>
            <ul className="list-disc space-y-1.5 pl-4 text-[13px] leading-snug text-slate-800 [overflow-wrap:anywhere]">
              {sec.items.map((item, iIdx) => (
                <li key={iIdx} className="min-w-0">
                  <MathText text={bt(item, lang)} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
};

export const FIZ103WeekA4View: React.FC<{ module: FIZ103Module; lang: Fiz103Lang }> = ({
  module,
  lang,
}) => {
  const isEn = lang === 'en';
  const sectionGroups = useMemo(() => chunkArray(module.summaryA4, 2), [module.summaryA4]);
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      sectionGroups.map((group, idx) => ({
        id: `${module.id}-a4-p-${idx}`,
        label: `${bt(module.tag, lang)} · ${isEn ? 'Part' : 'Bölüm'} ${idx + 1}/${sectionGroups.length}`,
        content: (
          <FIZ103A4Sheet
            module={module}
            lang={lang}
            sectionsSubset={group}
            pageSubtitle={`${isEn ? 'Page' : 'Sayfa'} ${idx + 1}/${sectionGroups.length}`}
          />
        ),
      })),
    [module, lang, isEn, sectionGroups]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <div>
          <h3 className="text-base font-bold text-ink">
            {isEn ? 'FIZ103 A4 Formula & Concept Sheet' : 'FIZ103 A4 Formül & Konu Özeti'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            {isEn
              ? 'Swipe pages side-by-side or print the complete sheet as an A4 PDF.'
              : 'Sayfaları yan yana kaydırarak inceleyin veya tümünü A4 PDF olarak yazdırın.'}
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
          {isEn ? 'Print A4 / Save PDF' : 'A4 Yazdır / PDF Kaydet'}
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey={`${module.id}-${lang}`} />

      <div className="print-only-container hidden print:block">
        <FIZ103A4Sheet module={module} lang={lang} />
      </div>
    </div>
  );
};

export const FIZ103AllA4View: React.FC<{ lang: Fiz103Lang }> = ({ lang }) => {
  const isEn = lang === 'en';
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      FIZ103_MODULES.map((m) => ({
        id: `all-a4-${m.id}`,
        label: `${bt(m.tag, lang)} — ${bt(m.title, lang)}`,
        content: <FIZ103A4Sheet module={m} lang={lang} />,
      })),
    [lang]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-ink">
            {isEn
              ? 'FIZ103 Complete A4 Summary Pack (Serway Ch. 1–7)'
              : 'FIZ103 Tüm Modüller A4 Özet Paketi (Serway Bölüm 1–7)'}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            {isEn
              ? 'Swipe horizontally across chapters or print all A4 sheets at once.'
              : 'Modül özetlerini yan yana kaydırarak görüntüleyin veya tamamını tek seferde A4 PDF olarak yazdırın.'}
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
          {isEn ? 'Print All A4 / Save PDF' : 'Tümünü A4 Yazdır / PDF Kaydet'}
        </button>
      </div>

      <HorizontalA4Pager pages={pages} resetKey={`fiz103-all-a4-${lang}`} />

      <div className="print-only-container hidden print:block space-y-6">
        {FIZ103_MODULES.map((m, idx) => (
          <div key={m.id} className={idx > 0 ? 'a4-page-break' : ''}>
            <FIZ103A4Sheet module={m} lang={lang} />
          </div>
        ))}
      </div>
    </div>
  );
};
