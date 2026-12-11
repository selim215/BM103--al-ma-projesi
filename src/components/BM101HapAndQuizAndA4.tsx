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
import { BM101WeekModule } from '../types/bm101';
import { BM101_WEEKS } from '../data/bm101Weeks';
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
   BM101 HAP KARTLAR (Yığın + Sağa/Sola Kaydırma + Hata Tekrarı)
   ============================================================ */
export const BM101HapCards: React.FC<{
  week: BM101WeekModule;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, weekId?: string) => void;
}> = ({ week, onPeekSlide }) => {
  const deckItems: HapDeckCardItem[] = useMemo(
    () =>
      week.hapBilgiler.map((item, idx) => ({
        id: `${week.id}-hap-${idx}`,
        badge: item.badge,
        sourceLabel: `${item.pdfLabel} s.${item.slide}`,
        question: <span>{item.q}</span>,
        answer: <span>{item.a}</span>,
        peekSourceLabel: `Sayfa ${item.slide}`,
        onPeekSource: () => onPeekSlide(item.pdfFile, item.pdfLabel, item.slide, week.id),
      })),
    [week, onPeekSlide]
  );

  return (
    <section>
      <div className="mb-5">
        <p className="max-w-[60ch] text-[14px] leading-relaxed text-muted">
          Karta dokunup cevabı gör; biliyorsan sağa, bilmiyorsan sola kaydır. Sola kaydırılanlar tur sonunda yeniden sorulur.
        </p>
      </div>

      <HapCardSwipeDeck items={deckItems} resetKey={week.id} />
    </section>
  );
};

/* ============================================================
   BM101 HIZLI SORU ÇÖZ (Tek Görünür Kaydırmalı Soru Gezgini)
   ============================================================ */
export const BM101QuickQuiz: React.FC<{
  week: BM101WeekModule;
  answers: Record<number, number>;
  onSelect: (qIdx: number, optIdx: number) => void;
  onReset: () => void;
  onPeekSlide: (pdfFile: string, pdfLabel: string, slideNum: number, weekId?: string) => void;
}> = ({ week, answers, onSelect, onReset, onPeekSlide }) => {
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
        const matchedSlide = item.slide
          ? week.slides.find((s) => s.n === item.slide && (!item.pdfFile || s.pdfFile === item.pdfFile)) ||
            week.slides.find((s) => s.n === item.slide)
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
      questionExtra={
        q.code ? (
          <pre className="overflow-x-auto rounded-xl bg-ink p-4 font-mono text-[13px] leading-relaxed text-paper">{q.code}</pre>
        ) : undefined
      }
      options={q.opts}
      explanation={q.exp}
      explanationAction={
        q.pdfFile && q.slide ? (
          <SourcePageButton
            label={`Slayt s.${q.slide}`}
            onClick={() => onPeekSlide(q.pdfFile!, q.pdfLabel || q.pdfFile!, q.slide!, week.id)}
          />
        ) : undefined
      }
    />
  );
};

/* ============================================================
   BM101 A4 ÖZETLER (Yan Yana Kaydırmalı Sayfalar + Tam Baskı)
   ============================================================ */
export const BM101A4Sheet: React.FC<{
  week: BM101WeekModule;
  sectionsSubset?: BM101WeekModule['summaryA4'];
  pageSubtitle?: string;
}> = ({ week, sectionsSubset, pageSubtitle }) => {
  const sections = sectionsSubset || week.summaryA4;
  return (
    <article className="a4-sheet mx-auto w-full max-w-[min(210mm,100%)] overflow-hidden rounded-xl border border-slate-300 bg-white p-4 text-[#111827] shadow-sm sm:p-8">
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-accent [overflow-wrap:anywhere]">
            BM101 Bilgisayar Programlama I (C Dili) · {week.tag}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-ink [overflow-wrap:anywhere]">
            {week.title} — Özet
          </h2>
        </div>
        <div className="min-w-0 text-left text-xs text-slate-600 sm:text-right">
          <div>Teorik: Dr. Hüseyin Temuçin · Lab: Arş. Gör. Kevser Özdem Karaca</div>
          <div className="[overflow-wrap:anywhere]">
            {week.pdfName} + {week.labPdfName}
          </div>
        </div>
      </header>

      <div className="a4-cols grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((sec, idx) => (
          <section key={idx} className="a4-section min-w-0">
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-accent [overflow-wrap:anywhere]">
              {sec.h}
            </h3>
            <ul className="list-disc space-y-1 pl-4 text-[13px] leading-snug text-slate-800 [overflow-wrap:anywhere]">
              {sec.items.map((item, iIdx) => (
                <li key={iIdx} className="min-w-0">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </article>
  );
};

export const BM101WeekA4View: React.FC<{ week: BM101WeekModule }> = ({ week }) => {
  const sectionGroups = useMemo(() => chunkArray(week.summaryA4, 2), [week.summaryA4]);
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      sectionGroups.map((group, idx) => ({
        id: `${week.id}-a4-p-${idx}`,
        label: `${week.tag} · Bölüm ${idx + 1}/${sectionGroups.length}`,
        content: (
          <BM101A4Sheet
            week={week}
            sectionsSubset={group}
            pageSubtitle={`Sayfa ${idx + 1}/${sectionGroups.length}`}
          />
        ),
      })),
    [week, sectionGroups]
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <div>
          <h3 className="text-base font-bold text-ink">BM101 A4 Sınav Özeti</h3>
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

      <HorizontalA4Pager pages={pages} resetKey={week.id} />

      <div className="print-only-container hidden print:block">
        <BM101A4Sheet week={week} />
      </div>
    </div>
  );
};

export const BM101AllA4View: React.FC = () => {
  const pages: HorizontalA4Page[] = useMemo(
    () =>
      BM101_WEEKS.map((w) => ({
        id: `all-a4-${w.id}`,
        label: `${w.tag} — ${w.title}`,
        content: <BM101A4Sheet week={w} />,
      })),
    []
  );

  return (
    <div className="w-full max-w-full min-w-0 space-y-4">
      <div className="no-print flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-6">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-ink">
            BM101 Tüm Haftaların A4 Özet Paketi
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Hafta 1–{BM101_WEEKS.length} özetlerini yan yana kaydırarak görüntüleyin veya tamamını tek seferde A4 PDF olarak yazdırın.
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

      <HorizontalA4Pager pages={pages} resetKey="bm101-all-a4" />

      <div className="print-only-container hidden print:block space-y-6">
        {BM101_WEEKS.map((w, idx) => (
          <div key={w.id} className={idx > 0 ? 'a4-page-break' : ''}>
            <BM101A4Sheet week={w} />
          </div>
        ))}
      </div>
    </div>
  );
};
