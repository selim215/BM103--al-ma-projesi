import React, { useMemo } from 'react';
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
    <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
      <div className="mb-4 border-b border-slate-200 pb-3.5 text-center">
        <h2 className="text-lg font-bold text-[#09251C]">
          {week.tag} — BM101 Hap Bilgiler &amp; Sınav Tuzakları
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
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
    <div className="space-y-4">
      <section className="rounded-xl border border-slate-200 bg-white p-4 text-center sm:p-5">
        <h2 className="text-lg font-bold text-[#09251C]">
          {week.tag} — Hızlı Soru Çöz
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Bir şık seçtiğiniz anda doğru cevabı ve açıklamasını anında görüntüleyin.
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
            <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500">
              <span>Konu Sorusu</span>
              {q.pdfFile && q.slide && (
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(q.pdfFile!, q.pdfLabel || q.pdfFile!, q.slide!, week.id)
                  }
                  className="inline-flex items-center gap-1 text-[#09251C] hover:underline"
                >
                  <BookOpen className="h-3 w-3" />
                  s.{q.slide}
                </button>
              )}
            </div>
            <div className="text-[15px] font-semibold leading-relaxed text-[#09251C] sm:text-base">
              {q.q}
            </div>
          </div>

          {q.code && (
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-3 font-mono text-xs text-slate-100">
              {q.code}
            </pre>
          )}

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
            <div className="flex flex-wrap items-start justify-between gap-2 rounded-xl border border-slate-200 bg-[#FAF6F0] px-4 py-3 text-sm text-slate-800">
              <div className="flex min-w-0 flex-1 items-start gap-2">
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
              {q.pdfFile && q.slide && (
                <button
                  type="button"
                  onClick={() =>
                    onPeekSlide(q.pdfFile!, q.pdfLabel || q.pdfFile!, q.slide!, week.id)
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold text-[#09251C] hover:bg-slate-100"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#A55704]" />
                  s.{q.slide}
                </button>
              )}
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
      <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b-2 border-[#09251C] pb-2.5">
        <div className="min-w-0">
          <div className="text-[11px] font-bold tracking-wide text-[#A55704] [overflow-wrap:anywhere]">
            BM101 Bilgisayar Programlama I (C Dili) · {week.tag}
            {pageSubtitle ? ` · ${pageSubtitle}` : ''}
          </div>
          <h2 className="text-lg font-extrabold text-[#09251C] [overflow-wrap:anywhere]">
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
            <h3 className="mb-1.5 border-b border-slate-200 pb-1 text-sm font-bold text-[#A55704] [overflow-wrap:anywhere]">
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
          <h3 className="text-base font-bold text-[#09251C]">BM101 A4 Sınav Özeti</h3>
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
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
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
          <h1 className="text-lg sm:text-xl font-extrabold text-[#09251C]">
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
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#A55704] px-4 py-2 text-xs sm:text-sm font-bold text-[#F8EADC] hover:bg-[#894603]"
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
