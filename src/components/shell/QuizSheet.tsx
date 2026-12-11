import React from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Filter, RefreshCw, RotateCcw, XCircle } from 'lucide-react';
import { QuestionNavItem, SingleQuestionCarouselNav } from '../SwipeDeckPrimitives';

/* ──────────────────────────────────────────────────────────────────────────
   QuizSheet · one answer-sheet layout for every course's quick quiz.
   Owns no quiz state: each course passes its retry-hook values and nodes.
   ────────────────────────────────────────────────────────────────────────── */

export interface QuizSheetProps {
  lang?: 'tr' | 'en';
  navItems: QuestionNavItem[];
  activePos: number;
  setActivePos: (updater: number | ((i: number) => number)) => void;
  visibleCount: number;
  total: number;
  onlyWrong: boolean;
  wrongCount: number;
  answeredCount: number;
  correctCount: number;
  toggleOnlyWrong: () => void;
  resetRetrySession: () => void;
  handleFullReset: () => void;

  number: number;
  question: React.ReactNode;
  /** Shown under the question: code, figures, a source link. */
  questionExtra?: React.ReactNode;
  options: React.ReactNode[];
  answerIndex: number;
  chosen: number | undefined;
  onChoose: (optionIndex: number) => void;
  explanation: React.ReactNode;
  /** Shown beside the verdict: e.g. a "see the PDF page" button. */
  explanationAction?: React.ReactNode;
  prevNumber: number | null;
  nextNumber: number | null;
}

