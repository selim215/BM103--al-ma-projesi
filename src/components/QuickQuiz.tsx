import React, { useMemo } from 'react';
import { QuizSheet } from './shell/QuizSheet';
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
      question={q.q}
      options={q.opts}
      explanation={q.exp}
    />
  );
};
