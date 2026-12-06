import { useCallback, useEffect, useMemo, useState } from 'react';

interface QuizQuestionLike {
  ans: number;
}

interface UseQuizRetryOptions<T extends QuizQuestionLike> {
  resetKey: string;
  questions: readonly T[];
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
}

export function useQuizRetry<T extends QuizQuestionLike>({
  resetKey,
  questions,
  answers,
  onSelect,
  onReset,
}: UseQuizRetryOptions<T>) {
  const [activePos, setActivePos] = useState(0);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [retrySessionIndices, setRetrySessionIndices] = useState<number[]>([]);
  const [retryAnswers, setRetryAnswers] = useState<Record<number, number>>({});

  useEffect(() => {
    setActivePos(0);
    setOnlyWrong(false);
    setRetrySessionIndices([]);
    setRetryAnswers({});
  }, [resetKey]);

  const wrongIndices = useMemo(() => {
    const list: number[] = [];
    questions.forEach((item, idx) => {
      const chosen = answers[idx];
      if (chosen !== undefined && chosen !== item.ans) {
        list.push(idx);
      }
    });
    return list;
  }, [questions, answers]);

  const visibleIndices = useMemo(() => {
    if (onlyWrong && retrySessionIndices.length > 0) {
      return retrySessionIndices;
    }
    return questions.map((_, idx) => idx);
  }, [onlyWrong, retrySessionIndices, questions]);

  const safePos = Math.min(activePos, Math.max(0, visibleIndices.length - 1));
  const currentOrigIdx = visibleIndices[safePos] ?? 0;

  const getDisplayAnswer = useCallback(
    (origIdx: number): number | undefined => {
      if (onlyWrong) {
        return retryAnswers[origIdx];
      }
      return answers[origIdx];
    },
    [onlyWrong, retryAnswers, answers]
  );

  const handleSelectOption = useCallback(
    (origIdx: number, optIdx: number) => {
      if (onlyWrong) {
        setRetryAnswers((prev) => ({ ...prev, [origIdx]: optIdx }));
      }
      onSelect(origIdx, optIdx);
    },
    [onlyWrong, onSelect]
  );

  const toggleOnlyWrong = useCallback(() => {
    if (onlyWrong) {
      setOnlyWrong(false);
      setRetrySessionIndices([]);
      setRetryAnswers({});
      setActivePos(currentOrigIdx);
      return;
    }
    if (wrongIndices.length === 0) return;
    setRetrySessionIndices(wrongIndices);
    setRetryAnswers({});
    setOnlyWrong(true);
    setActivePos(0);
  }, [onlyWrong, wrongIndices, currentOrigIdx]);

  const resetRetrySession = useCallback(() => {
    if (wrongIndices.length === 0) {
      setOnlyWrong(false);
      setRetrySessionIndices([]);
      setRetryAnswers({});
      setActivePos(0);
      return;
    }
    setRetrySessionIndices(wrongIndices);
    setRetryAnswers({});
    setOnlyWrong(true);
    setActivePos(0);
  }, [wrongIndices]);

  const handleFullReset = useCallback(() => {
    onReset();
    setOnlyWrong(false);
    setRetrySessionIndices([]);
    setRetryAnswers({});
    setActivePos(0);
  }, [onReset]);

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, item, idx) =>
      answers[idx] !== undefined && answers[idx] === item.ans ? acc + 1 : acc,
    0
  );
  const wrongCount = wrongIndices.length;

  return {
    activePos: safePos,
    setActivePos,
    onlyWrong,
    visibleIndices,
    currentOrigIdx,
    wrongIndices,
    wrongCount,
    answeredCount,
    correctCount,
    retryAnswers,
    getDisplayAnswer,
    handleSelectOption,
    toggleOnlyWrong,
    resetRetrySession,
    handleFullReset,
  };
}
