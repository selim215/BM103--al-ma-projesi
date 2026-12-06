import React, { useMemo } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  RefreshCw,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { WeekModule } from '../types/course';
import { useQuizRetry } from '../utils/useQuizRetry';
import { QuestionNavItem, SingleQuestionCarouselNav } from './SwipeDeckPrimitives';

interface QuickQuizProps {
  week: WeekModule;
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
}

export const QuickQuiz: React.FC<QuickQuizProps> = ({
  week,
  answers,
  onSelect,
  onReset,
}) => {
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
    resetKey: week.id,
    questions: week.quiz,
    answers,
    onSelect,
    onReset,
  });

  const total = week.quiz.length;
  const q = week.quiz[currentOrigIdx];

  const navItems: QuestionNavItem[] = useMemo(
    () =>
      visibleIndices.map((origIdx, pos) => {
        const item = week.quiz[origIdx];
        const chosen = getDisplayAnswer(origIdx);
        let tone: QuestionNavItem['tone'] = 'default';
        if (chosen !== undefined) {
          tone = chosen === item.ans ? 'correct' : 'wrong';
        } else if (pos === activePos) {
          tone = 'active';
        } else if (onlyWrong) {
          tone = 'wrong';
        }
        const pageMatch = item.exp.match(/Sayfa\s*(\d+)/i);
        const pageNum = pageMatch ? Number(pageMatch[1]) : undefined;
        const matchedSlide = pageNum
          ? week.slides.find((s) => s.n === pageNum) ||
            week.slides.reduce<typeof week.slides[number] | undefined>((best, s) => {
              if (!best) return s;
              return Math.abs(s.n - pageNum) < Math.abs(best.n - pageNum) ? s : best;
            }, undefined)
          : undefined;
        return {
          id: `${week.id}-nav-${origIdx}`,
          label: `Soru ${origIdx + 1} / ${total}`,
          topic: matchedSlide ? `Konu: ${matchedSlide.t}` : `Konu: ${week.title}`,
          tone,
        };
      }),
    [week.id, week.title, week.slides, week.quiz, visibleIndices, getDisplayAnswer, activePos, onlyWrong, total]
  );

  if (!q) return null;

  const chosen = getDisplayAnswer(currentOrigIdx);
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === q.ans;
  const prevOrigIdx = activePos > 0 ? visibleIndices[activePos - 1] : null;
  const nextOrigIdx =
    activePos < visibleIndices.length - 1 ? visibleIndices[activePos + 1] : null;

  return (
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <h2 className="text-lg font-bold text-[#09251C]">
          {week.tag} — Hızlı Soru Çöz
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Bir şık seçtiğiniz anda doğru cevabı ve kaynak açıklamasını anında görüntüleyin.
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
          {onlyWrong ? 'Tüm Sorular' : `Sadece Hatalılar (${wrongCount})`}
        </button>

        <button
          type="button"
          onClick={resetRetrySession}
          disabled={!onlyWrong && wrongCount === 0}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
        >
          <RefreshCw className="h-3.5 w-3.5 text-[#A55704]" />
          Tekrar Modunu Sıfırla
        </button>

        <button
          type="button"
          onClick={handleFullReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 shadow-xs transition-colors hover:border-[#A55704]/50 hover:bg-[#FAF6F0] hover:text-[#09251C] whitespace-nowrap"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#A55704]" />
          Testi Sıfırla
        </button>
      </div>

      <SingleQuestionCarouselNav
        heading={`${week.tag} · ${onlyWrong ? 'Hatalı Soruları Tekrar Çöz' : 'Hızlı Soru Çöz'}`}
        statusRow={
          <div className="flex flex-wrap items-center justify-center gap-3">
            {onlyWrong ? (
              <>
                <span className="font-mono text-[#A55704] tabular-nums">
                  Tekrar: {activePos + 1} / {visibleIndices.length}
                </span>
                <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                  <XCircle className="h-4 w-4 shrink-0" />
                  <span>Kalan Hatalı: {wrongCount}</span>
                </span>
                {wrongCount === 0 && (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Tüm hatalılar düzeltildi!</span>
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="font-mono text-slate-600 tabular-nums">
                  Çözülen: {answeredCount} / {total}
                </span>
                {answeredCount > 0 && (
                  <>
                    <span className="inline-flex items-center gap-1 text-emerald-700 tabular-nums">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>{correctCount} Doğru</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-red-600 tabular-nums">
                      <XCircle className="h-4 w-4 shrink-0" />
                      <span>{wrongCount} Yanlış</span>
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
            <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Konu Sorusu
            </div>
            <div className="text-[15px] font-semibold leading-relaxed text-[#09251C] [overflow-wrap:anywhere] sm:text-base">
              {q.q}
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
                  <div className="min-w-0 flex-1 text-sm font-medium [overflow-wrap:anywhere] sm:text-[15px]">
                    {opt}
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
            <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-[#FAF6F0] px-4 py-3 text-sm text-slate-800">
              {isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
              )}
              <div className="min-w-0 leading-relaxed [overflow-wrap:anywhere]">
                <strong className={isCorrect ? 'text-emerald-800' : 'text-red-800'}>
                  {isCorrect
                    ? 'Doğru'
                    : `Yanlış · Doğru Cevap: ${String.fromCharCode(65 + q.ans)}`}
                </strong>
                <span className="mx-1.5 text-slate-400">·</span>
                <span>{q.exp}</span>
              </div>
            </div>
          )}

          {/* Symmetrical Bottom Prev / Next Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={() => setActivePos((i) => Math.max(0, i - 1))}
              disabled={prevOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#09251C] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              {prevOrigIdx !== null ? `Soru ${prevOrigIdx + 1}'e Dön` : 'Önceki Soru'}
            </button>

            <button
              type="button"
              onClick={() =>
                setActivePos((i) => Math.min(visibleIndices.length - 1, i + 1))
              }
              disabled={nextOrigIdx === null}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#09251C] px-4 py-2 text-xs font-bold text-[#F8EADC] hover:bg-[#0f3a2c] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {nextOrigIdx !== null ? `Soru ${nextOrigIdx + 1}'ye Geç` : 'Sonraki Soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
