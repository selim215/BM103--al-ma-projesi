import React, { useMemo } from 'react';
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
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 border-b border-slate-200 pb-3.5 text-center">
        <h2 className="text-lg font-bold text-[#09251C]">
          {bt(module.tag, lang)} —{' '}
          {isEn ? 'FIZ103 Key Insights & Exam Traps' : 'FIZ103 Hap Bilgiler & Sınav Tuzakları'}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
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
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <h2 className="text-lg font-bold text-[#09251C]">
          {bt(module.tag, lang)} — {isEn ? 'Topic Practice Quiz' : 'Konu Pekiştirme Testi'}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          {isEn
            ? 'Select an option to immediately reveal the correct answer, step-by-step physics solution, and Serway page reference.'
            : 'Bir şık seçtiğiniz anda doğru cevabı, adım adım çözümü ve Serway sayfa referansını anında görüntüleyin.'}
        </p>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={toggleOnlyWrong}
          disabled={!onlyWrong && wrongCount === 0}
          className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-bold shadow-xs transition-colors whitespace-nowrap ${
            onlyWrong
              ? 'border-[#09251C] bg-[#09251C] text-[#F8EADC] hover:bg-[#0f3a2c]'
              : wrongCount > 0
              ? 'border-red-300 bg-red-50 text-red-800 hover:border-red-400 hover:bg-red-100'
              : 'cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400'
          }`}
        >
          <Filter className="h-3.5 w-3.5" />
          {onlyWrong
            ? isEn
              ? 'All Questions'
              : 'Tüm Sorular'
            : `${isEn ? 'Wrong Only' : 'Sadece Hatalılar'} (${wrongCount})`}
        </button>

        <button
          type="button"
          onClick={resetRetrySession}
          disabled={!onlyWrong && wrongCount === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#A55704]" />
          {isEn ? 'Reset Retry Mode' : 'Tekrar Modunu Sıfırla'}
        </button>

        <button
          type="button"
          onClick={handleFullReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#A55704]" />
          {isEn ? 'Reset Quiz' : 'Testi Sıfırla'}
        </button>
      </div>

      <SingleQuestionCarouselNav
        heading={`${bt(module.tag, lang)} · ${
          onlyWrong
            ? isEn
              ? 'Retry Wrong Questions'
              : 'Hatalı Soruları Tekrar Çöz'
            : isEn
            ? 'Topic Practice Quiz'
            : 'Konu Pekiştirme Testi'
        }`}
        statusRow={
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onlyWrong ? (
              <>
                <span className="font-mono text-[#A55704] tabular-nums">
                  {isEn ? 'Retry' : 'Tekrar'}: {activePos + 1} / {visibleIndices.length}
                </span>
                <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>
                    {isEn ? `Remaining Wrong: ${wrongCount}` : `Kalan Hatalı: ${wrongCount}`}
                  </span>
                </span>
                {wrongCount === 0 && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      {isEn ? 'All wrong questions fixed!' : 'Tüm hatalılar düzeltildi!'}
                    </span>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="font-mono text-slate-600 tabular-nums">
                  {isEn ? 'Solved' : 'Çözülen'}: {answeredCount} / {total}
                </span>
                {answeredCount > 0 && (
                  <>
                    <span className="inline-flex items-center gap-1 text-emerald-700 tabular-nums">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>
                        {correctCount} {isEn ? 'Correct' : 'Doğru'}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                      <XCircle className="h-4 w-4 shrink-0" />
                      <span>
                        {wrongCount} {isEn ? 'Wrong' : 'Yanlış'}
                      </span>
                    </span>
                  </>
                )}
              </>
            )}
          </div>
        }
        items={navItems}
        activeIndex={activePos}
        onSelectIndex={setActivePos}
      />

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
        <div className="h-[3px] w-full bg-[#A55704]" aria-hidden="true" />

        <div className="space-y-5 p-4 sm:p-6">
          <div className="rounded-xl border border-slate-200 bg-[#FAF6F0] p-4 sm:p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>{isEn ? 'Concept Problem' : 'Konu Sorusu'}</span>
              <div className="flex items-center gap-2">
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                    isFinalScope
                      ? 'bg-slate-200 text-slate-700'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {isFinalScope ? 'Final' : isEn ? 'Midterm' : 'Vize'}
                </span>
                {q.pdfPage && (
                  <button
                    type="button"
                    onClick={() =>
                      onPeekSlide(SERWAY_PDF_FILE, SERWAY_PDF_LABEL, q.pdfPage!, module.id)
                    }
                    className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                  >
                    <BookOpen className="h-3 w-3" />
                    {isEn ? `p.${q.pdfPage}` : `s.${q.pdfPage}`}
                  </button>
                )}
              </div>
            </div>
            <div className="text-[15px] font-semibold leading-relaxed text-[#09251C] sm:text-base">
              <MathText text={bt(q.q, lang)} />
            </div>
          </div>

          <div className="space-y-2.5">
            {q.opts.map((opt, oIdx) => {
              const letter = String.fromCharCode(65 + oIdx);
              const isChosen = chosen === oIdx;
              const showOk = isAnswered && oIdx === q.ans;
              const showBad = isAnswered && isChosen && oIdx !== q.ans;
              let btnClass =
                'border-slate-200 bg-white text-slate-900 hover:border-[#09251C] hover:bg-slate-50';
              let badgeClass = 'bg-slate-100 text-[#09251C]';

              if (isAnswered) {
                if (showOk) {
                  btnClass = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500';
                  badgeClass = 'bg-emerald-600 text-white';
                } else if (showBad) {
                  btnClass = 'border-red-400 bg-red-50 text-red-950';
                  badgeClass = 'bg-red-600 text-white';
                } else {
                  btnClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
                  badgeClass = 'bg-slate-200 text-slate-600';
                }
              }

              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(currentOrigIdx, oIdx)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all ${btnClass} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-extrabold ${badgeClass}`}
                  >
                    {letter}
                  </span>
                  <div className="min-w-0 flex-1 text-sm font-medium sm:text-[15px]">
                    <MathText text={bt(opt, lang)} />
                  </div>
                  {showOk && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {showBad && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-600" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="space-y-3 rounded-xl border border-slate-200 bg-[#FAF6F0] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                      <span className="text-emerald-800">
                        {isEn ? 'Correct!' : 'Doğru Cevap!'}
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-red-700" />
                      <span className="text-red-800">
                        {isEn
                          ? `Incorrect · Answer: ${String.fromCharCode(65 + q.ans)}`
                          : `Yanlış · Doğru Cevap: ${String.fromCharCode(65 + q.ans)}`}
                      </span>
                    </>
                  )}
                </div>
                {q.pdfPage && (
                  <button
                    type="button"
                    onClick={() =>
                      onPeekSlide(SERWAY_PDF_FILE, SERWAY_PDF_LABEL, q.pdfPage!, module.id)
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-bold text-[#09251C] hover:bg-slate-100"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#A55704]" />
                    Serway {isEn ? `p.${q.pdfPage}` : `s.${q.pdfPage}`}
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {q.expSteps.map((step, sIdx) => (
                  <div
                    key={sIdx}
                    className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-slate-800"
                  >
                    <MathText text={bt(step, lang)} />
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50/85 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed text-emerald-950">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <div>
                  <strong className="font-extrabold text-emerald-900">
                    {isEn ? 'Exam Insight: ' : 'Sınav İpucu: '}
                  </strong>
                  <MathText text={bt(q.keyTakeaway, lang)} />
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setActivePos((i) => Math.max(0, i - 1))}
              disabled={prevOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {prevOrigIdx !== null
                ? isEn
                  ? `Back to Q${prevOrigIdx + 1}`
                  : `Soru ${prevOrigIdx + 1}'e Dön`
                : isEn
                ? 'Previous'
                : 'Önceki Soru'}
            </button>

            <button
              type="button"
              onClick={() =>
                setActivePos((i) => Math.min(visibleIndices.length - 1, i + 1))
              }
              disabled={nextOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {nextOrigIdx !== null
                ? isEn
                  ? `Next: Q${nextOrigIdx + 1}`
                  : `Soru ${nextOrigIdx + 1}'ye Geç`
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
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#09251C] pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-[#A55704] [overflow-wrap:anywhere]">
            {isEn ? 'FIZ103 Physics I (Mechanics)' : 'FIZ103 Fizik I (Mekanik)'} · {bt(module.tag, lang)}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-[#09251C] [overflow-wrap:anywhere]">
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
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-[#A55704] [overflow-wrap:anywhere]">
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
          <h3 className="text-base font-bold text-[#09251C]">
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
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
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
          <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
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
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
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