export const QuizSheet: React.FC<QuizSheetProps> = ({
  lang = 'tr',
  navItems,
  activePos,
  setActivePos,
  visibleCount,
  total,
  onlyWrong,
  wrongCount,
  answeredCount,
  correctCount,
  toggleOnlyWrong,
  resetRetrySession,
  handleFullReset,
  number,
  question,
  questionExtra,
  options,
  answerIndex,
  chosen,
  onChoose,
  explanation,
  explanationAction,
  prevNumber,
  nextNumber,
}) => {
  const en = lang === 'en';
  const isAnswered = chosen !== undefined;
  const isCorrect = isAnswered && chosen === answerIndex;

  return (
    <div className="space-y-5">
      <SingleQuestionCarouselNav
        heading={onlyWrong ? (en ? 'Retry wrong answers' : 'Hatalıları tekrar çöz') : en ? 'Answer sheet' : 'Cevap kâğıdı'}
        statusRow={
          onlyWrong ? (
            <>
              <span className="font-mono text-muted">
                {activePos + 1} / {visibleCount}
              </span>
              <span className="text-signal">{en ? `${wrongCount} left` : `${wrongCount} hatalı kaldı`}</span>
              {wrongCount === 0 && <span className="text-accent">{en ? 'All fixed' : 'Hepsi düzeltildi'}</span>}
            </>
          ) : (
            <>
              <span className="font-mono text-muted">
                {answeredCount} / {total} {en ? 'solved' : 'çözüldü'}
              </span>
              {answeredCount > 0 && (
                <>
                  <span className="text-accent">
                    {correctCount} {en ? 'correct' : 'doğru'}
                  </span>
                  <span className="text-signal">
                    {wrongCount} {en ? 'wrong' : 'yanlış'}
                  </span>
                </>
              )}
            </>
          )
        }
        items={navItems}
        activeIndex={activePos}
        onSelectIndex={(i) => setActivePos(i)}
      />

      <article className="overflow-hidden rounded-[20px] border border-ink bg-paper">
        <header className="flex items-start gap-4 px-5 pb-5 pt-6 sm:gap-6 sm:px-7 sm:pt-7">
          <span className="font-display shrink-0 text-[56px] leading-[0.8] text-ink sm:text-[72px]">{number}</span>
          <div className="min-w-0 flex-1 space-y-4 pt-1">
            <div className="font-question text-[20px] font-medium leading-[1.4] text-ink [overflow-wrap:anywhere] sm:text-[23px]">{question}</div>
            {questionExtra}
          </div>
        </header>

        <ol className="border-t border-line">
          {options.map((opt, oIdx) => {
            const letter = String.fromCharCode(65 + oIdx);
            const isChosen = chosen === oIdx;
            const showOk = isAnswered && oIdx === answerIndex;
            const showBad = isAnswered && isChosen && oIdx !== answerIndex;
            let row = 'hover:bg-paper-2';
            let dot = 'ring-1 ring-ink/40 text-ink';
            if (isAnswered) {
              if (showOk) {
                row = 'bg-mint';
                dot = 'bg-ink text-mint';
              } else if (showBad) {
                row = 'bg-[#FDECEA]';
                dot = 'bg-signal text-white';
              } else {
                row = 'text-ink/45';
                dot = 'ring-1 ring-line text-ink/40';
              }
            }
            return (
              <li key={oIdx} className="border-b border-line last:border-b-0">
                <button
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onChoose(oIdx)}
                  className={`flex w-full items-center gap-4 px-5 py-4 text-left transition-colors sm:px-7 ${row} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-[13px] ${dot}`}>{letter}</span>
                  <span className="min-w-0 flex-1 text-[15px] leading-snug [overflow-wrap:anywhere] sm:text-[16px]">{opt}</span>
                  {showOk && <CheckCircle2 className="h-5 w-5 shrink-0 text-ink" />}
                  {showBad && <XCircle className="h-5 w-5 shrink-0 text-signal" />}
                </button>
              </li>
            );
          })}
        </ol>

        {isAnswered && (
          <div className="border-t border-ink bg-paper-2 px-5 py-5 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={`text-[13px] font-semibold uppercase tracking-[0.12em] ${isCorrect ? 'text-accent' : 'text-signal'}`}>
                {isCorrect
                  ? en
                    ? 'Correct'
                    : 'Doğru'
                  : en
                  ? `Wrong · answer ${String.fromCharCode(65 + answerIndex)}`
                  : `Yanlış · doğru cevap ${String.fromCharCode(65 + answerIndex)}`}
              </div>
              {explanationAction}
            </div>
            <div className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink [overflow-wrap:anywhere]">{explanation}</div>
          </div>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-ink px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={toggleOnlyWrong}
              disabled={!onlyWrong && wrongCount === 0}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ink hover:bg-paper-2 disabled:cursor-not-allowed disabled:text-ink/30"
            >
              <Filter className="h-3.5 w-3.5" />
              {onlyWrong ? (en ? 'All questions' : 'Tüm sorular') : en ? `Wrong only (${wrongCount})` : `Sadece hatalılar (${wrongCount})`}
            </button>
            {onlyWrong && (
              <button
                type="button"
                onClick={resetRetrySession}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ink hover:bg-paper-2"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                {en ? 'Reset retry' : 'Tekrarı sıfırla'}
              </button>
            )}
            <button
              type="button"
              onClick={handleFullReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-ink hover:bg-paper-2"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {en ? 'Reset quiz' : 'Testi sıfırla'}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActivePos((i) => Math.max(0, i - 1))}
              disabled={prevNumber === null}
              aria-label={en ? 'Previous question' : 'Önceki soru'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink text-ink hover:bg-paper-2 disabled:cursor-not-allowed disabled:border-line disabled:text-line"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActivePos((i) => Math.min(visibleCount - 1, i + 1))}
              disabled={nextNumber === null}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-ink px-4 text-[14px] font-semibold text-paper hover:bg-ink-2 disabled:cursor-not-allowed disabled:bg-line"
            >
              {nextNumber !== null ? `${en ? 'Q' : 'Soru'} ${nextNumber}` : en ? 'Last question' : 'Son soru'}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </footer>
      </article>
    </div>
  );
};

/** Small "see page N" source button used in explanations and question headers. */
export const SourcePageButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-ink px-3 text-[12px] font-medium text-ink hover:bg-mint"
  >
    {label}
  </button>
);
